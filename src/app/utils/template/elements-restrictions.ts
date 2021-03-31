import {ElementActionTypeControllerService} from '../../db/controller/elementactiontype.controller.service'
export default class ElementsRestrictionsUtil {
    elementActionTypeControllerService:ElementActionTypeControllerService
    constructor(elementActionTypeControllerService:ElementActionTypeControllerService){
        this.elementActionTypeControllerService=elementActionTypeControllerService;
    }
    
    getActionByIdElement(id,type):Promise<any>{
        return new Promise((resolve)=>{
            this.elementActionTypeControllerService.getElementByElementIdType(id,type)
            .then((data)=>{
                resolve(data);
            });
        });
    }

    getActionByElementType(id,type):Promise<any>{
        return new Promise((resolve)=>{
            this.elementActionTypeControllerService.getActionByElementType(id)
            .then((data)=>{
                resolve(data);
            });
        });
    }

    getActionByElementTypeByActionTypeId(id):Promise<any>{
        return new Promise((resolve)=>{
            this.elementActionTypeControllerService.getActionByElementTypeByActionId(id)
            .then((data)=>{
                resolve(data);
            });
        });
    }
    
}