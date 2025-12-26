import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const NavLink = ({ href, children, exact = false }) => {
  const pathname = usePathname();

  const isActive = exact
    ? pathname === href
    : pathname.startsWith(href) && href !== '/';

  const homeActive = href === '/' && pathname === '/';
  return (
    <Link
      href={href}
      className={`${isActive || homeActive ? 'bg-sky-400 p-2' : ''}`}
    >
      {children}
    </Link>
  );
};

export default NavLink;
