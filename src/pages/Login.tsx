import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, mensaje } from '../services/api'
import type { User } from '../types'
import SEO from '../components/SEO'
export default function Login({ entrar }: { 
entrar: (u: User)=>void 
}) {
 const [usuario,setUsuario]=useState(''), 
[password,setPassword]=useState(''), 
[error,setError]=useState(''), 
[cargando,setCargando]=useState(false)
 const navigate=useNavigate()
 async function enviar(e: FormEvent) {
e.preventDefault();
setError('');
setCargando(true);
try {
const {data}=await api.post('login.php',{usuario,password});
if(!data.success){
setError(data.message);
return
} 
localStorage.setItem('token',data.token);
entrar(data.user);
navigate(data.user.rol==='Administrador'?'/admin/citas':'/invitado/citas')
}
catch(e){
setError(mensaje(e))
}finally{
setCargando(false)
}
}
 return <main className="login">
<SEO titulo="Iniciar sesión"/>
<h1>Iniciar sesión</h1>
<form onSubmit={enviar}>
<label>Usuario<input 
required 
minLength={3} 
value={usuario} 
onChange={e=>setUsuario(e.target.value)} 
autoComplete="username"
/></label>
<label>Contraseña<input 
required 
minLength={6} 
type="password" 
value={password} 
onChange={e=>setPassword(e.target.value)} 
autoComplete="current-password"
/></label>
{error&&<p role="alert" className="error">{error}</p>}
<button disabled={cargando}>{cargando?'Ingresando...':'Ingresar'}</button>
</form>
</main>
}
