import { Component, OnInit, AfterViewInit, Output } from '@angular/core';
import { VoltageService } from '../../api/services/sio/voltage.service';
import { VoltageModel } from '../../model/voltage.model';
import { ActionsModel } from '../../model/Actions.model';
import { MatrixControllerService } from '../../db/controller/matrix.controller.service';
import {environment} from '../../../environments/environment'
import { ActivatedRoute } from '@angular/router';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { TypeValuesService } from 'src/app/api/services/sio/type-values.service';
import { TypeDependency } from 'src/app/model/typeDependency.model';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
@Component({
  // tslint:disable-next-line:component-selector
  selector: 'voltage',
  templateUrl: './voltage.component.html',
  styleUrls: ['./voltage.component.css']
})
export class VoltageComponent implements OnInit, AfterViewInit {
  utilities = new Utilities();
  elements:Array<VoltageModel>
  actions:Array<ActionsModel>
  panel: string;
  matrixCausePanel: Array<TypeDependency> = [];
  matrixActionCause: Array<TypeDependency> = [];

  @Output() validated: any[];

  constructor(private voltageService:VoltageService,
              private route: ActivatedRoute,
              private auth: AuthenticationService,
              private typeValuesService: TypeValuesService,
              private sioAlertService: SioAlertService,
              private matrixControllerService:MatrixControllerService) { }

  ngOnInit() {
    this.panel = this.route.snapshot.paramMap.get('panel');
    this.validated = this.auth.objectPermissions();
    this.getMatrixCausePanel();
    this.getMatrixActionCause();

  }
  ngAfterViewInit(){
    this.getActions();
    // this.getElements();
  }

  getElements(){
    this.voltageService.elements().then((data)=>{this.elements=data;})
    .catch((error) =>{
      this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    });
  }

  getMatrixCausePanel(){
    let idPanel = environment.actionOriginPanelIdVoltageControl;
    this.typeValuesService.getDependenciesMatrix(environment.type_values.causePanel)
      .then(data => {
        this.matrixCausePanel = data.filter(item => item.typeTargetId == idPanel);
      })
      .catch((error) =>{
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  getMatrixActionCause(){
    this.typeValuesService.getDependenciesMatrix(environment.type_values.actionCause)
      .then(data => {
        this.matrixActionCause = data
      })
      .catch((error) =>{
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  getActions(){
    this.voltageService.actions()
    .then((actions)=>{
      actions.forEach((action:ActionsModel,index) => {
        action.error=false;
        action.index=index;
        this.getTransitionsByCollectionIndex('co')
        .then((transitions: Array<any>) => {
          action.transitions = transitions;
        })
        .catch((error) =>{
          console.error('error in method getTransitionsByCollectionIndex', error);
        });
      });
      this.actions=actions;
    })
    .catch((error) =>{
      this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    });
  }

  getTransitionsByCollectionIndex(type) {
    return new Promise((resolve) => {
      this.matrixControllerService.getTransitionsByTypeTransitions(type == 'ce' ? environment.ce : environment.co)
        .then((transitions) => {
          resolve(transitions);
        })
        .catch((error) =>{
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    })
  }

  userMessages(type, message) {​​​​
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }
}