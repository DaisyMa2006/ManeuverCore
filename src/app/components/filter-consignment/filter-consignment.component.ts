import { Component, OnInit,Input,Output,EventEmitter } from '@angular/core';
import { Accordion } from '@syncfusion/ej2-navigations';

import { enableRipple } from '@syncfusion/ej2-base';
import {environment} from '../../../environments/environment'
import Utils from '../../utils/utils'

import {TypeValuesService} from '../../api/services/sio/type-values.service'
import {ElementsService} from '../../api/services/sio/elements.service'


enableRipple(true);

@Component({
  selector: 'filter-consignment',
  templateUrl: './filter-consignment.component.html',
  styleUrls: ['./filter-consignment.component.css']
})
export class FilterConsignmentComponent implements OnInit {

  @Output() valueChange = new EventEmitter();

  companies
  states
  entryType
  color
  personalizations

  @Input() companiesValue
  @Input() statusValue
  @Input() typeValue
  @Input() colorValue 

  filter:any={
    company:null,
    state:null,
    entryType:null,
    personalization:null,
    color:null,
    date:null
  }

  utils= new Utils();
  constructor(private typeValuesService:TypeValuesService,
              private elementsService:ElementsService) { }

  filterAccordion: Accordion = new Accordion({
    items: [
        { header: 'Filtros..', iconCss: 'e-athletics e-acrdn-icons', content: '#filter', expanded: false },
    ]
  });



  ngOnInit() {
    this.filterAccordion.appendTo('#acordion-filter');
    this.elementsService.getCompanies()
    .then((data)=>{
      this.companies=data;

    });

    this.typeValuesService.gettypes(environment.type_values.stateNow)
    .then((data)=>{
      this.states=data;
    });

    this.typeValuesService.gettypes(environment.type_values.entryType)
    .then((data)=>{
      this.entryType=data;
    });

    // this.typeValuesService.getbytype(environment.type_values.Personalization)
    // .then((data)=>{
    //   this.personalizations=data;
    // });

    this.typeValuesService.gettypes(environment.type_values.color)
    .then((data)=>{
      this.color=data;
    });
  }

  changeCompany(event){
    this.filter.company=event.itemData;
    this.valueChange.emit(this.filter);
  }

  changeState(event){
    this.filter.state=event.itemData;
    this.valueChange.emit(this.filter);
  }

  changeEntryType(event){
    this.filter.entryType=event.itemData;
    this.valueChange.emit(this.filter);
  }

  changePersonalization(event){
    this.filter.personalization=event.itemData;
    this.valueChange.emit(this.filter);
  }
  changeColor(event){
    this.filter.color=event.itemData;
    this.valueChange.emit(this.filter);
  } 
  changePadre(event){
    this.filter.state = event; 
    this.valueChange.emit(this.filter);
  } 
}
 