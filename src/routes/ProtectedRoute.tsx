import { Navigate, Outlet } from 'react-router-dom'
import type { User } from '../types'
export default function ProtectedRoute({user,rol}:{
user:User|null;
rol:string
}) {
 if(!user)
return <Navigate to="/login" replace/>
 if(user.rol!==rol)
return <Navigate to={user.rol==='Administrador'?'/admin/citas':'/invitado/citas'} replace/>
 return <Outlet/>
}
