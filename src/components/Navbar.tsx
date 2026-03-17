import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Compass, Users, Map, LogIn, LogOut, Sun, Moon, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';

const navItems = [
  { label: 'Discover', path: '/', icon: Compass },
  { label: 'People', path: '/people', icon: Users },
  { label: 'Map', path: '/map', icon: Map },
];

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [dark, setDark] = useState(false);
  const { user, signOut } = useAuth();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const handleAuth = async () => {
    if (user) {
      await signOut();
    } else {
      navigate('/signin');
    }
  };

  return (
    <>
      {/* Desktop */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link to="/" className="font-syne text-2xl font-extrabold text-foreground">
            Nomad<span className="text-primary">Hub</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`rounded-full px-4 py-2 font-dm text-sm font-semibold transition-colors duration-200 ${
                    active ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDark(!dark)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {user ? (
              <div className="hidden md:flex items-center gap-2">
                <span className="flex h-9 items-center gap-2 rounded-full border border-border px-3 font-dm text-xs text-muted-foreground">
                  <User className="h-3.5 w-3.5" />
                  {user.email?.split('@')[0]}
                </span>
                <button
                  onClick={handleAuth}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/signin"
                className="hidden rounded-full bg-primary px-5 py-2 font-dm text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 md:inline-flex items-center gap-2"
              >
                <LogIn className="h-4 w-4" />
                Sign In
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Mobile bottom bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/90 backdrop-blur-md md:hidden">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-0.5 px-4 py-1 text-[10px] font-dm font-bold uppercase tracking-wider transition-colors ${
                  active ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
          <button
            onClick={handleAuth}
            className={`flex flex-col items-center gap-0.5 px-4 py-1 text-[10px] font-dm font-bold uppercase tracking-wider ${
              user ? 'text-primary' : 'text-muted-foreground'
            }`}
          >
            {user ? <LogOut className="h-5 w-5" /> : <LogIn className="h-5 w-5" />}
            {user ? 'Out' : 'Sign In'}
          </button>
        </div>
      </nav>
    </>
  );
}
