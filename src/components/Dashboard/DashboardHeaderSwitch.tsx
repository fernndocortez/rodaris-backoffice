import { useEffect, useState } from "react";
import { Box, Typography, Switch } from "@mui/material";
import { Add } from "@mui/icons-material";
import { ReactNode } from "react";
import { styled } from "@mui/material/styles";
import { updateSystem } from "../../api/system";

interface Props {
  mainStats: any; // recibe mainStats.systemActive true/false
  title: string;
  initialState?: boolean;
  onAddFilter?: () => void;
  actionLabel?: string;
  actionIcon?: ReactNode;
}

const ImageSwitch = styled(Switch)(() => ({
  width: 50,
  height: 28,
  padding: 0,

  "& .MuiSwitch-switchBase": {
    padding: 2,
    "&.Mui-checked": {
      transform: "translateX(22px)",
      "& .MuiSwitch-thumb": {
        backgroundImage: "url(/assets/check/checked.png)",
      },
      "& + .MuiSwitch-track": {
        backgroundColor: "#fff",
        opacity: 1,
      },
    },
  },

  "& .MuiSwitch-thumb": {
    width: 24,
    height: 24,
    backgroundImage: "url(/assets/check/unchecked.png)",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "contain",
    backgroundColor: "transparent",
  },

  "& .MuiSwitch-track": {
    borderRadius: 14,
    backgroundColor: "#fff",
    opacity: 1,
    border: "1px solid #e0e0e0",
  },
}));

export default function DashboardHeaderSwitch({
  mainStats,
  title,
  initialState = true,
  onAddFilter,
  actionLabel = "Agregar",
  actionIcon = <Add />,
}: Props) {
  const [checked, setChecked] = useState(initialState);
  const [loading, setLoading] = useState(false);

  // 👉 Sincronizar con mainStats.systemActive al cargar o cambiar
  useEffect(() => {
    console.log('mainStats?.systemActive', mainStats?.systemActive)
    if (mainStats?.systemActive !== undefined) {
      setChecked(mainStats.systemActive);
    }
  }, [mainStats]);

  const handleToggleSystem = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const newState = event.target.checked;
    setChecked(newState);
    setLoading(true);

    try {
      await updateSystem({ status_id: newState ? 1 : 2 }); // 2=activo, 1=inactivo
    } catch (err) {
      console.error("Error cambiando estado del sistema:", err);
      setChecked(!newState); // revertir si hay error
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        width: "100%",
        backgroundColor: "#fff",
        borderBottom: "0.8px solid #e7e7e7",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexDirection: { xs: "column", sm: "row" },
        gap: 2,
        py: 2,
        px: 4,
      }}
    >
      <Typography sx={{ fontSize: "15px" }} fontWeight="medium">
        {title}
      </Typography>

      {/* <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Typography sx={{ fontSize: 13 }}>Estado del sistema</Typography>
        <ImageSwitch
          checked={checked}
          onChange={handleToggleSystem}
          disabled={loading}
        />
      </Box> */}

    </Box>
  );
}
