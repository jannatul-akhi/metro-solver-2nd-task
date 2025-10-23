import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Logo = () => {
    return (
        <Link href={"/"}>
            <Image alt='Metro Solver Logo' src="/images/logo.png" width={160} height={40} className='w-[10rem] h-[2.5rem] object-contain' />
        </Link>
    );
};

export default Logo;