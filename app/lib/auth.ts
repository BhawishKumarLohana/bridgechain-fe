import { apiGet } from "./api";

type BackendUser = { id: number; email: string; role: string };

export async function resolveAndStoreRole(email: string): Promise<string | null> {
  const users = await apiGet<BackendUser[]>("/api/v1/user");
  const match = users.find((u) => u.email === email);
  if (!match) return null;
  localStorage.setItem("bridgechain_role", match.role);
  localStorage.setItem("bridgechain_user_id", String(match.id));
  return match.role;
}

export function getStoredRole(): string | null {
  return localStorage.getItem("bridgechain_role");
}

export function getStoredUserId(): number | null {
  const id = localStorage.getItem("bridgechain_user_id");
  return id ? Number(id) : null;
}

export function roleToPortalPath(role: string): string {
  switch (role) {
    case "SME": return "/sme/dashboard";
    case "INVESTOR": return "/investor/dashboard";
    case "VALIDATOR": return "/validator/dashboard";
    case "ADMIN": return "/admin/dashboard";
    default: return "/login";
  }
}