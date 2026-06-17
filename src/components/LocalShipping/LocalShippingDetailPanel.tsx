import { useEffect, useState } from "react";
import { Box, Typography, Switch } from "@mui/material";
import Section from "../Modal/Section";
import SmallInput from "../Inputs/SmallInput";
import ModalActions from "../Modal/Actions";
import { upsertGeozone, getGeozoneById } from "../../api/geozone";
import { forwardRef, useImperativeHandle } from "react";

export interface LocalShippingDetailHandle {
  canLeave: () => boolean;
}

/* =========================
   TYPES
========================= */
interface Geozone {
  id: string;
}

interface Props {
  product: Geozone | null;
  isCreating: boolean;
  onCancel: () => void;
  onSaved: () => void;
}

/* =========================
   DEFAULT FORM
========================= */
const defaultForm = {
  g_code: "",
  name: "",
  delivery_cost: "",
  active: true,
};

const LocalShippingDetailPanel = forwardRef<
    LocalShippingDetailHandle,
    Props
  >(function LocalShippingDetailPanel(
    { product, isCreating, onCancel, onSaved },
    ref
  ) {

  const [form, setForm] = useState(defaultForm);
  const [initialForm, setInitialForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  /* =========================
     HANDLERS
  ========================= */
  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  /* =========================
     GUARDAR
  ========================= */
  const handleSubmit = async () => {
    const payload = {
      action: isCreating ? "create" : "update",
      id: product?.id,
      g_code: Number(form.g_code),
      name: form.name.trim(),
      delivery_cost: Number(form.delivery_cost),
      status_id: form.active ? 1 : 2,
    };

    try {
      setSaving(true);
      const res = await upsertGeozone(payload);

      if (res.data.status) {
        setInitialForm(form);
        onSaved();
        onCancel()
      } else {
        alert("Error al guardar");
      }
    } catch (err) {
      alert("Error al guardar");
    } finally {
      setSaving(false);
    }
  };

  /* =========================
     LOAD DETAIL
  ========================= */
  useEffect(() => {
    
    if (isCreating) {
      setForm(defaultForm);
      setInitialForm(defaultForm);
      return;
    }

    if (!product) return;

    const fetchDetail = async () => {
      try {
        setLoading(true);
        const res = await getGeozoneById(product.id);
        const z = res.data.data;

        const loadedForm = {
          g_code: String(z.g_code ?? ""),
          name: z.name ?? "",
          delivery_cost: String(z.delivery_cost ?? ""),
          active: z.status_id === 1,
        };

        setForm(loadedForm);
        setInitialForm(loadedForm);

      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [product, isCreating]);




  const hasChanges = () => {
    return JSON.stringify(form) !== JSON.stringify(initialForm);
  };

  useImperativeHandle(ref, () => ({
    canLeave: () => {
      if (!hasChanges()) return true;

      return window.confirm(
        "Tienes cambios sin guardar. Si continúas, se perderán. ¿Deseas continuar?"
      );
    },
  }));


  /* =========================
     EMPTY
  ========================= */
  if (!product && !isCreating) {
    return (
      <Box
        sx={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          color: "#999",
          fontSize: 14,
          gap: 1,
        }}
      >
        <img
          src="/assets/icons/dashboard/mouse-pointer-click.png"
          width={60}
          style={{ opacity: 0.6 }}
        />
        Selecciona una zona o crea una nueva
      </Box>
    );
  }

  if (loading) {
    return (
      <Box sx={{ p: 3, fontSize: 14, color: "#999" }}>
        Cargando información...
      </Box>
    );
  }

  /* =========================
     RENDER
  ========================= */
  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* HEADER */}
      <Box sx={{ p: 3, borderBottom: "1px solid #f2f2f2" }}>
        <Typography sx={{ fontSize: 18, fontWeight: 600 }}>
          {isCreating ? "Nueva zona de envío" : form.name}
        </Typography>
        {!isCreating && (
          <Typography sx={{ fontSize: 12, color: "#666" }}>
            ID: {product?.id}
          </Typography>
        )}
      </Box>

      {/* BODY */}
      <Box sx={{ p: 3, flexGrow: 1, overflow: "auto" }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {/* DATOS GENERALES */}
          <Section title="Datos generales" description="Código Google Maps">
            <SmallInput
              name="g_code"
              placeholder="Código Google Maps"
              value={form.g_code}
              onChange={handleChange}
            />
          </Section>
          <Section description="Distrito">
            <SmallInput
              name="name"
              placeholder="Distrito"
              value={form.name}
              onChange={handleChange}
            />
          </Section>

          {/* COSTO */}
          <Section title="Costo de delivery" description="Costo">
            <SmallInput
              name="delivery_cost"
              placeholder="S/ 0.00"
              value={form.delivery_cost}
              onChange={handleChange}
            />
          </Section>

          {/* ESTADO */}
          <Section title="" description="Estado">
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography fontSize={13}>Activo</Typography>
              <Switch
                checked={form.active}
                onChange={(e) =>
                  setForm((f) => ({ ...f, active: e.target.checked }))
                }
              />
            </Box>
          </Section>
        </Box>
      </Box>

      {/* ACTIONS */}
      <ModalActions
        onCancel={onCancel}
        onSubmit={handleSubmit}
        submitLabel={isCreating ? "Crear zona" : "Guardar cambios"}
        loading={saving}
      />
    </Box>
    );
  }
);

export default LocalShippingDetailPanel;
