import {Pipe, PipeTransform} from '@angular/core';
import Utils from '../utils/utils'
@Pipe({
  name: 'filterTransition',
  pure: false
})

export class FilterTransitionPipe implements PipeTransform {

    utils=new Utils();
    transform(items: Array<any>, text: any): any {
        if (!items || !text) {
          return items;
    }
    return items.filter(item =>{
        if (item.consecutive.toLocaleLowerCase().indexOf(text.toLocaleLowerCase()) !== -1)
            return true
        })
    }
}

