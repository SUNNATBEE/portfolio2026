import type { ReactNode } from 'react';

// Marks a block for the scroll reveal in lib/motion.ts. It renders as plain,
// visible HTML: only the motion script ever hides it, and only below the screen.
export default function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div data-reveal={delay} className={className}>
      {children}
    </div>
  );
}
