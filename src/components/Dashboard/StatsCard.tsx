import { Card, Box, Typography, Divider } from "@mui/material";

/* =========================
   TYPES
========================= */
interface CancelReason {
  reason: string;
  total: number;
}

interface Props {
  title: string;
  items: CancelReason[];
}

/* =========================
   UTILS
========================= */
const formatReason = (reason: string) =>
  reason.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());

/* =========================
   COMPONENT
========================= */
export default function StatsCard({ title, items }: Props) {
  return (
    <Card
      elevation={0}
      sx={{
        p: 3,
        borderRadius: "16px",
        border: "1px solid #eee",
        height: "100%",
      }}
    >
      <Typography fontSize="14px" color="text.secondary">
        {title}
      </Typography>

      <Box mt={2} sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
        {items.length === 0 && (
          <Typography fontSize="13px" color="text.secondary">
            No hay cancelaciones
          </Typography>
        )}

        {items.map((item, i) => (
          <Box key={item.reason}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography fontSize="13px">
                {`${i + 1}. ${formatReason(item.reason)}`}
              </Typography>

              <Typography fontSize="14px" fontWeight={600}>
                {item.total}
              </Typography>
            </Box>

            {i < items.length - 1 && <Divider sx={{ mt: 1 }} />}
          </Box>
        ))}
      </Box>
    </Card>
  );
}
