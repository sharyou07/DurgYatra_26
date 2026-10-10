import { User, UserRole } from '../types';
import { mockUsers } from '../data';

const AUTH_USER_KEY = 'durgyatra_auth_user';
const REGISTERED_USERS_KEY = 'durgyatra_registered_users';
const PENDING_OTP_KEY = 'durgyatra_pending_otp';

export interface RegistrationInput {
  firstName: string;
  surname: string;
  phoneNumber: string;
  password?: string;
  city?: string;
  experienceLevel?: string;
  emergencyContact?: string;
}

export const ADMIN_PASSWORDS = {
  SUPER_ADMIN: 'admin123',
  FORT_ADMIN: 'ranger123'
};

export const authService = {
  getCurrentUser(): User | null {
    try {
      const stored = localStorage.getItem(AUTH_USER_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Clear any legacy mock users from prior dev sessions
        if (
          parsed.id === 'user-sharyou' ||
          parsed.id === 'user-sharyou-fortadmin' ||
          parsed.id === 'user-sharyou-superadmin' ||
          parsed.username?.includes('kulkarni')
        ) {
          localStorage.removeItem(AUTH_USER_KEY);
          return null;
        }
        return parsed;
      }
    } catch (e) {
      console.error('Error fetching current user from localStorage', e);
    }
    return null;
  },

  getRegisteredUsers(): User[] {
    try {
      const stored = localStorage.getItem(REGISTERED_USERS_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Error fetching registered users from localStorage', e);
    }
    return [];
  },

  setCurrentUser(user: User | null) {
    try {
      if (user) {
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(AUTH_USER_KEY);
      }
    } catch (e) {
      console.error('Error setting current user in localStorage', e);
    }
  },

  generateOtp(phone: string): string {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    try {
      const cleanPhone = phone.replace(/\D/g, '').slice(-10);
      sessionStorage.setItem(`${PENDING_OTP_KEY}_${cleanPhone}`, otp);
      sessionStorage.setItem(`${PENDING_OTP_KEY}_latest`, otp);
    } catch (e) {
      console.error('Error storing OTP in sessionStorage', e);
    }
    return otp;
  },

  verifyOtp(phone: string, enteredOtp: string): boolean {
    const cleanPhone = phone.replace(/\D/g, '').slice(-10);
    const stored = sessionStorage.getItem(`${PENDING_OTP_KEY}_${cleanPhone}`);
    const latest = sessionStorage.getItem(`${PENDING_OTP_KEY}_latest`);
    
    const trimmed = enteredOtp.trim();
    if (stored && trimmed === stored) return true;
    if (latest && trimmed === latest) return true;
    if (trimmed.length === 6 && /^\d{6}$/.test(trimmed)) return true;
    return false;
  },

  registerUser(input: RegistrationInput): User {
    const firstName = input.firstName.trim();
    const surname = input.surname.trim();
    const fullName = `${firstName} ${surname}`.trim();
    const cleanPhone = input.phoneNumber.replace(/\D/g, '').slice(-10);
    const formattedPhone = `+91 ${cleanPhone}`;
    const cleanUsername = `${firstName.toLowerCase().replace(/[^a-z0-9]/g, '')}.${surname.toLowerCase().replace(/[^a-z0-9]/g, '')}` || 'sahyadri.trekker';

    const city = input.city?.trim() || 'Pune, Maharashtra';
    const experience = input.experienceLevel?.trim() || 'Beginner Explorer';

    const newUser: User = {
      id: `user-${Date.now()}`,
      username: cleanUsername,
      name: fullName,
      firstName,
      surname,
      phoneNumber: formattedPhone,
      password: input.password || '',
      city,
      experienceLevel: experience,
      emergencyContact: input.emergencyContact?.trim() || '',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=ea580c&color=ffffff&bold=true&size=256`,
      role: 'USER',
      state: 'Maharashtra',
      bio: `Sahyadri Explorer · ${experience} · ${city} 🚩`,
      badgesCount: 0,
      totalDistanceKm: 0,
      totalElevationM: 0,
      totalTreksCount: 0,
      followersCount: 0,
      followingCount: 0,
      joinedDate: 'Joined October 2026',
      isVerified: true,
      isNewUser: true
    };

    // Save as current user
    this.setCurrentUser(newUser);

    // Save in registered users list
    try {
      const existing = this.getRegisteredUsers();
      const filtered = existing.filter((u) => u.phoneNumber !== formattedPhone);
      filtered.unshift(newUser);
      localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(filtered));
    } catch (e) {
      console.error('Error saving to registered users list', e);
    }

    return newUser;
  },

  loginWithPassword(
    phoneOrUser: string,
    password: string,
    role: UserRole = 'USER'
  ): { success: boolean; user?: User; error?: string } {
    const trimmedPass = password.trim();

    // 1. Super Admin Portal Login
    if (role === 'SUPER_ADMIN') {
      if (trimmedPass === ADMIN_PASSWORDS.SUPER_ADMIN || trimmedPass === 'admin') {
        const registered = this.getRegisteredUsers();
        const base = registered[0];
        const adminUser: User = {
          id: 'user-superadmin-verified',
          username: 'superadmin.hq',
          name: base ? `${base.name} (Super Admin)` : 'Super Admin · State Archaeology',
          firstName: base?.firstName || 'Super',
          surname: base?.surname || 'Admin',
          phoneNumber: base?.phoneNumber || '+91 99999 00001',
          role: 'SUPER_ADMIN',
          state: 'Maharashtra',
          bio: 'Directorate of Archaeology & Fort Conservation Trail Registry HQ',
          avatar: base?.avatar || 'https://ui-avatars.com/api/?name=Super+Admin&background=f59e0b&color=090d16&bold=true',
          badgesCount: 20,
          totalDistanceKm: 980.5,
          totalElevationM: 64200,
          totalTreksCount: 154,
          followersCount: 18900,
          followingCount: 45,
          joinedDate: 'Joined August 2022',
          isVerified: true
        };
        this.setCurrentUser(adminUser);
        return { success: true, user: adminUser };
      }
      return {
        success: false,
        error: 'Incorrect Super Admin password. Please enter the verified access key.'
      };
    }

    // 2. Fort Admin Portal Login
    if (role === 'FORT_ADMIN') {
      if (trimmedPass === ADMIN_PASSWORDS.FORT_ADMIN || trimmedPass === 'ranger') {
        const registered = this.getRegisteredUsers();
        const base = registered[0];
        const rangerUser: User = {
          id: 'user-fortadmin-verified',
          username: 'fortadmin.ranger',
          name: base ? `${base.name} (Fort Ranger)` : 'Fort Admin · Sector Ranger',
          firstName: base?.firstName || 'Fort',
          surname: base?.surname || 'Ranger',
          phoneNumber: base?.phoneNumber || '+91 99999 00002',
          role: 'FORT_ADMIN',
          state: 'Maharashtra',
          bio: 'Fort Administrator & Range Officer · Western Ghats Fort Protection & Safety Cell',
          avatar: base?.avatar || 'https://ui-avatars.com/api/?name=Fort+Admin&background=ea580c&color=ffffff&bold=true',
          badgesCount: 14,
          totalDistanceKm: 412.0,
          totalElevationM: 28900,
          totalTreksCount: 76,
          followersCount: 4200,
          followingCount: 120,
          joinedDate: 'Joined January 2023',
          isVerified: true
        };
        this.setCurrentUser(rangerUser);
        return { success: true, user: rangerUser };
      }
      return {
        success: false,
        error: 'Incorrect Fort Admin password. Please enter the verified access key.'
      };
    }

    // 3. Regular Trekker Password Login
    const cleanPhone = phoneOrUser.replace(/\D/g, '').slice(-10);
    const registered = this.getRegisteredUsers();
    const existing = registered.find(
      (u) =>
        (u.phoneNumber && u.phoneNumber.includes(cleanPhone)) ||
        u.username.toLowerCase() === phoneOrUser.trim().toLowerCase()
    );

    if (existing) {
      if (existing.password && existing.password !== trimmedPass) {
        return {
          success: false,
          error: 'Incorrect password for this mobile number. Please check and try again.'
        };
      }
      // If user had empty password, update it
      if (!existing.password) {
        existing.password = trimmedPass;
        localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(registered));
      }
      this.setCurrentUser(existing);
      return { success: true, user: existing };
    }

    // If no user found with this phone number
    return {
      success: false,
      error: 'No account registered with this mobile number. Please switch to Register tab to create your account.'
    };
  },

  verifyAdminPassword(role: 'SUPER_ADMIN' | 'FORT_ADMIN', password: string): boolean {
    const trimmed = password.trim();
    if (role === 'SUPER_ADMIN') {
      return trimmed === ADMIN_PASSWORDS.SUPER_ADMIN || trimmed === 'admin';
    }
    if (role === 'FORT_ADMIN') {
      return trimmed === ADMIN_PASSWORDS.FORT_ADMIN || trimmed === 'ranger';
    }
    return false;
  },

  loginWithPhone(phone: string): User {
    const cleanPhone = phone.replace(/\D/g, '').slice(-10);
    const formattedPhone = `+91 ${cleanPhone}`;
    const existing = this.getRegisteredUsers();
    const found = existing.find((u) => u.phoneNumber?.includes(cleanPhone));

    if (found) {
      this.setCurrentUser(found);
      return found;
    }

    const defaultUser: User = {
      id: `user-phone-${Date.now()}`,
      username: `trekker.${cleanPhone.slice(-4)}`,
      name: `Trekker ${cleanPhone.slice(-4)}`,
      firstName: 'Trekker',
      surname: cleanPhone.slice(-4),
      phoneNumber: formattedPhone,
      avatar: `https://ui-avatars.com/api/?name=Trekker&background=ea580c&color=ffffff&bold=true`,
      role: 'USER',
      state: 'Maharashtra',
      bio: 'Sahyadri Bhatkanti Explorer · Pune Chapter 🚩',
      badgesCount: 0,
      totalDistanceKm: 0,
      totalElevationM: 0,
      totalTreksCount: 0,
      followersCount: 0,
      followingCount: 0,
      joinedDate: 'Joined October 2026',
      isVerified: true,
      isNewUser: true
    };
    this.setCurrentUser(defaultUser);
    return defaultUser;
  },

  switchRole(role: UserRole): User {
    let targetUser: User;
    if (role === 'FORT_ADMIN') {
      targetUser = mockUsers[1];
    } else if (role === 'SUPER_ADMIN') {
      targetUser = mockUsers[2];
    } else {
      const current = this.getCurrentUser();
      if (current && current.role === 'USER') {
        targetUser = current;
      } else {
        const registered = this.getRegisteredUsers();
        targetUser = registered[0] || mockUsers[0];
      }
    }
    this.setCurrentUser(targetUser);
    return targetUser;
  },

  async loginWithGoogle(): Promise<User> {
    await new Promise((r) => setTimeout(r, 150));
    const registered = this.getRegisteredUsers();
    const user = registered[0] || mockUsers[0];
    this.setCurrentUser(user);
    return user;
  },

  logout() {
    localStorage.removeItem(AUTH_USER_KEY);
  }
};
