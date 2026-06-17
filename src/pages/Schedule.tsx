import { useState, useEffect } from "react";
import { Box, Grid, Paper, Snackbar } from "@mui/material";
import Layout from "../components/DashboardLayout";
import DashboardHeader from "../components/Dashboard/DashboardHeader";
import ScheduleTabs from "../components/Schedule/ScheduleTabs";
import ScheduleList from "../components/Schedule/ScheduleList";
import ScheduleDetailPanel from "../components/Schedule/ScheduleDetailPanel";
import { Helmet } from "react-helmet-async";

import { mapProductsGrouped } from "../utils/mapProductsGrouped";
import { getProductsGrouped } from '../api/product';

import { Product } from '../types/Product'

import { EventNote } from "@mui/icons-material";

import { useNavigate } from "react-router-dom";


export type ProductTab = "Plato" | "Bebida" | "Postre";

export default function SchedulePage() {
  const navigate = useNavigate();
  const [isCreating, setIsCreating] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [search, setSearch] = useState("");

  const [tab, setTab] = useState<ProductTab>("Plato");
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);


  const toggleSelectProduct = (product: Product) => {
    setSelectedProducts((prev) => {
        const exists = prev.some((p) => p.id === product.id);
        return exists
        ? prev.filter((p) => p.id !== product.id)
        : [...prev, product];
    });

    // 👇 opcional: último seleccionado va al panel derecho
    setSelectedProduct(product);
  };

  const fetchProducts = async () => {
    const res = await getProductsGrouped();
    const mapped = mapProductsGrouped(res.data.data);
    setProducts(mapped);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filtered = products.filter(
    (p) =>
        p.type === tab &&
        p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleProductUpdated = () => {
    setSnackbarOpen(true);
    fetchProducts();

    setSelectedProducts([]);
    setSelectedProduct(null); // opcional
    setIsCreating(false);
    
  };

  const removeSelectedProduct = (id: string) => {
    setSelectedProducts((prev) => prev.filter((p) => p.id !== id));

    // opcional: si eliminas el último producto
    if (selectedProducts.length === 1) {
        setSelectedProduct(null);
    }
  };


  return (
    <Layout>

      <Helmet>
        <title>Lunchy - Nueva programación</title>
      </Helmet>
      
      <DashboardHeader
        title="Programación"
        onAddFilter={() => navigate("/programaciones")}
        actionLabel="Ver programaciones"
        actionIcon={<EventNote />}
      />


      <Box sx={{ p: 4 }}>
        <Grid container spacing={4}>
          {/* LISTA IZQUIERDA */}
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
              <ScheduleTabs tab={tab} onChange={setTab} />

              {/* Buscador */}
              <Box sx={{ px: 2, pt: 1.5 }}>
                <input
                  placeholder="Buscar producto..."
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

              
              <ScheduleList
                products={filtered}
                selectedProducts={selectedProducts}
                onSelect={toggleSelectProduct}
                onRefresh={fetchProducts}
              />

            </Paper>
          </Grid>

          {/* PANEL DERECHA */}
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
              <ScheduleDetailPanel
                selectedProducts={selectedProducts}   // ✅ CORRECTO
                onRemoveProduct={removeSelectedProduct}   
                onCancel={() => {
                    setSelectedProducts([]);
                    setSelectedProduct(null); // opcional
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
        message="Programación aplicada correctamente"
      />

      
    </Layout>
  );
}
