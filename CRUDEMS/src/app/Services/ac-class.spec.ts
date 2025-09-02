import { TestBed } from '@angular/core/testing';

import { AcClass } from './ac-class';

describe('AcClass', () => {
  let service: AcClass;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AcClass);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
