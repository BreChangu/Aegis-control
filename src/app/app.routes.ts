import { Routes } from '@angular/router';

import { MainLayoutComponent } from './layout/main-layout/main-layout';
export const routes: Routes = [
  { path: '', redirectTo: 'pest-control', pathMatch: 'full' },
  
  {
    path: '',
    component: MainLayoutComponent, // Este es el cascarón que acabamos de armar
    children: [
      {
        path: 'pest-control',
        // Esto cargará el HTML de la tabla que ya pegaste correctamente
        loadComponent: () => import('./features/pest-control/pest-control').then(m => m.PestControl)   
      }
    ]
  }
];