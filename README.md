# Ikati, tienda online de mascotas

Aplicación web full stack para comprar comida, accesorios y cuidados para perros, gatos, pájaros, conejos y roedores, con un mapa de veterinarias, peluquerías y guarderías de Madrid.

**[Ver la demo](https://calm-lightseagreen-boar-83.hostingersite.com)**. No hace falta registrarse: pulsa **Probar como invitado**. Es una tienda de demostración y no se cobra nada.

![Portada de Ikati](docs/portada.jpg)

## Sobre el proyecto

Ikati empezó como proyecto de fin de grado del ciclo superior de Desarrollo de Aplicaciones Web (DAW), hecho en un equipo de tres personas. **Me centré sobre todo en el diseño y el frontend.**

Después he seguido mejorándolo con [Claude Code](https://claude.com/claude-code) y sus *skills*, como forma de aprender a programar con herramientas de IA. En esta segunda etapa:

- Rediseño visual de toda la aplicación, con logo nuevo, animaciones y adaptación a móvil.
- En móvil, barra de accesos fija abajo: Inicio, Tienda, Ofertas, Cesta y Cuenta.
- Migración de la base de datos a PostgreSQL en Supabase y de las imágenes a Supabase Storage.
- Contraseñas cifradas con bcrypt y sesiones con JWT.
- Modo invitado para probar la tienda sin crear una cuenta.
- Despliegue automático en Hostinger con cada cambio en `main`.

## Qué se puede hacer

**Como cliente**
- Elegir animal en un retrato interactivo de pelo que se peina con el ratón o el dedo.
- Ver el catálogo por animal y tipo de producto, filtrarlo y buscar.
- Consultar ofertas y aplicar cupones en la cesta (`VACACIONES10`, 10 € menos desde 50 €; `VERANO25`, 25 % menos). El código no distingue mayúsculas y el servidor recalcula el importe al cerrar el pedido.
- Elegir variantes, usar la cesta (avisa de cuánto falta para el cupón de 10 €) y completar pedidos de prueba.
- Consultar el historial de pedidos y editar el perfil (con cuenta propia).
- Pedir un aviso cuando vuelva a haber stock.
- Buscar servicios en el mapa y ordenarlos por cercanía a un código postal.

**Como administrador**
- Gestionar productos, marcas, animales, tipos, servicios, cupones y usuarios, con confirmación antes de eliminar.

La cuenta de invitado es compartida: no permite cambiar sus datos, y el stock que gasta se repone solo a las 2 horas.

![Retrato de pelo interactivo para elegir animal](docs/pelaje.jpg)

| Catálogo | Servicios |
| --- | --- |
| ![Productos para perros](docs/perros.jpg) | ![Mapa de servicios](docs/servicios.jpg) |

## Tecnologías

| Parte | Con qué está hecha |
| --- | --- |
| Frontend | Angular 19 (componentes standalone), TypeScript, Bootstrap 5, SCSS, GSAP, Canvas 2D, Leaflet |
| Backend | Node.js, Express 5, API REST, JWT, bcrypt, Multer |
| Datos | PostgreSQL y Storage (Supabase) |
| Despliegue | Hostinger, conectado a GitHub |

```
backend/    API: rutas, controladores y modelos
frontend/   Aplicación Angular
BBDD/       Script de la base de datos
server.js   Arranque en producción (la API sirve también la web compilada)
```

## Instalación en local

### Requisitos
- Node.js 20 o superior
- PostgreSQL en marcha

### 1. Descargar el proyecto

```bash
git clone https://github.com/yelakesh/ikati2.git
cd ikati2
```

### 2. Crear la base de datos

```bash
createdb ikati
psql -d ikati -f BBDD/ikati_pg.sql
```

El script crea las tablas, el catálogo de demostración y la cuenta de invitado.

### 3. Configurar el backend

```bash
cp backend/.env.example backend/.env
```

Edita `backend/.env` con tu usuario y contraseña de PostgreSQL y una clave en `JWT_SECRET`. Para generar la clave:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

### 4. Arrancar

En una terminal, el backend (puerto 3000):

```bash
cd backend
npm install
node index.js
```

En otra, el frontend (puerto 4200):

```bash
cd frontend
npm install
npx ng serve
```

Abre http://localhost:4200.

Usa `npm install` dentro de cada carpeta. El de la raíz es para el despliegue y además compila la web.

### Opcional: cuenta de administrador

El script no incluye ninguna. Genera el hash de la contraseña que quieras, desde `backend/`:

```bash
node -e "console.log(require('bcryptjs').hashSync(process.argv[1], 10))" 'tu-contraseña'
```

Abre `psql -d ikati` y pega el hash en esta consulta:

```sql
INSERT INTO administradores (usuario, contrasena) VALUES ('admin', 'EL_HASH');
```

Después inicia sesión en la web con ese usuario.

### Opcional: subir imágenes

El catálogo de ejemplo usa las imágenes incluidas en el repositorio. Para subir imágenes nuevas desde el panel de administración hace falta un proyecto de Supabase con un bucket público llamado `imagenes`, y definir `SUPABASE_URL` y `SUPABASE_SERVICE_KEY` en `backend/.env`.

## Limitaciones

- No tiene pasarela de pago: todos los pedidos son de prueba.
- No hay tests automáticos.
