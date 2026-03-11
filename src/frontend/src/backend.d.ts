import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Plan {
    resumeLimit: bigint;
    planName: string;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type Time = bigint;
export interface Education {
    endDate: string;
    school: string;
    description: string;
    degree: string;
    startDate: string;
}
export interface PersonalInfo {
    name: string;
    email: string;
    website: string;
    phone: string;
    location: string;
}
export interface UsageStats {
    resumeCount: bigint;
    userId: Principal;
    plan: Plan;
    usageCount: bigint;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface DownloadRecord {
    userId: string;
    resumeId: string;
    timestamp: Time;
}
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface WorkExperience {
    title: string;
    endDate: string;
    description: string;
    company: string;
    startDate: string;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export interface Resume {
    id: string;
    title: string;
    education: Array<Education>;
    workExperience: Array<WorkExperience>;
    summary: string;
    template: string;
    personalInfo: PersonalInfo;
    skills: Array<string>;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    adminGetAllDownloadHistory(): Promise<Array<DownloadRecord>>;
    adminGetAllResumes(): Promise<Array<Resume>>;
    adminGetAllUsers(): Promise<Array<Principal>>;
    adminGetUsageStats(): Promise<Array<UsageStats>>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    canCreateResume(): Promise<boolean>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    createResume(resume: Resume): Promise<void>;
    deleteResume(id: string): Promise<void>;
    getAllResumes(): Promise<Array<Resume>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCurrentPlan(): Promise<Plan>;
    getDownloadHistory(): Promise<Array<DownloadRecord>>;
    getResume(id: string): Promise<Resume>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    trackDownload(resumeId: string): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateResume(resume: Resume): Promise<void>;
    upgradeToPro(): Promise<void>;
}
