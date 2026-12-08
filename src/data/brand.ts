export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  city: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'dali-dooz',
  persianName: 'دالی دوز',
  latinName: 'DALI DOOZ',
  domainTitle: 'پوشاک و اکسسوری زنانه و دخترانه',
  city: 'اهواز',
  slogan: 'استایل خاص تو، به سبک امروز',
  description:
    'فروشگاه اینترنتی دالی دوز مستقر در اهواز؛ ارائه‌دهنده انواع پوشاک و اکسسوری زنانه و دخترانه شامل وست، بامبر، کت، کیف و کراپ با تمرکز بر استایل‌های خاص، مدرن، کژوال و اسپرت مطابق با ترندهای روز.',
  previewNotice:
    'پیش‌نمایش طراحی فروشگاه دالی دوز؛ محصولات، قیمت‌ها، سایزبندی و موجودی به‌صورت نمونه نمایشی ثبت شده‌اند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/552693098_17842648818584935_8911347407566500159_n_7adbab16.jpg`,
  palette: {
    primary: '#18181b',
    primaryHover: '#27272a',
    primarySoft: 'rgba(24, 24, 27, 0.08)',
    secondary: '#52525b',
    background: '#faf9f7',
    surface: '#ffffff',
    surfaceAlt: '#f4f3f0',
    text: '#141416',
    muted: '#71717a',
    border: '#e4e2dd',
    dark: '#141416',
    darkElevated: '#222226',
  },
  searchKeywords: [
    'وست جلیقه',
    'بامبر جکت',
    'کت بلیزر',
    'کراپ کبریتی',
    'کیف دوشی',
    'پافر اسپرت',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
