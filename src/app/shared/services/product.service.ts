import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, tap } from 'rxjs';
import { ProductType } from 'src/app/types/product.type';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})

@Injectable()
export class ProductService {
 private products: ProductType[] = [];

  constructor(private http: HttpClient) { }


 getProduct(id:number):Observable<ProductType>|undefined {
    return this.http.get<ProductType>(environment.apiURL+`/pizzas?id=${id}`)

  } // from http


  getProducts():Observable<ProductType[]>  { 
    return this.http.get<ProductType[]>(environment.apiURL+`/pizzas`
    )
  }

  createOrder(data: {product: string, address: string, phone: string}) {
     return this.http.post<{success: boolean, message?: string}>(environment.apiURL+'/order-pizza', data)
  }
}
