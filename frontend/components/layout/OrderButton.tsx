'use client';

import type { OrderButton as OrderButtonData } from '@/lib/types';
import { formatPrice } from '@/lib/format';
import { useUi } from '@/lib/client/ui-context';

// opens the signup popup for now (no checkout)
export function OrderContent({ data, n = '' }: { data: OrderButtonData; n?: string }) {
  return (
    <div className="div button-order__content" data-el={`button-order__content${n}`}>
      <div className="div button-order__texts" data-el={`button-order__texts${n}`}>
        <span className="text button-title tc--main-white">{data.label}</span>
        <span className="text button-title tc--main-white-40">{data.productName}</span>
      </div>
      <div className="div button__separator bc--main-white" data-el={n ? 'button__separator-4' : 'button__separator'} />
      <span className="text button-title tc--main-white">{formatPrice(data.price, data.currencySymbol)}</span>
    </div>
  );
}

export function HeaderOrderButton({ data }: { data: OrderButtonData }) {
  const { openPanel } = useUi();
  return (
    <button
      type="button"
      className="button button--primary"
      data-el="button--primary"
      onClick={() => openPanel('signup')}
      aria-haspopup="dialog"
      aria-label={`${data.label} ${data.productName}, ${formatPrice(data.price, data.currencySymbol)}`}
    >
      {data.icon && (
        <span className="image button-order__logo" data-el="button-order__logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="image__img" src={data.icon.url} alt="" width={38} height={40} />
        </span>
      )}
      <OrderContent data={data} n="-2" />
    </button>
  );
}
