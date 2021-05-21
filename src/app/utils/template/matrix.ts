import { ActionsModel } from '../../model/Actions.model'
import { filter } from 'lodash'

export default class MatrixUtil {

    separateMatricesinArray(data,ids){
        return new Promise((resolve)=>{
            let matrices:Array<any>=[];
            ids.forEach((id)=>{
                let matrix=filter(data,item=>item.dependencyGroup.id==id)
                matrices=[...matrices,matrix]
            });

            resolve(matrices);
        })
    }
}