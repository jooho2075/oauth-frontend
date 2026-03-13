import React from 'react';

const DefaultLayout = ({ children }) => {
  return (
    <div className='w-full h-full min-h-screen overflow-y-auto bg-slate-400'>
      <div>
        {children}
      </div>
    </div>
  );
};

export default DefaultLayout;