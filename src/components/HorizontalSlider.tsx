import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Language } from '../data/portfolioData';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function formatSliderNumber(num: number, lang: Language): string {
  const padded = String(num).padStart(2, '0');
  if (lang !== 'bn') return padded;
  return padded.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

interface HorizontalSliderProps {
  lang: Language;
  count: number;
  ariaLabel: string;
  hintText?: { en: string; bn: string };
  testIdPrefix: string;
  resetKey?: string | number;
  gapPx?: number;
  className?: string;
  children: ReactNode;
}

export function HorizontalSlider({
  lang,
  count,
  ariaLabel,
  hintText,
  testIdPrefix,
  resetKey,
  gapPx = 20,
  className = '',
  children,
}: HorizontalSliderProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(count > 1);

  const syncScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft < maxScroll - 8);

    const cardNodes = el.querySelectorAll<HTMLElement>('[data-slider-card]');
    if (cardNodes.length === 0) return;

    const containerRect = el.getBoundingClientRect();
    let closestIdx = 0;
    let closestDist = Infinity;
    cardNodes.forEach((node, idx) => {
      const dist = Math.abs(node.getBoundingClientRect().left - containerRect.left);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (el) {
      el.scrollTo({ left: 0 });
    }
    setActiveIndex(0);
    const frame = requestAnimationFrame(syncScrollState);
    return () => cancelAnimationFrame(frame);
  }, [resetKey, count, syncScrollState]);

  useEffect(() => {
    syncScrollState();
    window.addEventListener('resize', syncScrollState);
    return () => window.removeEventListener('resize', syncScrollState);
  }, [syncScrollState]);

  const scrollByOneCard = useCallback(
    (direction: -1 | 1) => {
      const el = scrollerRef.current;
      if (!el) return;
      const firstCard = el.querySelector<HTMLElement>('[data-slider-card]');
      const step = firstCard
        ? firstCard.offsetWidth + gapPx
        : Math.round(el.clientWidth * 0.8);
      el.scrollBy({ left: direction * step, behavior: 'smooth' });
    },
    [gapPx]
  );

  const scrollToCard = useCallback((index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const cardNodes = el.querySelectorAll<HTMLElement>('[data-slider-card]');
    const target = cardNodes[index];
    if (!target) return;
    el.scrollTo({
      left: target.offsetLeft - el.offsetLeft,
      behavior: 'smooth',
    });
  }, []);

  const showControls = count > 1;
  const clampedActive = Math.min(activeIndex, Math.max(0, count - 1));

  return (
    <div className={className}>
      {showControls && (
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5 sm:mb-4">
          <p className="text-[11.5px] font-medium text-[#6B6F7A] sm:text-xs dark:text-[#9CA1AE]">
            {hintText
              ? hintText[lang]
              : lang === 'bn'
                ? 'সবগুলো এক লাইনে—ডানে বা বামে স্লাইড করে দেখুন।'
                : 'Slide left or right to browse all items in one row.'}
          </p>

          <div className="flex items-center gap-2">
            <span
              aria-live="polite"
              className="font-mono-tabular mr-1 text-xs font-semibold text-[#6B6F7A] dark:text-[#A4A8B4]"
            >
              {formatSliderNumber(clampedActive + 1, lang)} / {formatSliderNumber(count, lang)}
            </span>

            <button
              type="button"
              data-testid={`${testIdPrefix}-prev`}
              onClick={() => scrollByOneCard(-1)}
              disabled={!canScrollPrev}
              aria-label={lang === 'bn' ? 'আগেরটি দেখুন' : 'Previous slide'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DFD8CA] bg-white text-[#111318] shadow-xs transition-all hover:border-[#9E7322] hover:bg-[#FAF8F3] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] sm:h-10 sm:w-10 dark:border-[#242A36] dark:bg-[#0E1117] dark:text-[#F4F1EA] dark:hover:border-[#E5C158]/60 dark:hover:bg-[#151923]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              data-testid={`${testIdPrefix}-next`}
              onClick={() => scrollByOneCard(1)}
              disabled={!canScrollNext}
              aria-label={lang === 'bn' ? 'পরেরটি দেখুন' : 'Next slide'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DFD8CA] bg-white text-[#111318] shadow-xs transition-all hover:border-[#9E7322] hover:bg-[#FAF8F3] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] sm:h-10 sm:w-10 dark:border-[#242A36] dark:bg-[#0E1117] dark:text-[#F4F1EA] dark:hover:border-[#E5C158]/60 dark:hover:bg-[#151923]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <div
        ref={scrollerRef}
        onScroll={syncScrollState}
        data-testid={`${testIdPrefix}-track`}
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        className="relative -mx-4 flex flex-nowrap gap-4 overflow-x-auto px-4 pb-3 pt-1 scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:gap-5 sm:px-0"
      >
        {children}
      </div>

      {showControls && (
        <div
          className="mt-3.5 flex items-center justify-center gap-2 sm:mt-4"
          role="tablist"
          aria-label={ariaLabel}
        >
          {Array.from({ length: count }).map((_, idx) => {
            const isActive = idx === clampedActive;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${ariaLabel} ${idx + 1}/${count}`}
                onClick={() => scrollToCard(idx)}
                className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                  isActive
                    ? 'w-7 bg-[#9E7322] dark:bg-[#E5C158]'
                    : 'w-2 bg-[#D3CCBD] hover:bg-[#9E7322]/60 dark:bg-[#2B3140] dark:hover:bg-[#E5C158]/50'
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
