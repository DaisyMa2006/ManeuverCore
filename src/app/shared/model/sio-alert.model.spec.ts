import { TestBed } from '@angular/core/testing';
import { SweetAlertType } from 'sweetalert2';
import { SioAlertModel } from './sio-alert.model';

describe('sio-alert', () => {

  beforeEach(() => {});

  it('should initialize component', () => {
      const arg:any = {
            type: "success",
            title: "",
            text: 'test message'
      };
      let sioAlert = new SioAlertModel(arg);
      expect(sioAlert.type).toEqual('success');
      expect(sioAlert.title).toEqual('');
      expect(sioAlert.text).toEqual('test message');
      expect(sioAlert.confirmButtonText).toEqual('Aceptar');
      expect(sioAlert.cancelButtonText).toEqual('Cerrar');
      expect(sioAlert.showCancelButton && sioAlert.showCloseButton).toBeTruthy;
      expect(sioAlert.showConfirmButton).toBeFalsy();
  });

  it('test constructor', () => {
    const arg:any = {
          type: "success",
          title: "",
          text: 'test message',
          html: '<div></div>',
          confirmButtonText: 'confirm button',
          cancelButtonText: 'cancel button',
          showCancelButton: true,
          showConfirmButton: true,
          showCloseButton: true
    };
    let sioAlert = new SioAlertModel(arg);
    expect(sioAlert.html).toEqual(arg.html);
    expect(sioAlert.title).toEqual('');
    expect(sioAlert.text).toEqual('test message');
    expect(sioAlert.confirmButtonText).toEqual('confirm button');
    expect(sioAlert.cancelButtonText).toEqual('cancel button');
    expect(sioAlert.showCancelButton && sioAlert.showCloseButton && sioAlert.showConfirmButton).toBeTruthy;
});
});
