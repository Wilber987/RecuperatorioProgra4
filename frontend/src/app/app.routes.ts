import { Routes } from '@angular/router';
import { UsuarioComponent } from './pages/usuario/usuario.component';
import { GrupoComponent } from './pages/grupo/grupo.component';
import { RondaComponent } from './pages/ronda/ronda.component';
import { DeudorComponent } from './pages/deudor/deudor.component';

export const routes: Routes = [
  { path: '', redirectTo: 'usuario', pathMatch: 'full' },
  { path: 'usuario', component: UsuarioComponent },
  { path: 'grupo', component: GrupoComponent },
  { path: 'ronda', component: RondaComponent },
  { path: 'deudor', component: DeudorComponent }
];
