import { Component, OnInit, Input } from '@angular/core';
import { SessionStorageService } from '../../api/services/session-storage.service'
import { UserModel } from 'src/app/model/user.model';
import { environment } from 'src/environments/environment';
import { UserServiceEvent } from 'src/app/events/user.service.Event';

@Component({
  selector: 'connecteduser',
  templateUrl: './connecteduser.component.html',
  styleUrls: ['./connecteduser.component.css']
})
export class ConnecteduserComponent implements OnInit {

  constructor(
    private userServiceEvent: UserServiceEvent,
    private sessionStorageService:SessionStorageService) { }

  @Input()
  company: string; 
  isOnline: boolean;
  isCND: boolean;
  connectedUsers: Array<UserModel> = [];  

  ngOnInit() {
    this.isCND = this.company == environment.xmId;
    this.userServiceEvent.onUpdateConnectedUsers.subscribe({
      next: (connectedUsers: Array<UserModel>) => {
        this.connectedUsers = connectedUsers;
        this.updateUserStatus();
      }
    });
  }

  updateUserStatus(){
    this.isOnline = this.connectedUsers.findIndex(u => u.company === this.company) !== -1;
  }

}
