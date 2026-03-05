import { z } from 'zod';
import { CargoType } from '@/types';

const nameSchema = z
  .string()
  .min(2, 'Имя должно содержать минимум 2 символа')
  .max(100, 'Имя не может быть длиннее 100 символов')
  .trim();

const phoneSchema = z
  .string()
  .refine(
    (phone) => {

      const cleaned = phone.replace(/[^\d+]/g, '');

      const digits = cleaned.replace(/\D/g, '');
      return digits.length >= 10 && digits.length <= 15;
    },
    'Телефон должен содержать минимум 10 цифр (например: +7 999 123-45-67)'
  );

const citySchema = z
  .string()
  .min(2, 'Название города должно быть минимум 2 символа')
  .max(100, 'Название города не может быть длиннее 100 символов')
  .trim();

const weightSchema = z
  .number()
  .min(0.1, 'Вес должен быть не менее 0.1 кг')
  .max(30, 'Вес не может превышать 30 кг');

export const senderSchema = z.object({
  senderName: nameSchema,
  phone: phoneSchema,
  senderCity: citySchema,
});

export type SenderFormData = z.infer<typeof senderSchema>;

export const recipientSchema = z.object({
  recipientName: nameSchema,
  recipientCity: citySchema,
  cargoType: z.enum([CargoType.DOCUMENTS, CargoType.FRAGILE, CargoType.REGULAR]),
  weight: weightSchema,
});

export type RecipientFormData = z.infer<typeof recipientSchema>;

export const validateFullDelivery = (senderCity: string, recipientCity: string) => {
  return senderCity !== recipientCity;
};

export function validateSender(data: unknown) {
  try {
    return {
      success: true,
      data: senderSchema.parse(data),
      errors: {} as Record<string, string>,
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors: Record<string, string> = {};
      error.issues.forEach((issue) => {
        const path = issue.path.join('.');
        errors[path] = issue.message;
      });
      return {
        success: false,
        data: null,
        errors,
      };
    }
    return {
      success: false,
      data: null,
      errors: { general: 'Ошибка валидации' },
    };
  }
}

export function validateRecipient(data: unknown) {
  try {
    return {
      success: true,
      data: recipientSchema.parse(data),
      errors: {} as Record<string, string>,
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors: Record<string, string> = {};
      error.issues.forEach((issue) => {
        const path = issue.path.join('.');
        errors[path] = issue.message;
      });
      return {
        success: false,
        data: null,
        errors,
      };
    }
    return {
      success: false,
      data: null,
      errors: { general: 'Ошибка валидации' },
    };
  }
}

export function validateCitiesDifferent(senderCity: string, recipientCity: string) {
  return senderCity !== recipientCity;
}
