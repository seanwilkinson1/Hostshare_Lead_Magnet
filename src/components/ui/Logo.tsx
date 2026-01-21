import Image from 'next/image';
import Link from 'next/link';

interface LogoProps {
  variant?: 'default' | 'white';
  size?: 'sm' | 'md' | 'lg';
  linkToHome?: boolean;
}

export function Logo({ variant = 'default', size = 'md', linkToHome = true }: LogoProps) {
  const sizes = {
    sm: { width: 120, height: 32 },
    md: { width: 150, height: 40 },
    lg: { width: 200, height: 53 },
  };

  const logoImage = (
    <Image
      src="/logo.png"
      alt="Hostshare"
      width={sizes[size].width}
      height={sizes[size].height}
      priority
      className={variant === 'white' ? 'brightness-0 invert' : ''}
    />
  );

  if (linkToHome) {
    return (
      <Link href="/" className="flex items-center">
        {logoImage}
      </Link>
    );
  }

  return <div className="flex items-center">{logoImage}</div>;
}
