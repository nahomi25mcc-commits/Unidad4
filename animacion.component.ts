import {
 trigger,
 state,
 style,
 animate,
 transition
} from '@angular/animations';

@Component({
 animations:[
  trigger('caja',[
   state('normal',
    style({transform:'scale(1)'})
   ),
   state('grande',
    style({transform:'scale(1.3)'})
   ),
   transition('* <=> *',[
    animate('500ms')
   ])
  ])
 ]
})
export class AnimacionComponent {

 estado='normal';

 cambiar(){
   this.estado =
    this.estado === 'normal'
    ? 'grande'
    : 'normal';
 }

}