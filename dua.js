// دسترسی امن به ذخیره‌سازی؛ محدودیت مرورگر نباید پخش دعا را از کار بیندازد.
function duaSafeGet(key) {
  try { return window.localStorage.getItem(key); } catch (_) { return null; }
}
function duaSafeSet(key, value) {
  try { window.localStorage.setItem(key, value); return true; } catch (_) { return false; }
}


const section = document.getElementById("duas");

const duaItems = {
  kumayl: {
    title: "دعای کمیل",
    audio: "https://mp3.duas.org/mohd_naqvi/kumayl_new.mp3",
    arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ اللَّهُمَّ إِنِّي أَسْأَلُكَ بِرَحْمَتِكَ الَّتِي وَسِعَتْ كُلَّ شَيْءٍ، وَبِقُوَّتِكَ الَّتِي قَهَرْتَ بِهَا كُلَّ شَيْءٍ وَخَضَعَ لَهَا كُلُّ شَيْءٍ، وَذَلَّ لَهَا كُلُّ شَيْءٍ، وَبِجَبَرُوتِكَ الَّتِي غَلَبْتَ بِهَا كُلَّ شَيْءٍ، وَبِعِزَّتِكَ الَّتِي لَا يَقُومُ لَهَا شَيْءٌ، وَبِعَظَمَتِكَ الَّتِي مَلَأَتْ كُلَّ شَيْءٍ، وَبِسُلْطَانِكَ الَّذِي عَلَا كُلَّ شَيْءٍ، وَبِوَجْهِكَ الْبَاقِي بَعْدَ فَنَاءِ كُلِّ شَيْءٍ، وَبِأَسْمَائِكَ الَّتِي مَلَأَتْ أَرْكَانَ كُلِّ شَيْءٍ، وَبِعِلْمِكَ الَّذِي أَحَاطَ بِكُلِّ شَيْءٍ، وَبِنُورِ وَجْهِكَ الَّذِي أَضَاءَ لَهُ كُلُّ شَيْءٍ.",
    translation: "به نام خداوند بخشنده مهربان. خدایا، از تو به رحمتت درخواست می‌کنم؛ همان رحمتی که همه چیز را فراگرفته است. و به قدرتت که با آن بر همه چیز چیره شدی و همه چیز در برابرش فروتن و خوار گشت. و به فرمانروایی شکست‌ناپذیرت که بر همه چیز غلبه دارد، و به عزتت که هیچ چیز در برابر آن تاب ایستادگی ندارد، و به بزرگی‌ات که همه چیز را فراگرفته، و به سلطنتت که بر همه چیز برتری یافته است، و به ذات باقی‌ات پس از نابودی همه چیز، و به نام‌هایت که سراسر هستی را پر کرده، و به دانشت که بر همه چیز احاطه دارد، و به نور ذاتت که همه چیز به آن روشن شده است.",
    source: "https://shaheedmudassir.com/fa/library/kumayl"
  },
  tawassul: {
    title: "دعای توسل",
    audio: "https://mp3.duas.org/mohd_naqvi/tawwasul.mp3",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ وَأَتَوَجَّهُ إِلَيْكَ بِنَبِيِّكَ نَبِيِّ الرَّحْمَةِ",
    translation: "خدایا، از تو درخواست می‌کنم و به‌سوی تو روی می‌آورم به‌وسیله پیامبرت، پیامبر رحمت.",
    source: "https://shaheedmudassir.com/fa/library/tawassul"
  },
  nudba: {
    title: "دعای ندبه",
    audio: "https://mp3.duas.org/mohd_naqvi/nudba.mp3",
    arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ وَصَلَّى اللَّهُ عَلَى سَيِّدِنَا مُحَمَّدٍ",
    translation: "ستایش مخصوص خداوند، پروردگار جهانیان است و درود خدا بر سرور ما محمد.",
    source: "https://najaf.click/fa/mafatih/mf_3dff82a8d42707ccb5f2"
  },
  ashura: {
    title: "زیارت عاشورا",
    audio: "https://eheyat.com/wp-content/uploads/2023/07/Ali-Fani-Ziyarate-Ashura-320.mp3",
    arabic: "اَلسَّلامُ عَلَیْکَ یا اَباعَبْدِاللهِ، اَلسَّلامُ عَلَیْکَ یَابْنَ رَسُولِ اللهِ",
    translation: "سلام بر تو ای اباعبدالله، سلام بر تو ای فرزند رسول خدا.",
    source: "https://shaheedmudassir.com/fa/library/ashura"
  },
  aminullah: {
    title: "زیارت امین‌الله",
    audio: "https://files.olgoirani.com/Files/Content/1398/5/1029/amin-allah.mp3",
    arabic: "السَّلَامُ عَلَيْكَ يَا أَمِينَ اللَّهِ فِي أَرْضِهِ وَحُجَّتَهُ عَلَى عِبَادِهِ",
    translation: "سلام بر تو، ای امین خدا در زمین او و حجت او بر بندگانش.",
    source: "https://shaheedmudassir.com/fa/library/aminullah"
  },
  alyasin: {
    title: "زیارت آل‌یاسین",
    audio: "https://tehranloh.ir/wp-content/uploads/2024/03/%D8%B2%DB%8C%D8%A7%D8%B1%D8%AA-%D8%A2%D9%84-%DB%8C%D8%B3-%D8%B9%D9%84%DB%8C-%D9%81%D8%A7%D9%86%DB%8C-.mp3",
    arabic: "سَلامٌ عَلَى آلِ يس",
    translation: "سلام بر خاندان یس.",
    source: "https://shaheedmudassir.com/fa/library/alyasin"
  },
  jamiakabira: {
    title: "زیارت جامعه کبیره",
    audio: "https://setare.com/files/1403/12/08/%D8%AF%D8%A7%D9%86%D9%84%D9%88%D8%AF%D8%B2%DB%8C%D8%A7%D8%B1%D8%AA%D8%AC%D8%A7%D9%85%D8%B9%D9%87%DA%A9%D8%A8%DB%8C%D8%B1%D9%87%D8%A8%D8%A7%D8%B5%D8%AF%D8%A7%DB%8C%D8%B9%D9%84%DB%8C%D9%81%D8%A7%D9%86%DB%8C.mp3",
    arabic: "السَّلَامُ عَلَيْكُمْ يَا أَهْلَ بَيْتِ النُّبُوَّةِ وَمَوْضِعَ الرِّسَالَةِ",
    translation: "سلام بر شما ای خاندان نبوت و جایگاه رسالت.",
    source: "https://shaheedmudassir.com/fa/library/jamia"
  },
  ahd: {
    title: "دعای عهد",
    complete: true,
    audio: "https://ansarclip.ir/wp-content/uploads/2022/02/Doaye-Ahd.mp3",
    arabic: "اللَّهُمَّ رَبَّ النُّورِ الْعَظِيمِ وَرَبَّ الْكُرْسِيِّ الرَّفِيعِ وَرَبَّ الْبَحْرِ الْمَسْجُورِ وَمُنْزِلَ التَّوْرَاةِ وَالْإِنْجِيلِ وَالزَّبُورِ وَرَبَّ الظِّلِّ وَالْحَرُورِ وَمُنْزِلَ الْقُرْآنِ الْعَظِيمِ وَرَبَّ الْمَلَائِكَةِ الْمُقَرَّبِينَ وَالْأَنْبِيَاءِ وَالْمُرْسَلِينَ اللَّهُمَّ إِنِّي أَسْأَلُكَ بِوَجْهِكَ الْكَرِيمِ وَبِنُورِ وَجْهِكَ الْمُنِيرِ وَمُلْكِكَ الْقَدِيمِ يَا حَيُّ يَا قَيُّومُ أَسْأَلُكَ بِاسْمِكَ الَّذِي أَشْرَقَتْ بِهِ السَّمَاوَاتُ وَالْأَرَضُونَ وَبِاسْمِكَ الَّذِي يَصْلُحُ بِهِ الْأَوَّلُونَ وَالْآخِرُونَ يَا حَيًّا قَبْلَ كُلِّ حَيٍّ وَيَا حَيًّا بَعْدَ كُلِّ حَيٍّ وَيَا حَيًّا حِينَ لَا حَيَّ يَا مُحْيِيَ الْمَوْتَى وَمُمِيتَ الْأَحْيَاءِ يَا حَيُّ لَا إِلَهَ إِلَّا أَنْتَ.\n\nاللَّهُمَّ بَلِّغْ مَوْلَانَا الْإِمَامَ الْهَادِيَ الْمَهْدِيَّ الْقَائِمَ بِأَمْرِكَ صَلَوَاتُ اللَّهِ عَلَيْهِ وَعَلَى آبَائِهِ الطَّاهِرِينَ عَنْ جَمِيعِ الْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ فِي مَشَارِقِ الْأَرْضِ وَمَغَارِبِهَا سَهْلِهَا وَجَبَلِهَا وَبَرِّهَا وَبَحْرِهَا وَعَنِّي وَعَنْ وَالِدَيَّ مِنَ الصَّلَوَاتِ زِنَةَ عَرْشِ اللَّهِ وَمِدَادَ كَلِمَاتِهِ وَمَا أَحْصَاهُ عِلْمُهُ وَأَحَاطَ بِهِ كِتَابُهُ اللَّهُمَّ إِنِّي أُجَدِّدُ لَهُ فِي صَبِيحَةِ يَوْمِي هَذَا وَمَا عِشْتُ مِنْ أَيَّامِي عَهْدًا وَعَقْدًا وَبَيْعَةً لَهُ فِي عُنُقِي لَا أَحُولُ عَنْهَا وَلَا أَزُولُ أَبَدًا اللَّهُمَّ اجْعَلْنِي مِنْ أَنْصَارِهِ وَأَعْوَانِهِ وَالذَّابِّينَ عَنْهُ وَالْمُسَارِعِينَ إِلَيْهِ فِي قَضَاءِ حَوَائِجِهِ وَالْمُحَامِينَ عَنْهُ وَالسَّابِقِينَ إِلَى إِرَادَتِهِ وَالْمُسْتَشْهَدِينَ بَيْنَ يَدَيْهِ اللَّهُمَّ إِنْ حَالَ بَيْنِي وَبَيْنَهُ الْمَوْتُ الَّذِي جَعَلْتَهُ عَلَى عِبَادِكَ حَتْمًا مَقْضِيًّا.\n\nفَأَخْرِجْنِي مِنْ قَبْرِي مُؤْتَزِرًا كَفَنِي شَاهِرًا سَيْفِي مُجَرِّدًا قَنَاتِي مُلَبِّيًا دَعْوَةَ الدَّاعِي فِي الْحَاضِرِ وَالْبَادِي اللَّهُمَّ أَرِنِي الطَّلْعَةَ الرَّشِيدَةَ وَالْغُرَّةَ الْحَمِيدَةَ وَاكْحُلْ نَاظِرِي بِنَظْرَةٍ مِنِّي إِلَيْهِ وَعَجِّلْ فَرَجَهُ وَسَهِّلْ مَخْرَجَهُ وَأَوْسِعْ مَنْهَجَهُ وَاسْلُكْ بِي مَحَجَّتَهُ وَأَنْفِذْ أَمْرَهُ وَاشْدُدْ أَزْرَهُ وَاعْمُرِ اللَّهُمَّ بِهِ بِلَادَكَ وَأَحْيِ بِهِ عِبَادَكَ فَإِنَّكَ قُلْتَ وَقَوْلُكَ الْحَقُّ ظَهَرَ الْفَسَادُ فِي الْبَرِّ وَالْبَحْرِ بِمَا كَسَبَتْ أَيْدِي النَّاسِ فَأَظْهِرِ اللَّهُمَّ لَنَا وَلِيَّكَ وَابْنَ بِنْتِ نَبِيِّكَ الْمُسَمَّى بِاسْمِ رَسُولِكَ\n\nحَتَّى لَا يَظْفَرَ بِشَيْءٍ مِنَ الْبَاطِلِ إِلَّا مَزَّقَهُ وَيُحِقَّ الْحَقَّ وَيُحَقِّقَهُ وَاجْعَلْهُ اللَّهُمَّ مَفْزَعًا لِمَظْلُومِ عِبَادِكَ وَنَاصِرًا لِمَنْ لَا يَجِدُ لَهُ نَاصِرًا غَيْرَكَ وَمُجَدِّدًا لِمَا عُطِّلَ مِنْ أَحْكَامِ كِتَابِكَ وَمُشَيِّدًا لِمَا وَرَدَ مِنْ أَعْلَامِ دِينِكَ وَسُنَنِ نَبِيِّكَ صَلَّى اللَّهُ عَلَيْهِ وَآلِهِ وَاجْعَلْهُ اللَّهُمَّ مِمَّنْ حَصَّنْتَهُ مِنْ بَأْسِ الْمُعْتَدِينَ اللَّهُمَّ وَسُرَّ نَبِيَّكَ مُحَمَّدًا صَلَّى اللَّهُ عَلَيْهِ وَآلِهِ بِرُؤْيَتِهِ وَمَنْ تَبِعَهُ عَلَى دَعْوَتِهِ وَارْحَمِ اسْتِكَانَتَنَا بَعْدَهُ اللَّهُمَّ اكْشِفْ هَذِهِ الْغُمَّةَ عَنْ هَذِهِ الْأُمَّةِ بِحُضُورِهِ وَعَجِّلْ لَنَا ظُهُورَهُ إِنَّهُمْ يَرَوْنَهُ بَعِيدًا وَنَرَاهُ قَرِيبًا بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.\n\nالْعَجَلَ الْعَجَلَ يَا مَوْلَايَ يَا صَاحِبَ الزَّمَانِ",
    translation: "خدایا، ای پروردگار نور بزرگ، پروردگار کرسی بلند، پروردگار دریای جوشان، فرودآورنده تورات و انجیل و زبور، پروردگار سایه و گرمای آفتاب، نازل‌کننده قرآن بزرگ و پروردگار فرشتگان مقرب و پیامبران و فرستادگان. خدایا، از تو درخواست می‌کنم به ذات کریمت، به نور چهره نورانی‌ات و فرمانروایی دیرینه‌ات. ای زنده و پاینده، از تو می‌خواهم به نامت که آسمان‌ها و زمین‌ها به آن روشن شدند و به نامت که پیشینیان و پسینیان به آن سامان می‌یابند؛ ای زنده پیش از هر زنده، ای زنده پس از هر زنده، ای زنده آن‌گاه که هیچ زنده‌ای نبود؛ ای زنده‌کننده مردگان و میراننده زندگان؛ ای زنده‌ای که معبودی جز تو نیست.\n\nخدایا، سلام و درود همه مردان و زنان باایمان در شرق و غرب زمین، دشت‌ها و کوه‌ها، خشکی‌ها و دریاهای آن، و نیز درودهای من و پدر و مادرم را، به اندازه سنگینی عرش خدا و شمار کلمات او و آنچه دانشش برشمرده و کتابش دربرگرفته است، به مولایمان امام هدایتگر و هدایت‌شده، قیام‌کننده به فرمانت برسان؛ درود خدا بر او و پدران پاکش. خدایا، در بامداد امروز و تا زمانی که زنده‌ام، عهد و پیمان و بیعتی را با او بر عهده خود تازه می‌کنم؛ پیمانی که هرگز از آن روی‌گردان و جدا نشوم. خدایا، مرا از یاران و یاوران و دفاع‌کنندگان از او قرار ده؛ از شتابندگان به سوی او در برآوردن نیازهایش، حمایت‌کنندگان و پیشگامان در خواسته‌اش و شهیدان در پیشگاهش. خدایا، اگر مرگی که بر بندگانت حتمی و قطعی قرار داده‌ای میان من و او جدایی انداخت،\n\nمرا از قبرم بیرون آور، در حالی که کفنم را به کمر بسته، شمشیرم را از نیام برکشیده و نیزه‌ام را آماده داشته باشم و دعوت آن دعوت‌کننده را در شهر و بیابان پاسخ گویم. خدایا، آن چهره هدایتگر و پیشانی ستوده را به من بنمایان؛ دیدگانم را با نگاهی به او روشن کن؛ در گشایش کارش شتاب فرما، بیرون آمدنش را آسان و راهش را گسترده کن، مرا در مسیر روشن او قرار ده، فرمانش را نافذ و پشتش را استوار گردان. خدایا، به دست او سرزمین‌هایت را آباد و بندگانت را زنده کن؛ زیرا تو فرموده‌ای و سخنت حق است که فساد در خشکی و دریا به سبب دستاوردهای مردم آشکار شده است. پس خدایا، ولیّ خود و فرزند دختر پیامبرت را که هم‌نام فرستاده توست برای ما آشکار ساز،\n\nتا با هیچ باطلی روبه‌رو نشود مگر آنکه آن را درهم شکند و حق را پابرجا و استوار سازد. خدایا، او را پناهگاه بندگان ستمدیده‌ات و یاور کسی قرار ده که جز تو یاوری ندارد؛ احیاکننده احکام تعطیل‌شده کتابت و استوارکننده نشانه‌های دین و سنت‌های پیامبرت قرار ده؛ و او را از کسانی بدار که از گزند متجاوزان محفوظ می‌داری. خدایا، پیامبرت محمد و پیروان دعوتش را با دیدار او شادمان کن و بر درماندگی ما پس از او رحم آور. خدایا، این اندوه را با حضور او از این امت برطرف کن و در ظهورش برای ما شتاب فرما؛ دیگران آن را دور می‌بینند و ما نزدیک می‌دانیم. به رحمتت، ای مهربان‌ترین مهربانان.\n\nشتاب، شتاب؛ ای مولای من، ای صاحب‌الزمان.",
    source: "https://persianquran.com/dua/ahd/"
  },
  faraj: {
    title: "دعای فرج (الهی عظم البلاء)",
    audio: "https://30ib.ir/wp-content/uploads/2023/08/faraj-prayer-audio.mp3",
    complete: true,
    arabic: "إِلَهِي عَظُمَ الْبَلَاءُ وَبَرِحَ الْخَفَاءُ وَانْكَشَفَ الْغِطَاءُ وَانْقَطَعَ الرَّجَاءُ وَضَاقَتِ الْأَرْضُ وَمُنِعَتِ السَّمَاءُ وَأَنْتَ الْمُسْتَعَانُ وَإِلَيْكَ الْمُشْتَكَى وَعَلَيْكَ الْمُعَوَّلُ فِي الشِّدَّةِ وَالرَّخَاءِ.\n\nاللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدٍ أُولِي الْأَمْرِ الَّذِينَ فَرَضْتَ عَلَيْنَا طَاعَتَهُمْ وَعَرَّفْتَنَا بِذَلِكَ مَنْزِلَتَهُمْ فَفَرِّجْ عَنَّا بِحَقِّهِمْ فَرَجًا عَاجِلًا قَرِيبًا كَلَمْحِ الْبَصَرِ أَوْ هُوَ أَقْرَبُ.\n\nيَا مُحَمَّدُ يَا عَلِيُّ يَا عَلِيُّ يَا مُحَمَّدُ اكْفِيَانِي فَإِنَّكُمَا كَافِيَانِ وَانْصُرَانِي فَإِنَّكُمَا نَاصِرَانِ يَا مَوْلَانَا يَا صَاحِبَ الزَّمَانِ الْغَوْثَ الْغَوْثَ الْغَوْثَ أَدْرِكْنِي أَدْرِكْنِي أَدْرِكْنِي السَّاعَةَ السَّاعَةَ السَّاعَةَ الْعَجَلَ الْعَجَلَ الْعَجَلَ يَا أَرْحَمَ الرَّاحِمِينَ بِحَقِّ مُحَمَّدٍ وَآلِهِ الطَّاهِرِينَ",
    translation: "ای خدای من، بلا و گرفتاری بزرگ شده، پوشیدگی آشکار گشته، پرده کنار رفته، امید بریده، زمین تنگ شده و آسمان از رحمت بازداشته است. تویی یاور و پناه؛ شکایت به سوی توست و در سختی و آسایش بر تو تکیه می‌شود.\n\nخدایا، بر محمد و خاندان محمد، صاحبان امر که اطاعتشان را بر ما واجب کردی و مقامشان را به ما شناساندی، درود فرست؛ و به حق آنان، گشایشی فوری و نزدیک، به اندازه چشم برهم‌زدن یا نزدیک‌تر، برای ما فراهم کن.\n\nای محمد، ای علی، مرا کفایت کنید، زیرا شما دو تن کفایت‌کننده‌اید؛ و یاری‌ام کنید، زیرا شما دو تن یاورید. ای مولای ما، ای صاحب زمان، فریادرسی! فریادرسی! فریادرسی! به دادم برس، به دادم برس، به دادم برس؛ همین اکنون، همین اکنون، همین اکنون؛ شتاب، شتاب، شتاب، ای مهربان‌ترین مهربانان، به حق محمد و خاندان پاکش.",
    source: "https://sartitrha.ir/doa/faraj"
  },
  salamati: {
    title: "دعای سلامتی امام زمان",
    complete: true,
    audio: "https://tahlilak.com/wp-content/uploads/2021/12/%D8%AF%D8%B9%D8%A7%DB%8C-%D8%B3%D9%84%D8%A7%D9%85%D8%AA%DB%8C-%D8%A7%D9%85%D8%A7%D9%85-%D8%B2%D9%85%D8%A7%D9%86-%D9%85%D8%AC%D9%84%D9%87-%D8%A7%DB%8C%D9%86%D8%AA%D8%B1%D9%86%D8%AA%DB%8C-%D8%AA%D8%AD%D9%84%DB%8C%D9%84%DA%A9.mp3",
    arabic: "اللّٰهُمَّ كُنْ لِوَلِيِّكَ الْحُجَّةِ بْنِ الْحَسَنِ صَلَوَاتُكَ عَلَيْهِ وَعَلَى آبَائِهِ، فِي هَذِهِ السَّاعَةِ وَفِي كُلِّ سَاعَةٍ، وَلِيًّا وَحَافِظًا وَقَائِدًا وَنَاصِرًا وَدَلِيلًا وَعَيْنًا، حَتَّى تُسْكِنَهُ أَرْضَكَ طَوْعًا وَتُمَتِّعَهُ فِيهَا طَوِيلًا.",
    translation: "خدایا، برای ولیّ خود، حجت بن الحسن، که درودت بر او و پدرانش باد، در این ساعت و هر ساعت سرپرست و نگهبان و پیشوا و یاور و راهنما و دیده‌بان باش، تا او را با خشنودی در زمینت جای دهی و زمانی طولانی بهره‌مندش سازی.",
    source: "https://danoma.ir/blog/دعای-سلامتی-امام-زمان/"
  },
  sahifa7: {
    title: "دعای هفتم صحیفه سجادیه",
    audio: "https://meysammotiee.ir/files/other/doa/Doa7Sahifeh-Arabi.mp3",
    arabic: "يَا مَنْ تُحَلُّ بِهِ عُقَدُ الْمَكَارِهِ، وَيَا مَنْ يَفْثَأُ بِهِ حَدُّ الشَّدَائِدِ، وَيَا مَنْ يُلْتَمَسُ مِنْهُ الْمَخْرَجُ إِلَى رَوْحِ الْفَرَجِ.",
    translation: "ای آن‌که گره دشواری‌ها به دست تو گشوده می‌شود، و تندی سختی‌ها به لطف تو فرو می‌نشیند، و راه رهایی و آسایش از سوی تو جسته می‌شود.",
    source: "https://sufism.ir/library-files/hazrate-sajjad/fa/sahifeh-sajjadiyeh-fa.pdf#page=22"
  },
  mashlul: {
    title: "دعای مشلول",
    audio: "https://setare.com/files/fa/news/1399/3/12/362379_633.mp3",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ بِاسْمِكَ، بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ، يَا ذَا الْجَلَالِ وَالْإِكْرَامِ، يَا حَيُّ يَا قَيُّومُ، يَا حَيُّ لَا إِلَهَ إِلَّا أَنْتَ.",
    translation: "خدایا، تو را به نامت می‌خوانم؛ به نام خداوند بخشنده مهربان، ای صاحب شکوه و بزرگواری، ای زنده و پاینده، ای زنده‌ای که جز تو معبودی نیست.",
    source: "https://setare.com/fa/news/636413/دعای-مشلول/"
  },
  waritha: {
    title: "زیارت وارث",
    audio: "https://mp3.duas.org/mohd_naqvi/waritha.mp3",
    arabic: "اَلسَّلاَمُ عَلَيْكَ يَا وَارِثَ آدَمَ صَفْوَةِ ٱللَّهِ",
    translation: "سلام بر تو ای وارث آدم، برگزیده خدا.",
    source: "https://theshia.org/fa/ziyarat/waritha/"
  }
};

section.innerHTML = `
  <h2>دعاها و زیارت‌ها</h2>
  <p>لحظه‌ای برای نجوا با خدا؛ با هر دعا، دلت را به مهربانی او بسپار.</p>

  <label for="duaSelect">دعایی را که دلت می‌خواهد همراهت باشد انتخاب کن</label>
  <select id="duaSelect">
    <optgroup label="دعاها">
      <option value="kumayl">دعای کمیل</option>
      <option value="tawassul">دعای توسل</option>
      <option value="nudba">دعای ندبه</option>
      <option value="ahd">دعای عهد</option>
      <option value="faraj">دعای فرج (الهی عظم البلاء)</option>
      <option value="salamati">دعای سلامتی امام زمان (اللهم کن لولیک)</option>
      <option value="sahifa7">دعای هفتم صحیفه سجادیه</option>
      <option value="mashlul">دعای مشلول</option>
    </optgroup>
    <optgroup label="زیارت‌ها">
      <option value="waritha">زیارت وارث</option>
      <option value="ashura">زیارت عاشورا</option>
      <option value="aminullah">زیارت امین‌الله</option>
      <option value="alyasin">زیارت آل‌یاسین</option>
      <option value="jamiakabira">زیارت جامعه کبیره</option>
    </optgroup>
  </select>

  <h3 id="duaTitle" class="dua-title"></h3>
  <p class="muted" id="duaExcerptLabel">گزیده آغازین دعا یا زیارت</p>
  <div class="arabic" id="duaArabic" lang="ar" dir="rtl"></div>

  <p class="translation" id="duaTranslation"></p>

  <label id="duaAudioLabel" for="duaAudio">همراهی صوتی دعا</label>
  <audio id="duaAudio" controls preload="none" aria-label="پخش صوت دعا یا زیارت"></audio>
  <button id="retryDuaAudio" type="button" class="calm-start" hidden>تلاش دوباره برای دریافت و پخش صوت</button>

  <p id="duaStatus" class="muted" role="status" aria-live="polite">
    هر وقت دلت خواست، می‌توانی به قرائت گوش بسپاری.
  </p>

  <button id="copyDuaText" type="button" class="calm-start">
    کپی متن عربی و ترجمه
  </button>
  <p>
    <a id="duaSource" target="_blank" rel="noopener noreferrer">
      مطالعه متن کامل دعا یا زیارت
    </a>
  </p>

  <small class="muted dua-notes">
    <span>متن و قرائت اینجا فرصتی برای انس و خلوت با خداست؛ هر زمان که خواستی از آن بهره ببر.</span>
    <span>متن کامل از پیوند منبع در دسترس است؛ وجود ترجمه فارسی در همه منابع یکسان نیست.</span>
    <span>بخش عربی، متن کامل یا گزیده آغازین دعا و زیارت را نمایش می‌دهد.</span>
    <span>فایل‌های صوتی از پیوندهای بیرونی دریافت می‌شوند؛ ممکن است دسترسی آن‌ها به اینترنت و فعال بودن منبع وابسته باشد.</span>
  </small>
`;

const duaSelect = document.getElementById("duaSelect");
const duaAudio = document.getElementById("duaAudio");
const duaArabic = document.getElementById("duaArabic");
const duaTitle = document.getElementById("duaTitle");
const duaStorageKey = "hamrah-madar-selected-dua";
const duaTranslation = document.getElementById("duaTranslation");
const duaExcerptLabel = document.getElementById("duaExcerptLabel");
const duaSource = document.getElementById("duaSource");
const duaAudioLabel = document.getElementById("duaAudioLabel");

// برچسب‌گذاری گزینه‌ها بر اساس وجود نشانی صوت در داده‌های همین دعا
Array.from(duaSelect.options).forEach(option => {
  const item = duaItems[option.value];
  option.dataset.hasAudio = String(Boolean(item?.audio));
  // این نشان فقط وضعیت ثبت‌شده در داده‌هاست؛ تأیید منبع جداگانه انجام می‌شود.
  option.dataset.hasCompleteText = String(Boolean(item?.complete));
});
const duaStatus = document.getElementById("duaStatus");
const retryDuaAudio = document.getElementById("retryDuaAudio");
const copyDuaText = document.getElementById("copyDuaText");


let duaPlaybackRequestId = 0;

// تغییر بخش برنامه، تلاش‌های پخش معلق دعای قبلی را بی‌اعتبار می‌کند.
document.addEventListener("hamrah:sectionchange", () => {
  duaPlaybackRequestId++;
  if (!duaAudio.paused) {
    duaAudio.pause();
    duaStatus.textContent = "با تغییر بخش، قرائت دعا متوقف شد.";
  }
});

function showDua() {
  // هر انتخاب تازه، تلاش‌های پخش قبلی را بی‌اعتبار می‌کند.
  duaPlaybackRequestId++;
  const item = duaItems[duaSelect.value];
  if (!item) return;
  duaSafeSet(duaStorageKey, duaSelect.value);
  duaTitle.textContent = item.title;
  duaExcerptLabel.textContent = item.complete ? "متن کامل دعا" : "گزیده آغازین دعا یا زیارت";

  duaAudio.pause();
  if (item.audio) {
    duaAudio.src = item.audio;
    duaAudio.load();
    duaAudio.hidden = false;
    duaAudioLabel.hidden = false;
    duaAudioLabel.textContent = "همراهی صوتی دعا";
    retryDuaAudio.hidden = true;
  } else {
    duaAudio.pause();
    duaAudio.removeAttribute("src");
    duaAudio.load();
    duaAudio.hidden = true;
    duaAudioLabel.hidden = false;
    duaAudioLabel.textContent = "برای این دعا فایل صوتی متصل نشده است";
    retryDuaAudio.hidden = true;
  }

  duaArabic.textContent = item.arabic;
  duaTranslation.textContent = item.translation;
  duaSource.href = item.source;
  duaStatus.textContent = item.audio
    ? "برای شنیدن قرائت، دکمه پخش را بزن."
    : "برای این مورد هنوز فایل صوتیِ بررسی‌شده به برنامه متصل نشده است؛ متن کامل از پیوند منبع در دسترس است.";
}

const savedDua = duaSafeGet(duaStorageKey);
if (savedDua && duaItems[savedDua]) duaSelect.value = savedDua;

duaSelect.addEventListener("change", showDua);

copyDuaText.addEventListener("click", async () => {
  const item = duaItems[duaSelect.value];
  if (!item) return;
  const text = `${item.title}
${item.complete ? "متن کامل دعا" : "گزیده آغازین دعا یا زیارت؛ نه متن کامل"}
${item.arabic}

${item.translation}`;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      throw new Error("Clipboard API unavailable");
    }
    duaStatus.textContent = "متن عربی و ترجمه کپی شد.";
  } catch (error) {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (fallbackError) {
      copied = false;
    }
    helper.remove();
    duaStatus.textContent = copied
      ? "متن عربی و ترجمه کپی شد."
      : "کپی خودکار در این مرورگر در دسترس نیست؛ می‌توانی متن را انتخاب کنی.";
  }
});


retryDuaAudio.addEventListener("click", async () => {
  const selectedId = duaSelect.value;
  const item = duaItems[selectedId];
  if (!item || !item.audio) return;
  const requestId = ++duaPlaybackRequestId;
  retryDuaAudio.hidden = true;
  duaStatus.textContent = "دوباره در حال دریافت فایل صوتی...";
  duaAudio.pause();
  duaAudio.src = item.audio;
  duaAudio.load();
  try {
    await duaAudio.play();
  } catch (error) {
    // تغییر دعا در حین تلاش نباید وضعیت دعای تازه را خراب کند.
    if (requestId !== duaPlaybackRequestId || duaSelect.value !== selectedId || error?.name === "AbortError") return;
    retryDuaAudio.hidden = false;
    duaStatus.textContent = "پخش خودکار انجام نشد؛ پس از آماده‌شدن فایل، دکمه پخش را بزن.";
  }
});

// رویدادهای رسانه فقط وقتی روی رابط اثر می‌گذارند که متعلق به فایل انتخاب‌شده باشند.
function isCurrentDuaAudio() {
  const item = duaItems[duaSelect.value];
  if (!item?.audio || !duaAudio.currentSrc) return false;
  try {
    return duaAudio.currentSrc === new URL(item.audio, document.baseURI).href;
  } catch (_) {
    return duaAudio.currentSrc === item.audio;
  }
}

duaAudio.addEventListener("error", () => {
  if (!isCurrentDuaAudio()) return;
  retryDuaAudio.hidden = false;
  duaStatus.textContent = "دریافت این فایل صوتی موفق نبود؛ می‌توانی دوباره تلاش کنی یا متن دعا را از پیوند منبع بخوانی.";
});
duaAudio.addEventListener("loadstart", () => {
  if (isCurrentDuaAudio()) {
    duaStatus.textContent = "در حال آماده‌سازی پیوند صوتی...";
  }
});

duaAudio.addEventListener("canplay", () => {
  if (!isCurrentDuaAudio()) return;
  retryDuaAudio.hidden = true;
  duaStatus.textContent = "قرائت آماده است؛ هر زمان خواستی پخش کن.";
});

duaAudio.addEventListener("playing", () => {
  if (!isCurrentDuaAudio()) return;
  retryDuaAudio.hidden = true;
  duaStatus.textContent = "در حال پخش قرائت دلنشین دعا...";
});

duaAudio.addEventListener("waiting", () => {
  if (isCurrentDuaAudio()) duaStatus.textContent = "در حال دریافت فایل صوتی...";
});

duaAudio.addEventListener("pause", () => {
  if (isCurrentDuaAudio() && !duaAudio.ended && duaAudio.currentTime > 0) {
    duaStatus.textContent = "هر زمان خواستی، می‌توانی دوباره ادامه بدهی.";
  }
});

duaAudio.addEventListener("ended", () => {
  if (isCurrentDuaAudio()) duaStatus.textContent = "امیدواریم این لحظه، آرامش‌بخش دلت بوده باشد.";
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    duaPlaybackRequestId++;
  }
  if (document.hidden && !duaAudio.paused) {
    duaAudio.pause();
    duaStatus.textContent = "با خروج از برنامه، قرائت متوقف شد؛ هر زمان خواستی می‌توانی دوباره پخش کنی.";
  }
});

// توقف پخش دعا هنگام ترک صفحه، حتی اگر visibilitychange اجرا نشود.
window.addEventListener("pagehide", () => {
  duaPlaybackRequestId++;
  if (!duaAudio.paused) duaAudio.pause();
});

showDua();
