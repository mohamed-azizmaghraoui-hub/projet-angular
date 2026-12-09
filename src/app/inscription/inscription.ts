import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Conference, ConferenceService } from '../services/conference.service';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-inscription',
  imports: [CommonModule, RouterLink],
  templateUrl: './inscription.html',
  styleUrl: './inscription.css',
})
export class Inscription {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private data = inject(ConferenceService);

  conference = signal<Conference | undefined>(undefined);
  loading = signal(true);
  errorMessage = signal('');
  placesRestantes = computed(() => {
    const conference = this.conference();
    return conference ? conference.maxParticipants - conference.nbParticipants : 0;
  });

  constructor() {
    this.route.paramMap.pipe(
      switchMap(params => this.data.getById(Number(params.get('id')))),
    ).subscribe({
      next: conference => {
        this.conference.set(conference);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Impossible de charger cette conférence.');
        this.loading.set(false);
      },
    });
  }

  confirmer(): void {
    const conference = this.conference();
    if (!conference) {
      return;
    }

    this.data.sInscrire(conference.id).subscribe({
      next: inscrit => {
        if (inscrit) {
          this.router.navigate(['/conferences']);
        } else {
          this.errorMessage.set('Cette conférence est complète.');
        }
      },
      error: () => {
        this.errorMessage.set('Impossible de confirmer l’inscription.');
      },
    });
  }
}