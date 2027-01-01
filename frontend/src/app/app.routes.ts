import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { adminGuard } from './guards/admin.guard';


// La portada y el catálogo van en la descarga inicial; el resto se carga al entrar en cada página
export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'login', title: 'Iniciar sesión | Ikati', loadComponent: () => import('./login/login.component').then((m) => m.LoginComponent) },
  {
    path: 'administracion',
    title: 'Administración | Ikati', loadComponent: () => import('./administracion/administracion.component').then((m) => m.AdministracionComponent),
    canActivate: [adminGuard],
  },
  {
    path: 'home/:accion',
    title: 'Ikati | Tienda de mascotas online', component: HomeComponent,
    data: { breadcrumb: 'Inicio' },
  },
  {
    path: 'home/:accion/:filtro1',
    title: 'Ikati | Tienda de mascotas online', component: HomeComponent,
    data: { breadcrumb: 'Inicio' },
  },
  {
    path: 'home/:accion/:filtro1/:filtro2',
    title: 'Ikati | Tienda de mascotas online', component: HomeComponent,
    data: { breadcrumb: 'Inicio' },
  },

  { path: 'home', title: 'Ikati | Tienda de mascotas online', component: HomeComponent, data: { breadcrumb: 'Inicio' } },
  {
    path: 'servicios',
    title: 'Veterinarias, peluquerías y guarderías en Madrid | Ikati', loadComponent: () => import('./pages/servicios/servicios.component').then((m) => m.ServiciosComponent),
    data: { breadcrumb: 'Servicios' },
  },
  // El registro vive dentro de Acceder (pestaña «Soy nuevo en Ikati»)
  { path: 'registro', redirectTo: '/gestion-cuentas', pathMatch: 'full' },
  { path: 'registro-exito', title: 'Cuenta creada | Ikati', loadComponent: () => import('./components/registro-exito/registro-exito.component').then((m) => m.RegistroExitoComponent) },
  { path: 'logout', title: 'Ikati | Tienda de mascotas online', loadComponent: () => import('./components/logout/logout.component').then((m) => m.LogoutComponent) },
  {
    path: 'cambiar-pass-admin',
    title: 'Cambiar contraseña | Ikati', loadComponent: () => import('./components/cambiar-pass-admin/cambiar-pass-admin.component').then((m) => m.CambiarPassAdminComponent),
    canActivate: [adminGuard],
    data: { breadcrumb: 'Cambiar Contrasena' },
  },
  {
    path: 'gestion-cuentas',
    title: 'Acceder | Ikati', loadComponent: () => import('./pages/gestion-cuentas/gestion-cuentas.component').then((m) => m.GestionCuentasComponent),
    data: { breadcrumb: 'Gestion Cuentas' },
  },
  {
    path: 'perfil',
    title: 'Mi cuenta | Ikati', loadComponent: () => import('./pages/perfil/perfil.component').then((m) => m.PerfilComponent),
    data: { breadcrumb: 'Mi perfil' },
  },
  { path: 'editpassword', title: 'Cambiar contraseña | Ikati', loadComponent: () => import('./pages/perfil/contrasena-card/editpassword/editpassword.component').then((m) => m.EditpasswordComponent) },
  {
    path: 'pagina-producto/:id',
    title: 'Producto | Ikati', loadComponent: () => import('./pages/pagina-producto/pagina-producto.component').then((m) => m.PaginaProductoComponent),
    data: { breadcrumb: 'Producto' },
  },
  { path: 'editdatospersonales', title: 'Mis datos | Ikati', loadComponent: () => import('./pages/perfil/datos-personales-card/editdatospersonales/editdatospersonales.component').then((m) => m.EditdatospersonalesComponent) },
  { path: 'editdireccion', title: 'Dirección de envío | Ikati', loadComponent: () => import('./pages/perfil/direccion-envio-card/editdireccion/editdireccion.component').then((m) => m.EditdireccionComponent) },
  { path: '**', loadComponent: () => import('./pages/no-encontrado/no-encontrado.component').then((m) => m.NoEncontradoComponent), title: 'Página no encontrada | Ikati' }

];
