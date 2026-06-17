import { Card, Typography, Box, Divider, Avatar } from "@mui/material";

/* =========================
   TYPES
========================= */
interface RankingItem {
  name: string;
  total_quantity: number;
  total_amount: number;
  main_image: string;
}

interface Props {
  title: string;
  items: RankingItem[];
}

/* =========================
   COMPONENT
========================= */
export default function RankingList({ title, items }: Props) {
  if (!items.length) {
    return (
      <Card
        elevation={0}
        sx={{
          p: 2,
          borderRadius: "16px",
          border: "1px solid #eee",
          height: "100%",
        }}
      >
        <Typography fontSize="14px">{title}</Typography>
        <Typography fontSize="13px" color="text.secondary" mt={2}>
          Sin datos
        </Typography>
      </Card>
    );
  }

  return (
    <Card
      elevation={0}
      sx={{
        p: 2,
        borderRadius: "16px",
        border: "1px solid #eee",
        height: "100%",
      }}
    >
      <Typography fontSize="14px" mb={1}>
        {title}
      </Typography>

      {items.map((item, i) => (
        <Box key={item.name} sx={{ py: 1 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {/* IZQUIERDA */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Avatar
                src={item.main_image}
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: "8px",
                }}
              />

              <Box>
                <Typography fontSize="14px" fontWeight={500}>
                  {`${i + 1}. ${item.name}`}
                </Typography>

                <Typography fontSize="13px" color="text.secondary">
                  Vendidos: {item.total_quantity}
                </Typography>
              </Box>
            </Box>

            {/* DERECHA */}
            <Typography fontSize="14px" fontWeight={600}>
              S/ {item.total_amount}
            </Typography>
          </Box>

          {i < items.length - 1 && <Divider sx={{ mt: 1 }} />}
        </Box>
      ))}
    </Card>
  );
}
