export interface User {
    id: number;
    userId: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    profilePicture?: string;
    profileImage?: string;
    miniBio?: string;
    emailVerified: boolean;
    phoneVerified: boolean;
    travelPref?: any[];
    totalRides?: number;
    rating?: number;
    co2Saved?: number;
    organizationId: number;
    active: boolean;
    blocked: boolean;
    status: string;
    dob: string | null;
    roles: string[];
    exprienceLevel: string | null;
    isGovtIdVerified: boolean | null;
    idProofs: IdProof[];
    professionDetail: any | null;
}

export interface UserContextType {
    user: User | null;
    loading: boolean;
    error: string | null;
    refreshUser: () => Promise<void>;
}

export interface IdProof {
    type: string;
    value: string;
    images: string[];
}