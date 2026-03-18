import { Routes } from '@angular/router';

//components
import { HomeComponent } from './compoents/pages/home/home.component';
import { LoginComponent } from './compoents/pages/login/login.component';
import { SectionComponent } from './compoents/main/section/section.component';
import { ShopcarComponent } from './compoents/pages/shopcar/shopcar.component';
import { ItemComponent } from './compoents/pages/home/item/item.component';

//guards
import { AuthGuard } from './@guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: SectionComponent,
    children:[
      { path: ':category', component: HomeComponent },
      { path: ':category/:shopId', component: ItemComponent },
    ]
  },
  { path: 'login', component: LoginComponent },
  { path: 'shopcar', component: ShopcarComponent,canActivate: [AuthGuard] }

  // { path: 'login', component: LoginComponent },
  // { path: 'home', component: HomeComponent },
  // { path: 'home/:category', component: HomeComponent },
];
