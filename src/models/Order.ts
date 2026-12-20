

export type Gender = 'male' | 'female';

export interface BusinessInfo {
  fullName: string;
  gender?: Gender; // missing on orders placed before gender was collected
  dob: string;
  birthTime: string;
  birthPlace: string;
  details: string;
  preferredSyllables: number[];
}

export interface PaymentInfo {
  paymentId: string;
  gateway: string;
  status: string;
}

export interface PriceInfo {
  amount: number;
  currency: string;
}

export type OrderStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

// User object returned in orders (different from AdminUser)
export interface OrderUser {
  _id: string;
  name: string;
  email: string;
}

export interface OrderPackageReference {
  _id: string;
  categoryName?: string;
  plan?: {
    name?: string;
  };
  price?: PriceInfo;
}

export interface Order {
  _id: string;
  user: OrderUser;
  package: OrderPackageReference;
  businessInfo: BusinessInfo;
  language?: string; // site language at checkout; missing on older orders
  replyLanguage?: string; // customer's own "Your Language?" answer; missing before it was asked
  status: OrderStatus;
  payment: PaymentInfo;
  price?: PriceInfo;
  pdfPath?: string;
  createdAt: string;
  __v?: number;
}

export interface CreateOrderRequest {
  user: string;
  package: string;
  businessInfo: BusinessInfo;
}

export interface UpdateOrderRequest {
  status?: OrderStatus;
  pdfPath?: string;
}

export interface GetOrdersParams {
  search?: string;
  status?: OrderStatus;
  startDate?: string;
  endDate?: string;
}