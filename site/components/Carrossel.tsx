'use client';
import { Children, useState, type ReactNode } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as Instancia } from 'swiper';
import { A11y, Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

/**
 * Cartões lado a lado, que passam sozinhos. As setas, ao lado, só aparecem no computador (ver globals.css).
 * A passagem automática para com o mouse em cima ou o foco dentro, e não existe para quem desativa animações.
 */
export default function Carrossel({ children }: { children: ReactNode }) {
  const [swiper, setSwiper] = useState<Instancia | null>(null);
  const parar = () => swiper?.autoplay.stop();
  const seguir = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    swiper?.autoplay.start();
  };

  return (
    <div className="carrossel dores novos" onMouseEnter={parar} onMouseLeave={seguir} onFocus={parar} onBlur={seguir}>
      <button type="button" className="carrossel-seta anterior" aria-label="Cartão anterior" onClick={() => swiper?.slidePrev()} />
      <Swiper
        modules={[A11y, Autoplay, Pagination]}
        onSwiper={(s) => {
          setSwiper(s);
          if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) s.autoplay.stop();
        }}
        wrapperTag="ul"
        loop
        spaceBetween={24}
        slidesPerView={1}
        breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true, dynamicBullets: true }}
        a11y={{ paginationBulletMessage: 'Ir para o cartão {{index}}', slideLabelMessage: '{{index}} de {{slidesLength}}' }}
      >
        {Children.map(children, (cartao) => <SwiperSlide tag="li">{cartao}</SwiperSlide>)}
      </Swiper>
      <button type="button" className="carrossel-seta proximo" aria-label="Próximo cartão" onClick={() => swiper?.slideNext()} />
    </div>
  );
}
