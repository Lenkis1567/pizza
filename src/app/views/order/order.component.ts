import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { CartService } from 'src/app/shared/services/cart.service';
import { ProductService } from 'src/app/shared/services/product.service';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.scss']
})

export class OrderComponent implements OnInit, OnDestroy {
private subscription:Subscription | null = null;
private subscriptionOrder:Subscription | null = null;

  constructor(private cartService: CartService, private activatedRoute: ActivatedRoute, private productService: ProductService) { }

  ngOnInit(): void {

  //   this.activatedRoute.queryParams.subscribe((params)=> { //this.activatedRoute.queryParams - observable объект
  //     if(params['product']) {
  //       this.formValues.productTitle = params['product']
  //     }
  //   }  
  //  )//simple

      this.subscription = this.activatedRoute.queryParams.subscribe((params)=> { //this.activatedRoute.queryParams - observable объект
      if(params['product']) {
        this.formValues.productTitle = params['product']
      }
    }  
   )//in case of unsubscribe
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe(); //useful, cause some observable will still generate events
    this.subscriptionOrder?.unsubscribe()
  }

  unsubs() {
    this.subscription?.unsubscribe()
  }

  public formValues = {
    productTitle: '',
    address: '',
    phone: ''
  }

  // public createOrder() {
  //     if (!this.formValues.productTitle) {
  //     alert('Заполните пиццу');
  //     return;
  //   }

  //     if (!this.formValues.address) {
  //         alert('Заполните адрес');
  //         return;
  //   }

  //     if (!this.formValues.phone) {
  //         alert('Заполните телефон');
  //         return;
  //     };

  //     alert('thanks for order');
      
  //     this.formValues = {
  //       productTitle: '',
  //       address: '',
  //       phone: ''
  //     }
  // }

    public createOrder() {
      if (!this.formValues.productTitle) {
      alert('Заполните пиццу');
      return;
    }

      if (!this.formValues.address) {
          alert('Заполните адрес');
          return;
    }

      if (!this.formValues.phone) {
          alert('Заполните телефон');
          return;
      };

      this.subscriptionOrder = this.productService.createOrder({
        product: this.formValues.productTitle,
        address: this.formValues.address,
        phone: this.formValues.phone,
      })
      .subscribe(response => {
        if (response.success && !response.message) {
          alert('thanks for order');
          
          this.formValues = {
            productTitle: '',
            address: '',
            phone: ''
          }
        } else {
          alert ('error')
        }
      }) // в идеале обработать ошибку с пом эррор



  }

}
