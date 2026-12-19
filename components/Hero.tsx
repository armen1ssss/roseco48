import Image from 'next/image';
import { asset } from '@/lib/asset';
import Link from 'next/link';

/**
 * Первый экран: фотография на всю ширину, текст поверх, затемнение.
 *
 * На первом экране — автомобиль лаборатории у водоёма.
 *
 * Затемнение постоянное, в CSS: если фото заменят, читаемость сохранится.
 * Без него белый текст на светлых участках воды и неба даёт 2–3:1 — ниже AA.
 *
 * Вместо цифр о себе — сообщение о том, как устроена работа: пробы забираем
 * сами, протоколы отдаём в срок. Без цитат от лица сотрудников заказчика.
 *
 * Мобильный: кадр обрезается вертикально, затемнение усиливается снизу,
 * текст стоит внизу, кнопки — во всю ширину (52 px, комфортная цель),
 * главная кнопка ведёт на звонок.
 */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__visual">
      <Image
        src={asset('/photos/roseco-field.jpg')}
        alt="Автомобиль лаборатории РОСЭКО рядом с водоёмом"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="hero__bg"
      />
      <div className="hero__scrim" aria-hidden="true" />
      </div>

      <div className="container">
        <div className="hero__inner">
          <div className="hero__heading">
          <p className="hero__kicker">Испытательная лаборатория · Липецк</p>
          <h1 className="hero__title" id="hero-title">
            Экологические анализы воды, почвы и воздуха — от пробы до протокола
          </h1>
          </div>

          <p className="hero__lead">
            Выберите услуги и отправьте заявку на расчёт. У нас собственные машины: оперативно выезжаем на объект, сроки согласуем заранее.
          </p>

          <div className="hero__actions">
            <Link className="btn btn--primary" href="/uslugi">Выбрать услуги</Link>
            <Link className="btn btn--light" href="/ceny">
              Цены по показателям
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
