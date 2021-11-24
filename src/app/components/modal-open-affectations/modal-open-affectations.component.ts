import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import { environment } from 'src/environments/environment';
import * as moment from 'moment';
import { GridComponent, PageSettingsModel, RowSelectEventArgs, SelectionSettingsModel, ToolbarItems } from '@syncfusion/ej2-angular-grids';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import sioAlertMessage from 'src/app/utils/template/sioAlertMessage';
import Utilities from 'src/app/utils/utilities';
import { DatePipe } from '@angular/common';
import { AffectationModel } from 'src/app/model/Affectations.model';
import { RouterLink } from '@angular/router';
import { isNullOrUndefined } from 'util';


@Component({
    selector: 'modal-open-affectations',
    templateUrl: './modal-open-affectations.component.html',
    styleUrls: ['./modal-open-affectations.component.css']
  })
  export class OpenAffectationsComponent implements OnInit{   
    @Output() openAffectationEmit = new EventEmitter();

    /*Define propiedades en modal */
    @ViewChild('modalOpenAffectations', { static: false }) public modalOpenAffectations: DialogComponent;
    public widthModalOpenAffectations = '80%';
    public animationSettingsOpenAffectations = { effect: 'None' };
    public showCloseIconOpenAffectations = true;
    public position: object = { X: 'center', Y: 'top' };
    public titleModal = 'Modificar Disponibilidades de Elementos';

    @ViewChild('gridAffectations', { static: false }) public grid: GridComponent;
    /*variables globales */
    scheduledStartDate: string;
    utilities = new Utilities();
    private sioAlert: any;
<<<<<<< .merge_file_a27504
    allAffectations: Array<AffectationModel>;
    allConsigments: Array<any> = [];   
=======
    allAffectations: Array<AffectationModel>;   
    allConsigments: Array<any> = [];
>>>>>>> .merge_file_a13704
    pageSettings;
    toolbar;
    filterSettings;
    selectionSettings: SelectionSettingsModel;
    isEnabledViewButton: boolean = false;
    isEnableAddButton: boolean = false;
    idSelectedAffectation : string;
    
    

    constructor(private maneuversService: ManeuversService,
        private loadingScreenService: LoadingScreenService,
        private sioAlertService: SioAlertService,
        private datePipe: DatePipe) { 
          this.sioAlert = new sioAlertMessage(sioAlertService)
        }

    ngOnInit() {
        this.pageSettings = { pageSize: 10 };
        this.filterSettings = { type: 'Excel'};    
        this.selectionSettings = { persistSelection: true, type: 'Multiple', checkboxOnly: true };        
    }

    showModal() {         
        this.getContinuousAfectation(); 
        this.grid.pageSettings.currentPage = 1;
        this.grid.clearSorting();        
        this.grid.clearSelection();
        this.grid.clearFiltering(); 
        this.isEnableAddButton = false;
        this.isEnabledViewButton = false;   
    }
    

    closeModal() {
        this.grid.pageSettings.currentPage = 1;
        this.grid.clearSelection();
        this.modalOpenAffectations.hide();       
    }
    
    getContinuousAfectation() {          
        const date = this.datePipe.transform(this.scheduledStartDate, 'yyyy-MM-dd');    
        this.loadingScreenService.startLoading();    
        this.maneuversService.getOpenAffectations(date)
          .then((data) => {
            this.setAllAffectationsWhitformat(data);
            this.loadingScreenService.stopLoading();
            this.modalOpenAffectations.show();  
          })
          .catch((error) => {
            this.loadingScreenService.stopLoading();
            this.sioAlert.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
          });
    }

    rowSelecting(args: RowSelectEventArgs){
        if(args.isInteracted){          
            let selectedRecords =  this.grid.getSelectedRecords(); 
            this.isEnableAddButton = selectedRecords.length + 1 > 0;
            this.isEnabledViewButton = selectedRecords.length + 1 == 1;
            if(selectedRecords.length + 1){               
                this.idSelectedAffectation = args.data['consignmentId'];
            }                      
        }        
    }

    rowDeselected(args: RowSelectEventArgs){
        if(args.isInteracted){          
            let selectedRecords =  this.grid.getSelectedRecords(); 
            this.isEnableAddButton = selectedRecords.length > 0;
            this.isEnabledViewButton = selectedRecords.length == 1;
            if(selectedRecords.length == 1){               
                this.idSelectedAffectation = selectedRecords[0]['consignmentId'];
            }                      
        }      
    }  

    addAffectationEvent(){       
        let affectationSelected = this.grid.getSelectedRecords();
        this.openAffectationEmit.emit(affectationSelected);
    }

    setAllAffectationsWhitformat(serviceResponseList : Array<any> ){        
        let consigmentsList = this.allConsigments;
        serviceResponseList.forEach(function(affectation){
            if(isNullOrUndefined(consigmentsList.find(consigmentDataId=> consigmentDataId.id == affectation.consignmentId))){
                affectation.isInMainData = false;
            }
            else{
                affectation.isInMainData = true;
            }
        });

        this.allAffectations = serviceResponseList;
    }
  }