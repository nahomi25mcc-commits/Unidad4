import {
 Directive,
 ElementRef,
 Input,
 OnInit
} from '@angular/core';

@Directive({
 selector:'[appTracking]'
})
export class TrackingDirective
implements OnInit {

 @Input()
 trackingTag='';

 constructor(
  private elemento:ElementRef
 ){}

 ngOnInit(){

  this.elemento
      .nativeElement
      .addEventListener(
        'click',
        ()=>{

          console.log(
            this.trackingTag
          );

        }
      );

 }

}