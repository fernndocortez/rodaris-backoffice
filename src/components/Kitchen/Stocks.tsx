import { useEffect, useState } from "react";
import { Box, Typography, Avatar, CircularProgress, Paper } from "@mui/material";
import { styled } from "@mui/material/styles";
import { getDashboard } from "../../api/dashboard";
import { setProductCurrentlyStatus } from "../../api/product";

const cellStyle = {
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
};


// =========================
// SWITCH ESTILO OPENAI
// =========================
const ImageSwitch = styled((props: any) => <input type="checkbox" {...props} />)(
  () => ({
    width: 50,
    height: 28,
    padding: 0,
    appearance: "none",
    position: "relative",
    borderRadius: 14,
    border: "1px solid #e0e0e0",
    backgroundColor: "#fff",
    cursor: "pointer",

    "&::before": {
      content: '""',
      position: "absolute",
      top: 2,
      left: 2,
      width: 24,
      height: 24,
      borderRadius: "50%",
      backgroundImage: "url(/assets/check/unchecked.png)",
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center",
      backgroundSize: "contain",
      transition: "all 0.3s",
    },

    "&:checked::before": {
      transform: "translateX(22px)",
      backgroundImage: "url(/assets/check/checked.png)",
    },
  })
);

interface StockItem {
  id: string;
  stock: number;
  sold: number;
  name: string;
  main_image: string | null;
  currently_disabled: boolean;
}

export default function DashboardProductTable() {
  const [stocks, setStocks] = useState<StockItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Cargar stocks
  const fetchStocks = async () => {
    try {
      setLoading(true);
      const res: any = await getDashboard();
      if (res.data.status) setStocks(res.data.data.stocks);
    } catch (err) {
      console.error("Error cargando stocks", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStocks();
  }, []);

  // Cambiar estado
  const handleToggleStatus = async (id: string, current: boolean) => {
    try {
      setUpdatingId(id);
      await setProductCurrentlyStatus({
        id,
        status: current ? 2 : 1,
      });
      setStocks((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, currently_disabled: !current } : p
        )
      );
    } catch (err) {
      console.error("Error cambiando estado", err);
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <CircularProgress />;

  return (
    <Box>
      {/* ======================
          TABLE HEADER
      ====================== */}
      <Paper
                elevation={0}
                sx={{
                borderRadius: 3,
                border: "1px solid #f0f0f0",
                overflow: "hidden",
                width: "100%",
                }}
            >
        <Box
            sx={{
            display: "grid",
            gridTemplateColumns: "3fr 1fr 1fr 1fr 1fr",
            px: 3,
            py: 1.5,
            fontSize: 12,
            fontWeight: 500,
            backgroundColor: "#fafafa",
            borderBottom: "1px solid #eee",
            }}
        >
            <span>Producto</span>
            <span>Stock</span>
            <span>Vendido</span>
            <span>Restante</span>
            <span>Estado</span>
        </Box>

        {/* ======================
            ROWS
        ====================== */}
        {stocks.map((item) => (
            <Box
            key={item.id}
            sx={{
                display: "grid",
                gridTemplateColumns: "3fr 1fr 1fr 1fr 1fr",
                px: 3,
                py: 1.5,
                fontSize: 12,
                borderBottom: "1px solid #f2f2f2",
                alignItems: "center",
                gap: 1,
            }}
            >
            {/* Producto */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Avatar
                src={item.main_image || "/assets/icons/product-placeholder.png"}
                variant="rounded"
                sx={{ width: 35, height: 35 }}
                />
                <Typography fontSize={12}>{item.name}</Typography>
            </Box>

            {/* Stock */}
            <span style={cellStyle}>{item.stock}</span>

            {/* Vendido */}
            <span style={cellStyle}>{item.sold}</span>

            {/* Restante */}
            <span style={cellStyle}>{item.stock - item.sold}</span>

            {/* Estado */}
            <Box sx={{ display: "flex", justifyContent: "center" }}>
                {updatingId === item.id ? (
                <CircularProgress size={20} />
                ) : (
                <ImageSwitch
                    checked={!item.currently_disabled}
                    onChange={() =>
                    handleToggleStatus(item.id, item.currently_disabled)
                    }
                />
                )}
            </Box>
            </Box>
        ))}
      </Paper>
    </Box>
  );
}
