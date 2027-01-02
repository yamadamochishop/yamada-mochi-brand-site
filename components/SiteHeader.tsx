'use client';

import Link from '@/components/AppLink';
import Image from 'next/image';
import { trackBaseClick } from '@/lib/analytics';
import { honokaName } from '@/data/honoka';
import { ArrowLeft, ShoppingBag, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { site } from '@/data/site';

const nav = [
  ['お餅', '/products'],
  ['贈り物', '/gift'],
  [honokaName + 'のお菓子', '/honoka'],
  ['陣屋前朝市', '/market'],
  ['レシピ', '/recipes'],
  ['山田もち店について', '/brand-story'],
  ['季節', '/seasonal'],
  ['ものづくり', '/craft'],
  ['三代目の想い', '/third-generation'],
  ['よくある質問', '/faq'],
  ['お知らせ', '/news'],
];

/** 今いるページ（または配下のページ）がそのナビ項目に属するか。 */
function isCurrentSection(pathname: string | null, href: string) {
  if (!pathname) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function ariaCurrent(pathname: string | null, href: string) {
  if (pathname === href) return 'page' as const;
  return isCurrentSection(pathname, href) ? ('true' as const) : undefined;
}

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavigationRef = useRef<HTMLElement>(null);
  const hasOpenedMenuRef = useRef(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const closeMenuOnDesktop = () => {
      if (mediaQuery.matches) {
        setIsOpen(false);
      }
    };

    closeMenuOnDesktop();
    mediaQuery.addEventListener('change', closeMenuOnDesktop);

    return () => {
      mediaQuery.removeEventListener('change', closeMenuOnDesktop);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    hasOpenedMenuRef.current = true;
    const previousOverflow = document.body.style.overflow;
    const closeMenuOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', closeMenuOnEscape);
    mobileNavigationRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeMenuOnEscape);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen && hasOpenedMenuRef.current) {
      menuButtonRef.current?.focus();
    }
  }, [isOpen]);

  if (pathname === '/honoka')
    return (
      <header className="honoka-head">
        <Link href="/" prefetch={false} className="inline-flex gap-2 items-center">
          <ArrowLeft size={17} aria-hidden="true" />
          山田もち店へ
        </Link>
        <Link href="/honoka" aria-current="page" className="honoka-title" prefetch={false}>
          <Image src="/images/honoka-logo.webp" width={68} height={68} alt={honokaName} />
        </Link>
        <nav aria-label="穂ノ菓のご案内">
          <a href="#story">穂ノ菓について</a>
          <a href="#sweets">お菓子</a>
          <a href="#market">朝市の大福</a>
        </nav>
      </header>
    );

  return (
    <header className={`ym-head ${pathname === '/' ? 'ym-home-head' : 'sticky top-0'}`}>
      <div className="ym-head-row">
        <Link href="/" prefetch={false} className="ym-brand" onClick={() => setIsOpen(false)}>
          <span aria-hidden="true" className="ym-mark">
            山
          </span>
          <span>
            {site.name}
            <small>{site.enName}</small>
          </span>
        </Link>
        <nav aria-label="メインナビゲーション" className="hidden lg:flex">
          {nav.slice(0, 7).map(([label, href]) => (
            <Link
              key={href}
              href={href}
              prefetch={false}
              aria-current={ariaCurrent(pathname, href)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link
          href="/honoka"
          prefetch={false}
          className="ym-small-sweets"
          aria-label="穂ノ菓のお菓子"
        >
          お菓子
        </Link>
        <a
          href={site.baseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ym-head-shop"
          aria-label="オンラインショップ（別のタブで開く）"
          onClick={() => trackBaseClick('header')}
        >
          <ShoppingBag size={19} strokeWidth={1.4} aria-hidden="true" />
          <span className="hidden sm:inline">オンラインショップ</span>
        </a>
        <button
          ref={menuButtonRef}
          type="button"
          className="grid h-11 w-11 place-items-center lg:hidden"
          aria-label={isOpen ? 'メニューを閉じる' : 'メニューを開く'}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
        </button>
      </div>
      <nav
        ref={mobileNavigationRef}
        id="mobile-navigation"
        aria-label="スマートフォン用ナビゲーション"
        className={`${isOpen ? 'block' : 'hidden'} max-h-[calc(100dvh-4.8125rem)] overflow-y-auto overscroll-contain border-t border-sumi/10 bg-base px-5 pb-6 pt-3 lg:hidden`}
      >
        <div className="mx-auto flex max-w-7xl flex-col">
          {nav.map(([label, href]) => (
            <Link
              key={href}
              prefetch={false}
              href={href}
              aria-current={ariaCurrent(pathname, href)}
              className={`flex items-center justify-between border-b border-sumi/10 py-4 text-sm tracking-[0.12em] ${
                isCurrentSection(pathname, href) ? 'text-sumi' : 'text-sumi/75'
              }`}
              onClick={() => setIsOpen(false)}
            >
              {label}
              {isCurrentSection(pathname, href) ? (
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brown/70" />
              ) : null}
            </Link>
          ))}
          <Link
            href="/products"
            prefetch={false}
            className="mt-5 bg-sumi px-5 py-4 text-center text-sm tracking-[0.12em] text-base"
            onClick={() => setIsOpen(false)}
          >
            商品を選ぶ
          </Link>
        </div>
      </nav>
    </header>
  );
}
