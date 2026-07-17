
export interface PendingAdmin {
  name: string;
  username: string;
  email: string;
  passwordHash: string;
  otp: number;
  expiresAt: number; // epoch ms
  phone?:number;
}

const pendingSignups = new Map<string, PendingAdmin>();

export function savePendingAdmin(key: string, data: PendingAdmin): void {
  pendingSignups.set(key, data);
}

export function getPendingAdmin(key: string): PendingAdmin | undefined {
  return pendingSignups.get(key);
}

export function deletePendingAdmin(key: string): void {
  pendingSignups.delete(key);
}


