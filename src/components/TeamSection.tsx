import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Language, TeamMemberItem } from '../data/portfolioData';
import { resolvePublicAssetUrl } from '../utils/portfolioLogic';

interface TeamSectionProps {
  lang: Language;
  members: TeamMemberItem[];
  onConnectWithRole: (topicTitle: string) => void;
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function formatOrderNumber(num: number, lang: Language): string {
  const padded = String(num).padStart(2, '0');
  if (lang !== 'bn') return padded;
  return padded.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export function TeamSection({
  lang,
  members,
  onConnectWithRole,
}: TeamSectionProps) {
  const orderedMembers = useMemo(() => {
    if (!members || members.length === 0) return [];
    const lead = members.find((m) => m.isLead) ?? members[0];
    const others = members.filter((m) => m.id !== lead.id);
    return [lead, ...others];
  }, [members]);

  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const syncScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft < maxScroll - 8);

    const cardNodes = el.querySelectorAll<HTMLElement>('[data-team-slide-card]');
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
    syncScrollState();
    window.addEventListener('resize', syncScrollState);
    return () => window.removeEventListener('resize', syncScrollState);
  }, [syncScrollState, orderedMembers.length]);

  const scrollByOneCard = useCallback((direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('[data-team-slide-card]');
    const gap = 20;
    const step = firstCard ? firstCard.offsetWidth + gap : Math.round(el.clientWidth * 0.78);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  }, []);

  const scrollToCard = useCallback((index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const cardNodes = el.querySelectorAll<HTMLElement>('[data-team-slide-card]');
    const target = cardNodes[index];
    if (!target) return;
    el.scrollTo({
      left: target.offsetLeft - el.offsetLeft,
      behavior: 'smooth',
    });
  }, []);

  if (orderedMembers.length === 0) return null;

  return (
    <section
      id="team"
      className="no-print scroll-mt-20 border-b border-[#E3DDD1] py-12 sm:py-20 lg:py-24 dark:border-[#1E232E]"
    >
      <div className="studio-container">
        <motion.div
          initial={{ opacity: 0.94, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-7 flex flex-col justify-between gap-4 border-b border-[#E3DDD1] pb-5 sm:mb-9 sm:pb-7 lg:flex-row lg:items-end dark:border-[#1E232E]"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9E7322] uppercase sm:text-xs dark:text-[#E5C158]">
              {lang === 'bn'
                ? 'টিম ও সহযোগী সদস্যবৃন্দ'
                : 'Leadership & Collaborating Team'}
            </p>
            <h2 className="font-editorial mt-2 text-balance text-2xl font-bold tracking-tight text-[#111318] sm:text-4xl dark:text-[#F6F3EC]">
              {lang === 'bn'
                ? 'আমার নেতৃত্বে আমাদের তরুণ ও দক্ষ টিম'
                : 'Led by Md. Ibrahim with a Dedicated Local Team'}
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between lg:flex-col lg:items-end">
            <p className="max-w-xs text-xs leading-relaxed text-[#575A63] sm:text-sm lg:text-right dark:text-[#A4A8B4]">
              {lang === 'bn'
                ? 'সব সদস্য এক লাইনে—ডানে বা বামে স্লাইড করে দেখুন।'
                : 'Slide left or right to meet all members in one row.'}
            </p>

            {/* Slider Controls */}
            <div className="flex items-center gap-2">
              <span
                aria-live="polite"
                className="font-mono-tabular mr-1 text-xs font-semibold text-[#6B6F7A] dark:text-[#A4A8B4]"
              >
                {formatOrderNumber(activeIndex + 1, lang)} / {formatOrderNumber(orderedMembers.length, lang)}
              </span>

              <button
                type="button"
                data-testid="team-slider-prev"
                onClick={() => scrollByOneCard(-1)}
                disabled={!canScrollPrev}
                aria-label={lang === 'bn' ? 'আগের সদস্য দেখুন' : 'Previous team member'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DFD8CA] bg-white text-[#111318] shadow-xs transition-all hover:border-[#9E7322] hover:bg-[#FAF8F3] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] dark:border-[#242A36] dark:bg-[#0E1117] dark:text-[#F4F1EA] dark:hover:border-[#E5C158]/60 dark:hover:bg-[#151923]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                data-testid="team-slider-next"
                onClick={() => scrollByOneCard(1)}
                disabled={!canScrollNext}
                aria-label={lang === 'bn' ? 'পরের সদস্য দেখুন' : 'Next team member'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DFD8CA] bg-white text-[#111318] shadow-xs transition-all hover:border-[#9E7322] hover:bg-[#FAF8F3] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] dark:border-[#242A36] dark:bg-[#0E1117] dark:text-[#F4F1EA] dark:hover:border-[#E5C158]/60 dark:hover:bg-[#151923]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Single-Line Animated Horizontal Team Slider */}
        <div
          ref={scrollerRef}
          onScroll={syncScrollState}
          data-testid="team-slider-track"
          role="region"
          aria-roledescription="carousel"
          aria-label={lang === 'bn' ? 'টিম মেম্বার স্লাইডার' : 'Team members slider'}
          className="relative -mx-4 flex flex-nowrap gap-4 overflow-x-auto px-4 pb-3 pt-1 scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:gap-5 sm:px-0"
        >
          {orderedMembers.map((member, idx) => {
            const isLeadCard = idx === 0 && Boolean(member.isLead);
            const orderLabel = isLeadCard
              ? lang === 'bn'
                ? `${formatOrderNumber(idx + 1, lang)} · টিম লিড`
                : `${formatOrderNumber(idx + 1, lang)} · Team Lead`
              : formatOrderNumber(idx + 1, lang);

            return (
              <motion.article
                key={member.id}
                data-team-slide-card=""
                data-testid={isLeadCard ? 'team-lead-card' : `team-member-card-${member.id}`}
                initial={{ opacity: 0.88, x: 48 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.08, 0.36),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className={`group flex w-[78vw] max-w-[290px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border transition-all duration-200 sm:w-[278px] lg:w-[288px] ${
                  isLeadCard
                    ? 'border-[#D4AF37]/55 bg-[#0B0D12] text-[#F6F3EC] shadow-[0_22px_50px_-24px_rgba(11,13,18,0.55)] hover:border-[#E5C158]'
                    : 'border-[#DFD8CA] bg-[#FFFFFF] text-[#111318] shadow-xs hover:border-[#9E7322]/55 hover:shadow-[0_18px_40px_-24px_rgba(17,19,24,0.18)] dark:border-[#242A36] dark:bg-[#0E1117] dark:text-[#F6F3EC] dark:hover:border-[#D4AF37]/45'
                }`}
              >
                <div
                  className={`relative aspect-[4/4.35] w-full overflow-hidden ${
                    isLeadCard ? 'bg-[#141720]' : 'bg-[#E9E4DA] dark:bg-[#141720]'
                  }`}
                >
                  <img
                    src={resolvePublicAssetUrl(member.photoUrl)}
                    alt={`${member.name[lang]} — ${member.role[lang]}`}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
                  />
                  <p className="font-mono-tabular pointer-events-none absolute bottom-2.5 left-3 text-[10.5px] font-bold tracking-[0.14em] text-[#E5C158] uppercase drop-shadow-xs">
                    {orderLabel}
                  </p>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <h3
                      className={`font-editorial text-lg font-bold leading-snug ${
                        isLeadCard ? 'text-white' : 'text-[#111318] dark:text-[#F6F3EC]'
                      }`}
                    >
                      {member.name[lang]}
                    </h3>
                    <p
                      className={`mt-1 text-xs font-semibold ${
                        isLeadCard ? 'text-[#E5C158]' : 'text-[#9E7322] dark:text-[#E5C158]'
                      }`}
                    >
                      {member.role[lang]}
                    </p>
                    <p
                      className={`mt-2.5 line-clamp-3 text-[13px] leading-relaxed ${
                        isLeadCard
                          ? 'text-[#C9C6BD]'
                          : 'text-[#4F535E] dark:text-[#B8BCC6]'
                      }`}
                    >
                      {member.bio[lang]}
                    </p>
                  </div>

                  <div
                    className={`mt-4 border-t pt-3.5 ${
                      isLeadCard ? 'border-white/10' : 'border-[#EDE8DE] dark:border-[#1E232E]'
                    }`}
                  >
                    <p
                      className={`line-clamp-1 text-[11px] font-medium ${
                        isLeadCard
                          ? 'text-[#A9A69E]'
                          : 'text-[#6B6F7A] dark:text-[#9095A3]'
                      }`}
                    >
                      {member.specialty[lang]}
                    </p>
                    <button
                      type="button"
                      onClick={() => onConnectWithRole(member.serviceTopic[lang])}
                      aria-label={
                        lang === 'bn'
                          ? `${member.name.bn}-এর কাজের জন্য যোগাযোগ করুন`
                          : `Inquire about ${member.role.en} with ${member.name.en}`
                      }
                      className={`mt-3 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                        isLeadCard
                          ? 'bg-gradient-to-r from-[#D4AF37] to-[#B8862D] font-bold text-[#07090D] hover:from-[#E5C158] hover:to-[#C9A24D]'
                          : 'text-[#111318] -ml-3.5 hover:text-[#9E7322] dark:text-[#F4F1EA] dark:hover:text-[#E5C158]'
                      }`}
                    >
                      <span>
                        {isLeadCard
                          ? lang === 'bn'
                            ? 'সরাসরি যোগাযোগ'
                            : 'Connect Directly'
                          : lang === 'bn'
                            ? 'কাজের জন্য যোগাযোগ'
                            : 'Discuss Project'}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Interactive Slide Dots Indicator */}
        <div
          className="mt-4 flex items-center justify-center gap-2 sm:mt-5"
          role="tablist"
          aria-label={lang === 'bn' ? 'টিম সদস্য নির্বাচন করুন' : 'Select team member slide'}
        >
          {orderedMembers.map((member, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={member.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${member.name[lang]} (${idx + 1}/${orderedMembers.length})`}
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
      </div>
    </section>
  );
}
