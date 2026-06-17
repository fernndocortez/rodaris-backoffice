import { Box, Typography, Tabs, Tab, Button } from "@mui/material";
import { useState } from "react";
import ClientMap from "./ClientMap";

interface ClientLocation {
  id: number;
  name: string;
  lat: number;
  lng: number;
}

interface Agent {
  id: number;
  name: string;
  status: string;
  locationId: number;
}

interface Client {
  id: number;
  name: string;
  totalAgents: number;
  totalAlerts: number;
  active: boolean;
  locations: ClientLocation[];
  agents?: Agent[];
}

export default function ClientDetailPanel({
  client,
  isLoaded,
}: {
  client: Client | null;
  isLoaded: boolean;
}) {
  const [tab, setTab] = useState<"sedes" | "agentes" | "mapa" | "detalles">("sedes");

  const [agentSearch, setAgentSearch] = useState("");

  if (!client)
    return (
      <Box
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "#999",
          fontSize: 14,
          gap: 1, // espacio entre imagen y texto
        }}
      >
        <img
          src="/assets/icons/dashboard/mouse-pointer-click.png"
          alt="icon"
          style={{ width: 60, height: 60, opacity: 0.7, marginBottom: 10 }}
        />

        Selecciona un cliente para ver sus detalles
      </Box>
    );

  // Filtro de agentes
  const filteredAgents =
    client.agents?.filter((a) =>
      a.name.toLowerCase().includes(agentSearch.toLowerCase())
    ) || [];

  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* ---------- HEADER CLIENTE ---------- */}
      <Box sx={{ p: 3, borderBottom: "1px solid #f2f2f2" }}>
        <Typography
          sx={{
            fontSize: 18,
            fontWeight: 600,
            color: "#111",
            mb: 0.5,
          }}
        >
          {client.name}
        </Typography>

        <Typography sx={{ fontSize: 13, color: "#666" }}>
          {client.totalAgents} agentes • {client.totalAlerts} alertas
        </Typography>
      </Box>

      {/* ---------- TABS ---------- */}
      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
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
        <Tab value="sedes" label="Sedes" />
        <Tab value="agentes" label="Agentes" />
        <Tab value="mapa" label="Mapa" />
        <Tab value="detalles" label="Detalles" />
      </Tabs>

      {/* ---------- CONTENIDO ---------- */}
      <Box sx={{ flexGrow: 1, overflow: "auto" }}>
        {/* ---------- TAB: SEDES ---------- */}
        {tab === "sedes" && (
          <Box sx={{ p: 0 }}>
            {client.locations.map((loc) => (
              <Box
                key={loc.id}
                sx={{
                  p: 2,
                  borderBottom: "1px solid #e5e5e5",
                  background: "#fff",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
                  transition: "0.2s ease",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "#111",
                      mb: 0.8,
                    }}
                  >
                    {loc.name}
                  </Typography>

                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box
                      component="img"
                      src="/assets/icons/alert/map-pin-house.png"
                      sx={{ width: 14, height: 14, opacity: 0.7 }}
                    />

                    <Typography sx={{ fontSize: 12, color: "#666" }}>
                      {loc.lat.toFixed(4)}, {loc.lng.toFixed(4)}
                    </Typography>
                  </Box>
                </Box>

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
                  Editar
                </Button>
              </Box>
            ))}

            {client.locations.length === 0 && (
              <Typography
                sx={{
                  color: "#999",
                  fontSize: 14,
                  textAlign: "center",
                  py: 3,
                }}
              >
                Este cliente no tiene sedes registradas.
              </Typography>
            )}
          </Box>
        )}

        {/* ---------- TAB: AGENTES ---------- */}
        {tab === "agentes" && (
          <Box sx={{ p: 0 }}>
            {/* SEARCH INPUT */}
            <Box sx={{ p: 2 }}>
            <input
              placeholder="Buscar agente..."
              value={agentSearch}
              onChange={(e) => setAgentSearch(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "10px",
                border: "1px solid #e0e0e0",
                fontSize: "13px",
                fontFamily: "Poppins, sans-serif",
                outline: "none",
                background: "#fafafa",
              }}
            />
            </Box>

            {/* LISTA DE AGENTES */}
            {filteredAgents.map((ag) => (
              <Box
                key={ag.id}
                sx={{
                  p: 2,
                  borderBottom: "1px solid #e5e5e5",
                  background: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Box>
                  <Typography
                    sx={{ fontSize: 13, fontWeight: 600, color: "#111" }}
                  >
                    {ag.name}
                  </Typography>
                  <Typography sx={{ fontSize: 12, color: "#666", mt: 0.5 }}>
                    Estado: {ag.status}
                  </Typography>
                </Box>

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
                  Ver
                </Button>
              </Box>
            ))}

            {filteredAgents.length === 0 && (
              <Typography sx={{ fontSize: 13, color: "#999", textAlign: "center", mt: 2 }}>
                No se encontraron agentes.
              </Typography>
            )}
          </Box>
        )}

        {/* ---------- TAB: MAPA ---------- */}
        {tab === "mapa" && (
          <ClientMap isLoaded={isLoaded} locations={client.locations} />
        )}

        {/* ---------- TAB: DETALLES ---------- */}
        {tab === "detalles" && (
          <Box sx={{ p: 3 }}>
            <Typography sx={{ fontSize: 13, color: "#666", lineHeight: 1.6 }}>
              Aquí puedes agregar información adicional del cliente: descripción,
              datos de facturación, contactos, parámetros de configuración,
              límites, reglas, horarios, etc.
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}
