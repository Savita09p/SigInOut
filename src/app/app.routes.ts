import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './common/about/about.component';
import { ContactComponent } from './common/contact/contact.component';
import { CustomerComponent } from './common/customer/customer.component';
import { AddComponent } from './common/add/add.component';
import { StatusComponent } from './common/status/status.component';
import { authGuard } from './Guard/auth.guard';
import { childauthGuard } from './Guard/childauth.guard';
import { authDGuard } from './Guard/auth-d.guard';
import { LogInComponent } from './common/log-in/log-in.component';
import { RegisterComponent } from './common/register/register.component';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent,
        // canActivate:[authGuard],
    },
    {
        path : 'about',
        component: AboutComponent,
        canActivate:[authGuard],
    },
    {
        path : 'about/:submenu/:id',
        component: AboutComponent,
        // canActivate:[authGuard],
    },
    {
        path:'logIn',
        component: LogInComponent
    },
    {
       path : 'register',
       component: RegisterComponent
    },
    {
        path: 'contact',
        // component: ContactComponent,
        loadComponent : () => import('./common/contact/contact.component').then(m => m.ContactComponent),
        // canActivate:[authGuard],
    },
    {
        path:'customer',
        component: CustomerComponent,
        // canActivate:[authGuard],
        canActivateChild:[childauthGuard],
        canDeactivate : [authDGuard],
        children:[
            {
                path : 'add',
                component:AddComponent
            },
            {
                path :'edit/:id',
                component: AddComponent
            }
        ]
    },
    {
        path: '**',
        component: StatusComponent
    }
   
];
