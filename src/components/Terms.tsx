import React from 'react';
import { Typography, Container } from '@mui/material';

const TermsAndConditions = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h4" gutterBottom>
        Términos y Condiciones – Lunchy
      </Typography>

      <Typography paragraph>
        Última actualización: 21/04/2026
      </Typography>

      <Typography paragraph>
        Al utilizar la aplicación Lunchy, aceptas los siguientes términos y condiciones:
      </Typography>

      <Typography variant="h6" gutterBottom>
        1. Servicio
      </Typography>
      <Typography paragraph>
        Lunchy es una plataforma digital que permite a los usuarios solicitar comida preparada desde nuestra dark kitchen.
      </Typography>

      <Typography variant="h6" gutterBottom>
        2. Pedidos
      </Typography>
      <ul>
        <li><Typography>Los pedidos deben realizarse dentro de los horarios establecidos.</Typography></li>
        <li><Typography>Una vez confirmado el pedido, no podrá ser cancelado.</Typography></li>
        <li><Typography>Lunchy se reserva el derecho de rechazar pedidos en caso de disponibilidad limitada.</Typography></li>
      </ul>

      <Typography variant="h6" gutterBottom>
        3. Pagos
      </Typography>
      <ul>
        <li><Typography>Todos los pagos se realizan mediante tarjeta a través de pasarelas seguras.</Typography></li>
        <li><Typography>No se acepta efectivo.</Typography></li>
        <li><Typography>El usuario es responsable de verificar los datos antes de confirmar el pago.</Typography></li>
      </ul>

      <Typography variant="h6" gutterBottom>
        4. Entregas
      </Typography>
      <ul>
        <li><Typography>Las entregas se realizan dentro de zonas específicas.</Typography></li>
        <li><Typography>Los horarios de entrega son aproximados.</Typography></li>
        <li><Typography>El usuario debe proporcionar una dirección correcta y accesible.</Typography></li>
      </ul>

      <Typography variant="h6" gutterBottom>
        5. Responsabilidad del usuario
      </Typography>
      <Typography paragraph>
        El usuario se compromete a:
      </Typography>
      <ul>
        <li><Typography>Proporcionar información verídica</Typography></li>
        <li><Typography>Usar la aplicación de manera adecuada</Typography></li>
        <li><Typography>No realizar usos indebidos o fraudulentos</Typography></li>
      </ul>

      <Typography variant="h6" gutterBottom>
        6. Disponibilidad del servicio
      </Typography>
      <Typography paragraph>
        Lunchy puede modificar menú, precios y horarios sin previo aviso.
      </Typography>

      <Typography variant="h6" gutterBottom>
        7. Limitación de responsabilidad
      </Typography>
      <ul>
        <li><Typography>Retrasos ocasionados por factores externos</Typography></li>
        <li><Typography>Errores en datos proporcionados por el usuario</Typography></li>
        <li><Typography>Interrupciones del servicio</Typography></li>
      </ul>

      <Typography variant="h6" gutterBottom>
        8. Propiedad intelectual
      </Typography>
      <Typography paragraph>
        La marca Lunchy, su diseño, contenido y aplicación son propiedad de la empresa.
      </Typography>

      <Typography variant="h6" gutterBottom>
        9. Modificaciones
      </Typography>
      <Typography paragraph>
        Nos reservamos el derecho de modificar estos términos en cualquier momento.
      </Typography>

      <Typography variant="h6" gutterBottom>
        10. Legislación aplicable
      </Typography>
      <Typography paragraph>
        Estos términos se rigen por las leyes de Perú.
      </Typography>

      <Typography variant="h6" gutterBottom>
        11. Contacto
      </Typography>
      <Typography paragraph>
        Para consultas: <strong>d oublef.pe@gmail.com</strong>
      </Typography>

      <Typography variant="h6" gutterBottom>
        12. Libro de Reclamaciones
      </Typography>
      <Typography paragraph>
        De acuerdo con la legislación vigente en Perú, Lunchy pone a disposición de sus usuarios un Libro de Reclamaciones virtual.
      </Typography>

      <Typography paragraph>
        Los usuarios pueden acceder al mismo mediante el siguiente enlace: https://forms.gle/kduHqC4jEqyVVp5n8
      </Typography>
    </Container>
  );
};

export default TermsAndConditions;