import { ActionsModel } from '../../model/Actions.model'
import _ from 'lodash'

export default class MatrixUtil {

    separateMatricesinArray(data,ids){
        return new Promise((resolve)=>{
            let matrices:Array<any>=[];
            ids.forEach((id)=>{
                let matrix=_.filter(data,item=>item.dependencyGroup.id==id)
                matrices=[...matrices,matrix]
            });

            resolve(matrices);
        })
    }
}