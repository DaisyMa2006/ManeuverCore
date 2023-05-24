import {TestBed} from '@angular/core/testing';
import {HttpClientTestingModule, HttpTestingController} from '@angular/common/http/testing';
import {FollowUpService} from './follow-up.service';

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
    const followUpRequest = [{id: 1, name: 'test'}];
    const expectedResponse = [{id: 1, name: 'test', status: 'active'}];

    service.getFollowUpCno(followUpRequest).subscribe(response => {
      expect(response).toBeTruthy();
    });

    const req = httpMock.expectOne('FollowUpCno/getFollowUpCno');
    expect(req.request.method).toEqual('POST');
    expect(req.request.body).toEqual(followUpRequest);

    req.flush(expectedResponse);
  });
  it('should return the follow-up CNO when is create', () => {
    const followUpRequest = [{id: 1, name: 'test'}];
    const expectedResponse = [{id: 1, name: 'test', status: 'active'}];

    service.createFollowUpCno(followUpRequest).subscribe(response => {
      expect(response).toBeTruthy();
    });

    const req = httpMock.expectOne(`FollowUpCno/createFollowUpCno`);
    expect(req.request.method).toEqual('POST');
    expect(req.request.body).toEqual(followUpRequest);

    req.flush(expectedResponse);
  });
  it('should return the follow-up CNO when is update', () => {
    const stringId = '45421245454514';
    const followUpRequest = [{id: 1, name: 'test'}];
    const expectedResponse = [{id: 1, name: 'test', status: 'active'}];

    service.putFollowyCno(stringId, followUpRequest).subscribe(response => {
      expect(response).toBeTruthy();
    });

    const req = httpMock.expectOne(`FollowUpCno/UpdateFollowUp/${stringId}`);
    expect(req.request.method).toEqual('PUT');
    expect(req.request.body).toEqual(followUpRequest);

    req.flush(expectedResponse);
  });
  it('should return follow Get by id string', () => {
    const expectedResponse = [{id: 1, name: 'test', status: 'active'}];
    const idString = '12121235';
    service.getEventByParentId(idString).subscribe(response => {
      expect(response).toBeTruthy();
    });

    const req = httpMock.expectOne(`FollowUpCno/GetFollowUpByParentId/${idString}`);
    expect(req.request.method).toEqual('GET');

    req.flush(expectedResponse);
  });

  it('should return true is delete', () => {
    const followUpRequest = ['1121212'];
    const expectedResponse = true;
    service.deleteFolloUpCno(followUpRequest).subscribe(response => {
      expect(response).toBeTruthy();
    });
    const req = httpMock.expectOne(`FollowUpCno/DeleteFollowUpCno?idsDelete=${followUpRequest[0]}`);
    expect(req.request.params).not.toBeNull(followUpRequest);
    expect(req.request.method).toEqual('DELETE');
  });
});
