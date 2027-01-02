import NextLink from 'next/link';
import type { ComponentProps } from 'react';

/**
 * サイト内リンクの共通部品。`next/link` の代わりに必ずこれを使う。
 *
 * `next/link` は画面に入ったリンク先のデータとJS・CSSを自動で先読みし、
 * 1閲覧あたりのCDNリクエストを大きく増やすため、既定で先読みを止める。
 * 先読みが必要なリンクだけ `prefetch` を明示して上書きする。
 */
export default function AppLink(props: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={false} {...props} />;
}
