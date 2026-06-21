'use client'

import Image from 'next/image'

const partners = [
  { src: '/_astro/worcester_investments.BxqIf0M2_1GSsyi.svg', alt: 'Worcester Investments' },
  { src: '/_astro/gobel_flakes_logo.ByrG4N1R_Z1cIvHf.svg', alt: 'Gobel Flakes' },
  { src: '/_astro/hubspot.B_OXKJLa_Z1h3Ya0.svg', alt: 'HubSpot' },
  { src: '/_astro/palfinger.DhgPAs_H_Ze21d1.svg', alt: 'Palfinger' },
  { src: '/_astro/4am_media.CN-08QNT_ZC5W9J.svg', alt: '4AM Media' },
  { src: '/_astro/sanctifai.Do8C_AMd_Ze21d1.svg', alt: 'SanctifAI' },
  { src: '/_astro/bike_rental_manager.DfvOg4go_BYzf2.svg', alt: 'Bike Rental Manager' },
  { src: '/_astro/deal_answer.YzUkaT3M_Z1nszy6.svg', alt: 'Deal Answer' },
  { src: '/_astro/good_nature.tuTcU0Gw_Z1cQE5C.svg', alt: 'Good Nature' },
  { src: '/_astro/wildpack_beverage.C2-Ld1Iq_ZhOV8g.svg', alt: 'Wildpack Beverage' },
]

export function Trust() {
  return (
    <section className="trusted-by trusted-by-paper-1" style={{ '--fadeColor': 'var(--paper-1)' } as React.CSSProperties}>
      <div className="wide">
        {/* Label bridge */}
        <div className="ember-bridge mb-10">
          <span className="ember-dot"></span>
          <span className="ember-bridge-label" style={{ color: 'var(--ink-2)' }}>
            Trusted by operators across the world
          </span>
          <span className="ember-bridge-rule"></span>
        </div>

        {/* Marquee Track container */}
        <div className="trusted-by-track-wrap">
          <div className="trusted-by-fade trusted-by-fade-left"></div>
          <div className="trusted-by-fade trusted-by-fade-right"></div>
          
          <div className="marquee-mask overflow-hidden py-4 w-full">
            <div className="marquee-track flex items-center gap-16 w-max">
              {[...partners, ...partners, ...partners].map((partner, i) => (
                <div key={i} className="trusted-by-cell shrink-0 select-none flex items-center justify-center">
                  <img
                    src={partner.src}
                    alt={partner.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ filter: 'grayscale(100%) brightness(0.4)', opacity: 0.55 }}
                    className="h-10 min-h-[40px] min-w-[100px] max-w-[160px] md:max-w-[180px] w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
