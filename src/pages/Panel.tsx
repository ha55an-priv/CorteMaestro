import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { api, listar, mensaje } from '../services/api'
import type { Entity, Registro } from '../types'
import SEO from '../components/SEO'
const campos = {
 servicios: ['nombre','descripcion','precio','duracion_minutos'],
 clientes: ['nombre','telefono','email'],
 citas: ['cliente_id','servicio_id','fecha','hora','estado','observaciones']
}
const etiquetas: Record<string,string> = {
nombre:'Nombre',
descripcion:'Descripción',
precio:'Precio (Bs.)',
duracion_minutos:'Duración (min)',
telefono:'Teléfono',
email:'Correo',
cliente_id:'Cliente',
servicio_id:'Servicio',
fecha:'Fecha',
hora:'Hora',
estado:'Estado',
observaciones:'Observaciones'
}
export default function Panel({entidad,admin}:{
entidad:Entity;
admin:boolean
}) {
 const [datos,setDatos]=useState<Registro[]>([]),
[clientes,setClientes]=useState<Registro[]>([]),
[servicios,setServicios]=useState<Registro[]>([])
 const [form,setForm]=useState<Record<string,string>>({}),
[id,setId]=useState<number|null>(null),
[abierto,setAbierto]=useState(false),
[error,setError]=useState(''),
[aviso,setAviso]=useState(''),
[ocupado,setOcupado]=useState(false)
 const lista=campos[entidad]
 async function cargar(){
try{
setDatos(await listar(entidad));
if(entidad==='citas'&&admin){
setClientes(await listar('clientes'));
setServicios(await listar('servicios'))
}
}
catch(e){
setError(mensaje(e))
}
}
 useEffect(()=>{
setDatos([]);
setError('');
setAviso('');
setAbierto(false);
void cargar()
},[entidad,admin])
 function editar(r?:Registro){
setId(r?.id??null);
setForm(Object.fromEntries(lista.map(c=>[c,String(r?.[c]??(c==='estado'?'Pendiente':''))])));
setAbierto(true);
setError('');
setAviso('')
}
 async function guardar(e:FormEvent){
e.preventDefault();
setError('');
setAviso('');
setOcupado(true);
try{
if(id===null)
await api.post(`${entidad}.php`,form);
else await api.put(`${entidad}.php?id=${id}`,form);
setAbierto(false);
setAviso('Registro guardado correctamente.');
await cargar()
}
catch(e){
setError(mensaje(e))
}finally{
setOcupado(false)
}
}
 async function eliminar(r:Registro){
if(!window.confirm('¿Eliminar este registro?'))
return;
setError('');
setAviso('');
try{
await api.delete(`${entidad}.php?id=${r.id}`);
setAviso('Registro eliminado.');
await cargar()
}
catch(e){
setError(mensaje(e))
}
}
 return <main className="contenido">
<SEO titulo={entidad}/>
<h1>Panel {admin?'administrador':'invitado'}</h1>
<nav className="tabs" aria-label="Gestión">
{(['citas','clientes','servicios'] as Entity[]).map(t=>
<Link
 key={t} className={t===entidad?'activo':''}
 to={`/${admin?'admin':'invitado'}/${t}`}>{t}</Link>)}
</nav>
<h2 className="capital">{entidad}</h2>
{admin&&<button onClick={()=>editar()}>Nuevo registro</button>}
{error&&<p role="alert" className="error">{error}</p>}
{aviso&&<p role="status">{aviso}</p>}
{admin&&abierto&&<form className="formulario" onSubmit={guardar}>
<h3>{id===null?'Nuevo registro':'Editar registro'}</h3>
{lista.map(c=><label key={c}>
{etiquetas[c]}
{c==='cliente_id'||c==='servicio_id'
?<select required value={form[c]} onChange={e=>setForm({...form,[c]:e.target.value})}>
<option value="">Seleccionar</option>
{(c==='cliente_id'?clientes:servicios).map(r=><option key={r.id} value={r.id}>{r.nombre}</option>)}
</select>
:c==='estado'
?<select value={form[c]} onChange={e=>setForm({...form,[c]:e.target.value})}>
{['Pendiente','Confirmada','Completada','Cancelada'].map(s=><option key={s}>{s}</option>)}
</select>
:<input 
required={!['email','observaciones'].includes(c)} 
type={c==='fecha'
?'date'
:c==='hora'
?'time'
:c==='email'?'email':['precio','duracion_minutos'].includes(c)?'number':c==='telefono'?'tel':'text'} 
min={c==='precio'?0:c==='duracion_minutos'?1:undefined} 
step={c==='precio'?'0.01':undefined} 
minLength={['nombre','descripcion'].includes(c)?3:undefined} 
pattern={c==='telefono'?'[0-9+ ]{7,20}':undefined} 
maxLength={c==='nombre'?100:c==='telefono'?20:c==='email'?150:250} 
value={form[c]??''} 
onChange={e=>setForm({...form,[c]:e.target.value})}
/>}
</label>)}
<div className="acciones">
<button disabled={ocupado}>Guardar</button>
<button type="button" className="secundario" onClick={()=>setAbierto(false)}>Cancelar</button>
</div>
</form>}
<div className="tabla">
<table>
<thead>
<tr>{lista.map(c=><th key={c} scope="col">{etiquetas[c]}</th>)}{admin&&<th scope="col">Acciones</th>}</tr>
</thead>
<tbody>
{datos.map(r=><tr key={r.id}>
{lista.map(c=><td key={c}>{r[c==='cliente_id'?'cliente':c==='servicio_id'?'servicio':c]}</td>)}
{admin&&<td>
<div className="acciones">
<button onClick={()=>editar(r)}>Editar</button>
<button className="secundario" onClick={()=>eliminar(r)}>Eliminar</button>
</div>
</td>}
</tr>)}
</tbody>
</table>
{!datos.length&&<p>No hay registros para mostrar.</p>}
</div>
</main>
}
