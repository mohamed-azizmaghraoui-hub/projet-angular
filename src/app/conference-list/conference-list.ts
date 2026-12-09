import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ConferenceDetails } from '../conference-details/conference-details';
import { ConferenceService, Conference } from '../services/conference.service';

@Component({
  selector: 'app-conference-list',
  imports: [CommonModule, FormsModule, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css'
})
export class ConferenceList implements OnInit {

  private router = inject(Router);
  private data = inject(ConferenceService);

  // Barre de recherche
  searchText = signal('');

  selectedConference = signal<Conference | null>(null);

  conferences = this.data.conferences;
  loading = signal(true);
  errorMessage = signal('');
  conferencesFiltrees = computed(() => {
    const searchText = this.searchText().trim().toLowerCase();
    return this.conferences().filter(conference =>
      conference.title.toLowerCase().includes(searchText),
    );
  });

  ngOnInit(): void {
    this.data.getAll().subscribe({
      next: () => {
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Impossible de charger les conférences.');
        this.loading.set(false);
      },
    });
  }

  placesRestantes(conference: Conference): number {
    return conference.maxParticipants - conference.nbParticipants;
  }

  // Appelée au clic sur une carte de la liste
  selectConference(conference: Conference): void {
    this.selectedConference.set(conference);
  }

  // Appelée quand le fils émet l'événement (inscription) :
  // on navigue vers la route paramétrée /inscription/:id
  onInscription(conference: Conference): void {
    this.router.navigate(['/inscription', conference.id]);
  }

}