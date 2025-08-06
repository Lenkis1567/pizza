import { Directive, ElementRef, HostBinding, HostListener, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[coolInput]'
})
export class CoolInputDirective implements OnInit {

  @Input() coolInputDefaultBgColor: string='white';
  @Input() coolInputFocusBgColor: string='orange';

  constructor(private el: ElementRef,
    private rend: Renderer2
  ) {  //private дает возможность обращаться к этой переменной в других функциях

  }

  private _backgroundColor: string = '';
  @HostBinding ('style.backgroundColor')
  get getBgColor() {
    return this._backgroundColor //синхронизация между переменной и свойством
  }

  private _isOnFocus: boolean = false;
  @HostBinding ('class.isOnFocus')
  get getIsOnFocus() {
    return this._isOnFocus //синхронизация между переменной и свойством
  }

  @HostListener('focus') 
  onFocus() {
      this.rend.setStyle(this.el.nativeElement, 'border-color', 'white');
      this._isOnFocus=true
    }

  @HostListener('blur') 
  onBlur() {
    this.changeElementBorderColor('orange') // variant with function
        this._isOnFocus=false
  }

  @HostListener('click', ['$event.target', '$event']) 
  onClick(target:HTMLElement) {
    console.log(target);
    console.log(event);
  }

  ngOnInit(): void {
    console.log(this.el.nativeElement);
    this.el.nativeElement.style.backgroundColor=this.coolInputDefaultBgColor;
    this.rend.setStyle(this.el.nativeElement, 'color', 'blue' );

    this.rend.setAttribute(this.el.nativeElement, 'placeholder', 
        this.el.nativeElement.getAttribute('placeholder')+'*');

    // const text=this.rend.createElement('span');
    // this.rend.setProperty(text, 'innerText', '*Obligatory');
    // this.rend.setStyle(text, 'color', 'red');
    // this.rend.insertBefore(this.el.nativeElement.parentElement, text, this.rend.nextSibling(this.el.nativeElement))
  }

  changeElementBorderColor(color:string) {
    this.rend.setStyle(this.el.nativeElement, 'border-color', color)
    this._backgroundColor=color;
  }
}
