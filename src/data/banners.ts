import type { CategoryId } from './categories';

import heroEditorialImg from '../assets/images/hero_dalidooz_editorial_1796735735582.jpg';
import vestTailoredImg from '../assets/images/product_vest_tailored_1796735735973.jpg';
import bomberJacketImg from '../assets/images/product_bomber_jacket_1796735734186.jpg';
import blazerCoatImg from '../assets/images/product_blazer_coat_1796735736267.jpg';
import cropTopImg from '../assets/images/product_crop_top_1796735737882.jpg';
import shoulderBagImg from '../assets/images/product_shoulder_bag_1796735737488.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface StyleCapsule {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-vest-edit',
    eyebrow: 'کالکشن جدید دالی دوز · اهواز',
    title: 'وست‌های کتی و استایل مونوکروم',
    subtitle: 'ترکیب وست باکسی، کراپ مینیمال و کیف دوشی هلالی برای استایل متفاوت و به‌روز',
    ctaLabel: 'مشاهده وست نورا',
    targetProductId: 'dalidooz-tailored-vest',
    image: heroEditorialImg,
    gradientBg: 'from-[#141416] via-[#1f1f23] to-[#27272a]',
  },
  {
    id: 'slide-bomber-street',
    eyebrow: 'ترند اسپرت و کژوال',
    title: 'بامبر جکت‌های اوورسایز ویوا',
    subtitle: 'برش رها با پارچه ساتن مات و سرآستین کشباف برای استایل‌های خیابانی دخترانه',
    ctaLabel: 'بررسی بامبر جکت',
    targetProductId: 'dalidooz-bomber-sage',
    image: bomberJacketImg,
    gradientBg: 'from-[#18181b] via-[#27272a] to-[#363a33]',
  },
  {
    id: 'slide-coat-bag',
    eyebrow: 'ست کامل پاییز و روزمره',
    title: 'بلیزرهای مدرن و کیف‌های مینیمال',
    subtitle: 'مدل‌های ترند کت و کیف دوشی برای ساختن ترکیب‌های جذاب و منحصربه‌فرد',
    ctaLabel: 'مشاهده کت و بلیزر',
    targetCategory: 'coat',
    image: blazerCoatImg,
    gradientBg: 'from-[#141416] via-[#262320] to-[#3f3a34]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-vest',
    tag: 'لایه‌سازی مدرن',
    title: 'وست و جلیقه‌های ترند',
    subtitle: 'از مدل کتی تا پافر اسپرت',
    categoryId: 'vest',
    image: vestTailoredImg,
    surfaceGradient: 'from-[#18181b] via-[#27272a] to-[#3f3f46]',
  },
  {
    id: 'quad-bomber',
    tag: 'اسپرت و کژوال',
    title: 'بامبر جکت‌های اوورسایز',
    subtitle: 'برش رها و استایل خیابانی',
    categoryId: 'bomber',
    image: bomberJacketImg,
    surfaceGradient: 'from-[#1c1d1a] via-[#2a2d26] to-[#3b3f35]',
  },
  {
    id: 'quad-crop',
    tag: 'ست‌های روزمره',
    title: 'کراپ‌های کبریتی و خاص',
    subtitle: 'مناسب زیر کت و بلیزر',
    categoryId: 'crop',
    image: cropTopImg,
    surfaceGradient: 'from-[#1c1917] via-[#292524] to-[#44403c]',
  },
  {
    id: 'quad-bag',
    tag: 'اکسسوری تکمیل‌کننده',
    title: 'کیف‌های هلالی و مینی توت',
    subtitle: 'طراحی مینیمال و کاربردی',
    categoryId: 'bag',
    image: shoulderBagImg,
    surfaceGradient: 'from-[#141416] via-[#232327] to-[#38383e]',
  },
];

export const STYLE_CAPSULES_ROW_1: StyleCapsule[] = [
  { id: 'c-street', name: 'Street Chic', subtitle: 'استایل خیابانی و مدرن' },
  { id: 'c-monochrome', name: 'Monochrome', subtitle: 'ترکیب مشکی و سفید' },
  { id: 'c-vest', name: 'Boxy Vest', subtitle: 'وست‌های کتی و باکسی' },
  { id: 'c-bomber', name: 'Urban Bomber', subtitle: 'بامبرهای کژوال و اسپرت' },
  { id: 'c-crop', name: 'Minimal Crop', subtitle: 'کراپ‌های کبریتی روزمره' },
  { id: 'c-ahvaz', name: 'Ahvaz Edit', subtitle: 'منتخب هوای معتدل و شهری' },
];

export const STYLE_CAPSULES_ROW_2: StyleCapsule[] = [
  { id: 'c-blazer', name: 'Tailored Blazer', subtitle: 'کت‌های اوورسایز خوش‌فرم' },
  { id: 'c-crescent', name: 'Crescent Bag', subtitle: 'کیف‌های دوشی ترند' },
  { id: 'c-layer', name: 'Daily Layering', subtitle: 'ترکیب لایه‌ای لباس‌ها' },
  { id: 'c-sport', name: 'Sport Casual', subtitle: 'استایل راحت و دخترانه' },
  { id: 'c-tote', name: 'Mini Tote', subtitle: 'کیف‌های دستی جمع‌وجور' },
  { id: 'c-capsule', name: 'Dali Dooz', subtitle: 'کمد لباس خاص و متفاوت' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-coats',
    title: 'کت و بلیزرهای ساختاریافته',
    subtitle: 'مدل‌های اوورسایز و کراپ مناسب استایل روزمره و نیمه‌رسمی',
    categoryId: 'coat',
    image: blazerCoatImg,
  },
  {
    id: 'spot-bags',
    title: 'کیف و اکسسوری‌های مینیمال',
    subtitle: 'کیف‌های هلالی و مینی توت برای کامل‌کردن استایل دالی دوز',
    categoryId: 'bag',
    image: shoulderBagImg,
  },
];
