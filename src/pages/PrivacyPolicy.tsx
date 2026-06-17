import Layout from '../components/Layout'
import Policy from '../components/PrivacyPolicy'
import { Helmet } from "react-helmet-async";

export default function FaqPage() {
  return (
    <Layout>

      <Helmet>
        <title>Lunchy - Políticas de privacidad</title>
      </Helmet>
      
      <Policy />      
    </Layout>
  )
}
