import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'vest'
  | 'bomber'
  | 'coat'
  | 'crop'
  | 'bag'
  | 'sparkles'
  | 'layers'
  | 'tag';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-vest',
    title: 'وست کتی',
    icon: 'vest',
    badge: 'ترند',
    slides: [
      {
        id: 'st-1-1',
        headline: 'وست کتی باکسی مدل نورا',
        caption: 'انتخابی شاخص برای ساخت استایل مونوکروم یا لایه‌سازی روی کراپ و شومیز.',
        accentLabel: 'کالکشن وست',
        targetProductId: 'dalidooz-tailored-vest',
        gradientClass: 'from-[#141416] via-[#27272a] to-[#18181b]',
      },
      {
        id: 'st-1-2',
        headline: 'تنوع رنگ و سایزبندی دقیق',
        caption: 'در صفحه محصول می‌توانید رنگ و سایز مورد نظر خود را بررسی و به سبد اضافه کنید.',
        accentLabel: 'انتخاب سایز',
        targetProductId: 'dalidooz-tailored-vest',
        gradientClass: 'from-[#18181b] via-[#3f3f46] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-bomber',
    title: 'بامبر ویوا',
    icon: 'bomber',
    badge: 'جدید',
    slides: [
      {
        id: 'st-2-1',
        headline: 'بامبر جکت کراپ اوورسایز',
        caption: 'ترکیب پارچه ساتن مات، یقه کشباف و قد نیم‌تنه مناسب استایل اسپرت دخترانه.',
        accentLabel: 'استایل خیابانی',
        targetProductId: 'dalidooz-bomber-sage',
        gradientClass: 'from-[#1c1d1a] via-[#2f332a] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-coat',
    title: 'کت بلیزر',
    icon: 'coat',
    slides: [
      {
        id: 'st-3-1',
        headline: 'بلیزر اوورسایز مدل آوین',
        caption: 'برش تمیز یقه انگلیسی برای ست‌شدن با شلوار واید، جین و کتانی روزمره.',
        accentLabel: 'کت و بلیزر',
        targetProductId: 'dalidooz-blazer-sand',
        gradientClass: 'from-[#1c1917] via-[#3b332c] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-crop',
    title: 'کراپ کبریتی',
    icon: 'crop',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-4-1',
        headline: 'کراپ تک‌سرشانه لنا',
        caption: 'بافت کبریتی لطیف و کشسان؛ قطعه کلیدی زیر بلیزر، وست یا استایل تابستانی.',
        accentLabel: 'کراپ و تاپ',
        targetProductId: 'dalidooz-crop-asymmetric',
        gradientClass: 'from-[#1c1917] via-[#292524] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-bag',
    title: 'کیف هلالی',
    icon: 'bag',
    slides: [
      {
        id: 'st-5-1',
        headline: 'کیف دوشی مینیمال رُزا',
        caption: 'فرم هلالی ترند با سگک نقره‌ای مات برای کامل‌کردن استایل کژوال و اسپرت.',
        accentLabel: 'کیف و اکسسوری',
        targetProductId: 'dalidooz-crescent-bag',
        gradientClass: 'from-[#141416] via-[#27272a] to-[#18181b]',
      },
    ],
  },
  {
    id: 'story-puffer',
    title: 'وست پافر',
    icon: 'layers',
    slides: [
      {
        id: 'st-6-1',
        headline: 'وست پافر سبک پارمیس',
        caption: 'گزینه‌ای راحت و گرم برای لایه‌سازی روی هودی یا کراپ آستین‌بلند.',
        accentLabel: 'پاییز و زمستان',
        targetProductId: 'dalidooz-puffer-vest',
        gradientClass: 'from-[#18181b] via-[#303236] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-varsity',
    title: 'بامبر کالج',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-7-1',
        headline: 'بامبر اسپرت دورنگ تارا',
        caption: 'آستین‌های کنتراست و کشباف راه‌راه برای تیپ‌های پرانرژی نوجوان و جوان.',
        accentLabel: 'اسپرت دخترانه',
        targetProductId: 'dalidooz-sport-bomber',
        gradientClass: 'from-[#18181b] via-[#27292e] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-tote',
    title: 'مینی توت',
    icon: 'tag',
    slides: [
      {
        id: 'st-8-1',
        headline: 'کیف مینی توت سارا',
        caption: 'طراحی ایستاده و جمع‌وجور همراه با بند بلند جداشونده برای استفاده روزانه.',
        accentLabel: 'اکسسوری دالی دوز',
        targetProductId: 'dalidooz-mini-tote',
        gradientClass: 'from-[#1c1917] via-[#342a25] to-[#141416]',
      },
    ],
  },
];
