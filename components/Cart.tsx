'use client';
import { useState } from 'react';
import Link from 'next/link';
import { company } from '@/lib/content';
import { clearCart, removeFromCart, useCart } from '@/lib/cart';

export function Cart() {
  const items = useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');
  const [prepared, setPrepared] = useState(false);
  function prepare(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = [`Здравствуйте! Прошу рассчитать стоимость следующих услуг:`, '', ...items.map((item, i) => `${i + 1}. ${item.name}${item.detail ? ` (${item.detail})` : ''}`), '', `Имя: ${name}`, `Телефон: ${phone}`, `Объект и пожелания: ${details || 'не указаны'}`].join('\n');
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent('Заявка на расчёт услуг РОСЭКО')}&body=${encodeURIComponent(body)}`;
    setPrepared(true);
  }
  return <div className="cart-layout">
    <section aria-labelledby="selected-title" className="cart-panel">
      <h2 className="h3" id="selected-title">Выбранные позиции <span className="muted">({items.length})</span></h2>
      {items.length ? <><ul className="cart-list">{items.map(item => <li key={item.id}><div><b>{item.name}</b>{item.detail && <p className="small muted">{item.detail}</p>}</div><button type="button" className="cart-remove" onClick={() => removeFromCart(item.id)} aria-label={`Удалить: ${item.name}`}>Удалить</button></li>)}</ul><button className="cart-remove" type="button" onClick={clearCart}>Очистить список</button></> : <p className="muted mt-4">Пока ничего не выбрано. Добавьте услуги или показатели из прайса.</p>}
      <div className="btn-row"><Link className="btn btn--ghost btn--sm" href="/uslugi">Выбрать услуги</Link><Link className="btn btn--ghost btn--sm" href="/ceny">Выбрать показатели</Link></div>
      <p className="small muted mt-4">Цены в прайсе ориентировочные. Итоговую стоимость и сроки согласуем после уточнения задачи.</p>
    </section>
    <section className="cart-panel" aria-labelledby="form-title">
      <h2 className="h3" id="form-title">Оформить заявку</h2>
      <p className="muted mt-3">У нас собственные машины: оперативно выезжаем на объект. Срок выезда уточним при обращении.</p>
      <form className="cart-form" onSubmit={prepare}>
        <label>Ваше имя <input required maxLength={120} autoComplete="name" value={name} onChange={e => setName(e.target.value)} /></label>
        <label>Телефон <input required type="tel" maxLength={40} autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} /></label>
        <label>Адрес объекта и детали <textarea rows={4} maxLength={1200} value={details} onChange={e => setDetails(e.target.value)} placeholder="Что нужно исследовать, адрес и желаемые сроки" /></label>
        <button className="btn btn--primary" type="submit" disabled={!items.length}>Подготовить письмо с заявкой</button>
        <p className="small muted">Откроется ваше почтовое приложение с готовым письмом. Проверьте его и нажмите «Отправить». Заявка не отправляется автоматически.</p>
        {prepared && <p role="status" className="small">Письмо подготовлено. Если почтовое приложение не открылось, напишите на <a className="link" href={`mailto:${company.email}`}>{company.email}</a> или позвоните <a className="link" href={company.phoneHref}>{company.phoneFree}</a>. Список сохранён на этом устройстве.</p>}
      </form>
    </section>
  </div>;
}
