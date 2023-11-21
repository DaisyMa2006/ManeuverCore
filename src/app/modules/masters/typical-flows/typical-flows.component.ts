import { Component, OnInit, Output, ViewChild, AfterViewInit, Input } from '@angular/core';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { ToolbarItems } from '@syncfusion/ej2-grids';
import { ItemModel } from '@syncfusion/ej2-angular-navigations';
import { TypeValuesModel } from 'src/app/model/type-values.model';
import { TypicalFlowElementModel } from 'src/app/model/typicalflow-element.model';
import { TooltipComponent } from '@syncfusion/ej2-angular-popups';
// Services
import { TypicalFlowService } from '../../../api/services/sio/typical-flow.service';
import { TypicalFlowsModel } from 'src/app/model/TypicalFlows.model';
import { Router } from '@angular/router';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { TypeValuesControllerService } from 'src/app/db/controller/typevalues.controller.service';
import { ModalBulkUploadElementsComponent } from '@components/modal-bulk-upload-elements/modal-bulk-upload-elements.component';
import { ModalValidateElementComponent } from '@components/modal-validate-elements/modal-validate-elements.component';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ErrorElementFileModel } from 'src/app/model/error-element-file.model';
import { ElementModel } from 'src/app/model/element.model';
import { SioAlertModel } from '@shared/model/sio-alert.model';
import { Guid } from 'guid-typescript';
import { environment } from 'src/environments/environment';
import { ElementsService } from 'src/app/api/services/sio/elements.service';
import { CompanyModel } from '@models/company.model';
import { SubstationModel } from '@models/substationModel';
import { SubareaModel } from '@models/SubArea.model';
import { SubsystemModel } from '@models/Subsystem.model';
import { SubsystemElementModel } from '@models/SubsystemElement.model';
import { ModalSettingSAEBComponent } from '@components/modal-setting-saeb/modal-setting-saeb.component';
import { SettingSAEB } from '@models/setting-saeb.model';
import { SettingSAEBService } from '@services/sio/setting-saeb.service';
@Component({
  selector: 'app-typical-flow',
  templateUrl: './typical-flows.component.html',
  styleUrls: ['./typical-flows.component.css']
})
export class TypicalFlowsComponent implements OnInit, AfterViewInit {
  @Input() elementsList: Array<ElementModel> = [];
  typicalFlowTypes: TypeValuesModel[];
  typicalFlowsByElement: Array<TypicalFlowElementModel> = [];
  elements: Array<any> = [];
  filterSettings: { mode: string; immediateModeDelay: number; };
  filter;
  typicalFlow;
  noActiveElements: Array<any> = [];
  typicalFlowSave = new TypicalFlowsModel();
  utilities = new Utilities();
  public dataMessage = {
    "message": '',
    "class": '',
    "visibility": false
  };

  public elementSettingSaeb: SettingSAEB;

  // Grid Elements
  @ViewChild('gridElements') public gridElements: GridComponent;
  public selectedEventsElements;
  public sortOptionsElements = { columns: [{ field: 'name', direction: 'Ascending' }] };

  // Grid Typicals Flows Types
  @ViewChild('gridTypicalFlowTypes') public gridTypicalFlowTypes: GridComponent;
  public selectedEventsTypicalFlowTypes;
  public sortOptionsTypicalFlowTypes = { columns: [{ field: 'order', direction: 'Ascending' }] };

  @ViewChild("tooltip") public tooltip: TooltipComponent;
  public toolbar: (ToolbarItems | ItemModel)[];
  
  @Output() user: any;
  @Output() validated: any;

  @ViewChild('modalBulkUploadElements') public modalBulkUploadElements: ModalBulkUploadElementsComponent;
  @ViewChild('modalValidateElement') public modalValidateElement: ModalValidateElementComponent;
  @ViewChild('modalSettingSaeb') public modalSettingSaeb: ModalSettingSAEBComponent;
  
  errorInFile: Array<ErrorElementFileModel> = [];
  elementsToCreate: Array<ElementModel> = [];
  companiesList: Array<CompanyModel> = [];
  substationsList: Array<SubstationModel> = [];
  systemsList2: Array<any> = [];
  subAreaList: Array<SubareaModel> = [];
  subSystemsList: Array<SubsystemModel> = [];
  subsystemElementsList: Array<SubsystemElementModel> = [];
  subSystemsByElement: Array<SubsystemModel> = [];
  subsystemsElement: Array<SubsystemElementModel> = [];
  elementNames: Array<boolean> = [];
  selectedElementIsABattery: boolean = false;

  constructor(
    public typicalFlowService: TypicalFlowService,
    private sioAlertService: SioAlertService,
    private auth: AuthenticationService,
    private router: Router,
    private typeValuesControllerService: TypeValuesControllerService,
    private loadingScreenService: LoadingScreenService,
    private elementsService: ElementsService,
    private settingSAEBService: SettingSAEBService
  ) { }

  ngOnInit() {
    //filter settings grid elements
    this.filterSettings = { mode: 'Immediate', immediateModeDelay: 500 };
    // Get Master of Types Typical Flows
    try {
      this.typicalFlowTypes = this.typeValuesControllerService.typeValuesFilter('Tipos de Maniobras típicas');
    } catch (error) {
      this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
    }
    this.validated = this.auth.objectPermissions();
    let buttons = [];
    if (this.validated.CREAR_ACCIONES_MANIOBRAS_TIPICAS_PANEL_ADMIN) {
      buttons = ['btnNewElement'];
    }

    this.toolbar = this.setToolbarGrid(buttons);
    this.loadInitServices();
  }

  ngAfterViewInit() {
    this.getElementsTypicalFlow();
  }

  loadInitServices(){
    this.elementsService.getCompanies().then(data => {
      this.companiesList = data;
    });
    this.elementsService.getSubstations().subscribe((data) => {
        this.substationsList = data;
        this.subAreaList = data;
    });

    this.elementsService.getAllSubsystems().then(data => {
      this.subSystemsList = data;
    });
  }

  rowSelectedElements() {
    this.selectedEventsElements = this.gridElements.getSelectedRecords();
    this.refreshGridTypicalTypes();
    this.getSettingSAEBByElementId();    
  }

  // Methods
  getElementsTypicalFlow() {
    setTimeout(() => {
      //Get element of back
      this.typicalFlowService.getElementsTypicalFlow()
        .then((data) => {
          data.forEach(function (element) {
            if (element.substations == null) {
              element.substations = '';
            }
          });
          this.elements = data
          this.noActiveElements = data.filter(e => e.name.includes('- No Vigente'));
        })
        .catch((error) => {
          this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
        });
    }, 100);
  }

  refreshGridTypicalTypes() {
    this.typicalFlowsByElement = [];
    if (!this.utilities.isNullOrUndefined(this.gridTypicalFlowTypes.renderModule)) { this.gridTypicalFlowTypes.refresh() }
    // Get Actual Typicals of Element Selected
    this.typicalFlowService.getTypicalFlowByElementId(this.selectedEventsElements[0].id)
      .then((data) => {
        this.typicalFlowsByElement = [];
        this.typicalFlowTypes.forEach((typicalFlowType) => {
          let typicalFlowElement = new TypicalFlowElementModel();
          typicalFlowElement.elementId = this.selectedEventsElements[0].id;
          typicalFlowElement.elementSubstations = this.selectedEventsElements[0].substations;
          typicalFlowElement.elementTypeId = this.selectedEventsElements[0].typeId;
          typicalFlowElement.elementCompanyShortName = this.selectedEventsElements[0].companyShortName;

          typicalFlowElement.elementName = this.selectedEventsElements[0].name;
          this.typicalFlow = data.find(x => x.flowTypeId == typicalFlowType.id);
          typicalFlowElement.typicalFlowId = this.typicalFlow != undefined ? this.typicalFlow.id : null;
          typicalFlowElement.typicalFlowTypeId = typicalFlowType.id;
          typicalFlowElement.typicalFlowTypeName = typicalFlowType.value;
          typicalFlowElement.associated = data.map(t => t.flowTypeId).indexOf(typicalFlowType.id) !== -1;

          // verifica si las acciones tienen elementos no vigentes.
          typicalFlowElement.containsInactiveElementInActions = false;
          if (!this.utilities.isNullOrUndefined(this.typicalFlow)) {
            if (!this.utilities.isNullOrUndefined(this.typicalFlow.actions)) {
              for (let action of this.typicalFlow.actions) {
                if (!typicalFlowElement.containsInactiveElementInActions) {
                  typicalFlowElement.containsInactiveElementInActions = this.noActiveElements.findIndex(e => e.id == action.elementId) !== -1;
                  if (typicalFlowElement.containsInactiveElementInActions)
                    break;
                }
              }
            }
          }

          this.typicalFlowsByElement.push(typicalFlowElement);
        });
        if (!this.utilities.isNullOrUndefined(this.gridTypicalFlowTypes.renderModule)) { this.gridTypicalFlowTypes.refresh() }
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  getSettingSAEBByElementId(){
    this.selectedElementIsABattery = this.selectedEventsElements[0].typeId == 'Batería SAEB' || this.selectedEventsElements[0].typeId == 'Bateria';
    if(this.selectedElementIsABattery){
      this.loadingScreenService.startLoading();
      this.settingSAEBService.getByElementId(this.selectedEventsElements[0].id).subscribe(
        (settingSAEB: SettingSAEB) => {  
          this.elementSettingSaeb = settingSAEB;
          this.loadingScreenService.stopLoading();
        },
         (error) => {
          this.MessageErrorOrSuccessAlert(error, "error", "Error", "text");
          this.loadingScreenService.stopLoading();
        });        
    }    
  }

  /**
   * muestra tooltip segun tipo de elemento in grid
   * @param args obtiene evento mouseover in grid
   */

  /* istanbul ignore next */
  mouseover(args) {
    if (args.target.classList.contains('icono-in-grid')) {
      let tooltipString = args.target.innerHTML.split('-');
      tooltipString = tooltipString[6].split('"');
      this.tooltip.content = tooltipString[0];
    }
  }

  //Delete typicalsFlow By ElementId
  deleteAllTypicalsFlowByElementId(elementId) {
    this.typicalFlowService.deleteAllTypicalsFlowByElementId(elementId).
      then(() => {
        this.refreshGridTypicalTypes();
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  /**
   * Agrega tipo de filtrado a compontente grid por columna
   * @param args captura eventos en grids
   */
  begin(args: any): void {
    if (args.requestType == "filtering" && !this.utilities.isNullOrUndefined(args.currentFilteringColumn)) {
      args.columns.forEach(col => { col.operator = 'contains'; });// set the “contains” operator for the columns  
    }
    if (args.requestType === "filterchoicerequest") {
      // Filter choice count is modified 
      args.filterChoiceCount = 20000;
    }
  }

  saveManeuver(data) {
    this.typicalFlowSave.flowTypeId = data.typicalFlowTypeId;
    this.typicalFlowSave.elementId = data.elementId;
    this.typicalFlowSave.elementName = data.elementName;
    this.typicalFlowSave.elementSubstations = data.elementSubstations;
    this.typicalFlowSave.elementTypeId = data.elementTypeId;
    this.typicalFlowSave.elementCompanyShortName = data.elementCompanyShortName;
    this.typicalFlowSave.actions = [];

    this.typicalFlowService.saveTypicalFlow(this.typicalFlowSave)
      .then((flow) => {
        this.redirectLink(data, flow);
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
  }

  /* istanbul ignore next */
  redirectLink(data, flow) {
    this.router.navigate(['/maniobras/typicalsFlows/' + data.typicalFlowTypeId + '/' + flow.id + '/' + data.elementId]);
  }

  userMessages(type, message) {
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }

  openbulkUploadElementsModal(){
    this.modalBulkUploadElements.showModal();
  }

  setToolbarGrid(arg: Array<string>) {
    let toolbar: (ToolbarItems | ItemModel)[];
    if (this.validated.CREAR_ACCIONES_MANIOBRAS_TIPICAS_PANEL_ADMIN) {
      toolbar = [
        {text: 'Crear elemento SIO', tooltipText: 'Crear elemento SIO', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewElement'},
      ];
    }
    return toolbar;
  }

  clickHandler(args): void {
    switch (args.item.id) {
      case 'btnNewElement':
        this.openbulkUploadElementsModal();
        break;
    }
  }

  elementsFileEvent(elementsInFile: Array<any>) {
    var promises = [];
    this.loadingScreenService.startLoading();
    this.errorInFile = [];
    this.elementsToCreate = [];
    let columnsComplete = this.contColumnsInFile(elementsInFile);
    if(columnsComplete != "") {
      this.loadingScreenService.stopLoading();
      this.MessageErrorOrSuccessAlert("El archivo contiene una o mas filas incompletas en las filas " + columnsComplete + ".", "error", "", "text");
    }
    else
    {
      let contentValue = "";
      for(let i = 1; i < elementsInFile.length; i++) {
        let elementToCreate = new ElementModel();
        elementToCreate.id = Guid.create().toString();
        elementToCreate.consignable = false;
        elementToCreate.penalized = false;
        elementToCreate.maneuverTime = 10;
        elementToCreate.qualityScheme = false;
        elementToCreate.areaId = null;
        elementToCreate.areaName = null;
        this.elementNames.push(false);
        this.subsystemsElement= new Array<SubsystemElementModel>();
        this.elementsToCreate.push(elementToCreate);
        for(let j = 0; j < elementsInFile[i].length; j++) {
          if(elementsInFile[i][j] == undefined)
            elementsInFile[i][j] = contentValue;
          promises.push(
            this[environment.methodsForLoadElementFile[j]]((elementsInFile[i][j]).toString().trim(), i-1)
            .then((objectError) => {
              if(this.utilities.isNullOrUndefined(this.errorInFile[objectError.position])){
                let error = new ErrorElementFileModel();
                error.elementName = objectError.elementName;
                error.sioSubsystemElements =  this.elementsToCreate[objectError.position].sioSubsystemElements;
                this.errorInFile.push(error);
              }else {
                objectError.sioSubsystemElements = this.elementsToCreate[objectError.position].sioSubsystemElements;
                this.errorInFile[objectError.position][objectError.parameter] = objectError.message;
              }
            })
          );
        }
      }
      Promise.all(promises).then(() => {
        if(!this.utilities.isNullOrUndefined(this.errorInFile.find(itemError => Object.values(itemError).some(itemValue => itemValue != "0K")))) {
          this.loadingScreenService.stopLoading();
          this.modalBulkUploadElements.closeModal();
          this.createDataInFile(this.elementsToCreate);
        }
      });
    }
  }

  createDataInFile(dataInElementFile: Array<any>) {
    let promises = [];
      promises.push(
        this.createElementsInFile(dataInElementFile)
          .then((sioelements: Array<any>) => {
          })
      );
  }

  createElementsInFile(elementsToCreate: Array<any>) {
    return new Promise(resolve => {
      this.validateElementsInFile(elementsToCreate, this.elementNames)
        .then((elements:Array<any>) => {
          resolve(elements);
        });
    });
  }

  validateElementsInFile(elements, elementNames) {
    return new Promise(resolve => {
      let promises = [];
      let validElements = new Array<ElementModel>();
      let existingNames = '';
      for (let index = 0; index < elementNames.length; index++) {
        if (elementNames[index]) {
          existingNames += existingNames == '' ? (index+1).toString() : (', ' + (index+1).toString())          
        }
      }
      if (existingNames.length > 3) {
        this.MessageErrorOrSuccessAlert("Ya están registrados los elementos ubicados en las filas " + existingNames + " del archivo.", "error", "", "text");
      }
      else if (existingNames.length > 1){
        this.MessageErrorOrSuccessAlert("Ya está registrado el elemento ubicado en la fila " + existingNames + " del archivo.", "error", "", "text");
      }

      for(let i = 0; i < elements.length; i++) {
        var removeIncompleteElements=((elements[i].name != null && elements[i].name != '')
        && (elements[i].system != null && elements[i].system != '')
        && (elements[i].encapsulated || elements[i].encapsulated == false)
        && (elements[i].qualityScheme || elements[i].qualityScheme == false)
        && (elements[i].typeId != null && elements[i].typeId != '')
        && (elements[i].claseOrig != null && elements[i].claseOrig != '')
        && (elements[i].companyShortName != null && elements[i].companyShortName != '')
        && (elements[i].subAreaId != null && elements[i].subAreaId != '')
        && (elements[i].subareaName != null && elements[i].subareaName != '')
        && (elements[i].voltageLevel != null && elements[i].voltageLevel != '')
        && (elements[i].substationid != null && elements[i].substationid != '')
        && (elements[i].substationName != null && elements[i].substationName != '')
        && (!elementNames[i]));     
        if(!removeIncompleteElements)
        {
          if(elements.length==1)
          {
            this.modalValidateElement.showModal(this.errorInFile,0);
            elements = new Array<ElementModel>();
          }
        }
        else
        {
          validElements.push(elements[i]);
        }
      }
      elements = validElements

      Promise.all(promises).then(() => {
        if(elements.length != 0)
        {
          this.elementsService.SaveSioElements(elements)
          .then((data) => {
            return new Promise(resolve => {
              if(this.errorInFile.length!=data.length)
                this.modalValidateElement.showModal(this.errorInFile,data.length);
              else
                this.MessageErrorOrSuccessAlert("Los elementos fueron creados exitosamente. Refresque la página para verlos.", "success", "", "text");
              resolve(data);
            })
          })
          .catch((error) => {
            this.MessageErrorOrSuccessAlert("Algo salió mal al guardar los elementos.", "error", "", "text");
          });
          resolve(elements);
        }
        else
        {
          if(this.errorInFile.length > 0)
          {
            this.modalValidateElement.showModal(this.errorInFile, 0);
          }
        }
      });
    });
  }

  contColumnsInFile(elements) {
    let contColumns = []
    elements.forEach((itemElement, i) => {if(itemElement.length != 9 && itemElement.length != 10 && itemElement.length != 11) contColumns.push(i + 1)});
    let filesIncomplete = ""
    if(contColumns.length > 0) {
      contColumns.forEach((item, i) => {
        filesIncomplete = i == (contColumns.length - 1) &&  filesIncomplete != '' ? filesIncomplete + " y " + (item) : 
          filesIncomplete != '' ? filesIncomplete + ", " + (item) : filesIncomplete + (item);
      });
    }
    return filesIncomplete;
  }

  MessageErrorOrSuccessAlert(message: string, typeAlert: string, titleAlert: string, ModeMessageAlert: string) {
    const alertModel = new SioAlertModel(
      {
        type: typeAlert,
        title: titleAlert,
        text: ModeMessageAlert == 'text' ? message : undefined,
        html: ModeMessageAlert == 'html' ? message : undefined
      }
    );
    this.sioAlertService.alert(alertModel);
  }

  validateName(name, position)
  {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInElementFileByField.find(itemError => itemError.method == "validateName").errors;
      let nameFilter = this.elements.find(itemList => itemList.name == name);
      let errorInFile = posibleErrors[0];
      let nameExist=false;
      if(!this.utilities.isNullOrUndefined(nameFilter)) 
      {
        nameExist=true;
        errorInFile = posibleErrors[1];
      }
      var nameValue=name;
      if(name == '')
        errorInFile = posibleErrors[2];
      else if(name.length>100)
        errorInFile = posibleErrors[3];
      else if(errorInFile=='OK')
        this.elementsToCreate[position].name=name.toUpperCase();
      this.elementNames[position]=nameExist;
      resolve({position: position, parameter: "name", message: errorInFile, elementName: nameValue});
    });
  }

  validateSystem(system, position)
  {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInElementFileByField.find(itemError => itemError.method == "validateSystem").errors;
      let systemFilter = environment.systemsList.find(itemList => itemList == system);
      let errorInFile = posibleErrors[0];
      if(!this.utilities.isNullOrUndefined(systemFilter)) 
        this.elementsToCreate[position].system = system;
      else {
        errorInFile = system == '' ? posibleErrors[2] : posibleErrors[1];
      }
      resolve({position: position, parameter: "system", message: errorInFile, elementName: this.elementsToCreate[position].name});
    });
  }

  validateEncapsulated(encapsulated, position)
  {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInElementFileByField.find(itemError => itemError.method == "validateEncapsulated").errors;
      let errorInFile = posibleErrors[0];
      if(encapsulated.toUpperCase()!="SI" && encapsulated.toUpperCase()!="NO")
        errorInFile = posibleErrors[1];
      else if(encapsulated == "")
        errorInFile = posibleErrors[2];
      else
      {
        this.elementsToCreate[position].encapsulated=(encapsulated.toUpperCase()=="SI")? true : false;
      }      
      resolve({position: position, parameter: "encapsulated", message: errorInFile, elementName: this.elementsToCreate[position].name});
    });
  }

  validateTypeId(typeId, position)
  {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInElementFileByField.find(itemError => itemError.method == "validateTypeId").errors;
      let typeIdFilter = environment.typeIdList.find(itemList => itemList == typeId);
      let errorInFile = posibleErrors[0];
      if(!this.utilities.isNullOrUndefined(typeIdFilter)) 
      {
        this.elementsToCreate[position].typeId = typeId;
        this.elementsToCreate[position].claseOrig = typeId;
      }
      else {
        errorInFile = typeId == '' ? posibleErrors[2] : posibleErrors[1];
      }
      resolve({position: position, parameter: "typeId", message: errorInFile, elementName: this.elementsToCreate[position].name});
    });
  }

  validateCompany(company, position )
  {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInElementFileByField.find(itemError => itemError.method == "validateCompany").errors;
      let nameFilter = this.companiesList.find(itemList => itemList.id == company
        || itemList.name == company
        || itemList.shorName == company);
      let errorInFile = posibleErrors[0];
      if(!this.utilities.isNullOrUndefined(nameFilter)) {
        this.elementsToCreate[position].companyId = nameFilter.id;
        this.elementsToCreate[position].companyName = nameFilter.name;
        this.elementsToCreate[position].companyShortName = nameFilter.shorName;
      }else {
        errorInFile = company == '' ? posibleErrors[2] : posibleErrors[1];
      }
      resolve({position: position, parameter: "companySName", message: errorInFile, elementName: this.elementsToCreate[position].name});
    });
  }

  validateSubArea(subArea, position)
  {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInElementFileByField.find(itemError => itemError.method == "validateSubArea").errors;
      let errorInFile = posibleErrors[0];
      if (this.subAreaList.length > 0) {
        let subAreaFilter = this.subAreaList.find(itemList => itemList.subareaId == subArea 
          || "SubArea "+itemList.subareaName == subArea);
        if(!this.utilities.isNullOrUndefined(subAreaFilter)) {
          this.elementsToCreate[position].subAreaId = subAreaFilter.subareaId;
          this.elementsToCreate[position].subareaName = "SubArea " + subAreaFilter.subareaName;
        }else {
          errorInFile = subArea == '' ? posibleErrors[2] : posibleErrors[1];
        }          
      }
      resolve({position: position, parameter: "subarea", message: errorInFile, elementName: this.elementsToCreate[position].name});
    });   
  }

  validateTensionSE(TensionSE, position)
  {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInElementFileByField.find(itemError => itemError.method == "validateTensionSE").errors;
      let errorInFile = posibleErrors[0];
      let ep = new RegExp('^[0-9]+|\.[0-9]+$');
      if(!ep.test(TensionSE))
        errorInFile = posibleErrors[1];
      else if(TensionSE == '')
        errorInFile = posibleErrors[2];
      else
        this.elementsToCreate[position].voltageLevel = parseFloat(TensionSE);
      resolve({position: position, parameter: "TensionSE", message: errorInFile, elementName: this.elementsToCreate[position].name});
    }); 
  }

  validateSubstation(substation, position)
  {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInElementFileByField.find(itemError => itemError.method == "validateSubstation").errors;
      let errorInFile = posibleErrors[0];
      if (this.substationsList.length > 0) {
        let substationFilter = this.substationsList.find(itemList => itemList.id == substation
          || itemList.name == substation);
        if(!this.utilities.isNullOrUndefined(substationFilter)) {
          this.elementsToCreate[position].substationid = substationFilter.id;
          this.elementsToCreate[position].substationName = substationFilter.name;
        }else {
          errorInFile = substation == '' ? posibleErrors[2] : posibleErrors[1];
        }          
      }
      resolve({position: position, parameter: "substation", message: errorInFile, elementName: this.elementsToCreate[position].name});
    });
  }

  validateSubSystem(subsystem, position)
  {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInElementFileByField.find(itemError => itemError.method == "validateSubSystem").errors;
      let errorInFile = posibleErrors[0];
      var subsystemsElements = Array<SubsystemElementModel>();
      let subSystemFilter = this.subSystemsList.find(itemList => itemList.id == subsystem
        || itemList.name == subsystem);
      if(!this.utilities.isNullOrUndefined(subSystemFilter)) {
        let subsystemElement= new SubsystemElementModel();
        subsystemElement.elementId=this.elementsToCreate[position].id;
        subsystemElement.subSystemId=subSystemFilter.id;
        subsystemElement.element=JSON.parse(JSON.stringify(this.elementsToCreate[position]));
        subsystemElement.subsystem=subSystemFilter;      
        subsystemElement.subsystem.sioSubsystemElements=new Array<SubsystemElementModel>();
        this.subsystemsElement.push(subsystemElement);
        this.elementsToCreate[position].sioSubsystemElements = this.subsystemsElement;
      }
      errorInFile = posibleErrors[1];
      resolve({position: position, parameter: "SubSystem", message: errorInFile, elementName: this.elementsToCreate[position].name});
    }); 
  }

  ShowAlert(message: any)
  {
    this.MessageErrorOrSuccessAlert(message, "warning", "", "text");
  }

  showModalSettingSAEB(){
    this.modalSettingSaeb.selectedElement = this.selectedEventsElements[0];    
    this.modalSettingSaeb.mode = "Add";
    this.modalSettingSaeb.showModal();
  }

  showModalSettingSAEBInEditMode(){
    this.modalSettingSaeb.selectedElement = this.selectedEventsElements[0];    
    this.modalSettingSaeb.mode = "Edit";
    this.modalSettingSaeb.showModal();
  }

  showModalSettingSAEBInViewMode(){
    this.modalSettingSaeb.selectedElement = this.selectedEventsElements[0];   
    this.modalSettingSaeb.mode = "View";
    this.modalSettingSaeb.showModal();
  }

  settingSaebEdited(eventData){
    this.elementSettingSaeb = eventData;
  }
}
