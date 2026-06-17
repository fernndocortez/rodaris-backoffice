import { Button, Typography } from '@mui/material'

export default function HomePage() {
  return (
    <>
      <Typography variant="h4" gutterBottom>
        ¡Bienvenido a tu nueva app con Material UI!
      </Typography>
      <Button variant="contained" color="primary">
        Presióname
      </Button>
    </>
  )
}
