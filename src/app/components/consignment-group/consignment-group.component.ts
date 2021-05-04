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
  groupConsecutive: { id: number; value: number; description: string, flowGroupConsecutive: string }[];
  callModal;
  disableButtonSave: boolean = false;
  groupsForDay: Array<any> = [];
  dateConsultConvert: any;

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

  showModal(consignmentSelected: any, callModal) {
    this.clearForm();
    this.dateConsultConvert = this.utils.setYearMonthDayInDate(this.dateConsult);
    this.callModal = callModal;
    this.consignmentGroup.id = consignmentSelected.flowConsignmentGroup.id;
    this.consignmentGroup.consignmentId = consignmentSelected.consecutive;
    this.consignmentGroup.date = this.dateConsultConvert;
    let groupValue = consignmentSelected.flowConsignmentGroup.groupNumber == 0 ? ""
            : consignmentSelected.flowConsignmentGroup.groupNumber;
    this.disableButtonSave =  groupValue == '' ? true : false;
    this.getGroupsForDay(this.dateConsultConvert, false)
      .then(() => {
        const groupConsecutive = [];
        if (!isNullOrUndefined(groupValue) && groupValue != 0 && groupValue != '') {
          const groupZero = {id: 999, value: 0, description: 'Desasignar grupo', flowGroupConsecutive: null};
          groupConsecutive.push(groupZero);
        }
        
        this.groupsForDay.forEach(group => {
          const flowGroup = {
            id: group.groupNumber, 
            value: group.groupNumber,
            description: group.flowGroupConsecutive != null ? group.groupNumber.toString() : group.groupNumber + ' (Nuevo Grupo) ',
            flowGroupConsecutive: group.flowGroupConsecutive
          };
          
          groupConsecutive.push(flowGroup);
        });
        this.groupConsecutive = [...groupConsecutive];
        this.groupValue = groupValue;
        $("#selectGrupo").modal("show");
      });
  }

  getGroupsForDay(date, update) {
    return new Promise((resolve) => {
      if(this.groupsForDay.length == 0 || update) {
          this.maneuversService.getGroupsConsigment(date)
          .then((groupsDay) => {
            this.groupsForDay = groupsDay;
            resolve(true);
          })
          .catch((error) => {
            this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
            $("#selectGrupo").modal("hide");
          });
      }else {
        resolve(true);
      }
    });
  }

  // evento de seleccion de grupo para una consignacion
  onChangeSelectGroup(event: any) {
    if (event.itemData != null) {
      this.consignmentGroup.groupNumber = event.itemData.value;
      this.groupValue = event.itemData.value == 0 ? event.itemData.id : event.itemData.value;
      this.consignmentGroup.flowGroupConsecutive = event.itemData.flowGroupConsecutive;
      this.disableButtonSave = isNullOrUndefined(this.groupValue) ? true : false;
    } else {
      this.groupValue = undefined;
    }
  }

  updateConsignmentGroup() {
    this.loadingScreenService.startLoading();
    this.maneuversService.updateGroupConsignment(this.consignmentGroup)
      .then((data) => {
        console.log("data save", data);
        this.getGroupsForDay(this.dateConsultConvert, true);
        $("#selectGrupo").modal('hide');
        this.loadingScreenService.stopLoading();
        this.groupValue = undefined;
        let message = 'Consignación: ' + this.consignmentGroup.consignmentId + ' actualizada.';
        let typeMessage = 'success';
        
        this.sioAlert.userMessages(typeMessage, this.utilities.parseMessageServerInMessageUser(message));
        if(this.callModal == 'consignmentReport') {
          let dataConsignment = data.consignments.find(consignment => consignment.consecutive == this.consignmentGroup.consignmentId);
          this.updateGroupd.emit(dataConsignment);
        }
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
    this.consignmentGroup = new ConsigmentGroupsModel();
    this.$listGroup.defaultValue = undefined;
    this.$listGroup.value = undefined;
  }

}


