import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { authService, RegistrationInput } from '../services/authService';

export const DEFAULT_GUEST_USER: User = {
  id: 'guest',
  username: 'guest',
  name: 'Trekker',
  firstName: 'Guest',
  surname: 'Trekker',
  avatar: 'https://ui-avatars.com/api/?name=Trekker&background=d97706&color=090d16&bold=true',
  role: 'USER',
  state: 'Maharashtra',
  bio: 'Sahyadri Bhatkanti Explorer · Trail Telemetry & Cultural Heritage 🚩',
  badgesCount: 0,
  totalDistanceKm: 0,
  totalElevationM: 0,
  totalTreksCount: 0,
  followersCount: 0,
  followingCount: 0,
  joinedDate: 'Joined October 2026',
  isVerified: false,
  isNewUser: true
};

interface AuthContextType {
  user: User;
  role: UserRole;
  isAuthenticated: boolean;
  login: (provider: 'google' | 'phone', phone?: string) => Promise<User>;
  loginWithPassword: (
    phoneOrUser: string,
    password: string,
    role?: UserRole
  ) => Promise<{ success: boolean; user?: User; error?: string }>;
  register: (input: RegistrationInput) => Promise<User>;
  sendOtp: (phone: string) => Promise<string>;
  verifyOtp: (phone: string, otp: string) => Promise<boolean>;
  verifyAdminPassword: (role: 'SUPER_ADMIN' | 'FORT_ADMIN', password: string) => boolean;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  updateUser: (updated: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>(() => {
    const existing = authService.getCurrentUser();
    return existing || DEFAULT_GUEST_USER;
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return authService.getCurrentUser() !== null;
  });

  useEffect(() => {
    if (isAuthenticated && user.id !== 'guest') {
      authService.setCurrentUser(user);
    }
  }, [user, isAuthenticated]);

  const handleSwitchRole = (newRole: UserRole) => {
    const updated = authService.switchRole(newRole);
    setUser(updated);
    setIsAuthenticated(true);
  };

  const login = async (provider: 'google' | 'phone', phone?: string): Promise<User> => {
    let u: User;
    if (provider === 'google') {
      u = await authService.loginWithGoogle();
    } else {
      u = authService.loginWithPhone(phone || '+919822012345');
    }
    setUser(u);
    setIsAuthenticated(true);
    return u;
  };

  const loginWithPassword = async (
    phoneOrUser: string,
    password: string,
    role: UserRole = 'USER'
  ): Promise<{ success: boolean; user?: User; error?: string }> => {
    await new Promise((r) => setTimeout(r, 200));
    const result = authService.loginWithPassword(phoneOrUser, password, role);
    if (result.success && result.user) {
      setUser(result.user);
      setIsAuthenticated(true);
    }
    return result;
  };

  const register = async (input: RegistrationInput): Promise<User> => {
    const newUser = authService.registerUser(input);
    setUser(newUser);
    setIsAuthenticated(true);
    return newUser;
  };

  const sendOtp = async (phone: string): Promise<string> => {
    await new Promise((r) => setTimeout(r, 200));
    return authService.generateOtp(phone);
  };

  const verifyOtp = async (phone: string, otp: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 200));
    return authService.verifyOtp(phone, otp);
  };

  const verifyAdminPassword = (role: 'SUPER_ADMIN' | 'FORT_ADMIN', password: string): boolean => {
    return authService.verifyAdminPassword(role, password);
  };

  const logout = () => {
    authService.logout();
    setUser(DEFAULT_GUEST_USER);
    setIsAuthenticated(false);
  };

  const updateUser = (updated: Partial<User>) => {
    setUser((prev) => {
      const next = { ...prev, ...updated };
      authService.setCurrentUser(next);
      return next;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user.role,
        isAuthenticated,
        login,
        loginWithPassword,
        register,
        sendOtp,
        verifyOtp,
        verifyAdminPassword,
        logout,
        switchRole: handleSwitchRole,
        updateUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
