import { TestBed } from '@angular/core/testing';

import { ConferenceData } from './conference-data';

describe('ConferenceData', () => {
  let service: ConferenceData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConferenceData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
