import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { GridComponent } from '@syncfusion/ej2-angular-grids';
import { ToolbarItems } from '@syncfusion/ej2-grids';
import { ItemModel } from '@syncfusion/ej2-angular-navigations';
import { TypeValuesModel } from 'src/app/model/type-values.model';
import { TypicalFlowElementModel } from 'src/app/model/typicalflow-element.model';
import { TooltipComponent } from '@syncfusion/ej2-angular-popups';
// Services
import { TypicalFlowService } from '../../../api/services/sio/typical-flow.service';
import { isNullOrUndefined } from 'util';
import { TypicalFlowsModel } from 'src/app/model/TypicalFlows.model';
import { Router } from '@angular/router';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { AuthenticationService } from 'src/app/auth/authentication.service';
import { TypeValuesControllerService } from 'src/app/db/controller/typevalues.controller.service';
import { ModalBulkUploadElementsComponent } from '@components/modal-bulk-upload-elements/modal-bulk-upload-elements.component';
import { LoadingScreenService } from 'src/app/api/services/sio/loading-screen.service';
import { ErrorElementFileModel } from 'src/app/model/error-element-file.model';
import { ElementModel } from 'src/app/model/element.model';
import { SioAlertModel } from '@shared/model/sio-alert.model';
import { Guid } from 'guid-typescript';
import { environment } from 'src/environments/environment';
import { ElementsService } from 'src/app/api/services/sio/elements.service';
import { CompanyModel } from '@models/company.model';
import { SubstationModel } from '@models/substationModel';
import { ElementControllerService } from 'src/app/db/controller/element.controller.service';
import { ManeuversService } from 'src/app/api/services/sio/maneuvers.service';
import { SubareaModel } from '@models/SubArea.model';
import * as XLSX from 'xlsx';
@Component({
  selector: 'app-typical-flow',
  templateUrl: './typical-flows.component.html',
  styleUrls: ['./typical-flows.component.css']
})
export class TypicalFlowsComponent implements OnInit, AfterViewInit {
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
  validated: any[];

  @ViewChild('modalBulkUploadElements') public modalBulkUploadElements: ModalBulkUploadElementsComponent;

  errorInFile: Array<ErrorElementFileModel> = [];
  elementsToCreate: Array<ElementModel> = [];
  companiesList: Array<CompanyModel> = [];
  substationsList: Array<SubstationModel> = [];
  systemsList2: Array<any> = [];
  subAreaList: Array<SubareaModel> = [];

  constructor(
    public typicalFlowService: TypicalFlowService,
    private sioAlertService: SioAlertService,
    private auth: AuthenticationService,
    private router: Router,
    private typeValuesControllerService: TypeValuesControllerService,
    private loadingScreenService: LoadingScreenService,
    private elementsService: ElementsService,
    private elementControllerService: ElementControllerService,
    private maneuversService: ManeuversService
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
    let buttons = ['btnNewElement'];
    this.toolbar = this.setToolbarGrid(buttons);
    this.loadInitServices();
  }

  ngAfterViewInit() {
    this.getElementsTypicalFlow();
  }

  loadInitServices(){
    this.elementsService.getCompanies().then(data => {
      this.companiesList = data;
      console.log(data);
    });
    this.elementsService.getSubstations().subscribe({
      next: (data: any) => {
        this.substationsList = data;
        this.subAreaList = data;
        console.log(data);
      }
    });

    this.maneuversService.gettypes(environment.type_values.system)
      .then((data) => {
        console.log(data);
        this.systemsList2 = data;
      });
  }

  rowSelectedElements() {
    this.selectedEventsElements = this.gridElements.getSelectedRecords();
    this.refreshGridTypicalTypes();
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
    if (!isNullOrUndefined(this.gridTypicalFlowTypes.renderModule)) { this.gridTypicalFlowTypes.refresh() }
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
          if (!isNullOrUndefined(this.typicalFlow)) {
            if (!isNullOrUndefined(this.typicalFlow.actions)) {
              for (var i = 0; i < this.typicalFlow.actions.length; i++) {
                if (!typicalFlowElement.containsInactiveElementInActions) {
                  typicalFlowElement.containsInactiveElementInActions = this.noActiveElements.findIndex(e => e.id == this.typicalFlow.actions[i].elementId) !== -1;
                  if (typicalFlowElement.containsInactiveElementInActions)
                    break;
                }
              }
            }
          }

          this.typicalFlowsByElement.push(typicalFlowElement);
        });
        if (!isNullOrUndefined(this.gridTypicalFlowTypes.renderModule)) { this.gridTypicalFlowTypes.refresh() }
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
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
    if (args.requestType == "filtering" && !isNullOrUndefined(args.currentFilteringColumn)) {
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
    toolbar = [
    { text: 'Crear elemento SIO', tooltipText: 'Crear elemento SIO', prefixIcon: 'sio-icon ico-agregar', id: 'btnNewElement' },
    ]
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
      for(let i = 1; i < elementsInFile.length; i++) {
        let elementToCreate = new ElementModel();
        elementToCreate.id = Guid.create().toString();
        elementToCreate.consignable = false;
        elementToCreate.penalized = false;
        elementToCreate.maneuverTime = 10;
        this.elementsToCreate.push(elementToCreate);
        for(let j = 0; j < elementsInFile[i].length; j++) {
          promises.push(
            this[environment.methodsForLoadElementFile[j]](elementsInFile[i][j].trim(), i-1)
            .then((objectError) => {
              if(isNullOrUndefined(this.errorInFile[objectError.position])){
                let error = new ErrorElementFileModel();
                error.Element = objectError.message;
                this.errorInFile.push(error);
              }else {
                this.errorInFile[objectError.position][objectError.parameter] = objectError.message;
              }
            })
          );
        }
      }
      Promise.all(promises).then(() => {
        if(!isNullOrUndefined(this.errorInFile.find(itemError => Object.values(itemError).some(itemValue => itemValue != "OK")))) {
          this.loadingScreenService.stopLoading();
          let colsLength: Array<any> = [];
          for(let i = 0; i < this.errorInFile.length; i++) {
            colsLength = this.getColumns(this.errorInFile, i, colsLength);
          };
          this.modalBulkUploadElements.closeModal();
          this.exportExcel({"dataToExport": this.errorInFile, "colsLength": colsLength}, 'CargaElementos_Errores');
        }else {
          this.createDataInFile(this.elementsToCreate);
        }
      });
    }
  }

  createDataInFile(dataInElementFile) {
    let promises = [];
    let hasError = [];
    for(const key in dataInElementFile) {
      promises.push(
        this.createElementsInFile(dataInElementFile[key])
          .then((errorInCreateElements) => {
            hasError = hasError.concat(errorInCreateElements);
          })
      );
    }
  }

  createElementsInFile(elementsToCreate) {
    return new Promise(resolve => {
      let errorInValidation = [];
    });
  }

  getColumns(dataToExport, index, colsCalculated) {
    let keysData = Object.keys(dataToExport[0]);
    let colsLength: Array<any> = colsCalculated;
    keysData.forEach((name, i) => {
      if (index > 0 && !isNullOrUndefined(dataToExport[index][name])) {
        colsLength[i].width = colsLength[i].width < dataToExport[index][name].length ? dataToExport[index][name].length + 2 : colsLength[i].width;
      } else if (index == 0) {
        if (!isNullOrUndefined(dataToExport[index][name])) {
          colsLength.push({ width: dataToExport[index][name].length > name.length ? dataToExport[index][name].length : name.length });
        } else {
          colsLength.push({ width: name.length + 2 });
        }
      }
    });

    return colsLength;
  }

  exportExcel(dataExportObject, nameFile) {
    const wb = XLSX.utils.book_new();
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(dataExportObject.dataToExport);
    ws["!cols"] = dataExportObject.colsLength;
    XLSX.utils.book_append_sheet(wb, ws, nameFile);
    XLSX.writeFile(wb, nameFile + '.xlsx');
  }

  contColumnsInFile(elements) {
    let contColumns = []
    elements.forEach((itemElement, i) => {if(itemElement.length != 12 && itemElement.length != 13 && itemElement.length != 14) contColumns.push(i + 1)});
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
      var elements= this.elementsService.getAllElements();
      let posibleErrors = environment.errorsInElementFileByField.find(itemError => itemError.method == "validateName").errors;
      let errorInFile = posibleErrors[0];
      let exp = new RegExp('^\\w+|[-./]+$');
      if(name == '')
        errorInFile = posibleErrors[2];
      else if(!exp.test(name))
        errorInFile = posibleErrors[1];
      else if(name.length>100)
        errorInFile = posibleErrors[3];
      else
        this.elementsToCreate[position].name=name.toUpperCase();
      resolve({position: position, parameter: "name", message: errorInFile});
    });
  }

  validateSystem(system, position)
  {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInElementFileByField.find(itemError => itemError.method == "validateSystem").errors;
      let systemFilter = environment.systemsList.find(itemList => itemList == system);
      let errorInFile = posibleErrors[0];
      if(!isNullOrUndefined(system)) 
        this.elementsToCreate[position].system = system;
      else {
        errorInFile = system == '' ? posibleErrors[2] : posibleErrors[1];
      }
      resolve({position: position, parameter: "system", message: errorInFile});
    });
  }

  validateEncapsulated(isEncapsulated, position)
  {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInElementFileByField.find(itemError => itemError.method == "validateEncapsulated").errors;
      let errorInFile = posibleErrors[0];
      if(!(isEncapsulated.toUpperCase()=="SI" || isEncapsulated.toUpperCase()=="NO"))
        errorInFile = posibleErrors[1];
      else if(isEncapsulated == "")
        errorInFile = posibleErrors[2];
      else
        this.elementsToCreate[position].encapsulated=(isEncapsulated.toUpperCase()=="SI")? true : false;
        
      resolve({position: position, parameter: "encapsulated", message: errorInFile});
    });
  }

  validateQualityScheme(qualityScheme, position)
  {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInElementFileByField.find(itemError => itemError.method == "validateQualityScheme").errors;
      let qualitySchemeFilter = environment.qualitySchemeList.find(itemList => itemList == qualityScheme);
      let errorInFile = posibleErrors[0];
      if(!isNullOrUndefined(qualityScheme)) 
        this.elementsToCreate[position].qualityScheme = qualityScheme;
      else {
        errorInFile = qualityScheme == '' ? posibleErrors[2] : posibleErrors[1];
      }
      resolve({position: position, parameter: "esquemaCalidad", message: errorInFile});
    });
  }

  validateTypeId(typeId, position)
  {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInElementFileByField.find(itemError => itemError.method == "validateTypeId").errors;
      let typeIdFilter = environment.typeIdList.find(itemList => itemList == typeId);
      let errorInFile = posibleErrors[0];
      if(!isNullOrUndefined(typeIdFilter)) 
      {
        this.elementsToCreate[position].typeId = typeId;
        this.elementsToCreate[position].claseOrig = typeId;
      }
      else {
        errorInFile = typeIdFilter == '' ? posibleErrors[2] : posibleErrors[1];
      }
      resolve({position: position, parameter: "typeId", message: errorInFile});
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
      if(!isNullOrUndefined(nameFilter)) {
        this.elementsToCreate[position].companyId = nameFilter.id;
        this.elementsToCreate[position].companyName = nameFilter.name;
        this.elementsToCreate[position].companyShortName = nameFilter.shorName;
      }else {
        errorInFile = company == '' ? posibleErrors[2] : posibleErrors[1];
      }
      resolve({position: position, parameter: "companySName", message: errorInFile});
    });
  }

  validateSubArea(subArea, position)
  {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInElementFileByField.find(itemError => itemError.method == "validateSubArea").errors;
      let subAreaFilter = this.subAreaList.find(itemList => itemList.subareaId == subArea 
        || "SubArea "+itemList.subareaName == subArea);
      let errorInFile = posibleErrors[0];
      if(!isNullOrUndefined(subAreaFilter)) {
        this.elementsToCreate[position].subAreaId = subAreaFilter.subareaId;
        this.elementsToCreate[position].subareaName = "SubArea " + subAreaFilter.subareaName;
      }else {
        errorInFile = subArea == '' ? posibleErrors[2] : posibleErrors[1];
      }
      resolve({position: position, parameter: "subarea", message: errorInFile});
    });   
  }

  validateArea(area, position)
  {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInElementFileByField.find(itemError => itemError.method == "validateArea").errors;
      let errorInFile = posibleErrors[0];
      resolve({position: position, parameter: "area", message: errorInFile});
    });   
  }

  validateTensionSE(tension, position)
  {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInElementFileByField.find(itemError => itemError.method == "validateTensionSE").errors;
      let errorInFile = posibleErrors[0];
      let exp = new RegExp('^\\d+([.]\d+)?$');
      if(!exp.test(tension))
        errorInFile = posibleErrors[1];
      else if(tension == '')
        errorInFile = posibleErrors[2];
      else
        this.elementsToCreate[position].voltageLevel = tension;
      resolve({position: position, parameter: "TensionSE", message: errorInFile});
    }); 
  }

  validateSubstacion(substation, position )
  {
    return new Promise((resolve) => {
      let posibleErrors = environment.errorsInElementFileByField.find(itemError => itemError.method == "validateSubstacion").errors;
      let substationFilter = this.substationsList.find(itemList => itemList.id == substation
        || itemList.name == substation);
      let errorInFile = posibleErrors[0];
      if(!isNullOrUndefined(substationFilter)) {
        this.elementsToCreate[position].substationid = substationFilter.id;
        this.elementsToCreate[position].substationName = substationFilter.name;
      }else {
        errorInFile = substationFilter == '' ? posibleErrors[2] : posibleErrors[1];
      }
      resolve({position: position, parameter: "substation", message: errorInFile});
    });
  }
}
