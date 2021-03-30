import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { ManiobrasModel } from '../../../model/maniobras.model';
import { ConsignamentsMocks } from '@mocks/consignmentsMocks';
import { AdditionalFieldsModalsMocks } from '@mocks/additionalFieldsModalsMock';

@Injectable()
export class ManeuversServiceMock {

  constructor(private http: Http) { }

  getManeuver(): Promise<any> {
    return Promise.resolve("ok");
  }

  get(data: any): Promise<any> {
    return Promise.resolve("ok");
  }
  
  uploadRecele(file: any, date): Promise<any> {
    return Promise.resolve("ok");
  }

  consignmentFilters(filter): Promise<any> {
    return Promise.resolve("ok");
  }

  getConsigmentsGroup(data): Promise<any> {
    let consignmentMock = new ConsignamentsMocks();
    return Promise.resolve(consignmentMock.loadConsignamentMock());
  }

  updateFields(data: any, date: any): Promise<any> {
    return Promise.resolve("ok");
  }

  updateAffectation(data): Promise<any> {
    return Promise.resolve("ok");
  }

  updateConsignmentImpact(data: any): Promise<any> {
    return Promise.resolve("ok");
  }

  updateGroupConsignment(data: any): Promise<any> {
    return Promise.resolve("ok");
  }

  getGroupsConsigment(date: any): Promise<any> {
    return Promise.resolve("ok");
  }

  getByGroup(id: any): Promise<any> {
    return Promise.resolve("ok");
  }

  setGroups(date: any): Promise<any> {
    return Promise.resolve("ok");
  }

  getConsignmentsByDate(data: any): Promise<any> {
    let additionalFieldsMock = new AdditionalFieldsModalsMocks(); 
    return Promise.resolve(additionalFieldsMock.loadConsignmentsMock());
  }

  getRadicadosByDate(data: any): Promise<any> {
    let additionalFieldsMock = new AdditionalFieldsModalsMocks();
    return Promise.resolve(additionalFieldsMock.loadSettledMock());
  }

}