import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PageHead } from '@/components/PageHead';
import { Cart } from '@/components/Cart';
import { canonicalUrl } from '@/lib/site';

export const metadata: Metadata = { title: 'Заявка на расчёт услуг', robots: { index: false, follow: true }, alternates: { canonical: canonicalUrl('/zayavka') } };
export default function CartPage() {
  return <><Header /><main id="main"><PageHead breadcrumbs={[{ label: 'Главная', href: '/' }, { label: 'Заявка', href: '/zayavka' }]} kicker="Расчёт услуг" title="Ваша заявка" lead="Соберите список услуг и показателей, оставьте контакты и подготовьте письмо для расчёта." /><section className="section section--flush"><div className="container"><Cart /></div></section></main><Footer /></>;
}
