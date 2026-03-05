'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { storageService, formatDate, formatPhoneForDisplay } from '@/utils/storage';
import { DeliveryOrder, CARGO_TYPE_LABELS, DELIVERY_STATUS_LABELS } from '@/types';
import { ConfirmDialog } from '@/components/ConfirmDialog';

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const orderId = params.id as string;

  const [order, setOrder] = useState<DeliveryOrder | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!orderId) return;

    const loadOrder = () => {
      const loadedOrder = storageService.getOrderById(orderId);
      if (loadedOrder) {
        setOrder(loadedOrder);
      } else {
        setNotFound(true);
      }
      setIsLoading(false);
    };

    const timer = setTimeout(loadOrder, 300);
    return () => clearTimeout(timer);
  }, [orderId]);

  const handleDeleteOrder = async () => {
    setIsDeleting(true);
    try {
      storageService.deleteOrder(orderId);
      router.push('/orders');
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-600">Загрузка заявки...</p>
        </div>
      </main>
    );
  }

  if (notFound || !order) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-4xl mx-auto py-8 px-4">
          <Link
            href="/orders"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-6"
          >
            ← Вернуться к заявкам
          </Link>

          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="text-5xl mb-4">❌</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Заявка не найдена
            </h1>
            <p className="text-gray-600 mb-6">
              К сожалению, заявка с ID "{orderId}" не найдена. Она может быть
              удалена или неверный ID.
            </p>
            <Link
              href="/orders"
              className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              Вернуться к истории
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'in_transit':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'delivered':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4" suppressHydrationWarning>
      <div className="max-w-4xl mx-auto">
        <Link
          href="/orders"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-6"
        >
          ← Вернуться к заявкам
        </Link>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">
                  Заявка #{order.id.split('_')[1]}
                </h1>
                <p className="text-blue-100 text-sm">
                  Создана: {formatDate(order.createdAt)}
                </p>
              </div>
              <span
                className={`px-4 py-2 rounded-lg font-semibold border ${getStatusColor(
                  order.status
                )}`}
              >
                {DELIVERY_STATUS_LABELS[order.status]}
              </span>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Маршрут доставки
              </h2>
              <div className="flex items-center justify-between">
                <div className="text-center flex-1">
                  <p className="text-xs text-gray-600 uppercase mb-2">От</p>
                  <p className="text-xl font-bold text-gray-900">
                    {order.senderCity}
                  </p>
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="text-3xl text-gray-400">→</div>
                </div>
                <div className="text-center flex-1">
                  <p className="text-xs text-gray-600 uppercase mb-2">До</p>
                  <p className="text-xl font-bold text-gray-900">
                    {order.recipientCity}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Отправитель</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Имя</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {order.senderName}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Телефон</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {formatPhoneForDisplay(order.phone)}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Получатель</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Имя</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {order.recipientName}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Адрес</p>
                  <p className="text-lg font-semibold text-gray-900">
                    г. {order.recipientCity}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Посылка</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Тип груза</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {CARGO_TYPE_LABELS[order.cargoType]}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Вес</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {order.weight} кг
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                <span className="font-semibold">ID заявки:</span> {order.id}
              </p>
              <p className="text-sm text-blue-900 mt-2">
                <span className="font-semibold">Дата создания:</span>{' '}
                {formatDate(order.createdAt)}
              </p>
              <p className="text-sm text-blue-900 mt-2">
                <span className="font-semibold">Последнее обновление:</span>{' '}
                {formatDate(order.updatedAt)}
              </p>
            </div>

            {/* Действия */}
            <div className="flex gap-4 pt-4">
              <Link
                href="/orders"
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors text-center"
              >
                ← Вернуться
              </Link>
              <button
                onClick={() => setShowDeleteDialog(true)}
                className="flex-1 px-4 py-3 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors"
              >
                Удалить заявку
              </button>
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={showDeleteDialog}
        title="Удалить заявку?"
        description={`Вы уверены, что хотите удалить заявку #${order.id.split('_')[1]}? Это действие нельзя отменить.`}
        confirmText="Удалить"
        cancelText="Отмена"
        onConfirm={handleDeleteOrder}
        onCancel={() => setShowDeleteDialog(false)}
        isDangerous
      />
    </main>
  );
}
