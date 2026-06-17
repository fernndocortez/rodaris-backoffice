import { useState } from "react";
import {
  Box,
  Grid,
  Paper,
  Snackbar,
  Button,
} from "@mui/material";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import Layout from "../components/DashboardLayout";
import { Helmet } from "react-helmet-async";
import Section from "../components/Modal/Section";
import SmallDateInput from "../components/Inputs/SmallDateInput";
import SmallTimeInput from "../components/Inputs/SmallTimeInput";

export interface Product {
  id: string;
  type: "admin" | "super_admin" | "client" | "guard";
  document_number: string;
  fullname: string;
  phone: string;
  email: string;
  status_id: number;
}

/* ======================
   TYPES
====================== */
interface StoreSchedule {
  id: string;
  start_time: string;
  end_time: string;
}

export default function ProductsPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const isCreating = location.pathname.endsWith("/new");
  const isEditing = !!id && !isCreating;

  const [snackbarOpen, setSnackbarOpen] = useState(false);

  /* ======================
     STORE SCHEDULE STATE
  ====================== */
  const [schedules, setSchedules] = useState<StoreSchedule[]>([
    {
      id: crypto.randomUUID(),
      start_time: "08:00",
      end_time: "20:00",
    },
  ]);

  /* ======================
     HANDLERS
  ====================== */
  const addSchedule = () => {
    setSchedules((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        start_time: "",
        end_time: "",
      },
    ]);
  };

  const updateSchedule = (
    id: string,
    field: "start_time" | "end_time",
    value: string
  ) => {
    setSchedules((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, [field]: value } : s
      )
    );
  };

  const removeSchedule = (id: string) => {
    setSchedules((prev) => prev.filter((s) => s.id !== id));
  };

  const saveSchedules = () => {
    console.log("Horarios de tienda:", schedules);
    setSnackbarOpen(true);
  };

  return (
    <Layout>
      <Helmet>
        <title>Domus - Horario de tienda</title>
      </Helmet>

      <Box p={4}>
        <Section title="Horario de tienda">
          <Grid container spacing={2}>
            {schedules.map((schedule) => (
              <Grid item xs={12} key={schedule.id}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: "10px",
                    display: "flex",
                    gap: 2,
                    alignItems: "center",
                  }}
                >
                  <Box sx={{ flex: 1 }}>
                    <SmallTimeInput
                      label="Hora inicio"
                      value={schedule.start_time}
                      onChange={(e: any) =>
                        updateSchedule(
                          schedule.id,
                          "start_time",
                          e.target.value
                        )
                      }
                    />
                  </Box>

                  <Box sx={{ flex: 1 }}>
                    <SmallTimeInput
                      label="Hora fin"
                      value={schedule.end_time}
                      onChange={(e: any) =>
                        updateSchedule(
                          schedule.id,
                          "end_time",
                          e.target.value
                        )
                      }
                    />
                  </Box>

                  <Box>
                    <Button
                      color="error"
                      onClick={() => removeSchedule(schedule.id)}
                      sx={{ textTransform: "none" }}
                    >
                      Eliminar
                    </Button>
                  </Box>
                </Paper>
              </Grid>
            ))}

            <Grid item xs={12}>
              <Button
                variant="outlined"
                onClick={addSchedule}
                sx={{ textTransform: "none" }}
              >
                + Agregar horario
              </Button>
            </Grid>

            <Grid item xs={12}>
              <Button
                variant="contained"
                onClick={saveSchedules}
                sx={{
                  backgroundColor: "#000",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#222",
                  },
                }}
              >
                Guardar cambios
              </Button>
            </Grid>
          </Grid>
        </Section>
      </Box>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2500}
        onClose={() => setSnackbarOpen(false)}
        message="Horario guardado correctamente"
      />
    </Layout>
  );
}
