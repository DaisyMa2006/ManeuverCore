import { Guid } from "guid-typescript"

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