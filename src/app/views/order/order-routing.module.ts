import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OrderComponent } from './order.component';
import { AuthGuard } from 'src/app/core/auth/auth.guard';

const routes: Routes = [
//  {
//     path: 'order', component: OrderComponent, canActivate: [AuthGuard]
//   },
 {
    path: '', component: OrderComponent, canActivate: [AuthGuard] //for lazy
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrderRoutingModule { }
