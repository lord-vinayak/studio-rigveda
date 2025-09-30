import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MandalaIcon } from '@/components/icons';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Mandalas' },
  { href: '/analysis', label: 'Analysis' },
  { href: '/compare', label: 'Compare' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <MandalaIcon className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block font-headline">
              Vedic Time Machine
            </span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="transition-colors hover:text-foreground/80 text-foreground/60"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
                <Link href="/" className="flex items-center space-x-2 mb-6">
                    <MandalaIcon className="h-6 w-6 text-primary" />
                    <span className="font-bold font-headline">
                    Vedic Time Machine
                    </span>
                </Link>
                <nav className="flex flex-col gap-4">
                    {navLinks.map(({ href, label }) => (
                    <Link
                        key={href}
                        href={href}
                        className="text-lg font-medium transition-colors hover:text-primary"
                    >
                        {label}
                    </Link>
                    ))}
                </nav>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          {/* Add any right-aligned items like theme toggle here */}
        </div>
      </div>
    </header>
  );
}
