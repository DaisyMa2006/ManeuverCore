import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'reverse' })

export class ReversePipe implements PipeTransform {
  transform(value) {
    return value.slice().reverse();
  }
}


@Pipe({
  name: 'filterVoltageText',
  pure: false
})
export class FilterVoltageElementPipe implements PipeTransform {

    transform(items: Array<any>, filter:any): any {
        if (!items || !filter.text) {
          return items;
    }
      
    return items.filter(item =>{
        if (item.elementName.toLocaleLowerCase().indexOf(filter.text.toLocaleLowerCase()) !== -1)
            return true
        })
    }
}


@Pipe({
  name: 'orderByDate',
})
export class OrderByVoltageDatePipe implements PipeTransform {

  transform(array: Array<any>, args: string): Array<any> {
    if (typeof args[0] === "undefined") {
      return array;
    }
    let direction = args[0][0];
    let column = args.replace('-', '');
    array.sort((a: any, b: any) => {
      let left = Number(new Date(a[column]));
      let right = Number(new Date(b[column]));
      return (direction === "-") ? right - left : left - right;
    });
    return array;
  }

}