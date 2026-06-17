import { useState, useEffect, useRef } from "react";
import { Box, Grid, Paper, Snackbar } from "@mui/material";
import Layout from "../components/DashboardLayout";
import DashboardHeader from "../components/Dashboard/DashboardHeader";
import LocalShippingTabs from "../components/LocalShipping/LocalShippingTabs";
import LocalShippingList from "../components/LocalShipping/LocalShippingList";
import LocalShippingDetailPanel from "../components/LocalShipping/LocalShippingDetailPanel";
import { Helmet } from "react-helmet-async";
import type { LocalShippingDetailHandle } from "../components/LocalShipping/LocalShippingDetailPanel";


import { getGeozones } from '../api/geozone';

export default function CouponsPage() {
  const detailRef = useRef<LocalShippingDetailHandle>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [tab, setTab] = useState<"active" | "inactive">("active");
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState<any[]>([]);

  const fetchProducts = async () => {
    try {
      const res = await getGeozones();

      if (res.data.status) {
        setProducts(res.data.data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filtered = products.filter((p) => {
    const isActive =
      tab === "active"
        ? p.status_id === 1
        : p.status_id !== 1;

    return (
      isActive &&
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  const handleProductUpdated = () => {
    setSnackbarOpen(true);
    fetchProducts();
    setSelectedProduct(null);
  };


  const handleSelectProduct = (product: any) => {
    if (detailRef.current && !detailRef.current.canLeave()) {
      return;
    }

    setIsCreating(false);
    setSelectedProduct(product);
  };

  

  // const canChangeDetail = () => {
  //   if (!detailRef.current) return true;
  //   return detailRef.current.canLeave();
  // };

  return (
    <Layout>

      <Helmet>
        <title>Lunchy - Zonas de entrega</title>
      </Helmet>
      
      <DashboardHeader
        title="Zonas de envío"
        onAddFilter={() => {
          if (detailRef.current && !detailRef.current.canLeave()) {
            return;
          }
          setSelectedProduct(null);
          setIsCreating(true);
        }}
      />

      <Box sx={{ p: 4 }}>
        <Grid container spacing={4}>
          {/* LISTA */}
          <Grid item xs={12} md={4}>
            <Paper
              elevation={0}
              sx={{
                height: "75vh",
                borderRadius: "18px",
                border: "1px solid #e6e6e6",
                backgroundColor: "#fff",
                overflow: "hidden",
              }}
            >
              <LocalShippingTabs tab={tab} onChange={setTab} />

              <Box sx={{ px: 2, pt: 1.5 }}>
                <input
                  placeholder="Buscar zona..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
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

              

              <LocalShippingList
                products={filtered}
                selectedProduct={selectedProduct}
                onSelect={handleSelectProduct}
                onRefresh={fetchProducts}
              />
            </Paper>
          </Grid>

          {/* DETALLE */}
          <Grid item xs={12} md={8}>
            <Paper
              elevation={0}
              sx={{
                height: "75vh",
                borderRadius: "18px",
                border: "1px solid #e6e6e6",
                overflow: "hidden",
                backgroundColor: "#fff",
              }}
            >
              

              <LocalShippingDetailPanel
                ref={detailRef}
                product={selectedProduct}
                isCreating={isCreating}
                onCancel={() => {
                  setSelectedProduct(null);
                  setIsCreating(false);
                }}
                onSaved={handleProductUpdated}
              />


            </Paper>
          </Grid>
        </Grid>
      </Box>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2500}
        onClose={() => setSnackbarOpen(false)}
        message="Zona actualizada correctamente"
      />
    </Layout>
  );
}
