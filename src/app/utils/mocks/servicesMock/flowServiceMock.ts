import { Injectable } from '@angular/core';
import { Http} from '@angular/http';
import { FlowModel } from '../../../model/Flow.model';
import { ConsignacionesModel } from 'src/app/model/consignaciones.model';
import { FlowsMocks } from '@mocks/flowMock';
import { DashboardMocks } from '@mocks/dashboardMock';
import { Observable, BehaviorSubject } from 'rxjs';

@Injectable()

export class FlowServiceMock {

  flowSubject = new  BehaviorSubject<FlowModel>(null);
  flowObservable = this.flowSubject.asObservable();

  constructor(private http: Http) { }

  saveFlow(flow: FlowModel): Promise<any> {
    return Promise.resolve("ok");
  }

  getFlowById(id: string): Promise<any> {
    let flows = new FlowsMocks();
    return Promise.resolve(flows.loadFlowMock());
  }

  getFlowsReceleDashboard(): Promise<any> {
    return Promise.resolve('ok')
  }

  getFlowByIdConsignment(id: string): Promise<any> {
    return Promise.resolve("ok");
  }

  update(flow: FlowModel): Promise<any> {    
    return Promise.resolve("ok");
  }

  getMatrixById(id): Promise<any> {
    return Promise.resolve([{ dependencyGroup: { id: '1' } }]);
  }

  deleteFlow(flow): Promise<any> {
    return Promise.resolve("ok");
  }

  typicalFlowGetByElementId(idElement: string): Promise<any> {
    return Promise.resolve("ok");
  }

  historicalFlowGetByElementId(idElement: string): Promise<any> {
    return Promise.resolve("ok");
  }

  getFlowsForDashboard(): Promise<any> {
    let flowDashboardMock = new DashboardMocks();
    return Promise.resolve(flowDashboardMock.loadFlowMock());
  }

  setUserEditing(userEditing: any): Promise<any> {
    return Promise.resolve("ok");
  }
}