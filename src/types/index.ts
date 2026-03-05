export enum CargoType {
  DOCUMENTS = 'documents',
  FRAGILE = 'fragile',
  REGULAR = 'regular',
}

export const CARGO_TYPE_LABELS: Record<CargoType, string> = {
  [CargoType.DOCUMENTS]: 'Документы',
  [CargoType.FRAGILE]: 'Хрупкое',
  [CargoType.REGULAR]: 'Обычное',
};

export enum DeliveryStatus {
  PENDING = 'pending',
  IN_TRANSIT = 'in_transit',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
}

export const DELIVERY_STATUS_LABELS: Record<DeliveryStatus, string> = {
  [DeliveryStatus.PENDING]: 'Ожидание',
  [DeliveryStatus.IN_TRANSIT]: 'В пути',
  [DeliveryStatus.DELIVERED]: 'Доставлено',
  [DeliveryStatus.CANCELLED]: 'Отменено',
};

export interface SenderData {
  senderName: string;
  phone: string;
  senderCity: string;
}

export interface RecipientData {
  recipientName: string;
  recipientCity: string;
  cargoType: CargoType;
  weight: number;
}

export interface DeliveryOrder {
  id: string;
  senderName: string;
  phone: string;
  senderCity: string;
  recipientName: string;
  recipientCity: string;
  cargoType: CargoType;
  weight: number;
  status: DeliveryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface FormData {
  senderName: string;
  phone: string;
  senderCity: string;
  recipientName: string;
  recipientCity: string;
  cargoType: CargoType;
  weight: number;
}

export interface FormErrors {
  sender?: {
    name?: string;
    phone?: string;
    city?: string;
  };
  recipient?: {
    name?: string;
    city?: string;
    cargoType?: string;
    weight?: string;
  };
  agreement?: string;
}

export interface FormState {
  data: Partial<FormData>;
  errors: FormErrors;
  currentStep: number;
  agreedToTerms: boolean;
}

export interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  isDangerous?: boolean;
}
