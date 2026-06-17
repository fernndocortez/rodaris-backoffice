import { useState } from 'react';
import { Box, Grid, Snackbar, Button, Typography } from '@mui/material';
import Layout from '../components/DashboardLayout';
import { Helmet } from "react-helmet-async";
import { useEffect } from "react";
import SmallSelect from "../components/Inputs/SmallSelect";

import DashboardHeader from '../components/Dashboard/DashboardHeaderSwitch';
import UsageChart from '../components/Charts/UsageChart';
import CostChart from '../components/Charts/CostChart';
import UserRegisterModal from "../components/Forms/UserRegisterModal";
import KPICard from '../components/Dashboard/KPICard';
import RequestsChart from '../components/Charts/RequestsChart';
import ModelsPieChart from '../components/Charts/ModelsPieChart';
import ErrorRateChart from '../components/Charts/ErrorRateChart';
import RankingList from '../components/Dashboard/RankingList';
import StatsCard from '../components/Dashboard/StatsCard';
import ScheduledProducts from '../components/Dashboard/ScheduledProducts';

// import { getStats } from "../api/stats";
import { getDashboard } from '../api/dashboard'

export default function DashboardPage() {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarErrorOpen, setSnackbarErrorOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const [stats, setStats] = useState<any>(null);
  const [mainStats, setMainStats] = useState<any>(null);
  const [loadingStats, setLoadingStats] = useState(false);

  const now = new Date();

  const [month, setMonth] = useState<number>(now.getMonth() + 1);
  const [year, setYear] = useState<number>(now.getFullYear());

  const fetchInitialData = async () => {
    try {
      const res: any = await getDashboard();
      if (res?.data?.status) {
        setMainStats(res.data.data);
      }
      
    } catch (err) {
      console.error("Error cargando dashboard:", err);
    } finally {

    }
  };

  

  useEffect(() => {
    fetchInitialData();
  }, []);


  const statusMap = mainStats?.statuses?.reduce((acc: any, item: any) => {
    acc[item.name] = item.total;
    return acc;
  }, {}) || {};


  return (
    <Layout>

      <Helmet>
        <title>Rodaris - Dashboard</title>
      </Helmet>

      <DashboardHeader
        mainStats={mainStats}
        title="Dashboard"
      />

      <Box sx={{ px: 4, pt: 2 }}>
        <Grid container spacing={2}>

          {mainStats?.statuses?.map((item: any) => (
            <Grid item xs={12} sm={6} md={3} key={item.id}>
              <KPICard
                label={item.name}
                value={item.total.toString()}
              />
            </Grid>
          ))}

        </Grid>
      </Box>

      

      
      {/* SNACKBARS */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2500}
        onClose={() => setSnackbarOpen(false)}
        message="Propiedad creada exitosamente"
      />

      <Snackbar
        open={snackbarErrorOpen}
        autoHideDuration={2500}
        onClose={() => setSnackbarErrorOpen(false)}
        message={errorMessage}
      />

    </Layout>
  );
}




