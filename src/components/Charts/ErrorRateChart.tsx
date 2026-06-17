import ReactECharts from "echarts-for-react";
import { Card, Typography } from "@mui/material";

/* =========================
   TYPES
========================= */
interface DateStat {
  fecha: string;
  total: number;
}

interface Props {
  generated: DateStat[];
  cancelled: DateStat[];
  created: DateStat[];
}

/* =========================
   COMPONENT
========================= */
export default function ErrorRateChart({
  generated,
  cancelled,
  created,
}: Props) {

  // Eje X → fechas (usamos cualquiera, todas vienen alineadas)
  const xAxisData = generated.map(d =>
    new Date(d.fecha).toLocaleDateString(undefined, {
      day: "2-digit",
      month: "short",
      timeZone: "UTC",
    })
  );

  const chart = {
    tooltip: { trigger: "axis" },
    legend: {
      data: ["Completadas", "Canceladas", "Creadas"],
      top: 0,
    },
    grid: { left: 40, right: 20, top: 40, bottom: 30 },
    xAxis: {
      type: "category",
      data: xAxisData,
      axisLine: { lineStyle: { color: "#ccc" } },
    },
    yAxis: {
      type: "value",
      splitLine: { lineStyle: { color: "#eee" } },
    },
    series: [
      {
        name: "Completadas",
        type: "bar",
        data: generated.map((d) => d.total),
        itemStyle: {
          color: "rgba(47, 204, 175, 0.35)",
          borderRadius: [5, 5, 0, 0],
        },
      },
      {
        name: "Canceladas",
        type: "bar",
        data: cancelled.map((d) => d.total),
        itemStyle: {
          color: "rgba(204, 47, 47, 0.35)",
          borderRadius: [5, 5, 0, 0],
        },
      },
      {
        name: "Creadas",
        type: "bar",
        data: created.map((d) => d.total),
        itemStyle: {
          color: "rgba(77, 104, 240, 0.15)",
          borderRadius: [5, 5, 0, 0],
        },
      },
    ],
  };

  return (
    <Card
      elevation={0}
      sx={{
        p: 2,
        borderRadius: "16px",
        border: "1px solid #eee",
      }}
    >
      <Typography fontSize="14px" mb={1}>
        Órdenes por día
      </Typography>

      <ReactECharts option={chart} style={{ height: 280 }} />
    </Card>
  );
}
