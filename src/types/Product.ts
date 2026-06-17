export interface Product {
  id: string;
  name: string;
  description: string;
  main_image: string;
  price: string;
  type: "Plato" | "Bebida" | "Postre";
  menu_type: string;
  status_id: number;
  currently_disabled: number;
}