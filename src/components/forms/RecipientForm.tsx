'use client';

import React from 'react';
import { FormData, CargoType, CARGO_TYPE_LABELS } from '@/types';

interface RecipientFormProps {
  data: Partial<FormData>;
  errors?: Record<string, string>;
  onFieldChange: (field: keyof FormData, value: string | number) => void;
}

/**
 * Форма для шага 2 - Получатель и посылка
 */
export default function RecipientForm({
  data,
  errors = {},
  onFieldChange,
}: RecipientFormProps) {
  return (
    <div suppressHydrationWarning>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Получатель и посылка
      </h2>

      <div className="space-y-5">
        {/* Имя получателя */}
        <div>
          <label
            htmlFor="recipient-name"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Имя получателя <span className="text-red-500">*</span>
          </label>
          <input
            id="recipient-name"
            type="text"
            value={data.recipientName || ''}
            onChange={(e) => onFieldChange('recipientName', e.target.value)}
            placeholder="Петр Петров"
            className={`w-full px-4 py-2 rounded-lg border transition-colors ${
              errors?.recipientName
                ? 'border-red-500 bg-red-50 focus:ring-red-500'
                : 'border-gray-300 bg-white focus:ring-blue-500'
            } focus:outline-none focus:ring-2 focus:ring-offset-0`}
            maxLength={100}
          />
          {errors?.recipientName && (
            <p className="mt-1 text-sm text-red-600">{errors.recipientName}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Минимум 2 символа, максимум 100
          </p>
        </div>

        {/* Город назначения */}
        <div>
          <label
            htmlFor="recipient-city"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Город назначения <span className="text-red-500">*</span>
          </label>
          <input
            id="recipient-city"
            type="text"
            value={data.recipientCity || ''}
            onChange={(e) => onFieldChange('recipientCity', e.target.value)}
            placeholder="Санкт-Петербург"
            className={`w-full px-4 py-2 rounded-lg border transition-colors ${
              errors?.recipientCity
                ? 'border-red-500 bg-red-50 focus:ring-red-500'
                : 'border-gray-300 bg-white focus:ring-blue-500'
            } focus:outline-none focus:ring-2 focus:ring-offset-0`}
            maxLength={100}
          />
          {errors?.recipientCity && (
            <p className="mt-1 text-sm text-red-600">{errors.recipientCity}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Минимум 2 символа, не может совпадать с городом отправления
          </p>
        </div>

        {/* Тип груза */}
        <div>
          <label
            htmlFor="cargo-type"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Тип груза <span className="text-red-500">*</span>
          </label>
          <select
            id="cargo-type"
            value={data.cargoType || CargoType.REGULAR}
            onChange={(e) => onFieldChange('cargoType', e.target.value)}
            className={`w-full px-4 py-2 rounded-lg border transition-colors ${
              errors?.cargoType
                ? 'border-red-500 bg-red-50 focus:ring-red-500'
                : 'border-gray-300 bg-white focus:ring-blue-500'
            } focus:outline-none focus:ring-2 focus:ring-offset-0`}
          >
            {Object.entries(CARGO_TYPE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          {errors?.cargoType && (
            <p className="mt-1 text-sm text-red-600">{errors.cargoType}</p>
          )}
        </div>

        {/* Вес */}
        <div>
          <label
            htmlFor="weight"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Вес посылки (кг) <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center">
            <input
              id="weight"
              type="number"
              value={data.weight || 1}
              onChange={(e) => onFieldChange('weight', parseFloat(e.target.value))}
              min="0.1"
              max="30"
              step="0.1"
              className={`flex-1 px-4 py-2 rounded-lg border transition-colors ${
                errors?.weight
                  ? 'border-red-500 bg-red-50 focus:ring-red-500'
                  : 'border-gray-300 bg-white focus:ring-blue-500'
              } focus:outline-none focus:ring-2 focus:ring-offset-0`}
            />
            <span className="ml-3 text-gray-700 font-medium">кг</span>
          </div>
          {errors?.weight && (
            <p className="mt-1 text-sm text-red-600">{errors.weight}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">От 0.1 до 30 кг</p>
        </div>
      </div>
    </div>
  );
}
