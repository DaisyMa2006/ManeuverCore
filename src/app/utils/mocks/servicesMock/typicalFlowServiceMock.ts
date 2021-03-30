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

  getAllTypicalFlows(): Promise<any> {
    return Promise.resolve("ok");
  }

  getTypicalTypesFlowByElementId(idElement: string): Promise<any> {
    return Promise.resolve("ok");
  }

  getTypicalFlowByElementId(idElement: string): Promise<any> {
    return Promise.resolve("ok");
  }

  saveTypicalFlow(typicalflow: TypicalFlowsModel): Promise<any> {
    return Promise.resolve("ok");
  }

  updateTypical(typicalflow: TypicalFlowsModel): Promise<any> {
    return Promise.resolve("ok");
  }

  updateTypicalFlow(typicalflow, idTypicalflow: string): Promise<any> {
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

  getFlowByIdConsignment(id: string): Promise<any> {
    return Promise.resolve("ok");
  }

  getAllTypicalFlow(): Promise<any> {
    return Promise.resolve("ok");
  }

  getConsignment(Consignment: ConsignacionesModel) {
    return Promise.resolve("ok");
  }

  getTemplateStatus(statusId: string): Promise<any> {
    return Promise.resolve("ok");
  }

  getMatrixById(id): Promise<any> {
    return Promise.resolve("ok");
  }

  deleteTypicalFlow(typicalflow): Promise<any> {
    return Promise.resolve("ok");
  }

  deleteAllTypicalsFlowByElementId(elementId): Promise<any> {
    return Promise.resolve("ok");
  }

  typicalFlowGetByElementId(idElement: string): Promise<any> {
    return Promise.resolve("ok");
  }

  historicalFlowGetByElementId(idElement: string): Promise<any> {
    return Promise.resolve("ok");
  }

}