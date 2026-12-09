import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { ConferenceService } from './conference.service';

describe('ConferenceService', () => {
  let service: ConferenceService;
  let httpController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ConferenceService);
    httpController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpController.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get all conferences from the API', () => {
    service.getAll().subscribe(conferences => {
      expect(conferences).toEqual([]);
    });

    const request = httpController.expectOne('http://localhost:3000/conferences');
    expect(request.request.method).toBe('GET');
    request.flush([]);
  });

  it('should add a conference through the API', () => {
    const conference = {
      title: 'Conférence test',
      description: 'Description test',
      date: '2026-12-10',
      place: 'Tunis',
      maxParticipants: 20,
    };

    service.add(conference).subscribe();

    const request = httpController.expectOne('http://localhost:3000/conferences');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ ...conference, nbParticipants: 0 });
    request.flush({ ...conference, id: 4, nbParticipants: 0 });
  });
});
