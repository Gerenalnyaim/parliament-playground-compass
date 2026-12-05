export type ChamberShape = "hemicycle" | "horseshoe" | "circle" | "westminster" | "classroom" | "corporatist";
export type ViewMode = "parties" | "blocs";
export type SeatMode = "manual" | "votes";
export type AllocationMethod = "dhondt" | "sainte-lague" | "sainte-lague-modified" | "hare";
export type SortMode = "spectrum" | "seats" | "custom";

export interface CompassPoint {
  /** Economic axis, -10 (left) to 10 (right) */
  x: number;
  /** Social axis, -10 (libertarian) to 10 (authoritarian) */
  y: number;
}

export interface SpectrumRange {
  from: number;
  to: number;
}

export interface Party {
  id: string;
  name: string;
  abbreviation: string;
  leader: string;
  color: string;
  ideologies: string[];
  /** Issue id -> -100..100 */
  positions: Record<string, number>;
  seats: number;
  /** Share of the vote in percent */
  votes: number;
  /** Number of party members (0 = unknown) */
  members: number;
  compassMode: "auto" | "manual";
  manualCompass: CompassPoint;
  spectrumMode: "auto" | "manual";
  manualSpectrum: SpectrumRange;
}

/** A user-defined alliance of parties, shown as one colour in bloc view. */
export type BlocRole = "junior" | "minor";

export interface Bloc {
  id: string;
  name: string;
  color: string;
  /** Ordered like a party's ideologies; the first is shown first. */
  ideologies: string[];
  /** All member parties (leader included). */
  partyIds: string[];
  /** The party leading the bloc. */
  leaderId: string | null;
  /** Role of every non-leading member; missing = junior partner. */
  roles: Record<string, BlocRole>;
}

/** One of the two appointed groups of the corporatist chamber. */
export interface CorporateGroup {
  label: string;
  seats: number;
  /** Party id -> seats held by members affiliated with that party. */
  affiliations: Record<string, number>;
}

export interface CorporateChamber {
  unions: CorporateGroup;
  employers: CorporateGroup;
}

/** Words used on the compass and spectrum, so users can rename "Left" etc. */
export interface CompassLabels {
  /** 7 spectrum steps, far-left to far-right */
  spectrum: string[];
  left: string;
  right: string;
  top: string;
  bottom: string;
}

export interface Parliament {
  name: string;
  country: string;
  totalSeats: number;
  shape: ChamberShape;
  /** 0 = automatic */
  rows: number;
  seatMode: SeatMode;
  method: AllocationMethod;
  threshold: number;
  /** Number of people who voted (0 = not set) */
  voters: number;
  /** Valid ballots for the template's party-vote denominator (when known). */
  validVotes?: number;
  /** Number of people eligible to vote (0 = not set) */
  electorate: number;
  sortMode: SortMode;
  parties: Party[];
  coalition: string[];
  blocs: Bloc[];
  viewMode: ViewMode;
  labels: CompassLabels;
  corporate: CorporateChamber;
  government: Government;
  /** True when party vote shares are real results (templates), so vote counts use them instead of seat shares. */
  voteSharesReal: boolean;
}

export type PostGroup = "head" | "cabinet" | "junior";

/** One post in the government: a ministry, the presidency, etc. */
export interface GovPost {
  id: string;
  title: string;
  /** Party holding the post (null = vacant / independent). */
  partyId: string | null;
  /** Optional name of the office holder. */
  holder: string;
  /** Optional portrait as a small data URL. */
  portrait: string;
  /** Leadership (head of state / government), cabinet minister or junior minister. */
  group: PostGroup;
}

export interface Government {
  system: string;
  /** e.g. "Second Kristersson cabinet" */
  name: string;
  /** Government type id, see GOV_KINDS ("" = automatic). */
  kind: string;
  /** Parties outside the cabinet that support it (confidence and supply). */
  supportIds: string[];
  posts: GovPost[];
}
