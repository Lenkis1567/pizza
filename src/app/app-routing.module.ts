import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './views/layout.component';

const routes: Routes = [
  //     {
  //   path: 'pizzas', redirectTo: 'products'
  // },
  // {
  //   path:'**', redirectTo: ''
  // }
  {
    path: '', // way for lazy modules upload
    component: LayoutComponent,
    children: [
      {
        path: '', loadChildren: ()=> import('./views/home/home.module').then(m=>m.HomeModule)
      },
      {
        path: 'order', loadChildren: ()=> import('./views/order/order.module').then(m=>m.OrderModule)
      },
            {
        path: 'products', loadChildren: ()=> import('./views/products/products.module').then(m=>m.ProductsModule)
      }
    ]
  },
        {
    path: 'pizzas', redirectTo: 'products'
  },
  {
    path:'**', redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {  anchorScrolling: 'enabled', useHash: true,
  scrollPositionRestoration: 'enabled'})],
  exports: [RouterModule]
})

export class AppRoutingModule { }
