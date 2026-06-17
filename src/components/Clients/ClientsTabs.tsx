import { Tabs, Tab } from "@mui/material";

interface Props {
  tab: "active" | "inactive";
  onChange: (v: "active" | "inactive") => void;
}

export default function ClientsTabs({ tab, onChange }: Props) {
  return (
    <Tabs
      value={tab}
      onChange={(e, v) => onChange(v)}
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
      <Tab label="Activos" value="active" />
      <Tab label="Inactivos" value="inactive" />
    </Tabs>
  );
}


