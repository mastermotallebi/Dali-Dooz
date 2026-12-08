export type CategoryId =
  | 'all'
  | 'vest'
  | 'bomber'
  | 'coat'
  | 'crop'
  | 'bag';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه استایل‌ها',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک و اکسسوری‌های منتخب زنانه و دخترانه دالی دوز',
  },
  {
    id: 'vest',
    title: 'وست و جلیقه',
    shortTitle: 'وست',
    description: 'وست‌های کتی باکسی، پافر سبک و مدل‌های لایه‌سازی مدرن',
  },
  {
    id: 'bomber',
    title: 'بامبر جکت',
    shortTitle: 'بامبر',
    description: 'بامبرهای اوورسایز، ساتن مات و مدل‌های کژوال و اسپرت',
  },
  {
    id: 'coat',
    title: 'کت و بلیزر',
    shortTitle: 'کت',
    description: 'کت‌های بلیزر مدرن، مدل‌های کراپ و برش‌های ساختاریافته',
  },
  {
    id: 'crop',
    title: 'کراپ و تاپ',
    shortTitle: 'کراپ',
    description: 'کراپ‌های کبریتی، یقه نامتقارن و مدل‌های کاربردی ست‌شدن',
  },
  {
    id: 'bag',
    title: 'کیف و اکسسوری',
    shortTitle: 'کیف',
    description: 'کیف‌های دوشی هلالی، مینی توت‌های روزمره و اکسسوری‌های استایل',
  },
];
