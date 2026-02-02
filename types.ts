
export enum Role {
  Visitor = 'Visitor',
  Volunteer = 'Volunteer',
  Donor = 'Donor'
}

export enum TierLevel {
  Seed = 'Tier 1: Seed',
  Tree = 'Tier 2: Tree',
  Forest = 'Tier 3: Forest'
}

export interface Visit {
  id: string;
  timestamp: number;
}

export interface CheckIn {
  id: string;
  visitId: string;
  name: string;
  email: string;
  role: Role;
  points: number;
  timestamp: number;
}

export interface OrchardStats {
  totalVisits: number;
  totalCheckIns: number;
  volunteerCount: number;
  donorCount: number;
  conversionRate: number;
  totalPoints: number;
  currentTier: TierLevel;
  pointsToNextTier: number;
}

export type View = 'checkin' | 'admin' | 'strategy';
