import { Pipe, PipeTransform } from '@angular/core';
import Utils from '../utils/utils'

@Pipe({
  name: 'timeActions'
})
export class TimesPipe implements PipeTransform {
  transform(value: string): any {
    return value;
  }
}

@Pipe({
  name: 'getHour'
})
export class getHourPipe implements PipeTransform {
  transform(value: string): any {
    // if (value == null) { return ''; }
    return 'xxx';
  }
}

@Pipe({
  name: 'clearTime',
  pure: false
})
export class ClearTimePipe implements PipeTransform {
  utils = new Utils();
  transform(item: any): any {
    if (item == null) { return ''; }
    return item != '31/12/1969' ? item : '';
  }
}

