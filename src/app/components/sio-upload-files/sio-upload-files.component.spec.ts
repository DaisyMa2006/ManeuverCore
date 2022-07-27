import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SioUploadFilesComponent } from './sio-upload-files.component';
import { NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RemovingEventArgs } from '@syncfusion/ej2-inputs';
import { AuthenticationService } from '@auth/authentication.service';
import { HttpClient, HttpClientModule, HttpHandler } from '@angular/common/http';
class AuthenticationServiceStub {
  user(): object {
    return {
      unique_name: '',
      name: '',
      companies: [{ companyId: 2 }],
      roles: [{ roleId: 1 }]
    }
  }

  check(): boolean {
    return false;
  }

  hasUserPermissions() {
    return true;
  }

  token() {
    return "ASDAS";
  }
}

describe('SioUploadFilesComponent', () => {
  let component: SioUploadFilesComponent;
  let fixture: ComponentFixture<SioUploadFilesComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [SioUploadFilesComponent],
      providers: [{ provide: AuthenticationService, useClass: AuthenticationServiceStub }, HttpHandler, HttpClient, HttpClientModule],
      schemas: [NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SioUploadFilesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('Should test clearAll', () => {
    const uploadObjObject = jasmine.createSpyObj('UploaderComponent', ['clearAll']);
    component.uploadObj = uploadObjObject;
    component.clearAll();
    expect(component.uploadObj.clearAll).toHaveBeenCalled()
  });

  it('Should test onUploadSuccess', () => {
    spyOn(component.uploads,'emit');
    const args = {file:{_id:'123'} , operation:'upload', e:{target:{response:JSON.stringify({id:'1',value:'test'})}}} 
    component.onUploadSuccess(args);
    expect(component.uploads.emit).toHaveBeenCalled();
  })

  it('Should test onUploadSuccess not upload', () => {
    spyOn(component.uploads,'emit');
    const args = {file:{_id:'123', delete: false} , operation:'xyz', e:{target:{response:JSON.stringify({id:'1',value:'test'})}}} 
    component.onUploadSuccess(args);
    expect(component.uploads.emit).toHaveBeenCalled();
  })

  it('Should test onFileRemove', () => {
    let args: RemovingEventArgs = {postRawFile:true, cancel:null, customFormData:null, event:null, filesData:[], currentRequest: null};
    spyOn(component.uploads,'emit');
    args['postRawFile'] = false;
    args['filesData'] = [{statusCode:null, name:null, size:null, type:null ,rawFile:null,  status:null, validationMessages:null}];
    args['filesData'][0]['delete'] = false;
    args['currentRequest'] = new XMLHttpRequest;
    args['currentRequest'].open(null, null);
    component.onFileRemove(args, true);
    expect(component.uploads.emit).toHaveBeenCalled();
  })

  it('Should test onFileSelct', () => {
    let args = {filesData:[{_id:'1'},{_id:'2'}]}
    component.configUpload.maximumFilesCount = 1;
    const uploadObjObject = jasmine.createSpyObj('UploaderComponent', ['getFilesData']);
    component.uploadObj = uploadObjObject;
    component.uploadObj.getFilesData = () => []
    component.configUpload['maximumFilesCount'] = -1;
    component.onFileSelect(args);
    expect(component.uploadInputs).not.toBeNull()
  })
});
