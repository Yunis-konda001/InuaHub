import { BookOpen, Check, GraduationCap, HeartHandshake, Users } from 'lucide-react';

const STATS = [
  { label: 'Students', value: '5k+', icon: Users },
  { label: 'Courses', value: '9', icon: BookOpen },
  { label: 'Scholarships', value: '20+', icon: GraduationCap },
  { label: 'Mentors', value: 'Free', icon: HeartHandshake },
];

const STEPS = ['Find a mentor', 'Get guidance', 'Prepare docs', 'Apply'];

// Right-hand visual panel for the login card (inspired by clean split-login layouts).
export default function LoginShowcase() {
  return (
    <aside className="relative h-full min-h-[420px] overflow-hidden rounded-[28px] bg-[linear-gradient(160deg,#0F5C2E_0%,#1F7A3A_45%,#2D9B4A_100%)] text-white p-6 sm:p-8 flex flex-col">
      {/* Soft atmosphere */}
      <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden="true"
        style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.25), transparent 40%), radial-gradient(circle at 80% 70%, rgba(245,197,24,0.25), transparent 35%)' }} />
      <div className="pointer-events-none absolute inset-0 opacity-[0.12]" aria-hidden="true"
        style={{ backgroundImage: 'radial-gradient(#fff 1.2px, transparent 1.2px)', backgroundSize: '18px 18px' }} />

      {/* Stats */}
      <ul className="relative grid grid-cols-2 gap-3">
        {STATS.map(({ label, value, icon: Icon }) => (
          <li key={label} className="rounded-2xl bg-white/12 backdrop-blur-sm border border-white/15 px-3.5 py-3 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.45)]">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <Icon size={18} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-lg font-bold leading-none tracking-tight">{value}</p>
                <p className="text-[11px] text-white/75 mt-1 truncate">{label}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Mentor connection visual */}
      <div className="relative flex-1 flex items-center justify-center my-6">
        <div className="relative w-full max-w-[280px] aspect-square">
          <div className="absolute inset-[12%] rounded-full border border-dashed border-white/25" />
          <div className="absolute inset-[28%] rounded-full border border-dashed border-[#F5C518]/40" />

          <figure className="absolute left-[6%] top-[18%] w-[42%] aspect-square rounded-full overflow-hidden border-[3px] border-white shadow-xl bg-[#E8F5EC]">
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=400&q=70"
              alt=""
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </figure>
          <figure className="absolute right-[4%] bottom-[16%] w-[46%] aspect-square rounded-full overflow-hidden border-[3px] border-white shadow-xl bg-[#FFF6D6]">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&q=70"
              alt=""
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </figure>

          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#F5C518] text-[#0F5C2E] flex items-center justify-center shadow-lg">
            <HeartHandshake size={20} aria-hidden="true" />
          </span>
        </div>
      </div>

      <p className="relative text-center text-sm text-white/90 max-w-[28ch] mx-auto mb-5">
        Mentor-centred support for students in Kakuma — find someone who already walked your path.
      </p>

      {/* Journey steps */}
      <ol className="relative grid grid-cols-4 gap-1.5 text-[10px] font-semibold tracking-wide uppercase">
        {STEPS.map((step, i) => (
          <li key={step} className="min-w-0">
            <span className={`w-full min-h-9 px-1.5 py-1.5 rounded-xl inline-flex items-center justify-center gap-1 text-center leading-tight ${i === STEPS.length - 1 ? 'bg-[#F5C518] text-[#0F5C2E]' : 'bg-white/12 text-white'}`}>
              {i === STEPS.length - 1 && <Check size={11} strokeWidth={3} aria-hidden="true" className="shrink-0" />}
              <span className="truncate">{step}</span>
            </span>
          </li>
        ))}
      </ol>
    </aside>
  );
}
