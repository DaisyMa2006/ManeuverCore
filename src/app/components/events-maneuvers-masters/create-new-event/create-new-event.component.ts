import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { EventsService } from '@services/sio/events.service';
import { LoadingScreenService } from '@services/sio/loading-screen.service';
import { DialogComponent } from '@syncfusion/ej2-angular-popups';
import utils from '@utils/utils';
import Utilities from 'src/app/utils/utilities';
import { EventManeuverServiceEvent } from 'src/app/events/events-maneuver.service.Event';
import { isNullOrUndefined } from '@syncfusion/ej2-base';

@Component({
  selector: 'create-new-event',
  templateUrl: './create-new-event.component.html',
  styleUrls: ['./create-new-event.component.scss']
})
export class CreateNewEventComponent implements OnInit {
  @Input() allElements: Array<any> = [];
	/**Modal TS*/
  @ViewChild('newEventModal') public $newEventModal: DialogComponent;
  public widthModalCopyConsigment = '55%';
  public animationSettingsCopyConsigments = { effect: 'None' };
  public showCloseIconCopyConsigment = true;
  public position: object = { X: 'center', Y: 'top' };
  public isModalCopyConsigment: boolean = true;
  public titleModal = 'Nuevo Evento';
  /**Globals */
  utils = new utils();
  utilities = new Utilities();
  date = this.utils.convertDate(new Date());
  searchElements: any;
  listFilteredElements: any[];
  constructor(private loadingScreenService: LoadingScreenService,
              private eventManerversControllerService: EventsService,
              private eventManeuverServiceEvent: EventManeuverServiceEvent,) { }

  ngOnInit(): void {
  }

  showModal(){
    this.$newEventModal.show();
  }

  closeModal(){
    this.$newEventModal.hide();
  }

  validateForm(){

  }

  onChangeDate(event) {

  }

  descriptionHandler(event) {
  }

  onChangeSelectElement(event){

  }

  inputChange(event) {
    if (isNullOrUndefined(event.value) || event.value == '') {
      this.searchElements = event.value;
      return;
    }
    this.searchElements = event.value.toUpperCase();
  }

  searchContentElement() {
    this.loadingScreenService.startLoading();
    if (isNullOrUndefined(this.searchElements) || this.searchElements == ''){
      this.listFilteredElements = [...this.allElements];
      setTimeout(() => { this.loadingScreenService.stopLoading(); }, 1000);
      return
    }
    const arraySearchStrings = this.searchElements.split('%');
    let elementsFilter = [...this.allElements];
    arraySearchStrings.forEach(stringSearch => {elementsFilter = elementsFilter.filter(ef => ef.name.includes(stringSearch));});
    this.listFilteredElements = elementsFilter;
    setTimeout(() => { this.loadingScreenService.stopLoading(); }, 1000);
  }

}
