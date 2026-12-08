import type { CategoryId } from './categories';

import vestTailoredImg from '../assets/images/product_vest_tailored_1796735735973.jpg';
import bomberJacketImg from '../assets/images/product_bomber_jacket_1796735734186.jpg';
import blazerCoatImg from '../assets/images/product_blazer_coat_1796735736267.jpg';
import cropTopImg from '../assets/images/product_crop_top_1796735737882.jpg';
import shoulderBagImg from '../assets/images/product_shoulder_bag_1796735737488.jpg';
import pufferVestSvg from '../assets/images/product_puffer_vest.svg';
import croppedCoatSvg from '../assets/images/product_cropped_coat.svg';
import sportBomberSvg from '../assets/images/product_sport_bomber.svg';
import miniToteSvg from '../assets/images/product_mini_tote.svg';
import longsleeveCropSvg from '../assets/images/product_longsleeve_crop.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'dalidooz-tailored-vest',
    title: 'وست کتی باکسی دالی دوز مدل نورا (نمونه پیش‌نمایش)',
    englishModel: 'DALI DOOZ Nora Boxy Vest',
    brandName: 'DALI DOOZ',
    categoryId: 'vest',
    categoryLabel: 'وست و جلیقه',
    image: vestTailoredImg,
    gallery: [vestTailoredImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'وست کتی چهار دکمه با برش ساختاریافته، یقه هفت کلاسیک و آستر سبک مناسب استایل کژوال و نیمه‌رسمی.',
    fullDescription:
      'این مدل نمونه برای نمایش انتخاب رنگ و سایزبندی پوشاک در فروشگاه دالی دوز طراحی شده است. وست نورا به‌راحتی روی کراپ، تیشرت یا شومیز قرار می‌گیرد و برای ساخت استایل لایه‌ای مدرن در هوای معتدل اهواز انتخابی کاربردی است.',
    variants: [
      {
        id: 'nora-charcoal-sm',
        label: 'ذغالی ملانژ · سایز S/M',
        colorName: 'ذغالی ملانژ',
        colorHex: '#333438',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۴۰)',
        price: 1480000,
        originalPrice: 1750000,
        stock: 8,
        image: vestTailoredImg,
      },
      {
        id: 'nora-obsidian-lxl',
        label: 'مشکی کلاسیک · سایز L/XL',
        colorName: 'مشکی کلاسیک',
        colorHex: '#18181b',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'سایز ۲ (مناسب ۴۲ تا ۴۶)',
        price: 1480000,
        originalPrice: 1750000,
        stock: 5,
        image: vestTailoredImg,
      },
      {
        id: 'nora-stone-sm',
        label: 'خاکستری سنگی · سایز S/M',
        colorName: 'خاکستری سنگی',
        colorHex: '#71717a',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۴۰)',
        price: 1520000,
        stock: 0,
        image: vestTailoredImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'کرپ مازراتی سبک و تنفس‌پذیر با آستر تافته نازک (اطلاعات نمونه)' },
      { label: 'قواره و برش', value: 'باکسی آزاد (Relaxed Boxy Fit) با دو جیب فیلتاپ جلو' },
      { label: 'نوع یقه و بسته شدن', value: 'یقه هفت مدرن با چهار دکمه فلزی مات' },
      { label: 'سبک استایل', value: 'کژوال شهری، مونوکروم و لایه‌سازی روی کراپ و شومیز' },
      { label: 'نحوه شستشو', value: 'شستشو با آب سرد و اتوکشی بخار با دمای ملایم' },
    ],
    faqs: [
      {
        question: 'سایز ۱ و سایز ۲ این وست چه محدوده‌ای را پوشش می‌دهند؟',
        answer: 'در این مشخصات نمونه، سایز ۱ برای اندام‌های ۳۶ تا ۴۰ و سایز ۲ برای ۴۲ تا ۴۶ با تن‌خور راحت در نظر گرفته شده است.',
      },
      {
        question: 'آیا این وست را می‌توان بدون زیرپوش هم استایل کرد؟',
        answer: 'بله، یقه هفت استاندارد و دوخت آستردار این امکان را می‌دهد که هم به‌تنهایی و هم روی کراپ کبریتی ست شود.',
      },
    ],
  },
  {
    id: 'dalidooz-bomber-sage',
    title: 'بامبر جکت کراپ اوورسایز دالی دوز مدل ویوا (نمونه)',
    englishModel: 'DALI DOOZ Viva Cropped Bomber',
    brandName: 'DALI DOOZ',
    categoryId: 'bomber',
    categoryLabel: 'بامبر و هودی',
    image: bomberJacketImg,
    gallery: [bomberJacketImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'بامبر جکت ساتن مات با سرآستین کشباف، زیپ فلزی روان و جیب‌های کج دکمه‌دار برای استایل اسپرت دخترانه.',
    fullDescription:
      'بامبر ویوا با برش افتاده‌سرشانه و قد نیم‌تنه مدرن، استایل‌های روزمره و اسپرت را تکمیل می‌کند. ترکیب پارچه مات و یقه کشباف ایستاده باعث می‌شود روی شلوار بگ، جین یا دامن جلوه‌ای به‌روز داشته باشد.',
    variants: [
      {
        id: 'viva-sage-m',
        label: 'سبز زیتونی روشن · سایز M',
        colorName: 'سبز زیتونی روشن',
        colorHex: '#7d8471',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'M · قد ۵۴ سانتی‌متر',
        price: 2350000,
        originalPrice: 2790000,
        stock: 10,
        image: bomberJacketImg,
      },
      {
        id: 'viva-charcoal-l',
        label: 'ذغالی مات · سایز L',
        colorName: 'ذغالی مات',
        colorHex: '#27272a',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'L · قد ۵۷ سانتی‌متر',
        price: 2350000,
        stock: 6,
        image: bomberJacketImg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'نایلون ساتن مات مقاوم در برابر چروک (مشخصات نمونه)' },
      { label: 'قواره و تن‌خور', value: 'اوورسایز کراپ با سرشانه رها و کشباف کمر' },
      { label: 'جزئیات دوخت', value: 'زیپ فلزی نقره‌ای و دو جیب بغل با درپوش دکمه‌دار' },
      { label: 'مناسب برای', value: 'استایل اسپرت، کژوال روزمره و پاییز و زمستان ملایم' },
    ],
    faqs: [
      {
        question: 'آیا بامبر ویوا دارای لایه ضخیم زمستانی است؟',
        answer: 'در این مدل نمونه، ضخامت متوسط برای هوای خنک پاییزی و زمستان معتدل در نظر گرفته شده است تا زیر و روی لباس سنگین نشود.',
      },
    ],
  },
  {
    id: 'dalidooz-blazer-sand',
    title: 'کت بلیزر اوورسایز دالی دوز مدل آوین (نمونه پیش‌نمایش)',
    englishModel: 'DALI DOOZ Avin Oversized Blazer',
    brandName: 'DALI DOOZ',
    categoryId: 'coat',
    categoryLabel: 'کت و بلیزر',
    image: blazerCoatImg,
    gallery: [blazerCoatImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'کت بلیزر تک‌دکمه با یقه انگلیسی خوش‌فرم، جیب‌های پاکتی و تن‌خور رها مناسب ست‌های شیک روزمره.',
    fullDescription:
      'کت بلیزر آوین نمونه‌ای از برش‌های تمیز و مدرن در کالکشن دالی دوز است که هم با کتانی سفید و کراپ استایل اسپرت می‌سازد و هم در کنار کیف دوشی مینیمال ظاهری آراسته و امروزی ایجاد می‌کند.',
    variants: [
      {
        id: 'avin-sand-free',
        label: 'شنی بژ · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'شنی بژ',
        colorHex: '#b29980',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'سایز ۱ (۳۶ تا ۴۰)',
        price: 2680000,
        originalPrice: 3100000,
        stock: 7,
        image: blazerCoatImg,
      },
      {
        id: 'avin-espresso-2',
        label: 'قهوه‌ای اسپرسو · سایز ۲ (۴۲ تا ۴۶)',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4b3832',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'سایز ۲ (۴۲ تا ۴۶)',
        price: 2680000,
        stock: 4,
        image: blazerCoatImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'فوتر نازک پاییزه / کرپ سوییتی با ایستایی بالا (نمونه)' },
      { label: 'قد کت', value: 'حدود ۷۴ سانتی‌متر (پوشش کامل روی باسن)' },
      { label: 'یقه و بسته شدن', value: 'یقه انگلیسی کلاسیک، تک‌دکمه جلو و دکمه‌های سرآستین' },
      { label: 'استایل پیشنهادی', value: 'ترکیب با شلوار پارچه‌ای واید یا جین راسته و کیف دوشی' },
    ],
    faqs: [
      {
        question: 'آیا سرشانه کت آوین اپل دارد؟',
        answer: 'بله، یک لایه اپل ظریف و منعطف برای حفظ فرم صاف سرشانه‌ها در طراحی نمونه لحاظ شده است.',
      },
    ],
  },
  {
    id: 'dalidooz-crop-asymmetric',
    title: 'کراپ تاپ کبریتی تک‌سرشانه دالی دوز مدل لنا (نمونه)',
    englishModel: 'DALI DOOZ Lena Asymmetric Crop',
    brandName: 'DALI DOOZ',
    categoryId: 'crop',
    categoryLabel: 'کراپ و تاپ',
    image: cropTopImg,
    gallery: [cropTopImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'کراپ کبریتی لطیف با برش یقه نامتقارن، کشسانی بالا و دوخت تمیز مناسب زیر کت و وست.',
    fullDescription:
      'کراپ لنا با بافت کبریتی ریز و پارچه نخی کشی، انتخابی محبوب برای لایه‌سازی زیر بلیزر و بامبر یا استفاده به‌صورت تکی در فصل‌های گرم است.',
    variants: [
      {
        id: 'lena-espresso-sm',
        label: 'شکلاتی تیره · سایز S/M',
        colorName: 'شکلاتی تیره',
        colorHex: '#2f2926',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'S/M (مناسب ۳۴ تا ۴۰)',
        price: 580000,
        originalPrice: 690000,
        stock: 18,
        image: cropTopImg,
      },
      {
        id: 'lena-ivory-ml',
        label: 'شیری کرم · سایز M/L',
        colorName: 'شیری کرم',
        colorHex: '#e7e5e0',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'M/L (مناسب ۳۸ تا ۴۲)',
        price: 580000,
        stock: 11,
        image: cropTopImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'نخ‌پنبه کبریتی ریز با ۵٪ لاکرا (مشخصات نمونه)' },
      { label: 'قواره', value: 'جذب (Fitted) با قد بالای کمر' },
      { label: 'نوع یقه', value: 'نامتقارن یک‌طرفه با نواردوزی ظریف' },
      { label: 'کاربرد', value: 'مناسب ست‌شدن با شلوار مام‌استایل، بلیزر و وست' },
    ],
    faqs: [
      {
        question: 'آیا پارچه این کراپ بدن‌نما است؟',
        answer: 'خیر، بافت کبریتی متراکم و دولایه ملایم در طراحی نمونه از دیده‌شدن زیر لباس جلوگیری می‌کند.',
      },
    ],
  },
  {
    id: 'dalidooz-crescent-bag',
    title: 'کیف دوشی هلالی مینیمال دالی دوز مدل رُزا (نمونه)',
    englishModel: 'DALI DOOZ Roza Crescent Bag',
    brandName: 'DALI DOOZ',
    categoryId: 'bag',
    categoryLabel: 'کیف و اکسسوری',
    image: shoulderBagImg,
    gallery: [shoulderBagImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کیف دوشی هلالی با بافت سنگ‌ریزه‌ای، سگک فلزی نقره‌ای مات و بند قابل تنظیم برای استایل روزانه.',
    fullDescription:
      'کیف رُزا با فرم منحنی ترند و یراق‌آلات مینیمال نقره‌ای، فضای کافی برای گوشی، کیف‌پول و لوازم ضروری روزمره دارد و به‌خوبی با استایل‌های اسپرت و کژوال هماهنگ می‌شود.',
    variants: [
      {
        id: 'roza-black-std',
        label: 'مشکی مات · مدل استاندارد',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'ابعاد',
        optionValue: '۲۷ × ۱۶ × ۷ سانتی‌متر',
        price: 1290000,
        originalPrice: 1520000,
        stock: 12,
        image: shoulderBagImg,
      },
      {
        id: 'roza-taupe-std',
        label: 'خاکی دودی · مدل استاندارد',
        colorName: 'خاکی دودی',
        colorHex: '#78716c',
        optionGroupLabel: 'ابعاد',
        optionValue: '۲۷ × ۱۶ × ۷ سانتی‌متر',
        price: 1290000,
        stock: 6,
        image: shoulderBagImg,
      },
    ],
    specs: [
      { label: 'متریال رویه', value: 'چرم مصنوعی بافت‌دار با آستر پارچه‌ای مقاوم (نمونه)' },
      { label: 'ابعاد حدودی', value: '۲۷ × ۱۶ × ۷ سانتی‌متر' },
      { label: 'نوع بند و یراق', value: 'بند شانه قابل تنظیم با سگک فلزی نقره‌ای مات' },
      { label: 'نحوه بسته شدن', value: 'زیپ سرتاسری روان و جیب داخلی کوچک' },
    ],
    faqs: [
      {
        question: 'آیا بند کیف رُزا برای استفاده کراس‌بادی هم بلند می‌شود؟',
        answer: 'این مدل به‌صورت شانه/زیربغل (Shoulder) طراحی شده و بند آن در چند سوراخ قابل تنظیم است.',
      },
    ],
  },
  {
    id: 'dalidooz-puffer-vest',
    title: 'وست پافر سبک استریت دالی دوز مدل پارمیس (نمونه)',
    englishModel: 'DALI DOOZ Parmis Puffer Vest',
    brandName: 'DALI DOOZ',
    categoryId: 'vest',
    categoryLabel: 'وست و جلیقه',
    image: pufferVestSvg,
    gallery: [pufferVestSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'وست پافر چهارخانه با وزن سبک، جیب‌های پاکتی جلو و دکمه مخفی مناسب لایه‌سازی پاییزی.',
    fullDescription:
      'وست پافر پارمیس برای علاقه‌مندان به استایل‌های اسپرت و خیابانی طراحی شده است و روی هودی یا کراپ آستین‌بلند گرمای متعادل و ظاهر جذاب می‌سازد.',
    variants: [
      {
        id: 'parmis-charcoal-free',
        label: 'ذغالی تیره · فری‌سایز',
        colorName: 'ذغالی تیره',
        colorHex: '#27272a',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'فری‌سایز (مناسب ۳۶ تا ۴۴)',
        price: 1640000,
        originalPrice: 1890000,
        stock: 9,
        image: pufferVestSvg,
      },
      {
        id: 'parmis-cream-free',
        label: 'شیری مات · فری‌سایز',
        colorName: 'شیری مات',
        colorHex: '#e7e5e4',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'فری‌سایز (مناسب ۳۶ تا ۴۴)',
        price: 1640000,
        stock: 4,
        image: pufferVestSvg,
      },
    ],
    specs: [
      { label: 'متریال رویه', value: 'شمعی مات ضدباد با الیاف پفکی سبک (نمونه)' },
      { label: 'قواره', value: 'فری‌سایز آزاد با بند تنظیم پایین‌تنه' },
      { label: 'مناسب فصل', value: 'پاییز و روزهای خنک زمستان' },
    ],
    faqs: [
      {
        question: 'آیا قابل شستشو در ماشین لباسشویی است؟',
        answer: 'در حالت شستشوی ملایم با آب سرد و بدون خشک‌کن سریع، فرم الیاف حفظ می‌شود.',
      },
    ],
  },
  {
    id: 'dalidooz-sport-bomber',
    title: 'بامبر جکت اسپرت دورنگ دالی دوز مدل تارا (نمونه)',
    englishModel: 'DALI DOOZ Tara Varsity Bomber',
    brandName: 'DALI DOOZ',
    categoryId: 'bomber',
    categoryLabel: 'بامبر و هودی',
    image: sportBomberSvg,
    gallery: [sportBomberSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'بامبر اسپرت دورنگ با آستین‌های کنتراست، یقه کشباف راه‌راه و استایل کالج و خیابانی.',
    fullDescription:
      'بامبر تارا با الهام از استایل کالج و streetwear، گزینه‌ای پرانرژی برای دختران نوجوان و جوان و ست‌کردن با شلوار کارگو و کتانی است.',
    variants: [
      {
        id: 'tara-navy-ivory',
        label: 'ذغالی / استخوانی · سایز S/M',
        colorName: 'ذغالی و استخوانی',
        colorHex: '#1f2937',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'S/M (قواره آزاد)',
        price: 2180000,
        originalPrice: 2490000,
        stock: 11,
        image: sportBomberSvg,
      },
      {
        id: 'tara-black-l',
        label: 'مشکی / طوسی · سایز L/XL',
        colorName: 'مشکی و طوسی',
        colorHex: '#111827',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'L/XL (قواره آزاد)',
        price: 2180000,
        stock: 5,
        image: sportBomberSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'دورس توکرک ضخامت متوسط با آستین پارچه‌ای نرم (نمونه)' },
      { label: 'جزئیات', value: 'کشباف راه‌راه در یقه، سرآستین و کمر با دکمه فشاری' },
      { label: 'سبک', value: 'کالج / اسپرت روزمره' },
    ],
    faqs: [
      {
        question: 'قد این بامبر تا کجاست؟',
        answer: 'قد متوسط روی کمر شلوار است و با شلوارهای فاق بلند به‌خوبی هماهنگ می‌شود.',
      },
    ],
  },
  {
    id: 'dalidooz-cropped-coat',
    title: 'کت کراپ دکمه‌دار دالی دوز مدل مانیا (نمونه)',
    englishModel: 'DALI DOOZ Mania Cropped Coat',
    brandName: 'DALI DOOZ',
    categoryId: 'coat',
    categoryLabel: 'کت و بلیزر',
    image: croppedCoatSvg,
    gallery: [croppedCoatSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'کت کوتاه دودکمه با یقه پهن مدرن و قد تا روی کمر مناسب ست‌های پاییزه و مجلسی کژوال.',
    fullDescription:
      'کت کراپ مانیا با تناسب اندامی مدرن، کمر را خوش‌فرم نشان می‌دهد و برای ترکیب با شلوارهای پارچه‌ای بلند یا دامن پلیسه عالی است.',
    variants: [
      {
        id: 'mania-oatmeal-std',
        label: 'کرم اوت‌میل · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'کرم اوت‌میل',
        colorHex: '#c7beb0',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'سایز ۱ (قد ۵۲ سانتی‌متر)',
        price: 2290000,
        stock: 7,
        image: croppedCoatSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'سوییت / موهر نرم پاییزه با آستر کامل (نمونه)' },
      { label: 'نوع بسته شدن', value: 'دو ردیف دکمه لاکی مات' },
      { label: 'تن‌خور', value: 'کراپ ساختاریافته و سبک' },
    ],
    faqs: [
      {
        question: 'آیا برای هوای معتدل قابل استفاده است؟',
        answer: 'بله، وزن سبک پارچه باعث می‌شود در هوای معتدل و خنک به‌راحتی پوشیده شود.',
      },
    ],
  },
  {
    id: 'dalidooz-mini-tote',
    title: 'کیف مینی توت دوشی و دستی دالی دوز مدل سارا (نمونه)',
    englishModel: 'DALI DOOZ Sara Mini Tote',
    brandName: 'DALI DOOZ',
    categoryId: 'bag',
    categoryLabel: 'کیف و اکسسوری',
    image: miniToteSvg,
    gallery: [miniToteSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'کیف دستی مستطیلی کوچک با دسته ایستاده، قفل فلزی جلو و بند بلند قابل جداشدن.',
    fullDescription:
      'کیف مینی توت سارا با ساختار ایستاده و طراحی جمع‌وجور، برای قرارهای روزانه، کافه‌گردی و تکمیل تیپ‌های مینیمال طراحی شده است.',
    variants: [
      {
        id: 'sara-espresso-std',
        label: 'قهوه‌ای موکا · ابعاد استاندارد',
        colorName: 'قهوه‌ای موکا',
        colorHex: '#5c4033',
        optionGroupLabel: 'ابعاد',
        optionValue: '۲۱ × ۱۵ × ۸ سانتی‌متر',
        price: 1150000,
        originalPrice: 1350000,
        stock: 14,
        image: miniToteSvg,
      },
    ],
    specs: [
      { label: 'جنس', value: 'چرم صنعتی صاف با دوخت هم‌رنگ (نمونه)' },
      { label: 'کاربری', value: 'دستی + بند بلند قابل نصب برای حالت دوشی' },
      { label: 'بسته شدن', value: 'قفل چرخشی فلزی و درب رویه‌دار' },
    ],
    faqs: [
      {
        question: 'آیا گوشی سایز بزرگ داخل کیف جا می‌شود؟',
        answer: 'بله، عرض ۲۱ سانتی‌متری کیف فضای کافی برای گوشی هوشمند و کارت‌بانکی دارد.',
      },
    ],
  },
  {
    id: 'dalidooz-longsleeve-crop',
    title: 'کراپ آستین‌بلند کبریتی دالی دوز مدل هیوا (نمونه)',
    englishModel: 'DALI DOOZ Hiva Ribbed Crop',
    brandName: 'DALI DOOZ',
    categoryId: 'crop',
    categoryLabel: 'کراپ و تاپ',
    image: longsleeveCropSvg,
    gallery: [longsleeveCropSvg],
    hasVariants: true,
    shortDescription:
      'کراپ آستین‌بلند یقه گرد با بافت کشی نرم و خوش‌فرم، پایه اصلی ست‌های کژوال.',
    fullDescription:
      'کراپ هیوا به‌عنوان یک قطعه پایه در کمد لباس زنانه و دخترانه طراحی شده و به‌تنهایی یا زیر وست و بامبر جلوه‌ای مرتب و امروزی ایجاد می‌کند.',
    variants: [
      {
        id: 'hiva-stone-sm',
        label: 'استخوانی گرم · سایز S/M',
        colorName: 'استخوانی گرم',
        colorHex: '#d6d3d1',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'S/M (مناسب ۳۴ تا ۴۰)',
        price: 640000,
        originalPrice: 760000,
        stock: 15,
        image: longsleeveCropSvg,
      },
      {
        id: 'hiva-black-ml',
        label: 'مشکی مات · سایز M/L',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'M/L (مناسب ۳۸ تا ۴۲)',
        price: 640000,
        stock: 9,
        image: longsleeveCropSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'تریکو کبریتی پنبه و ویسکوز لطیف (نمونه)' },
      { label: 'یقه و آستین', value: 'یقه گرد ظریف و آستین بلند جذب' },
      { label: 'شستشو', value: 'شستشو با دمای ۳۰ درجه بدون سفیدکننده' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
