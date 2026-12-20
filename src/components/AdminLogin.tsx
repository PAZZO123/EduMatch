/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// MOCK ROLE-BASED AUTHENTICATION — replace with secure backend authentication and authorization before production.

import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Loader2, ShieldAlert } from 'lucide-react';
import { authService } from '../services/auth';
import logoMark from '../assets/logo.svg';
import { PlacementOrbit } from './AuthArt';

import './auth.css';

interface AdminLoginProps {
  onLoginSuccess: () => void;
  onBackToLanding: () => void;
  initialMode?: 'login' | 'signup';
}

type Mode = 'login' | 'signup' | 'forgot' | 'pending';

/** Each view's heading, split so the second part can carry the accent colour as on the public site. */
const HEADINGS: Record<Mode, [string, string]> = {
  login: ['Welcome', 'back.'],
  signup: ['Create your', 'account.'],
  forgot: ['Reset your', 'password.'],
  pending: ['Almost', 'there.'],
};

/** Demo sign-ins. Keep these in sync with the passwords in backend/.env. */
const DEMO_ACCOUNTS = [
  { label: 'Super Admin', email: 'superadmin@edumatch.rw', password: 'l7auU3U3y55eDIF2' },
  { label: 'Placement Admin', email: 'placement@edumatch.rw', password: 'Placement@2026' },
  { label: 'School Admin', email: 'school@edumatch.rw', password: 'q11XpKtpfvWs2RN5' },
  { label: 'Placement Officer', email: 'officer@edumatch.rw', password: 'REnElTpJ9AKSyhtm' },
] as const;

/** The side panel with the animated placement scene. Hidden on narrow screens. */
const AuthStory: React.FC = () => {
  const [paused, setPaused] = useState(false);

  return (
    <aside className="auth-story" aria-labelledby="auth-story-title">
      <h2 id="auth-story-title">
        Better placements
        <br />
        <em>begin here.</em>
      </h2>
      <p>Bring student potential and school opportunity together, with a little help from AI.</p>
      <PlacementOrbit paused={paused} />
      <button type="button" className="auth-motion-toggle" onClick={() => setPaused(!paused)} aria-pressed={paused}>
        {paused ? 'Play animation' : 'Pause animation'}
      </button>
    </aside>
  );
};

type PasswordInputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  visible: boolean;
  onToggle: () => void;
  /** Used in the toggle's accessible name. */
  toggleName: string;
};

const PasswordInput: React.FC<PasswordInputProps> = ({ visible, onToggle, toggleName, ...input }) => (
  <div className="auth-password">
    <input {...input} type={visible ? 'text' : 'password'} required />
    <button type="button" onClick={onToggle} aria-label={`${visible ? 'Hide' : 'Show'} ${toggleName}`} aria-pressed={visible}>
      {visible ? <EyeOff size={18} /> : <Eye size={18} />}
    </button>
  </div>
);

/** The same pill with an arrow chip the public site uses for its main action. */
const SubmitButton: React.FC<{ busy?: boolean; children: React.ReactNode }> = ({ busy = false, children }) => (
  <button type="submit" className="auth-submit has-arrow" disabled={busy}>
    <span>{children}</span>
    <span className="auth-submit-chip" aria-hidden="true">
      {busy ? <Loader2 size={18} className="animate-spin" /> : <ArrowRight size={18} />}
    </span>
  </button>
);

export const AdminLogin: React.FC<AdminLoginProps> = ({
  onLoginSuccess,
  onBackToLanding,
  initialMode = 'login'
}) => {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [pendingMessage, setPendingMessage] = useState('');

  // Form Fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<'Placement Officer' | 'School Administrator'>('Placement Officer');

  const [selectedDemo, setSelectedDemo] = useState<string | null>(null);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Password recovery (simulated in this prototype)
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState(false);

  // Handle Login Submit
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email.trim() || !password.trim()) {
      setErrorMessage('Please enter your email address and password.');
      return;
    }

    setIsLoading(true);

    try {
      const result = await authService.login(email, password);

      if (result.success) {
        onLoginSuccess();
      } else {
        setErrorMessage(result.error || 'Invalid email or password.');
      }
    } catch {
      setErrorMessage('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Sign-Up Submit
  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim() || !email.trim() || !password.trim()) {
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    if (password.length < 8) {
      setErrorMessage('Password must be at least 8 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match. Please verify your password.');
      return;
    }

    // Role safety verification: Never allow Super Admin in public signup
    if (role !== 'Placement Officer' && role !== 'School Administrator') {
      setErrorMessage('Unauthorized role selected.');
      return;
    }

    setIsLoading(true);

    try {
      const result = await authService.register({
        name: fullName,
        email,
        password,
        role
      });

      if (result.success) {
        onLoginSuccess();
      } else if (result.pending) {
        // The account exists but an administrator has to activate it. That is good news, not an error.
        setPendingMessage(result.error || 'Your account was created and is waiting for activation.');
        setPassword('');
        setConfirmPassword('');
        setMode('pending');
      } else {
        setErrorMessage(result.error || 'Registration could not be completed.');
      }
    } catch {
      setErrorMessage('An error occurred during account creation.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail.trim()) return;
    setForgotSuccess(true);
  };

  const showView = (next: Mode) => {
    setMode(next);
    setErrorMessage(null);
    if (next === 'forgot') {
      setForgotEmail(email);
      setForgotSuccess(false);
    }
  };

  // Move focus to the new heading when the view changes, so keyboard and screen reader users follow along.
  const headingRef = useRef<HTMLHeadingElement>(null);
  const shownMode = useRef(mode);
  useEffect(() => {
    if (shownMode.current === mode) return;
    shownMode.current = mode;
    headingRef.current?.focus();
  }, [mode]);

  const [first, accent] = HEADINGS[mode];

  return (
    <div className="auth-page">
      <AuthStory />

      <main className="auth-panel">
        <header className="auth-top">
          <button type="button" className="auth-brand" onClick={onBackToLanding} aria-label="EduMatch AI home">
            <img src={logoMark} alt="" width={40} height={40} />
            <span>
              EduMatch<em> AI</em>
            </span>
          </button>
          <button type="button" className="auth-back" onClick={onBackToLanding}>
            <ArrowLeft size={16} /> Back to website
          </button>
        </header>

        <div className="auth-wrap" key={mode}>
          <h1 ref={headingRef} tabIndex={-1} id="auth-title">
            {first} <em>{accent}</em>
          </h1>
          <p className="auth-lead">
            {mode === 'login' && 'Sign in to open your placement workspace.'}
            {mode === 'signup' && 'For placement officers and school administrators.'}
            {mode === 'forgot' && 'Enter the email on your account. Password recovery is simulated in this prototype.'}
            {mode === 'pending' && pendingMessage}
          </p>

          {errorMessage && (
            <div className="auth-error" role="alert">
              <ShieldAlert size={18} />
              <span>{errorMessage}</span>
            </div>
          )}

          {(mode === 'login' || mode === 'signup') && (
            <form
              onSubmit={mode === 'login' ? handleLoginSubmit : handleSignUpSubmit}
              className="auth-form"
              aria-labelledby="auth-title"
              aria-busy={isLoading}
            >
              {mode === 'signup' && (
                <div className="auth-field">
                  <label htmlFor="auth-name">Full name</label>
                  <input id="auth-name" name="name" autoComplete="name" required value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Your full name" disabled={isLoading} />
                </div>
              )}

              <div className="auth-field">
                <label htmlFor="auth-email">Email address</label>
                <input id="auth-email" name="email" type="email" autoComplete="username" autoCapitalize="none" spellCheck={false} required value={email} onChange={e => { setEmail(e.target.value); }} placeholder="you@example.com" disabled={isLoading} />
              </div>

              {mode === 'signup' && (
                <div className="auth-field">
                  <label htmlFor="auth-role">Account role</label>
                  <select id="auth-role" value={role} onChange={e => setRole(e.target.value as typeof role)} disabled={isLoading}>
                    <option value="Placement Officer">Placement Officer</option>
                    <option value="School Administrator">School Administrator</option>
                  </select>
                  <p className="auth-hint">Administrator accounts are managed by your organization.</p>
                </div>
              )}

              <div className="auth-field">
                <div className="auth-label-row">
                  <label htmlFor="auth-password">Password</label>
                  {mode === 'login' && (
                    <button type="button" className="auth-link" onClick={() => showView('forgot')}>
                      Forgot password?
                    </button>
                  )}
                </div>
                <PasswordInput
                  id="auth-password"
                  name="password"
                  visible={showPassword}
                  onToggle={() => setShowPassword(!showPassword)}
                  toggleName="password"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  minLength={mode === 'signup' ? 8 : undefined}
                  value={password}
                  onChange={e => { setPassword(e.target.value); }}
                  placeholder={mode === 'login' ? 'Enter your password' : 'At least 8 characters'}
                  disabled={isLoading}
                />
              </div>

              {mode === 'signup' && (
                <div className="auth-field">
                  <label htmlFor="auth-confirm">Confirm password</label>
                  <PasswordInput
                    id="auth-confirm"
                    name="confirmPassword"
                    visible={showConfirmPassword}
                    onToggle={() => setShowConfirmPassword(!showConfirmPassword)}
                    toggleName="confirmation password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    placeholder="Enter your password again"
                    disabled={isLoading}
                  />
                </div>
              )}

              <SubmitButton busy={isLoading}>
                {mode === 'login' ? (isLoading ? 'Signing in…' : 'Sign in') : isLoading ? 'Creating account…' : 'Create account'}
              </SubmitButton>
            </form>
          )}

          {mode === 'forgot' &&
            (forgotSuccess ? (
              <>
                <p className="auth-notice" role="status">
                  This prototype has recorded your request for <strong>{forgotEmail}</strong>. No recovery email has been sent.
                </p>
                <button type="button" className="auth-submit" onClick={() => showView('login')}>
                  Back to sign in
                </button>
              </>
            ) : (
              <form onSubmit={handleForgotSubmit} className="auth-form" aria-labelledby="auth-title">
                <div className="auth-field">
                  <label htmlFor="reset-email">Email address</label>
                  <input id="reset-email" type="email" autoComplete="email" required value={forgotEmail} onChange={e => setForgotEmail(e.target.value)} placeholder="you@example.com" />
                </div>
                <SubmitButton>Request password reset</SubmitButton>
              </form>
            ))}

          {mode === 'pending' && (
            <button type="button" className="auth-submit" onClick={() => showView('login')}>
              Back to sign in
            </button>
          )}

          {mode === 'login' && (
            <section className="auth-demo" aria-labelledby="auth-demo-title">
              <div className="auth-demo-head">
                <h2 id="auth-demo-title">Which account should I use?</h2>
                <p>Pick a role below and we’ll fill in the sign-in details for you.</p>
              </div>
              <div className="auth-demo-list">
                {DEMO_ACCOUNTS.map((account) => (
                  <button
                    key={account.email}
                    type="button"
                    className={`auth-demo-item${selectedDemo === account.email ? ' is-selected' : ''}`}
                    disabled={isLoading}
                    aria-pressed={selectedDemo === account.email}
                    onClick={() => {
                      setEmail(account.email);
                      setPassword(account.password);
                      setSelectedDemo(account.email);
                      setErrorMessage(null);
                    }}
                  >
                    <span className="auth-demo-copy">
                      <strong>{account.label}</strong>
                      <span>{account.email}</span>
                    </span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                ))}
              </div>
              <p className="auth-demo-note">Demo only — the password is filled in automatically.</p>
            </section>
          )}

          {(mode === 'login' || mode === 'signup' || (mode === 'forgot' && !forgotSuccess)) && (
            <p className="auth-switch">
              {mode === 'login' ? 'New to EduMatch?' : mode === 'signup' ? 'Already have an account?' : 'Remembered it?'}{' '}
              <button type="button" className="auth-link" disabled={isLoading} onClick={() => showView(mode === 'login' ? 'signup' : 'login')}>
                {mode === 'login' ? 'Create an account' : 'Sign in'}
              </button>
            </p>
          )}

        </div>
      </main>
    </div>
  );
};
