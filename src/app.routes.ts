import { Routes } from '@angular/router';

export const appRoutes: Routes = [
    {
        path: '',
        redirectTo: '/home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        loadComponent: () => import('src/app/features/historias/pages/home/home.component').then(m => m.HomeComponent)
    },     
    {
        path: 'historias',
        loadComponent: () => import('src/app/features/historias/pages/historias/historias.component').then(m => m.HistoriasComponent)
    },
    {
        path: 'historias/criar',
        loadComponent: () => import('src/app/features/historias/components/historia-criar/historia-criar.component').then(m => m.HistoriaCriarComponent)
    },
    {
        path: 'historias/:slug',
        loadComponent: () => import('src/app/features/historias/components/historia-detalhes/historia-detalhes.component').then(m => m.HistoriaDetalhesComponent)
    },
    {
        path: '**',
        redirectTo: '/home'
    }
];
