import { Box, Typography, Button, Switch } from "@mui/material";
import { setGeozoneStatus } from "../../api/geozone";
import { useState } from "react";

export default function LocalShippingItemCard({
  coupon,
  showButton = false,
  onStatusChange,
}: any) {
  const [loading, setLoading] = useState(false);
  const checked = coupon.status_id === 1;

  const handleToggle = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setLoading(true);
      await setGeozoneStatus({
        id: coupon.id,
        checked: e.target.checked ? 1 : 2,
      });
      onStatusChange?.();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between" }}>
      {/* IZQUIERDA */}
      <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
        <Box
          component="img"
          src="/assets/icons/location.png"
          sx={{ width: 40, height: 40 }}
        />

        <Box>
          <Typography fontSize={13} fontWeight={600}>
            {coupon.name || "Sin nombre"}
          </Typography>

          <Typography fontSize={12} color="#666" sx={{mb: 0.5,}}>
            Código Maps: {coupon.g_code}
          </Typography>

          <Typography fontSize={12}>
            Delivery: S/ {coupon.delivery_cost}
          </Typography>
        </Box>
      </Box>

      {/* DERECHA */}
      <Box sx={{ textAlign: "right" }}>
        <Switch
          size="small"
          checked={checked}
          onChange={handleToggle}
          disabled={loading}
        />
      </Box>
    </Box>
  );
}
