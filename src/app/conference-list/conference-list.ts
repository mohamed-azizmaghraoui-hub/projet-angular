import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ConferenceDetails } from '../conference-details/conference-details';
import { ConferenceData, Conference } from '../conference-data';

@Component({
  selector: 'app-conference-list',
  imports: [CommonModule, FormsModule, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css'
})
export class ConferenceList {

  private router = inject(Router);
  private data = inject(ConferenceData);

  // Barre de recherche
  searchText: string = '';

  // Conférence sélectionnée (envoyée au composant fils)
  selectedConference: Conference | null = null;

  // Liste des conférences (fournie par le service)
  conferences: Conference[] = this.data.conferences;

  // Rechercher les conférences par titre
  get conferencesFiltrees(): Conference[] {
    return this.conferences.filter(conference =>
      conference.title.toLowerCase().includes(
        this.searchText.trim().toLowerCase()
      )
    );
  }

  placesRestantes(conference: Conference): number {
    return conference.maxParticipants - conference.nbParticipants;
  }

  // Appelée au clic sur une carte de la liste
  selectConference(conference: Conference): void {
    this.selectedConference = conference;
  }

  // Appelée quand le fils émet l'événement (inscription) :
  // on navigue vers la route paramétrée /inscription/:id
  onInscription(conference: Conference): void {
    this.router.navigate(['/inscription', conference.id]);
  }

}