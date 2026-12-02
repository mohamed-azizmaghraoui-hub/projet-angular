import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ConferenceData, Conference } from '../conference-data';

@Component({
  selector: 'app-inscription',
  imports: [CommonModule, RouterLink],
  templateUrl: './inscription.html',
  styleUrl: './inscription.css',
})
export class Inscription {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private data = inject(ConferenceData);

  conference: Conference | undefined;

  constructor() {
    // Lecture du paramètre :id de l'URL (/inscription/:id)
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.conference = this.data.getById(id);
    });
  }

  get placesRestantes(): number {
    return this.conference
      ? this.conference.maxParticipants - this.conference.nbParticipants
      : 0;
  }

  confirmer(): void {
    if (this.conference && this.data.sInscrire(this.conference.id)) {
      this.router.navigate(['/conferences']);
    }
  }
}