import { TestBed } from '@angular/core/testing';

import { DataSheringService } from './data-shering.service';

describe('DataSheringService', () => {
  let service: DataSheringService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DataSheringService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
