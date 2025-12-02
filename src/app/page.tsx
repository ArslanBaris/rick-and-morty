import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="flex gap-8 flex-col md:flex-row items-center justify-center p-3">
        <div className="mx-auto block w-full max-w-[310px] max-h-[500px] flex-shrink-0 mb-5">
          <Image
            src="/poster.webp"
            alt="rick and morty poster"
            width={310}
            height={500}
            layout="responsive"
            objectFit="cover"
            loading="eager"
            quality={45}
            priority
            sizes="(max-width: 750px) calc(50vw - 1rem),
            (max-width: 920px) 920px,
            100vw"
          />
        </div>
        <div>
          <h1 className="text-4xl mb-2 font-bold">
            Rick and Morty <span className="font-normal opacity-60">(2013)</span>
          </h1>
          <p className="text-xs opacity-60 font-bold mb-10 leading-6">
            <span className="mr-2 uppercase border-2 opacity-80 rounded-sm px-2 py-px text-xs">tv-ma</span> Animation, Comedy, Sci-Fi & Fantasy, Action & Adventure • 22m
          </p>
          <p className="font-semibold text-xl mb-3">Overview</p>

          <p className=" font-serif text-white text-base opacity-80 mb-10 lg:(text-lg )">
            Rick is a mentally-unbalanced but scientifically-gifted old man who has recently reconnected with his family. He spends most of his time involving his young grandson
            Morty in dangerous, outlandish adventures throughout space and alternate universes. Compounded with Morty &apos;s already unstable family life, these events cause Morty
            much distress at home and school.
          </p>
          <div className="flex flex-row flex-wrap gap-x-10 gap-y-5  mb-10 lg:(gap-x-14)">
            <div>
              <span className="text-sm opacity-80">Creator</span>
              <h2 className="font-medium text-white">Dan Harmon</h2>
            </div>
            <div>
              <span className="text-sm opacity-80">Creator</span>
              <h2 className="font-medium text-white">Justin Roiland</h2>
            </div>

            <div className="flex flex-row gap-2 items-center">
              <Image src="/star.svg" aria-hidden="true" alt="star" layout="fixed" width="24" height="24" />
              <p className="text-xl font-semibold tracking-widest">9.2</p>
            </div>
          </div>
          <div className="flex gap-4 flex-wrap">
            <a href="https://www.youtube.com/watch?v=hl1U0bxTHbY" className="border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 p-3 px-5 rounded uppercase font-bold tracking-widest relative overflow-hidden" target="_blank" rel="noreferrer noopener">
              watch trailer
            </a>
            <Link href="/characters" className="border bg-green-600 hover:bg-green-700 text-white shadow-xs p-3 px-5 rounded uppercase font-bold tracking-widest relative overflow-hidden transition-colors">
              View Characters
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
