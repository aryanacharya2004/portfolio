import React from 'react';
import { profile } from '@/data/profile';
import { RevealBlock, RevealText } from '@/components/animations/RevealText';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative border-t border-line py-24 lg:py-32">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Left Sticky Heading */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <RevealBlock>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-secondary">
                01 / About
              </p>
              <h2 className="mt-4 font-display text-section font-bold text-fg">
                From shipping web apps to engineering their quality.
              </h2>
            </RevealBlock>
            <RevealBlock delay={0.12}>
              <div className="mt-8 h-[1px] w-20 bg-gradient-to-r from-accent to-accent-secondary" />
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-fg-subtle">
                Multidisciplinary background spanning PHP / CodeIgniter backend development,
                responsive frontend interfaces, healthcare & education platforms, and software
                testing automation.
              </p>
            </RevealBlock>
          </div>

          {/* Right Editorial Narrative */}
          <div className="space-y-8">
            <RevealText>
              <p className="font-display text-xl font-medium leading-snug text-fg sm:text-2xl lg:text-[1.68rem]">
                {profile.about.lead}
              </p>
            </RevealText>

            <div className="space-y-5 border-t border-line pt-8 text-base leading-[1.78] text-fg-muted">
              {profile.about.paragraphs.map((paragraph, idx) => (
                <RevealBlock key={idx} delay={0.08 * idx}>
                  <p>{paragraph}</p>
                </RevealBlock>
              ))}
            </div>

            {/* Editorial principles row (no heavy card boxes) */}
            <div className="grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
              {profile.about.principles.map((item, idx) => (
                <RevealBlock key={item.title} delay={0.08 * idx} className="space-y-2.5">
                  <span className="font-mono text-[11px] text-accent">0{idx + 1}</span>
                  <h3 className="font-display text-base font-semibold text-fg">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-fg-muted">{item.detail}</p>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
