import { useEffect } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ThemeToggle from '../../components/layout/ThemeToggle';
import { AuthFrame, BluePanel, GhostButton } from './AuthShell';
import Login from './Login';
import Register from './Register';
import LoginShowcase from './LoginShowcase';
import AuthArt from '../../components/auth/AuthArt';

// /login uses the clean InuaHub split layout. /register keeps the existing sign-up flow for now.
export default function AuthPage() {
  const { pathname, state } = useLocation();
  const [params] = useSearchParams();
  const mode = pathname.startsWith('/register') ? 'register' : 'login';
  const mentor = params.get('as') === 'mentor' || params.get('role') === 'mentor';

  useEffect(() => {
    document.title = mode === 'register' ? 'Create your account — InuaHub' : 'Sign in — InuaHub';
  }, [mode]);

  if (mode === 'login') {
    return (
      <div className="min-h-screen bg-[#F7F2EA] flex flex-col font-[family-name:var(--font-inuahub)]">
        <header className="px-5 py-3 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 min-h-11 px-3 -ml-3 rounded-lg text-sm font-semibold text-[#5F6B63] hover:text-[#14261A] hover:bg-white/70"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Back to home
          </Link>
          <ThemeToggle />
        </header>

        <main className="flex-1 flex items-center justify-center px-4 pb-10 pt-2">
          <div className="w-full max-w-[1100px] grid lg:grid-cols-[1fr_1.05fr] gap-5 lg:gap-6 items-stretch">
            <section
              aria-label="Sign in"
              className="bg-white rounded-[28px] border border-[#E8E2D8] shadow-[0_24px_60px_-32px_rgba(20,38,26,0.35)] px-6 py-8 sm:px-10 sm:py-10 flex items-center"
            >
              <Login />
            </section>
            <div className="hidden lg:block min-h-full">
              <LoginShowcase />
            </div>
          </div>
        </main>
      </div>
    );
  }

  const loginCopy = {
    title: 'Welcome back!',
    text: 'Already have an account? Sign in to keep learning and follow your applications.',
    button: 'Sign in',
    to: mentor ? '/login?as=mentor' : '/login',
  };
  const registerCopy = mentor
    ? {
      title: 'Guide a student',
      text: 'Share your experience and help young people reach university. Apply to become an InuaHub mentor.',
      button: 'Become a mentor',
      to: '/register?role=mentor',
    }
    : {
      title: 'Hello, friend!',
      text: 'New to InuaHub? Create your free account and start your journey today.',
      button: 'Create account',
      to: '/register',
    };
  const other = registerCopy;
  const art = mentor ? 'mentor' : 'register';

  return (
    <AuthFrame>
      <div className="relative w-full max-w-[1040px] bg-surface rounded-3xl border border-line shadow-[0_30px_70px_-35px_rgba(7,41,77,0.45)] overflow-hidden">
        <BluePanel className="lg:hidden">
          <div className="px-6 py-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-display text-xl font-bold">{other.title}</p>
              <p className="text-white/85 text-sm mt-1 max-w-[42ch]">{other.text}</p>
            </div>
            <GhostButton to={loginCopy.to} state={state}>{loginCopy.button}</GhostButton>
          </div>
        </BluePanel>

        <div className="grid lg:grid-cols-2">
          <section aria-label="Create account" className="lg:col-start-2 lg:row-start-1 px-6 py-7 sm:px-10 sm:py-8 flex items-center">
            <Register />
          </section>
        </div>

        <BluePanel className="hidden lg:block absolute inset-y-0 left-0 w-1/2 z-10">
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-14">
            <AuthArt kind={art} className="mb-7" />
            <p className="font-display text-2xl font-bold leading-tight">{loginCopy.title}</p>
            <p className="mt-3 text-white/85 text-[15px] max-w-[32ch]">{loginCopy.text}</p>
            <div className="mt-6"><GhostButton to={loginCopy.to} state={state}>{loginCopy.button}</GhostButton></div>
            <p className="absolute bottom-6 text-xs text-white/55 tracking-wide">InuaHub · Kakuma</p>
          </div>
        </BluePanel>
      </div>
    </AuthFrame>
  );
}
