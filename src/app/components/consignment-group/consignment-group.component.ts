import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { enableRipple } from '@syncfusion/ej2-base';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import { isNullOrUndefined } from 'util';
import Utilities from 'src/app/utils/utilities';
import utils from 'src/app/utils/utils';
import { ConsigmentGroupsModel } from 'src/app/model/consignmentGroups.model';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';

declare var require: any;
const $ = require('jquery');
enableRipple(true);

@Component({
  selector: 'consignment-group',
  templateUrl: './consignment-group.component.html',
  styleUrls: ['./consignment-group.component.scss']
})
export class ConsignmentGroupComponent implements OnInit {
  @Input() dateConsult;
  @Output() updateGroupd = new EventEmitter()

  sioAlert: any;
  utilities = new Utilities();
  utils = new utils();
  consignmentGroup: ConsigmentGroupsModel;
  groupValue: string;
  groupConsecutive: Array<any> = [];

  constructor(
    private maneuversService: ManeuversService,
    private readonly sioAlertService: SioAlertService,
    private loadingScreenService: LoadingScreenService,
  ) { 
    this.sioAlert = new sioAlertMessage(sioAlertService);
    this.consignmentGroup = new ConsigmentGroupsModel();
  }

  ngOnInit() {
  }

  async showModal(consignmentSelected: any) {
    const date = this.utils.setYearMonthDayInDate(this.dateConsult);
    this.consignmentGroup.id = consignmentSelected.flowConsignmentGroup.id;
    this.consignmentGroup.consignmentId = consignmentSelected.consecutive;
    this.consignmentGroup.date = date;
    this.groupValue = consignmentSelected.flowConsignmentGroup.groupNumber == 0 ? ""
      : consignmentSelected.flowConsignmentGroup.groupNumber;
    this.groupConsecutive = [];
    await this.maneuversService.getGroupsConsigment(date)
      .then((groupsDay) => {
        const groupConsecutive = this.groupConsecutive;
        if (!isNullOrUndefined(this.groupValue) && this.groupValue != '0' && this.groupValue != '') {
          const groupZero = { id: 0, value: 0, description: 'Desasignar grupo', flowGroupConsecutive: null };
          groupConsecutive.push(groupZero);
        }
        
        groupsDay.forEach(group => {
          const flowGroup = {
            id: group.groupNumber, value: group.groupNumber, description:
              group.flowGroupConsecutive != null ? group.groupNumber : group.groupNumber
                + ' (Nuevo Grupo) ', flowGroupConsecutive: group.flowGroupConsecutive
          };
          groupConsecutive.push(flowGroup);
        });
        $("#selectGrupo").modal("show");
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        $("#selectGrupo").modal("hide");
      });
    this.groupConsecutive = JSON.parse(JSON.stringify(this.groupConsecutive));
  }

  // evento de seleccion de grupo para una consignacion
  changeSelectGroup(event: any) {
    if (event.itemData != null) {
      this.consignmentGroup.groupNumber = event.itemData.value;
      this.groupValue = event.itemData.value;
      this.consignmentGroup.flowGroupConsecutive = event.itemData.flowGroupConsecutive;
    } else {
      this.groupValue = '';
    }
  }

  updateConsignmentGroup() {
    this.loadingScreenService.startLoading();
    this.maneuversService.updateGroupConsignment(this.consignmentGroup)
      .then((data) => {
        console.log("data save", data);
        $("#selectGrupo").modal('hide');
        this.loadingScreenService.stopLoading();
        this.groupValue = undefined;
        let message = 'Consignación: ' + this.consignmentGroup.consignmentId + ' actualizada.';
        let typeMessage = 'success';
        
        this.sioAlert.userMessages(typeMessage, this.utilities.parseMessageServerInMessageUser(message));
        this.updateGroupd.emit(this.consignmentGroup);
      })
      .catch((response) => {
        this.loadingScreenService.stopLoading();
        $("#selectGrupo").modal('hide');
        let message = "Se ha producido un error al guardar grupo de la consignación " + this.consignmentGroup.consignmentId;
        let typeMessage = 'error';
        this.sioAlert.userMessages(typeMessage, this.utilities.parseMessageServerInMessageUser(message));
      });
  }

  clearForm() {

  }

}


