import { ActionsModel } from '../../model/Actions.model'
import { TypeValueModel } from '../../model/TypeValue'
import { TypeModel } from '../../model/type.model'
import { ElementControllerService } from '../../db/controller/element.controller.service'
import { Item } from '@syncfusion/ej2-navigations';
import { environment } from '../../../environments/environment';
import { Guid } from "guid-typescript"
import { isNullOrUndefined } from 'util';
import { promise } from 'protractor';

export default class ShowHideOptionsUtil {
    public id: Guid;
    constructor() {}

    validateStateButtonShowOptions(actions){
        let additionalFieldsStatus = this.additionalFieldIsShowed(actions);
        let optionsStatus = this.optionIsShowed(actions)
        let value = (additionalFieldsStatus || optionsStatus) == true ? true : false
        return value
    }

    optionIsShowed(actions){
        let res = 0;
        res = actions.filter(item => item.optionsAreVisible == true).length;
        return res == 0 ? false : true;
    }

    additionalFieldIsShowed(actions){
        let res = 0;
        res = actions.filter(item => item.aditionalFieldIsVisible == true).length;
        return res == 0 ? false : true;
    }
}