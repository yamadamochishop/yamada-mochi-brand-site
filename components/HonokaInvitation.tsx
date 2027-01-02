import Link from '@/components/AppLink';
import Image from 'next/image';
import { honokaName, honokaNotice } from '@/data/honoka';

export function HonokaInvitation() {
  return (
    <aside className="mx-auto mb-16 max-w-5xl px-5 md:mb-28">
      <Link
        href="/honoka"
        prefetch={false}
        className="group grid items-center gap-6 border-y border-[#b39c77]/50 py-7 sm:grid-cols-[40%_1fr] md:gap-16"
      >
        <Image
          src="/images/shop-applepie-daifuku-set.jpg"
          width={710}
          height={473}
          sizes="(min-width:768px) 400px, 90vw"
          alt="アップルパイと苺大福"
          className="aspect-[2/1] w-full object-cover object-[50%_65%]"
        />
        <div>
          <p className="text-xs tracking-brand text-brown">HONOKA</p>
          <h2 className="my-3 font-serifjp text-2xl tracking-[0.12em]">
            山田もち店のお菓子、{honokaName}
          </h2>
          <p className="text-sm leading-7 text-[#843e26]">{honokaNotice}</p>
          <span className="mt-5 inline-block border-b border-[#b39c77] pb-2 font-serifjp text-sm tracking-[0.14em] group-hover:border-sumi">
            お菓子を見る　→
          </span>
        </div>
      </Link>
    </aside>
  );
}
