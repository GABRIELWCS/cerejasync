export interface Sale {
  id: string;

  car_id: number;
  dealership_id: string;

  sold_at: string;

  sale_price: number;
  down_payment: number;

  financed: boolean;
  financed_amount: number;

  installments: number;
  installment_value: number;

  payment_method: string;
  bank: string;

  customer_name: string;
  customer_phone: string;
  customer_email: string;
  customer_document: string;

  notes: string;

  status: string;

  created_at: string;
}