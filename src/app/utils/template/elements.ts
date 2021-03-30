import { ActionsModel } from '../../model/Actions.model';

declare var require: any;
var _ = require('lodash');

export default class ElementsUtil {

    getIdsElments(data) {
        let elements: Array<string> = []
        data.forEach(item => {
            elements.push(item.elementId);
        });
        return elements;
    }

    channgeKeysElements(data) {
        return data.map((o) => {
            return Object.assign({
                elementId: o.item1,
                matrixId: o.item2,
                actionTypeId: o.item3
            }, _.omit(o, 'item1', 'item2', 'item3'));
        });
    }

    filterElementsById(db: any, elemt: any) {
        const merge = _.map(elemt, (item) => {
            return _.extend(item, _.find(db, { id: item.elementId }));
        });
        merge.forEach(element => { element.value = element.name; });
        return merge;
    }


    getElementsByActionTypeId(elements:Array<any>,id){
        return new Promise((resolve)=>{
            let elementsByIdAction=elements.filter(item=>item.nextAction!=undefined).filter(item=>item.nextAction.id==id);
            resolve(elementsByIdAction);
        })
    }
}