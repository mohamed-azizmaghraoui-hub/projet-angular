import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, map, of, switchMap, tap } from 'rxjs';

export interface Conference {
  id: number;
  title: string;
  description: string;
  date: string;
  place: string;
  maxParticipants: number;
  nbParticipants: number;
}

export type NewConference = Omit<Conference, 'id' | 'nbParticipants'>;

@Injectable({ providedIn: 'root' })
export class ConferenceService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/conferences';
  readonly conferences = signal<Conference[]>([]);

  getAll(): Observable<Conference[]> {
    return this.http.get<Conference[]>(this.apiUrl).pipe(
      tap(conferences => this.conferences.set(conferences)),
    );
  }

  getById(id: number): Observable<Conference> {
    return this.http.get<Conference>(`${this.apiUrl}/${id}`);
  }

  add(conference: NewConference): Observable<Conference> {
    return this.http.post<Conference>(this.apiUrl, {
      ...conference,
      nbParticipants: 0,
    }).pipe(
      tap(savedConference => this.conferences.update(conferences => [...conferences, savedConference])),
    );
  }

  sInscrire(id: number): Observable<boolean> {
    return this.getById(id).pipe(
      switchMap(conference => {
        if (conference.nbParticipants >= conference.maxParticipants) {
          return of(false);
        }

        return this.http
          .patch<Conference>(`${this.apiUrl}/${id}`, {
            nbParticipants: conference.nbParticipants + 1,
          })
          .pipe(
            tap(updatedConference => this.conferences.update(conferences =>
              conferences.map(item => item.id === id ? updatedConference : item),
            )),
            map(() => true),
          );
      }),
    );
  }
}
