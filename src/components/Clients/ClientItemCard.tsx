import { Box, Typography, Button } from "@mui/material";

export default function ClientItemCard({
  client,
  showButton = false,
}: {
  client: any;
  showButton: boolean
  
}) {
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
      }}
    >
      {/* ---------- IZQUIERDA: TEXTOS ---------- */}
      <Box sx={{ flex: 1 }}>
        <Typography
          sx={{
            fontSize: 13,
            fontWeight: 600,
            color: "#111",
            mb: 0.5,
          }}
        >
          {client.name}
        </Typography>

        <Typography
          sx={{
            fontSize: 12,
            color: "#666",
            mb: 0.3,
            display: "flex",
            alignItems: "center",
          }}
        >
          <Box
            component="img"
            src="/assets/icons/alert/map-pin-house.png"
            alt="clock"
            sx={{ width: 15, height: 15, mr: 1 }}
          />
          {client.locations.length} sedes
        </Typography>

        <Typography
          sx={{
            fontSize: 12,
            color: "#666",
            mb: 0.3,
            display: "flex",
            alignItems: "center",
          }}
        >
          <Box
            component="img"
            src="/assets/icons/alert/users.png"
            alt="location"
            sx={{ width: 15, height: 15, mr: 1 }}
          />
          {client.totalAgents} agentes
        </Typography>

        <Typography sx={{ fontSize: 12, color: "#888", mt: 1 }}>
          {client.totalAlerts} alertas emitidas
        </Typography>
      </Box>

      {/* ---------- DERECHA: BOTÓN “ATENDER” ---------- */}
      {showButton && (
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#111",
            color: "#fff",
            textTransform: "none",
            fontSize: 12,
            px: 2,
            py: 0.3,
            borderRadius: "10px",
            height: "fit-content",
            boxShadow: "none",
            "&:hover": {
                backgroundColor: "#222",
                boxShadow: "none",
            },
          }}
        >
          Atender
        </Button>
      )}
    </Box>
  );
}


