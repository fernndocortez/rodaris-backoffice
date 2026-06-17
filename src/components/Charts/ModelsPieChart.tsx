import ReactECharts from "echarts-for-react";
import { Card, Typography } from "@mui/material";

export default function ModelsPieChart() {
  const chart = {
    tooltip: { trigger: "item" },
    series: [
      {
        type: "pie",
        radius: "60%",
        data: [
          { value: 55, name: "gpt-4.1" },
          { value: 25, name: "gpt-3.5" },
          { value: 15, name: "embedding-3-small" },
          { value: 5, name: "gpt-4-mini" }
        ],
        itemStyle: {
          borderRadius: 6,
          borderColor: "#fff",
          borderWidth: 2
        }
      }
    ]
  };

  return (
    <Card elevation={0} sx={{ p: 2, borderRadius: "16px", border: "1px solid #eee" }}>
      <Typography fontSize="14px" mb={1}>
        Uso por modelo
      </Typography>
      <ReactECharts option={chart} style={{ height: 280 }} />
    </Card>
  );
}
