'use client';
import Link from 'next/link';
import { addToCart, removeFromCart, useCart, type CartItem } from '@/lib/cart';

export function AddToCart({ item }: { item: CartItem }) {
  const items = useCart();
  const added = items.some((entry) => entry.id === item.id);
  return <button type="button" className={`cart-add${added ? ' cart-add--added' : ''}`} aria-pressed={added} onClick={() => added ? removeFromCart(item.id) : addToCart(item)}>{added ? '✓ Добавлено' : '+ В заявку'}</button>;
}
export function CartLink() {
  const items = useCart();
  return <Link className="cart-link" href="/zayavka" aria-label={`Заявка, выбрано позиций: ${items.length}`}>
    <span aria-hidden="true">▣</span> Заявка{items.length > 0 && <span className="cart-count">{items.length}</span>}
  </Link>;
}
