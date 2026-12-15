// Importerer Angular-funktionalitet og lifecycle-interfacet OnInit.
import {ChangeDetectorRef, Component, OnInit} from '@angular/core';

// Importerer de underkomponenter, som ProgramPage anvender.
import {SessionCard} from './session-card/session-card';
import {ProgramHeader} from './program-header/program-header';
import {SearchBar} from './search-bar/search-bar';
import {DateNavigation} from './date-navigation/date-navigation';
import {ProgramFilter} from './program-filter/program-filter';

// Importerer servicen, der henter konferencedata fra backenden.
import {Conference} from '../Service/conference';

// interface: Definerer, hvilke properties og datatyper et objekt skal have.
// export: Gør det muligt at anvende interfacet i andre filer.
export interface Activity {
  activityId: number;
  activityDate: string;
  startTime: string;
  endTime: string;
  title: string;
  abstractText: string;
  url: string;
  conferenceName: string;

  // Modtager aktivitetens type fra backenden.
  type: string;

  // string[]: Et array, der kan indeholde flere strings.
  theme: string[];
}

// Definerer strukturen for en session modtaget fra backenden.
export interface Session {
  sessionId: number;

  // | null: Tillader både en string og værdien null.
  // En session kan indeholde aktiviteter på forskellige datoer.
  sessionDate: string | null;
  startTime: string | null;
  endTime: string | null;

  title: string;
  room: string;
  speaker: string;
  conferenceName: string;
  numberTalk: number;

  // Modtager sessionens lokale fra backenden.
  location: string;

  // Indeholder alle aktiviteter, der tilhører sessionen.
  activity: Activity[];
}

// @Component: Fortæller Angular, at klassen er en komponent.
@Component({

  // Registrerer de underkomponenter, som anvendes i HTML-filen.
  imports: [
    SessionCard,
    ProgramHeader,
    SearchBar,
    DateNavigation,
    ProgramFilter
  ],

  // selector: Komponentens navn, når den anvendes i HTML.
  selector: 'app-program-page',

  // Angiver komponentens CSS- og HTML-fil.
  styleUrl: './program-page.css',
  templateUrl: './program-page.html'
})

// implements: Klassen skal overholde OnInit-interfacet.
export class ProgramPage implements OnInit {

  // Gemmer konferencens tilgængelige datoer, typer og temaer.
  conferenceDays: string[] = [];
  activityTypes: string[] = [];
  themes: string[] = [];

  // Gemmer de typer og temaer, brugeren har valgt.
  selectedTypes: string[] = [];
  selectedThemes: string[] = [];

  // En tom string betyder, at alle konferencens datoer vises (Index).
  selectedDate: string = '';

  // Bestemmer, om konflikter skal fremhæves.
  // true: Konflikter fremhæves  som standard.
  showConflicts: boolean = true;

  // Gemmer det, brugeren skriver i søgefeltet.
  searchQuery: string = '';

  // Gemmer alle sessioner modtaget fra backenden.
  sessions: Session[] = [];


  // Dependency injection: Angular leverer automatisk Conference-servicen.
  // private: Servicen kan kun tilgås direkte inde fra denne klasse.
  constructor( private conferenceService: Conference, private changeDetectorRef: ChangeDetectorRef) {
  }

  // ngOnInit(): Kaldes automatisk af Angular, når komponenten initialiseres.
  // void: Metoden returnerer ikke en værdi.
  ngOnInit(): void {

    // subscribe(): Starter HTTP-requesten og modtager svaret.
    // data: Indeholder konferencedata modtaget fra backenden.
    // =>: En arrow function, der udføres, når data modtages.
    this.conferenceService.getConference().subscribe(data => {

      // Gemmer alle konferencens sessioner.
      this.sessions = data.programSchedule.session;

      // Tester, om konferencedata og sessioner modtages.
      console.log('Conference:', data);
      console.log('Sessions:', this.sessions);

      // Genererer konferencens datoer ud fra start- og slutdatoen.
      this.generateConferenceDays(
        data.startDateTime,
        data.endDateTime
      );

      // Henter alle unikke temaer fra konferencens aktiviteter.
      this.loadThemes();

      // Indlæser aktivitetstyperne fra konferencens data.
      this.loadActivityTypes();

      // Opdaterer visningen efter HTTP-data er modtaget.
      this.changeDetectorRef.markForCheck();

    });
  }


  // Genererer alle datoer mellem konferencens start- og slutdato.
  generateConferenceDays(startDate: string, endDate: string): void {

    // Tømmer arrayet, så datoer ikke tilføjes flere gange.
    this.conferenceDays = [];

    // const: Variablen kan ikke tildeles en ny værdi.
    // new Date(): Opretter et Date-objekt.
    // slice(0, 10): Udtrækker datoen uden klokkeslættet.
    const currentDate = new Date(startDate.slice(0, 10));
    const lastDate = new Date(endDate.slice(0, 10));

    // while: Gentager koden, så længe betingelsen er true.
    // <=: Kontrollerer, om datoen er før eller lig med slutdatoen.
    while (currentDate <= lastDate) {

      // toISOString(): Konverterer Date-objektet til en ISO-string.
      // slice(0, 10): Beholder kun datoen (YYYY-MM-DD).
      // push(): Tilføjer et element til arrayet.
      this.conferenceDays.push(
        currentDate.toISOString().slice(0, 10)
      );

      // getUTCDate(): Henter dagen i måneden i UTC.
      // setUTCDate(): Ændrer dagen i måneden i UTC.
      // + 1: Går videre til den næste dato.
      currentDate.setUTCDate(currentDate.getUTCDate() + 1);
    }
  }


  // Indsamler alle unikke temaer fra konferencens aktiviteter.
  loadThemes(): void {

    // Tømmer arrayet, så tidligere temaer ikke bliver bevaret.
    this.themes = [];

    // for...of: Gennemgår hvert element i et array.
    for (const session of this.sessions) {

      // Gennemgår alle aktiviteter i den aktuelle session.
      for (const activity of session.activity) {

        // != null: Kontrollerer, at tema-arrayet ikke er null eller undefined.
        if (activity.theme != null) {

          // Gennemgår alle temaer i den aktuelle aktivitet.
          for (const theme of activity.theme) {

            // includes(): Undersøger, om arrayet indeholder temaet.
            // !: Logisk NOT, som vender betingelsens resultat om.
            if (!this.themes.includes(theme)) {

              // Tilføjer kun temaet, hvis det ikke allerede findes.
              this.themes.push(theme);
            }
          }
        }
      }
    }
  }

  // Henter alle unikke aktivitetstyper fra konferencens aktiviteter.
  loadActivityTypes(): void {

    // Nulstiller arrayet, inden typerne indlæses.
    this.activityTypes = [];

    // Gennemgår alle konferencens sessioner.
    for (const session of this.sessions) {

      // Gennemgår alle aktiviteter i den aktuelle session.
      for (const activity of session.activity) {

        // Kontrollerer, at aktiviteten har en type.
        if (activity.type) {

          // includes(): Undersøger, om typen allerede findes.
          // !: Sikrer, at vi kun tilføjer typer, der ikke findes.
          if (!this.activityTypes.includes(activity.type)) {

            // push(): Tilføjer typen til arrayet.
            this.activityTypes.push(activity.type);
          }
        }
      }
    }
  }


  // Modtager og gemmer brugerens søgning fra SearchBar.
  onSearchChange(query: string): void {
    this.searchQuery = query;
  }


  // Modtager og gemmer den valgte dato fra PersonalScheduleNavigation.
  onDateChange(date: string): void {
    this.selectedDate = date;
  }

  //Vores aktiviteter er lige nu opdelt i sessioner
  //Ved at samle dem i ét array kan vi nemmere sammenligne aktiviteter på tværs af sessioner.
  // Samler alle konferencens aktiviteter i ét array.
  getAllActivities(): Activity[] {

    // Opretter et tomt array til aktiviteterne.
    const activities: Activity[] = [];

    // Gennemgår alle konferencens sessioner.
    for (const session of this.sessions) {

      // Gennemgår aktiviteterne i den aktuelle session.
      for (const activity of session.activity) {

        // push(): Tilføjer aktiviteten til arrayet.
        activities.push(activity);
      }
    }

    // Returnerer alle konferencens aktiviteter.
    return activities;
  }


  // Finder ID'er på aktiviteter, der overlapper hinanden.
  getConflictingActivityIds(): number[] {

    const activities = this.getAllActivities();

    // Gemmer ID'er på aktiviteter med konflikter.
    const conflictingIds: number[] = [];

    // Gennemgår alle aktiviteter.
    for (const activity of activities) {

      // Sammenligner aktiviteten med de øvrige aktiviteter.
      for (const otherActivity of activities) {

        // Sikrer, at aktiviteten ikke sammenlignes med sig selv.
        if (activity.activityId !== otherActivity.activityId) {

          // Undersøger, om aktiviteterne overlapper på samme dato.
          if (activity.activityDate === otherActivity.activityDate &&
            activity.startTime < otherActivity.endTime &&
            otherActivity.startTime < activity.endTime) {

            // Gemmer ID'et på aktiviteten med en konflikt.
            conflictingIds.push(activity.activityId);

            // break: Stopper den indre løkke,
            // da aktiviteten allerede har en konflikt.
            break;
          }
        }
      }
    }

    return conflictingIds;
  }


  // Modtager og gemmer de valgte aktivitetstyper fra TemplateFilter.
  onTypesChange(types: string[]): void {
    this.selectedTypes = types;
  }


  // Modtager og gemmer de valgte temaer fra TemplateFilter.
  onThemesChange(themes: string[]): void {
    this.selectedThemes = themes;
  }


  // Returnerer sessioner med aktiviteter, der matcher brugerens valg.
  // get: Gør det muligt at tilgå resultatet som en property.
  get filteredSessions(): Session[] {

    // Fjerner mellemrum og konverterer søgningen til små bogstaver.
    const query = this.searchQuery.trim().toLowerCase();

    // Gemmer de sessioner, der matcher filtreringen.
    const result: Session[] = [];

    // Gennemgår alle konferencens sessioner.
    for (const session of this.sessions) {

      // Gemmer de matchende aktiviteter i den aktuelle session.
      const matchingActivities: Activity[] = [];

      // Gennemgår alle aktiviteter i sessionen.
      for (const activity of session.activity) {

        // Undersøger, om aktivitetens eller sessionens titel
        // Undersøger, om aktiviteten matcher brugerens søgning.
        let matchesSearch = false;

// En tom søgning betyder, at alle aktiviteter accepteres.
        if (query === '') {
          matchesSearch = true;

        } else {

          // Undersøger, om sessionens titel matcher søgningen.
          if (session.title != null &&
            session.title.toLowerCase().includes(query)) {
            matchesSearch = true;
          }

          // Undersøger, om aktivitetens titel matcher søgningen.
          if (activity.title != null &&
            activity.title.toLowerCase().includes(query)) {
            matchesSearch = true;
          }

          // Undersøger, om aktivitetens abstract matcher søgningen.
          if (activity.abstractText != null &&
            activity.abstractText.toLowerCase().includes(query)) {
            matchesSearch = true;
          }

          // Undersøger, om sessionens taler matcher søgningen.
          if (session.speaker != null &&
            session.speaker.toLowerCase().includes(query)) {
            matchesSearch = true;
          }
        }

        // Filtrerer efter aktivitetens dato frem for sessionens dato.
        const matchesDate =
          this.selectedDate === '' ||
          activity.activityDate === this.selectedDate;

        // Undersøger, om aktivitetens type matcher.
        const matchesType =
          this.selectedTypes.length === 0 ||
          this.selectedTypes.includes(activity.type);

        // Undersøger, om aktivitetens tema matcher.
        let matchesTheme = false;

        // Hvis ingen temaer er valgt, accepteres alle temaer.
        if (this.selectedThemes.length === 0) {
          matchesTheme = true;

        } else if (activity.theme != null) {

          // Gennemgår brugerens valgte temaer.
          for (const theme of this.selectedThemes) {

            // includes(): Undersøger, om temaet findes i arrayet.
            if (activity.theme.includes(theme)) {
              matchesTheme = true;

              // break: Afslutter løkken, når et match er fundet.
              break;
            }
          }
        }

        // &&: Alle betingelser skal være true.
        if (matchesSearch && matchesDate &&
          matchesType && matchesTheme) {

          // Tilføjer den matchende aktivitet.
          matchingActivities.push(activity);
        }
      }

      // Viser kun sessioner med mindst én matchende aktivitet.
      if (matchingActivities.length > 0) {

        // sort(): Sorterer aktiviteterne efter deres starttidspunkt.
        // function: Angiver, hvordan to aktiviteter sammenlignes.
        matchingActivities.sort(function (firstActivity, secondActivity) {

          // -1: Første aktivitet placeres før den anden.
          if (firstActivity.startTime < secondActivity.startTime) {
            return -1;

            // 1: Første aktivitet placeres efter den anden.
          } else if (firstActivity.startTime > secondActivity.startTime) {
            return 1;

            // 0: Aktiviteterne starter på samme tidspunkt.
          } else {
            return 0;
          }
        });

        // Opretter en kopi af sessionen med de sorterede aktiviteter.
        // ...session: Kopierer alle sessionens eksisterende properties.
        result.push({
          ...session,
          activity: matchingActivities
        });
      }
    }

    // Returnerer de filtrerede og sorterede sessioner.
    return result;
  }

  // Bestemmer, om dropdown-menuerne er åbne eller lukkede.
  // boolean: Kan enten være true eller false.
  isFilterOpen: boolean = false;

  // Åbner eller lukker dropdown-menuen for typer.
  // !: Vender værdien fra true til false eller omvendt.
  openOrCloseFilterDropdown(): void {
    this.isFilterOpen = !this.isFilterOpen;
  }

}
