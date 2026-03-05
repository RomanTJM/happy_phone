import { DeliveryOrder, FormData } from '@/types';

const STORAGE_KEYS = {
  ORDERS: 'delivery_orders',
  FORM_DRAFT: 'delivery_form_draft',
};

export const storageService = {
  getOrders(): DeliveryOrder[] {
    if (typeof window === 'undefined') return [];
    
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error reading orders from storage:', error);
      return [];
    }
  },

  getOrderById(id: string): DeliveryOrder | null {
    const orders = this.getOrders();
    return orders.find(order => order.id === id) || null;
  },

  saveOrder(order: Omit<DeliveryOrder, 'id' | 'createdAt' | 'updatedAt'>): DeliveryOrder {
    const orders = this.getOrders();
    
    const newOrder: DeliveryOrder = {
      ...order,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    orders.push(newOrder);
    this._setOrders(orders);
    
    return newOrder;
  },

  updateOrder(orderId: string, updates: Partial<DeliveryOrder>): DeliveryOrder | null {
    const orders = this.getOrders();
    const index = orders.findIndex(order => order.id === orderId);
    
    if (index === -1) return null;
    
    const updated: DeliveryOrder = {
      ...orders[index],
      ...updates,
      id: orders[index].id, 
      createdAt: orders[index].createdAt, 
      updatedAt: new Date().toISOString(),
    };
    
    orders[index] = updated;
    this._setOrders(orders);
    
    return updated;
  },

  deleteOrder(id: string): boolean {
    const orders = this.getOrders();
    const filtered = orders.filter(order => order.id !== id);
    
    if (filtered.length === orders.length) return false;
    
    this._setOrders(filtered);
    return true;
  },

  saveDraft(data: Partial<FormData>): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(STORAGE_KEYS.FORM_DRAFT, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving form draft:', error);
    }
  },

  getDraft(): Partial<FormData> {
    if (typeof window === 'undefined') return {};
    
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.FORM_DRAFT);
      return stored ? JSON.parse(stored) : {};
    } catch (error) {
      console.error('Error reading form draft:', error);
      return {};
    }
  },

  clearDraft(): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.removeItem(STORAGE_KEYS.FORM_DRAFT);
    } catch (error) {
      console.error('Error clearing draft:', error);
    }
  },

  _setOrders(orders: DeliveryOrder[]): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch (error) {
      console.error('Error saving orders to storage:', error);
    }
  },
};

export function generateId(): string {
  return `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return dateString;
  }
}

export function formatDateOnly(dateString: string): string {
  try {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  } catch {
    return dateString;
  }
}

export function formatPhoneForDisplay(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, '');
  
  if (cleaned.startsWith('+7')) {
    return cleaned.replace(/(\+7)(\d{3})(\d{3})(\d{2})(\d{2})/, '$1 $2 $3-$4-$5');
  }
  
  if (cleaned.startsWith('8')) {
    return cleaned.replace(/(\d{1})(\d{3})(\d{3})(\d{2})(\d{2})/, '+7 $2 $3-$4-$5');
  }
  
  return cleaned.replace(/(\d{1,3})(\d{3})(\d{3})(\d{2})(\d{2})/, '$1 $2 $3-$4-$5');
}
