import { useState } from "react";
import { Box, Typography, Button, IconButton } from "@mui/material";
import Section from "../Modal/Section";
import SmallInput from "../Inputs/SmallInput";
import ModalActions from "../Modal/Actions";
import CloseIcon from "@mui/icons-material/Close";
import { scheduleProducts } from "../../api/product";
import { Product } from '../../types/Product'

interface DateStock {
  date: string;        // YYYY-MM-DD
  stock: number;
}

interface Props {
  selectedProducts: Product[];
  onRemoveProduct: (id: string) => void; // 👈 NUEVO
  onCancel: () => void;
  onSaved: () => void;
}

export default function ScheduleDetailPanel({
  selectedProducts,
  onRemoveProduct,
  onCancel,
  onSaved,
}: Props) {
  /* =========================
     ESTADOS
  ========================= */
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [defaultStock, setDefaultStock] = useState(1);
  const [dailyStock, setDailyStock] = useState<DateStock[]>([]);
  const [loading, setLoading] = useState(false);

  const totalStock = dailyStock.reduce((sum, d) => sum + d.stock, 0);
  const totalDays = dailyStock.length;


  const today = new Date().toISOString().split("T")[0];

  /* =========================
     HELPERS
  ========================= */
  const formatDate = (date: string) => {
    const [y, m, d] = date.split("-");
    return `${d}/${m}/${y}`;
  };

  const generateDailyStock = () => {
    if (!dateFrom || !dateTo) return;

    const result: DateStock[] = [];
    let current = new Date(dateFrom);
    const end = new Date(dateTo);

    while (current <= end) {
      result.push({
        date: current.toISOString().split("T")[0],
        stock: defaultStock,
      });
      current.setDate(current.getDate() + 1);
    }

    setDailyStock(result);
    setStep(3);
  };

  /* =========================
     GUARDAR PROGRAMACIÓN
  ========================= */
  const applySchedule = async () => {
    if (selectedProducts.length === 0) {
      alert("Debes seleccionar al menos un producto.");
      return;
    }

    if (dailyStock.length === 0) {
      alert("Debes generar el stock por día antes de aplicar.");
      return;
    }

    const payload = {
      products: selectedProducts.map((p) => ({
        id: p.id,
        name: p.name,
      })),
      startDate: dateFrom,
      endDate: dateTo,
      dailyStock,
    };

    try {
      setLoading(true);
      console.log("📦 Programación lista:", payload);

      const res = await scheduleProducts(payload);

      if (res.data.status === true) {
        onSaved();
        setStep(1);
      } else {
        alert(res.data?.error?.errorMessage || "Error al guardar");
      }
    } catch (error) {
      alert("Hubo un error al aplicar la programación");
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     RENDER
  ========================= */
  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* HEADER */}
      <Box sx={{ p: 3, borderBottom: "1px solid #f2f2f2" }}>
        <Typography sx={{ fontSize: 18, fontWeight: 600 }}>
          Programar productos
        </Typography>
        <Typography sx={{ fontSize: 13, color: "#666" }}>
          Paso {step} de 4
        </Typography>
      </Box>

      {/* BODY */}
      <Box sx={{ p: 3, flexGrow: 1, overflow: "auto" }}>
        {/* ========== PASO 1 ========== */}
        {step === 1 && (
          <Section
            title="Productos seleccionados"
            description="Puedes remover productos si es necesario"
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                },
                gap: 1.5,
              }}
            >
              {selectedProducts.map((p) => (
                <Box
                  key={p.id}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    p: 1.5,
                    border: "1px solid #eee",
                    borderRadius: 2,
                    backgroundColor: "#fff",
                  }}
                >
                  {/* 🖼️ IMAGEN */}
                  <Box
                    component="img"
                    src={p.main_image || "/placeholder.png"}
                    alt={p.name}
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 1.5,
                      objectFit: "cover",
                      backgroundColor: "#fafafa",
                      border: "1px solid #eee",
                      flexShrink: 0,
                    }}
                  />

                  {/* 📄 INFO */}
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 500,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {p.name}
                    </Typography>

                    <Typography sx={{ fontSize: 12, color: "#666" }}>
                      {p.type}
                    </Typography>

                    <Typography sx={{ fontSize: 12, fontWeight: 500 }}>
                      S/ {Number(p.price).toFixed(2)}
                    </Typography>
                  </Box>

                  {/* ❌ REMOVER */}
                  <IconButton
                    size="small"
                    onClick={() => onRemoveProduct(p.id)}
                    sx={{ flexShrink: 0 }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </Box>
              ))}
            </Box>
          </Section>

        )}

        {/* ========== PASO 2 ========== */}
        {step === 2 && (
          <Section title="Rango de fechas" description="Solo fechas futuras">
            <Box sx={{ display: "flex", gap: 2 }}>
              <SmallInput
                type="date"
                value={dateFrom}
                onChange={(e:any) => setDateFrom(e.target.value)}
                inputProps={{ min: today }}
              />
              <SmallInput
                type="date"
                value={dateTo}
                onChange={(e:any) => setDateTo(e.target.value)}
                inputProps={{ min: dateFrom || today }}
              />
              <SmallInput
                type="number"
                placeholder="Stock"
                value={defaultStock}
                onChange={(e:any) => setDefaultStock(Number(e.target.value))}
              />
            </Box>
          </Section>
        )}

        {/* ========== PASO 3 ========== */}
        {step === 3 && (
          <Section title="Stock por fecha">
            {dailyStock.map((d, idx) => (
              <Box
                key={d.date}
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}
              >
                <Typography sx={{ width: 120, fontSize: 13 }}>
                  {formatDate(d.date)}
                </Typography>

                <SmallInput
                  type="number"
                  value={d.stock}
                  onChange={(e:any) => {
                    const value = Number(e.target.value);
                    setDailyStock((prev) =>
                      prev.map((x, i) =>
                        i === idx ? { ...x, stock: value } : x
                      )
                    );
                  }}
                />

                <IconButton
                  size="small"
                  onClick={() =>
                    setDailyStock((prev) =>
                      prev.filter((_, i) => i !== idx)
                    )
                  }
                >
                  <CloseIcon fontSize="small" />
                </IconButton>


                
              </Box>
            ))}
          </Section>
        )}

        {/* ========== PASO 4 ========== */}
        {step === 4 && (
          <Section
            title="Confirmar programación"
            description="Revisa la información antes de guardar"
          >
            {/* PRODUCTOS */}
            <Typography sx={{ fontSize: 13, fontWeight: 600, mb: 1 }}>
              Productos
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 1.5,
              }}
            >
              {selectedProducts.map((p) => (
                <Box
                  key={p.id}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    p: 1,
                    border: "1px solid #eee",
                    borderRadius: 2,
                    backgroundColor: "#fff",
                  }}
                >
                  <Box
                    component="img"
                    src={p.main_image || "/placeholder.png"}
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 1,
                      objectFit: "cover",
                      border: "1px solid #eee",
                      flexShrink: 0,
                    }}
                  />

                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      sx={{
                        fontSize: 13,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {p.name}
                    </Typography>

                    <Typography sx={{ fontSize: 12, color: "#666" }}>
                      S/ {Number(p.price).toFixed(2)}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>


            {/* STOCK POR DÍA */}
            <Box sx={{ mt: 3 }}>
              <Typography sx={{ fontSize: 13, fontWeight: 600, mb: 1 }}>
                Stock por día
              </Typography>

              <Box
                sx={{
                  maxHeight: 220,
                  overflowY: "auto",
                  border: "1px solid #eee",
                  borderRadius: 2,
                }}
              >
                {dailyStock.map((d) => (
                  <Box
                    key={d.date}
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      px: 2,
                      py: 1,
                      borderBottom: "1px solid #f2f2f2",
                      "&:last-child": {
                        borderBottom: "none",
                      },
                    }}
                  >
                    <Typography sx={{ fontSize: 13 }}>
                      {formatDate(d.date)}
                    </Typography>

                    <Typography sx={{ fontSize: 13, fontWeight: 500 }}>
                      {d.stock}
                    </Typography>
                  </Box>
                ))}
              </Box>

              {/* RESUMEN FINAL */}
              <Box sx={{ mt: 1.5, display: "flex", justifyContent: "space-between" }}>
                <Typography sx={{ fontSize: 12, color: "#666" }}>
                  {totalDays} días
                </Typography>
                <Typography sx={{ fontSize: 12, fontWeight: 600 }}>
                  Stock total: {totalStock}
                </Typography>
              </Box>
            </Box>



          </Section>
        )}


      </Box>

      {/* ACTIONS */}
      <ModalActions
        cancelLabel={step === 1 ? "Limpiar selección" : "Atrás"}
        onCancel={
          step === 1
            ? onCancel
            : () =>
                setStep((prev) => {
                  if (prev === 4) return 3;
                  if (prev === 3) return 2;
                  if (prev === 2) return 1;
                  return 1;
                })
        }


        onSubmit={
          step === 1
            ? () => setStep(2)
            : step === 2
            ? generateDailyStock
            : step === 3
            ? () => setStep(4)
            : applySchedule
        }
        submitLabel={
          step === 1
            ? "Continuar"
            : step === 2
            ? "Generar stock"
            : step === 3
            ? "Revisar"
            : "Confirmar y guardar"
        }
        loading={loading}
      />
    </Box>
  );
}
