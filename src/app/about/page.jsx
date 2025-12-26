import Title from '@/components/Title';
import Link from 'next/link';
import React from 'react';

const page = () => {
  return (
    <div>
      <Title>welcome about</Title>

      <div className="flex gap-3">
        <Link href={'/about/contact'} className="bg-sky-300 p-2 text-black">
          Contact
        </Link>
        <Link href={'/about/teams'} className="bg-sky-300 p-2 text-black">
          Teams
        </Link>
      </div>
    </div>
  );
};

export default page;
