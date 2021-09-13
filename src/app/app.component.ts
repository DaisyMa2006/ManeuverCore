import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Router} from '@angular/router';
import { MatrixControllerService } from './db/controller/matrix.controller.service'
import { AditionalFieldControllerService } from './db/controller/aditionalfield.controller.service'
import { ElementActionTypeControllerService } from './db/controller/elementactiontype.controller.service'
import { ElementControllerService } from './db/controller/element.controller.service'
import { TypeValuesService } from './api/services/sio/type-values.service'
import { ElementActionTypeService } from './api/services/sio/element-action-type'
import { ElementsService } from './api/services/sio/elements.service'
import { LocalStorageService } from './api/services/local-storage.service'
import { ActionFieldService } from './api/services/sio/action-filed.service'
import { FlowService } from './api/services/sio/flow.service'
import matrixUtils from './utils/template/matrix'
import { environment } from '../environments/environment'
import { SignalRService } from './events/signalr.service'
import { SignalrRecelePI } from './events/signalrRecelePI.service';
import { L10n, setCulture } from '@syncfusion/ej2-base';
import { map } from 'lodash'

// Translator Syncfusion
import locale_ES from '../assets/l10n/es'
import { IndexedDbServiceEvent } from './events/indexedDb.service.Event';
import { JwtServices } from './services/jwt.service';
setCulture('es');
L10n.load(locale_ES);

declare var $: any;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  private permission: Array<string> = [
    "/login",
    "/maneuvers",
    "/create-templates",
    "/edit",
    "/events-panel",
    "voltage"
  ]

  private matrixUtil

  constructor(private translate: TranslateService,
    private router: Router,
    private matrixControllerService: MatrixControllerService,
    private typeValuesService: TypeValuesService,
    private localStorageService: LocalStorageService,
    private flowService: FlowService,
    private elementsService: ElementsService,
    private aditionalFieldControllerService: AditionalFieldControllerService,
    private actionFieldService: ActionFieldService,
    private elementActionTypeService: ElementActionTypeService,
    private elementActionTypeControllerService: ElementActionTypeControllerService,
    private elementControllerService: ElementControllerService,
    private signalRService: SignalRService,
    private signalrRecelePIService: SignalrRecelePI,
    private indexedDbServiceEvent: IndexedDbServiceEvent,
    private jwtService: JwtServices
  ) {

    this.translate.setDefaultLang('es');

    this.matrixUtil = new matrixUtils();
    this.jwtService.startRefreshTokenTimer();
  }

  ngOnInit() {
    this.setAllMatrix();
    this.setAditionalFields();
    this.setElementsActionType();
    this.setElements();
    this.startSignalR();
  }

  setAllMatrix() {
    this.typeValuesService.getbytype(environment.collections_maneuvers)
      .then((data) => {
        this.localStorageService.setMatrixIds(map(data, "id"))
        this.flowService.getMatrixById(data[0].typeId)
          .then((dataMatrix) => {
            let ids: Array<any> = this.localStorageService.getMatrixIds();      
            this.matrixUtil.separateMatricesinArray(dataMatrix, ids)
              .then((matrices) => {
                this.matrixControllerService.clean();
                this.matrixControllerService.add(matrices)
                  .then(() => {
                    this.indexedDbServiceEvent.loadMatrix(true);
                  });
              });
          });
      });
  }

  setAditionalFields() {
    this.actionFieldService.getActionFields()
      .then((data) => {
        this.aditionalFieldControllerService.clean();
        this.aditionalFieldControllerService.add(data)
      });
  }
  
  setElementsActionType() {
    this.elementActionTypeService.getElementActionType()
      .then((data) => {
        this.elementActionTypeControllerService.clean();
        this.elementActionTypeControllerService.add(data);
      });
  }

  setElements() {
    this.elementsService.getAllElements()
      .then((data) => {
        this.elementControllerService.clean();
        this.elementControllerService.add(data);
      });
  }

  startSignalR() {
    this.signalRService.startConnection()
      .then((data) => {

      });
    this.signalrRecelePIService.startConnection()
      .then((data) => {

      });
  }
}