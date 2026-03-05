'use client';

import React from 'react';
import { FormData } from '@/types';

interface SenderFormProps {
  data: Partial<FormData>;
  errors?: Record<string, string>;
  onFieldChange: (field: keyof FormData, value: string | number) => void;
}

/**
 * Форма для шага 1 - Отправитель
 */
export default function SenderForm({
  data,
  errors = {},
  onFieldChange,
}: SenderFormProps) {
  return (
    <div suppressHydrationWarning>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Данные отправителя</h2>

      <div className="space-y-5">
        {/* Имя отправителя */}
        <div>
          <label
            htmlFor="sender-name"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Имя <span className="text-red-500">*</span>
          </label>
          <input
            id="sender-name"
            type="text"
            value={data.senderName || ''}
            onChange={(e) => onFieldChange('senderName', e.target.value)}
            placeholder="Иван Иванов"
            className={`w-full px-4 py-2 rounded-lg border transition-colors ${
              errors?.senderName
                ? 'border-red-500 bg-red-50 focus:ring-red-500'
                : 'border-gray-300 bg-white focus:ring-blue-500'
            } focus:outline-none focus:ring-2 focus:ring-offset-0`}
            maxLength={100}
          />
          {errors?.senderName && (
            <p className="mt-1 text-sm text-red-600">{errors.senderName}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Минимум 2 символа, максимум 100
          </p>
        </div>

        {/* Телефон */}
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Телефон <span className="text-red-500">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            value={data.phone || ''}
            onChange={(e) => onFieldChange('phone', e.target.value)}
            placeholder="+7 999 123-45-67"
            className={`w-full px-4 py-2 rounded-lg border transition-colors ${
              errors?.phone
                ? 'border-red-500 bg-red-50 focus:ring-red-500'
                : 'border-gray-300 bg-white focus:ring-blue-500'
            } focus:outline-none focus:ring-2 focus:ring-offset-0`}
          />
          {errors?.phone && (
            <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Например: +7 999 123-45-67 или 89991234567
          </p>
        </div>

        {/* Город отправления */}
        <div>
          <label
            htmlFor="sender-city"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Город отправления <span className="text-red-500">*</span>
          </label>
          <input
            id="sender-city"
            type="text"
            value={data.senderCity || ''}
            onChange={(e) => onFieldChange('senderCity', e.target.value)}
            placeholder="Москва"
            className={`w-full px-4 py-2 rounded-lg border transition-colors ${
              errors?.senderCity
                ? 'border-red-500 bg-red-50 focus:ring-red-500'
                : 'border-gray-300 bg-white focus:ring-blue-500'
            } focus:outline-none focus:ring-2 focus:ring-offset-0`}
            maxLength={100}
          />
          {errors?.senderCity && (
            <p className="mt-1 text-sm text-red-600">{errors.senderCity}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Минимум 2 символа, максимум 100
          </p>
        </div>
      </div>
    </div>
  );
}
