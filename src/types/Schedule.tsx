export interface ScheduleDay {
  date: string;   // "15/12/2025"
  stock: number;
  sold: number;
}

export interface ScheduledProduct {
  id: string;
  name: string;
  main_image: string;
  price: number;
  type: string;
  menu_type: string;
  schedule: ScheduleDay[];
}