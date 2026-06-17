import ReactECharts from "echarts-for-react";
import { Card, Typography } from "@mui/material";

export default function RequestsChart() {
  const chart = {
    tooltip: { trigger: "axis" },
    grid: { left: 40, right: 20, top: 20, bottom: 30 },
    xAxis: {
      type: "category",
      data: ["10:00", "10:10", "10:20", "10:30", "10:40", "10:50"],
      axisLine: { lineStyle: { color: "#ccc" } }
    },
    yAxis: {
      type: "value",
      splitLine: { lineStyle: { color: "#eee" } }
    },
    series: [
      {
        type: "line",
        smooth: true,
        showSymbol: false,
        lineStyle: { width: 2, color: "#000" },
        data: [120, 200, 150, 280, 320, 290]
      }
    ]
  };

  return (
    <Card elevation={0} sx={{ p: 2, borderRadius: "16px", border: "1px solid #eee" }}>
      <Typography fontSize="14px" mb={1}>
        Requests por minuto
      </Typography>
      <ReactECharts option={chart} style={{ height: 250 }} />
    </Card>
  );
}
