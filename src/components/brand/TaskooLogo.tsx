import React from 'react';

interface TaskooLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  className?: string;
}

/**
 * Official TASKOO symbol (/taskoo-symbol.png).
 */
export const TaskooIcon: React.FC<{ className?: string }> = ({ className = 'h-8 w-auto' }) => (
  <img
    src="/taskoo-symbol.png"
    alt="Taskoo symbol"
    className={`select-none object-contain ${className}`}
  />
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

      <path
        d="M 17.2 6.8 C 15.2 4.8 13.0 4.2 10.6 4.2 C 6.2 4.2 3.2 7.5 3.2 12 C 3.2 16.5 6.2 19.8 10.6 19.8 C 13.0 19.8 15.2 19.2 17.2 17.2"
        stroke="#0284C7"
        strokeWidth="4.4"
        strokeLinecap="round"
      />

      <path
        d="M 26.8 6.8 C 28.8 4.8 31.0 4.2 33.4 4.2 C 37.8 4.2 40.8 7.5 40.8 12 C 40.8 16.5 37.8 19.8 33.4 19.8 C 31.0 19.8 28.8 19.2 26.8 17.2"
        stroke="#F97316"
        strokeWidth="4.4"
        strokeLinecap="round"
      />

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
    <div className={`inline-flex items-center gap-2 sm:gap-2.5 ${className}`}>
      <TaskooIcon className="h-7 w-auto shrink-0 sm:h-8" />
      <div className="flex flex-col leading-none">
        <span
          className={`inline-flex items-baseline font-display text-[1.22rem] font-extrabold tracking-tight sm:text-[1.4rem] ${textColor}`}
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
