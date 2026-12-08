import { Helmet } from 'react-helmet-async'
export default function SEO({ titulo }: { 
titulo: string 
}) {
  return <Helmet>
<title>{titulo} | CorteMaestro</title>
<meta name="description" content="CorteMaestro: peluquería y barbería, servicios y gestión de citas."/>
<meta property="og:title" content={`${titulo} | CorteMaestro`}/>
<meta property="og:description" content="Conoce nuestros servicios de peluquería y belleza."/>
<meta property="og:type" content="website"/>
</Helmet>
}
