import React from 'react';

const loading = () => {
  return (
    <div>
      <div className="min-h-screen flex justify-center items-center">
        <p className="text-6xl">
          Loading... <span className="animate-spin">♻</span>
        </p>
      </div>
    </div>
  );
};

export default loading;
