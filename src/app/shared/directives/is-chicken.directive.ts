import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[isChicken]'
})
export class IsChickenDirective {

  constructor(private templateRef: TemplateRef<any>, //contence of ngtemplate
    private viewContainer: ViewContainerRef //all ngtemplateelement
    ) { }

  @Input()
  set isChicken(description:string) {
    if (description.toLowerCase().includes('кур')) {
      this.viewContainer.createEmbeddedView(this.templateRef)
    } else {
      this.viewContainer.clear();
    }
  }
}
