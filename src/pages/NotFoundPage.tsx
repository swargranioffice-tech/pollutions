import { ArrowLeft } from 'lucide-react';
import { ButtonLink } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center">
      <p className="font-mono text-xs tabular-nums text-[#14452F] mb-2">404</p>
      <h1 className="text-3xl sm:text-4xl font-bold text-[#0F2238] tracking-tight">
        Page not found
      </h1>
      <p className="mt-3 text-base text-[#4A5A54]">
        The page you requested may have moved or does not exist on PollutionConsultants.in.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink to="/" variant="primary" size="md">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Return Home
        </ButtonLink>
        <ButtonLink to="/knowledge-hub" variant="secondary" size="md">
          Browse Knowledge Hub
        </ButtonLink>
      </div>
    </section>
  );
}
