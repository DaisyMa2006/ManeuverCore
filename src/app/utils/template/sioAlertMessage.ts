import { SioNotification } from "src/app/shared/interface/notification.interface";
import { SioAlertService } from 'src/app/shared/services/sio-alerts.service';

export default class sioAlertMessage{

  constructor(private sioAlertService:SioAlertService) {}

  userMessages(type, message) {​​​​
    let notifications: SioNotification = new SioNotification();
    notifications.Message = message;
    notifications.Type = type;
    this.sioAlertService.notifications(notifications);
  }
}
