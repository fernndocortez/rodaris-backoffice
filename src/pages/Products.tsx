import { useState, useEffect } from "react";
import { Box, Grid, Paper, Snackbar } from "@mui/material";
import Layout from "../components/DashboardLayout";
import DashboardHeader from "../components/Dashboard/DashboardHeader";
import ProductsTabs from "../components/Products/ProductsTabs";
import ProductsList from "../components/Products/ProductsList";
import ProductDetailPanel from "../components/Products/ProductDetailPanel";
import { Helmet } from "react-helmet-async";
import { useRef } from "react";
import type { ProductDetailHandle } from "../components/Products/ProductDetailPanel";

import { getProducts } from '../api/product';


export interface Product {
  id: string;
  name: string;
  description: string;
  main_image: string;
  price: string;
  type: "Plato" | "Bebida" | "Postre";
  menu_type: string;
  status_id: number;
  currently_disabled: number;
}


export default function ProductsPage() {
  const detailRef = useRef<ProductDetailHandle>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [tab, setTab] = useState<"active" | "inactive">("active");
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState<Product[]>([]);

  const fetchProducts = async () => {
    const res = await getProducts();
    if (res.data.status) {
      setProducts(res.data.data);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filtered = products.filter((p) => {
    const isActive =
      tab === "active"
        ? p.status_id === 1 && p.currently_disabled === 0
        : p.status_id !== 1 || p.currently_disabled === 1;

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

  const handleSelectProduct = (product: Product) => {
    if (detailRef.current && !detailRef.current.canLeave()) {
      return;
    }

    setIsCreating(false);
    setSelectedProduct(product);
  };

  return (
    <Layout>


      <Helmet>
        <title>Lunchy - Productos</title>
      </Helmet>

      
      <DashboardHeader
        title="Productos"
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
              <ProductsTabs tab={tab} onChange={setTab} />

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

              
              <ProductsList
                products={filtered}
                selectedProduct={selectedProduct}
                onSelect={handleSelectProduct}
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
              <ProductDetailPanel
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
        message="Producto actualizado correctamente"
      />

      
    </Layout>
  );
}
