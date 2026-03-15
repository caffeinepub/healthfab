import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Consultation {
    advice: string;
    category: ConsultationCategory;
    symptoms: string;
}
export interface UserProfile {
    name: string;
    membershipStatus: MembershipStatus;
    consultationsCount: bigint;
}
export enum ConsultationCategory {
    ent = "ent",
    physiotherapy = "physiotherapy"
}
export enum MembershipStatus {
    premium = "premium",
    free = "free"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllConsultationsForUser(user: Principal): Promise<Array<Consultation>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getConsultationHistory(): Promise<Array<Consultation>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitConsultation(category: ConsultationCategory, symptoms: string): Promise<Consultation>;
    upgradeMembership(user: Principal): Promise<void>;
}
