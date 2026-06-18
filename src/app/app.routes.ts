import { Routes } from '@angular/router';
import { Login } from './components/auth/login/login';
import { Registro } from './components/auth/registro/registro';
import { Forgot } from './components/auth/forgot/forgot';
import { Notfound } from './components/pages/notfound/notfound';
import { Layout } from './components/layout/layout';
import { Dash } from './components/pages/dash/dash';
import { Kardex } from './components/pages/kardex/kardex';
import { Materias } from './components/pages/materias/materias';
import { Profesores } from './components/pages/profesores/profesores';
import { AuthGuard } from './guards/auth-guard-guard';

export const routes: Routes = [ 
    {
        path: 'layout',
        component: Layout,
        canActivate:[AuthGuard],
        children: [
            {
                path:'',
                redirectTo:'/layout/dash',
                pathMatch:'full'
            },
            //http:localhost:4200/layout/dash
            {
                path:'dash',
                component:Dash
            },
            //http:localhost:4200/layout/kardex
            {
                path:'kardex',
                component:Kardex
            },
            //http:localhost:4200/layout/materias
            {
                path:'materias',
                component:Materias
            },
            //http:localhost:4200/layout/profesores
            {
                path:'profesores',
                component:Profesores
            }
        ]
    },
    {
        path: 'login',
        component: Login
    },
    {
         path: 'registro',
         component: Registro
    },
    {
        path:'recuperar',
        component: Forgot
    },
    {
        path:'**',
        component: Notfound
    }
];
