import { ActionsModel } from '../../model/Actions.model';
import { TypicalsActionsModel } from 'src/app/model/TypicalActions.model';
import { environment } from '../../../environments/environment';
import _ from 'lodash'

export enum KEY_CODE {
  UP_ARROW = 38,
  DOWN_ARROW = 40,
  SHIFT = 16
}

let lastActionSelected;

export default class EditUtil {
  valueChangeDataAction(actions): Promise<any> {
    return new Promise((resolve) => {
      actions.forEach((action, index) => {
        if (action.instructionTime == null || action.instructionTime == undefined)
          action.blockTimes.instruction.time = false
        else
          action.blockTimes.instruction.time = true

        if (action.instructionTimeChecked == null || action.instructionTimeChecked == undefined)
          action.blockTimes.instruction.checked = false
        else
          action.blockTimes.instruction.checked = true

        // if(action.blockTimes.instruction.time==true && action.blockTimes.instruction.checked==true )
        //     action.blockTimes.instruction.enable=tr
      });

      resolve(actions)
    });
  }

  blockTimesOrder(actions: Array<ActionsModel>) {
    if (actions != undefined) {
      _.map(actions, (actions: ActionsModel) => { actions.blockTime = true; })
      for (let index = 0; index < actions.length; index++) {
        const action = actions[index];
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
    return actions;
  }

  blockTimesOrderTypicalFlows(actions: Array<TypicalsActionsModel>) {
    if (actions != undefined) {
      _.map(actions, (actions: TypicalsActionsModel) => { actions.blockTime = true; })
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

  pressKeytoSelectAction(actionsSelected,actions, event){
    let lastAction = actionsSelected[actionsSelected.length-1].index;
    let firstAction = actionsSelected[0].index;

    if (event.shiftKey && event.keyCode == KEY_CODE.DOWN_ARROW) {
      lastActionSelected = lastActionSelected == undefined ? (lastAction+1) : lastActionSelected;
      if(lastActionSelected <= firstAction ){
        lastActionSelected = lastActionSelected > actions.length-1 ? actions.length-1 : lastActionSelected;
        actions[lastActionSelected].selected = !actions[lastActionSelected].selected;
      }
      else{
        lastAction = lastAction+1
        lastAction = lastAction > actions.length-1 ? actions.length-1 : lastAction;
        actions[lastAction].selected = !actions[lastAction].selected;
      }
      lastActionSelected = lastActionSelected <= firstAction ? lastActionSelected+1 : lastAction;
    }

    else if(event.shiftKey && event.keyCode == KEY_CODE.UP_ARROW){
      lastActionSelected =  lastActionSelected == undefined ? (firstAction-1): lastActionSelected;
      switch(true){
        case (lastActionSelected < firstAction):
          lastActionSelected = lastActionSelected < 0 ? 0 : lastActionSelected;
          actions[lastActionSelected].selected = !actions[lastActionSelected].selected;
          break;
        case (lastActionSelected == lastAction):
          lastAction =  lastAction < 0 ? 0 : lastAction;
          actions[lastAction].selected = !actions[lastAction].selected;
          lastAction = lastAction-1;
          break;
        default:
          firstAction = firstAction-1;
          firstAction = firstAction < 0 ? 0 : firstAction;
          actions[firstAction].selected = !actions[firstAction].selected; 
          break;
      }
      lastActionSelected = lastActionSelected < firstAction ? (lastAction - 1) : ((lastActionSelected == (lastAction+1)) ? lastAction : firstAction);
    }
    lastActionSelected = actions.filter(item => item.selected).length > 0 ? lastActionSelected : undefined;
    return actions;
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