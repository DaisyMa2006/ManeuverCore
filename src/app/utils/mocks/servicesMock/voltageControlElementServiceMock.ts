import { Injectable } from '@angular/core';
import { Http, Response} from '@angular/http';
import { VoltageControlElementModel } from 'src/app/model/voltage-control-element.model';


@Injectable()
export class VoltageControlElementServiceMock {

  constructor(private http: Http) {  }

  getAllVoltageControlElements(): Promise<any> {
    return Promise.resolve("ok");
  }

  deleteVoltageControlElement(id): Promise<any> {
    return Promise.resolve("ok");
  }

  async createVoltageControlElement(voltageControl: VoltageControlElementModel) {
    return Promise.resolve("ok");
 }
}
