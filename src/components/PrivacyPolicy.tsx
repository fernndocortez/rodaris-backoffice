import React from 'react';
import { Box, Typography, Container } from '@mui/material';

const PrivacyPolicy = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h4" gutterBottom>
        Política de Privacidad – Lunchy
      </Typography>

      <Typography paragraph>
        Última actualización: 21/04/2026
      </Typography>

      <Typography paragraph>
        En Lunchy, nos comprometemos a proteger la privacidad de nuestros usuarios. Esta Política de Privacidad describe cómo recopilamos, usamos y protegemos la información cuando utilizas nuestra aplicación móvil.
      </Typography>

      <Typography variant="h6" gutterBottom>
        1. Información que recopilamos
      </Typography>

      <Typography paragraph>
        Podemos recopilar la siguiente información:
      </Typography>

      <Typography variant="subtitle1" gutterBottom>
        a. Información personal
      </Typography>
      <ul>
        <li><Typography>Nombre</Typography></li>
        <li><Typography>Número de teléfono</Typography></li>
        <li><Typography>Dirección de entrega</Typography></li>
        <li><Typography>Correo electrónico</Typography></li>
      </ul>

      <Typography variant="subtitle1" gutterBottom>
        b. Información de pago
      </Typography>
      <Typography paragraph>
        Los pagos se procesan a través de pasarelas de pago seguras. Lunchy no almacena directamente datos sensibles de tarjetas.
      </Typography>

      <Typography variant="subtitle1" gutterBottom>
        c. Información de uso
      </Typography>
      <ul>
        <li><Typography>Datos de navegación dentro de la app</Typography></li>
        <li><Typography>Historial de pedidos</Typography></li>
        <li><Typography>Interacciones con la aplicación</Typography></li>
      </ul>

      <Typography variant="h6" gutterBottom>
        2. Uso de la información
      </Typography>
      <ul>
        <li><Typography>Procesar y gestionar pedidos</Typography></li>
        <li><Typography>Coordinar entregas</Typography></li>
        <li><Typography>Enviar notificaciones sobre el estado del pedido</Typography></li>
        <li><Typography>Mejorar la experiencia del usuario</Typography></li>
        <li><Typography>Ofrecer promociones o beneficios (cuando aplique)</Typography></li>
      </ul>

      <Typography variant="h6" gutterBottom>
        3. Compartición de información
      </Typography>
      <Typography paragraph>
        Podemos compartir información con:
      </Typography>
      <ul>
        <li><Typography>Proveedores de servicios de pago</Typography></li>
        <li><Typography>Servicios de delivery o logística</Typography></li>
        <li><Typography>Proveedores tecnológicos</Typography></li>
      </ul>
      <Typography paragraph>
        No vendemos información personal a terceros.
      </Typography>

      <Typography variant="h6" gutterBottom>
        4. Seguridad
      </Typography>
      <Typography paragraph>
        Implementamos medidas de seguridad razonables para proteger la información del usuario. Sin embargo, ningún sistema es completamente seguro.
      </Typography>

      <Typography variant="h6" gutterBottom>
        5. Ubicación
      </Typography>
      <Typography paragraph>
        Utilizamos la dirección proporcionada por el usuario para realizar entregas. No realizamos seguimiento en tiempo real en esta versión del servicio.
      </Typography>

      <Typography variant="h6" gutterBottom>
        6. Cookies y tecnologías similares
      </Typography>
      <Typography paragraph>
        Podemos utilizar tecnologías similares para mejorar el rendimiento y experiencia de la aplicación.
      </Typography>

      <Typography variant="h6" gutterBottom>
        7. Derechos del usuario
      </Typography>
      <Typography paragraph>
        El usuario puede solicitar:
      </Typography>
      <ul>
        <li><Typography>Acceso a su información</Typography></li>
        <li><Typography>Corrección de datos</Typography></li>
        <li><Typography>Eliminación de su cuenta</Typography></li>
      </ul>

      <Typography variant="h6" gutterBottom>
        8. Cambios en la política
      </Typography>
      <Typography paragraph>
        Nos reservamos el derecho de actualizar esta política en cualquier momento.
      </Typography>

      <Typography variant="h6" gutterBottom>
        9. Contacto
      </Typography>
      <Typography paragraph>
        Para consultas, puedes contactarnos a través de: <strong>doublef.pe@gmail.com</strong>
      </Typography>

      <Typography variant="h6" gutterBottom>
        10. Libro de Reclamaciones
      </Typography>
      <Typography paragraph>
        En cumplimiento con la normativa peruana, Lunchy cuenta con un Libro de Reclamaciones virtual a disposición de los usuarios.
      </Typography>

      <Typography paragraph>
        Los usuarios pueden registrar quejas o reclamos a través del siguiente enlace:
      </Typography>

      <Typography paragraph>
        https://forms.gle/kduHqC4jEqyVVp5n8
      </Typography>

      <Typography paragraph>
        Asimismo, podrán solicitar asistencia para registrar un reclamo a través de nuestros canales oficiales.
      </Typography>
    </Container>
  );
};

export default PrivacyPolicy;