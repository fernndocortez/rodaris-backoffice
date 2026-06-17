import { Box, Typography, Avatar } from "@mui/material";
import { ScheduledProduct } from "../../types/Schedule";

interface Props {
  products: ScheduledProduct[];
}

export default function ScheduleDetailPanel({ products }: Props) {
  if (!products.length) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography sx={{ fontSize: 13, color: "#666" }}>
          No hay resultados para el rango seleccionado
        </Typography>
      </Box>
    );
  }

  const dates = products[0].schedule;

  const getAvailableColor = (available: number) => {
    if (available > 0) return "#2e7d32"; // verde suave
    if (available === 0) return "#999";
    return "#d32f2f"; // rojo suave
  };

  return (
    <Box sx={{ width: "100%", overflowX: "auto" }}>
      {/* HEADER */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: `260px repeat(${dates.length}, 1fr)`,
          backgroundColor: "#fafafa",
          borderBottom: "1px solid #eee",
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography sx={{ fontSize: 12, fontWeight: 600 }}>
            Producto
          </Typography>
        </Box>

        {dates.map((d) => (
          <Box
            key={d.date}
            sx={{
              p: 2,
              textAlign: "center",
            }}
          >
            <Typography sx={{ fontSize: 12, fontWeight: 600 }}>
              {d.date}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* ROWS */}
      {products.map((p) => (
        <Box
          key={p.id}
          sx={{
            display: "grid",
            gridTemplateColumns: `260px repeat(${p.schedule.length}, 1fr)`,
            borderBottom: "1px solid #f2f2f2",
            "&:hover": { backgroundColor: "#fafafa" },
          }}
        >
          {/* PRODUCT */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              p: 2,
            }}
          >
            <Avatar
              src={p.main_image}
              variant="rounded"
              sx={{ width: 42, height: 42 }}
            />

            <Box sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 500,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {p.name}
              </Typography>

              <Typography sx={{ fontSize: 12, color: "#666" }}>
                S/ {p.price.toFixed(2)}
              </Typography>
            </Box>
          </Box>

          {/* SCHEDULE */}
          {p.schedule.map((s) => {
            const available = s.stock - s.sold;

            return (
              <Box
                key={s.date}
                sx={{
                  p: 1.5,
                  textAlign: "center",
                  borderLeft: "1px solid #f5f5f5",
                }}
              >
                {/* DISPONIBLE */}
                <Typography
                  sx={{
                    fontSize: 15,
                    fontWeight: 600,
                    color: getAvailableColor(available),
                  }}
                >
                  {available}
                </Typography>

                {/* DETALLE */}
                <Typography sx={{ fontSize: 11, color: "#999" }}>
                  Stock {s.stock} · Vend. {s.sold}
                </Typography>
              </Box>
            );
          })}
        </Box>
      ))}
    </Box>
  );
}
