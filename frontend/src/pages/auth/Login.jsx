import { useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, X } from 'lucide-react';
import InuaHubLogo from '../../components/auth/InuaHubLogo';
import GoogleButton from '../../components/auth/GoogleButton';
import { Alert } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { homeFor } from '../../config/roles';
import { api, errorMessage } from '../../services/api';

// Public tabs only. Admin login stays available at /login?as=admin (no tab shown).
const PUBLIC_ROLES = [
  ['student', 'Student'],
  ['mentor', 'Mentor'],
];

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const asParam = params.get('as');
  const as = asParam === 'mentor' || asParam === 'admin' ? asParam : 'student';
  const adminGate = as === 'admin';
  const googleMessage = {
    off: 'Google sign-in is not switched on yet. Please use your email and password.',
    cancelled: 'Google sign-in was cancelled. You can try again or use your email.',
    failed: 'Google sign-in did not work. Please try again or use your email and password.',
    unverified: 'Your Google account email is not confirmed. Please use your email and password.',
    suspended: 'This account has been suspended. Contact the InuaHub team for help.',
  }[params.get('google')];
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [unverified, setUnverified] = useState(false);
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);

  const setRole = (role, { clearError = true } = {}) => {
    if (clearError) setError('');
    setParams(role === 'student' ? {} : { as: role }, { replace: true, state: location.state });
  };

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setInfo(''); setBusy(true);
    try {
      const user = await login(form.email, form.password, as);
      navigate(location.state?.from || homeFor(user), { replace: true });
    } catch (err) {
      const msg = errorMessage(err);
      setError(msg);
      setUnverified(err.response?.data?.details?.code === 'unverified');
      const wrong = err.response?.data?.details?.role;
      // Switch to the matching public tab, or the hidden admin URL — never add an Admin tab.
      if (wrong && wrong !== as && (wrong === 'student' || wrong === 'mentor' || wrong === 'admin')) {
        setRole(wrong, { clearError: false });
      }
    } finally { setBusy(false); }
  };

  const resend = async () => {
    const { data } = await api.post('/auth/resend-verification', { email: form.email });
    setInfo('We sent a new confirmation link. Check your inbox.');
    if (data.devVerifyUrl) setInfo(<>Development mode: <a className="underline" href={data.devVerifyUrl}>open your confirmation link</a>.</>);
  };

  return (
    <div className="w-full max-w-[420px] mx-auto">
      <div className="mb-8 flex justify-center sm:justify-start">
        <InuaHubLogo />
      </div>

      <h1 className="text-[1.75rem] sm:text-[1.9rem] font-bold tracking-tight text-[#14261A] leading-tight">
        {adminGate ? 'InuaHub admin' : 'Get started with InuaHub'}
      </h1>
      {adminGate ? (
        <p className="mt-2 text-[15px] text-[#5F6B63]">Sign in with an admin account created by the InuaHub team.</p>
      ) : (
        <p className="mt-2 text-[15px] text-[#5F6B63]">
          New to InuaHub?{' '}
          <Link
            to={as === 'mentor' ? '/register?role=mentor' : '/register'}
            state={location.state}
            className="font-semibold text-[#1F7A3A] hover:underline underline-offset-2"
          >
            Sign up
          </Link>
        </p>
      )}

      {!adminGate && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 mt-6 mb-5 rounded-xl bg-[#F3F6F2]" role="tablist" aria-label="Sign in as">
            {PUBLIC_ROLES.map(([k, label]) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={as === k}
                onClick={() => setRole(k)}
                className={`min-h-10 rounded-lg text-sm font-semibold transition-colors ${
                  as === k ? 'bg-white text-[#1F7A3A] shadow-sm' : 'text-[#5F6B63] hover:text-[#14261A]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="text-xs text-[#7A8A80] -mt-3 mb-4">
            {as === 'student' && 'Use Student login only with a student account.'}
            {as === 'mentor' && 'Use Mentor login only with a mentor account.'}
          </p>
        </>
      )}
      {adminGate && <div className="mt-6 mb-5" />}

      {googleMessage && <div className="mb-4"><Alert>{googleMessage}</Alert></div>}

      <form onSubmit={submit} className="space-y-4" noValidate>
        {error && (
          <Alert>
            {error}{' '}
            {unverified && (
              <button type="button" onClick={resend} className="underline font-semibold">Send the link again</button>
            )}
          </Alert>
        )}
        {info && <Alert tone="success">{info}</Alert>}

        <label className="block">
          <span className="block mb-1.5 text-sm font-medium text-[#14261A]">Enter your email</span>
          <span className="relative flex items-center">
            <Mail size={18} className="absolute left-3.5 text-[#7A8A80]" aria-hidden="true" />
            <input
              type="email"
              autoComplete="email"
              required
              placeholder="you@email.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full min-h-12 rounded-xl border border-[#D9E2DB] bg-white pl-11 pr-10 text-[15px] text-[#14261A] placeholder:text-[#9AA89F] focus:outline-none focus:ring-2 focus:ring-[#1F7A3A]/25 focus:border-[#1F7A3A]"
            />
            {form.email && (
              <button
                type="button"
                aria-label="Clear email"
                onClick={() => setForm({ ...form, email: '' })}
                className="absolute right-3 text-[#7A8A80] hover:text-[#14261A]"
              >
                <X size={16} />
              </button>
            )}
          </span>
        </label>

        <label className="block">
          <span className="block mb-1.5 text-sm font-medium text-[#14261A]">Enter password</span>
          <span className="relative flex items-center">
            <Lock size={18} className="absolute left-3.5 text-[#7A8A80]" aria-hidden="true" />
            <input
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              placeholder="Your password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full min-h-12 rounded-xl border border-[#D9E2DB] bg-white pl-11 pr-11 text-[15px] text-[#14261A] placeholder:text-[#9AA89F] focus:outline-none focus:ring-2 focus:ring-[#1F7A3A]/25 focus:border-[#1F7A3A]"
            />
            <button
              type="button"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 text-[#7A8A80] hover:text-[#14261A]"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </span>
        </label>

        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-sm font-medium text-[#1F7A3A] hover:underline underline-offset-2">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={busy}
          className="w-full min-h-12 rounded-full bg-[#1F7A3A] hover:bg-[#196532] text-white font-semibold text-[15px] transition-colors disabled:opacity-60"
        >
          {busy ? 'Signing in…' : 'Login'}
        </button>
      </form>

      {as === 'student' && (
        <div className="mt-5">
          <div className="flex items-center gap-3 mb-4 text-sm text-[#7A8A80]" aria-hidden="true">
            <span className="h-px flex-1 bg-[#D9E2DB]" />
            or
            <span className="h-px flex-1 bg-[#D9E2DB]" />
          </div>
          <GoogleButton label="Continue with Google" from={location.state?.from} divider="" compact />
        </div>
      )}

      <p className="mt-6 text-center text-xs text-[#7A8A80]">
        By signing in you agree to the{' '}
        <Link to="/terms" className="font-semibold text-[#1F7A3A] hover:underline">terms &amp; conditions</Link>
        {' '}and{' '}
        <Link to="/privacy" className="font-semibold text-[#1F7A3A] hover:underline">privacy policy</Link>.
      </p>
    </div>
  );
}
