import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Chip,
  Divider,
  Grid,
  Stack,
  CircularProgress,
  Button,
  Modal,
  TextField,
  MenuItem,
  Paper
} from "@mui/material";
import {
  AccessTime,
  AttachMoney,
  Payment,
  Person,
  LocalPhone,
  Email,
  Place,
} from "@mui/icons-material";
import moment from "moment";
import { getOrderDetail, setOrderStatus } from "../../api/orders";

/* =========================
   TYPES
========================= */

type OrderStatus =
  | "created"
  | "confirmed"
  | "preparing"
  | "ready"
  | "picked_up"
  | "onway"
  | "delivered"
  | "canceled"
  | "no_delivered"
  | string;

interface OrderDetail {
  id: string;
  code: string;
  status_type: OrderStatus;
  total_amount: number;
  currency: string;
  payment_method: string;
  payment_status: string;
  notes?: string;
  customer: string;
  email_customer: string;
  phone_customer: string;
  customer_shipping_zone: string;
  customer_shipping_street: string;
  customer_shipping_reference: string;
  customer_shipping_latitude?: number;
  customer_shipping_longitude?: number;
  order_date: string;
  shipping_method: string;
  cancelled_reason?: string | null;
  deliver_at?: string | null;
  not_delivered_reason?: string | null;
  not_delivered_observation?: string | null;
  detail: {
    quantity: number;
    subtotal: number;
    name: string;
    main_image?: string;
  }[];
}

interface Props {
  orderId: string | null;
}

function KeyValue({
    label,
    children,
    }: {
    label: string;
    children: React.ReactNode;
    }) {
    return (
        <Box>
        <Typography
            fontSize={11}
            color="text.secondary"
            sx={{ lineHeight: 1.4 }}
        >
            {label}
        </Typography>
        <Typography fontSize={13} >
            {children}
        </Typography>
        </Box>
    );
}


/* =========================
   CONFIG
========================= */
const noPickedReasons = [
  { value: "no_response", label: "Cliente no respondió" },
  { value: "wrong_address", label: "Dirección incorrecta" },
  { value: "customer_absent", label: "Cliente ausente" },
  { value: "rejected", label: "Pedido rechazado" },
  { value: "other", label: "Otro" },
];

const STATUS_CONFIG: Record<OrderStatus, { label: string; background: string; color: any }> = {
  created: { label: "Creado", background: '#3f3f3f', color: "default" },
  confirmed: { label: "Confirmado", background: '#3f3f3f', color: "info" },
  preparing: { label: "En preparación", background: '#3f3f3f', color: "warning" },
  ready: { label: "Listo", background: '#3f3f3f', color: "primary" },
  picked_up: { label: "Entregado a repartidor", background: '#3f3f3f', color: "secondary" },
  onway: { label: "En camino", background: '#3f3f3f', color: "secondary" },
  delivered: { label: "Entregado", background: '#3f3f3f', color: "success" },
  canceled: { label: "Cancelado", background: '#3f3f3f', color: "error" },
  no_delivered: { label: "No entregado", background: '#c13030', color: "error" },
};

const cancelReasons = [
  { value: "cliente_no_responde", label: "El cliente no responde" },
  { value: "producto_agotado", label: "Producto agotado" },
  { value: "error_en_orden", label: "Error en la orden" },
  { value: "solicitud_cliente", label: "Cancelado por el cliente" },
  { value: "otro", label: "Otro motivo" },
];

/* =========================
   COMPONENT
========================= */

export default function OrderDetailPanel({ orderId }: Props) {
  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [loading, setLoading] = useState(false);

  const [openCancel, setOpenCancel] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    if (!orderId) return;

    const fetch = async () => {
      setLoading(true);
      const res = await getOrderDetail(orderId);
      if (res.data.status) setOrder(res.data.data);
      setLoading(false);
    };

    fetch();
  }, [orderId]);

  const changeStatus = async (status: OrderStatus, reason?: string) => {
    if (!order) return;
    try {
      setActionLoading(true);
      await setOrderStatus({ uuid: order.id, status, reason });
      setOrder({ ...order, status_type: status });
      setOpenCancel(false);
      setCancelReason("");
    } finally {
      setActionLoading(false);
    }
  };

  const noPickedReasonLabel =
    noPickedReasons.find(r => r.value === order?.not_delivered_reason)?.label
    ?? order?.not_delivered_reason;

  if (!orderId)
    return <Box p={3} color="#999">Selecciona un pedido</Box>;

  if (loading)
    return (
      <Box p={3} display="flex" gap={1} alignItems="center">
        <CircularProgress size={16} />
        <Typography fontSize={13}>Cargando pedido...</Typography>
      </Box>
    );

  if (!order) return null;

  const status = STATUS_CONFIG[order.status_type];

  return (
    <Box height="100%" display="flex" flexDirection="column">
      {/* HEADER */}
      <Box px={3} py={2} borderBottom="1px solid #eee">
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography fontSize={16} fontWeight={500}>
              Pedido #{order.code}
            </Typography>
            <Typography fontSize={12} color="text.secondary">
              {moment.utc(order.order_date).format("DD/MM/YYYY HH:mm")}
            </Typography>
          </Box>
          <Chip
            label={status.label}
            size="small"
            sx={{
                borderRadius: 1,          // ⬅️ semi cuadrado
                fontSize: 13,
                fontWeight: 500,
                height: 32,
                px: 2,
                bgcolor: status.background,
                color: '#fff',
                border: "1px solid rgba(0,0,0,0.08)",
                "& .MuiChip-label": {
                px: 0,
                },
            }}
          />

        </Stack>

        {/* ACTIONS */}
        <Stack direction="row" spacing={1} mt={2}>
          {order.status_type === "created" && (
            <>
              <Button size="small" variant="contained" onClick={() => changeStatus("confirmed")}>
                Confirmar
              </Button>
              <Button size="small" color="error" onClick={() => setOpenCancel(true)}>
                Cancelar
              </Button>
            </>
          )}

          {order.status_type === "confirmed" && (
            <Button size="small" variant="contained" onClick={() => changeStatus("preparing")}>
              En preparación
            </Button>
          )}

          {order.status_type === "preparing" && (
            <Button size="small" variant="contained" onClick={() => changeStatus("ready")}>
              Listo
            </Button>
          )}

          {/* {order.status_type === "ready" && (
            <Button size="small" variant="contained" onClick={() => changeStatus("picked_up")}>
              Entregado a repartidor
            </Button>
          )} */}
        </Stack>
      </Box>

      {/* BODY */}
      <Box p={3} flexGrow={1} overflow="auto">
        <Grid container spacing={3}>
          {/* INFO */}
          <Grid item xs={12} md={4}>
            <Paper
                variant="outlined"
                sx={{
                    p: 2.5,
                    borderRadius: 2,
                    borderColor: "#eee",
                }}
                >
                <Typography
                    fontSize={14}
                    fontWeight={600}
                    mb={2}
                    sx={{ letterSpacing: 0.2 }}
                >
                    Datos del pedido
                </Typography>

                <Stack spacing={2}>
                    <KeyValue label="Fecha">
                    {moment.utc(order.order_date).format("DD/MM/YYYY HH:mm")}
                    </KeyValue>

                    <KeyValue label="Total">
                    {order.currency} {order.total_amount.toFixed(2)}
                    </KeyValue>

                    <KeyValue label="Método de pago">
                    {order.payment_method} · {order.payment_status}
                    </KeyValue>

                    <KeyValue label="Método de envío">
                    {order.shipping_method}
                    </KeyValue>
                </Stack>

                {/* 👇 SOLO SI NO ENTREGADO */}
                {order.status_type === "no_delivered" && (
                  <>
                    <Divider sx={{ my: 2 }} />

                    <Stack spacing={2}>
                      {order.deliver_at && (
                        <KeyValue label="Fecha intento de entrega">
                          {moment.utc(order.deliver_at).format("DD/MM/YYYY HH:mm")}
                        </KeyValue>
                      )}

                      {order.not_delivered_reason && (
                        <KeyValue label="Motivo no entrega">
                          {noPickedReasonLabel}
                        </KeyValue>
                      )}

                      {order.not_delivered_observation && (
                        <KeyValue label="Observación">
                          {order.not_delivered_observation}
                        </KeyValue>
                      )}
                    </Stack>
                  </>
                )}
                
                {order.notes && (
                    <>
                    <Divider sx={{ my: 2 }} />
                    <Typography
                        fontSize={12}
                        color="text.secondary"
                        mb={0.5}
                    >
                        Notas
                    </Typography>
                    <Typography fontSize={13} sx={{ whiteSpace: "pre-line" }}>
                        {order.notes}
                    </Typography>
                    </>
                )}
                </Paper>

          </Grid>

          <Grid item xs={12} md={4}>
            <Paper
                variant="outlined"
                sx={{
                    p: 2.5,
                    borderRadius: 2,
                    borderColor: "#eee",
                }}
                >
                <Typography
                    fontSize={14}
                    fontWeight={600}
                    mb={2}
                    sx={{ letterSpacing: 0.2 }}
                >
                    Cliente
                </Typography>

                <Stack spacing={2}>
                    <KeyValue label="Nombre">
                    {order.customer}
                    </KeyValue>

                    <KeyValue label="Teléfono">
                    <Box
                        component="a"
                        href={`https://wa.me/${order.phone_customer.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                        textDecoration: "none",
                        color: "text.primary",
                        "&:hover": {
                            textDecoration: "underline",
                        },
                        }}
                    >
                        {order.phone_customer}
                    </Box>
                    </KeyValue>

                    <KeyValue label="Correo">
                    <Box
                        component="a"
                        href={`mailto:${order.email_customer}`}
                        sx={{
                        textDecoration: "none",
                        color: "text.primary",
                        "&:hover": {
                            textDecoration: "underline",
                        },
                        }}
                    >
                        {order.email_customer}
                    </Box>
                    </KeyValue>
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Typography
                    fontSize={12}
                    color="text.secondary"
                    mb={0.5}
                >
                    Dirección de envío
                </Typography>

                <Typography fontSize={13}>
                    {order.customer_shipping_street}
                </Typography>

                {order.customer_shipping_reference && (
                    <Typography
                    fontSize={12}
                    color="text.secondary"
                    mt={0.5}
                    sx={{ whiteSpace: "pre-line" }}
                    >
                    Ref: {order.customer_shipping_reference}
                    </Typography>
                )}
            </Paper>

          </Grid>

          {/* MAPA */}
          {order.customer_shipping_latitude && (
            <Grid item xs={12} md={4}>
              <Paper
                variant="outlined"
                sx={{
                    p: 2.5,
                    borderRadius: 2,
                    borderColor: "#eee",
                }}
                >
                <Typography
                    fontSize={14}
                    fontWeight={600}
                    mb={2}
                    sx={{ letterSpacing: 0.2 }}
                >
                    Ubicación de entrega
                </Typography>

                {/* MAPA */}
                <Box
                    sx={{
                    width: "100%",
                    height: 180,
                    borderRadius: 1.5,
                    overflow: "hidden",
                    border: "1px solid #eee",
                    mb: 2,
                    }}
                >
                    <iframe
                    title="Mapa de entrega"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    src={`https://www.google.com/maps?q=${encodeURIComponent(
                        `${order.customer_shipping_street}, ${order.customer_shipping_zone}`
                    )}&output=embed`}
                    />
                </Box>

                <Stack spacing={1.5}>
                    <KeyValue label="Dirección">
                    {order.customer_shipping_street}
                    </KeyValue>

                    {order.customer_shipping_reference && (
                    <KeyValue label="Referencia">
                        {order.customer_shipping_reference}
                    </KeyValue>
                    )}
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Box
                    component="a"
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${order.customer_shipping_street}, ${order.customer_shipping_zone}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                    fontSize: 13,
                    textDecoration: "none",
                    color: "text.secondary",
                    "&:hover": {
                        textDecoration: "underline",
                        color: "text.primary",
                    },
                    }}
                >
                    Abrir en Google Maps
                </Box>
              </Paper>


            </Grid>
          )}
        </Grid>

        {/* PRODUCTOS */}
        <Box mt={2}>
          <Typography fontSize={14} fontWeight={500} mb={2}>
            Productos
          </Typography>

          <Stack spacing={1.5}>
            {order.detail.map((p, i) => (
              <Box
                key={i}
                display="flex"
                alignItems="center"
                gap={2}
                p={2}
                border="1px solid #eee"
                borderRadius={2}
              >
                <Box
                  component="img"
                  src={p.main_image}
                  sx={{ width: 48, height: 48, borderRadius: 1 }}
                />
                <Box flexGrow={1}>
                  <Typography fontSize={13}>{p.name}</Typography>
                  <Typography fontSize={12} color="text.secondary">
                    Cantidad: {p.quantity}
                  </Typography>
                </Box>
                <Typography fontSize={13} fontWeight={500}>
                  {order.currency} {p.subtotal.toFixed(2)}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Box>
      </Box>

      {/* CANCEL MODAL */}
      <Modal
        open={openCancel}
        onClose={() => !actionLoading && setOpenCancel(false)}
        >
        <Box
            sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "#fff",
            p: 2.5,
            width: 360,
            borderRadius: 2,
            border: "1px solid #eee",
            }}
        >
            <Typography fontSize={14} fontWeight={600} mb={1}>
            Cancelar pedido
            </Typography>

            <Typography
            fontSize={12}
            color="text.secondary"
            mb={2}
            >
            Selecciona un motivo para cancelar este pedido.
            </Typography>

            <TextField
            select
            fullWidth
            size="small"
            label="Motivo"
            value={cancelReason}
            onChange={(e) => setCancelReason(e.target.value)}
            sx={{
                "& .MuiInputBase-root": {
                fontSize: 13,
                },
                "& .MuiInputLabel-root": {
                fontSize: 12,
                },
            }}
            >
            {cancelReasons.map((r) => (
                <MenuItem key={r.value} value={r.value}>
                {r.label}
                </MenuItem>
            ))}
            </TextField>

            <Stack
            direction="row"
            justifyContent="flex-end"
            spacing={1}
            mt={3}
            >
            <Button
                size="small"
                onClick={() => setOpenCancel(false)}
                sx={{
                fontSize: 12,
                color: "text.secondary",
                }}
            >
                Cancelar
            </Button>

            <Button
                size="small"
                disabled={!cancelReason || actionLoading}
                onClick={() => changeStatus("canceled", cancelReason)}
                sx={{
                fontSize: 12,
                fontWeight: 500,
                color: "#991B1B",
                bgcolor: "rgba(220,38,38,0.08)",
                border: "1px solid rgba(220,38,38,0.25)",
                "&:hover": {
                    bgcolor: "rgba(220,38,38,0.12)",
                },
                }}
            >
                Confirmar cancelación
            </Button>
            </Stack>
        </Box>
        </Modal>

    </Box>
  );
}

/* =========================
   SMALL COMPONENTS
========================= */

function MinimalCard({ title, children }: any) {
  return (
    <Box border="1px solid #eee" borderRadius={2} p={2}>
      <Typography fontSize={13} fontWeight={500} mb={1}>
        {title}
      </Typography>
      <Stack spacing={1.2}>{children}</Stack>
    </Box>
  );
}

function Info({ icon, label, children }: any) {
  return (
    <Box>
      <Typography fontSize={11} color="text.secondary">
        {icon} {label}
      </Typography>
      <Typography fontSize={13}>{children}</Typography>
    </Box>
  );
}
