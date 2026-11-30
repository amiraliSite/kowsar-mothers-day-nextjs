export type Lang = 'fa' | 'en';
export type ThemeMode = 'dark' | 'light';

export interface GallerySlide {
  id: string;
  chapter: string;
  tag: string;
  title: string;
  subtitle: string;
  caption: string;
  image: string;
}

export interface FlipCardItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
  backTitle: string;
  backVerse: string;
  backNote: string;
  applyHeadline: string;
  applyBody: string;
}

export interface HeroDeckCard {
  id: string;
  badge: string;
  title: string;
  caption: string;
  image: string;
}

export interface CardTemplatePreset {
  id: string;
  title: string;
  headline: string;
  body: string;
}

export interface BouquetOption {
  id: 'jasmine' | 'rose' | 'tulip';
  label: string;
  symbol: string;
}

export interface TributeNote {
  id: string;
  author: string;
  motherName: string;
  message: string;
  bouquetLabel?: string;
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
    slider: string;
    flipCards: string;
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
    soundOn: string;
    soundOff: string;
    deckHint: string;
    deck: HeroDeckCard[];
  };
  sliderSection: {
    eyebrow: string;
    title: string;
    description: string;
    slides: GallerySlide[];
  };
  flipCardsSection: {
    eyebrow: string;
    title: string;
    description: string;
    hoverHint: string;
    applyBtn: string;
    items: FlipCardItem[];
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
    customBodyLabel: string;
    themeLabel: string;
    themes: {
      emerald: string;
      alabaster: string;
      lantern: string;
      rose: string;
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
    tasbihTitle: string;
    tasbihSubtitle: string;
    tasbihReset: string;
    tasbihTap: string;
    tasbihSteps: {
      phrase: string;
      meaning: string;
      target: number;
    }[];
    formTitle: string;
    yourNameLabel: string;
    yourNamePlaceholder: string;
    honoreeLabel: string;
    honoreePlaceholder: string;
    bouquetLabel: string;
    bouquets: BouquetOption[];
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
      slider: 'گالری کوثر',
      flipCards: 'کارت چرخشی',
      studio: 'کارت هدیه',
      tributes: 'دل‌نوشته',
    },
    hero: {
      occasionLine: '۲۰ جمادی‌الثانی · خجسته میلاد حضرت فاطمه زهرا (س) و روز زن و مادر',
      headlineStart: 'ستایش نور،',
      headlineAccent: 'شکوهِ نامِ مادر',
      subtitle:
        'جشنی نورانی و تعاملی به افتخار میلاد سراسر رحمت صدیقه طاهره حضرت فاطمه زهرا (س) و بزرگداشت مقام بی‌همتای مادر؛ آفریننده عشق، آرامش و نخستین معلم مهربانی.',
      primaryCta: 'ساخت کارت تبریک اختصاصی',
      secondaryCta: 'تسبیح حضرت زهرا و دل‌نوشته',
      poetryVerse: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ · بهشت زیر گام‌های مهربان مادران است',
      poetryRef: 'سوره مبارکه کوثر · بزرگداشت مقام مادر',
      soundOn: 'نوای آرامش‌بخش روشن است',
      soundOff: 'پخش نوای آرامش‌بخش',
      deckHint: 'کارت‌ها را بکشید یا ورق بزنید',
      deck: [
        {
          id: 'deck-1',
          badge: 'رواقِ مهر',
          title: 'میلاد حضرت فاطمه زهرا (س)',
          caption: 'آغاز روشنایی و برکت بی‌پایان در تاریخ و خانه',
          image: '/images/hero-sanctuary.jpg',
        },
        {
          id: 'deck-2',
          badge: 'هدیه روز مادر',
          title: 'تقدیم به تاجِ سرِ خانه',
          caption: 'هیچ گنجی هم‌سنگ لبخند رضایت و دعای مادر نیست',
          image: '/images/gift-box.jpg',
        },
        {
          id: 'deck-3',
          badge: 'تسبیحات فاطمی',
          title: 'آرامش جان در ذکر و دعا',
          caption: 'تسبیح مروارید و فانوس امید در شب‌های روشن مادرانه',
          image: '/images/prayer-tasbih.jpg',
        },
        {
          id: 'deck-4',
          badge: 'عطرِ یاس',
          title: 'پاکی جان و لطافت حضور',
          caption: 'مهربانی مادر، زلال‌ترین آینه رحمت الهی بر زمین است',
          image: '/images/white-roses.jpg',
        },
      ],
    },
    sliderSection: {
      eyebrow: 'گالری سه‌بعدی کوثر با Swiper',
      title: 'شش قابِ نورانی از مهرِ زهرایی و شکوهِ مادری',
      description:
        'در میان شش تابلوی اختصاصی با افکت سه‌بعدی کاورفلو ورق بزنید و درخشش هر روایت را لمس کنید.',
      slides: [
        {
          id: 's1',
          chapter: '۰۱',
          tag: 'رواق روشنایی',
          title: 'قبله‌گاهِ امن و آرامش خانه',
          subtitle: 'پناه همیشگی دل‌ها',
          caption: 'در هیاهوی جهان، صدای مهربان مادر تنها رواقی است که درهایش همیشه رو به امید باز است.',
          image: '/images/hero-sanctuary.jpg',
        },
        {
          id: 's2',
          chapter: '۰۲',
          tag: 'هدیه روز مادر',
          title: 'صندوقچهٔ قدردانی و عشق',
          subtitle: 'پاسداشت یک عمر فداکاری',
          caption: 'کوچک‌ترین هدیه با نام مادر مزین به برکتی جاودانه می‌شود.',
          image: '/images/gift-box.jpg',
        },
        {
          id: 's3',
          chapter: '۰۳',
          tag: 'تسبیح و دعا',
          title: 'مرواریدِ نیایش‌های نیمه‌شب',
          subtitle: 'میراثِ تسبیحات حضرت زهرا (س)',
          caption: 'هر دانهٔ تسبیح و دعای خیر مادر، حصاری از نور گرداگرد زندگی فرزندان می‌کشد.',
          image: '/images/prayer-tasbih.jpg',
        },
        {
          id: 's4',
          chapter: '۰۴',
          tag: 'عطر نرگس و یاس',
          title: 'لطافتِ صبحگاهی حضور مادر',
          subtitle: 'پاکی و بخشش بی‌چشمداشت',
          caption: 'حضور مادر همچون شکوفه‌های سپید یاس، عطر آرامش را در تمام لحظه‌ها می‌پراکند.',
          image: '/images/white-roses.jpg',
        },
        {
          id: 's5',
          chapter: '۰۵',
          tag: 'فانوس روشن',
          title: 'چراغ‌دارِ مسیرهای تاریک',
          subtitle: 'امید و راهنمایی صادقانه',
          caption: 'با دعای خیر مادر و نام حضرت فاطمه (س)، هیچ جاده‌ای بی‌چراغ نمی‌ماند.',
          image: '/images/lantern-glow.jpg',
        },
        {
          id: 's6',
          chapter: '۰۶',
          tag: 'نورِ کوثر',
          title: 'مدالیون برکت و کرامت',
          subtitle: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ',
          caption: 'بانوی دو عالم، الگوی بی‌بدیل عزت، خرد، بخشندگی و مهر در تمامی دوران‌هاست.',
          image: '/images/pearl-medallion.jpg',
        },
      ],
    },
    flipCardsSection: {
      eyebrow: 'کارت‌های چرخشی سه‌بعدی',
      title: 'فضائلِ کوثر و ستایشِ مادر (با هاور می‌چرخند)',
      description:
        'موس را روی هر کارت ببرید (یا در موبایل لمس کنید) تا کارت با چرخش سه‌بعدی ۱۸۰ درجه پیام شاعرانه پشت خود را نمایش دهد.',
      hoverHint: 'برای چرخش هاور یا لمس کنید',
      applyBtn: 'ارسال این متن به استودیو کارت',
      items: [
        {
          id: 'fc-1',
          tag: 'نورِ کوثر',
          title: 'سرچشمهٔ خیر کثیر',
          subtitle: 'میلاد حضرت فاطمه زهرا (س)',
          image: '/images/pearl-medallion.jpg',
          backTitle: 'وعدهٔ جاودانهٔ روشنایی',
          backVerse: '«إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ»',
          backNote: 'حضرت زهرا (س) سرچشمهٔ زلال هدایت، ایثار و رحمتی است که روشنی آن هرگز خاموش نمی‌شود.',
          applyHeadline: 'میلاد حضرت زهرا (س) و روز مادر مبارک',
          applyBody: 'به برکت نام حضرت کوثر، زندگی‌تان سرشار از روشنایی، آرامش و برکت بی‌پایان باد.',
        },
        {
          id: 'fc-2',
          tag: 'هدیهٔ دل',
          title: 'شکوهِ قدرشناسی',
          subtitle: 'گنجینهٔ بی‌بدیل خانواده',
          image: '/images/gift-box.jpg',
          backTitle: 'ستونِ استوار مهر و امید',
          backVerse: '«الْجَنَّةُ تَحْتَ أَقْدَامِ الْأُمَّهَاتِ»',
          backNote: 'بهشت در لبخند رضایت مادری نهفته است که با صبوری و عشق، خانه را به کانون نور بدل می‌کند.',
          applyHeadline: 'تاجِ افتخار و برکت زندگی‌ام، روزت مبارک',
          applyBody: 'تمام مهربانی‌های عالم در برابر یک لبخند و دعای خیر تو سر تعظیم فرود می‌آورند.',
        },
        {
          id: 'fc-3',
          tag: 'عطرِ یاس',
          title: 'لطافت و پاکدامنی',
          subtitle: 'شکوفه‌های سپید مهر',
          image: '/images/white-roses.jpg',
          backTitle: 'زلالِ بی‌چشمداشت',
          backVerse: '«مادر، لطیف‌ترین واژه در کتاب آفرینش»',
          backNote: 'مهربانی مادر چون باران بهاری بی‌منت می‌بارد و ریشه‌های جان ما را سیراب می‌سازد.',
          applyHeadline: 'عطرِ بهشتی یاس، مادر عزیزم روزت مبارک',
          applyBody: 'حضور گرمت زیباترین هدیهٔ خداوند در تمام فصل‌های زندگی ماست.',
        },
        {
          id: 'fc-4',
          tag: 'تسبیح آرامش',
          title: 'نیایش و تسبیحات فاطمی',
          subtitle: 'ذکرِ روشن دل‌ها',
          image: '/images/prayer-tasbih.jpg',
          backTitle: 'دعای خیر در دلِ شب',
          backVerse: '«سُبْحَانَ اللَّهِ وَ الْحَمْدُ لِلَّهِ وَ اللَّهُ أَكْبَرُ»',
          backNote: 'دعای مادر در سحرگاهان، سپرِ امن و چراغ روشن تمامی مسیرهای فردای ماست.',
          applyHeadline: 'سایهٔ دعا و مهرت مستدام باد مادر جان',
          applyBody: 'با دعای خیر تو هیچ راهی دشوار نیست؛ سلامت و دل‌شادی همیشگی را برایت آرزومندم.',
        },
        {
          id: 'fc-5',
          tag: 'فانوسِ امید',
          title: 'چراغِ همیشه‌فروزان خانه',
          subtitle: 'پناهگاه لحظه‌های سخت',
          image: '/images/lantern-glow.jpg',
          backTitle: 'گرمایِ بی‌پایان آغوش',
          backVerse: '«تو فانوس روشن تمامی شب‌های تردید منی»',
          backNote: 'هر بار که جهان تاریک می‌شود، یک نگاه مطمئن مادر تمام روشنایی را بازمی‌گرداند.',
          applyHeadline: 'چراغِ روشن خانه‌مان، روز مادر مبارک',
          applyBody: 'ممنونم که همیشه گرمابخش، دلسوز و پناه همیشگی لحظه‌های زندگی من بوده‌ای.',
        },
        {
          id: 'fc-6',
          tag: 'رواقِ مهر',
          title: 'حرمِ امن مهربانی',
          subtitle: 'نخستین معلم عشق و کرامت',
          image: '/images/hero-sanctuary.jpg',
          backTitle: 'یادگارِ جاودانه در جان',
          backVerse: '«نام مادر هم‌معنی امنیت و کرامت است»',
          backNote: 'در مکتب فاطمی، مادر نخستین مربی ایمان، سخاوت و آزادگی در تاریخ انسان است.',
          applyHeadline: 'فرشتهٔ مهربانی و استاد زندگی‌ام، روزت مبارک',
          applyBody: 'سربلندم از داشتن مادری چون تو که نامت یادآور پاکی و اصالت است.',
        },
      ],
    },
    studioSection: {
      eyebrow: 'استودیو تعاملی هدیه',
      title: 'طراحی و دانلود کارت تبریک اختصاصی مادر',
      description:
        'نام مادر عزیزتان را بنویسید، قاب نوری دلخواه را برگزینید و کارت تبریک باکیفیت PNG را با یک کلیک دانلود کنید.',
      motherLabel: 'نام مبارک مادر / عزیز',
      motherPlaceholder: 'مادر مهربانم...',
      senderLabel: 'نام فرستنده',
      senderPlaceholder: 'AMIR KING',
      presetLabel: 'متن تبریک شاعرانه',
      customBodyLabel: 'ویرایش متن دلخواه کارت',
      themeLabel: 'جلوه و نورپردازی کارت',
      themes: {
        emerald: 'زمرد و طلا',
        alabaster: 'عاج و مروارید',
        lantern: 'فانوس شبانه',
        rose: 'یاقوت و یاس',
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
      eyebrow: 'رواق نیایش، تسبیح و قدردانی',
      title: 'تسبیحات حضرت زهرا (س)، نور صلوات و دیوار دل‌نوشته‌ها',
      description:
        'تسبیحات ۳۴-۳۳-۳۳ حضرت زهرا (س) را لمس کنید، نوری روشن نمایید و همراه با دسته گل مجازی پیام قدردانی خود را ثبت کنید.',
      salawatTitle: 'تسبیح و اهدای صلوات نوری',
      salawatPhrase: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَ آلِ مُحَمَّدٍ وَ عَجِّلْ فَرَجَهُمْ',
      salawatBtn: 'افروختن نور و هدیه صلوات',
      salawatCountLabel: 'نورِ روشن‌شده تا این لحظه',
      tasbihTitle: 'تسبیح دیجیتال حضرت زهرا (س)',
      tasbihSubtitle: 'با هر لمس یک دانه از تسبیح نورانی را بگذرانید',
      tasbihReset: 'شروع مجدد تسبیح',
      tasbihTap: 'ثبت ذکر',
      tasbihSteps: [
        { phrase: 'اللَّهُ أَكْبَرُ', meaning: 'خداوند بزرگ‌تر است', target: 34 },
        { phrase: 'الْحَمْدُ لِلَّهِ', meaning: 'ستایش مخصوص خداست', target: 33 },
        { phrase: 'سُبْحَانَ اللَّهِ', meaning: 'پاک و منزه است خداوند', target: 33 },
      ],
      formTitle: 'ثبت دل‌نوشته و هدیه گل برای مادر',
      yourNameLabel: 'نام شما',
      yourNamePlaceholder: 'مثلاً: امیرعلی',
      honoreeLabel: 'تقدیم به',
      honoreePlaceholder: 'مادر عزیزم',
      bouquetLabel: 'انتخاب شاخه گل همراه پیام',
      bouquets: [
        { id: 'jasmine', label: 'دسته گل یاس سفید', symbol: '🤍' },
        { id: 'rose', label: 'شاخه رز بهاری', symbol: '🌹' },
        { id: 'tulip', label: 'لالهٔ طلایی مهر', symbol: '🌷' },
      ],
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
          bouquetLabel: 'دسته گل یاس سفید',
          message:
            'میلاد حضرت فاطمه زهرا (س) و روز مادر را به تمام مادران مهربان و بانوان صبور تبریک عرض می‌کنم. دعای خیرتان بدرقه تمام مسیرهای زندگی.',
          timestamp: 'هم‌اکنون',
        },
        {
          id: 'seed-2',
          author: 'فاطمه سادات',
          motherName: 'مادر مهربانم',
          bouquetLabel: 'شاخه رز بهاری',
          message:
            'تو زیباترین معنای امنیت و بی‌دریغ‌ترین عشق در تمام جهان هستی. روزت هزاران بار مبارک.',
          timestamp: 'پیش‌تر',
        },
      ],
    },
    footer: {
      blessing: 'خجسته میلاد حضرت فاطمه زهرا (س) و روز مادر گرامی باد',
      signature: 'ساخته‌شده با عشق و جلوه‌های نوری توسط AMIR KING',
      rights: 'کوثرِ نور · تجربه تعاملی Next.js و Swiper',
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
      slider: 'Swiper Gallery',
      flipCards: '3D Cards',
      studio: 'Card Studio',
      tributes: 'Tributes',
    },
    hero: {
      occasionLine: '20th Jumada al-Thani · Birth of Hazrat Fatemeh Zahra (SA) & Mother’s Day',
      headlineStart: 'An Ode to Light,',
      headlineAccent: 'Honoring Every Mother',
      subtitle:
        'A radiant interactive celebration honoring the blessed birth anniversary of Lady Fatemeh Zahra (SA) and mothers everywhere — our eternal fountain of grace, patience, and unconditional love.',
      primaryCta: 'Craft a Custom Greeting Card',
      secondaryCta: 'Tasbih & Tribute Sanctuary',
      poetryVerse: 'Inna A‘taynaka al-Kawsar · Paradise lies beneath the gentle steps of mothers',
      poetryRef: 'Surah Al-Kawsar · Celebration of Womanhood & Motherhood',
      soundOn: 'Serenity Chime Active',
      soundOff: 'Play Serenity Chime',
      deckHint: 'Swipe or drag stacked tribute cards',
      deck: [
        {
          id: 'deck-1',
          badge: 'Sanctuary of Grace',
          title: 'Wiladat of Lady Fatemeh (SA)',
          caption: 'Where timeless dignity, generosity, and heavenly light begin',
          image: '/images/hero-sanctuary.jpg',
        },
        {
          id: 'deck-2',
          badge: 'Mother’s Keepsake',
          title: 'Honoring Her Quiet Sacrifice',
          caption: 'No treasure compares to the peace of a mother’s blessing',
          image: '/images/gift-box.jpg',
        },
        {
          id: 'deck-3',
          badge: 'Fatemi Tasbih',
          title: 'Pearls of Midnight Prayer',
          caption: 'Guided by silent prayers that illuminate every step we take',
          image: '/images/prayer-tasbih.jpg',
        },
        {
          id: 'deck-4',
          badge: 'White Jasmine',
          title: 'Pure Dawn Devotion',
          caption: 'A mother’s kindness is heaven’s gentlest reflection on earth',
          image: '/images/white-roses.jpg',
        },
      ],
    },
    sliderSection: {
      eyebrow: '3D Coverflow Gallery powered by Swiper',
      title: 'Six Illuminated Frames of Grace & Maternal Warmth',
      description:
        'Glide through six bespoke studio scenes in a 3D Coverflow showcase celebrating Lady Fatemeh Zahra (SA) and mothers worldwide.',
      slides: [
        {
          id: 's1',
          chapter: '01',
          tag: 'Sanctuary',
          title: 'The Hearth of Unconditional Peace',
          subtitle: 'Always open to hope',
          caption: 'Amid a loud world, a mother’s voice remains our truest sanctuary.',
          image: '/images/hero-sanctuary.jpg',
        },
        {
          id: 's2',
          chapter: '02',
          tag: 'Keepsake',
          title: 'Velvet Box of Gratitude',
          subtitle: 'Celebrating a lifetime of care',
          caption: 'Every thoughtful gesture wrapped in love shines brighter when gifted to a mother.',
          image: '/images/gift-box.jpg',
        },
        {
          id: 's3',
          chapter: '03',
          tag: 'Tasbih & Prayer',
          title: 'Pearls of Quiet Remembrance',
          subtitle: 'Legacy of Tasbih al-Zahra',
          caption: 'A mother’s whispered prayer shields her family with timeless light.',
          image: '/images/prayer-tasbih.jpg',
        },
        {
          id: 's4',
          chapter: '04',
          tag: 'White Jasmine',
          title: 'Purity Like Dawn Petals',
          subtitle: 'Selfless tenderness',
          caption: 'Quiet, fragrant, and steadfast through every season of life.',
          image: '/images/white-roses.jpg',
        },
        {
          id: 's5',
          chapter: '05',
          tag: 'Sacred Glow',
          title: 'Lantern Through Uncertain Nights',
          subtitle: 'Steadfast hope and wisdom',
          caption: 'With a mother’s blessing, no path remains shadowed.',
          image: '/images/lantern-glow.jpg',
        },
        {
          id: 's6',
          chapter: '06',
          tag: 'Al-Kawsar',
          title: 'Medallion of Abundant Light',
          subtitle: 'Inna A‘taynaka al-Kawsar',
          caption: 'Lady Fatemeh (SA) stands across centuries as a beacon of compassion and honor.',
          image: '/images/pearl-medallion.jpg',
        },
      ],
    },
    flipCardsSection: {
      eyebrow: 'Interactive 3D Hover-Flip Cards',
      title: 'Six Pillars of Radiance (Hover to Rotate 180°)',
      description:
        'Hover over any card (or tap on mobile) for a smooth 3D rotation revealing illuminated poetry you can apply directly to your greeting card.',
      hoverHint: 'Hover or tap card to flip',
      applyBtn: 'Use Verse in Card Studio',
      items: [
        {
          id: 'fc-1',
          tag: 'Al-Kawsar',
          title: 'Fountain of Light',
          subtitle: 'Birth of Lady Fatemeh (SA)',
          image: '/images/pearl-medallion.jpg',
          backTitle: 'Endless Wellspring of Grace',
          backVerse: '“Inna A‘taynaka al-Kawsar”',
          backNote: 'An overflowing spring of mercy, dignity, and enduring goodness honoring Hazrat Fatemeh Zahra (SA).',
          applyHeadline: 'Blessed Wiladat of Lady Fatemeh (SA) & Mother’s Day',
          applyBody: 'May the timeless light of Al-Kawsar fill your home with serenity, joy, and endless blessing.',
        },
        {
          id: 'fc-2',
          tag: 'Gratitude',
          title: 'Crown of Our Home',
          subtitle: 'Irreplaceable Treasure',
          image: '/images/gift-box.jpg',
          backTitle: 'Honoring Her Quiet Strength',
          backVerse: '“Paradise lies at the feet of mothers.”',
          backNote: 'Every home blooms into paradise through the patience, warmth, and steadfast care of a loving mother.',
          applyHeadline: 'To the Heart & Crown of Our Family',
          applyBody: 'Words can never repay your quiet sacrifices, gentle wisdom, and boundless love.',
        },
        {
          id: 'fc-3',
          tag: 'Jasmine',
          title: 'Pure Dawn Petals',
          subtitle: 'Gentle Presence',
          image: '/images/white-roses.jpg',
          backTitle: 'Selfless Devotion',
          backVerse: '“A mother’s love is grace in human form.”',
          backNote: 'Like fresh white jasmine at sunrise, maternal kindness refreshes every corner of our lives.',
          applyHeadline: 'Happy Mother’s Day, Purest Light of My Life',
          applyBody: 'Your warm presence remains heaven’s finest gift in every season of our journey.',
        },
        {
          id: 'fc-4',
          tag: 'Tasbih',
          title: 'Sacred Remembrance',
          subtitle: 'Tasbih of Lady Al-Zahra',
          image: '/images/prayer-tasbih.jpg',
          backTitle: 'Shield of Midnight Prayers',
          backVerse: '“SubhanAllah · Alhamdulillah · Allahu Akbar”',
          backNote: 'Behind every peaceful step we take stands a mother’s quiet prayer offered from the heart.',
          applyHeadline: 'May Your Loving Prayers Always Shine Over Us',
          applyBody: 'Wishing you radiant health, deep peace, and every joy your generous heart deserves.',
        },
        {
          id: 'fc-5',
          tag: 'Lantern',
          title: 'Guiding Hearth Glow',
          subtitle: 'Comfort in Every Storm',
          image: '/images/lantern-glow.jpg',
          backTitle: 'Never Fading Warmth',
          backVerse: '“Your voice turns any darkness into dawn.”',
          backNote: 'No matter how far we wander, a mother’s lantern lights the road safely back to peace.',
          applyHeadline: 'Lantern of Our Home, Happy Mother’s Day',
          applyBody: 'Thank you for keeping our home warm with encouragement, patience, and steadfast hope.',
        },
        {
          id: 'fc-6',
          tag: 'Sanctuary',
          title: 'Haven of Tenderness',
          subtitle: 'First Teacher of Love',
          image: '/images/hero-sanctuary.jpg',
          backTitle: 'Eternal Imprint of Grace',
          backVerse: '“Motherhood is the noblest school of humanity.”',
          backNote: 'In the footsteps of Hazrat Fatemeh (SA), mothers teach compassion, courage, and integrity first.',
          applyHeadline: 'To My Wisest Teacher & Dearest Mother',
          applyBody: 'Forever grateful to walk through life shaped by your kindness and noble example.',
        },
      ],
    },
    studioSection: {
      eyebrow: 'Interactive Card Atelier',
      title: 'Personalize & Download a Mother’s Day Card',
      description:
        'Customize your mother’s name, pick a poetic dedication or load one from any 3D card, and download a crisp PNG keepsake.',
      motherLabel: 'Mother / Honoree Name',
      motherPlaceholder: 'Dearest Mother...',
      senderLabel: 'Signed By',
      senderPlaceholder: 'AMIR KING',
      presetLabel: 'Poetic Dedication',
      customBodyLabel: 'Customize Blessing Message',
      themeLabel: 'Luminous Frame Palette',
      themes: {
        emerald: 'Emerald & Gold',
        alabaster: 'Alabaster Pearl',
        lantern: 'Amber Lantern',
        rose: 'Ruby & Jasmine',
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
      eyebrow: 'Sanctuary of Prayer & Gratitude',
      title: 'Tasbih al-Zahra, Salawat Counter & Floral Tributes',
      description:
        'Step through the luminous 34-33-33 Tasbih of Lady Fatemeh (SA), ignite a glowing light, and pin a bouquet tribute note.',
      salawatTitle: 'Ignite a Salawat Light',
      salawatPhrase: 'Allahumma Salli Ala Muhammadin wa Aali Muhammad',
      salawatBtn: 'Ignite Light & Send Salawat',
      salawatCountLabel: 'Lights Ignited Together',
      tasbihTitle: 'Digital Tasbih Hazrat Zahra (SA)',
      tasbihSubtitle: 'Tap to count each luminous pearl bead in sequence',
      tasbihReset: 'Reset Tasbih',
      tasbihTap: 'Count Bead',
      tasbihSteps: [
        { phrase: 'Allahu Akbar', meaning: 'God is the Greatest', target: 34 },
        { phrase: 'Alhamdulillah', meaning: 'All Praise is to God', target: 33 },
        { phrase: 'SubhanAllah', meaning: 'Glory be to God', target: 33 },
      ],
      formTitle: 'Pin a Mother’s Day Floral Tribute',
      yourNameLabel: 'Your Name',
      yourNamePlaceholder: 'e.g., Amirali',
      honoreeLabel: 'Dedicated To',
      honoreePlaceholder: 'My Beloved Mother',
      bouquetLabel: 'Attach a Symbolic Bouquet',
      bouquets: [
        { id: 'jasmine', label: 'White Jasmine Bouquet', symbol: '🤍' },
        { id: 'rose', label: 'Spring Rose Blossom', symbol: '🌹' },
        { id: 'tulip', label: 'Golden Tulip Tribute', symbol: '🌷' },
      ],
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
          bouquetLabel: 'White Jasmine Bouquet',
          message:
            'Wishing a blessed birth anniversary of Hazrat Fatemeh Zahra (SA) and a luminous Mother’s Day to every mother whose love lights up our world.',
          timestamp: 'Just now',
        },
        {
          id: 'seed-2',
          author: 'Sara M.',
          motherName: 'Mom',
          bouquetLabel: 'Spring Rose Blossom',
          message:
            'You are my first sanctuary, my wisest teacher, and my greatest blessing. Happy Mother’s Day!',
          timestamp: 'Earlier',
        },
      ],
    },
    footer: {
      blessing: 'Celebrating the Blessed Birth of Hazrat Fatemeh Zahra (SA) & Mother’s Day',
      signature: 'Designed & Built with Luminous Motion by AMIR KING',
      rights: 'Kowsar Light · Next.js & Swiper Experience',
      socialNote: 'Connect via GitHub, Telegram & LinkedIn',
    },
  },
};
