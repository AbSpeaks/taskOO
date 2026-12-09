import React from 'react';

interface TaskooLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  className?: string;
}

/**
 * Early TASKOO interlocking dual-ring + triple-spark symbol.
 */
export const TaskooIcon: React.FC<{ className?: string }> = ({ className = 'h-9 w-9' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="64" height="64" rx="16" fill="#0A1D37" />
    <path
      d="M15.5 33.5C15.5 27.1487 20.6487 22 27 22C31.3 22 33.8 24.7 36.2 28.4L27.6 41.2C22.4 43.2 15.5 39.2 15.5 33.5Z"
      stroke="#0EA5E9"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M48.5 30.5C48.5 36.8513 43.3513 42 37 42C32.7 42 30.2 39.3 27.8 35.6L36.4 22.8C41.6 20.8 48.5 24.8 48.5 30.5Z"
      stroke="#F97316"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="48" cy="16.5" r="2.4" fill="#F97316" />
    <circle cx="53.5" cy="21" r="1.9" fill="#0EA5E9" />
    <circle cx="42" cy="14" r="1.7" fill="#38BDF8" />
  </svg>
);

/**
 * Compact lowercase-height "oo" joined like an infinity symbol:
 * - Left "o" preserves Electric Blue (#0284C7)
 * - Right "o" preserves Vibrant Orange (#F97316)
 * - Animation runs ONLY on the central joining line connecting the two loops
 */
const InfinityOO: React.FC<{ variant: 'light' | 'dark' }> = ({ variant }) => {
  const uid = React.useId().replace(/:/g, '');
  const joinGradId = `oo-join-${uid}`;

  // Central joining crossover curves strictly between left "o" and right "o"
  const joinLineA = 'M 17.2 6.8 C 20.8 11.2, 23.2 12.8, 26.8 17.2';
  const joinLineB = 'M 17.2 17.2 C 20.8 12.8, 23.2 11.2, 26.8 6.8';

  return (
    <svg
      viewBox="0 0 44 24"
      className="ml-[1px] inline-block h-[0.72em] w-auto translate-y-[0.06em]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="oo"
    >
      <defs>
        <linearGradient id={joinGradId} x1="17" y1="12" x2="27" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
      </defs>

      {/* Left "o" (Electric Blue) — open softly toward center join */}
      <path
        d="M 17.2 6.8 C 15.2 4.8 13.0 4.2 10.6 4.2 C 6.2 4.2 3.2 7.5 3.2 12 C 3.2 16.5 6.2 19.8 10.6 19.8 C 13.0 19.8 15.2 19.2 17.2 17.2"
        stroke="#0284C7"
        strokeWidth="4.4"
        strokeLinecap="round"
      />

      {/* Right "o" (Vibrant Orange) — open softly toward center join */}
      <path
        d="M 26.8 6.8 C 28.8 4.8 31.0 4.2 33.4 4.2 C 37.8 4.2 40.8 7.5 40.8 12 C 40.8 16.5 37.8 19.8 33.4 19.8 C 31.0 19.8 28.8 19.2 26.8 17.2"
        stroke="#F97316"
        strokeWidth="4.4"
        strokeLinecap="round"
      />

      {/* Static Joining Crossover Base */}
      <path
        d={joinLineA}
        stroke={`url(#${joinGradId})`}
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      <path
        d={joinLineB}
        stroke={`url(#${joinGradId})`}
        strokeWidth="4.4"
        strokeLinecap="round"
      />

      {/* Flowing Pulse ONLY along the central joined line */}
      <path
        d={joinLineB}
        stroke={variant === 'dark' ? '#FFFFFF' : '#E0F2FE'}
        strokeWidth="2.1"
        strokeLinecap="round"
        className="animate-join-flow"
      />
      <path
        d={joinLineA}
        stroke={variant === 'dark' ? '#FFFFFF' : '#FFEDD5'}
        strokeWidth="2.1"
        strokeLinecap="round"
        className="animate-join-flow"
        style={{ animationDelay: '0.75s' }}
      />
    </svg>
  );
};

export const TaskooLogo: React.FC<TaskooLogoProps> = ({
  variant = 'light',
  showTagline = false,
  className = '',
}) => {
  const textColor = variant === 'dark' ? 'text-white' : 'text-taskoo-navy';
  const subColor = variant === 'dark' ? 'text-slate-300' : 'text-taskoo-muted';

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <TaskooIcon className="h-9 w-9 shrink-0 shadow-sm" />
      <div className="flex flex-col leading-none">
        <span
          className={`inline-flex items-baseline font-display text-[1.4rem] font-extrabold tracking-tight ${textColor}`}
        >
          <span>Task</span>
          <InfinityOO variant={variant} />
        </span>
        {showTagline && (
          <span className={`mt-1 text-[10px] font-medium tracking-wide ${subColor}`}>
            One Local Ecosystem
          </span>
        )}
      </div>
    </div>
  );
};
