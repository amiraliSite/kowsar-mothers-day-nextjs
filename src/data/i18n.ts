export type Lang = 'fa' | 'en';
export type ThemeMode = 'dark' | 'light';

export interface VirtueItem {
  id: string;
  title: string;
  subtitle: string;
  excerpt: string;
  quote: string;
  image: string;
  tag: string;
}

export interface CardTemplatePreset {
  id: string;
  title: string;
  headline: string;
  body: string;
}

export interface TributeNote {
  id: string;
  author: string;
  motherName: string;
  message: string;
  timestamp: string;
}

export interface Dictionary {
  brandName: string;
  brandSub: string;
  skipPreloader: string;
  preloaderCalligraphy: string;
  preloaderTitle: string;
  preloaderBy: string;
  nav: {
    sanctuary: string;
    virtues: string;
    studio: string;
    tributes: string;
  };
  hero: {
    occasionLine: string;
    headlineStart: string;
    headlineAccent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    poetryVerse: string;
    poetryRef: string;
  };
  virtuesSection: {
    eyebrow: string;
    title: string;
    description: string;
    items: VirtueItem[];
  };
  studioSection: {
    eyebrow: string;
    title: string;
    description: string;
    motherLabel: string;
    motherPlaceholder: string;
    senderLabel: string;
    senderPlaceholder: string;
    presetLabel: string;
    themeLabel: string;
    themes: {
      emerald: string;
      alabaster: string;
      lantern: string;
    };
    presets: CardTemplatePreset[];
    downloadBtn: string;
    downloadedBtn: string;
    copyBtn: string;
    copiedBtn: string;
    cardSeal: string;
    fromPrefix: string;
  };
  tributeSection: {
    eyebrow: string;
    title: string;
    description: string;
    salawatTitle: string;
    salawatPhrase: string;
    salawatBtn: string;
    salawatCountLabel: string;
    formTitle: string;
    yourNameLabel: string;
    yourNamePlaceholder: string;
    honoreeLabel: string;
    honoreePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    wallTitle: string;
    forLabel: string;
    initialNotes: TributeNote[];
  };
  footer: {
    blessing: string;
    signature: string;
    rights: string;
    socialNote: string;
  };
}

export const DICTIONARIES: Record<Lang, Dictionary> = {
  fa: {
    brandName: 'کوثرِ نور',
    brandSub: 'ولادت حضرت زهرا (س) و روز مادر',
    skipPreloader: 'ورود به رواق نور',
    preloaderCalligraphy: 'یا فاطمة الزهرا (س)',
    preloaderTitle: 'میلاد بانوی کوثر و روز مادر فرخنده باد',
    preloaderBy: 'طراحی اختصاصی · AMIR KING',
    nav: {
      sanctuary: 'رواق نور',
      virtues: 'تجلی کوثر',
      studio: 'کارت هدیه',
      tributes: 'دل‌نوشته‌ها',
    },
    hero: {
      occasionLine: '۲۰ جمادی‌الثانی · خجسته میلاد حضرت فاطمه زهرا (س) و روز زن و مادر',
      headlineStart: 'ستایش نور،',
      headlineAccent: 'شکوهِ نامِ مادر',
      subtitle:
        'جشنی نورانی به افتخار میلاد سراسر رحمت صدیقه طاهره حضرت فاطمه زهرا (س) و بزرگداشت مقام بی‌همتای مادر؛ آفریننده عشق، آرامش و نخستین معلم مهربانی.',
      primaryCta: 'ساخت کارت تبریک اختصاصی',
      secondaryCta: 'افروختن نور و دل‌نوشته',
      poetryVerse: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ · بهشت زیر گام‌های مهربان مادران است',
      poetryRef: 'سوره مبارکه کوثر · بزرگداشت مقام مادر',
    },
    virtuesSection: {
      eyebrow: 'آینه‌کاری فضائل و نور',
      title: 'چهار جلوه از مهرِ زهرایی و شکوهِ مادری',
      description:
        'هر کارت با جلوه‌های نوری زنده، روایتی شاعرانه از پاکدامنی، سخاوت، شکیبایی و گرمای آغوش مادر است.',
      items: [
        {
          id: 'kowsar',
          title: 'سرچشمه کوثر',
          subtitle: 'برکت بی‌پایان و تداوم نور',
          excerpt:
            'کوثر، وعده جاودانه روشنایی است؛ جریانی از خیر کثیر که از قلب مهربان مادران در تاریخ و خانه جاری می‌شود.',
          quote: 'هر جا نام فاطمه (س) می‌درخشد، مهر و بخشش معنا می‌یابد.',
          image: '/images/pearl-medallion.jpg',
          tag: 'نورِ ازلی',
        },
        {
          id: 'purity',
          title: 'عطرِ نرگس و یاس',
          subtitle: 'پاکی جان و لطافت حضور',
          excerpt:
            'حضور مادر همچون شکوفه‌های سفید سحرگاهان است؛ بی‌توقع، عطرآگین و آرام‌بخش تمام لحظه‌های سخت زندگی.',
          quote: 'مهربانی مادر، پاک‌ترین ترجمه رحمت الهی بر زمین است.',
          image: '/images/white-roses.jpg',
          tag: 'عطرِ یاس',
        },
        {
          id: 'lantern',
          title: 'فانوسِ شب‌های خانه',
          subtitle: 'امید، دعا و چراغ روشن',
          excerpt:
            'دستان پرمهر مادر و دعای نیمه‌شب او، چراغ راه فرزندان در تمامی مسیرهای ناشناخته فرداست.',
          quote: 'با دعای خیر مادر، هیچ راهی تاریک نمی‌ماند.',
          image: '/images/lantern-glow.jpg',
          tag: 'چراغِ دعا',
        },
        {
          id: 'sanctuary',
          title: 'قبله‌گاه آرامش',
          subtitle: 'آغوش امن و پناه همیشگی',
          excerpt:
            'در هیاهوی جهان، صدای مادر تنها رواقی است که همیشه درهایش به روی امید و دلگرمی گشوده است.',
          quote: 'بهشت را باید در لبخند رضایت مادر جست‌وجو کرد.',
          image: '/images/hero-sanctuary.jpg',
          tag: 'رواقِ مهر',
        },
      ],
    },
    studioSection: {
      eyebrow: 'استودیو تعاملی هدیه',
      title: 'طراحی و دانلود کارت تبریک اختصاصی مادر',
      description:
        'نام مادر عزیزتان را بنویسید، قاب نوری دلخواه را برگزینید و کارت تبریک باکیفیت PNG را با یک کلیک دانلود یا ارسال کنید.',
      motherLabel: 'نام مبارک مادر / عزیز',
      motherPlaceholder: 'مادر مهربانم...',
      senderLabel: 'نام فرستنده',
      senderPlaceholder: 'AMIR KING',
      presetLabel: 'متن تبریک شاعرانه',
      themeLabel: 'جلوه و نورپردازی کارت',
      themes: {
        emerald: 'زمرد و طلا',
        alabaster: 'عاج و مروارید',
        lantern: 'فانوس شبانه',
      },
      presets: [
        {
          id: 'blessing',
          title: 'روز مادر مبارک',
          headline: 'روز مادر و ولادت حضرت زهرا (س) مبارک',
          body: 'سایه پرمهرت همواره بر سر ما مستدام و لبخندت چراغ روشن خانه‌مان باد.',
        },
        {
          id: 'heaven',
          title: 'بهشت زیر پای تو',
          headline: 'تاجِ افتخارِ زندگی‌ام، روزت مبارک',
          body: 'تمام واژه‌ها در برابر صبوری، عشق بی‌قیدوشرط و دعای خیرت سر تعظیم فرود می‌آورند.',
        },
        {
          id: 'jasmin',
          title: 'هم‌نامِ گل یاس',
          headline: 'خجسته میلاد بانوی دو عالم فرخنده باد',
          body: 'به برکت نام حضرت زهرا (س)، دل‌تان لبریز از آرامش، تندرستی و برکت الهی باد.',
        },
      ],
      downloadBtn: 'دانلود تصویر کارت (PNG)',
      downloadedBtn: 'کارت با موفقیت دانلود شد',
      copyBtn: 'کپی متن تبریک',
      copiedBtn: 'متن کپی شد',
      cardSeal: 'یا فاطمة الزهرا (س) · روز مادر',
      fromPrefix: 'با عشق و احترام از طرف:',
    },
    tributeSection: {
      eyebrow: 'رواق نیایش و قدردانی',
      title: 'افروختن نورِ صلوات و دیوار دل‌نوشته‌ها',
      description:
        'با هر کلیک نوری به یاد مادران مهربان و بانوی دو عالم روشن کنید و پیام سپاس خود را به یادگار ثبت نمایید.',
      salawatTitle: 'تسبیح و اهدای صلوات نوری',
      salawatPhrase: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَ آلِ مُحَمَّدٍ وَ عَجِّلْ فَرَجَهُمْ',
      salawatBtn: 'افروختن نور و هدیه صلوات',
      salawatCountLabel: 'نورِ روشن‌شده تا این لحظه',
      formTitle: 'ثبت دل‌نوشته برای مادر',
      yourNameLabel: 'نام شما',
      yourNamePlaceholder: 'مثلاً: امیرعلی',
      honoreeLabel: 'تقدیم به',
      honoreePlaceholder: 'مادر عزیزم',
      messageLabel: 'پیام قدردانی و تبریک',
      messagePlaceholder: 'ممنونم بابت تمام شب‌های بیداری، دعاهای خیر و عشق بی‌انتهایت...',
      submitBtn: 'ثبت در دیوار قدردانی',
      wallTitle: 'تازه‌ترین دل‌نوشته‌های ثبت‌شده',
      forLabel: 'تقدیم به',
      initialNotes: [
        {
          id: 'seed-1',
          author: 'امیرعلی (AMIR KING)',
          motherName: 'تمام مادران سرزمینم',
          message:
            'میلاد حضرت فاطمه زهرا (س) و روز مادر را به تمام مادران مهربان و بانوان صبور تبریک عرض می‌کنم. دعای خیرتان بدرقه تمام مسیرهای زندگی.',
          timestamp: 'هم‌اکنون',
        },
        {
          id: 'seed-2',
          author: 'فاطمه سادات',
          motherName: 'مادر مهربانم',
          message:
            'تو زیباترین معنای امنیت و بی‌دریغ‌ترین عشق در تمام جهان هستی. روزت هزاران بار مبارک.',
          timestamp: 'پیش‌تر',
        },
      ],
    },
    footer: {
      blessing: 'خجسته میلاد حضرت فاطمه زهرا (س) و روز مادر گرامی باد',
      signature: 'ساخته‌شده با عشق و جلوه‌های نوری توسط AMIR KING',
      rights: 'کوثرِ نور · تجربه تعاملی Next.js',
      socialNote: 'لینک گیت‌هاب، تلگرام و لینکدین طراح',
    },
  },
  en: {
    brandName: 'KOWSAR LIGHT',
    brandSub: 'Wiladat Hazrat Fatemeh Zahra (SA) & Mother’s Day',
    skipPreloader: 'Enter Sanctuary',
    preloaderCalligraphy: 'Ya Fatemeh Al-Zahra (SA)',
    preloaderTitle: 'Celebrating Radiant Light & Mother’s Day',
    preloaderBy: 'Crafted Exclusively · AMIR KING',
    nav: {
      sanctuary: 'Sanctuary',
      virtues: 'Virtues',
      studio: 'Card Studio',
      tributes: 'Tributes',
    },
    hero: {
      occasionLine: '20th Jumada al-Thani · Birth of Hazrat Fatemeh Zahra (SA) & Mother’s Day',
      headlineStart: 'An Ode to Light,',
      headlineAccent: 'Honoring Every Mother',
      subtitle:
        'A luminous digital tribute celebrating the blessed birth anniversary of Lady Fatemeh Zahra (SA) and honoring mothers everywhere — our endless wellspring of grace, strength, and unconditional mercy.',
      primaryCta: 'Craft a Custom Greeting Card',
      secondaryCta: 'Ignite Salawat & Tribute Wall',
      poetryVerse: 'Inna A‘taynaka al-Kawsar · Paradise lies beneath the gentle steps of mothers',
      poetryRef: 'Surah Al-Kawsar · Celebration of Womanhood & Motherhood',
    },
    virtuesSection: {
      eyebrow: 'Four Pillars of Radiance',
      title: 'Reflections of Grace, Purity & Maternal Warmth',
      description:
        'Interactive illuminated frames capturing timeless virtues of compassion, generosity, serenity, and steadfast love.',
      items: [
        {
          id: 'kowsar',
          title: 'Fountain of Kowsar',
          subtitle: 'Abundance & Eternal Radiance',
          excerpt:
            'Al-Kowsar symbolizes an overflowing spring of blessing — mirrored in the boundless care mothers pour into the world.',
          quote: 'Wherever the name of Fatemeh shines, mercy and dignity flourish.',
          image: '/images/pearl-medallion.jpg',
          tag: 'Eternal Light',
        },
        {
          id: 'purity',
          title: 'Scent of White Jasmine',
          subtitle: 'Serenity & Pure Devotion',
          excerpt:
            'A mother’s presence is like dawn petals — quiet, fragrant, and steadfast through every season of life.',
          quote: 'A mother’s kindness is the purest earthly echo of divine grace.',
          image: '/images/white-roses.jpg',
          tag: 'Pure Grace',
        },
        {
          id: 'lantern',
          title: 'Lantern of the Home',
          subtitle: 'Hope, Prayer & Guiding Warmth',
          excerpt:
            'Through quiet midnight prayers and gentle encouragement, mothers keep the hearth of hope endlessly lit.',
          quote: 'With a mother’s blessing, no path remains dark.',
          image: '/images/lantern-glow.jpg',
          tag: 'Sacred Glow',
        },
        {
          id: 'sanctuary',
          title: 'Sanctuary of Peace',
          subtitle: 'Unconditional Shelter & Love',
          excerpt:
            'Amid life’s noise, a mother’s voice remains the one true sanctuary whose doors never close.',
          quote: 'True peace begins within the warmth of a mother’s smile.',
          image: '/images/hero-sanctuary.jpg',
          tag: 'Sanctuary',
        },
      ],
    },
    studioSection: {
      eyebrow: 'Interactive Card Atelier',
      title: 'Personalize & Download a Mother’s Day Card',
      description:
        'Enter your mother’s name, pick a poetic message and luminous frame palette, then export a high-resolution PNG keepsake card.',
      motherLabel: 'Mother / Honoree Name',
      motherPlaceholder: 'Dearest Mother...',
      senderLabel: 'Signed By',
      senderPlaceholder: 'AMIR KING',
      presetLabel: 'Poetic Dedication',
      themeLabel: 'Luminous Frame Palette',
      themes: {
        emerald: 'Emerald & Gold',
        alabaster: 'Alabaster Pearl',
        lantern: 'Amber Lantern',
      },
      presets: [
        {
          id: 'blessing',
          title: 'Happy Mother’s Day',
          headline: 'Happy Mother’s Day & Blessed Wiladat',
          body: 'May your radiant kindness forever brighten our home and fill your days with peace and joy.',
        },
        {
          id: 'heaven',
          title: 'Crown of Our Home',
          headline: 'To the Heart & Crown of Our Family',
          body: 'Words can never repay your quiet sacrifices, endless patience, and guiding prayers.',
        },
        {
          id: 'jasmin',
          title: 'Grace of Al-Zahra',
          headline: 'Blessed Birth Anniversary of Lady Fatemeh (SA)',
          body: 'In honor of this sacred day, wishing you abundant health, serenity, and light.',
        },
      ],
      downloadBtn: 'Download Card (PNG)',
      downloadedBtn: 'Card Downloaded!',
      copyBtn: 'Copy Blessing Text',
      copiedBtn: 'Copied!',
      cardSeal: 'Ya Fatemeh Al-Zahra (SA) · Mother’s Day',
      fromPrefix: 'With endless gratitude from:',
    },
    tributeSection: {
      eyebrow: 'Sanctuary of Gratitude',
      title: 'Luminous Salawat Counter & Tribute Wall',
      description:
        'Ignite a glowing light in honor of Lady Fatemeh Zahra (SA) and pin your personal note of gratitude to the live tribute wall.',
      salawatTitle: 'Ignite a Salawat Light',
      salawatPhrase: 'Allahumma Salli Ala Muhammadin wa Aali Muhammad',
      salawatBtn: 'Ignite Light & Send Salawat',
      salawatCountLabel: 'Lights Ignited Together',
      formTitle: 'Pin a Mother’s Day Tribute',
      yourNameLabel: 'Your Name',
      yourNamePlaceholder: 'e.g., Amirali',
      honoreeLabel: 'Dedicated To',
      honoreePlaceholder: 'My Beloved Mother',
      messageLabel: 'Message of Gratitude',
      messagePlaceholder: 'Thank you for every prayer, gentle word, and lifetime of love...',
      submitBtn: 'Publish Tribute',
      wallTitle: 'Recent Luminous Tributes',
      forLabel: 'Dedicated to',
      initialNotes: [
        {
          id: 'seed-1',
          author: 'Amirali (AMIR KING)',
          motherName: 'All Mothers Everywhere',
          message:
            'Wishing a blessed birth anniversary of Hazrat Fatemeh Zahra (SA) and a luminous Mother’s Day to every mother whose love lights up our world.',
          timestamp: 'Just now',
        },
        {
          id: 'seed-2',
          author: 'Sara M.',
          motherName: 'Mom',
          message:
            'You are my first sanctuary, my wisest teacher, and my greatest blessing. Happy Mother’s Day!',
          timestamp: 'Earlier',
        },
      ],
    },
    footer: {
      blessing: 'Celebrating the Blessed Birth of Hazrat Fatemeh Zahra (SA) & Mother’s Day',
      signature: 'Designed & Built with Luminous Motion by AMIR KING',
      rights: 'Kowsar Light · Next.js Interactive Experience',
      socialNote: 'Connect via GitHub, Telegram & LinkedIn',
    },
  },
};
