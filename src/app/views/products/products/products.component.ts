import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, map, of, retry, tap } from 'rxjs';
import { ProductService } from 'src/app/shared/services/product.service';

import { ProductType } from 'src/app/types/product.type';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {

  products: ProductType[] = [];
  loading: boolean = false;
  
  constructor(private productService: ProductService, private http: HttpClient, private router: Router) {

  };

  ngOnInit() {
    // this.http.get<ProductType[]>('http://testologia.ru/pizzas') //утверждение типа
    //   .subscribe(data => {
    //     this.products = data// если сделать несколько подписок, то зарос продублируется
    //   })

  // this.http.get<{ data: ProductType[] }>('http://testologia.ru/pizzas?extraField=1')
  //   .pipe(
  //     tap (result => {
  //       console.log(result)
  //     }), //any action not changing result but others-possible
  //     map(result => result.data)
  //   )
  //   .subscribe(
  //               {
  //       next: (data) => {
  //         this.products = data
  //       },
  //       error: (error) => {
  //         console.log(error);
  //         this.router.navigate(['/'])
  //       }
  //     }
  //   )
      
  // }

// this.http.get<{ data: ProductType[] }>('http://testologia.ru/pizzas?extraField=1')
//     .pipe(
//       tap (result => {
//         console.log(result)
//       }), //any action not changing result but others-possible
//       map(result => result.data),
//       catchError(error => {
//         // throw new Error('OMG')
//         return of([]); //created new observable
//       }),
//       retry(3)//if we don't return []
//     )
//     .subscribe(
//                 {
//         next: (data) => {
//           this.products = data
//         },
//         error: (error) => {
//           console.log(error);
//           this.router.navigate(['/'])
//         }
//       }
//     )
      
//   } //with error catch
// }
//обычно все это делают в сервисе
this.loading = true;
this.productService.getProducts()
  .pipe(
    tap(()=> {
      this.loading = false
    })
  )
  .subscribe({
          next: (data) => {
            // this.loading = false; or before both responses in tap
            this.products = data
          },
          error: (error) => {
            console.log(error);
            this.router.navigate(['/'])
          }
        }
      )
  }
}

