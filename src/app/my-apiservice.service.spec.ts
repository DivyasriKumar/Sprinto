import { TestBed } from '@angular/core/testing';

import { MyAPIServiceService } from './my-apiservice.service';

describe('MyAPIServiceService', () => {
  let service: MyAPIServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MyAPIServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
