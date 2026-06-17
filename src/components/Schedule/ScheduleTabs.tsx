import { Tabs, Tab } from "@mui/material";

export type ProductTab = "Plato" | "Bebida" | "Postre";

interface ScheduleTabsProps {
  tab: ProductTab;
  onChange: (value: ProductTab) => void;
}

export default function ScheduleTabs({
  tab,
  onChange,
}: ScheduleTabsProps) {
  return (
    <Tabs
      value={tab}
      onChange={(_, v) => onChange(v)}
      variant="fullWidth"
      sx={{
        borderBottom: "1px solid #f2f2f2",
        minHeight: 48,
        "& .MuiTab-root": {
          fontSize: 13,
          textTransform: "none",
          fontWeight: 500,
          color: "#666",
          "&.Mui-selected": { color: "#000" },
        },
        "& .MuiTabs-indicator": {
          backgroundColor: "#000",
          height: 2,
        },
      }}
    >
      <Tab value="Plato" label="Platos" />
      <Tab value="Bebida" label="Bebidas" />
      <Tab value="Postre" label="Postres" />
    </Tabs>
  );
}
