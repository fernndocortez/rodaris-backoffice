import { Box, Card, Typography, Avatar, Divider } from "@mui/material";
import BlockIcon from "@mui/icons-material/Block";

const products = [
  {
    name: "Ceviche Carretillero",
    stock: 10,
    sold: 0,
    remaining: 10,
    image:
      "https://images.unsplash.com/photo-1604908177522-4024e8cdebc3?auto=format&fit=crop&w=200&q=60"
  },
  {
    name: "Arroz con pato",
    stock: 10,
    sold: 0,
    remaining: 10,
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=200&q=60"
  },
  {
    name: "Tiramisu",
    stock: 10,
    sold: 0,
    remaining: 10,
    image:
      "https://images.unsplash.com/photo-1612198527843-52d69e1e8efe?auto=format&fit=crop&w=200&q=60"
  },
  {
    name: "Chicha morada",
    stock: 10,
    sold: 0,
    remaining: 10,
    image:
      "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?auto=format&fit=crop&w=200&q=60"
  }
];

export default function ScheduledProducts() {
  return (
    <Card
      elevation={0}
      sx={{
        p: 2,
        borderRadius: "16px",
        border: "1px solid #eee"
      }}
    >
      {/* título */}
      <Typography fontSize="14px" mb={2}>
        Productos programados
      </Typography>

      {/* header */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "1.6fr 0.6fr 0.6fr 0.6fr 1fr",
          px: 1,
          pb: 1,
          color: "text.secondary",
          fontSize: "11px"
        }}
      >
        <Typography sx={{fontSize: '13px'}}>Producto</Typography>
        <Typography sx={{fontSize: '13px'}}>Stock</Typography>
        <Typography sx={{fontSize: '13px'}}>Vendido</Typography>
        <Typography sx={{fontSize: '13px'}}>Restante</Typography>
        <Typography sx={{fontSize: '13px'}}></Typography>
      </Box>

      <Divider />

      {/* items */}
      {products.map((p, i) => (
        <Box key={i} sx={{ py: 1 }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1.6fr 0.6fr 0.6fr 0.6fr 1fr",
              alignItems: "center",
              px: 1
            }}
          >
            {/* Product + image */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Avatar src={p.image} sx={{ width: 30, height: 30, borderRadius: "8px" }} />
              <Typography fontSize="13px">{p.name}</Typography>
            </Box>

            {/* stock */}
            <Typography fontSize="13px">{p.stock}</Typography>

            {/* sold */}
            <Typography fontSize="13px">{p.sold}</Typography>

            {/* remaining */}
            <Typography fontSize="13px">{p.remaining}</Typography>

            {/* disable */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                fontSize: "13px",
                color: "#d32f2f",
                cursor: "pointer",
                "&:hover": { opacity: 0.7 }
              }}
            >
              <BlockIcon sx={{ fontSize: 17 }} />
              Inhabilitar venta
            </Box>
          </Box>

          {/* Divider únicamente entre items */}
          {i < products.length - 1 && <Divider sx={{ mt: 1 }} />}
        </Box>
      ))}
    </Card>
  );
}
