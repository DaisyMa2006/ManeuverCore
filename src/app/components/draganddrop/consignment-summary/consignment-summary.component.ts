import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { ToolbarItems } from '@syncfusion/ej2-grids';
import * as moment from 'moment';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { OperativeImpactLevelModel } from 'src/app/model/operativeImpactLevel.model';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import Utilities from 'src/app/utils/utilities';
import { SuspensionModalComponent } from '@components/suspension-modal/suspension-modal.component';
import { AuthenticationService } from '@auth/authentication.service';
@Component({
  selector: 'consignment-summary',
  templateUrl: './consignment-summary.component.html',
  styleUrls: ['./consignment-summary.component.scss', "../../../../../node_modules/@sio/utility-styleguide/sass/components/_cards.scss"]
})
export class ConsignmentSummaryComponent implements OnInit {
  @ViewChild('suspensionModal') public $suspensionModal: SuspensionModalComponent;
  dataListConsigment: any;
  @Input() validated: any;
  @Input() flow;
  @Input() dateFilter;
  utilities;
  cardConsignmentsCollapsed: boolean = true;
  public toolbarOptions: ToolbarItems[];
  public filterSettings: any;
  public sioAlert: any;
  public user: any;
  constructor(private maneuversService: ManeuversService,
    private loadingScreenService: LoadingScreenService,
    private readonly sioAlertService: SioAlertService,
    private auth: AuthenticationService) {
    this.sioAlert = new sioAlertMessage(sioAlertService);
    this.utilities = new Utilities();
  }

  ngOnInit() {
    this.filterSettings = { type: 'Excel' };
    this.toolbarOptions = ['ColumnChooser'];
    this.user = this.auth.user();
  }
  /**
   * valida la fecha menor y fecha mayor de las afectaciones
   * @param consigmentList lista de consignaciones
   */
  consigmentDatesForAffectation(consigmentList) {
    let utilities = this.utilities;
    let dataList = consigmentList.map(consingment => {
      if (consingment.affectations.length > 1) {
        consingment.dateMin = consingment.affectations.reduce(function (affectationOne, affectationTwo) {
          let valueOne = utilities.isNullOrUndefined(affectationOne.scheduledStartDate) ? moment(affectationOne) : moment(affectationOne.scheduledStartDate);
          let valueTwo = utilities.isNullOrUndefined(affectationTwo.scheduledStartDate) ? moment(affectationTwo) : moment(affectationTwo.scheduledStartDate);
          /*return valueOne <= valueTwo ? utilities.isNullOrUndefined(affectationOne.scheduledStartDate) ? affectationOne : affectationOne.scheduledStartDate :
          utilities.isNullOrUndefined(affectationTwo.scheduledStartDate) ? affectationTwo : affectationTwo.scheduledStartDate;*/

          if(valueOne <= valueTwo)
          { 
            if(utilities.isNullOrUndefined(affectationOne.scheduledStartDate))
            { 
              return affectationOne;
            }
            else
            { 
              return affectationOne.scheduledStartDate;
            }
          }
          else
          {
            if(utilities.isNullOrUndefined(affectationTwo.scheduledStartDate))
            { 
              return affectationTwo;
            }
            else
            { 
              return affectationTwo.scheduledStartDate;
            }
          }
        });
        consingment.dateMax = consingment.affectations.reduce(function (affectationOne, affectationTwo) {
          let valueOne = utilities.isNullOrUndefined(affectationOne.scheduledEndDate) ? moment(affectationOne) : moment(affectationOne.scheduledEndDate);
          let valueTwo = utilities.isNullOrUndefined(affectationTwo.scheduledEndDate) ? moment(affectationTwo) : moment(affectationTwo.scheduledEndDate);
          if(valueOne >= valueTwo)
          {
            if(utilities.isNullOrUndefined(affectationOne.scheduledEndDate))
            {
              return affectationOne;
            }				
            else
            {			
              return affectationOne.scheduledEndDate;
            }
          }
          else
          {
            if(utilities.isNullOrUndefined(affectationTwo.scheduledEndDate))
            {
              return affectationTwo;
            }	
            else
            {
              return affectationTwo.scheduledEndDate;
            }
          }
        });
      } else {
        if (consingment.affectations.length == 1) {
          consingment.dateMin = consingment.affectations[0].scheduledStartDate;
          consingment.dateMax = consingment.affectations[0].scheduledEndDate;
        }
      }
      return consingment;
    });
    this.dataListConsigment = [...dataList];
  }
  /**
   * Realiza update a BD segun campo seleccionado DNA,Suspención y PNC
   * @param dataGridSelect data seleccionada
   * @param option identificador para case
   */
  changeConsignmentFlags(dataGridSelect, option) {
    this.loadingScreenService.startLoading();
    const updatedData = new OperativeImpactLevelModel();
    updatedData.consignmentId = dataGridSelect.id;
    updatedData.date = updatedData.date = moment(this.dateFilter).format('YYYY-MM-DD');
    switch (option) {
      case 1:
        if (this.utilities.isNullOrUndefined(dataGridSelect.consignmentImpact.dna))
          updatedData.dna = true;
        else
          if (dataGridSelect.consignmentImpact.dna)
            updatedData.dna = false;
          else
            updatedData.dna = null;
        updatedData.suspencion = dataGridSelect.consignmentImpact.suspencion;
        updatedData.npc = dataGridSelect.consignmentImpact.npc;
        break;
      case 2:
        updatedData.dna = dataGridSelect.consignmentImpact.dna;
        updatedData.suspencion = !dataGridSelect.consignmentImpact.suspencion;
        updatedData.npc = dataGridSelect.consignmentImpact.npc;
        break;
      case 3:
        updatedData.dna = dataGridSelect.consignmentImpact.dna;
        updatedData.suspencion = dataGridSelect.consignmentImpact.suspencion;
        updatedData.npc = !dataGridSelect.consignmentImpact.npc;
        break;
    }
    this.maneuversService.updateFlags(updatedData).subscribe(() => {
      let indexConsignment = this.dataListConsigment.findIndex(consignment => consignment.id == updatedData.consignmentId);
      if (indexConsignment != -1) {
        this.dataListConsigment[indexConsignment].consignmentImpact.dna = updatedData.dna;
        this.dataListConsigment[indexConsignment].consignmentImpact.suspencion = updatedData.suspencion;
        this.dataListConsigment[indexConsignment].consignmentImpact.hasSuspencion = updatedData.suspencion ? 'Si':'No';
        this.dataListConsigment[indexConsignment].consignmentImpact.npc = updatedData.npc;
        this.dataListConsigment[indexConsignment].consignmentImpact.hasNPC = updatedData.npc ? 'Si':'No';
      }
      this.sioAlert.userMessages('success', this.utilities.parseMessageServerInMessageUser('Consignación: ' + updatedData.consignmentId + ' actualizada.'));
      this.loadingScreenService.stopLoading();
    },
      () => {
        this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser("Se ha producido un error al actualizar la consignación " + updatedData.consignmentId));
        this.loadingScreenService.stopLoading();
      });
  }

  updateSuspension(dataGridSelect, date){
    this.$suspensionModal.showModal(this.dataListConsigment, dataGridSelect, date);
  }

  /**
   * collapsa el card de filtros de busqueda
   */
  collapseCardConsignments(): void {
    this.cardConsignmentsCollapsed = !this.cardConsignmentsCollapsed;
  }
}
