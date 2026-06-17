import ReactECharts from "echarts-for-react";
import { Card, Typography } from "@mui/material";

export default function UsageChart() {
  const usageChart = {
    tooltip: { trigger: "axis" },
    grid: { left: 40, right: 20, top: 20, bottom: 30 },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: ["Lun", "Mar", "Mié", "Jue", "Vie"],
      axisLine: { lineStyle: { color: "#ccc" } }
    },
    yAxis: {
      type: "value",
      axisLine: { show: false },
      splitLine: { lineStyle: { color: "#eee" } }
    },
    series: [
      {
        type: "line",
        smooth: true,
        showSymbol: false,
        lineStyle: { width: 2, color: "#000" },
        areaStyle: { color: "rgba(0,0,0,0.08)" },
        data: [120, 220, 180, 260, 300]
      }
    ]
  };

  return (
    <Card elevation={0} sx={{ p: 2, borderRadius: "16px", border: "1px solid #eee" }}>
      <Typography fontSize="14px" mb={1}>
        Tokens usados (últimos 5 días)
      </Typography>
      <ReactECharts option={usageChart} style={{ height: 250 }} />
    </Card>
  );
}
