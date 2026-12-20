// interface: Definerer, hvilke properties og datatyper et objekt skal have.
// export: Gør det muligt at anvende interfacet i andre filer.
/** Activity data shared by the program, schedule, and API services. */
export interface Activity {
  activityId: number;
  activityDate: string;
  startTime: string;
  endTime: string;
  title: string;
  abstractText: string;
  conferenceName: string;
  type: string;
  theme: string[];
}

/** A conference program session containing activities. */
export interface Session {
  sessionId: number;
  sessionDate: string | null;
  startTime: string | null;
  endTime: string | null;
  title: string;
  room: string;
  speaker: string;
  conferenceName: string;
  location: string;
  activity: Activity[];
}
