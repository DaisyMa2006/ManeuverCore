import {Pipe, PipeTransform} from '@angular/core';
import * as moment from 'moment';
import Utils from '../utils/utils'

@Pipe({
  name: 'flagStartColor',
  pure: false
})
export class FilterConsignmentsFlagsPipe implements PipeTransform {

  utils=new Utils();
  transform(items: Array<any>, backwardStartRed: any): any {
      if (!items || !backwardStartRed) {
        return items;
  }
    
  return items.filter(item =>{
      if (item.flagStartColor.toLocaleLowerCase().indexOf(backwardStartRed.toLocaleLowerCase()) !== -1)
          return true;
      })
  }
}

@Pipe({
  name: 'replace'
})
export class ReplacePipe implements PipeTransform {

  transform(value: string, regexValue: string, replaceValue: string): any {
    let regex = new RegExp(regexValue, 'g');
    if(value != null)
    {
      return value.replace(regex, replaceValue);
    }
  }
}

@Pipe({
  name: 'ReplaceCharacteres'
})
export class ReplaceCharacteresPipe implements PipeTransform {

  transform(value: string, expression: string, replaceValue: string): any {
   // let regex = new RegExp(regexValue, 'g');
    if(value != null)
    {
      return value.replace(expression, replaceValue);
    }
  }
}

@Pipe({
  name: 'removeAccent'
})
export class removeAccentPipe implements PipeTransform {

  transform(value: string): any {
    if(value != null)
    {
      return value.normalize('NFD').replace(/[\u0300-\u036f]/g,"");
    }
  }
}

@Pipe({
    name: 'convertDate',
    pure: false
  })
  
  export class ConvertDatePipe implements PipeTransform {
    utils=new Utils();
    transform(item: any): any {
      if (!item) {return item;}
      return this.utils.convertDate(item)
    }
  }
  

  @Pipe({
    name: 'DDMMYYYY',
    pure: false
  })
  export class ConvertDateDDMMYYYY implements PipeTransform {
    transform(item: any): any {
      if (!item) {return item;}
      return moment(item).format("DD/MM/YYYY")
    }
  }

  @Pipe({
    name: 'ddMMyyyy',
    pure: false
  })
  export class ConvertDateFormatPipe implements PipeTransform {
    utils=new Utils();
    transform(item: any): any {
      if (!item) {return item;}
      return this.utils.convertDateddMMyyyy(item)
    }
  }

  @Pipe({
    name: 'HHmmssAMPMDmaDme',
    pure: false
  })
  export class ConvertDateToHoursPipe implements PipeTransform {
    utils=new Utils();
    transform(item: any): any {
      let systemDate = this.utils.convertDateToAAAAMMDDHHmm();
      let dateAction = this.utils.convertDateToAAAAMMDDHHmm(item);
      if (!item) {return item;}
      let time = item.slice(11,);
      // time = time >= '00:00:00' && time < '10:00:00' ? time.slice(1,) : time;
      time = time >= '00:00:00' && time < '10:00:00' ? time.slice(1,) + ' AM' : time >= '10:00:00' && time < '12:00:00' ? time + ' AM' : time >= '12:00:00' && time < '13:00:00' ? time + ' M' : time + ' PM';
      time = systemDate.slice(0,10) > dateAction.slice(0,10) ? time + ' D-' : systemDate.slice(0,10) < dateAction.slice(0,10) ? time + ' D+' : time;
      return time
      // return this.utils.convertDateddMMyyyy(item)
    }
  }
  
  

  @Pipe({
    name: 'filterText',
    pure: false
  })
  
  export class ArrayFlowsPipe implements PipeTransform {
  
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
  