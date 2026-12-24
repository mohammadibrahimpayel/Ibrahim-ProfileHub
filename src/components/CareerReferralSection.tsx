import { motion } from 'motion/react';
import {
  ArrowRight,
  Building2,
  Eye,
  Handshake,
  Landmark,
  Mail,
  MessageCircle,
} from 'lucide-react';
import type { Language, PortfolioData } from '../data/portfolioData';
import {
  buildEmailMailtoUrl,
  buildWhatsAppUrl,
} from '../utils/portfolioLogic';

interface CareerReferralSectionProps {
  lang: Language;
  data: PortfolioData;
  onOpenCvModal: () => void;
  onScheduleReferral: (topicTitle: string) => void;
}

export function CareerReferralSection({
  lang,
  data,
  onOpenCvModal,
  onScheduleReferral,
}: CareerReferralSectionProps) {
  const whatsappMessage =
    lang === 'bn'
      ? `আসসালামু আলাইকুম ${data.profile.name.bn}, একটি সরকারি/বেসরকারি প্রতিষ্ঠানে যোগদানের সুযোগ বা প্রফেশনাল রেফারেল প্রসঙ্গে আপনার সাথে যোগাযোগ করতে চাই।`
      : `Assalamu Alaikum ${data.profile.name.en}, I would like to connect regarding a government or private sector career opportunity or professional referral.`;

  const emailSubject =
    lang === 'bn'
      ? 'ক্যারিয়ার সুযোগ ও প্রফেশনাল রেফারেল — মোঃ ইব্রাহিম'
      : 'Career Opportunity & Professional Referral — Md. Ibrahim';

  const emailBody =
    lang === 'bn'
      ? `আসসালামু আলাইকুম ${data.profile.name.bn},\n\nপ্রতিষ্ঠানের নাম:\nপদের নাম (সরকারি/বেসরকারি):\nযোগাযোগ নম্বর / লোকেশন:\nবিস্তারিত:`
      : `Assalamu Alaikum ${data.profile.name.en},\n\nOrganization:\nRole / Sector (Government or Private):\nContact / Location:\nDetails:`;

  const whatsappUrl = buildWhatsAppUrl(
    data.contact.whatsappPrimary,
    whatsappMessage
  );
  const mailtoUrl = buildEmailMailtoUrl(
    data.contact.email,
    emailSubject,
    emailBody
  );

  const referralTopic =
    lang === 'bn'
      ? 'ক্যারিয়ার সুযোগ ও প্রফেশনাল রেফারেল (সরকারি/বেসরকারি)'
      : 'Career Opportunity & Professional Referral (Govt / Private)';

  return (
    <section
      id="referral"
      data-testid="career-referral-section"
      className="no-print scroll-mt-20 border-b border-[#E3DDD1] bg-[#FAF8F3] py-12 sm:py-16 lg:py-20 dark:border-[#1E232E] dark:bg-[#090B10]"
    >
      <div className="studio-container">
        <motion.div
          initial={{ opacity: 0.94, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-2xl border border-[#DFD8CA] bg-white p-6 shadow-[0_20px_50px_-28px_rgba(11,13,18,0.14)] sm:p-8 lg:p-10 dark:border-[#242A36] dark:bg-[#0E1117]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#9E7322]/60 to-transparent dark:via-[#D4AF37]/75"
          />

          <div className="flex flex-col justify-between gap-6 border-b border-[#EDE8DE] pb-6 lg:flex-row lg:items-end dark:border-[#1E232E]">
            <div className="max-w-3xl">
              <p className="font-mono-tabular flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#9E7322] sm:text-xs dark:text-[#E5C158]">
                <Handshake className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'bn'
                    ? 'ক্যারিয়ার সুযোগ ও প্রফেশনাল রেফারেল'
                    : 'Executive Career Placement & Referrals'}
                </span>
              </p>
              <h2 className="font-editorial mt-2.5 text-balance text-2xl font-bold tracking-tight text-[#111318] sm:text-3xl lg:text-[2.1rem] dark:text-[#F6F3EC]">
                {lang === 'bn'
                  ? 'সরকারি ও বেসরকারি খাতে দক্ষ ও দায়িত্বশীল ভূমিকায় যোগদানে প্রস্তুত'
                  : 'Open to Government & Private Sector Career Opportunities'}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#454954] sm:text-[15px] dark:text-[#BEB9AE]">
                {lang === 'bn'
                  ? 'আপনার প্রতিষ্ঠানে কিংবা পরিচিত কোনো সরকারি-বেসরকারি দপ্তর, ব্যাংক, শিক্ষা প্রতিষ্ঠান, আইটি ফার্ম বা কর্পোরেট টিমে যদি কম্পিউটার সায়েন্স ব্যাকগ্রাউন্ডসহ আইটি, অফিস অপারেশন, ডিজাইন ও মিডিয়ায় দক্ষ কর্মীর প্রয়োজন থাকে, তবে সরাসরি যোগাযোগ বা রেফার করতে পারেন। সততা, শৃঙ্খলা ও পেশাদারিত্বের সাথে প্রথম দিন থেকেই অবদান রাখতে আমি প্রস্তুত।'
                  : 'If your organization—or a government office, corporate company, bank, educational institution, IT firm, or growing business in your network—is looking for a disciplined Computer Science student with hands-on IT, office operations, design, and media capability, feel free to share the opportunity or connect directly.'}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenCvModal}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 self-start whitespace-nowrap rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-4 py-2.5 text-xs font-semibold text-[#111318] transition-colors hover:border-[#9E7322] hover:bg-[#F3EDE1] lg:self-end sm:text-sm dark:border-[#2A303D] dark:bg-[#141822] dark:text-[#F4F1EA] dark:hover:border-[#E5C158]/60"
            >
              <Eye className="h-4 w-4 shrink-0 text-[#9E7322] dark:text-[#E5C158]" aria-hidden="true" />
              <span>
                {lang === 'bn' ? 'অফিশিয়াল সিভি দেখুন' : 'Inspect Official CV'}
              </span>
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 divide-y divide-[#EDE8DE] md:grid-cols-2 md:divide-x md:divide-y-0 dark:divide-[#1E232E]">
            <div className="pb-5 md:pr-8 md:pb-0">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E3DDD1] bg-[#FAF8F3] text-[#14284B] dark:border-[#2A303D] dark:bg-[#141822] dark:text-[#9CB7E8]">
                  <Landmark className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-editorial text-base font-bold text-[#111318] sm:text-lg dark:text-[#F6F3EC]">
                    {lang === 'bn'
                      ? 'সরকারি ও আধা-সরকারি প্রতিষ্ঠান'
                      : 'Government & Public Sector Roles'}
                  </h3>
                  <p className="text-[11px] font-medium text-[#6B6F7A] dark:text-[#989389]">
                    {lang === 'bn'
                      ? 'দপ্তর, সংস্থা, ব্যাংক ও শিক্ষা প্রতিষ্ঠান'
                      : 'Offices, Agencies, Banks & Institutions'}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#4F535E] dark:text-[#B8BCC6]">
                {lang === 'bn'
                  ? 'কম্পিউটার অপারেটর · অফিস সহকারী · ডাটা এন্ট্রি ও আইসিটি সাপোর্ট · বাংলা-ইংরেজি ডকুমেন্টেশন ও হিসাব সহায়ক।'
                  : 'Computer Operator · Office Assistant · Data Entry & ICT Support · Bilingual Documentation & Accounts Helper.'}
              </p>
            </div>

            <div className="pt-5 md:pt-0 md:pl-8">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E3DDD1] bg-[#FAF8F3] text-[#9E7322] dark:border-[#2A303D] dark:bg-[#141822] dark:text-[#E5C158]">
                  <Building2 className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-editorial text-base font-bold text-[#111318] sm:text-lg dark:text-[#F6F3EC]">
                    {lang === 'bn'
                      ? 'বেসরকারি ও কর্পোরেট প্রতিষ্ঠান'
                      : 'Private, Corporate & IT Sector Roles'}
                  </h3>
                  <p className="text-[11px] font-medium text-[#6B6F7A] dark:text-[#989389]">
                    {lang === 'bn'
                      ? 'কোম্পানি, ই-কমার্স, এজেন্সি ও আইটি টিম'
                      : 'Companies, E-Commerce, Agencies & Tech Teams'}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#4F535E] dark:text-[#B8BCC6]">
                {lang === 'bn'
                  ? 'অফিস ও আইটি এক্সিকিউটিভ · পেজ ম্যানেজার · গ্রাফিক ডিজাইনার ও ভিডিও এডিটর · জুনিয়র ওয়েব ও অ্যাপ অ্যাসিস্ট্যান্ট।'
                  : 'Office & IT Executive · Page Manager · Graphic Designer & Video Editor · Junior Web & App Assistant.'}
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-2.5 border-t border-[#EDE8DE] pt-6 sm:flex-row sm:flex-wrap sm:items-center dark:border-[#1E232E]">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0B0D12] px-5 py-2.5 text-xs font-bold text-[#F6F3EC] transition-colors hover:bg-[#191F2C] sm:text-sm dark:bg-gradient-to-r dark:from-[#D4AF37] dark:to-[#B8862D] dark:text-[#07090D]"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-[#E5C158] dark:text-[#07090D]" aria-hidden="true" />
              <span>
                {lang === 'bn'
                  ? 'WhatsApp-এ সুপারিশ বা তথ্য পাঠান'
                  : 'Recommend via WhatsApp'}
              </span>
            </a>

            <a
              href={mailtoUrl}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#DFD8CA] bg-white px-5 py-2.5 text-xs font-semibold text-[#111318] transition-colors hover:border-[#9E7322] hover:bg-[#FAF8F3] sm:text-sm dark:border-[#2A303D] dark:bg-[#141822] dark:text-[#F4F1EA] dark:hover:border-[#E5C158]/60"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#9E7322] dark:text-[#E5C158]" aria-hidden="true" />
              <span>
                {lang === 'bn'
                  ? 'ইমেইলে রেফারেল পাঠান'
                  : 'Send Referral by Email'}
              </span>
            </a>

            <button
              type="button"
              onClick={() => onScheduleReferral(referralTopic)}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold text-[#9E7322] underline-offset-4 transition-colors hover:underline sm:ml-auto sm:text-sm dark:text-[#E5C158]"
            >
              <span>
                {lang === 'bn'
                  ? 'পরিচিতি বা ইন্টারভিউয়ের সময় দিন'
                  : 'Arrange an Introduction'}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
