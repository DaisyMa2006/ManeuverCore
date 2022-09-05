import { HttpClient, HttpClientModule, HttpHandler } from '@angular/common/http';
import { HttpTestingController } from '@angular/common/http/testing';
import { getTestBed, TestBed } from '@angular/core/testing';

import { SioUploadService } from './sio-upload.service';

describe('SioUploadService', () => {
  let service: SioUploadService;
  let injector: TestBed;
  let httpMock: HttpTestingController  

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [],
      imports: [
        HttpClientModule      
      ],
      providers: [HttpClient,  HttpClientModule, HttpTestingController, HttpHandler]
    })
    service = TestBed.get(SioUploadService);
    injector = getTestBed();
    httpMock = injector.get(HttpTestingController)
  });

  it('should be removeFiles', () => {
    const service: SioUploadService = TestBed.get(SioUploadService);
    service.removeFiles([]);
    expect(service).toBeTruthy();
  });
});
