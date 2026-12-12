/** LT-773: types for socialProfiles.mjs. */
export type Network = 'instagram' | 'facebook' | 'linkedin' | 'tiktok';
export type Profiles = Readonly<Record<Network, string>>;
export declare const HEBREW_PROFILES: Profiles;
export declare const ENGLISH_PROFILES: Profiles;
export declare const NETWORKS: readonly ['instagram', 'facebook', 'linkedin', 'tiktok'];
export declare const profilesFor: (lang: string) => Profiles;
export declare const profileUrls: (lang: string) => string[];
