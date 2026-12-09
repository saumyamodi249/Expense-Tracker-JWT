import { create } from 'zustand';
import { hashPassword, signJwt, verifyJwt, verifyPassword } from '../auth/jwt';

export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  username: string;
  email: string;
}

interface StoredUser extends AuthUser {
  passwordHash: string;
  salt: string;
}

interface SignUpInput {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
}

interface SignInInput {
  identifier: string;
  password: string;
}

const initialSignInForm: SignInInput = {
  identifier: '',
  password: '',
};

const initialSignUpForm: SignUpInput = {
  firstName: '',
  lastName: '',
  username: '',
  email: '',
  password: '',
};

interface AuthStoreState {
  user: AuthUser | null;
  token: string | null;
  isLoaded: boolean;
  isSignedIn: boolean;
  signInForm: SignInInput;
  signInLoading: boolean;
  signInError: string | null;
  signUpForm: SignUpInput;
  signUpLoading: boolean;
  signUpError: string | null;
  logoutModalOpen: boolean;
  setSignInField: (field: keyof SignInInput, value: string) => void;
  resetSignInForm: () => void;
  setSignUpField: (field: keyof SignUpInput, value: string) => void;
  resetSignUpForm: () => void;
  setLogoutModalOpen: (open: boolean) => void;
  initAuth: () => Promise<void>;
  signIn: (identifier?: string, password?: string) => Promise<void>;
  signUp: (input?: SignUpInput) => Promise<void>;
  signOut: () => void;
}

const USERS_KEY = 'expense_tracker_jwt_users';
const TOKEN_KEY = 'expense_tracker_jwt_token';

function readUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as StoredUser[]) : [];
  } catch {
    return [];
  }
}

function toAuthUser(u: {
  id: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
}): AuthUser {
  return {
    id: u.id,
    firstName: u.firstName,
    lastName: u.lastName,
    fullName: `${u.firstName} ${u.lastName}`.trim(),
    username: u.username,
    email: u.email,
  };
}

export const useAuthStore = create<AuthStoreState>((set, get) => ({
  user: null,
  token: null,
  isLoaded: false,
  isSignedIn: false,
  signInForm: initialSignInForm,
  signInLoading: false,
  signInError: null,
  signUpForm: initialSignUpForm,
  signUpLoading: false,
  signUpError: null,
  logoutModalOpen: false,

  setSignInField: (field, value) =>
    set((state) => ({
      signInForm: { ...state.signInForm, [field]: value },
    })),

  resetSignInForm: () =>
    set({
      signInForm: initialSignInForm,
      signInError: null,
      signInLoading: false,
    }),

  setSignUpField: (field, value) =>
    set((state) => ({
      signUpForm: { ...state.signUpForm, [field]: value },
    })),

  resetSignUpForm: () =>
    set({
      signUpForm: initialSignUpForm,
      signUpError: null,
      signUpLoading: false,
    }),

  setLogoutModalOpen: (open) => set({ logoutModalOpen: open }),

  initAuth: async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      set({ isLoaded: true, isSignedIn: false, user: null, token: null });
      return;
    }

    const payload = await verifyJwt(token);
    if (!payload) {
      localStorage.removeItem(TOKEN_KEY);
      set({ isLoaded: true, isSignedIn: false, user: null, token: null });
      return;
    }

    set({
      user: toAuthUser({ ...payload, id: payload.sub }),
      token,
      isSignedIn: true,
      isLoaded: true,
    });
  },

  signIn: async (identifier, password) => {
    const form = get().signInForm;
    const rawIdentifier = identifier ?? form.identifier;
    const rawPassword = password ?? form.password;
    set({ signInLoading: true, signInError: null });

    try {
      const key = rawIdentifier.trim().toLowerCase();
      if (!key || !rawPassword) {
        throw new Error('Please enter your email/username and password.');
      }

      const record = readUsers().find(
        (u) => u.email.toLowerCase() === key || u.username.toLowerCase() === key
      );
      if (
        !record ||
        !(await verifyPassword(rawPassword, record.passwordHash, record.salt))
      ) {
        throw new Error('Invalid email/username or password.');
      }

      const token = await signJwt({
        sub: record.id,
        email: record.email,
        username: record.username,
        firstName: record.firstName,
        lastName: record.lastName,
      });

      localStorage.setItem(TOKEN_KEY, token);
      set({
        user: toAuthUser(record),
        token,
        isSignedIn: true,
        isLoaded: true,
        signInForm: initialSignInForm,
        signInLoading: false,
        signInError: null,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to sign in.';
      set({ signInError: msg, signInLoading: false });
      throw err;
    }
  },

  signUp: async (input) => {
    const form = input ?? get().signUpForm;
    set({ signUpLoading: true, signUpError: null });
    try {
      const cleanEmail = form.email.trim().toLowerCase();
      const cleanUsername = form.username.trim();
      const cleanFirst = form.firstName.trim();
      const cleanLast = form.lastName.trim();
      const password = form.password;

      if (!cleanFirst || !cleanUsername || !cleanEmail || !password) {
        throw new Error('Please fill in all required fields.');
      }
      if (password.length < 6) {
        throw new Error('Password must be at least 6 characters.');
      }

      const users = readUsers();
      if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
        throw new Error('An account with this email already exists.');
      }
      if (users.some((u) => u.username.toLowerCase() === cleanUsername.toLowerCase())) {
        throw new Error('This username is already taken.');
      }

      const { hash, salt } = await hashPassword(password);
      const id = `user_${crypto.randomUUID()}`;
      const record: StoredUser = {
        id,
        firstName: cleanFirst,
        lastName: cleanLast,
        fullName: `${cleanFirst} ${cleanLast}`.trim(),
        username: cleanUsername,
        email: cleanEmail,
        passwordHash: hash,
        salt,
      };

      localStorage.setItem(USERS_KEY, JSON.stringify([...users, record]));

      const token = await signJwt({
        sub: id,
        email: cleanEmail,
        username: cleanUsername,
        firstName: cleanFirst,
        lastName: cleanLast,
      });

      localStorage.setItem(TOKEN_KEY, token);
      set({
        user: toAuthUser(record),
        token,
        isSignedIn: true,
        isLoaded: true,
        signUpForm: initialSignUpForm,
        signUpLoading: false,
        signUpError: null,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to create account.';
      set({ signUpError: msg, signUpLoading: false });
      throw err;
    }
  },

  signOut: () => {
    localStorage.removeItem(TOKEN_KEY);
    set({ user: null, token: null, isSignedIn: false, isLoaded: true });
  },
}));

if (typeof window !== 'undefined') {
  void useAuthStore.getState().initAuth();
}

export default useAuthStore;
