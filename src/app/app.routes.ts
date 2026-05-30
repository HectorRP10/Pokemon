import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Listado } from './pages/listado/listado';
import { Busqueda } from './pages/busqueda/busqueda';
import { Detalle } from './pages/detalle/detalle';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'listado', component: Listado },
  { path: 'busqueda', component: Busqueda },
  { path: 'detalle/:name', component: Detalle },
];