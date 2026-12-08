# CorteMaestro
Frontend académico React + TypeScript basado en autenticacion(5).zip.

1. Encender Apache y MySQL; API en http://localhost/apipeluqueria/.
2. Ejecutar npm install (actualiza el lockfile con React Router y Sass), npm run dev.
3. Usuarios locales: admin / 123456 e invitado / 123456.
4. npm run build para comprobar compilación. En Vercel configurar VITE_API_URL con la URL HTTPS de la API pública (terminada en /). No usar localhost en producción.

La API existente valida JWT y permisos de escritura. El logout elimina el token local; el JWT no se revoca en servidor. Usar solo datos ficticios en la demostración.
