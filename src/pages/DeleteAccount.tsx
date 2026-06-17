import { Helmet } from "react-helmet-async";

export default function FaqPage() {
  return (
    <>
      <Helmet>
        <title>Lunchy - Eliminación de cuenta</title>
      </Helmet>

      <div style={{ margin: 0, padding: 0 }}>
        <img 
          src="/assets/export.png"
          alt="Eliminación de cuenta"
          style={{ width: '100%', display: 'block' }}
        />
      </div>
    </>
  )
}