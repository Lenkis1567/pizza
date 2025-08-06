import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { from, map, Observable, Subject, Subscription } from 'rxjs';
import { PopupComponent } from 'src/app/shared/components/popup/popup.component';
import { CartService } from 'src/app/shared/services/cart.service';
import { environment } from 'src/environments/environment';

// import * as bootstrap from "bootstrap"

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss']
})

export class MainComponent implements OnInit, OnDestroy, AfterViewInit {

    private subject: Subject<number>

    constructor(public cartService: CartService, private modalService: NgbModal) {
      this.subject = new Subject<number>();
              let count = 0;
      const interval = setInterval(()=> {
        this.subject.next(count++); 
        }, 1000);

      const timeout1 = setTimeout(()=> {
        this. subject.complete();
      }, 4000);

}
   private subscription: Subscription | null = null;
  //  @ViewChild('popup')//for popup without click  -- removed afte component popup crfeated
  //  popup!: TemplateRef<ElementRef>
  
    ngOnInit(): void {
      console.log(environment.production, "envirn")
      // const myModalAlternative = new bootstrap.Modal('#myModal', {})
      // myModalAlternative.show(); подлючение через нг или копирование файлов
//this.popup we can use only 
//one more way - to put popup in a separate component: ng g c shared/components/popup

    this.subscription = this.subject
     .subscribe(
      {
        next: (param: number)=> {
        console.log('subs1', param);
      },

        error: (error:string) => {
        console.log(error+ 'ERROR!')
        }
      } 
    );
  }
  
// ngAfterViewInit(): void {
//   // this.modalService.open(this.popup, {}) without template
// ----
//   const modalRef = this.modalService.open(PopupComponent);
//   modalRef.componentInstance.data = 'Main component'//sent to input ----- for reduced modal
// }

@ViewChild(PopupComponent)
private popupComponent! : PopupComponent

ngAfterViewInit(): void {
 this.popupComponent.open()
}

  ngOnDestroy() {
    this.subscription?.unsubscribe(); //useful, cause some observable will still generate events
  }



    test() {
    //  this.modalService.open(popup, {}) //in case of by click
     this.subject
     .pipe(
      map(number=> {
        return "Number: "+ number
      })
     )
     .subscribe((param: string)=> {
      console.log('subs2', param)
     });
  }

}




export class StopWatchConponent {
  stopwatchValue=0;
  stopwatchValue$!: Observable<number>
}


