import { useState } from "react";
import { Box, TextField, Button, Typography, Grid, Card } from "@mui/material";

export default function UserRegisterForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    repeatPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    console.log("ENVIANDO FORMULARIO", form);
  };

  return (
    <Card
      elevation={0}
      sx={{
        p: 3,
        borderRadius: "16px",
        border: "1px solid #e5e5e5",
        maxWidth: "600px",
        mx: "auto",
      }}
    >
      <Typography fontSize="16px" fontWeight="500" mb={2}>
        Registro de Usuario
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField
            label="Nombre completo"
            name="name"
            value={form.name}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            sx={{
              "& fieldset": { borderColor: "#d9d9d9" },
              "&:hover fieldset": { borderColor: "#bfbfbf" },
              "& .Mui-focused fieldset": { borderColor: "#000" },
            }}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            label="Correo electrónico"
            name="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            fullWidth
            variant="outlined"
            sx={{
              "& fieldset": { borderColor: "#d9d9d9" },
              "&:hover fieldset": { borderColor: "#bfbfbf" },
              "& .Mui-focused fieldset": { borderColor: "#000" },
            }}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            label="Contraseña"
            name="password"
            value={form.password}
            onChange={handleChange}
            type="password"
            fullWidth
            variant="outlined"
            sx={{
              "& fieldset": { borderColor: "#d9d9d9" },
              "&:hover fieldset": { borderColor: "#bfbfbf" },
              "& .Mui-focused fieldset": { borderColor: "#000" },
            }}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            label="Repetir contraseña"
            name="repeatPassword"
            value={form.repeatPassword}
            onChange={handleChange}
            type="password"
            fullWidth
            variant="outlined"
            sx={{
              "& fieldset": { borderColor: "#d9d9d9" },
              "&:hover fieldset": { borderColor: "#bfbfbf" },
              "& .Mui-focused fieldset": { borderColor: "#000" },
            }}
          />
        </Grid>

        <Grid item xs={12}>
          <Button
            fullWidth
            variant="contained"
            onClick={handleSubmit}
            sx={{
              mt: 1,
              py: 1.2,
              backgroundColor: "#000",
              textTransform: "none",
              borderRadius: "10px",
              fontSize: "14px",
              "&:hover": { backgroundColor: "#222" },
            }}
          >
            Crear cuenta
          </Button>
        </Grid>
      </Grid>
    </Card>
  );
}
