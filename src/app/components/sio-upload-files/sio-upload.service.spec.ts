import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { SioUploadService } from './sio-upload.service';

describe('SioUploadService', () => {
  let service: SioUploadService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [SioUploadService]
    });
    service = TestBed.inject(SioUploadService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('removeFiles', () => {
    it('should send a POST request to the server with the given files', () => {
      const files = [{name: 'file1'}, {name: 'file2'}];
      const response = 'success';
      service.removeFiles(files).then(result => expect(result).toBe(response));

      const req = httpTestingController.expectOne('files/RemoveFilesByName');
      expect(req.request.method).toEqual('POST');
      expect(req.request.body).toEqual(files);

      req.flush(response);
    });


  });
});