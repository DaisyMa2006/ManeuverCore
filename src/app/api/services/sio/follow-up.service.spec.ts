import { TestBed } from '@angular/core/testing';
import { HttpTestingController, HttpClientTestingModule } from '@angular/common/http/testing';
import { FollowUpService } from './follow-up.service';

describe('FollowUpService', () => {
  let service: FollowUpService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [FollowUpService]
    });
    service = TestBed.inject(FollowUpService);
    httpMock = TestBed.inject(HttpTestingController);
  });
  afterEach(() => {
    httpMock.verify();
  });
  it('should be created', () => {
    expect(service).toBeTruthy();
  });


  it('should return the follow-up CNO', () => {
    const followUpRequest = { id: 1, name: 'test' };
    const expectedResponse = { id: 1, name: 'test', status: 'active' };

    service.getFollowUpCno(followUpRequest).subscribe(response => {
      expect(response).toEqual(expectedResponse);
    });

    const req = httpMock.expectOne('FollowUpCno/getFollowUpCno');
    expect(req.request.method).toEqual('POST');
    expect(req.request.body).toEqual(followUpRequest);

    req.flush(expectedResponse);
  });
});
