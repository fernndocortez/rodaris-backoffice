import { Box, Typography, List, ListItem } from "@mui/material";
import CouponItemCard from "./CouponItemCard";
import type { Coupon } from "../../types/Coupon";



interface ProductsListProps {
  products: Coupon[];
  selectedProduct: Coupon | null;
  onSelect: (product: Coupon) => void;
  onRefresh: () => Promise<void>;
}

export default function CouponsList({
  products,
  selectedProduct,
  onSelect,
  onRefresh,
}: ProductsListProps) {
  return (
    <List sx={{ maxHeight: "67vh", overflowY: "auto", pb: 4 }}>
      {products.map((u) => (
        <ListItem
          key={u.id}
          disableGutters
          onClick={() => onSelect(u)}
          sx={{
            px: 2,
            py: 1.5,
            borderBottom: "1px solid #f5f5f5",
            cursor: "pointer",
            backgroundColor:
              selectedProduct?.id === u.id ? "#fafafa" : "transparent",
            "&:hover": { backgroundColor: "#fafafa" },
          }}
        >
          <CouponItemCard
            coupon={u}
            showButton={false}
            onStatusChange={onRefresh}
          />


        </ListItem>
      ))}

      {products.length === 0 && (
        <Typography
          sx={{
            color: "#999",
            fontSize: 14,
            textAlign: "center",
            py: 3,
          }}
        >
          No se encontraron cupones.
        </Typography>
      )}
    </List>
  );
}
