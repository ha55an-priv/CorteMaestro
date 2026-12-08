import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listar, mensaje } from '../services/api'
import type { Registro } from '../types'
import logo from '../assets/logo.webp'
import SEO from '../components/SEO'
export default function Home() {
 const [datos,setDatos]=useState<Registro[]>([])
 const [error,setError]=useState('')
 useEffect(()=>{
listar('servicios').then(setDatos).catch(e=>setError(mensaje(e)))
},[])
 return <main>
<SEO titulo="Inicio"/>
<section className="hero">
<div>
<h1>CorteMaestro</h1>
<p>Peluquería y barbería para tu estilo personal.</p>
<Link className="boton" to="/login">Ingresar al sistema</Link>
</div>
<img 
src={logo} 
alt="Escudo de CorteMaestro" 
width="260" 
height="256"
/>
</section>
<section className="contenido" id="servicios">
<h2>Nuestros servicios</h2>
{error && <p role="alert">{error}</p>}
<div className="tarjetas">
{datos.map(s=><article key={s.id}>
<h3>{s.nombre}</h3>
<p>{s.descripcion}</p>
<p><strong>Bs. {s.precio}</strong> · {s.duracion_minutos} min</p>
</article>)}
</div>
</section>
<section className="contenido" id="nosotros">
<h2>Sobre nosotros</h2>
<p>Ofrecemos servicios de cuidado personal, cortes, peinados y tratamientos capilares. Organizamos nuestras citas para brindar una atención ordenada.</p>
</section>
<section className="contenido">
<h2>Atención</h2>
<p>Consulta nuestros servicios y coordina tu cita con el personal de la peluquería.</p>
</section>
</main>
}
