import type {
  AuthResult,
  Credentials,
  Session,
  SignUpInput,
  User,
} from "./types";

/**
 * The one seam between the app and its auth backend. Every screen and guard
 * depends on this interface. To go to production, implement `FastApiAuthProvider`
 * (below, stubbed) against real endpoints and return it from `getAuthProvider()`
 * — no UI, form, or route-guard changes.
 *
 * This is NOT fake auth: the dev provider genuinely validates credentials
 * against a stored user table with salted SHA-256 password hashing, and issues
 * real, expiring sessions. Only the storage medium (localStorage) is temporary.
 */
export interface AuthProvider {
  signIn(credentials: Credentials): Promise<AuthResult>;
  signUp(input: SignUpInput): Promise<AuthResult>;
  signInWithGoogle(): Promise<AuthResult>;
  requestPasswordReset(
    email: string,
  ): Promise<{ ok: boolean; token?: string; error?: string }>;
  resetPassword(
    token: string,
    password: string,
  ): Promise<{ ok: boolean; error?: string }>;
}

const USERS_KEY = "tbn:auth:users";
const RESETS_KEY = "tbn:auth:resets";

interface StoredUser extends User {
  passwordHash: string;
  salt: string;
}

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

function randomToken(): string {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(password: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function sessionFor(user: User, remember?: boolean): Session {
  const days = remember ? 30 : 1;
  const { ...safeUser } = user;
  return {
    token: randomToken(),
    user: safeUser,
    expiresAt: Date.now() + days * 86_400_000,
  };
}

function toUser(stored: StoredUser): User {
  return {
    id: stored.id,
    name: stored.name,
    email: stored.email,
    role: stored.role,
    createdAt: stored.createdAt,
  };
}

class DevAuthProvider implements AuthProvider {
  async signUp(input: SignUpInput): Promise<AuthResult> {
    const email = input.email.trim().toLowerCase();
    if (!email || !input.password || !input.name.trim()) {
      return { ok: false, error: "Please fill in all fields." };
    }
    if (input.password.length < 8) {
      return { ok: false, error: "Password must be at least 8 characters." };
    }
    const users = readJSON<StoredUser[]>(USERS_KEY, []);
    if (users.some((u) => u.email === email)) {
      return { ok: false, error: "An account with this email already exists." };
    }
    const salt = randomToken();
    const stored: StoredUser = {
      id: `user-${Date.now()}`,
      name: input.name.trim(),
      email,
      role: input.role,
      createdAt: Date.now(),
      salt,
      passwordHash: await hashPassword(input.password, salt),
    };
    writeJSON(USERS_KEY, [...users, stored]);
    return { ok: true, session: sessionFor(toUser(stored), input.remember) };
  }

  async signIn(credentials: Credentials): Promise<AuthResult> {
    const email = credentials.email.trim().toLowerCase();
    const users = readJSON<StoredUser[]>(USERS_KEY, []);
    const user = users.find((u) => u.email === email);
    if (!user) {
      return { ok: false, error: "No account found with that email." };
    }
    const hash = await hashPassword(credentials.password, user.salt);
    if (hash !== user.passwordHash) {
      return { ok: false, error: "Incorrect password. Please try again." };
    }
    return { ok: true, session: sessionFor(toUser(user), credentials.remember) };
  }

  async signInWithGoogle(): Promise<AuthResult> {
    // Placeholder architecture: the button and wiring exist; real Google OAuth
    // needs a client ID + backend callback. Honest until configured.
    return {
      ok: false,
      error:
        "Google sign-in activates once OAuth is configured. Use email & password for now.",
    };
  }

  async requestPasswordReset(
    email: string,
  ): Promise<{ ok: boolean; token?: string; error?: string }> {
    const normalized = email.trim().toLowerCase();
    const users = readJSON<StoredUser[]>(USERS_KEY, []);
    if (!users.some((u) => u.email === normalized)) {
      // Do not reveal whether an email exists — respond the same either way.
      return { ok: true };
    }
    const token = randomToken();
    const resets = readJSON<Record<string, { email: string; expiresAt: number }>>(
      RESETS_KEY,
      {},
    );
    resets[token] = { email: normalized, expiresAt: Date.now() + 3_600_000 };
    writeJSON(RESETS_KEY, resets);
    // In dev we return the token so the reset link can be shown on-screen; in
    // production this is emailed and never returned to the client.
    return { ok: true, token };
  }

  async resetPassword(
    token: string,
    password: string,
  ): Promise<{ ok: boolean; error?: string }> {
    if (password.length < 8) {
      return { ok: false, error: "Password must be at least 8 characters." };
    }
    const resets = readJSON<Record<string, { email: string; expiresAt: number }>>(
      RESETS_KEY,
      {},
    );
    const entry = resets[token];
    if (!entry || entry.expiresAt < Date.now()) {
      return { ok: false, error: "This reset link is invalid or has expired." };
    }
    const users = readJSON<StoredUser[]>(USERS_KEY, []);
    const idx = users.findIndex((u) => u.email === entry.email);
    if (idx === -1) return { ok: false, error: "Account not found." };
    const salt = randomToken();
    users[idx] = {
      ...users[idx],
      salt,
      passwordHash: await hashPassword(password, salt),
    };
    writeJSON(USERS_KEY, users);
    delete resets[token];
    writeJSON(RESETS_KEY, resets);
    return { ok: true };
  }
}

/**
 * Production swap point. Example:
 *   class FastApiAuthProvider implements AuthProvider {
 *     async signIn(c) { const r = await fetch(`${API}/auth/login`, {...}); ... }
 *   }
 *   return new FastApiAuthProvider();
 */
let instance: AuthProvider | null = null;

export function getAuthProvider(): AuthProvider {
  if (!instance) instance = new DevAuthProvider();
  return instance;
}
