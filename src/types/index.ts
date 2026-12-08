export type User = { 
id: number; 
usuario: string; 
rol: string 
}
export type Entity = 'servicios' | 'clientes' | 'citas'
export type Registro = { 
id: number; 
[key: string]: string | number 
}
