import { useEffect, useState } from "react";
import { Box, Typography, Button, Switch } from "@mui/material";
import Section from "../Modal/Section";
import SmallSelect from "../Inputs/SmallSelect";
import SmallInput from "../Inputs/SmallInput";
import ModalActions from "../Modal/Actions";
import { upsertProduct, getProductDetail } from "../../api/product";
import { forwardRef, useImperativeHandle } from "react";

interface Product {
  id: string;
  internal_code?: string;
  name: string;
  description: string;
  price: string;
  type: "Plato" | "Bebida" | "Postre";
  menu_type: "Criollo" | "Light" | "";
  status_id: number;
  main_image: string;
}

interface Props {
  product: Product | null;
  isCreating: boolean;
  onCancel: () => void;
  onSaved: () => void;
}

const defaultForm = {
  internal_code: "",
  name: "",
  description: "",
  price: "",
  type: "Plato" as "Plato" | "Bebida" | "Postre",
  menu_type: "",
  active: true,
  image: "",           // principal
  imageFile: null as File | null,
  second_image: "",    // nueva
  secondImageFile: null as File | null,
};

export type ProductDetailHandle = {
  canLeave: () => boolean;
};


const ProductDetailPanel = forwardRef<ProductDetailHandle, Props>(
  function ProductDetailPanel(
    { product, isCreating, onCancel, onSaved },
    ref
  ) {
  const [initialForm, setInitialForm] = useState(defaultForm);
  const [form, setForm] = useState(defaultForm);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [saving, setSaving] = useState(false);

  /* =========================
     CANCELAR
  ========================= */
  const handleCancel = () => {
    if (hasChanges()) {
      const confirmed = window.confirm(
        "Tienes cambios sin guardar. Si sales ahora, se perderán. ¿Deseas continuar?"
      );
      if (!confirmed) return;
    }

    onCancel();
  };

  /* =========================
     GUARDAR (CREATE / UPDATE)
  ========================= */
  const handleSubmit = async () => {
    try {
      setSaving(true);

      const data = new FormData();

      if (isCreating) {
        data.append("action", "create");
      } else {
        if (!product) return;
        data.append("id", product.id);
        data.append("action", "update");
      }

      data.append("internal_code", form.internal_code);
      data.append("name", form.name);
      data.append("description", form.description);
      data.append("price", form.price);
      data.append("type", form.type.toLowerCase());
      data.append(
        "menu_type",
        form.menu_type ? form.menu_type.toLowerCase() : ""
      );
      data.append("status_id", form.active ? "1" : "2");

      if (form.imageFile) {
        data.append("main_image", form.imageFile);
      }

      if (form.secondImageFile) {
        data.append("second_image", form.secondImageFile);
      }

      const res = await upsertProduct(data);

      if (res.data.status) {
        setInitialForm(form);
        onSaved();
        onCancel()
      } else {
        alert(res.data.msg || "Error al guardar");
      }
    } catch (err) {
      console.error("Error guardando producto", err);
      alert("Error al guardar el producto");
    } finally {
      setSaving(false);
    }
  };

  /* =========================
     EFECTO PRINCIPAL
  ========================= */
  useEffect(() => {
    // 👉 MODO CREAR
    if (isCreating) {
      setForm(defaultForm);
      setInitialForm(defaultForm); // 👈 snapshot limpio
      return;
    }

    // 👉 NADA SELECCIONADO
    if (!product) return;

    // 👉 MODO EDITAR
    const fetchDetail = async () => {
      try {
        setLoadingDetail(true);

        const res = await getProductDetail(product.id);
        const p = res.data.data;
        
        const loadedForm = {
          internal_code: p.internal_code || "",
          name: p.name,
          description: p.description,
          price: String(p.price),
          type:
            (p.type === "plato"
              ? "Plato"
              : p.type === "bebida"
              ? "Bebida"
              : "Postre") as "Plato" | "Bebida" | "Postre",
          menu_type:
            p.menu_type === "criollo"
              ? "Criollo"
              : p.menu_type === "light"
              ? "Light"
              : "",
          active: p.status_id === 1,
          image: p.main_image,
          imageFile: null,
          second_image: p.secondary_image || "",       
          secondImageFile: null,                   
        };

        setForm(loadedForm);
        setInitialForm(loadedForm);


      } catch (err) {
        console.error("Error cargando detalle", err);
      } finally {
        setLoadingDetail(false);
      }
    };

    fetchDetail();
  }, [product, isCreating]);

  /* =========================
     HANDLERS
  ========================= */
  const handleChange = (e: any) => {
    const { name, value } = e.target;

    if (name === "price") {
      // eliminar caracteres que no sean dígitos o punto
      const sanitized = value.replace(/[^0-9.]/g, "");

      // evitar que sea 0 o negativo al tipear
      if (sanitized === "0") return;

      setForm((f) => ({ ...f, [name]: sanitized }));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
  };


  const handleImageChange = (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setForm((f) => ({
      ...f,
      imageFile: file,
      image: URL.createObjectURL(file),
    }));
  };


  const handleSecondImageChange = (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setForm((f) => ({
      ...f,
      secondImageFile: file,
      second_image: URL.createObjectURL(file),
    }));
  };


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
     ESTADO VACÍO
  ========================= */
  if (!product && !isCreating)
    return (
      <Box
        sx={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#999",
          fontSize: 14,
          flexDirection: "column",
          gap: 1,
        }}
      >
        <img
          src="/assets/icons/dashboard/mouse-pointer-click.png"
          width={60}
          style={{ opacity: 0.6 }}
        />
        Selecciona un producto o crea uno nuevo
      </Box>
    );

  if (loadingDetail)
    return (
      <Box sx={{ p: 3, color: "#999", fontSize: 14 }}>
        Cargando producto...
      </Box>
    );

  /* =========================
     RENDER
  ========================= */
  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* HEADER */}
      <Box sx={{ p: 3, borderBottom: "1px solid #f2f2f2" }}>
        <Typography sx={{ fontSize: 18, fontWeight: 600 }}>
          {isCreating ? "Nuevo producto" : form.name}
        </Typography>

        <Typography sx={{ fontSize: 13, color: "#666" }}>
          {isCreating ? "Crear producto" : `ID: ${product?.id}`}
        </Typography>
      </Box>

      {/* BODY */}
      <Box sx={{ p: 3, flexGrow: 1, overflow: "auto" }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {/* 1️⃣ TIPOLOGÍA */}
          <Section title="Tipología" description="Clasificación del producto">
            <Box sx={{ display: "flex", gap: 2 }}>
              <SmallSelect
                name="type"
                value={form.type}
                onChange={(e : any) => {
                  const value = e.target.value;

                  setForm((f) => ({
                    ...f,
                    type: value,
                    // 👇 si no es plato, limpiamos menu_type
                    menu_type: value === "Plato" ? f.menu_type : "",
                  }));
                }}
                options={[
                  { value: "Plato", label: "Plato" },
                  { value: "Bebida", label: "Bebida" },
                  { value: "Postre", label: "Postre" },
                ]}
              />

              {/* 👇 SOLO PARA PLATO */}
              {form.type === "Plato" && (
                <SmallSelect
                  name="menu_type"
                  value={form.menu_type}
                  onChange={handleChange}
                  options={[
                    { value: "Criollo", label: "Criollo" },
                    { value: "Light", label: "Light" },
                  ]}
                />
              )}
            </Box>

          </Section>

          {/* 2️⃣ DATOS GENERALES */}
          <Section title="Datos generales" description="Código interno">
            <SmallInput
              name="internal_code"
              placeholder="Código interno"
              value={form.internal_code}
              onChange={handleChange}
            />
          </Section>
          <Section title="" description="Nombre del producto">
            <SmallInput
              name="name"
              placeholder="Nombre del producto"
              value={form.name}
              onChange={handleChange}
            />
          </Section>
          
          <Section title="" description="Descripción">
            <SmallInput
              name="description"
              placeholder="Descripción"
              
              value={form.description}
              onChange={handleChange}
            />
          </Section>
          
          <Section title="" description="Estado">
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography sx={{ fontSize: 13 }}>Activo</Typography>
              <Switch
                size="small"
                checked={form.active}
                onChange={(e) =>
                  setForm((f) => ({ ...f, active: e.target.checked }))
                }
              />
            </Box>
          </Section>

          {/* 3️⃣ PRECIO */}
          <Section title="Precio">
            <SmallInput
              name="price"
              placeholder="0.00"
              type="number"
              inputProps={{ min: 0.01, step: 0.01 }}
              value={form.price}
              onChange={handleChange}
            />

          </Section>

          {/* 4️⃣ IMAGEN */}
          <Section title="Imagen">
            <Button component="label" variant="outlined" size="small">
              Subir imagen
              <input hidden type="file" onChange={handleImageChange} />
            </Button>

            {form.image && (
              <Box
                component="img"
                src={form.image}
                sx={{
                  mt: 2,
                  width: "100%",
                  maxHeight: 220,
                  objectFit: "contain",
                  borderRadius: 2,
                  border: "1px solid #eee",
                }}
              />
            )}
          </Section>
          <Section title="Imagen Secundaria">
            <Button component="label" variant="outlined" size="small">
              Subir imagen
              <input hidden type="file" onChange={handleSecondImageChange} />
            </Button>

            {form.second_image && (
              <Box
                component="img"
                src={form.second_image}
                sx={{
                  mt: 2,
                  width: "100%",
                  maxHeight: 220,
                  objectFit: "contain",
                  borderRadius: 2,
                  border: "1px solid #eee",
                }}
              />
            )}
          </Section>

        </Box>
      </Box>

      {/* ACTIONS */}
      <ModalActions
        onCancel={handleCancel}
        onSubmit={handleSubmit}
        submitLabel={isCreating ? "Crear producto" : "Guardar cambios"}
        loading={saving}
      />

    </Box>
    );
  }
);


export default ProductDetailPanel;
