import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Conference, ConferenceService, NewConference } from '../../services/conference.service';

@Component({
  selector: 'app-add-conference',
  imports: [ReactiveFormsModule],
  templateUrl: './add-conference.html',
  styleUrl: './add-conference.css',
})
export class AddConference {
  private readonly conferenceData = inject(ConferenceService);

  conferenceForm = new FormGroup({
    title: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    description: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    date: new FormControl('', { nonNullable: true }),
    place: new FormControl('', { nonNullable: true }),
    maxParticipants: new FormControl<number | null>(null),
  });
  addedConferences = signal<Conference[]>([]);
  confirmation = signal('');
  errorMessage = signal('');

  ajouterConference(): void {
    if (this.conferenceForm.invalid) {
      this.conferenceForm.markAllAsTouched();
      return;
    }

    const formValue = this.conferenceForm.getRawValue();
    const newConference: NewConference = {
      ...formValue,
      maxParticipants: formValue.maxParticipants ?? 50,
    };
    this.errorMessage.set('');

    this.conferenceData.add(newConference).subscribe({
      next: savedConference => {
        console.log('Conférence ajoutée :', savedConference);
        this.addedConferences.update(conferences => [...conferences, savedConference]);
        this.confirmation.set('La conférence a été ajoutée.');
        this.conferenceForm.reset({
          title: '',
          description: '',
          date: '',
          place: '',
          maxParticipants: null,
        });
      },
      error: () => {
        this.errorMessage.set('Impossible d’ajouter la conférence. Vérifiez que le serveur API est lancé.');
      },
    });
  }
}
