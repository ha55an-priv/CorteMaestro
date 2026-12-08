import { useEffect, useState } from 'react'
import { Link, Navigate, Route, Routes } from 'react-router-dom'
import { api } from './services/api'
import type { User, Entity } from './types'
import Home from './pages/Home'
import Login from './pages/Login'
import Panel from './pages/Panel'
import ProtectedRoute from './routes/ProtectedRoute'
import SEO from './components/SEO'
import logo from './assets/logo.webp'
export default function App(){
 const [user,setUser]=useState<User|null>(null),
[cargando,setCargando]=useState(true)
 useEffect(()=>{
if(localStorage.getItem('token'))
api.get('verify.php').then(({data})=>{
if(data.success)
setUser(data.user);
else localStorage.removeItem('token')
}).catch(()=>localStorage.removeItem('token')).finally(()=>setCargando(false));
else setCargando(false)
},[])
 function salir(){
void api.post('logout.php').catch(()=>{});
localStorage.removeItem('token');
setUser(null)
}
 return <>
<header>
<Link className="marca" to="/"><img 
src={logo} 
alt="Logo CorteMaestro" 
width="48" 
height="48"
/>CorteMaestro</Link>
<nav aria-label="Principal">
<Link to="/">Inicio</Link>
{user
?<>
<Link to={user.rol==='Administrador'?'/admin/citas':'/invitado/citas'}>Mi panel</Link>
<button onClick={salir}>Salir</button>
</>
:<Link to="/login">Iniciar sesión</Link>}
</nav>
</header>
{cargando
?<main className="contenido">Verificando sesión...</main>
:<Routes>
<Route path="/" element={<Home/>}/>
<Route 
path="/login" 
element={user
?<Navigate to={user.rol==='Administrador'?'/admin/citas':'/invitado/citas'}/>
:<Login entrar={setUser}/>}
/>
{(['admin','invitado'] as const).map(p=><Route 
key={p} 
path={p} 
element={<ProtectedRoute user={user} rol={p==='admin'?'Administrador':'Invitado'}/>}
>
<Route index element={<Navigate to="citas" replace/>}/>
{(['citas','clientes','servicios'] as Entity[]).map(t=><Route key={t} path={t} element={<Panel key={t} entidad={t} admin={p==='admin'}/>}/>)}
</Route>)}
<Route 
path="*" 
element={<main className="contenido">
<SEO titulo="Página no encontrada"/>
<h1>404</h1>
<p>Página no encontrada.</p>
<Link to="/">Volver al inicio</Link>
</main>}
/>
</Routes>}
<footer>CorteMaestro · Proyecto académico de Tecnologías Web II</footer>
</>
}
