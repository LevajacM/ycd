'use client';

import { X } from 'lucide-react';
import Link from 'next/link';

const FormReset = () => {
  const reset = () => {
    const form = document.querySelector('.search-form') as HTMLFormElement;
    if (form) {
      form.reset();
    }
  };

  return (
    <button
      type='reset'
      className='  bg-black rounded-full text-white  relative '
      onClick={reset}
    >
      <Link href='/' className='search-btn '>
        <X className='size-5' />
      </Link>
    </button>
  );
};

export default FormReset;
