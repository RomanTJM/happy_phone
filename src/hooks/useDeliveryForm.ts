'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { FormData, FormState, CargoType } from '@/types';
import { storageService } from '@/utils/storage';
import {
  validateSender,
  validateRecipient,
  validateCitiesDifferent,
} from '@/utils/validators';

const TOTAL_STEPS = 3;

export function useDeliveryForm() {
  const isMountedRef = useRef(false);
  
  const [state, setState] = useState<FormState>({
    data: {
      senderName: '',
      phone: '',
      senderCity: '',
      recipientName: '',
      recipientCity: '',
      cargoType: CargoType.REGULAR,
      weight: 1,
    },
    errors: {},
    currentStep: 1,
    agreedToTerms: false,
  });

  useEffect(() => {
    isMountedRef.current = true;
    const draft = storageService.getDraft();
    if (Object.keys(draft).length > 0) {
      setState((prev) => ({
        ...prev,
        data: { ...prev.data, ...draft },
      }));
    }
  }, []);

  useEffect(() => {
    const saveTimeout = setTimeout(() => {
      storageService.saveDraft(state.data);
    }, 500);

    return () => clearTimeout(saveTimeout);
  }, [state.data]);

  const updateField = useCallback(
    (field: keyof FormData, value: string | number) => {
      setState((prev) => ({
        ...prev,
        data: {
          ...prev.data,
          [field]: value,
        },
        errors: {
          ...prev.errors,
          [field]: undefined,
        },
      }));
    },
    []
  );

  const toggleAgreement = useCallback(() => {
    setState((prev) => ({
      ...prev,
      agreedToTerms: !prev.agreedToTerms,
      errors: {
        ...prev.errors,
        agreement: undefined,
      },
    }));
  }, []);

  const nextStep = useCallback(() => {
    const newErrors = { ...state.errors };

    if (state.currentStep === 1) {
      const senderData = {
        senderName: state.data.senderName,
        phone: state.data.phone,
        senderCity: state.data.senderCity,
      };

      const result = validateSender(senderData);
      if (!result.success) {
        setState((prev) => ({
          ...prev,
          errors: {
            ...prev.errors,
            sender: result.errors as any,
          },
        }));
        return;
      }
    }

    if (state.currentStep === 2) {
      const recipientData = {
        recipientName: state.data.recipientName,
        recipientCity: state.data.recipientCity,
        cargoType: state.data.cargoType,
        weight: state.data.weight,
      };

      const result = validateRecipient(recipientData);
      if (!result.success) {
        setState((prev) => ({
          ...prev,
          errors: {
            ...prev.errors,
            recipient: result.errors as any,
          },
        }));
        return;
      }

      if (
        !validateCitiesDifferent(
          state.data.senderCity as string,
          state.data.recipientCity as string
        )
      ) {
        setState((prev) => ({
          ...prev,
          errors: {
            ...prev.errors,
            recipient: {
              ...prev.errors.recipient,
              recipientCity: 'Город отправления не может совпадать с городом доставки',
            },
          },
        }));
        return;
      }
    }

    if (state.currentStep < TOTAL_STEPS) {
      setState((prev) => ({
        ...prev,
        currentStep: prev.currentStep + 1,
      }));
    }
  }, [state.currentStep, state.data, state.errors]);

  const previousStep = useCallback(() => {
    if (state.currentStep > 1) {
      setState((prev) => ({
        ...prev,
        currentStep: prev.currentStep - 1,
      }));
    }
  }, [state.currentStep]);

  const submitForm = useCallback(() => {
    if (!state.agreedToTerms) {
      setState((prev) => ({
        ...prev,
        errors: {
          ...prev.errors,
          agreement: 'Вы должны согласиться с условиями',
        },
      }));
      return false;
    }

    storageService.clearDraft();
    return true;
  }, [state.agreedToTerms]);

  const resetForm = useCallback(() => {
    storageService.clearDraft();
    setState({
      data: {
        senderName: '',
        phone: '',
        senderCity: '',
        recipientName: '',
        recipientCity: '',
        cargoType: CargoType.REGULAR,
        weight: 1,
      },
      errors: {},
      currentStep: 1,
      agreedToTerms: false,
    });
  }, []);

  return {
    state,
    updateField,
    toggleAgreement,
    nextStep,
    previousStep,
    submitForm,
    resetForm,
    totalSteps: TOTAL_STEPS,
  };
}
