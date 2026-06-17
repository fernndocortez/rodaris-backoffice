import Layout from '../components/Layout'
import Terms from '../components/Terms'
import { Helmet } from "react-helmet-async";

export default function FaqPage() {
  return (
    <Layout>

      <Helmet>
        <title>Lunchy - Términos y condiciones</title>
      </Helmet>

      <Terms />      
    </Layout>
  )
}
