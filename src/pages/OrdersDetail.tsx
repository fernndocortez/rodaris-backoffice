import { useState, useEffect } from "react";
import { Box, Grid, Paper, Snackbar } from "@mui/material";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import Layout from "../components/DashboardLayout";
import DetailPanel from "../components/Orders/DetailPanel";
import { Helmet } from "react-helmet-async";


export interface Product {

  id : string;
  type : "admin" | "super_admin" | "client" | "guard";
  document_number : string;
  fullname : string;
  phone : string;
  email : string;
  status_id : number

}


export default function ProductsPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  const isCreating = location.pathname.endsWith("/new");
  const isEditing = !!id && !isCreating;

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  
  
  const handleProductUpdated = () => {
    setSnackbarOpen(true);
    setSelectedProduct(null);
  };


  return (
    <Layout>


      <Helmet>
        <title>Domus - Detalle de pedido</title>
      </Helmet>

      
      
      <Box sx={{  }}>
          {/* LISTA IZQUIERDA */}
          
              <DetailPanel
                orderId={id!}
              />

            
      </Box>



      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2500}
        onClose={() => setSnackbarOpen(false)}
        message="Usuario actualizado correctamente"
      />

      
    </Layout>
  );
}
