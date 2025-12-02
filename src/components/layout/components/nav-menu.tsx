'use client';

import { usePathname } from 'next/navigation';
import { twJoin } from 'tailwind-merge';
import Link from 'next/link';

function NavMenuItems() {
  const pathname = usePathname();

  const items = [
    { href: '/', title: 'Home' },
    { href: '/characters', title: 'Characters' },
    // { href: '/episodes', title: 'Episodes' },
  ];

  return items.map((item) => {
    return (
      <div key={item.href}>
        <Link
          href={item.href}
          className={twJoin(
            pathname === item.href
              ? 'text-foreground'
              : 'text-muted-foreground',
          )}
        >
          <span className=''>{item.title}</span>
        </Link>
      </div>
    );
  });
}

export function NavMenu() {
  return (
    <div className="hidden sm:block">
      <nav>
        <div className='flex flex-row gap-4'>
          <NavMenuItems />
        </div>
      </nav>
    </div>
  );
}