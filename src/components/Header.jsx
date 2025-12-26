'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import NavLink from './NavLink';

const Header = () => {
  const pathName = usePathname();
  if (pathName.startsWith('/dashboard')) return <></>;
  return (
    <div>
      <header className="border-b-2 p-4 flex justify-between items-center">
        <Link href={'/'} className="font-semibold">
          🐟 Dev story
        </Link>

        <nav className="space-x-3">
          <NavLink href={'/'} exact={true}>
            Home
          </NavLink>
          <NavLink href={'/stories'}>Stories</NavLink>
          <NavLink href={'/tutorials'}>Tutorials</NavLink>
          <NavLink href={'/login'}>Login</NavLink>
          <NavLink href={'/register'}>Register</NavLink>
          <NavLink href={'/about'}>About</NavLink>
        </nav>
      </header>
    </div>
  );
};

export default Header;
