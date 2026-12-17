import { Routes, RouterModule } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { AdministracionComponent } from './administracion/administracion.component';
import { HomeComponent } from './pages/home/home.component';
import { adminGuard } from './guards/admin.guard';
import { ServiciosComponent } from "./pages/servicios/servicios.component";
import { RegistroExitoComponent } from "./components/registro-exito/registro-exito.component";
import { LogoutComponent } from "./components/logout/logout.component";
import { CambiarPassAdminComponent } from './components/cambiar-pass-admin/cambiar-pass-admin.component';
import { GestionCuentasComponent } from "./pages/gestion-cuentas/gestion-cuentas.component";
import { PerfilComponent } from "./pages/perfil/perfil.component";
import { EditpasswordComponent } from "./pages/perfil/contrasena-card/editpassword/editpassword.component";
import { EditdatospersonalesComponent } from "./pages/perfil/datos-personales-card/editdatospersonales/editdatospersonales.component";
import { EditdireccionComponent } from "./pages/perfil/direccion-envio-card/editdireccion/editdireccion.component";
import { PaginaProductoComponent } from "./pages/pagina-producto/pagina-producto.component";
import { NoEncontradoComponent } from "./pages/no-encontrado/no-encontrado.component";


export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'login', title: 'Iniciar sesión | Ikati', component: LoginComponent },
  {
    path: 'administracion',
    title: 'Administración | Ikati', component: AdministracionComponent,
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
    title: 'Veterinarias, peluquerías y guarderías en Madrid | Ikati', component: ServiciosComponent,
    data: { breadcrumb: 'Servicios' },
  },
  // El registro vive dentro de Acceder (pestaña «Soy nuevo en Ikati»)
  { path: 'registro', redirectTo: '/gestion-cuentas', pathMatch: 'full' },
  { path: 'registro-exito', title: 'Cuenta creada | Ikati', component: RegistroExitoComponent },
  { path: 'logout', title: 'Ikati | Tienda de mascotas online', component: LogoutComponent },
  {
    path: 'cambiar-pass-admin',
    title: 'Cambiar contraseña | Ikati', component: CambiarPassAdminComponent,
    canActivate: [adminGuard],
    data: { breadcrumb: 'Cambiar Contrasena' },
  },
  {
    path: 'gestion-cuentas',
    title: 'Acceder | Ikati', component: GestionCuentasComponent,
    data: { breadcrumb: 'Gestion Cuentas' },
  },
  {
    path: 'perfil',
    title: 'Mi cuenta | Ikati', component: PerfilComponent,
    data: { breadcrumb: 'Mi perfil' },
  },
  { path: 'editpassword', title: 'Cambiar contraseña | Ikati', component: EditpasswordComponent },
  {
    path: 'pagina-producto/:id',
    title: 'Producto | Ikati', component: PaginaProductoComponent,
    data: { breadcrumb: 'Producto' },
  },
  { path: 'editdatospersonales', title: 'Mis datos | Ikati', component: EditdatospersonalesComponent },
  { path: 'editdireccion', title: 'Dirección de envío | Ikati', component: EditdireccionComponent },
  { path: '**', component: NoEncontradoComponent, title: 'Página no encontrada | Ikati' }

];
