export type Role = "user" | "moderator" | "admin";

export interface UserDoc {
  uid: string;
  name: string;
  email: string;
  role: Role;
  balance: number;
  referralCode: string;
  referredBy?: string;
  isEmailVerified: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface LinkDoc {
  id: string;
  userId: string;
  shortCode: string;
  originalUrl: string;
  customAlias?: string;
  password?: string;
  expiresAt?: number;
  clicks: number;
  uniqueClicks: number;
  earnings: number;
  status: "active" | "disabled" | "expired";
  tags?: string[];
  createdAt: number;
  updatedAt: number;
}

export interface VisitDoc {
  id: string;
  linkId: string;
  ipHash: string;
  country: string;
  browser: string;
  os: string;
  device: string;
  referrer: string;
  earnings: number;
  isValid: boolean;
  reason?: string;
  createdAt: number;
}
