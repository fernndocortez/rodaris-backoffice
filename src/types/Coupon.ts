export interface Coupon {
  id: string;
  code: string;
  description: string;
  main_type: "order" | "delivery";
  type: "percentage" | "fixed";
  discount_value: string;
  start_date: string;
  end_date: string;
  max_uses: number;
  max_personal_uses: number;
  uses: number;
  active: number;
  min_amount: number;
  max_amount: number;
}
