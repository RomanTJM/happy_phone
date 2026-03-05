'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDeliveryForm } from '@/hooks/useDeliveryForm';
import { storageService } from '@/utils/storage';
import { DeliveryStatus, FormData, CargoType, CARGO_TYPE_LABELS } from '@/types';
import { ConfirmDialog } from './ConfirmDialog';
import SenderForm from '@/components/forms/SenderForm';
import RecipientForm from '@/components/forms/RecipientForm';
import ConfirmationForm from '@/components/forms/ConfirmationForm';

export default function DeliveryForm() {
  const router = useRouter();
  const {
    state,
    updateField,
    toggleAgreement,
    nextStep,
    previousStep,
    submitForm,
    resetForm,
    totalSteps,
  } = useDeliveryForm();

  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!submitForm()) {
      return;
    }

    setSubmitError(null);
    setIsSubmitting(true);
    try {
      const newOrder = storageService.saveOrder({
        senderName: state.data.senderName || '',
        phone: state.data.phone || '',
        senderCity: state.data.senderCity || '',
        recipientName: state.data.recipientName || '',
        recipientCity: state.data.recipientCity || '',
        cargoType: state.data.cargoType || CargoType.REGULAR,
        weight: state.data.weight || 1,
        status: DeliveryStatus.PENDING,
      });

      resetForm();

      router.push(`/orders/${newOrder.id}`);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitError(
        'Произошла ошибка при отправке формы. Пожалуйста, попробуйте еще раз.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setShowConfirmDialog(false);
    resetForm();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Оформление доставки
          </h1>
          <p className="text-gray-600">Заполните данные для отправки посылки</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-700">
              Шаг {state.currentStep} из {totalSteps}
            </h2>
            <span className="text-xs text-gray-500">
              {Math.round((state.currentStep / totalSteps) * 100)}%
            </span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-blue-600 h-full transition-all duration-300 ease-out"
              style={{
                width: `${(state.currentStep / totalSteps) * 100}%`,
              }}
            />
          </div>

          <div className="flex justify-between mt-4 gap-2">
            {Array.from({ length: totalSteps }).map((_, index) => (
              <div
                key={index}
                className={`flex-1 h-10 rounded-lg flex items-center justify-center text-sm font-semibold transition-colors ${
                  index + 1 === state.currentStep
                    ? 'bg-blue-600 text-white'
                    : index + 1 < state.currentStep
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                {index + 1 < state.currentStep ? '✓' : index + 1}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          {state.currentStep === 1 && (
            <SenderForm
              data={state.data}
              errors={state.errors.sender}
              onFieldChange={updateField}
            />
          )}

          {state.currentStep === 2 && (
            <RecipientForm
              data={state.data}
              errors={state.errors.recipient}
              onFieldChange={updateField}
            />
          )}

          {state.currentStep === 3 && (
            <ConfirmationForm
              data={state.data}
              agreedToTerms={state.agreedToTerms}
              agreementError={state.errors.agreement}
              onToggleAgreement={toggleAgreement}
            />
          )}
        </div>

        {submitError && (
          <div
            className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-6"
            role="alert"
          >
            <strong className="font-bold">Ошибка!</strong>
            <span className="block sm:inline ml-2">{submitError}</span>
          </div>
        )}

        <div className="flex gap-4 justify-between">
          <button
            type="button"
            onClick={previousStep}
            disabled={state.currentStep === 1 || isSubmitting}
            className="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 active:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ← Назад
          </button>

          <button
            type="button"
            onClick={() => setShowConfirmDialog(true)}
            className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 font-medium"
          >
            Сбросить
          </button>

          {state.currentStep < totalSteps ? (
            <button
              type="button"
              onClick={nextStep}
              disabled={isSubmitting}
              className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 active:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Далее →
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-6 py-3 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 active:bg-green-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Отправка...
                </>
              ) : (
                'Отправить'
              )}
            </button>
          )}
        </div>
      </div>

      <ConfirmDialog
        isOpen={showConfirmDialog}
        title="Сбросить форму?"
        description="Все введённые данные будут удалены. Это действие нельзя отменить."
        confirmText="Сбросить"
        cancelText="Отмена"
        onConfirm={handleReset}
        onCancel={() => setShowConfirmDialog(false)}
        isDangerous
      />
    </div>
  );
}
