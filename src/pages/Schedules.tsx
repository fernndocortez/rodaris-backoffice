import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Paper,
  Grid,
  CircularProgress,
} from "@mui/material";
import Layout from "../components/DashboardLayout";
import { EventNote } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import SmallInput from "../components/Inputs/SmallInput";

import DashboardHeader from "../components/Dashboard/DashboardHeader";
import ScheduleDetailPanel from "../components/Schedules/ScheduleDetailPanel";
import { getScheduleProducts } from "../api/product";
import { ScheduledProduct } from "../types/Schedule";
import { Helmet } from "react-helmet-async";

export default function SchedulePage() {
  const navigate = useNavigate();

  const today = new Date().toISOString().split("T")[0];

  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);
  const [products, setProducts] = useState<ScheduledProduct[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchSchedules = async () => {
    try {
      setLoading(true);

      const res = await getScheduleProducts({
        startDate,
        endDate,
      });

      if (res.data.status === true) {
        setProducts(res.data.data);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, []);

  return (
    <>
    <Layout>

      <Helmet>
        <title>Lunchy - Programaciones</title>
      </Helmet>

      <DashboardHeader
        title="Programaciones"
        actionLabel="Nueva programación"
        actionIcon={<EventNote />}
        onAddFilter={() => navigate("/programacion")}
      />

      {/* 🔎 FILTROS */}
      <Box sx={{ px: 4, pt: 3 }}>
        <Grid container spacing={2}>



            
                          


          <Grid item xs={12} md={3}>

            <SmallInput
                type="date"
                value={startDate}
                onChange={(e:any) => setStartDate(e.target.value)}
                inputProps={{ min: today }}
            />

                
            
          </Grid>

          <Grid item xs={12} md={3}>

            <SmallInput
                type="date"
                value={endDate}
                min={startDate}
                onChange={(e:any) => setEndDate(e.target.value)}
                inputProps={{ min: startDate || today }}
            />
                
            
          </Grid>

          <Grid item xs={12} md={2}>



            <Button
                variant="contained"
                onClick={fetchSchedules}
                disabled={loading}   // 👈 desactiva mientras carga
                sx={{
                backgroundColor: loading ? "#555" : "#000",
                textTransform: "none",
                fontSize: "12px",
                minHeight: 35,
                height: 35,
                px: 3,
                boxShadow: "none",
                borderRadius: "10px",
                "&:hover": {
                    backgroundColor: loading ? "#555" : "#222",
                    boxShadow: "none",
                },
                }}
            >
                {loading ? "Procesando..." : "Filtrar"}
            </Button>

            
            
          </Grid>
        </Grid>
      </Box>

      {/* 📋 RESULTADO */}
      <Box sx={{ p: 4 }}>
        <Paper
          elevation={0}
          sx={{
            border: "1px solid #eee",
            borderRadius: 3,
            overflow: "hidden",
          }}
        >
          {loading ? (
            <Box sx={{ p: 6, textAlign: "center" }}>
              <CircularProgress size={24} />
            </Box>
          ) : (
            <ScheduleDetailPanel products={products} />
          )}
        </Paper>
      </Box>
    </Layout>
    </>
  );
}
