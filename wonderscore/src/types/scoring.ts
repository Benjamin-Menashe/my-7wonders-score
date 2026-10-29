export interface CoinTokens { one: number; three: number; six: number; }
export interface MilitaryTokens { minusOne: number; one: number; three: number; five: number; }
export interface DebtTokens { one: number; two: number; three: number; five: number; }
export interface ScienceSymbols { gear: number; tablet: number; compass: number; wild?: number; }
export interface CultureCard { id: string; score: number; name?: string; isPredefined?: boolean; }
export interface CommerceCard { id: string; name?: string; score: number; description?: string; step?: number; isManual?: boolean; }
export interface GuildsCard { id: string; name?: string; score: number; description?: string; step?: number; maxScore?: number; isManual?: boolean; isVariable?: boolean; }
export interface CityCard { id: string; name?: string; score: number; description?: string; isVariable?: boolean; step?: number; isManual?: boolean; }
export interface ProjectCard { id: string; name: string; score: number; description: string; step: number; isManual?: boolean; }
export interface LeaderCard { id: string; name?: string; score: number; description?: string; isVariable?: boolean; step?: number; isManual?: boolean; }
