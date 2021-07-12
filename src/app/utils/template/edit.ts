import { ActionsModel } from '../../model/Actions.model';
import { TypicalsActionsModel } from 'src/app/model/TypicalActions.model';
import { environment } from '../../../environments/environment';
import { map } from 'lodash'
import { isNullOrUndefined } from 'util';

export enum KEY_CODE {
  UP_ARROW = 38,
  DOWN_ARROW = 40,
  SHIFT = 16
}

let lastActionSelected;

export default class EditUtil {

  blockTimesOrder(actions: Array<ActionsModel>) {
    if (!isNullOrUndefined(actions) && actions.length > 0) {
      map(actions, (actions: ActionsModel) => { actions.blockTime = true; })
      for (let index = 0; index < actions.length; index++) {
        const action = actions[index];
        if(!isNullOrUndefined(action.actionType)) {
          if (action.actionType.typeId == environment.co || action.actionType.typeId == environment.ms) {
            if (!action.instructionTimeChecked || !action.occurrenceTimeChecked || !action.confirmationTimeChecked) {
              action.blockTime = false;
              break;
            }
          }
          if (action.actionType.typeId == environment.ce || action.actionType.typeId == environment.c) {
            if (!action.occurrenceTimeChecked) {
              action.blockTime = false;
              break;
            }
          }
        }
      }
    }
    return actions;
  }

  blockTimesOrderTypicalFlows(actions: Array<TypicalsActionsModel>) {
    if (actions != undefined) {
      map(actions, (actions: TypicalsActionsModel) => { actions.blockTime = true; })
    }
    return actions;
  }

  setIndexActions(actions: Array<any>) {
    return actions.map((item,i) => {
      item.index = i;
      item.order = i;
      return item;
    })
  }

  lockActionTimes(actions: Array<ActionsModel>, positionActionLocked?){
    if(positionActionLocked != null){
      for (let i = 0; i < positionActionLocked; i++) {
        actions[i].timesLocked = false;
      }
      for (let i = positionActionLocked; i < actions.length; i++) {
        actions[i].timesLocked = true;
      }
    }
    else{
      actions = actions.map(item => {item.timesLocked = false; return item});
    }
    return actions;
  }

  findLockedActionOrder(actions: Array<ActionsModel>){
    let actionLocked = actions.filter(item => item.locked);
    return actionLocked.length != 0? actionLocked[0].order: null;
  }

  elementExistInList(data){
    if(data.itemData == null){return false}
    let found = data.dataSource.findIndex(item => item.value == data.itemData.value);
    return (found != -1);
  }
}