import { Link } from 'react-router';

export const Header = () => {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex max-w-6xl items-baseline gap-3 px-4 py-4">
        <Link to="/" className="text-xl font-bold">
          TehnoKutak
        </Link>
        <span className="hidden text-sm text-muted-foreground sm:inline">
          Demo prodavnica tehnike
        </span>
        <Link to="/settings" className="ml-auto text-sm hover:underline">
          AI podešavanja
        </Link>
      </div>
    </header>
  );
};
