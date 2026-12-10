// Importerer Angular-funktionalitet og lifecycle-interfacet OnInit.
import { Component, OnInit } from '@angular/core';

// Importerer de underkomponenter, som ProgramPage anvender.
import { SessionCard } from './session-card/session-card';
import { ProgramHeader } from './program-header/program-header';
import { SearchBar } from './search-bar/search-bar';
import { DateNavigation } from './date-navigation/date-navigation';
import { ProgramFilter } from './program-filter/program-filter';

// Importerer servicen, der henter konferencedata fra backenden.
import { Conference } from '../Service/conference';


// interface: Definerer, hvilke properties og datatyper et objekt skal have.
// export: Gør det muligt at anvende interfacet i andre filer.
export interface Activity {
  activityId: number;
  activityDate: string;
  startTime: string;
  endTime: string;
  title: string;
  speaker: string;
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
  sessionDate: string;
  startTime: string;
  endTime: string;
  title: string;
  description: string;
  speaker: string;
  conferenceName: string;
  numberTalk: number;

  // Activity[]: Et array med Activity-objekter, der tilhører sessionen.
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

  // Gemmer det, brugeren skriver i søgefeltet.
  searchQuery: string = '';

  // Gemmer alle sessioner modtaget fra backenden.
  sessions: Session[] = [];


  // Dependency injection: Angular leverer automatisk Conference-servicen.
  // private: Servicen kan kun tilgås direkte inde fra denne klasse.
  constructor(private conferenceService: Conference) {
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

      // Genererer konferencens datoer ud fra start- og slutdatoen.
      this.generateConferenceDays(
        data.startDateTime,
        data.endDateTime
      );

      // Henter alle unikke temaer fra konferencens aktiviteter.
      this.loadThemes();

      // Indlæser aktivitetstyperne fra konferencens data.
      this.loadActivityTypes();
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


  // Modtager og gemmer den valgte dato fra DateNavigation.
  onDateChange(date: string): void {
    this.selectedDate = date;
  }


  // Modtager og gemmer de valgte aktivitetstyper fra ProgramFilter.
  onTypesChange(types: string[]): void {
    this.selectedTypes = types;
  }


  // Modtager og gemmer de valgte temaer fra ProgramFilter.
  onThemesChange(themes: string[]): void {
    this.selectedThemes = themes;
  }


  // Undersøger, om en session indeholder mindst ét af de valgte temaer.
  // boolean: Metoden returnerer enten true eller false.
  matchesSelectedThemes(session: Session): boolean {

    // length: Angiver antallet af elementer i arrayet.
    // ===: Sammenligner både værdi og datatype.
    if (this.selectedThemes.length === 0) {

      // Hvis ingen temaer er valgt, skal sessionen ikke filtreres fra.
      return true;
    }

    // Gennemgår alle aktiviteter i sessionen.
    for (const activity of session.activity) {

      // Kontrollerer, at aktiviteten har et tema-array.
      if (activity.theme != null) {

        // Gennemgår alle temaer, som brugeren har valgt.
        for (const theme of this.selectedThemes) {

          // Undersøger, om aktiviteten indeholder det valgte tema.
          if (activity.theme.includes(theme)) {

            // Afslutter metoden, når et match er fundet.
            return true;
          }
        }
      }
    }

    // Returnerer false, hvis ingen af temaerne matcher.
    return false;
  }

  // Undersøger, om en session indeholder en aktivitet,
  // der matcher både de valgte typer og temaer.
  matchesSelectedTypesAndThemes(session: Session): boolean {

    // Hvis ingen filtre er valgt, vises alle sessioner.
    if (this.selectedTypes.length === 0 &&
      this.selectedThemes.length === 0) {
      return true;
    }

    // Gennemgår alle aktiviteter i sessionen.
    for (const activity of session.activity) {

      // Undersøger, om aktivitetens type matcher.
      let matchesType = false;

      if (this.selectedTypes.length === 0 ||
        this.selectedTypes.includes(activity.type)) {
        matchesType = true;
      }

      // Undersøger, om aktivitetens tema matcher.
      let matchesTheme = false;

      if (this.selectedThemes.length === 0) {
        matchesTheme = true;
      } else if (activity.theme) {

        for (const theme of this.selectedThemes) {
          if (activity.theme.includes(theme)) {
            matchesTheme = true;
            break;
          }
        }
      }

      // &&: Begge betingelser skal være sande.
      if (matchesType && matchesTheme) {
        return true;
      }
    }

    // Ingen aktiviteter matcher begge filtre.
    return false;
  }


  // Returnerer sessioner, der matcher søgning, dato og temaer.
  // get: En getter gør det muligt at tilgå resultatet som en property.
  get filteredSessions(): Session[] {

    // trim(): Fjerner mellemrum i starten og slutningen af teksten.
    // toLowerCase(): Konverterer teksten til små bogstaver.
    // Dette gør søgningen uafhængig af store og små bogstaver.
    const query = this.searchQuery.trim().toLowerCase();

    // Opretter et tomt array til de matchende sessioner.
    const result: Session[] = [];

    // Gennemgår alle konferencens sessioner.
    for (const session of this.sessions) {

      // Undersøger, om søgningen matcher titel, taler eller beskrivelse.
      // includes(): Kontrollerer, om teksten indeholder søgeordet.
      // ||: Logisk OR. Mindst én betingelse skal være true.
      const matchesSearch =
        session.title.toLowerCase().includes(query) ||
        session.speaker.toLowerCase().includes(query) ||
        session.description.toLowerCase().includes(query);

      // Undersøger, om Index er valgt, eller om datoerne matcher.
      const matchesDate =
        this.selectedDate === '' ||
        session.sessionDate === this.selectedDate;

      // Undersøger, om sessionen matcher de valgte typer og temaer.
      const matchesFilters = this.matchesSelectedTypesAndThemes(session);

      // &&: Logisk AND. Alle tre betingelser skal være true.
      if (matchesSearch && matchesDate && matchesFilters) {

        // Tilføjer den matchende session til resultatet.
        result.push(session);
      }
    }

    // Returnerer alle sessioner, der matcher filtrene.
    // Det oprindelige array this.sessions ændres ikke.
    return result;
  }
}
