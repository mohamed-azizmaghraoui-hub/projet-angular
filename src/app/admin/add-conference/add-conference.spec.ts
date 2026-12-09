import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { AddConference } from './add-conference';
import { ConferenceService, NewConference } from '../../services/conference.service';

describe('AddConference', () => {
  let fixture: ComponentFixture<AddConference>;
  let component: AddConference;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddConference],
      providers: [{
        provide: ConferenceService,
        useValue: {
          add: (conference: NewConference) => of({
            ...conference,
            id: 1,
            nbParticipants: 0,
          }),
        },
      }],
    }).compileComponents();

    fixture = TestBed.createComponent(AddConference);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should require only a title and description before adding a conference', async () => {
    const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    const title = fixture.nativeElement.querySelector('#title') as HTMLInputElement;
    const description = fixture.nativeElement.querySelector('#description') as HTMLTextAreaElement;

    title.value = 'Conférence Angular';
    title.dispatchEvent(new Event('input'));
    description.value = 'Présentation du framework';
    description.dispatchEvent(new Event('input'));
    form.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.addedConferences()).toHaveLength(1);
    expect(component.addedConferences()[0].title).toBe('Conférence Angular');
    expect(component.addedConferences()[0].description).toBe('Présentation du framework');
    expect(component.addedConferences()[0].maxParticipants).toBe(50);
  });

  it('should not add a conference when one of the first two fields is empty', async () => {
    const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    const title = fixture.nativeElement.querySelector('#title') as HTMLInputElement;

    title.value = 'Conférence Angular';
    title.dispatchEvent(new Event('input'));
    form.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.addedConferences()).toHaveLength(0);
    expect(fixture.nativeElement.querySelector('.error')).toBeTruthy();
  });
});
