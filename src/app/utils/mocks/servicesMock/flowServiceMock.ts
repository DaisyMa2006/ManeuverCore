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

  getAllFlows(): Promise<any> {
    return Promise.resolve("ok");
  }

  update(flow: FlowModel): Promise<any> {    
    return Promise.resolve("ok");
  }

  updateFlow(flow, idFlow: string): Promise<any> {
    return Promise.resolve("ok");
  }

  getConsignment(Consignment: ConsignacionesModel) {
    return Promise.resolve("ok");
  }

  getTemplateStatus(statusId: string): Promise<any> {
    const dataStatus = [
      {
        "id": "82dd8017-f5cf-44da-af5a-bf5ea3a1decf",
        "type": null,
        "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
        "value": "En Ejecución",
        "description": "En Ejecución",
        "order": 3,
        "disabled": false
      },
      {
        "id": "a7a2b3ab-4921-47c2-8b31-2adab78d960e",
        "type": null,
        "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
        "value": "Cancelada",
        "description": "Cancelada",
        "order": 5,
        "disabled": false
      },
      {
        "id": "224b989e-3eec-4c2b-9178-548ec15b60dd",
        "type": null,
        "typeId": "b012c9bc-7953-4115-b1a9-d4840e751c10",
        "value": "Finalizada",
        "description": "Finalizada",
        "order": 6,
        "disabled": false
      }
    ]
    return Promise.resolve(dataStatus);
  }

  getMatrixById(id): Promise<any> {
    return Promise.resolve("ok");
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
}