import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
  Checkbox,
  Button,
  Modal,
  TextField,
  Stack,
} from "@mui/material";
import Layout from "../components/DashboardLayout";
import DashboardHeader from "../components/Dashboard/DashboardHeader";
import { Helmet } from "react-helmet-async";
import moment from "moment";
import { useParams, useLocation, useNavigate } from "react-router-dom";

import { getDelivers, changeStatus, changeNotDeliver, changeDelivered } from "../api/deliver";
import { getDrivers } from "../api/drivers";
import SmallSelect from "../components/Inputs/SmallSelect";
import SmallInput from "../components/Inputs/SmallInput";

/* =========================
   STYLES
========================= */
const headerStyle = {
  fontSize: 12,
  fontWeight: 500,
  backgroundColor: "#fafafa",
  borderBottom: "1px solid #eee",
};

const rowStyle = {
  fontSize: 12,
  borderBottom: "1px solid #f2f2f2",
  alignItems: "center",
};

const checkboxStyle = {
  padding: "0px",
  color: "#000",
  "&.Mui-checked": { color: "#000" },
};

const noPickedReasons = [
  { value: "no_response", label: "Cliente no respondió" },
  { value: "wrong_address", label: "Dirección incorrecta" },
  { value: "customer_absent", label: "Cliente ausente" },
  { value: "rejected", label: "Pedido rechazado" },
  { value: "other", label: "Otro" },
];


export default function ProductsPage() {

  const location = useLocation();


  const [readyOrders, setReadyOrders] = useState<any[]>([]);
  const [pickedOrders, setPickedOrders] = useState<any[]>([]);
  const [drivers, setDrivers] = useState<any[]>([]);

  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [selectedPicked, setSelectedPicked] = useState<string[]>([]);
  const [selectedDriver, setSelectedDriver] = useState("");

  const [zoneReady, setZoneReady] = useState("");
  const [zonePicked, setZonePicked] = useState("");
  const [driverPicked, setDriverPicked] = useState("");

  const [noPickedOrder, setNoPickedOrder] = useState<any>(null);
  const [noPickedReason, setNoPickedReason] = useState("");
  const [noPickedNote, setNoPickedNote] = useState("");

  const [codeReady, setCodeReady] = useState("");
  const [codePicked, setCodePicked] = useState("");

  /* =========================
     LOAD DATA
  ========================= */
  useEffect(() => {
    const fetchData = async () => {
      const [ordersRes, driversRes] = await Promise.all([
        getDelivers(),
        getDrivers(),
      ]);

      if (ordersRes.data.status) {
        const orders = ordersRes.data.data;
        setReadyOrders(orders.filter((o: any) => o.status_type === "ready"));
        setPickedOrders(orders.filter((o: any) => o.status_type === "picked_up"));
      }

      if (driversRes.data.status) {
        setDrivers(driversRes.data.data);
      }
    };

    fetchData();
  }, []);

  /* =========================
     FILTERS
  ========================= */
  const zones = useMemo(() => {
    const all = [...readyOrders, ...pickedOrders].map((o) => o.geozone_name);
    return Array.from(new Set(all));
  }, [readyOrders, pickedOrders]);

//   const filteredReady = readyOrders.filter(
//     (o) => !zoneReady || o.geozone_name === zoneReady
//   );

//   const filteredPicked = pickedOrders.filter(
//     (o) =>
//       (!zonePicked || o.geozone_name === zonePicked) &&
//       (!driverPicked || o.delivered_by_id === driverPicked)
//   );

  const filteredReady = readyOrders.filter(
    (o) =>
        (!zoneReady || o.geozone_name === zoneReady) &&
        (!codeReady ||
        o.code.toLowerCase().includes(codeReady.toLowerCase()))
  );

  const filteredPicked = pickedOrders.filter(
    (o) =>
        (!zonePicked || o.geozone_name === zonePicked) &&
        (!driverPicked || o.delivered_by_id === driverPicked) &&
        (!codePicked ||
        o.code.toLowerCase().includes(codePicked.toLowerCase()))
  );

  /* =========================
     COUNTER BY DRIVER
  ========================= */
  const driverCounters = useMemo(() => {
    const map: Record<string, number> = {};
    pickedOrders.forEach((o) => {
      if (o.delivered_by_id) {
        map[o.delivered_by_id] = (map[o.delivered_by_id] || 0) + 1;
      }
    });
    return map;
  }, [pickedOrders]);

  /* =========================
     SELECT ALL
  ========================= */
  const allReadySelected =
    filteredReady.length > 0 &&
    selectedOrders.length === filteredReady.length;

  const allPickedSelected =
    filteredPicked.length > 0 &&
    selectedPicked.length === filteredPicked.length;

  /* =========================
     ASSIGN READY → PICKED
  ========================= */
  const assignOrders = async () => {
    if (!selectedDriver || !selectedOrders.length) return;

    const driver = drivers.find((d) => d.id === selectedDriver);

    await changeStatus({
      driverId: selectedDriver,
      orders: selectedOrders,
      status_type: "picked_up",
    });

    const assigned = readyOrders.filter((o) =>
      selectedOrders.includes(o.id)
    );

    setPickedOrders((prev) => [
      ...prev,
      ...assigned.map((o) => ({
        ...o,
        status_type: "picked_up",
        delivered_by_id: driver?.id,
        delivered_by: driver?.fullname,
      })),
    ]);

    setReadyOrders((prev) =>
      prev.filter((o) => !selectedOrders.includes(o.id))
    );

    setSelectedOrders([]);
    setSelectedDriver("");
  };

  /* =========================
     PICKED → DELIVERED
  ========================= */
  const markDeliveredBulk = async () => {
    console.log({
        orders: selectedPicked,
    });

    await changeDelivered({
        orders: selectedPicked,
    });

    setPickedOrders((prev) =>
        prev.filter((o) => !selectedPicked.includes(o.id))
    );

    setSelectedPicked([]);
  };

  /* =========================
     NO PICKED
  ========================= */
  const confirmNoPicked = async () => {
    if (!noPickedOrder || !noPickedReason) return;

    const payload = {
        order_id: noPickedOrder.id,
        reason: noPickedReason,
        note: noPickedNote,
    };

    await changeNotDeliver(payload);

    console.log("NO_PICKED_PAYLOAD:", payload);

    setPickedOrders((prev) =>
        prev.filter((o) => o.id !== noPickedOrder.id)
    );

    setNoPickedOrder(null);
    setNoPickedReason("");
    setNoPickedNote("");
  };

  /* =========================
    SYNC SELECTION WITH FILTERS
  ========================= */
  useEffect(() => {
    setSelectedOrders((prev) =>
        prev.filter((id) => filteredReady.some((o) => o.id === id))
    );
  }, [filteredReady]);

  useEffect(() => {
    setSelectedPicked((prev) =>
        prev.filter((id) => filteredPicked.some((o) => o.id === id))
    );
  }, [filteredPicked]);

  useEffect(() => {
    setNoPickedOrder(null);
    setNoPickedReason("");
    setNoPickedNote("");
  }, [location.pathname]);


  return (
    <Layout>
      <Helmet>
        <title>Domus - Asignación de pedidos</title>
      </Helmet>

      <DashboardHeader title="Asignación de pedidos" />

      <Box sx={{ p: 4 }}>
        <Grid container spacing={3}>
          {/* ================= READY ================= */}
          <Grid item xs={12}>
            <Paper elevation={0}>
              <Box sx={{ p: 2, display: "flex", justifyContent: "space-between" }}>
                <Typography fontWeight={600}>
                  Pedidos listos para asignar
                </Typography>
                




                <Button
                    variant="contained"
                    disabled={!selectedOrders.length || !selectedDriver}
                    onClick={assignOrders}
                    sx={{
                        backgroundColor: "#000",
                        textTransform: "none",
                        fontSize: "12px",
                        minHeight: 35,
                        height: 35,
                        px: 3,
                        boxShadow: "none",
                        borderRadius: "10px",
                        "&:hover": {
                        backgroundColor: "#222",
                        boxShadow: "none",
                        },
                    }}
                    >
                    Asignar pedidos
                </Button>

                    
              </Box>
              <Box sx={{ p: 2 }}>
                

                <Stack direction="row" spacing={2} mt={2}>
                  <SmallInput 
                    placeholder="Buscar por código de pedido"
                    value={codeReady}
                    onChange={(e : any) => setCodeReady(e.target.value)}
                  />
                  
                  <SmallSelect
                    value={zoneReady}
                    onChange={(e) => setZoneReady(e.target.value as string)}
                    placeholder="Todas las zonas"
                    options={[
                        { value: "", label: "Todas las zonas" },
                        ...zones.map((z) => ({ value: z, label: z })),
                    ]}
                  />

                  <SmallSelect
                    value={selectedDriver}
                    onChange={(e) =>
                      setSelectedDriver(e.target.value as string)
                    }
                    placeholder="Selecciona motorizado"
                    options={[
                        { value: "", label: "Todos los motorizados" },
                        ...drivers.map((d) => ({
                        value: d.id,
                        label: `${d.fullname} (${driverCounters[d.id] || 0})`,
                        })),
                    ]}
                  />

                  
                </Stack>
              </Box>

              {/* TABLA READY */}
              <Box sx={{ p: 2 }}>
                <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #f0f0f0" }}>
                  <Box sx={{ display: "grid", gridTemplateColumns: "40px 1.5fr 1.5fr 1fr 2fr 1fr", px: 3, py: 1.5, ...headerStyle }}>
                    <Checkbox
                      size="small"
                      sx={checkboxStyle}
                      checked={allReadySelected}
                      indeterminate={selectedOrders.length > 0 && !allReadySelected}
                      onChange={(e) =>
                        setSelectedOrders(
                          e.target.checked ? filteredReady.map((o) => o.id) : []
                        )
                      }
                    />
                    <span>Código</span>
                    <span>Cliente</span>
                    <span>Zona</span>
                    <span>Dirección</span>
                    <span>Hora</span>
                  </Box>

                  {filteredReady.map((order) => (
                    <Box key={order.id} sx={{ display: "grid", gridTemplateColumns: "40px 1.5fr 1.5fr 1fr 2fr 1fr", px: 3, py: 1.5, ...rowStyle }}>
                      <Checkbox
                        size="small"
                        sx={checkboxStyle}
                        checked={selectedOrders.includes(order.id)}
                        onChange={(e) =>
                          setSelectedOrders((prev) =>
                            e.target.checked
                              ? [...prev, order.id]
                              : prev.filter((id) => id !== order.id)
                          )
                        }
                      />
                      <span>{order.code}</span>
                      <span>{order.customer}</span>
                      <span>{order.geozone_name}</span>
                      <span>{order.street}</span>
                      <span>{order.order_date}</span>
                    </Box>
                  ))}
                </Paper>
              </Box>
            </Paper>
          </Grid>

          {/* ================= PICKED ================= */}
          <Grid item xs={12}>
            <Paper elevation={0}>
              <Box sx={{ p: 2, display: "flex", justifyContent: "space-between" }}>
                <Typography fontWeight={600}>
                  Pedidos en reparto
                </Typography>
                

                <Button
                    variant="contained"
                    disabled={!selectedPicked.length}
                    onClick={markDeliveredBulk}
                    sx={{
                        backgroundColor: "#000",
                        textTransform: "none",
                        fontSize: "12px",
                        minHeight: 35,
                        height: 35,
                        px: 3,
                        boxShadow: "none",
                        borderRadius: "10px",
                        "&:hover": {
                        backgroundColor: "#222",
                        boxShadow: "none",
                        },
                    }}
                    >
                    Marcar entregados
                </Button>


              </Box>

              {/* FILTROS PICKED */}
              <Box sx={{ p: 2, display: "flex", gap: 2 }}>
                <SmallInput 
                    placeholder="Buscar por código de pedido"
                    value={codePicked}
                    onChange={(e : any) => setCodePicked(e.target.value)}
                />

                <SmallSelect
                  value={zonePicked}
                  onChange={(e) => setZonePicked(e.target.value as string)}
                  placeholder="Todas las zonas"
                  options={[
                        { value: "", label: "Todas las zonas" },
                        ...zones.map((z) => ({ value: z, label: z })),
                    ]}
                />

                <SmallSelect
                    value={driverPicked}
                    onChange={(e) => setDriverPicked(e.target.value as string)}
                    placeholder="Todos los motorizados"
                    options={[
                        { value: "", label: "Todos los motorizados" },
                        ...drivers.map((d) => ({
                        value: d.id,
                        label: `${d.fullname} (${driverCounters[d.id] || 0})`,
                        })),
                    ]}
                />

              </Box>

              {/* TABLA PICKED */}
              <Box sx={{ p: 2 }}>
                <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #f0f0f0" }}>
                  <Box sx={{ display: "grid", gridTemplateColumns: "40px 1.5fr 1.5fr 1fr 2fr 1fr", px: 3, py: 1.5, ...headerStyle }}>
                    <Checkbox
                      size="small"
                      sx={checkboxStyle}
                      checked={allPickedSelected}
                      indeterminate={selectedPicked.length > 0 && !allPickedSelected}
                      onChange={(e) =>
                        setSelectedPicked(
                          e.target.checked ? filteredPicked.map((o) => o.id) : []
                        )
                      }
                    />
                    <span>Código</span>
                    <span>Motorizado Asignado</span>
                    <span>Zona</span>
                    <span>Dirección</span>
                    <span>Acciones</span>
                  </Box>

                  {filteredPicked.map((order) => (
                    <Box key={order.id} sx={{ display: "grid", gridTemplateColumns: "40px 1.5fr 1.5fr 1fr 2fr 1fr", px: 3, py: 1.5, ...rowStyle }}>
                      <Checkbox
                        size="small"
                        sx={checkboxStyle}
                        checked={selectedPicked.includes(order.id)}
                        onChange={(e) =>
                          setSelectedPicked((prev) =>
                            e.target.checked
                              ? [...prev, order.id]
                              : prev.filter((id) => id !== order.id)
                          )
                        }
                      />
                      <span>{order.code}</span>
                      <span>{order.delivered_by}</span>
                      <span>{order.geozone_name}</span>
                      <span>{order.street}</span>
                        
                      <Button
                        variant="contained"
                        onClick={() => setNoPickedOrder(order)}
                        sx={{
                            backgroundColor: "#a00d0d",
                            textTransform: "none",
                            fontSize: "12px",
                            minHeight: 25,
                            height: 25,
                            px: 3,
                            boxShadow: "none",
                            borderRadius: "5px",
                            "&:hover": {
                            backgroundColor: "#222",
                            boxShadow: "none",
                            },
                        }}
                        >
                        No entregado
                      </Button>

                    
                    </Box>
                  ))}
                </Paper>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Box>

      {/* ================= MODAL NO PICKED ================= */}
      {noPickedOrder && (
        <Modal
            open
            onClose={() => setNoPickedOrder(null)}
        >
            <Paper sx={{ p: 3, width: 420, m: "auto", mt: 15 }}>
            <Typography fontWeight={600} mb={2}>
                Pedido no entregado
            </Typography>

            <SmallSelect
                value={noPickedReason}
                onChange={(e) => setNoPickedReason(e.target.value as string)}
                placeholder="Selecciona un motivo"
                options={noPickedReasons}
            />

            <SmallInput
                fullWidth
                rows={3}
                placeholder="Observación adicional"
                value={noPickedNote}
                onChange={(e : any) => setNoPickedNote(e.target.value)}
                sx={{ mt: 2 }}
            />

            <Stack direction="row" spacing={2} mt={3} justifyContent="flex-end">

                <Button
                    variant="contained"
                    onClick={() => setNoPickedOrder(null)}
                    sx={{
                        backgroundColor: "#cdcdcd",
                        color: '#000',
                        textTransform: "none",
                        fontSize: "12px",
                        minHeight: 35,
                        height: 35,
                        px: 3,
                        boxShadow: "none",
                        borderRadius: "5px",
                        "&:hover": {
                        backgroundColor: "#c2c2c2",
                        boxShadow: "none",
                        },
                    }}
                    >
                    Cancelar
                </Button>

                <Button
                    variant="contained"
                    onClick={confirmNoPicked}
                    sx={{
                        backgroundColor: "#000",
                        textTransform: "none",
                        fontSize: "12px",
                        minHeight: 35,
                        height: 35,
                        px: 3,
                        boxShadow: "none",
                        borderRadius: "5px",
                        "&:hover": {
                        backgroundColor: "#222",
                        boxShadow: "none",
                        },
                    }}
                    >
                    Confirmar
                </Button>

                    
                
                
            </Stack>
            </Paper>
        </Modal>
       )}
    </Layout>
  );
}
