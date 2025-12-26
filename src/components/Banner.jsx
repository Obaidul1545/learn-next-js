'use client';
import { useRouter } from 'next/navigation';
import React from 'react';

const Banner = () => {
  const router = useRouter();
  const handleButton = () => {
    const password = prompt('Enter your password');
    if (password === '1234') {
      router.push('/dashboard');
    }
  };
  return (
    <div className="text-center py-10 space-y-4">
      <h1 className="text-4xl font-bold">Welcome to Dev Story</h1>
      <button
        onClick={handleButton}
        className="px-4 py-2 bg-sky-400 hover:bg-black duration-100 cursor-pointer  rounded-md"
      >
        Share-Story
      </button>
    </div>
  );
};

export default Banner;
