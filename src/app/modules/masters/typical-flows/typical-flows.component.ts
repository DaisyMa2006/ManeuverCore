import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { GridComponent, RowSelectEventArgs } from '@syncfusion/ej2-angular-grids';
import { TypeValuesModel } from 'src/app/model/type-values.model';
import { TypicalFlowElementModel } from 'src/app/model/typicalflow-element.model';
import { TooltipComponent } from '@syncfusion/ej2-angular-popups';
// Services
import { TypeValuesService } from '../../../api/services/sio/type-values.service';
import { TypicalFlowService } from '../../../api/services/sio/typical-flow.service';
import { isNullOrUndefined } from 'util';
import { TypicalFlowsModel } from 'src/app/model/TypicalFlows.model';
import { Router } from '@angular/router';
import Utilities from 'src/app/utils/utilities';
import { SioNotification } from 'src/app/shared/interface/notification.interface';
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';
import { AuthenticationService } from 'src/app/auth/authentication.service';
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
  validated: any[];

  constructor(private typeValuesService: TypeValuesService,
    public typicalFlowService: TypicalFlowService,
    private sioAlertService: SioAlertService,
    private auth: AuthenticationService,
    private router: Router
  ) { }

  ngOnInit() {
    //filter settings grid elements
    this.filterSettings = { mode: 'Immediate', immediateModeDelay: 500 };
    // Get Master of Types Typical Flows
    this.typeValuesService.getbytype('Tipos de Maniobras típicas').
      then((data) => {
        this.typicalFlowTypes = data;
      })
      .catch((error) => {
        this.userMessages('error', this.utilities.parseMessageServerInMessageUser(error));
      });
    this.validated = this.auth.objectPermissions();
  }

  ngAfterViewInit() {
    this.getElementsTypicalFlow();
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
}
