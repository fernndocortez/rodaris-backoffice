import { Box, Typography, Button, Switch } from "@mui/material";
import { setCouponStatus } from "../../api/coupons";
import { useState } from "react";

export default function CouponItemCard({
  coupon,
  showButton = false,
  onStatusChange,
}: {
  coupon: any;
  showButton: boolean;
  onStatusChange?: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const checked = coupon.active === 1;

  const handleToggle = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const checked = e.target.checked;

    try {
      setLoading(true);

      await setCouponStatus({
        id: coupon.id,
        checked: checked ? 1 : 2,
      });

      onStatusChange?.(); // 🔁 refresca data
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  

  const getCouponImage = (type: "percentage" | "fixed") => {
    if (type === "percentage") {
      return "/assets/icons/coupons/percentage.png";
    }
    return "/assets/icons/coupons/fixed.png";
  };



  return (
    <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between" }}>
      {/* IZQUIERDA */}
      <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
        <Box
          component="img"
          src={getCouponImage(coupon.type)}
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2,
            objectFit: "contain",
            background: "#fafafa",
          }}
        />

        <Box>
          <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
            {coupon.code}
          </Typography>

          <Typography
            sx={{
              fontSize: 12,
              color: "#666",
              mb: 0.5,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Box
              component="img"
              src="/assets/icons/alert/clock.png"
              alt="clock"
              sx={{ width: 15, height: 15, mr: 1 }}
            />
            {coupon.start_date} al {coupon.end_date}
          </Typography>

          <Typography sx={{ fontSize: 12 }}>
            {coupon.type === "percentage"
              ? `${coupon.discount_value}% de descuento`
              : `S/ ${coupon.discount_value} de descuento`}
          </Typography>
        </Box>
      </Box>


      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          justifyContent: "center",
          gap: 0.5,
        }}
      >
        <Switch size="small" checked={checked} onChange={handleToggle}
          disabled={loading} />

        <Typography
          sx={{
            fontSize: 12,
            color: "#666",
          }}
        >
          {coupon.uses} / {coupon.max_uses}
        </Typography>
      </Box>

    </Box>
  );
}

