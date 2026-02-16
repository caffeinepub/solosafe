import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface LocalStay {
    stayId: string;
    contactInfo: string;
    hostName: string;
    pricePerNight: bigint;
    description: string;
    isVerified: boolean;
    location: string;
}
export type Time = bigint;
export interface Coordinates {
    latitude: number;
    time: Time;
    longitude: number;
    accuracy?: number;
}
export type TravelMode = {
    __kind__: "other";
    other: string;
} | {
    __kind__: "transit";
    transit: null;
} | {
    __kind__: "walking";
    walking: null;
} | {
    __kind__: "driving";
    driving: null;
} | {
    __kind__: "cycling";
    cycling: null;
};
export interface VerificationStatus {
    ageConfirmed: boolean;
    uniqueHash: string;
    gender?: string;
    verificationTimestamp: bigint;
    verifiedBy: string;
}
export interface PublicProfile {
    country: string;
    username: string;
    displayName: string;
    interests: Array<string>;
    city?: string;
    isTraveler: boolean;
}
export interface SosEvent {
    status: SosStatus;
    userId: string;
    timestamp: Time;
    coordinates: Coordinates;
}
export interface ChatMessage {
    content: string;
    senderNickname: string;
    groupId: string;
    timestamp: Time;
}
export type LocationSharingStatus = {
    __kind__: "active";
    active: {
        startTime: Time;
        vehiclePlateNumber?: string;
        lastUpdate: Time;
        currentCoordinates?: Coordinates;
    };
} | {
    __kind__: "ended";
    ended: null;
};
export interface CommunityGroup {
    verified: boolean;
    members: Array<string>;
    name: string;
    description: string;
    groupId: string;
    admins: Array<string>;
}
export interface PersistentUserProfile {
    userId: string;
    vehiclePlateNumber: string;
    fullName: string;
    publicProfile: PublicProfile;
    emergencyContacts: Array<string>;
    department: string;
    phoneNumber: string;
    profilePicture: string;
    modeOfTravel: TravelMode;
    verificationStatus: VerificationStatus;
    avatar: string;
}
export interface LocalGuide {
    verified: boolean;
    username: string;
    guideId: string;
    languages: Array<string>;
    description: string;
    rating?: number;
    skills: Array<string>;
    location: string;
}
export enum SosStatus {
    resolved = "resolved",
    pending = "pending",
    acknowledged = "acknowledged"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addLocalGuide(guide: LocalGuide): Promise<void>;
    addMessage(groupId: string, content: string, senderNickname: string): Promise<ChatMessage>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllProfiles(): Promise<Array<PublicProfile>>;
    getCallerUserProfile(): Promise<PersistentUserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCurrentLocation(): Promise<LocationSharingStatus>;
    getGroups(): Promise<Array<CommunityGroup>>;
    getLocalGuides(): Promise<Array<LocalGuide>>;
    getLocalStays(): Promise<Array<LocalStay>>;
    getMessages(groupId: string, limit: bigint): Promise<Array<ChatMessage>>;
    getPublicProfile(userId: string): Promise<PublicProfile>;
    getSosStatus(): Promise<SosEvent | null>;
    getUserProfile(user: Principal): Promise<PersistentUserProfile | null>;
    getVerificationStatus(userId: string): Promise<VerificationStatus>;
    getVerifiedGuides(): Promise<Array<LocalGuide>>;
    initializeDemographicData(): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    joinGroup(groupId: string): Promise<void>;
    saveCallerUserProfile(profile: PersistentUserProfile): Promise<void>;
    searchByCountry(country: string): Promise<Array<PublicProfile>>;
    searchByInterest(interest: string): Promise<Array<PublicProfile>>;
    searchGroupsByInterest(interest: string): Promise<Array<CommunityGroup>>;
    searchGroupsByLocation(location: string): Promise<Array<CommunityGroup>>;
    startLocationSharing(): Promise<LocationSharingStatus>;
    stopLocationSharing(): Promise<void>;
    triggerSos(latitude: number, longitude: number): Promise<SosEvent>;
    updateLocation(latitude: number, longitude: number, accuracy: number | null): Promise<Coordinates>;
    verifyGuide(guideId: string): Promise<void>;
}
