import { Product } from "../types/Product"

export function mapProductsGrouped(data: any): Product[] {
  const map = (
    items: any[],
    type: "Plato" | "Bebida" | "Postre"
  ): Product[] =>
    items.map((p) => ({
      id: p.id,
      name: p.name,
      description: "",
      main_image: p.main_image,
      price: String(p.price),
      type,
      menu_type: "",
      status_id: 1,
      currently_disabled: 0,
    }));

  return [
    ...map(data.platos ?? [], "Plato"),
    ...map(data.bebidas ?? [], "Bebida"),
    ...map(data.postres ?? [], "Postre"),
  ];
}
