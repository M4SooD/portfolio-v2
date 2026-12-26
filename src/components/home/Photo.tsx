import Image, { getImageProps } from 'next/image';
import profilePhotoDark from '../../../public/assets/photo1.jpg';
import profilePhotoLight from '../../../public/assets/photo1-light.jpg';

const photoSizes =
  '(min-width: 1280px) 460px, (min-width: 1024px) 40vw, (min-width: 512px) 440px, calc(100vw - 40px)';

const Photo = () => {
  const {
    props: { sizes, srcSet },
  } = getImageProps({
    src: profilePhotoDark,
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
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-linear-to-tr from-primary/14 via-cyan-400/8 to-transparent blur-3xl dark:from-primary/18 dark:via-cyan-400/10"
      />
      <div className="surface relative overflow-hidden rounded-[2rem] p-2">
        <div className="relative aspect-[4/4.7] overflow-hidden rounded-[1.55rem] bg-[#eef1f5] dark:bg-[#141b24]">
          <Image
            src={profilePhotoLight}
            fill
            quality={80}
            loading="lazy"
            placeholder="blur"
            alt="Masoud Mousavi, Senior Front-End Engineer"
            className="object-cover object-top dark:hidden"
            sizes={photoSizes}
          />
          <Image
            src={profilePhotoDark}
            fill
            quality={80}
            placeholder="blur"
            alt="Masoud Mousavi, Senior Front-End Engineer"
            className="hidden object-cover object-top dark:block"
            sizes={photoSizes}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-white/80 via-white/25 to-transparent dark:from-[#090b10]/90 dark:via-[#090b10]/35 dark:to-transparent"
          />
          <div className="absolute inset-x-3.5 bottom-3.5 z-20 flex items-center justify-between gap-3 rounded-2xl border border-zinc-900/10 bg-white/85 px-4 py-3 text-zinc-950 shadow-lg backdrop-blur-xl dark:border-white/12 dark:bg-[#090b10]/78 dark:text-white">
            <div className="min-w-0">
              <p className="text-sm font-semibold tracking-tight">Masoud Mousavi</p>
              <p className="mt-0.5 truncate font-mono text-[0.7rem] text-zinc-600 dark:text-white/70">
                Fintech · Real-Time UI · Edge PWA
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-700/20 bg-emerald-50 px-2.5 py-1 font-mono text-[0.68rem] font-medium text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              4+ yrs
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Photo;
