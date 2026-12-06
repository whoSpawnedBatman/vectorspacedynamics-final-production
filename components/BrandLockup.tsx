import Image from 'next/image';

export default function BrandLockup({ forceLight = false }: { forceLight?: boolean }) {
  return (
    <a href="#top" aria-label="VSD — Vector Space Dynamics" className="inline-flex items-center gap-2 shrink-0 group py-0.5 font-sans">
      <Image
        src="/vsd-logo.webp?v=2"
        alt=""
        width={24}
        height={24}
        unoptimized
        style={forceLight ? undefined : { filter: 'var(--logo-filter)' }}
        className="size-5 sm:size-6 object-contain shrink-0 transition-[filter] duration-200"
      />
      <span className="text-[15px] sm:text-[16px] font-semibold tracking-[-0.025em] leading-none whitespace-nowrap">
        VSD
      </span>
      <span
        aria-hidden="true"
        className={`h-4 w-px shrink-0 ${forceLight ? 'bg-white/35' : 'bg-current opacity-30'}`}
      />
      <span
        className={`flex flex-col text-[6px] sm:text-[6.5px] font-medium tracking-[0.22em] leading-[1.2] uppercase whitespace-nowrap ${
          forceLight ? 'text-white/85' : 'opacity-80'
        }`}
      >
        <span>VECTOR</span>
        <span>SPACE</span>
        <span>DYNAMICS</span>
      </span>
    </a>
  );
}
