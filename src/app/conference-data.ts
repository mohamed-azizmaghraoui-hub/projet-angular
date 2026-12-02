import { Injectable } from '@angular/core';

export interface Conference {
  id: number;
  title: string;
  description: string;
  date: Date;
  place: string;
  maxParticipants: number;
  nbParticipants: number;
}

@Injectable({ providedIn: 'root' })
export class ConferenceData {

  conferences: Conference[] = [
    {
      id: 1,
      title: 'Angular 21',
      description: 'Introduction au développement avec Angular',
      date: new Date('2026-12-10'),
      place: 'Tunis',
      maxParticipants: 50,
      nbParticipants: 35
    },
    {
      id: 2,
      title: 'Intelligence artificielle',
      description: 'Découverte de l’intelligence artificielle',
      date: new Date('2026-12-15'),
      place: 'Sousse',
      maxParticipants: 30,
      nbParticipants: 25
    },
    {
      id: 3,
      title: 'Développement Web',
      description: 'Les technologies modernes du Web',
      date: new Date('2026-12-20'),
      place: 'Sfax',
      maxParticipants: 40,
      nbParticipants: 40
    }
  ];

  getById(id: number): Conference | undefined {
    return this.conferences.find(c => c.id === id);
  }

  sInscrire(id: number): boolean {
    const conference = this.getById(id);
    if (conference && conference.nbParticipants < conference.maxParticipants) {
      conference.nbParticipants++;
      return true;
    }
    return false;
  }
}