import Image, { getImageProps } from 'next/image';
import profilePhoto from '../../../public/assets/photo1.jpg';

const photoSizes =
  '(min-width: 1280px) 460px, (min-width: 1024px) 40vw, (min-width: 512px) 440px, calc(100vw - 40px)';

const Photo = () => {
  const {
    props: { sizes, srcSet },
  } = getImageProps({
    src: profilePhoto,
    alt: '',
    fill: true,
    quality: 80,
    sizes: photoSizes,
  });

  return (
    <div className="relative mx-auto max-w-110 lg:-translate-y-4 lg:ml-auto">
      <link
        rel="preload"
        as="image"
        imageSrcSet={srcSet}
        imageSizes={sizes}
        media="(min-width: 1024px)"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-linear-to-tr from-primary/18 via-cyan-400/10 to-transparent blur-3xl"
      />
      <div className="surface relative overflow-hidden rounded-[2rem] p-2">
        <div className="relative aspect-[4/4.7] overflow-hidden rounded-[1.55rem] bg-[#141b24]">
          <Image
            src={profilePhoto}
            fill
            quality={80}
            placeholder="blur"
            alt="Masoud Mousavi, Senior Front-End Engineer"
            className="object-cover object-top"
            sizes={photoSizes}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-[#090b10]/90 via-[#090b10]/35 to-transparent"
          />
          <div className="absolute inset-x-3.5 bottom-3.5 z-20 flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-[#090b10]/78 px-4 py-3 text-white shadow-lg backdrop-blur-xl">
            <div className="min-w-0">
              <p className="text-sm font-semibold tracking-tight">Masoud Mousavi</p>
              <p className="mt-0.5 truncate font-mono text-[0.7rem] text-white/70">
                Fintech · Real-Time UI · Edge PWA
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono text-[0.68rem] font-medium text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              4+ yrs
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Photo;
