import { TestBed } from '@angular/core/testing';

import { SessionServiceTs } from '../../services/session.service.ts.js';

describe('SessionServiceTs', () => {
  let service: SessionServiceTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SessionServiceTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
