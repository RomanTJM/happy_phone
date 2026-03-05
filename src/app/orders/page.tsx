'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { storageService } from '@/utils/storage';
import { OrderCard } from '@/components/OrderCard';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { DeliveryOrder, CargoType, CARGO_TYPE_LABELS } from '@/types';

export default function OrdersPage() {
  const [orders, setOrders] = useState<DeliveryOrder[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCargoType, setSelectedCargoType] = useState<string>('');
  const [ordersLoaded, setOrdersLoaded] = useState(false);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState<string | null>(null);

  useEffect(() => {
    const loadedOrders = storageService.getOrders();
    loadedOrders.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    setOrders(loadedOrders);
    setOrdersLoaded(true);
  }, []);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        searchQuery === '' ||
        order.recipientName
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        order.recipientCity
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

      const matchesCargo =
        selectedCargoType === '' || order.cargoType === selectedCargoType;

      return matchesSearch && matchesCargo;
    });
  }, [orders, searchQuery, selectedCargoType]);

  const handleDeleteClick = (id: string) => {
    setOrderToDelete(id);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (orderToDelete) {
      storageService.deleteOrder(orderToDelete);
      setOrders((prev) => prev.filter((order) => order.id !== orderToDelete));
      setDeleteDialogOpen(false);
      setOrderToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setDeleteDialogOpen(false);
    setOrderToDelete(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100" suppressHydrationWarning>
      <div className="max-w-6xl mx-auto py-8 px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              История заявок
            </h1>
            <p className="text-gray-600 mt-1">
              Всего заявок: <span className="font-semibold">{orders.length}</span>
            </p>
          </div>
          <Link
            href="/"
            className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            + Новая заявка
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 md:p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="search"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Поиск по имени или городу
              </label>
              <input
                id="search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Например: Петр или Санкт-Петербург"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="cargo-filter"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Фильтр по типу груза
              </label>
              <select
                id="cargo-filter"
                value={selectedCargoType}
                onChange={(e) => setSelectedCargoType(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 transition-colors"
              >
                <option value="">Все типы</option>
                {Object.entries(CARGO_TYPE_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {!ordersLoaded ? (
          <div className="flex justify-center py-12">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
              <p className="text-gray-600">Загрузка заявок...</p>
            </div>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="text-5xl mb-4">📦</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {orders.length === 0
                ? 'Нет ни одной заявки'
                : 'Нет заявок по вашему поиску'}
            </h2>
            <p className="text-gray-600 mb-6">
              {orders.length === 0
                ? 'Создайте свою первую заявку на доставку'
                : 'Попробуйте изменить параметры поиска'}
            </p>
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              Создать заявку
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onDeleteClick={() => handleDeleteClick(order.id)}
              />
            ))}
          </div>
        )}

        {orders.length > 0 && ordersLoaded && (
          <div className="text-center mt-6 text-sm text-gray-600">
            Показывается {filteredOrders.length} из {orders.length} заявок
          </div>
        )}
      </div>

      <ConfirmDialog
        isOpen={deleteDialogOpen}
        title="Удалить заявку?"
        description="Это действие нельзя отменить. Все данные заявки будут удалены."
        confirmText="Удалить"
        cancelText="Отмена"
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        isDangerous
      />
    </main>
  );
}
