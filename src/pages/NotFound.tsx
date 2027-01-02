import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="container-x flex flex-col items-center py-24 text-center sm:py-32">
      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-plum/10 text-plum">
        <Compass className="h-8 w-8" />
      </span>
      <h1 className="mt-6 font-display text-4xl font-semibold sm:text-5xl">Page not found</h1>
      <p className="mt-3 max-w-md text-charcoal/65">
        That page seems to have wandered off. Let's get you back to familiar ground.
      </p>
      <Link to="/" className="btn-primary mt-8">
        Back to home
      </Link>
    </div>
  );
}
