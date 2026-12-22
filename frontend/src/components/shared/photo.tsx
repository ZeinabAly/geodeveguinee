import Image from 'next/image';

interface PhotoProps {
  name: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/** Photo recadrée qui remplit son conteneur (qui doit avoir une hauteur ou un ratio). */
export function Photo({ name, alt, className = '', sizes = '100vw', priority }: PhotoProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={`/images/${name}.webp`}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </div>
  );
}
