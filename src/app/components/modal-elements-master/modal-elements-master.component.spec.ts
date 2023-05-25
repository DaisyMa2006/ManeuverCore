import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ModalElementsMasterComponent} from './modal-elements-master.component';
import {DialogComponent} from '@syncfusion/ej2-angular-popups';
import {FilterEventArgs} from '@syncfusion/ej2-angular-grids';
import {elementsMock} from '@mocks/elementsMock';

describe('ModalElementsMasterComponent', () => {
  let component: ModalElementsMasterComponent;
  let fixture: ComponentFixture<ModalElementsMasterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        ModalElementsMasterComponent,
        DialogComponent
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {

    fixture = TestBed.createComponent(ModalElementsMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('show modal component', () => {
    spyOn(component.modalElements, 'show');
    const elementsSeledted = [{
      elementId: 1221245454
    }];
    component.showModal(elementsSeledted, []);
  });

  it('show close modal', () => {
    const childComponent = jasmine.createSpyObj('GridComponent', ['pageSettings', 'currentViewData', 'clearSelection', 'clearFiltering']);
    component.grid = childComponent;
    spyOn(component.modalElements, 'hide');
    component.closeModal();
    expect(component.modalElements.hide).toHaveBeenCalled();
  });

  it('should complete action actionComplete', () => {
    const childComponent = jasmine.createSpyObj('GridComponent', ['currentViewData']);
    component.grid = childComponent;
    component.grid.pageSettings = {currentPage: 1};
    const args = {
      requestType: 'filtering'
    } as FilterEventArgs;
    component.actionComplete(args);
  });

  it('should complete action actionComplete', () => {
    const childComponent = jasmine.createSpyObj('GridComponent', ['currentViewData']);
    component.grid = childComponent;
    component.grid.pageSettings = {currentPage: 1};
    const args = {
      requestType: 'paging'
    } as FilterEventArgs;
    component.actionComplete(args);
  });
  it('should update tooltip content when target contains "icono-in-grid"', () => {
    // Arrange
    const target = document.createElement('div');
    target.classList.add('icono-in-grid-content-item-data-view');
    target.innerHTML = '<svg><!--...--></svg>';

    const args = {target};

    // Act
    component.mouseover(args);

    // Assert
    expect(component.tooltip).not.toBeNull();
  });
  it('rowSelectedOrDeselected sets elementsSelected to an empty array if no records are selected', () => {
    component.grid = jasmine.createSpyObj('GridComponent', ['getSelectedRecords']);
    component.grid.getSelectedRecords = () => {
      return elementsMock.slice();
    };
    component.grid.pageSettings = {currentPage: 1};
    component.rowSelectedOrDeselected();
    expect(component.elementsSelected.length).toBeGreaterThan(0);
  });
  it('should set operator to "contains" for all columns except "typeId" when request type is "filtering" and current filtering column is not null', () => {
    const args = {
      requestType: 'filtering',
      currentFilteringColumn: 'current',
      columns: [
        {
          operator: '',
          field: 'typeId'
        }
      ]
    };
    component.begin(args);
    expect(args.columns[0].operator).toEqual('startswith');
  });
  it('Should test addElement when the elementsAsociated has elements into array', () => {
    component.grid = jasmine.createSpyObj('GridComponent', ['pageSettings', 'getSelectedRecords', 'clearSelection','clearFiltering']);
    component.pageSettings = {};
    component.elementAsociated = elementsMock.slice(0, 1);
    component.elementsSelected = elementsMock.slice(1);
    spyOn(component.addingElements, 'emit');
    component.addElement();
    expect(component.addingElements.emit).toHaveBeenCalled();
  });
});
