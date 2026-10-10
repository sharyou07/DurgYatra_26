import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import {
  Mountain,
  Phone,
  User as UserIcon,
  MapPin,
  Compass,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  RefreshCw,
  Bell,
  Lock,
  Eye,
  EyeOff,
  Shield,
  Key
} from 'lucide-react';

interface AuthGatewayProps {
  initialTab?: 'register' | 'login';
  onSuccess?: () => void;
  className?: string;
  isCompact?: boolean;
}

export const AuthGateway: React.FC<AuthGatewayProps> = ({
  initialTab = 'register',
  onSuccess,
  className = '',
  isCompact = false
}) => {
  const { register, loginWithPassword, sendOtp, verifyOtp } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'register' | 'login'>(initialTab);
  const [step, setStep] = useState<'form' | 'otp' | 'success'>('form');

  // Registration Form State
  const [firstName, setFirstName] = useState('');
  const [surname, setSurname] = useState('');
  const [phone, setPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [city, setCity] = useState('Pune');
  const [experienceLevel, setExperienceLevel] = useState('Beginner Explorer');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [regError, setRegError] = useState('');

  // Login Form State
  const [loginMode, setLoginMode] = useState<'trekker' | 'admin'>('trekker');
  const [loginPhone, setLoginPhone] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginMethod, setLoginMethod] = useState<'password' | 'otp'>('password');
  const [loginError, setLoginError] = useState('');

  // Admin Login State
  const [adminRole, setAdminRole] = useState<'SUPER_ADMIN' | 'FORT_ADMIN'>('SUPER_ADMIN');
  const [adminPassword, setAdminPassword] = useState('');
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  const [adminError, setAdminError] = useState('');

  // OTP State
  const [generatedOtp, setGeneratedOtp] = useState<string>('');
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const [showSimulatedSms, setShowSimulatedSms] = useState(false);

  const otpInputsRef = useRef<(HTMLInputElement | null)[]>([]);

  // Timer for resend
  useEffect(() => {
    let interval: any;
    if (step === 'otp' && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, resendTimer]);

  // Focus first OTP input on step change
  useEffect(() => {
    if (step === 'otp') {
      setTimeout(() => {
        otpInputsRef.current[0]?.focus();
      }, 200);
    }
  }, [step]);

  // Handle Registration Submit -> Trigger OTP
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');

    if (!firstName.trim() || !surname.trim()) {
      setRegError('Please enter both your First Name and Surname.');
      return;
    }

    const cleanNumber = phone.replace(/\D/g, '');
    if (cleanNumber.length < 10) {
      setRegError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (regPassword.length < 6) {
      setRegError('Password must be at least 6 characters long.');
      return;
    }

    if (regPassword !== confirmPassword) {
      setRegError('Passwords do not match. Please verify your password confirmation.');
      return;
    }

    setIsSubmitting(true);
    try {
      const code = await sendOtp(phone);
      setGeneratedOtp(code);
      setStep('otp');
      setResendTimer(30);
      setShowSimulatedSms(true);
    } catch (err) {
      console.error('Failed to send OTP', err);
      setRegError('Could not send verification OTP. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle Trekker Password Login
  const handleTrekkerPasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    const cleanNumber = loginPhone.replace(/\D/g, '');
    if (cleanNumber.length < 10) {
      setLoginError('Please enter your 10-digit registered mobile number.');
      return;
    }

    if (!loginPassword.trim()) {
      setLoginError('Please enter your password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await loginWithPassword(loginPhone, loginPassword, 'USER');
      if (result.success && result.user) {
        setStep('success');
        setTimeout(() => {
          if (onSuccess) onSuccess();
          else navigate('/profile');
        }, 1000);
      } else {
        setLoginError(result.error || 'Password verification failed. Incorrect credentials.');
      }
    } catch (err) {
      console.error('Login error', err);
      setLoginError('An error occurred during verification.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle Trekker OTP Login
  const handleTrekkerOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const cleanNumber = loginPhone.replace(/\D/g, '');
    if (cleanNumber.length < 10) {
      setLoginError('Please enter your registered 10-digit mobile number.');
      return;
    }

    setIsSubmitting(true);
    try {
      const code = await sendOtp(loginPhone);
      setGeneratedOtp(code);
      setStep('otp');
      setResendTimer(30);
      setShowSimulatedSms(true);
    } catch (err) {
      console.error('Failed to send OTP', err);
      setLoginError('Could not send OTP.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle Admin Portal Password Login
  const handleAdminPasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError('');

    if (!adminPassword.trim()) {
      setAdminError('Please enter the officer access password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await loginWithPassword('', adminPassword, adminRole);
      if (result.success && result.user) {
        setStep('success');
        setTimeout(() => {
          if (onSuccess) onSuccess();
          else navigate('/admin');
        }, 1000);
      } else {
        setAdminError(result.error || 'Password verification failed. Access denied.');
      }
    } catch (err) {
      console.error('Admin login error', err);
      setAdminError('Verification error.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Auto-fill OTP helper
  const handleAutoFillOtp = () => {
    if (!generatedOtp) return;
    const digits = generatedOtp.split('');
    setOtpDigits(digits);
    setOtpError('');
    otpInputsRef.current[5]?.focus();
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) {
      const pasted = value.replace(/\D/g, '').slice(0, 6);
      if (pasted) {
        const nextDigits = [...otpDigits];
        for (let i = 0; i < 6; i++) {
          nextDigits[i] = pasted[i] || '';
        }
        setOtpDigits(nextDigits);
        const nextFocus = Math.min(pasted.length, 5);
        otpInputsRef.current[nextFocus]?.focus();
        return;
      }
    }

    const singleDigit = value.slice(-1).replace(/\D/g, '');
    const nextDigits = [...otpDigits];
    nextDigits[index] = singleDigit;
    setOtpDigits(nextDigits);
    setOtpError('');

    if (singleDigit && index < 5) {
      otpInputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpInputsRef.current[index - 1]?.focus();
    }
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0) return;
    setIsSubmitting(true);
    try {
      const activePhone = activeTab === 'register' ? phone : loginPhone;
      const code = await sendOtp(activePhone);
      setGeneratedOtp(code);
      setOtpDigits(['', '', '', '', '', '']);
      setOtpError('');
      setResendTimer(30);
      setShowSimulatedSms(true);
    } catch (err) {
      console.error('Failed to resend OTP', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Complete OTP verification
  const handleVerifyOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const entered = otpDigits.join('');
    if (entered.length < 6) {
      setOtpError('Please enter all 6 digits of the OTP code.');
      return;
    }

    setIsSubmitting(true);
    setOtpError('');

    const targetPhone = activeTab === 'register' ? phone : loginPhone;
    const isValid = await verifyOtp(targetPhone, entered);

    if (!isValid && entered !== generatedOtp) {
      setOtpError('Invalid OTP code. Please check the code or tap Auto-fill.');
      setIsSubmitting(false);
      return;
    }

    if (activeTab === 'register') {
      await register({
        firstName,
        surname,
        phoneNumber: phone,
        password: regPassword,
        city,
        experienceLevel,
        emergencyContact
      });
    } else {
      await loginWithPassword(loginPhone, loginPassword || 'default', 'USER');
    }

    setStep('success');
    setIsSubmitting(false);

    setTimeout(() => {
      if (onSuccess) onSuccess();
      else navigate('/profile');
    }, 1100);
  };

  const activePhoneNumber = activeTab === 'register' ? phone : loginPhone;

  return (
    <div className={`relative w-full ${className}`}>
      {/* Floating Simulated SMS Notification Banner */}
      {showSimulatedSms && generatedOtp && step === 'otp' && (
        <div className="mb-4 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/40 text-left flex items-start gap-3 shadow-xl backdrop-blur-md">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 shrink-0 mt-0.5">
              <Bell className="w-4 h-4 animate-bounce" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-amber-400">
                  SMS · DurgYatra Auth
                </span>
                <span className="text-[10px] text-stone-400 font-mono">Just now</span>
              </div>
              <p className="text-xs text-stone-200 mt-1 leading-relaxed">
                Your Sahyadri Passport verification code is{' '}
                <span className="font-mono font-black text-amber-400 text-sm tracking-wider px-1.5 py-0.5 bg-stone-900 rounded border border-amber-500/30">
                  {generatedOtp}
                </span>
                . Valid for 10 minutes.
              </p>
              <button
                type="button"
                onClick={handleAutoFillOtp}
                className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500 text-stone-950 text-[11px] font-black hover:bg-amber-400 transition-all cursor-pointer shadow-md"
              >
                <Sparkles className="w-3 h-3" />
                <span>Tap to Auto-Fill Code ({generatedOtp})</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Container Card */}
      <div className="rounded-3xl border border-stone-800 bg-[#141824]/95 p-6 sm:p-8 shadow-2xl backdrop-blur-2xl">
        {step === 'form' && (
          <div className="space-y-6">
            {/* Tab Switcher: Register vs Login */}
            <div className="grid grid-cols-2 p-1.5 rounded-2xl bg-stone-950/80 border border-stone-800">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('register');
                  setRegError('');
                  setLoginError('');
                }}
                className={`py-2.5 px-4 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  activeTab === 'register'
                    ? 'bg-amber-600 text-stone-950 shadow-md shadow-amber-950/40'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Register (New Trekker)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('login');
                  setRegError('');
                  setLoginError('');
                }}
                className={`py-2.5 px-4 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  activeTab === 'login'
                    ? 'bg-amber-600 text-stone-950 shadow-md shadow-amber-950/40'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <UserIcon className="w-3.5 h-3.5" />
                <span>Log In (Existing)</span>
              </button>
            </div>

            {/* REGISTER TAB FORM */}
            {activeTab === 'register' && (
              <form onSubmit={handleRegisterSubmit} className="space-y-4 text-left">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-stone-100 font-display">
                    Create Your Trekker Passport
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-400 mt-0.5">
                    Register with your name, phone number, and password. An OTP will be sent to verify your number.
                  </p>
                </div>

                {regError && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold">
                    {regError}
                  </div>
                )}

                {/* First Name & Surname */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1.5">
                      First Name <span className="text-amber-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="e.g. Sharyou"
                      className="w-full bg-stone-950/90 border border-stone-800 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 placeholder:text-stone-600 focus:outline-none focus:border-amber-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1.5">
                      Surname / Last Name <span className="text-amber-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={surname}
                      onChange={(e) => setSurname(e.target.value)}
                      placeholder="e.g. Sanap"
                      className="w-full bg-stone-950/90 border border-stone-800 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 placeholder:text-stone-600 focus:outline-none focus:border-amber-500 transition-all"
                    />
                  </div>
                </div>

                {/* Mobile Number */}
                <div>
                  <label className="block text-xs font-bold text-stone-300 mb-1.5">
                    Mobile Number (For OTP Verification) <span className="text-amber-500">*</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-xs font-bold text-amber-500 select-none">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98220 12345"
                      className="flex-1 bg-stone-950/90 border border-stone-800 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 placeholder:text-stone-600 focus:outline-none focus:border-amber-500 transition-all"
                    />
                  </div>
                </div>

                {/* Password & Confirm Password */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1.5">
                      Set Password <span className="text-amber-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showRegPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="At least 6 characters"
                        className="w-full bg-stone-950/90 border border-stone-800 rounded-xl px-3.5 py-2.5 pr-10 text-sm text-stone-100 placeholder:text-stone-600 focus:outline-none focus:border-amber-500 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegPassword(!showRegPassword)}
                        className="absolute right-3 top-3 text-stone-400 hover:text-stone-200"
                        tabIndex={-1}
                      >
                        {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1.5">
                      Confirm Password <span className="text-amber-500">*</span>
                    </label>
                    <input
                      type={showRegPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className="w-full bg-stone-950/90 border border-stone-800 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 placeholder:text-stone-600 focus:outline-none focus:border-amber-500 transition-all"
                    />
                  </div>
                </div>

                {/* City & Trekker Experience Level */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1.5">
                      Home District / City
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-stone-950/90 border border-stone-800 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-stone-200 focus:outline-none focus:border-amber-500"
                    >
                      <option value="Pune">Pune</option>
                      <option value="Mumbai">Mumbai</option>
                      <option value="Nashik">Nashik</option>
                      <option value="Satara">Satara</option>
                      <option value="Kolhapur">Kolhapur</option>
                      <option value="Ahmednagar">Ahmednagar</option>
                      <option value="Chhatrapati Sambhajinagar">Chhatrapati Sambhajinagar</option>
                      <option value="Thane">Thane</option>
                      <option value="Other Maharashtra">Other Maharashtra</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1.5">
                      Trekking Experience
                    </label>
                    <select
                      value={experienceLevel}
                      onChange={(e) => setExperienceLevel(e.target.value)}
                      className="w-full bg-stone-950/90 border border-stone-800 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-stone-200 focus:outline-none focus:border-amber-500"
                    >
                      <option value="Beginner Explorer">Beginner Explorer (First-time)</option>
                      <option value="Intermediate Trekker">Intermediate Trekker (1–5 Forts)</option>
                      <option value="Sahyadri Mountaineer">Sahyadri Mountaineer (5+ Forts)</option>
                    </select>
                  </div>
                </div>

                {/* Emergency Contact */}
                <div>
                  <label className="block text-xs font-bold text-stone-400 mb-1.5">
                    Emergency Contact Number <span className="text-[10px] text-stone-500">(Optional)</span>
                  </label>
                  <input
                    type="tel"
                    value={emergencyContact}
                    onChange={(e) => setEmergencyContact(e.target.value)}
                    placeholder="98765 43210 (Family / Friend)"
                    className="w-full bg-stone-950/90 border border-stone-800 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 placeholder:text-stone-600 focus:outline-none focus:border-amber-500 transition-all"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-4 rounded-2xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-black text-sm shadow-xl shadow-amber-950/40 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Sending OTP...</span>
                    </>
                  ) : (
                    <>
                      <span>Continue & Verify Mobile OTP</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* LOGIN TAB FORM */}
            {activeTab === 'login' && (
              <div className="space-y-5 text-left">
                {/* Portal Mode Switcher: Trekker vs Admin */}
                <div className="flex items-center justify-between border-b border-stone-800/80 pb-3">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-stone-100 font-display">
                      {loginMode === 'trekker' ? 'Sign In to Your Account' : 'Officer & Admin Portal Login'}
                    </h2>
                    <p className="text-xs text-stone-400">
                      {loginMode === 'trekker'
                        ? 'Enter your credentials to open your Summit Passport.'
                        : 'Restricted verification gate for Directorate Super Admins & Fort Rangers.'}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 p-1 rounded-xl bg-stone-950 border border-stone-800 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setLoginMode('trekker');
                        setLoginError('');
                        setAdminError('');
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        loginMode === 'trekker'
                          ? 'bg-amber-600 text-stone-950'
                          : 'text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      Trekker
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLoginMode('admin');
                        setLoginError('');
                        setAdminError('');
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                        loginMode === 'admin'
                          ? 'bg-amber-500 text-stone-950 font-black'
                          : 'text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      <Shield className="w-3 h-3" />
                      <span>Admin Portal</span>
                    </button>
                  </div>
                </div>

                {/* 1. TREKKER LOGIN FORM */}
                {loginMode === 'trekker' && (
                  <form
                    onSubmit={
                      loginMethod === 'password'
                        ? handleTrekkerPasswordLogin
                        : handleTrekkerOtpSubmit
                    }
                    className="space-y-4"
                  >
                    {loginError && (
                      <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold">
                        {loginError}
                      </div>
                    )}

                    {/* Mobile Number */}
                    <div>
                      <label className="block text-xs font-bold text-stone-300 mb-1.5">
                        Registered Mobile Number
                      </label>
                      <div className="flex items-center gap-2">
                        <span className="px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-xs font-bold text-amber-500 select-none">
                          +91
                        </span>
                        <input
                          type="tel"
                          required
                          value={loginPhone}
                          onChange={(e) => setLoginPhone(e.target.value)}
                          placeholder="98220 12345"
                          className="flex-1 bg-stone-950/90 border border-stone-800 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 placeholder:text-stone-600 focus:outline-none focus:border-amber-500 transition-all"
                        />
                      </div>
                    </div>

                    {/* Password Field (when in password mode) */}
                    {loginMethod === 'password' && (
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-xs font-bold text-stone-300">
                            Account Password
                          </label>
                          <button
                            type="button"
                            onClick={() => setLoginMethod('otp')}
                            className="text-[11px] text-amber-400 hover:underline cursor-pointer"
                          >
                            Sign in with Mobile OTP instead
                          </button>
                        </div>
                        <div className="relative">
                          <input
                            type={showLoginPassword ? 'text' : 'password'}
                            required
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                            placeholder="Enter your account password"
                            className="w-full bg-stone-950/90 border border-stone-800 rounded-xl px-3.5 py-2.5 pr-10 text-sm text-stone-100 placeholder:text-stone-600 focus:outline-none focus:border-amber-500 transition-all"
                          />
                          <button
                            type="button"
                            onClick={() => setShowLoginPassword(!showLoginPassword)}
                            className="absolute right-3 top-3 text-stone-400 hover:text-stone-200"
                            tabIndex={-1}
                          >
                            {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    )}

                    {loginMethod === 'otp' && (
                      <div className="flex items-center justify-between text-xs text-stone-400">
                        <span>An OTP will be sent to verify your number.</span>
                        <button
                          type="button"
                          onClick={() => setLoginMethod('password')}
                          className="text-amber-400 hover:underline cursor-pointer font-semibold"
                        >
                          Use Password instead
                        </button>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-4 rounded-2xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-black text-sm shadow-xl shadow-amber-950/40 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Verifying Credentials...</span>
                        </>
                      ) : (
                        <>
                          <span>
                            {loginMethod === 'password'
                              ? 'Verify Password & Sign In'
                              : 'Send Verification OTP'}
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}

                {/* 2. ADMIN PORTAL LOGIN FORM */}
                {loginMode === 'admin' && (
                  <form onSubmit={handleAdminPasswordLogin} className="space-y-4">
                    {adminError && (
                      <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold">
                        {adminError}
                      </div>
                    )}

                    {/* Role Selection */}
                    <div>
                      <label className="block text-xs font-bold text-stone-300 mb-1.5">
                        Select Administrative Desk
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setAdminRole('SUPER_ADMIN')}
                          className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                            adminRole === 'SUPER_ADMIN'
                              ? 'bg-amber-500/15 border-amber-500 text-amber-300'
                              : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
                          }`}
                        >
                          <span className="font-black text-xs block">Super Admin</span>
                          <span className="text-[10px] text-stone-400">Archaeology & Council HQ</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setAdminRole('FORT_ADMIN')}
                          className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                            adminRole === 'FORT_ADMIN'
                              ? 'bg-amber-500/15 border-amber-500 text-amber-300'
                              : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
                          }`}
                        >
                          <span className="font-black text-xs block">Fort Admin</span>
                          <span className="text-[10px] text-stone-400">Sector Ranger Officer</span>
                        </button>
                      </div>
                    </div>

                    {/* Admin Access Password */}
                    <div>
                      <label className="block text-xs font-bold text-stone-300 mb-1.5">
                        Officer Access Password <span className="text-amber-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type={showAdminPassword ? 'text' : 'password'}
                          required
                          value={adminPassword}
                          onChange={(e) => setAdminPassword(e.target.value)}
                          placeholder={
                            adminRole === 'SUPER_ADMIN'
                              ? 'Enter Super Admin Password (admin123)'
                              : 'Enter Fort Admin Password (ranger123)'
                          }
                          className="w-full bg-stone-950/90 border border-stone-800 rounded-xl px-3.5 py-2.5 pr-10 text-sm text-stone-100 placeholder:text-stone-600 focus:outline-none focus:border-amber-500 transition-all font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => setShowAdminPassword(!showAdminPassword)}
                          className="absolute right-3 top-3 text-stone-400 hover:text-stone-200"
                          tabIndex={-1}
                        >
                          {showAdminPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      <p className="text-[11px] text-stone-500 mt-1 italic">
                        Authorized passwords: <span className="font-mono text-stone-400 font-bold">admin123</span> (Super Admin) · <span className="font-mono text-stone-400 font-bold">ranger123</span> (Fort Ranger)
                      </p>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-sm shadow-xl shadow-amber-950/40 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Verifying Officer Clearance...</span>
                        </>
                      ) : (
                        <>
                          <Key className="w-4 h-4" />
                          <span>
                            Verify Password & Enter{' '}
                            {adminRole === 'SUPER_ADMIN' ? 'Super Admin' : 'Fort Admin'} Portal
                          </span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        )}

        {/* Step 2: OTP Verification Screen */}
        {step === 'otp' && (
          <div className="space-y-6 text-left animate-in fade-in zoom-in-95 duration-200">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold mb-3">
                <Phone className="w-3.5 h-3.5" />
                <span>Mobile OTP Verification</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-stone-100 font-display">
                Enter Verification Code
              </h2>
              <p className="text-xs sm:text-sm text-stone-400 mt-1">
                We sent a 6-digit code to{' '}
                <span className="text-stone-200 font-bold font-mono">+91 {activePhoneNumber}</span>.{' '}
                <button
                  type="button"
                  onClick={() => setStep('form')}
                  className="text-amber-400 hover:underline font-semibold cursor-pointer"
                >
                  Edit number
                </button>
              </p>
            </div>

            {/* 6-box OTP Input */}
            <div>
              <div className="flex items-center justify-between gap-2 max-w-sm mx-auto">
                {otpDigits.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      otpInputsRef.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(idx, e)}
                    className="w-12 h-14 sm:w-13 sm:h-16 text-center text-xl sm:text-2xl font-black font-mono rounded-2xl bg-stone-950 border border-stone-700 text-amber-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/30 transition-all"
                  />
                ))}
              </div>

              {otpError && (
                <p className="text-xs text-rose-400 font-semibold text-center mt-2 animate-shake">
                  {otpError}
                </p>
              )}
            </div>

            {/* Action buttons */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => handleVerifyOtp()}
                disabled={isSubmitting}
                className="w-full py-3.5 px-4 rounded-2xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-black text-sm shadow-xl shadow-amber-950/40 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Verifying Passport...</span>
                  </>
                ) : (
                  <>
                    <span>Verify & Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-between text-xs text-stone-400 pt-1">
                <button
                  type="button"
                  onClick={() => setStep('form')}
                  className="hover:text-stone-200 transition-colors cursor-pointer"
                >
                  ← Back to details
                </button>

                <div>
                  {resendTimer > 0 ? (
                    <span className="text-stone-500 font-mono">
                      Resend in <span className="text-stone-300 font-bold">{resendTimer}s</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      className="text-amber-400 hover:text-amber-300 font-bold cursor-pointer"
                    >
                      Resend OTP Code
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Success Screen */}
        {step === 'success' && (
          <div className="py-8 space-y-4 text-center animate-in fade-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-2xl">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black text-stone-100 font-display">
                Credentials Verified!
              </h3>
              <p className="text-xs sm:text-sm text-stone-400 max-w-sm mx-auto">
                Opening your authenticated portal...
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-900 border border-stone-800 text-xs text-amber-400 font-mono">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Redirecting...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
