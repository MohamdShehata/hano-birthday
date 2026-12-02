import { Bow } from './Bow';

export function Ornament({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-champagne-400 sm:w-28" />
      <Bow className="w-9" animated={false} />
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-champagne-400 sm:w-28" />
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative z-10 pb-10 pt-16 text-center">
      <Ornament />
      <p className="mt-5 font-display text-lg italic text-blush-700 sm:text-xl">
        Made with all my love, just for you, Hano. 🎀
      </p>
    </footer>
  );
}
