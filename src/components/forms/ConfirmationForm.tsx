'use client';

import React from 'react';
import { FormData, CARGO_TYPE_LABELS } from '@/types';
import { formatPhoneForDisplay } from '@/utils/storage';

interface ConfirmationFormProps {
  data: Partial<FormData>;
  agreedToTerms: boolean;
  agreementError?: string;
  onToggleAgreement: () => void;
}

/**
 * Форма для шага 3 - Подтверждение
 */
export default function ConfirmationForm({
  data,
  agreedToTerms,
  agreementError,
  onToggleAgreement,
}: ConfirmationFormProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Подтверждение заявки</h2>

      {/* Сводка данных */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6 space-y-4">
        <div className="border-b border-gray-200 pb-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            Данные отправителя
          </h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Имя:</span>
              <span className="font-medium text-gray-900">{data.senderName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Телефон:</span>
              <span className="font-medium text-gray-900">
                {formatPhoneForDisplay(data.phone || '')}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Откуда:</span>
              <span className="font-medium text-gray-900">{data.senderCity}</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            Данные получателя и посылки
          </h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Имя получателя:</span>
              <span className="font-medium text-gray-900">
                {data.recipientName}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Куда:</span>
              <span className="font-medium text-gray-900">
                {data.recipientCity}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Тип груза:</span>
              <span className="font-medium text-gray-900">
                {CARGO_TYPE_LABELS[data.cargoType || 'regular']}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Вес:</span>
              <span className="font-medium text-gray-900">{data.weight} кг</span>
            </div>
          </div>
        </div>
      </div>

      {/* Чекбокс согласия */}
      <div
        className={`p-4 rounded-lg border-2 transition-colors ${
          agreementError
            ? 'border-red-500 bg-red-50'
            : 'border-gray-200 bg-white'
        }`}
      >
        <div className="flex items-start gap-3">
          <input
            id="agreement"
            type="checkbox"
            checked={agreedToTerms}
            onChange={onToggleAgreement}
            className="mt-1 w-5 h-5 rounded border-gray-300 text-blue-600 cursor-pointer"
          />
          <label htmlFor="agreement" className="flex-1 cursor-pointer">
            <span className="text-sm text-gray-700">
              Я согласен с{' '}
              <a
                href="#"
                className="text-blue-600 hover:underline"
                onClick={(e) => e.preventDefault()}
              >
                условиями доставки
              </a>{' '}
              и{' '}
              <a
                href="#"
                className="text-blue-600 hover:underline"
                onClick={(e) => e.preventDefault()}
              >
                политикой обработки данных
              </a>
            </span>
            <span className="text-red-500 font-bold ml-1">*</span>
          </label>
        </div>
        {agreementError && (
          <p className="mt-2 text-sm text-red-600 ml-8">{agreementError}</p>
        )}
      </div>

      {/* Информационное сообщение */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-800">
          <span className="font-semibold">ℹ️ Информация:</span> После отправки заявки
          вы будете перенаправлены на страницу с деталями вашего заказа. Вы сможете
          отслеживать статус доставки в разделе "История заявок".
        </p>
      </div>
    </div>
  );
}
