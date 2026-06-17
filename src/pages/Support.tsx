import Layout from "../components/Layout";
import { Helmet } from "react-helmet-async";
import {
  Typography,
  Container,
  Box,
  Link,
  Stack,
  Paper,
} from "@mui/material";

export default function FaqPage() {
  return (
    <Layout>
      <Helmet>
        <title>Lunchy - Soporte</title>
      </Helmet>

      <Container maxWidth="md" sx={{ py: 8 }}>
        
          <Typography variant="h4" fontWeight={700} gutterBottom>
            ¿Necesitas ayuda?
          </Typography>

          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Nuestro equipo de soporte está disponible para ayudarte con cualquier
            consulta relacionada con Lunchy.
          </Typography>

          <Stack spacing={2}>
            <Box>
              <Typography variant="subtitle1" fontWeight={600}>
                Email
              </Typography>

              <Link href="mailto:lunchy.pe@gmail.com" underline="hover">
                lunchy.pe@gmail.com
              </Link>
            </Box>

            <Box>
              <Typography variant="subtitle1" fontWeight={600}>
                WhatsApp
              </Typography>

              <Link
                href="https://wa.me/12013538901"
                target="_blank"
                rel="noopener noreferrer"
                underline="hover"
              >
                +1 (201) 353-8901
              </Link>
            </Box>

            <Box>
              <Typography variant="subtitle1" fontWeight={600}>
                Horario de atención
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Lunes a Viernes de 9:00 a.m. a 6:00 p.m.
              </Typography>
            </Box>
          </Stack>

          <Box sx={{ mt: 5 }}>
            <Typography variant="h6" gutterBottom>
              También puedes escribirnos para:
            </Typography>

            <Box component="ul" sx={{ pl: 3, mb: 0 }}>
              <li>Problemas con pedidos</li>
              <li>Pagos</li>
              <li>Reembolsos</li>
              <li>Eliminación de cuenta</li>
              <li>Consultas generales</li>
            </Box>
          </Box>
      </Container>
    </Layout>
  );
}