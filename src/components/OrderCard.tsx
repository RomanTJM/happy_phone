'use client';

import React from 'react';
import Link from 'next/link';
import { DeliveryOrder, CARGO_TYPE_LABELS, DELIVERY_STATUS_LABELS } from '@/types';
import { formatDateOnly } from '@/utils/storage';

interface OrderCardProps {
  order: DeliveryOrder;
  onDeleteClick: () => void;
}

export function OrderCard({ order, onDeleteClick }: OrderCardProps) {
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
    <div 
      className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow"
      suppressHydrationWarning
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4" suppressHydrationWarning>
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
              Маршрут
            </p>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-900">{order.senderCity}</span>
              <span className="text-gray-400">→</span>
              <span className="font-semibold text-gray-900">
                {order.recipientCity}
              </span>
            </div>
            <p className="text-sm text-gray-600 mt-1">{order.senderName}</p>
          </div>
        </div>

        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
            Информация
          </p>
          <div className="space-y-1">
            <p className="text-sm">
              <span className="text-gray-600">Тип груза:</span>{' '}
              <span className="font-medium text-gray-900">
                {CARGO_TYPE_LABELS[order.cargoType]}
              </span>
            </p>
            <p className="text-sm">
              <span className="text-gray-600">Вес:</span>{' '}
              <span className="font-medium text-gray-900">{order.weight} кг</span>
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-200" suppressHydrationWarning>
        <div className="flex items-center gap-4">
          <div>
            <p className="text-xs text-gray-500">Дата</p>
            <p className="text-xs font-medium text-gray-900">
              {formatDateOnly(order.createdAt)}
            </p>
          </div>

          <div>
            <span
              className={`inline-block px-3 py-1 text-xs font-semibold border rounded-full ${getStatusColor(
                order.status
              )}`}
            >
              {DELIVERY_STATUS_LABELS[order.status]}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/orders/${order.id}`}
            className="px-3 py-1 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded transition-colors"
          >
            Подробнее
          </Link>
          <button
            onClick={onDeleteClick}
            className="px-3 py-1 text-xs font-medium text-red-600 hover:bg-red-50 rounded transition-colors"
          >
            Удалить
          </button>
        </div>
      </div>
    </div>
  );
}
