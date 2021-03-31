import { Injectable } from '@angular/core';
import { Http} from '@angular/http';
import { TypicalFlowsModel } from 'src/app/model/TypicalFlows.model';
import { ConsignacionesModel } from 'src/app/model/consignaciones.model';
import { elementsTypicalFlowMock } from '@mocks/elementsTypicalFlowMock';
import { BehaviorSubject } from 'rxjs';

@Injectable()

export class TypicalFlowServiceMock {

  flowSubject = new  BehaviorSubject<TypicalFlowsModel>(null);
  flowObservable = this.flowSubject.asObservable();

  constructor(private http: Http) { }



  getTypicalFlowByElementId(idElement: string): Promise<any> {
    return Promise.resolve("ok");
  }

  saveTypicalFlow(typicalflow: TypicalFlowsModel): Promise<any> {
    return Promise.resolve("ok");
  }

  updateTypical(typicalflow: TypicalFlowsModel): Promise<any> {
    return Promise.resolve("ok");
  }

  getTypicalFlowById(id: string): Promise<any> {
    return Promise.resolve("ok");
  }

  getElementsTypicalFlow(): Promise<any> {
    let mock = elementsTypicalFlowMock;
    return Promise.resolve(mock);
    //return Promise.resolve("ok");
  }

  deleteAllTypicalsFlowByElementId(elementId): Promise<any> {
    return Promise.resolve("ok");
  }

}