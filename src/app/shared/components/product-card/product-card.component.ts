import {  Component,  ElementRef, EventEmitter, Input, Output, ViewChild, ViewEncapsulation } from '@angular/core';
import { ProductType } from 'src/app/types/product.type';
import { TitleComponent } from '../title/title.component';
import { CartProductService } from '../../services/cart-product.service';

@Component({
  selector: 'product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss'],
  providers: [CartProductService], //for every product a new instance will be created
  encapsulation: ViewEncapsulation.None  //makes the style global or move to titlecomponen scss or global
})

export class ProductCardComponent {

  @Input() product: ProductType;

  @Output() addToCartEvent: EventEmitter<string> = new EventEmitter<string>();

  @ViewChild(TitleComponent) 
  private titleComponent!:TitleComponent;   // оператор ненулевого утверждения

  constructor() {
    this.product = {
      id: 0,
      image: '',
      title: '',
      description:'',
      datetime: ''
    }

  }


  
  // constructor(public cartProductService: CartProductService) {
  //   this.product = {
  //     image: '',
  //     title: '',
  //     description:'',
  //     datetime: ''
  //   }

  // }
  // @ViewChild('elem')   
  //  private elem!: ElementRef;

    
  // addProductToCart() {
  //   // this.addToCartEvent.emit(this.titleComponent.toUpper()); //in case of viewchild
  // //  this.addToCartEvent.emit(this.titleComponent.toUpper()); //in case of viewchild
  //     this.addToCartEvent.emit(this.titleComponent.title); //in case of viewchild

  // }
}
