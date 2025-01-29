import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import {environment} from '../../environments/environment';
import { AuthenticationService } from '@auth/authentication.service';

@Injectable({
  providedIn: 'root'
})
export class SignalRService {
  private hubConnection: signalR.HubConnection;
  private message: string;

  constructor(private authenticationService: AuthenticationService,
    ) {    
    }
  
  public startConnection(): Promise<any> {

    return new Promise((resolve, reject) => {
      const token = this.authenticationService.token();
      this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl(environment.urlSignalRManeuver,{
        skipNegotiation: true,
        transport: signalR.HttpTransportType.WebSockets,
        accessTokenFactory: async () => { return this.authenticationService.token().toString()}
      })
      .withAutomaticReconnect([0, 2000, 10000, 20000, null])
      .configureLogging(signalR.LogLevel.Information)
      .build();

      this.hubConnection
      .start()
      .then(() => {
        resolve('ok');
        }) 
      .catch(err => {
        reject(err);
      });

      this.hubConnection.onreconnecting((error) => {
        this.message = 'Se ha perdido la conexión con el Servidor. Intentando Reconectar... ';
        console.debug(this.message + error);
        // this.disableUi(true);
      });

      this.hubConnection.onclose((error) => {
        this.message = 'Se ha perdido la conexión con el Servidor. ';
        console.debug(this.message);
        this.disableUi(true);
      });

      this.hubConnection.onreconnected((connectionId) => {
        this.message = 'Conexión reestablecida! ';
        console.debug(this.message + ' Con Id: ' + connectionId);
        this.disableUi(false);
      });

    });
  }

  broadCastListener(method, callback, component) {
    this.hubConnection.on(method, (result) => {
      callback.apply(component, new Array(result));
    });
  }

  disableUi(show: boolean) {
    document.getElementById('reconnect-modal').style.display =  show ? 'block' : 'none';
    document.getElementById('reconnect-modal-message').innerText = this.message;
}
}
