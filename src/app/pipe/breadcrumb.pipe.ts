import {Pipe, PipeTransform, Injectable } from '@angular/core';

@Pipe({
  name: 'uppercase',
  pure: false
})

export class BreadCrumbPipe implements PipeTransform {
  transform(item: any): any {
    if (!item) {return item;}
    return item.charAt(0).toUpperCase() + item.slice(1)
  }
}
 


