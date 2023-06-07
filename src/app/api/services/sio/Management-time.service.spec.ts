import { TestBed } from '@angular/core/testing';

import { ManagementTimeService } from './management-time.service';

describe('ManagementTimeService', () => {
  let service: ManagementTimeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ManagementTimeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
