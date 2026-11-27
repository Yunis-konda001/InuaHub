import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Languages, MessageCircle, Search, UsersRound } from 'lucide-react';
import { Alert, Button, EmptyState, Field, Pill } from '../../components/ui';
import Avatar from '../../components/ui/Avatar';
import { useToast } from '../../context/FeedbackContext';
import { ListRowsSkeleton, ScholarshipGridSkeleton } from '../../components/ui/Skeletons';
import { Stars } from '../../components/mentorship/shared';
import SessionCard, { CardButton } from '../../components/mentorship/SessionCard';
import { ConfirmSheet } from '../../components/mentorship/booking';
import { HELP_TOPICS, SCHOLARSHIP_PATHWAYS } from '../../config/mentorship';
import { api, errorMessage } from '../../services/api';

// Mentor-centred support: find a Kakuma scholarship mentor, message them, or book a session.
export default function Mentorship() {
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'sessions' || params.get('tab') === 'past' ? 'sessions' : 'find';
  const [bookings, setBookings] = useState(null);
  const loadBookings = useCallback(() => api.get('/bookings').then((r) => setBookings(r.data.bookings)).catch(() => setBookings([])), []);
  useEffect(() => { document.title = 'Find a mentor — InuaHub'; loadBookings(); }, [loadBookings]);

  const upcomingCount = bookings?.filter((b) => viewOf(b) === 'upcoming').length || 0;
  const setTab = (t) => setParams(t === 'find' ? {} : { tab: t });

  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-bold">Find a mentor</h1>
      <p className="text-ink-soft mt-1 max-w-3xl">
        Talk to people who already walked the path — WUSC, DAFI, Elimu and other scholarship alumni and helpers in and from Kakuma.
        Filter by the scholarship you care about, see what they can help with, then message them or book a free session.
      </p>
      <div role="tablist" className="flex gap-1 mt-6 border-b border-line">
        {[['find', 'Browse mentors'], ['sessions', `My sessions${upcomingCount ? ` (${upcomingCount})` : ''}`]].map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
            className={`min-h-11 px-4 font-medium whitespace-nowrap border-b-2 -mb-px ${tab === k ? 'border-brand text-brand' : 'border-transparent text-ink-soft hover:text-ink'}`}>{l}</button>
        ))}
      </div>
      <div className="mt-6">
        {tab === 'find'
          ? <MentorDirectory />
          : <MySessions bookings={bookings} onFind={() => setTab('find')} />}
      </div>
    </div>
  );
}

function MentorDirectory() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [q, setQ] = useState('');
  const [pathway, setPathway] = useState(params.get('pathway') || '');
  const [expertise, setExpertise] = useState('');
  const [language, setLanguage] = useState('');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [messaging, setMessaging] = useState(null);

  useEffect(() => { if (params.get('book')) navigate(`/mentorship/book/${params.get('book')}`, { replace: true }); }, [params, navigate]);

  useEffect(() => {
    const t = setTimeout(() => {
      api.get('/mentors', { params: { q, expertise, pathway, language } })
        .then((r) => { setData(r.data); setError(''); })
        .catch((e) => setError(errorMessage(e)));
    }, q ? 300 : 0);
    return () => clearTimeout(t);
  }, [q, expertise, pathway, language]);

  const messageMentor = async (m) => {
    setMessaging(m.id);
    try {
      const { data: res } = await api.post('/conversations', { mentorId: m.id });
      navigate(`/messages/${res.conversation.id}`);
    } catch (e) { toast.error(errorMessage(e)); }
    finally { setMessaging(null); }
  };

  const pathways = data?.filters?.pathways?.length ? data.filters.pathways : SCHOLARSHIP_PATHWAYS;
  const topics = data?.filters?.expertise?.length ? data.filters.expertise : HELP_TOPICS;

  return (
    <div>
      <div className="rounded-xl border border-brand/15 bg-brand-soft/60 px-4 py-3 text-sm text-ink-soft mb-5">
        <strong className="text-brand">How it works:</strong> pick the scholarship or help topic you need → open a mentor’s card →
        message them with your question, or book a 1-hour call if you want a longer session.
      </div>

      <div className="flex flex-wrap gap-3 items-end">
        <label className="relative flex-1 min-w-[220px]">
          <span className="sr-only">Search mentors</span>
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft" aria-hidden="true" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, scholarship or topic"
            className="w-full min-h-11 rounded-lg border border-line bg-surface pl-10 pr-3" />
        </label>
        <Field as="select" label="Scholarship pathway" value={pathway} onChange={(e) => setPathway(e.target.value)} className="min-w-[220px]">
          <option value="">All scholarships</option>{pathways.map((x) => <option key={x}>{x}</option>)}
        </Field>
        <Field as="select" label="I need help with" value={expertise} onChange={(e) => setExpertise(e.target.value)} className="min-w-[200px]">
          <option value="">All topics</option>{topics.map((x) => <option key={x}>{x}</option>)}
        </Field>
        <Field as="select" label="Language" value={language} onChange={(e) => setLanguage(e.target.value)} className="min-w-[160px]">
          <option value="">All languages</option>{data?.filters.languages.map((x) => <option key={x}>{x}</option>)}
        </Field>
      </div>

      {error && <div className="mt-4"><Alert>{error}</Alert></div>}
      {!data ? <div className="mt-6"><ScholarshipGridSkeleton count={3} /></div> : data.mentors.length === 0 ? (
        <EmptyState icon={UsersRound} title={q || expertise || pathway || language ? 'No mentor matches your search' : 'No mentors yet'}>
          {q || expertise || pathway || language
            ? 'Try another scholarship pathway or clear the filters.'
            : 'Scholarship alumni mentors are being approved. Please check again soon.'}
        </EmptyState>
      ) : (
        <ul className="mt-6 grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {data.mentors.map((m) => (
            <li key={m.id} className="bg-surface rounded-2xl border border-line p-5 flex flex-col">
              <div className="flex items-center gap-4">
                <Avatar user={m} size="xl" />
                <div className="min-w-0">
                  <h2 className="font-bold text-lg leading-snug">{m.firstName} {m.lastName}</h2>
                  <p className="text-sm text-ink-soft">{m.title}{m.org ? `, ${m.org}` : ''}</p>
                </div>
              </div>

              {m.pathways?.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft mb-1.5">Can guide on</p>
                  <ul className="flex flex-wrap gap-1.5" aria-label="Scholarship pathways">
                    {m.pathways.map((x) => <li key={x}><Pill tone="sky">{x}</Pill></li>)}
                  </ul>
                </div>
              )}

              <div className="mt-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft mb-1.5">Helps with</p>
                <ul className="flex flex-wrap gap-1.5" aria-label="Help topics">
                  {m.expertise.slice(0, 4).map((x) => <li key={x}><Pill tone="brand">{x}</Pill></li>)}
                  {m.expertise.length > 4 && <li><Pill tone="grey">+{m.expertise.length - 4} more</Pill></li>}
                </ul>
              </div>

              {m.bio && <p className="mt-3 text-sm text-ink-soft line-clamp-3">{m.bio}</p>}

              <p className="mt-3 text-sm text-ink-soft inline-flex items-center gap-1.5"><Languages size={16} className="text-brand" aria-hidden="true" />{m.languages.join(', ')}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Stars value={m.ratingAvg} label={m.reviewsCount ? `${m.ratingAvg} out of 5 stars` : 'No ratings yet'} />
                  <span className="text-ink-soft">{m.reviewsCount ? `${m.ratingAvg.toFixed(1)} (${m.reviewsCount})` : 'New mentor'}</span>
                </span>
                <span className="text-ink-soft">{m.sessionsCount} {m.sessionsCount === 1 ? 'session' : 'sessions'}</span>
              </div>
              <p className={`mt-3 text-sm font-semibold inline-flex items-center gap-1.5 ${m.availableThisWeek ? 'text-brand' : 'text-ink-soft'}`}>
                <span className={`w-2 h-2 rounded-full ${m.availableThisWeek ? 'bg-brand' : 'bg-line'}`} aria-hidden="true" />
                {m.availableThisWeek ? 'Available for sessions this week' : 'Message anytime · sessions fully booked'}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Button variant="outline" className="w-full" loading={messaging === m.id} onClick={() => messageMentor(m)}>
                  <MessageCircle size={16} aria-hidden="true" />Message
                </Button>
                <Button to={`/mentorship/book/${m.id}`} className="w-full">Book session</Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const VIEWS = [['upcoming', 'Upcoming'], ['completed', 'Completed'], ['cancelled', 'Cancelled']];
export function viewOf(b, now = Date.now()) {
  const t = new Date(b.scheduledAt).getTime();
  if (b.status === 'completed') return 'completed';
  if (b.status === 'cancelled' || b.status === 'declined') return 'cancelled';
  if (b.status === 'pending') return t > now ? 'upcoming' : 'cancelled';
  return t + 3600e3 > now ? 'upcoming' : 'completed';
}

function MySessions({ bookings, onFind }) {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const view = VIEWS.some(([k]) => k === params.get('view')) ? params.get('view') : 'upcoming';
  const [cancelling, setCancelling] = useState(null);
  const toast = useToast();
  if (!bookings) return <ListRowsSkeleton rows={3} />;
  const now = Date.now();
  const groups = { upcoming: [], completed: [], cancelled: [] };
  for (const b of bookings) groups[viewOf(b, now)].push(b);
  groups.upcoming.sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt));
  const list = groups[view];
  const message = async (b) => {
    try {
      const { data } = await api.post('/conversations', { mentorId: b.mentor.id });
      navigate(`/messages/${data.conversation.id}`);
    } catch (e) { toast.error(errorMessage(e)); }
  };

  return (
    <div>
      <div role="tablist" className="grid grid-cols-3 border-b border-line max-w-xl">
        {VIEWS.map(([k, l]) => (
          <button key={k} role="tab" aria-selected={view === k} onClick={() => setParams({ tab: 'sessions', ...(k !== 'upcoming' && { view: k }) })}
            className={`min-h-12 font-medium border-b-[3px] -mb-px transition-colors ${view === k ? 'border-brand text-brand font-semibold' : 'border-transparent text-ink-soft hover:text-ink'}`}>
            {l}{groups[k].length > 0 && k !== 'cancelled' ? <span className="ml-1.5 text-xs tabular-nums opacity-70">{groups[k].length}</span> : null}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <EmptySessions view={view} onFind={onFind} />
      ) : (
        <ul className="mt-5 grid lg:grid-cols-2 gap-4">
          {list.map((b) => {
            const name = b.mentor.user.firstName;
            let actions;
            if (view === 'upcoming') {
              actions = <>
                <CardButton onClick={() => setCancelling(b)}>Cancel session</CardButton>
                <CardButton filled to={`/mentorship/sessions/${b.id}/reschedule`}>Reschedule</CardButton>
              </>;
            } else if (view === 'completed') {
              actions = <>
                <CardButton to={`/mentorship/book/${b.mentor.id}`}>Book again</CardButton>
                {b.status === 'completed' && !b.review
                  ? <CardButton filled to={`/mentorship/sessions/${b.id}#review`}>Leave a review</CardButton>
                  : <CardButton filled to={`/mentorship/sessions/${b.id}`}>{b.review ? `You rated ${b.review.rating}/5` : 'View session'}</CardButton>}
              </>;
            } else {
              actions = <>
                <CardButton to={`/mentorship/sessions/${b.id}`}>View details</CardButton>
                <CardButton filled to={`/mentorship/book/${b.mentor.id}`}>Book again</CardButton>
              </>;
            }
            return (
              <li key={b.id}>
                <SessionCard b={b} person={b.mentor.user} to={`/mentorship/sessions/${b.id}`} actions={actions}
                  iconAction={{ label: `Message ${name}`, onClick: () => message(b) }} />
              </li>
            );
          })}
        </ul>
      )}
      <ConfirmSheet open={!!cancelling} title="Cancel session" danger confirmLabel="Yes, cancel" onClose={() => setCancelling(null)}
        onConfirm={() => { const id = cancelling.id; setCancelling(null); navigate(`/mentorship/sessions/${id}/cancel`); }}>
        <p>Are you sure you want to cancel your session with {cancelling?.mentor.user.firstName}?</p>
        <p className="text-ink-soft text-sm">The time becomes free for other students. You can move it to another time instead.</p>
        {cancelling && <Link to={`/mentorship/sessions/${cancelling.id}/reschedule`} className="inline-block text-brand font-semibold underline min-h-11 leading-[44px]">Reschedule instead</Link>}
      </ConfirmSheet>
    </div>
  );
}

function EmptySessions({ view, onFind }) {
  const copy = {
    upcoming: ['No upcoming sessions', 'Browse mentors by scholarship pathway and message or book someone who can help.'],
    completed: ['No completed sessions yet', 'After a session ends, it will show here with notes and a place to leave a review.'],
    cancelled: ['No cancelled sessions', 'Cancelled or declined requests appear here.'],
  }[view];
  return (
    <EmptyState icon={UsersRound} title={copy[0]} action={<Button onClick={onFind}>Browse mentors</Button>}>
      {copy[1]}
    </EmptyState>
  );
}
