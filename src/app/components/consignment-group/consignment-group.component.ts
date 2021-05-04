import { Component, Input, OnInit, Output, EventEmitter, ViewChild } from '@angular/core';
import { enableRipple } from '@syncfusion/ej2-base';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import { isNullOrUndefined } from 'util';
import Utilities from 'src/app/utils/utilities';
import utils from 'src/app/utils/utils';
import { ConsigmentGroupsModel } from 'src/app/model/consignmentGroups.model';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { DropdownlistComponent } from '../dropdownlist/dropdownlist.component';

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

  @ViewChild('listGroup') public $listGroup: DropdownlistComponent;

  sioAlert: any;
  utilities = new Utilities();
  utils = new utils();
  consignmentGroup: ConsigmentGroupsModel;
  groupValue: any;
  groupConsecutive: { id: number; value: string; }[];
  // groupConsecutive: Array<any> = [];
  callModal;
  disableButtonSave: boolean = false;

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

  async showModal(consignmentSelected: any, callModal) {
    this.$listGroup.defaultValue = undefined;
    const date = this.utils.setYearMonthDayInDate(this.dateConsult);
    this.callModal = callModal;
    this.consignmentGroup.id = consignmentSelected.flowConsignmentGroup.id;
    this.consignmentGroup.consignmentId = consignmentSelected.consecutive;
    this.consignmentGroup.date = date;
    let groupValue = consignmentSelected.flowConsignmentGroup.groupNumber == 0 ? ""
            : consignmentSelected.flowConsignmentGroup.groupNumber;
            // this.groupValue = consignmentSelected.flowConsignmentGroup.groupNumber == 0 ? ""
            //   : consignmentSelected.flowConsignmentGroup.groupNumber;
    this.disableButtonSave =  groupValue == '' ? true : false;
    this.groupConsecutive = [];
    await this.maneuversService.getGroupsConsigment(date)
      .then((groupsDay) => {
        const groupConsecutive = this.groupConsecutive;
        if (!isNullOrUndefined(groupValue) && groupValue != 0 && groupValue != '') {
          const groupZero = {id: 0, value: 'Desasignar grupo'};
          // const groupZero = { id: 0, value: 0, description: 'Desasignar grupo', flowGroupConsecutive: null };
          groupConsecutive.push(groupZero);
        }
        
        groupsDay.forEach(group => {
          const flowGroup = {
            id: group.groupNumber, value:
              group.flowGroupConsecutive != null ? group.groupNumber.toString() : group.groupNumber
                + ' (Nuevo Grupo) '
          };
          // const flowGroup = {
          //   id: group.groupNumber, value: group.groupNumber, description:
          //     group.flowGroupConsecutive != null ? group.groupNumber : group.groupNumber
          //       + ' (Nuevo Grupo) ', flowGroupConsecutive: group.flowGroupConsecutive
          // };
          groupConsecutive.push(flowGroup);
        });
        this.groupConsecutive = [...this.groupConsecutive];
        this.groupValue = groupValue;
        $("#selectGrupo").modal("show");
        // this.$listGroup.value = this.groupValue;
      })
      .catch((error) => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        $("#selectGrupo").modal("hide");
      });
  }

  // evento de seleccion de grupo para una consignacion
  onChangeSelectGroup(event: any) {
    if (event.itemData != null) {
      this.consignmentGroup.groupNumber = event.itemData.value;
      this.groupValue = parseInt(event.itemData.value);
      this.consignmentGroup.flowGroupConsecutive = event.itemData.flowGroupConsecutive;
      this.disableButtonSave =  event.itemData.value == '' && event.itemData.description == '' ? true : false;
    } else {
      this.groupValue = undefined;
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
        if(this.callModal == 'consignmentReport') {this.updateGroupd.emit(this.consignmentGroup);}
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
    this.$listGroup.clean();
    this.groupValue = undefined;
  }

}


