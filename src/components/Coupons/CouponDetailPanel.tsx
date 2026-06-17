import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Switch,
  TextField,
  Checkbox,
} from "@mui/material";
import Section from "../Modal/Section";
import SmallSelect from "../Inputs/SmallSelect";
import SmallInput from "../Inputs/SmallInput";
import ModalActions from "../Modal/Actions";
import { upsertCoupon, getCouponById } from "../../api/coupons";
import { getAccounts, getSegmentAccounts } from "../../api/account";
import { forwardRef, useImperativeHandle } from "react";
import type { Coupon } from "../../types/Coupon";



const normalizeNumber = (
  value: string,
  min: number,
  max: number
): string => {
  if (value === "") return "";

  let num = Number(value);
  if (isNaN(num)) return "";

  if (num < min) num = min;
  if (num > max) num = max;

  return String(num);
};



/* =========================
   TYPES
========================= */


interface Account {
  id: string;
  fullname: string;
  email: string;
  phone: string | null;
}

interface Props {
  product: Coupon | null;
  isCreating: boolean;
  onCancel: () => void;
  onSaved: () => void;
}

interface Segment {
  id: string;
  label: string;
  total: number;
  users: Account[];
}

/* =========================
   DEFAULT FORM
========================= */
const defaultForm = {
  code: "",
  description: "",
  main_type: "order",
  type: "percentage" as "percentage" | "fixed",
  discount_value: "",
  min_amount: "",
  max_amount: "",
  start_date: "",
  end_date: "",
  max_uses: "",
  max_personal_uses: "",
  active: true,
};

export type CouponDetailHandle = {
  canLeave: () => boolean;
};

const CouponDetailPanel = forwardRef<CouponDetailHandle, Props>(
  function CouponDetailPanel(
    { product, isCreating, onCancel, onSaved },
    ref
  ) {

  const [initialForm, setInitialForm] = useState(defaultForm);

  const [form, setForm] = useState(defaultForm);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [saving, setSaving] = useState(false);

  const [accounts, setAccounts] = useState<Account[]>([]);
  const [searchUser, setSearchUser] = useState("");
  const [selectedAccounts, setSelectedAccounts] = useState<string[]>([]);

  const [deleting, setDeleting] = useState(false);

  const [segments, setSegments] = useState<Segment[]>([]);
  const [selectedSegments, setSelectedSegments] = useState<string[]>([]);


  const [page, setPage] = useState(1);
  const rowsPerPage = 5;

  /* =========================
     HANDLERS
  ========================= */
  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const toggleAccount = (id: string) => {
    setSelectedAccounts((prev) =>
      prev.includes(id)
        ? prev.filter((a) => a !== id)
        : [...prev, id]
    );
  };

  const filteredAccounts = accounts.filter((a) => {
    const matchSearch =
      a.fullname.toLowerCase().includes(searchUser.toLowerCase()) ||
      a.email.toLowerCase().includes(searchUser.toLowerCase());

    const matchSegment =
      selectedSegments.length === 0 ||
      selectedAccounts.includes(a.id);

    return matchSearch && matchSegment;
  });

  const totalPages = Math.ceil(filteredAccounts.length / rowsPerPage);

  const paginatedAccounts = filteredAccounts.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  /* =========================
     GUARDAR
  ========================= */
  const handleSubmit = async () => {

    // Validación
    if (
      form.type === "percentage" &&
      Number(form.discount_value) > 100
    ) {
      alert("El porcentaje no puede ser mayor a 100%");
      return;
    }

    if (form.start_date && form.end_date) {
      if (form.end_date < form.start_date) {
        alert("La fecha final no puede ser menor a la fecha inicial");
        return;
      }
    }

    const data = {
      ...form,
      action: isCreating ? "create" : "update",
      id: product?.id,
      active: form.active ? 1 : 0,
      accounts: selectedAccounts,
    };

    try {
      setSaving(true);

      const res = await upsertCoupon(data);

      if (res.data.status) {
        setInitialForm(form);
        onSaved();
        onCancel()
      } else {
        alert(res.data.error?.errorMessage || "Error al guardar");
      }
    } catch (error) {
      alert("Error al guardar el cupón");
    } finally {
      setSaving(false);
    }
  };

  /* =========================
     EFFECTS
  ========================= */
  useEffect(() => {
    const fetchAccounts = async () => {
      const res = await getAccounts();
      if (res.data.status) {
        setAccounts(res.data.data);
      }
    };

    const loadSegments = async () => {
      const response = await getSegmentAccounts();

      if (response?.data.status) {
        setSegments(response.data.data);
      }
    };


    fetchAccounts();
    loadSegments();
  }, []);

  useEffect(() => {
    // CREAR
    if (isCreating) {
      setForm(defaultForm);
      setInitialForm(defaultForm); // 👈 snapshot limpio
      setSelectedAccounts([]);
      return;
    }

    if (!product) return;

    const fetchCoupon = async () => {
      try {
        setLoadingDetail(true);

        const res = await getCouponById(product.id);
        const c = res.data.data;

        const loadedForm = {
          code: c.code || "",
          description: c.description || "",
          main_type: c.main_type || "order",
          type: c.type || "percentage",
          discount_value: String(c.discount_value || ""),
          min_amount: String(c.min_amount || ""),
          max_amount: String(c.max_amount || ""),
          start_date: c.start_date || "",
          end_date: c.end_date || "",
          max_uses: String(c.max_uses || ""),
          max_personal_uses: String(c.max_personal_uses || ""),
          active: c.active === 1,
        };

        setForm(loadedForm);
        setInitialForm(loadedForm); // 👈 snapshot original

        setSelectedAccounts(c.accounts?.map((a: any) => a.account_id) || []);
      } catch (error) {
        console.error("Error cargando cupón:", error);
      } finally {
        setLoadingDetail(false);
      }
    };

    fetchCoupon();
  }, [product, isCreating]);

  const hasChanges = () => {
    return (
      JSON.stringify(form) !== JSON.stringify(initialForm) ||
      selectedAccounts.length > 0
    );
  };

  useImperativeHandle(ref, () => ({
    canLeave: () => {
      if (!hasChanges()) return true;

      return window.confirm(
        "Tienes cambios sin guardar. Si continúas, se perderán. ¿Deseas continuar?"
      );
    },
  }));

  const handleCancel = () => {
    if (hasChanges()) {
      const confirmed = window.confirm(
        "Tienes cambios sin guardar. Si sales ahora, se perderán. ¿Deseas continuar?"
      );

      if (!confirmed) return;
    }

    onCancel();
  };

  const handleDelete = async () => {
    if (!product?.id) return;

    const confirmed = window.confirm(
      "¿Estás seguro de que deseas eliminar este cupón? Esta acción no se puede deshacer."
    );

    if (!confirmed) return;

    try {
      setDeleting(true);

      const res = await upsertCoupon({
        id: product.id,
        action: "delete",
      });

      if (res.data.status) {
        onSaved(); // refresca lista + cierra panel
      } else {
        alert(res.data.error?.errorMessage || "Error al eliminar");
      }
    } catch (error) {
      alert("Error al eliminar el cupón");
    } finally {
      setDeleting(false);
    }
  };

  const handleSegmentChange = (event: any) => {
    const segmentIds = event.target.value as string[];

    setSelectedSegments(segmentIds);

    const users = segments
      .filter(segment => segmentIds.includes(segment.id))
      .flatMap(segment => segment.users);

    const uniqueIds = Array.from(
      new Set(users.map(user => user.id))
    );

    setSelectedAccounts(uniqueIds);
  };


  /* =========================
     EMPTY STATE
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
        Selecciona un cupón o crea uno nuevo
      </Box>
    );

  if (loadingDetail)
    return (
      <Box sx={{ p: 3, color: "#999", fontSize: 14 }}>
        Cargando cupón...
      </Box>
    );

  

  /* =========================
     RENDER
  ========================= */
  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}
    >
      {/* HEADER */}
      <Box sx={{ p: 3, borderBottom: "1px solid #f2f2f2" }}>
        <Typography sx={{ fontSize: 18, fontWeight: 600 }}>
          {isCreating ? "Nuevo cupón" : form.code}
        </Typography>
       
        <Typography sx={{ fontSize: 13, color: "#666" }}>
          {isCreating ? "Crear cupón" : `ID: ${product?.id}`}
        </Typography>
      </Box>

      {/* BODY */}
      <Box sx={{ p: 3, flexGrow: 1, overflow: "auto" }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {/* =========================
              1️⃣ DATOS GENERALES
          ========================= */}
          <Section title="Datos generales" description="Código">
            <SmallInput name="code" value={form.code} onChange={handleChange} placeholder="Código" />
          </Section>
          
          <Section title="" description="Descripción">
            <SmallInput name="description" value={form.description} onChange={handleChange} placeholder="Descripción" />
          </Section>
          
          
          
          <Box sx={{ display: "flex", gap: 2, width: "100%" }}>
            <Box sx={{ flex: 1 }}>
              <Section title="" description="Aplica a">
                <SmallSelect
                  name="main_type"
                  value={form.main_type}
                  onChange={handleChange}
                  options={[
                    { value: "order", label: "Pedido" },
                    { value: "delivery", label: "Delivery" },
                  ]}
                />
              </Section>
            </Box>

            <Box sx={{ flex: 1 }}>
              <Section title="" description="Tipo de descuento">
                <SmallSelect
                  name="type"
                  value={form.type}
                  onChange={(e: any) =>
                    setForm((f) => ({
                      ...f,
                      type: e.target.value,
                      discount_value: "",
                    }))
                  }
                  options={[
                    { value: "percentage", label: "Porcentaje" },
                    { value: "fixed", label: "Monto fijo" },
                  ]}
                />
              </Section>
            </Box>

            <Box sx={{ flex: 1 }}>
              <Section title="" description="Valor">
                <SmallInput
                  name="discount_value"
                  type="number"
                  placeholder={form.type == 'percentage' ? "% " : 'S/. '}
                  value={form.discount_value}
                  onChange={(e: any) => {
                    let value = e.target.value;

                    // permitir vacío (para borrar)
                    if (value === "") {
                      setForm((f) => ({ ...f, discount_value: "" }));
                      return;
                    }

                    const num = Number(value);

                    // bloquear negativos
                    if (num < 0) return;

                    // bloquear > 100
                    if (num > 100) return;

                    setForm((f) => ({ ...f, discount_value: value }));
                  }}
                  inputProps={{
                    min: 0,
                    max: 100,
                    step: 1,
                  }}
                />

              </Section>
            </Box>
          </Box>

          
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

          <Section title="Condiciones"></Section>

          <Box sx={{ display: "flex", gap: 2, width: "100%" }}>
            <Box sx={{ flex: 1 }}>
                <Section description='Monto mínimo'>
                  <SmallInput
                    name="min_amount"
                    type="number"
                    placeholder="Monto mínimo"
                    value={form.min_amount}
                    onChange={(e: any) => {
                      setForm((f) => ({ ...f, min_amount: e.target.value }));
                    }}
                    inputProps={{ min: 1, max: 100, step: 1 }}
                    onBlur={() => {
                      const min = Number(form.min_amount);

                      if (isNaN(min) || min < 1 || min > 100) {
                        setForm((f) => ({ ...f, min_amount: "" }));
                        return;
                      }

                      if (form.max_amount && Number(form.max_amount) <= min) {
                        setForm((f) => ({ ...f, max_amount: "" }));
                      }
                    }}


                  />




                </Section>
            </Box>
            <Box sx={{ flex: 1 }}>
              <Section title="" description="Monto máximo">
                <SmallInput
                  name="max_amount"
                  type="number"
                  placeholder="Monto máximo"
                  value={form.max_amount}
                  onChange={(e: any) => {
                    setForm((f) => ({ ...f, max_amount: e.target.value }));
                  }}
                  inputProps={{ min: 1, max: 100, step: 1 }}
                  onBlur={() => {
                    const min = Number(form.min_amount);
                    const max = Number(form.max_amount);

                    if (isNaN(max) || max < 1 || max > 100) {
                      setForm((f) => ({ ...f, max_amount: "" }));
                      return;
                    }

                    if (!isNaN(min) && max <= min) {
                      setForm((f) => ({ ...f, max_amount: "" }));
                    }
                  }}

                />




              </Section>
            </Box>
          </Box>

          <Box sx={{ display: "flex", gap: 2, width: "100%" }}>
            <Box sx={{ flex: 1 }}>
              <Section title="" description="Fecha de inicio">
                <SmallInput
                  name="start_date"
                  type="date"
                  value={form.start_date}
                  onChange={(e: any) => {
                    const value = e.target.value;

                    setForm((f) => ({
                      ...f,
                      start_date: value,
                      // si end_date es menor, lo limpiamos
                      end_date: f.end_date && f.end_date < value ? "" : f.end_date,
                    }));
                  }}
                />

              </Section>
            </Box>
            <Box sx={{ flex: 1 }}>
              <Section title="" description="Fecha final">
                <SmallInput
                  name="end_date"
                  type="date"
                  value={form.end_date}
                  onChange={handleChange}
                  inputProps={{
                    min: form.start_date || undefined,
                  }}
                />

              </Section>
            </Box>
          </Box>

          <Box sx={{ display: "flex", gap: 2, width: "100%" }}>
              <Box sx={{ flex: 1 }}>
                <Section title="" description="Usos por usuario">
                  <SmallInput
                    name="max_personal_uses"
                    type="number"
                    placeholder="Usos por usuario"
                    value={form.max_personal_uses}
                    onChange={(e: any) => {
                      setForm((f) => ({ ...f, max_personal_uses: e.target.value }));
                    }}
                    onBlur={() => {
                      const value = Number(form.max_personal_uses);

                      if (isNaN(value) || value < 1) {
                        setForm((f) => ({ ...f, max_personal_uses: "" }));
                      }
                    }}
                    inputProps={{ min: 1, step: 1 }}
                  />

                </Section>
              </Box>  
              <Box sx={{ flex: 1 }}>
                <Section title="" description="Stock de cupones">
                  <SmallInput
                    name="max_uses"
                    type="number"
                    placeholder="Stock total"
                    value={form.max_uses}
                    onChange={(e: any) => {
                      setForm((f) => ({ ...f, max_uses: e.target.value }));
                    }}
                    onBlur={() => {
                      const value = Number(form.max_uses);

                      if (isNaN(value) || value < 1) {
                        setForm((f) => ({ ...f, max_uses: "" }));
                      }
                    }}
                    inputProps={{ min: 1, step: 1 }}
                  />
                </Section>
              </Box>  
          </Box>

          

          <Section title="Usuarios permitidos">
            {/* Buscador */}
            <SmallInput
              fullWidth
              name="search_user"
              placeholder="Buscar usuario por nombre o correo..."
              value={searchUser}
              onChange={(e: any) => {
                setSearchUser(e.target.value);
                setPage(1);
              }}
              sx={{mt:1, mb: 1}}
            />

              {/* <SmallSelect
                multiple
                value={selectedSegments}
                label="Segmentos"
                onChange={handleSegmentChange}
                options={segments.map(segment => ({
                  value: segment.id,
                  label: `${segment.label} (${segment.total})`,
                }))}
              /> */}
                
            <SmallSelect
                multiple
                value={selectedSegments}
                onChange={handleSegmentChange}
                options={segments.map(segment => ({
                  value: segment.id,
                  label: `${segment.label} (${segment.total})`,
                }))}
                // renderValue={(selected) =>
                //   (selected as string[])
                //     .map(
                //       value =>
                //         options.find(opt => opt.value === value)?.label || value
                //     )
                //     .join(", ")
                // }

                
              />

            {/* <SmallSelect
              multiple
              value={selectedSegments}
              onChange={handleSegmentChange}
              options={[
                { value: "new_users", label: "Nuevos (≤ 30 días)" },
                { value: "no_orders", label: "Sin compras" },
                { value: "active_recent", label: "Activos recientes (≤ 60 días)" },
                { value: "occasional", label: "Compradores ocasionales" },
                { value: "frequent", label: "Compradores frecuentes" },
                { value: "vip", label: "VIP" },
                { value: "inactive", label: "Inactivos (60–180 días)" },
                { value: "lost", label: "Dormidos / perdidos (> 1 año)" },
              ]}
            /> */}

          </Section>

            

            {/* Contador */}
            <Typography sx={{ fontSize: 12, color: "#666", my: -2}}>
              {selectedAccounts.length} usuario(s) seleccionado(s)
            </Typography>

            {/* Lista */}
            <Box
              sx={{
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              {paginatedAccounts.map((a) => (
                <Box
                  key={a.id}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    px: 2,
                    py: 1.5,
                    borderBottom: "1px solid #f1f1f1",
                    "&:last-child": { borderBottom: "none" },
                  }}
                >
                  {/* INFO */}
                  <Box>
                    <Typography sx={{ fontSize: 12, fontWeight: 500 }}>
                      {a.fullname}
                    </Typography>
                    <Typography sx={{ fontSize: 12, color: "#777" }}>
                      {a.email}
                    </Typography>
                  </Box>

                  {/* CHECK */}
                  <Checkbox
                    checked={selectedAccounts.includes(a.id)}
                    onChange={() => toggleAccount(a.id)}
                  />
                </Box>
              ))}

              {/* Empty */}
              {paginatedAccounts.length === 0 && (
                <Box sx={{ p: 2, textAlign: "center", color: "#999", fontSize: 13 }}>
                  No se encontraron usuarios
                </Box>
              )}
            </Box>

            {/* Paginación */}
            {totalPages > 1 && (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mt: 1.5,
                }}
              >
                <Typography sx={{ fontSize: 12, color: "#666" }}>
                  Página {page} de {totalPages}
                </Typography>

                <Box sx={{ display: "flex", gap: 1 }}>
                  <Typography
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    sx={{
                      fontSize: 12,
                      cursor: "pointer",
                      color: page === 1 ? "#bbb" : "#000",
                    }}
                  >
                    Anterior
                  </Typography>

                  <Typography
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    sx={{
                      fontSize: 12,
                      cursor: "pointer",
                      color: page === totalPages ? "#bbb" : "#000",
                    }}
                  >
                    Siguiente
                  </Typography>
                </Box>
              </Box>
            )}


          
        </Box>
        {/* =========================
            2️⃣ CONDICIONES
        ========================= */}

        
          
        

        {/* =========================
            3️⃣ USUARIOS
        ========================= */}
        
      </Box>

      {/* ACTIONS */}
      
      <ModalActions
        onCancel={handleCancel}   // 👈 AQUÍ
        onSubmit={handleSubmit}
        onDelete={isCreating ? undefined : handleDelete}
        submitLabel={isCreating ? "Crear cupón" : "Guardar cambios"}
        deleteLabel="Eliminar cupón"
        loading={saving}
        loadingDelete={deleting}
      />



    </Box>
    );
  }
);

export default CouponDetailPanel
