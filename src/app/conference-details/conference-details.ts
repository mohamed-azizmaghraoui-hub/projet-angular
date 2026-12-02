import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Conference {
  id: number;
  title: string;
  description: string;
  date: Date;
  place: string;
  maxParticipants: number;
  nbParticipants: number;
}

@Component({
  selector: 'app-conference-details',
  imports: [CommonModule],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css'
})
export class ConferenceDetails {

  @Input() conference: Conference | null = null;

  @Output() inscription = new EventEmitter<Conference>();

  get placesRestantes(): number {
    return this.conference
      ? this.conference.maxParticipants - this.conference.nbParticipants
      : 0;
  }

  sInscrire(): void {
    if (this.conference && this.placesRestantes > 0) {
      this.inscription.emit(this.conference);
    }
  }
}