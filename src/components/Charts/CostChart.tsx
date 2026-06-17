import ReactECharts from "echarts-for-react";
import { Card, Typography } from "@mui/material";

export default function CostChart() {
  const costChart = {
    tooltip: { trigger: "axis" },
    grid: { left: 40, right: 20, top: 20, bottom: 30 },
    xAxis: {
      type: "category",
      data: ["1 Ene", "2 Ene", "3 Ene", "4 Ene", "5 Ene"],
      axisLine: { lineStyle: { color: "#ccc" } }
    },
    yAxis: {
      type: "value",
      axisLine: { show: false },
      splitLine: { lineStyle: { color: "#eee" } }
    },
    series: [
      {
        type: "bar",
        data: [3.2, 4.1, 2.8, 5.4, 6.3],
        itemStyle: {
          borderRadius: [5, 5, 0, 0],
          color: "#000"
        }
      }
    ]
  };

  return (
    <Card elevation={0} sx={{ p: 2, borderRadius: "16px", border: "1px solid #eee" }}>
      <Typography fontSize="14px" mb={1}>
        Costos diarios ($)
      </Typography>
      <ReactECharts option={costChart} style={{ height: 250 }} />
    </Card>
  );
}
