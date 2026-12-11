
// دسترسی امن به ذخیره‌سازی؛ در حالت خصوصی/محدود برنامه متوقف نمی‌شود.
function languageSafeGet(key) {
  try { return window.localStorage.getItem(key); } catch (_) { return null; }
}
function languageSafeSet(key, value) {
  try { window.localStorage.setItem(key, value); return true; } catch (_) { return false; }
}
function languageSafeRemove(key) {
  try { window.localStorage.removeItem(key); return true; } catch (_) { return false; }
}
(() => {
  "use strict";

  const translations = {
    "اندازه نوشته": "Text size",
    "متن ثبت‌شده در کتابخانه": "Text available in the library",
    "گزیده آغازین؛ ادامه متن هنوز در کتابخانه ثبت نشده است": "Opening excerpt; the remaining text has not yet been added to the library",
    "برای این مورد هنوز فایل صوتیِ بررسی‌شده به برنامه متصل نشده است؛ متن کامل از پیوند منبع در دسترس است.": "No verified audio file is linked for this item yet; the full text is available through the source link.",
    "پس از پایان دعا، حاجت خود را از خداوند درخواست کن.": "After completing the supplication, ask God for your need.",
    "برجسته کردن این بند": "Highlight this passage",
    "آیه قرآن": "Qur’anic verse",
    "کوچک‌تر کردن نوشته": "Decrease text size",
    "بزرگ‌تر کردن نوشته": "Increase text size",
    "اندازه پیش‌فرض": "Reset text size",
    "حالت آفلاین: بخش‌های ذخیره‌شده برنامه در دسترس‌اند؛ دریافت آیات و پخش صوت به اینترنت نیاز دارد.": "Offline mode: saved app sections remain available; loading Quran verses and streaming audio requires an internet connection.",
"بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ اللَّهُمَّ إِنِّي أَسْأَلُكَ بِرَحْمَتِكَ الَّتِي وَسِعَتْ كُلَّ شَيْءٍ، وَبِقُوَّتِكَ الَّتِي قَهَرْتَ بِهَا كُلَّ شَيْءٍ وَخَضَعَ لَهَا كُلُّ شَيْءٍ، وَذَلَّ لَهَا كُلُّ شَيْءٍ، وَبِجَبَرُوتِكَ الَّتِي غَلَبْتَ بِهَا كُلَّ شَيْءٍ، وَبِعِزَّتِكَ الَّتِي لَا يَقُومُ لَهَا شَيْءٌ، وَبِعَظَمَتِكَ الَّتِي مَلَأَتْ كُلَّ شَيْءٍ، وَبِسُلْطَانِكَ الَّذِي عَلَا كُلَّ شَيْءٍ، وَبِوَجْهِكَ الْبَاقِي بَعْدَ فَنَاءِ كُلِّ شَيْءٍ، وَبِأَسْمَائِكَ الَّتِي مَلَأَتْ أَرْكَانَ كُلِّ شَيْءٍ، وَبِعِلْمِكَ الَّذِي أَحَاطَ بِكُلِّ شَيْءٍ، وَبِنُورِ وَجْهِكَ الَّذِي أَضَاءَ لَهُ كُلُّ شَيْءٍ.": "In the name of God, the Most Compassionate, the Most Merciful. O Allah, I ask You by Your mercy, which encompasses all things; by Your power, through which You have subdued all things and before which all things are humble; by Your invincible might, which prevails over all things; by Your honor before which nothing can stand; by Your greatness that encompasses all things; by Your sovereignty exalted above all things; by Your essence that remains after all things perish; by Your names that fill all the realms; by Your knowledge that encompasses all things; and by the light of Your essence through which all things are illuminated.",
    "به نام خداوند بخشنده مهربان. خدایا، از تو به رحمتت درخواست می‌کنم؛ همان رحمتی که همه چیز را فراگرفته است. و به قدرتت که با آن بر همه چیز چیره شدی و همه چیز در برابرش فروتن و خوار گشت. و به فرمانروایی شکست‌ناپذیرت که بر همه چیز غلبه دارد، و به عزتت که هیچ چیز در برابر آن تاب ایستادگی ندارد، و به بزرگی‌ات که همه چیز را فراگرفته، و به سلطنتت که بر همه چیز برتری یافته است، و به ذات باقی‌ات پس از نابودی همه چیز، و به نام‌هایت که سراسر هستی را پر کرده، و به دانشت که بر همه چیز احاطه دارد، و به نور ذاتت که همه چیز به آن روشن شده است.": "In the name of God, the Most Compassionate, the Most Merciful. O Allah, I ask You by Your mercy, which encompasses all things; by Your power, through which You have subdued all things and before which all things are humble; by Your invincible might, which prevails over all things; by Your honor before which nothing can stand; by Your greatness that encompasses all things; by Your sovereignty exalted above all things; by Your essence that remains after all things perish; by Your names that fill all the realms; by Your knowledge that encompasses all things; and by the light of Your essence through which all things are illuminated.",
    "همراه مادر": "Mother's Companion",
    "رفتن به محتوای اصلی": "Skip to main content",
    "رفتن به خانه": "Go to home",
    "رفتن به فهرست قرآن": "Go to Quran index",
    "رفتن به فهرست دعاها": "Go to supplications index",
    "بازگشت به فهرست قبلی": "Return to previous list",
    "بازگشت به خانه": "Back to home",
    "لحظه آرامش": "A Moment of Calm",
    "تنفس آرام، ذکر و پیوند مادر و فرزند": "Gentle breathing, dhikr, and the bond between mother and child",
    "لحظه‌ای برای آرامش دل مادر": "A moment of peace for a mother's heart",
    "چند لحظه مکث؛ بدون عجله و بدون هیچ اجباری": "Pause for a few moments, with no rush or pressure",
    "اگر راحتی، دم آرام و بی‌فشار بگیر؛ سپس به‌آرامی بازدم کن. نفس را حبس نکن.": "If comfortable, breathe in gently, then breathe out slowly. Do not hold your breath.",
    "شروع تنفس آرام": "Start gentle breathing",
    "توقف تمرین": "Stop exercise",
    "ذکر آرام این لحظه": "A gentle dhikr for this moment",
    "یا رَحمان، یا رَحیم": "O Most Merciful, O Most Compassionate",
    "به نام خداوند مهربان": "In the name of the Most Merciful God",
    "این تمرین اختیاری است. هر زمان احساس ناراحتی کردی، به تنفس طبیعی خود برگرد و تمرین را متوقف کن.": "This exercise is optional. If you feel uncomfortable at any time, return to your natural breathing and stop the exercise.",
    "هر وقت آماده بودی، می‌توانی دوباره شروع کنی؛ نفس طبیعی و راحت کافی است.": "Whenever you are ready, you can begin again. Natural, comfortable breathing is enough.",
    "آرام": "Calm",
    "دم آرام": "Breathe in gently",
    "به‌آرامی و فقط تا جایی که راحتی دم بگیر.": "Breathe in gently, only as much as feels comfortable.",
    "بازدم آرام": "Breathe out gently",
    "بدون فشار، به‌آرامی بازدم کن.": "Breathe out slowly, without forcing it.",

    "همراهی آرام در مسیر مادر شدن": "A gentle companion on the journey to motherhood",
    "لحظه‌ای آرام برای دل مادر": "A peaceful moment for a mother's heart",
    "اینجا می‌توانی لحظه‌ای آرام بگیری، با خدا نجوا کنی و به مهر مادرانه‌ات گوش بسپاری.": "A place to pause, whisper to God, and listen to the love within your mother's heart.",
    "ورود به دنیای قرآن": "Enter the world of the Quran",
    "نجوای دعا": "A prayerful whisper",
    "با مهر؛ بی‌شتاب، بی‌اجبار، به انتخاب دل تو": "With love; unhurried, without pressure, guided by your heart",
    "دعای فرج (الهی عظم البلاء)": "Dua al-Faraj (Ilahi Azuma al-Bala)",
    "إِلٰهِى عَظُمَ الْبَلاءُ، وَبَرِحَ الْخَفاءُ، وَانْكَشَفَ الْغِطاءُ، وَانْقَطَعَ الرَّجاءُ، وَضاقَتِ الْأَرْضُ، وَمُنِعَتِ السَّماءُ، وَأَنْتَ الْمُسْتَعانُ، وَإِلَيْكَ الْمُشْتَكىٰ، وَعَلَيْكَ الْمُعَوَّلُ فِى الشِّدَّةِ وَالرَّخاءِ.": "My God, the hardship has grown great, the hidden has become manifest, the veil has been lifted, hope has dwindled, the earth has become narrow, and the sky has withheld its blessings. You are the One whose help is sought; to You we turn in complaint, and upon You we rely in hardship and ease.",
    "خدایا، گرفتاری بزرگ شد و پوشیده آشکار گشت و پرده کنار رفت و امید بریده و زمین تنگ شده و از خیرات آسمان دریغ شده است؛ پشتیبان تویی و شکایت به سوی توست و در سختی و آسانی تنها بر تو تکیه می‌کنیم.": "O God, distress has grown great, what was hidden has appeared, the veil has lifted, hope has dwindled, and the earth has become narrow. You are our support; to You we turn, and upon You we rely in hardship and ease.",
    "همراهی آرام در دوران بارداری": "A calm companion through pregnancy",
    "قرآن": "Quran",
    "دعاها و زیارت‌ها": "Supplications & Ziyarat",
    "دعاها": "Supplications",
    "زیارت‌ها": "Ziyarat",
    "چله": "40-day practice",
    "چله‌های آرامش مادر": "40-day practices for a mother's peace",
    "❀ دعاها و زیارت‌ها": "❀ Supplications & Ziyarat",
    "فهرست چله‌ها": "List of 40-day practices",
    "چله انتخاب‌شده": "Selected practice",
    "روزهای انجام‌شده": "Completed days",
    "شروع دوباره این چله": "Restart this practice",
    "چله مورد علاقه‌ات را انتخاب کن": "Choose a practice",
    "چله صلوات": "40 days of Salawat",
    "ذکر صلوات و یاد پیامبر مهربانی": "Daily Salawat and remembrance of the Prophet",
    "چله انس با قرآن": "40 days with the Quran",
    "تلاوت روزانه آیات کوتاه و آرامش‌بخش": "Daily reading of short, calming verses",
    "چله استغفار": "40 days of seeking forgiveness",
    "زمزمه استغفار و خلوت با خدا": "Quiet remembrance and seeking forgiveness",
    "چله سوره توحید": "40 days with Surah Al-Ikhlas",
    "همراهی روزانه با سوره توحید": "Daily recitation of Surah Al-Ikhlas",
    "چله شکرگزاری": "40 days of gratitude",
    "ثبت یک نعمت و لحظه خوب در هر روز": "Noting one blessing and a good moment each day",
    "چله ذکر یا سلام": "40 days of Ya Salam",
    "ذکر آرامش‌بخش «یا سلام»": "The calming remembrance 'Ya Salam'",
    "چله دعا برای مادر و فرزند": "40 days of prayer for mother and child",
    "لحظه‌ای دعا و نیایش برای آرامش خانواده": "A moment of prayer for the family's peace",
    "چله دعای کمیل": "40 days with Dua Kumayl",
    "همراهی روزانه با دعای کمیل": "Daily companionship with Dua Kumayl",
    "چله دعای ندبه": "40 days with Dua Nudba",
    "زمزمه دعای ندبه و یاد امام زمان (عج)": "Reciting Dua Nudba and remembering the Imam of the Age",
    "چله زیارت عاشورا": "40 days with Ziyarat Ashura",
    "قرائت روزانه زیارت عاشورا": "Daily recitation of Ziyarat Ashura",
    "چله دعای توسل": "40 days with Dua Tawassul",
    "توسل و نیایش روزانه": "Daily supplication and seeking intercession",
    "چله زیارت جامعه کبیره": "40 days with Ziyarat Jami'a Kabira",
    "همراهی با فرازهایی از زیارت جامعه کبیره": "Daily reading of passages from Ziyarat Jami'a Kabira",
    "چله دعای سمات": "40 days with Dua Samat",
    "قرائت و زمزمه دعای سمات": "Reciting and quietly reflecting on Dua Samat",
    "چله دعای عهد": "40 days with Dua Ahd",
    "زمزمه روزانه دعای عهد و تجدید پیمان": "Daily recitation of Dua Ahd and renewal of commitment",
    "پیشرفت این چله از ابتدا شروع شود؟": "Restart this 40-day practice?",
    "دفترچه مادرانه": "Mother's diary",
    "دفترچه": "Diary",
    "دفترچه لحظه‌های مادرانه": "A Mother's Moments Journal",
    "لحظه‌ها، امیدها و احساساتت را برای خودت ثبت کن؛ این دفترچه فقط روی همین دستگاه نگهداری می‌شود.": "Keep your moments, hopes, and feelings in one private place. This diary is stored only on this device.",
    "تاریخ": "Date",
    "عنوان خاطره (اختیاری)": "Memory title (optional)",
    "مثلاً اولین حرکت کوچولوی من": "For example, my baby's first movement",
    "امروز دلت می‌خواهد چه چیزی را به یادگار بنویسی؟": "What would you like to remember about today?",
    "هرچه در دلت هست، با آرامش بنویس...": "Write whatever is in your heart...",
    "ذخیره خاطره": "Save memory",
    "لغو ویرایش": "Cancel editing",
    "خاطره‌های من": "My memories",
    "تقویم بارداری من": "My pregnancy calendar",
    "با واردکردن تاریخ تقریبی زایمان، می‌توانی هفته و ماه بارداری را به‌صورت تخمینی ببینی و خاطره‌هایت را به ماه مربوط پیوند بدهی.": "Enter your estimated due date to see an approximate pregnancy week and month, and link your memories to that month.",
    "تاریخ تقریبی زایمان": "Estimated due date",
    "برای نمایش هفته و ماه بارداری، تاریخ تقریبی زایمان را وارد کن.": "Enter your estimated due date to see your approximate pregnancy week and month.",
    "ماه‌های بارداری": "Pregnancy months",
    "ماه‌ها": "Months",
    "این محاسبه تقریبی و برای نظم‌دهی خاطره‌هاست؛ تاریخ و سن بارداری قطعی را پزشک یا ماما تعیین می‌کند.": "This estimate is for organizing memories only. Your healthcare professional determines your pregnancy dates and gestational age.",
    "نمایش خاطره‌های کدام ماه؟": "Show memories from which month?",
    "همه خاطره‌ها": "All memories",
    "بدون ماه مشخص": "No month assigned",
    "ماه اول": "Month 1",
    "ماه دوم": "Month 2",
    "ماه سوم": "Month 3",
    "ماه چهارم": "Month 4",
    "ماه پنجم": "Month 5",
    "ماه ششم": "Month 6",
    "ماه هفتم": "Month 7",
    "ماه هشتم": "Month 8",
    "ماه نهم": "Month 9",
    "بازگشت به ماه‌ها": "Back to months",
    "۞ قرآن و سوره‌ها": "۞ Quran and Surahs",
    "جست‌وجوی سوره با نام یا شماره": "Search surah by name or number",
    "مثلاً مریم یا ۱۹": "e.g. Maryam or 19",
    "سوره‌ای پیدا نشد": "No surah found",
    "انتخاب سوره": "Choose a Surah",
    "انتخاب قاری": "Choose a reciter",
    "آیه قبل": "Previous Ayah",
    "پخش / توقف": "Play / Pause",
    "آیه بعد": "Next Ayah",
    "یادداشت یا حس خودت درباره این آیه را بنویس...": "Write a personal note about this ayah...",
    "یادداشت شخصی برای ": "Personal note for ",
    "ذخیره یادداشت": "Save note",
    "یادداشت ذخیره شد.": "Note saved.",
    "ذخیره آیه انتخاب‌شده": "Save selected ayah",
    "♡ ذخیره آیه انتخاب‌شده": "♡ Save selected ayah",
    "آیه‌های ذخیره‌شده فقط روی همین دستگاه نگهداری می‌شوند.": "Saved ayahs are kept only on this device.",
    "هنوز آیه‌ای ذخیره نکرده‌ای.": "You have not saved any ayahs yet.",
    "حذف": "Remove",
    "نشانک حذف شد.": "Bookmark removed.",
    "ذخیره‌سازی در این مرورگر در دسترس نیست.": "Storage is unavailable in this browser.",
    "ابتدا یک سوره را بارگذاری و آیه‌ای را انتخاب کن.": "Load a surah and select an ayah first.",
    "این آیه قبلاً ذخیره شده است.": "This ayah is already saved.",
    "آیه به نشانک‌ها اضافه شد.": "Ayah added to bookmarks.",
    "سوره ": "Surah ",
    "؛ آیه ": "; Ayah ",
    "رفتن مستقیم به آیه": "Jump to an Ayah",
    "شماره آیه": "Ayah number",
    "شماره آیه موردنظر": "Target ayah number",
    "رفتن به آیه": "Go to Ayah",
    "پس از بارگذاری سوره، شماره آیه را وارد کن.": "After the surah loads, enter an ayah number.",
    "شماره آیه معتبر وارد کن.": "Enter a valid ayah number.",
    "لطفاً تا پایان بارگذاری سوره صبر کن.": "Please wait until the surah finishes loading.",
    "ابتدا سوره را بارگذاری کن.": "Load a surah first.",
    "این سوره فقط ": "This surah has only ",
    " آیه دارد.": " ayahs.",
    " انتخاب شد؛ برای شنیدن آن دکمه پخش را بزن.": " selected; press Play to listen.",

    "در حال آماده‌سازی قرآن...": "Preparing the Quran...",
    "متن و قرائت صوتی دعاها و زیارت‌ها": "Supplication and ziyarat text with recitation",
    "پیوند صوتی بیرونی؛ پخش و مجوز بررسی‌نشده": "External audio link; playback and permission not verified",
    "گزیده متن؛ پیوند صوتی بیرونی، بررسی‌نشده": "Text excerpt; external audio link not verified",
    "گزیده متن؛ بدون فایل صوتی بررسی‌شده": "Text excerpt; no verified audio file",
    "این بخش هنوز آماده نیست": "This section is not ready yet",
    "متن آغازین، ترجمه و قرائت صوتی دعاها و زیارت‌ها": "Opening text, translation, and audio recitation of supplications and ziyarat",
    "برای پخش صوت به اینترنت نیاز است؛ در صورت در دسترس نبودن صوت، متن کامل را از پیوند منبع مطالعه کن.": "An internet connection is required for audio. If audio is unavailable, read the full text through the source link.",
    "پیوند منبع متن برای مطالعه نسخه کامل ارائه شده است.": "The text-source link opens the complete version for reading.",
    "متن نمایش‌داده‌شده در این بخش، آغاز دعا یا زیارت است.": "The text shown here is the opening of the supplication or ziyarat.",
    "ثبت امروز": "Mark today",
    "پیشرفت این چله روی همین دستگاه نگهداری می‌شود.": "Progress for this practice is saved on this device.",
    "امروز ثبت شد.": "Today was recorded.",
    "این چله از ابتدا آغاز شد.": "This 40-day practice has been restarted.",
    "ثبت روزهای انجام چله": "Track completed days",
    "تعداد روزهای انجام‌شده": "Number of completed days",
    "ثبت یک روز": "Mark one day",
    "امروز ثبت شده": "Already recorded today",
    "شروع دوباره": "Start again",
    "دفتر همراهی ماه‌به‌ماه": "Your month-by-month journal",
    "یادداشت‌هایی آرام برای ثبت احساسات و خاطره‌ها": "A gentle space for feelings and memories",
    "برای نوشتن و ثبت خاطره انتخاب کن": "Select to write and save a memory",
    "یادداشت ذخیره‌شده داری": "You have a saved note",
    "این بخش دفتر یادداشت و همراهی عاطفی است، نه راهنمای تشخیص یا درمان. برای پرسش‌های پزشکی و علائم نگران‌کننده با پزشک یا ماما تماس بگیر.": "This is a personal reflection journal, not medical advice. Contact your doctor or midwife about medical questions or concerning symptoms.",
    "اینجا برای خودت و فرزندت بنویس...": "Write here for yourself and your baby...",
    "یادداشتت در همین دستگاه ذخیره شد.": "Your note was saved on this device.",
    "نوشته قبلی پاک شود؟": "Delete the previous note?",
  "پاک کردن نوشته": "Clear note",
    "نجواهای مادرانه": "A Mother's Whispers",
    "دعای مادر برای فرزند": "A mother's prayer for her child",
    "آیات قرآنی برای نجوا و آرامش دل": "Quranic verses for prayer and peace of heart",
    "دعای مادر برای فرزند ♡": "A mother's prayer for her child ♡",
    "آیه‌هایی از قرآن برای نجوا با خدا و سپردن عزیزترین امیدها به مهربانی او": "Quranic verses for whispering to God and entrusting your dearest hopes to His mercy",
    "دعای زکریا برای فرزند پاکیزه": "Zechariah's prayer for righteous offspring",
    "سوره آل‌عمران، آیه ۳۸": "Surah Aal-e-Imran, verse 38",
    "پروردگارا، از جانب خود فرزندی پاکیزه به من عطا کن؛ همانا تو شنونده دعایی.": "My Lord, grant me righteous offspring from Yourself. You are surely the Hearer of prayer.",
    "دعای حضرت ابراهیم برای خود و فرزندانش": "Abraham's prayer for himself and his descendants",
    "سوره ابراهیم، آیه ۴۰": "Surah Ibrahim, verse 40",
    "پروردگارا، مرا برپادارنده نماز قرار ده و از فرزندانم نیز؛ پروردگارا، دعایم را بپذیر.": "My Lord, make me steadfast in prayer, and also my descendants. Our Lord, accept my prayer.",
    "دعای قرآنی برای روشنی چشم خانواده": "A Quranic prayer for family joy",
    "سوره فرقان، آیه ۷۴": "Surah Al-Furqan, verse 74",
    "پروردگارا، از همسران و فرزندانمان مایه روشنی چشم ما قرار ده و ما را پیشوای پرهیزگاران گردان.": "Our Lord, grant us comfort to our eyes through our spouses and offspring, and make us leaders for the righteous.",
    "مشاهده آیه در قرآن": "View verse in the Quran",
    "کپی دعا و ترجمه": "Copy prayer and translation",
    "متن دعا و ترجمه کپی شد.": "Prayer and translation copied.",
    "کپی خودکار در این مرورگر در دسترس نیست؛ می‌توانی متن را انتخاب کنی.": "Automatic copying is unavailable in this browser; you can select the text manually.",
    "این‌ها دعاهای قرآنی‌اند و خواندنشان فرصتی برای انس و گفت‌وگو با خداست؛ نه تکلیف روزانه و نه وعده نتیجه‌ای خاص. هر زمان که دلت خواست، می‌توانی یکی را بخوانی یا فقط به معنایش دل بسپاری.": "These are Quranic prayers, offered as a way to connect with God—not a daily obligation or a promise of a particular outcome. Whenever you wish, you may read one or simply reflect on its meaning.",
    "چند جمله عاشقانه برای لحظه‌های کنار فرزندت": "Loving words for quiet moments with your baby",
    "چند جمله از جنس عشق؛ برای زمزمه‌ای آرام در کنار فرزندت": "Words of love to gently whisper to your baby",
    "مادر نازنین، هر جمله را دوست داشتی بخوان یا با زبان دل خودت تغییر بده. همین لحظه‌های ساده و عاشقانه ارزشمندند.": "Dear mother, read whichever words you like or make them your own. These simple moments of love are precious.",
    "فرزند نازنینم، حضورت از همین امروز در قلب من جای ویژه‌ای دارد. با عشق برایت دعا می‌کنم و روزهای آمدنت را به خدا می‌سپارم.": "My dear baby, you already have a special place in my heart. I pray for you with love and entrust the days ahead to God.",
    "خدای مهربان، دل کوچک فرزندم را سرشار از آرامش و زندگی‌مان را لبریز از مهر و برکت کن.": "Loving God, fill my little one's heart with peace and our lives with love and blessings.",
    "عزیز دلم، هر روز با امید و محبت به تو فکر می‌کنم؛ باشد که مسیرمان زیر سایه لطف خدا روشن باشد.": "My dear one, I think of you each day with hope and love. May God's kindness light our way.",
    "پروردگارا، به من دلی آرام، صبری مهربان و توان همراهی با فرزندم عطا کن.": "O Lord, grant me a peaceful heart, gentle patience, and the strength to accompany my child.",
    "فرزندم، لازم نیست چیزی بگویی؛ همین که با عشق به یادت هستم، این لحظه را برایم شیرین می‌کند.": "My child, you do not need to say a word. Remembering you with love makes this moment sweet.",

    "نوشته قبلی پاک شد؛ هر وقت خواستی می‌توانی دوباره بنویسی.": "Your previous note has been cleared. You can write again whenever you wish.",
    "این خلوت، فقط برای دل توست. هر زمان خواستی بنویس و هر زمان نخواستی، فقط در آرامش بمان. نوشته‌ها فقط در حافظه همین دستگاه ذخیره می‌شوند و با پاک‌کردن داده‌های مرورگر ممکن است از بین بروند.": "This is a quiet space for your heart. Write whenever you wish, or simply rest. Notes are stored only on this device and may be lost if browser data is cleared.",
    "← بازگشت به ماه‌ها": "← Back to months",
    "شروع یک مسیر تازه؛ به خودت فرصت بده با تغییرات و احساسات این روزها آرام‌آرام همراه شوی.": "A new journey begins. Give yourself time to adjust to the changes and feelings of these days.",
    "امروز چه احساسی دارم؟ دوست دارم چه چیزی را با فرزندم در میان بگذارم؟": "How do I feel today? What would I like to share with my baby?",
    "روزها ممکن است متفاوت باشند. استراحت، مهربانی با خود و کمک‌گرفتن از اطرافیان ارزشمند است.": "Days may feel different. Rest, self-kindness, and support from others can matter.",
    "چه چیزی امروز کمی آرامشم را بیشتر می‌کند؟": "What might bring me a little more peace today?",
    "می‌توانی لحظه‌های کوچک این مسیر را ثبت کنی؛ حتی یک جمله یا یک دعای کوتاه.": "You can record small moments along the way, even a sentence or a short prayer.",
    "یک خاطره یا امید کوچک برای فرزندم بنویسم.": "Write a small memory or hope for my baby.",
    "برای خودت زمانی کوتاه و بی‌فشار کنار بگذار؛ لازم نیست هر روز حال یکسانی داشته باشی.": "Set aside a little unpressured time for yourself. You do not have to feel the same every day.",
    "چه کسی می‌تواند در این روزها پشتیبان من باشد؟": "Who can support me during these days?",
    "این دفتر جای ثبت پرسش‌ها و تجربه‌های شخصی توست؛ پرسش‌های پزشکی را برای گفت‌وگو با مراقب سلامت نگه دار.": "Use this journal for personal questions and experiences; save medical questions for your healthcare professional.",
    "پرسش‌هایی که می‌خواهم در ویزیت بعدی بپرسم.": "Questions I want to ask at my next appointment.",
    "با آرامش به نیازهای خودت توجه کن و درباره نگرانی‌ها یا تغییرات بدنی با مراقب سلامت صحبت کن.": "Notice your needs gently and discuss concerns or physical changes with your healthcare professional.",
    "چه چیزی را لازم است با پزشک یا ماما در میان بگذارم؟": "What should I discuss with my doctor or midwife?",
    "می‌توانی برای روزهای پیش رو از همراهان قابل اعتماد کمک بخواهی و خواسته‌هایت را یادداشت کنی.": "You can ask trusted people for support and write down what you need in the coming days.",
    "برای احساس امنیت و آرامش بیشتر به چه حمایتی نیاز دارم؟": "What support would help me feel safer and calmer?",
    "آمادگی هر خانواده متفاوت است؛ قدم‌های کوچک و متناسب با شرایط خودت کافی است.": "Every family prepares differently. Small steps that suit your circumstances are enough.",
    "چه چیزهایی را دوست دارم با همراهانم هماهنگ کنم؟": "What would I like to coordinate with my support people?",
    "به خودت یادآوری کن که لازم نیست همه چیز بی‌نقص باشد. برای راهنمایی‌های زایمان با تیم درمانت در ارتباط بمان.": "Remind yourself that everything does not have to be perfect. Stay in touch with your care team for birth guidance.",
    "پیامی از عشق و امید برای فرزندم بنویسم.": "Write a message of love and hope for my baby.",
    "همراه مادر؛ همراهی آرام در مسیر مادر شدن ♡": "Mother's Companion — a gentle path to motherhood ♡",
    "فهرست سوره‌ها": "Surah list",
    "دعاهای کاربردی": "Selected supplications",
    "متن قرآن و قرائت قاریان": "Quran text and recitations",
    "متن دعاها و صوت موارد دارای پیوند": "Prayer texts and audio where links are available",
    "فهرست زیارت‌ها": "Ziyarat list",
    "متن و قرائت زیارت‌ها": "Ziyarat text and recitations",
    "دعاهای صوتی": "Audio supplications",
    "فهرست قرائت‌ها": "Recitation library",
    "چله و اعمال عبادی": "40-day devotional practices",
    "ثبت و پیگیری روزها": "Track your days",
    "همراهی در ماه‌های بارداری": "Support through pregnancy",
    "دعاها و زیارت‌های صوتی": "Audio supplications and ziyarat",
    "موارد دارای نشانی صوتی بیرونی؛ پخش و مجوز هنوز نیازمند بررسی‌اند": "Entries with external audio links; playback and reuse permissions still need verification",
    "مورد دلخواه را انتخاب کن": "Choose an item",
    "۞ قرآن": "۞ Quran",
    "همراه مادر ♡": "Mother's Companion ♡",
    "نجواهای مادرانه ♡": "A Mother's Whispers ♡",
    "بازگشت": "Back",
    "اینجا می‌توانی هر چه در دل داری، با زبان خودت بنویسی؛ شکر، امید، نگرانی یا هر حس دیگری، بی‌قضاوت.": "Write whatever is in your heart here, in your own words—gratitude, hope, worries, or any other feeling, without judgment.",
    "جست‌وجو در فهرست...": "Search the list...",
    "موردی در این فهرست وجود ندارد.": "No items found.",
    "← بازگشت": "← Back",
    "← بازگشت به فهرست": "← Back to list",
    "⌂ خانه": "⌂ Home",
    "❀ دعاها": "❀ Supplications",
    "دریافت آیات سوره...": "Loading surah verses...",
    "قرائت متوقف شد.": "Recitation paused.",
    "قرائت سوره به پایان رسید.": "Surah recitation completed.",
    "قاری یا آیه انتخاب نشده است.": "No reciter or ayah selected.",
    "لطفاً صبر کن تا سوره بارگذاری شود.": "Please wait for the surah to load.",
    "دریافت سوره ناموفق بود؛ اتصال اینترنت را بررسی کن.": "Could not load the surah. Check your internet connection.",
    "فایل صوتی دریافت نشد؛ قاری دیگری را امتحان کن.": "Audio unavailable. Try another reciter.",
    "پخش صدا انجام نشد. اینترنت یا دسترسی به فایل صوتی را بررسی کن.": "Audio could not be played. Check your internet connection or access to the audio file.",
    "قاری تغییر کرد؛ برای پخش دوباره دکمه پخش را بزن.": "Reciter changed. Press Play to listen.",
    "دریافت صوت ناموفق بود؛ اتصال اینترنت را بررسی کن.": "Could not load audio. Check your internet connection.",
    "برای شنیدن قرائت، دکمه پخش را بزن.": "Press play to listen to the recitation.",
    "تلاش دوباره برای دریافت و پخش صوت": "Retry audio download and playback",
    "پخش خودکار انجام نشد؛ پس از آماده‌شدن فایل، دکمه پخش را بزن.": "Automatic playback did not start; press play when the audio is ready.",
    "در حال آماده‌سازی پیوند صوتی...": "Preparing the audio link...",
    "دوباره در حال دریافت فایل صوتی...": "Retrying audio download...",
    "پس از آماده‌شدن فایل، دکمه پخش را بزن.": "When the file is ready, press Play.",
    "قرائت آماده است؛ هر زمان خواستی پخش کن.": "The recitation is ready; play whenever you wish.",
    "دریافت این فایل صوتی موفق نبود؛ می‌توانی دوباره تلاش کنی یا متن دعا را از پیوند منبع بخوانی.": "This audio file could not be loaded. You can retry or read the supplication from its source link.",
    "قرائت به پایان رسید.": "Recitation completed.",
    "در حال پخش قرائت...": "Playing recitation...",
    "در حال دریافت فایل صوتی...": "Loading audio...",
    "پخش صوت دعا یا زیارت": "Play supplication or ziyarat audio",
    "در حال دریافت فایل صوتی آیه...": "Loading ayah audio...",
    "چله کامل شد": "40-day practice completed",
    "قرائت صوتی": "Audio recitation",
    "مشاهده متن کامل و منبع": "View full text and source",
    "دعای کمیل": "Dua Kumayl",
    "دعای توسل": "Dua Tawassul",
    "دعای ندبه": "Dua Nudba",
    "زیارت وارث": "Ziyarat Warith",
    "دعای عهد": "Dua Ahd",
    "دعای فرج": "Dua Faraj",
    "دعای سلامتی امام زمان": "Prayer for the well-being of Imam al-Mahdi",
    "دعای سلامتی امام زمان (اللهم کن لولیک)": "Prayer for the well-being of Imam al-Mahdi (Allahumma kun li-waliyyik)",
    "خدایا، برای ولیّ خود، حجت بن الحسن، که درودت بر او و پدرانش باد، در این ساعت و هر ساعت سرپرست و نگهبان و پیشوا و یاور و راهنما و دیده‌بان باش، تا او را با خشنودی در زمینت جای دهی و زمانی طولانی بهره‌مندش سازی.": "O God, be the guardian, protector, leader, supporter, guide, and watcher over Your representative, al-Hujjah ibn al-Hasan, in this hour and every hour, until You grant him a willing place on Your earth and let him enjoy it for a long time.",
    "زیارت عاشورا": "Ziyarat Ashura",
    "زیارت امین‌الله": "Ziyarat Aminullah",
    "زیارت آل‌یاسین": "Ziyarat Aal-e-Yasin",
    "زیارت جامعه کبیره": "Ziyarat Jami'a Kabira",
    "خدایا، ای پروردگار نور بزرگ، کرسی بلند و دریای سرشار...": "O God, Lord of the great light, the exalted Throne, and the surging sea...",
    
    "سوره حمد": "Surah Al-Fatiha",
    "سوره بقره": "Surah Al-Baqarah",
    "سوره آل‌عمران": "Surah Aal-e-Imran",
    "سوره یوسف": "Surah Yusuf",
    "سوره مریم": "Surah Maryam",
    "سوره انبیاء": "Surah Al-Anbiya",
    "سوره لقمان": "Surah Luqman",
    "سوره یس": "Surah Ya-Sin",
    "سوره فتح": "Surah Al-Fath",
    "سوره حجرات": "Surah Al-Hujurat",
    "سوره الرحمن": "Surah Ar-Rahman",
    "سوره واقعه": "Surah Al-Waqi'ah",
    "سوره جمعه": "Surah Al-Jumu'ah",
    "سوره ملک": "Surah Al-Mulk",
    "سوره انسان": "Surah Al-Insan",
    "سوره انشراح": "Surah Ash-Sharh (Al-Inshirah)",
    "سوره تین": "Surah At-Tin",
    "سوره قدر": "Surah Al-Qadr",
    "سوره نصر": "Surah An-Nasr",
    "سوره توحید": "Surah Al-Ikhlas (Tawhid)",
    "سوره اخلاص": "Surah Al-Ikhlas",
    "سوره نساء": "Surah An-Nisa",
    "سوره مائده": "Surah Al-Ma'idah",
    "سوره انعام": "Surah Al-An'am",
    "سوره اعراف": "Surah Al-A'raf",
    "سوره انفال": "Surah Al-Anfal",
    "سوره توبه": "Surah At-Tawbah",
    "سوره یونس": "Surah Yunus",
    "سوره هود": "Surah Hud",
    "سوره رعد": "Surah Ar-Ra'd",
    "سوره ابراهیم": "Surah Ibrahim",
    "سوره حجر": "Surah Al-Hijr",
    "سوره نحل": "Surah An-Nahl",
    "سوره اسراء": "Surah Al-Isra",
    "سوره کهف": "Surah Al-Kahf",
    "سوره طه": "Surah Ta-Ha",
    "سوره حج": "Surah Al-Hajj",
    "سوره مؤمنون": "Surah Al-Mu'minun",
    "سوره نور": "Surah An-Nur",
    "سوره فرقان": "Surah Al-Furqan",
    "سوره شعراء": "Surah Ash-Shu'ara",
    "سوره نمل": "Surah An-Naml",
    "سوره قصص": "Surah Al-Qasas",
    "سوره عنکبوت": "Surah Al-Ankabut",
    "سوره روم": "Surah Ar-Rum",
    "سوره سجده": "Surah As-Sajdah",
    "سوره احزاب": "Surah Al-Ahzab",
    "سوره سبأ": "Surah Saba",
    "سوره فاطر": "Surah Fatir",
    "سوره صافات": "Surah As-Saffat",
    "سوره ص": "Surah Sad",
    "سوره زمر": "Surah Az-Zumar",
    "سوره غافر": "Surah Ghafir",
    "سوره فصلت": "Surah Fussilat",
    "سوره شوری": "Surah Ash-Shura",
    "سوره زخرف": "Surah Az-Zukhruf",
    "سوره دخان": "Surah Ad-Dukhan",
    "سوره جاثیه": "Surah Al-Jathiyah",
    "سوره احقاف": "Surah Al-Ahqaf",
    "سوره محمد": "Surah Muhammad",
    "سوره ق": "Surah Qaf",
    "سوره ذاریات": "Surah Adh-Dhariyat",
    "سوره طور": "Surah At-Tur",
    "سوره نجم": "Surah An-Najm",
    "سوره قمر": "Surah Al-Qamar",
    "سوره حدید": "Surah Al-Hadid",
    "سوره مجادله": "Surah Al-Mujadila",
    "سوره حشر": "Surah Al-Hashr",
    "سوره ممتحنه": "Surah Al-Mumtahanah",
    "سوره صف": "Surah As-Saff",
    "سوره منافقون": "Surah Al-Munafiqun",
    "سوره تغابن": "Surah At-Taghabun",
    "سوره طلاق": "Surah At-Talaq",
    "سوره تحریم": "Surah At-Tahrim",
    "سوره قلم": "Surah Al-Qalam",
    "سوره حاقه": "Surah Al-Haqqah",
    "سوره معارج": "Surah Al-Ma'arij",
    "سوره نوح": "Surah Nuh",
    "سوره جن": "Surah Al-Jinn",
    "سوره مزمل": "Surah Al-Muzzammil",
    "سوره مدثر": "Surah Al-Muddaththir",
    "سوره قیامت": "Surah Al-Qiyamah",
    "سوره مرسلات": "Surah Al-Mursalat",
    "سوره نبأ": "Surah An-Naba",
    "سوره نازعات": "Surah An-Nazi'at",
    "سوره عبس": "Surah Abasa",
    "سوره تکویر": "Surah At-Takwir",
    "سوره انفطار": "Surah Al-Infitar",
    "سوره مطففین": "Surah Al-Mutaffifin",
    "سوره انشقاق": "Surah Al-Inshiqaq",
    "سوره بروج": "Surah Al-Buruj",
    "سوره طارق": "Surah At-Tariq",
    "سوره اعلی": "Surah Al-A'la",
    "سوره غاشیه": "Surah Al-Ghashiyah",
    "سوره فجر": "Surah Al-Fajr",
    "سوره بلد": "Surah Al-Balad",
    "سوره شمس": "Surah Ash-Shams",
    "سوره لیل": "Surah Al-Layl",
    "سوره ضحی": "Surah Ad-Duha",
    "سوره شرح": "Surah Ash-Sharh",
    "سوره علق": "Surah Al-Alaq",
    "سوره بینه": "Surah Al-Bayyinah",
    "سوره زلزال": "Surah Az-Zalzalah",
    "سوره عادیات": "Surah Al-Adiyat",
    "سوره قارعه": "Surah Al-Qari'ah",
    "سوره تکاثر": "Surah At-Takathur",
    "سوره عصر": "Surah Al-Asr",
    "سوره همزه": "Surah Al-Humazah",
    "سوره فیل": "Surah Al-Fil",
    "سوره قریش": "Surah Quraysh",
    "سوره ماعون": "Surah Al-Ma'un",
    "سوره کوثر": "Surah Al-Kawthar",
    "سوره کافرون": "Surah Al-Kafirun",
    "سوره مسد": "Surah Al-Masad",
    "سوره فلق": "Surah Al-Falaq",
    "سوره ناس": "Surah An-Nas",
    "مشاری بن راشد العفاسی": "Mishary Rashid Alafasy",
    "عبدالرحمن السدیس": "Abdul Rahman Al-Sudais",
    "محمود خلیل الحصری": "Mahmoud Khalil Al-Husary",
    "محمد صدیق المنشاوی": "Mohamed Siddiq Al-Minshawi",
    "فهرست": "List",
    "دعای هفتم صحیفه سجادیه": "Supplication 7 from al-Sahifa al-Sajjadiyya",
    "دعای مشلول": "Dua al-Mashlul",
    "دعای سمات": "Dua al-Samat",
    "حدیث کسا": "Hadith al-Kisa",
    "سوره‌های پیشنهادی بارداری": "Suggested Surahs for Pregnancy",
    "پیشنهادهای معنوی به تفکیک ماه‌های بارداری": "Spiritual reflections by month of pregnancy",
    "قرآن و سوره‌های دوران بارداری": "Quran and Surahs During Pregnancy",
    "پیشنهادهای معنوی برای همراهی در هر ماه؛ بدون اجبار و تکلیف": "Gentle spiritual suggestions for each month, with no pressure or obligation",
    "این دسته‌بندی، پیشنهاد موضوعی برای تلاوت و تأمل است؛ نه نسخه عبادی واجب و نه ادعای اثر قطعی بر سلامت، جنسیت یا ویژگی‌های جنین. برای تلاوت، متن کامل و صوت هر سوره از بخش قرآن در دسترس است.": "These are thematic suggestions for recitation and reflection, not obligatory practices or claims of proven effects on a baby’s health, sex, or traits. Full text and recitation are available in the Quran section.",
    "تأمل در نعمت‌ها و رحمت خداوند": "Reflect on God’s blessings and mercy",
    "یادآوری امید و گشایش در کنار دشواری‌ها": "A reminder of hope and relief amid difficulties",
    "تأمل در صبر، امید و توکل": "Reflect on patience, hope, and trust in God",
    "توجه به حکمت و سفارش‌های لقمان درباره تربیت فرزند": "Reflect on wisdom and Luqman’s advice about raising a child",
    "تأمل در روایت حضرت مریم و توکل بر خدا": "Reflect on the story of Mary and trust in God",
    "یادآوری نعمت‌ها و شکرگزاری": "A reminder of blessings and gratitude",
    "تأمل در مهر، حکمت و تربیت": "Reflect on compassion, wisdom, and nurturing",
    "آرامش دل و امید به گشایش": "Peace of heart and hope for relief",
    "همراهی معنوی با روایت مادرانه حضرت مریم": "Spiritual reflection alongside Mary’s motherhood story",
    "متن و صوت در حال تکمیل": "Text and audio are being prepared",
    "هر ماه، فرصتی تازه برای خلوتی شیرین با خدا و سپردن دل به مهربانی او": "Each month is a fresh opportunity for a tender moment with God and to rest your heart in His kindness",
    "مادر نازنین، هر سوره را هر زمان که دلت خواست بخوان؛ با آرامش، عشق و امید. خداوند از نجواهای دل تو آگاه است. متن کامل و قرائت صوتی سوره‌ها در بخش قرآن همراه توست.": "Dear mother, read any surah whenever your heart wishes, with peace, love, and hope. God knows the whispers of your heart. The full text and audio recitation are waiting for you in the Quran section.",
    "مادر نازنین، این تقسیم‌بندی ماهانه فقط یک پیشنهاد موضوعی برای انس و تأمل است؛ برای هیچ ماهی سوره واجب یا اختصاصی تعیین نشده و اثر پزشکی یا تضمینی هم به آن نسبت داده نمی‌شود. هر سوره را هر زمان که دلت خواست بخوان؛ با آرامش، عشق و امید. می‌توانی ترتیب را تغییر بدهی یا هر سوره‌ای را که دوست داری انتخاب کنی. متن کامل و قرائت صوتی سوره‌ها در بخش قرآن همراه توست.": "Dear mother, this monthly arrangement is only a thematic suggestion for reflection and spiritual connection. No surah is prescribed or exclusive to any month, and no medical or guaranteed effect is claimed. Read any surah whenever you wish, with calm, love, and hope. You may change the order or choose any surah you like. Full text and recitations are available in the Quran section.",
    "لحظه‌ای برای نجوا با خدا؛ با هر دعا، دلت را به مهربانی او بسپار.": "A quiet moment to whisper to God; entrust your heart to His mercy with each prayer.",
    "دعایی را که دلت می‌خواهد همراهت باشد انتخاب کن": "Choose the supplication you would like to accompany you",
    "همراهی صوتی دعا": "Audio accompaniment",
    "برای این دعا فایل صوتی متصل نشده است": "No audio file is linked for this supplication",
    "هر وقت دلت خواست، می‌توانی به قرائت گوش بسپاری.": "Whenever you wish, you can listen to the recitation.",
    "مطالعه متن کامل دعا": "Read the complete prayer",
    "مطالعه متن کامل دعا یا زیارت": "Read the full supplication or ziyarat",
    "متن و قرائت اینجا فرصتی برای انس و خلوت با خداست؛ هر زمان که خواستی از آن بهره ببر.": "The text and recitation are here for a quiet moment with God, whenever you wish.",
    "برای مطالعه متن کامل، پیوند متن دعا در دسترس توست.": "The link to the complete prayer is here for you.",
    "متن کامل از پیوند منبع در دسترس است؛ وجود ترجمه فارسی در همه منابع یکسان نیست.": "The full text is available through the source link; Persian translations may vary by source.",
    "فایل‌های صوتی از پیوندهای بیرونی دریافت می‌شوند؛ ممکن است دسترسی آن‌ها به اینترنت و فعال بودن منبع وابسته باشد.": "Audio files are streamed from external links; access depends on your internet connection and the source being available.",
    "بخش عربی، آغاز دعا یا زیارت را نمایش می‌دهد.": "The Arabic section displays the opening of the supplication or ziyarat.",
    "گزیده آغازین دعا یا زیارت": "Opening excerpt of the supplication or ziyarat",
    "گزیده آغازین دعا یا زیارت؛ نه متن کامل": "Opening excerpt of the prayer or ziyarat; not the complete text",

    "يَا مَنْ تُحَلُّ بِهِ عُقَدُ الْمَكَارِهِ، وَيَا مَنْ يَفْثَأُ بِهِ حَدُّ الشَّدَائِدِ، وَيَا مَنْ يُلْتَمَسُ مِنْهُ الْمَخْرَجُ إِلَى رَوْحِ الْفَرَجِ.": "O You through whom the knots of hardships are untied, through whom the severity of trials is eased, and from whom a way to relief and comfort is sought.",
    "ای آن‌که گره دشواری‌ها به دست تو گشوده می‌شود، و تندی سختی‌ها به لطف تو فرو می‌نشیند، و راه رهایی و آسایش از سوی تو جسته می‌شود.": "O You who untie the knots of hardship, calm the intensity of trials, and open the way to relief and ease.",
    "اللَّهُمَّ إِنِّي أَسْأَلُكَ بِاسْمِكَ، بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ، يَا ذَا الْجَلَالِ وَالْإِكْرَامِ، يَا حَيُّ يَا قَيُّومُ، يَا حَيُّ لَا إِلَهَ إِلَّا أَنْتَ.": "O Allah, I beseech You by Your Name; in the name of Allah, the Most Compassionate, the Most Merciful. O Lord of Majesty and Honor, O Ever-Living, O Sustainer, there is no god but You.",
    "خدایا، تو را به نامت می‌خوانم؛ به نام خداوند بخشنده مهربان، ای صاحب شکوه و بزرگواری، ای زنده و پاینده، ای زنده‌ای که جز تو معبودی نیست.": "O God, I call upon You by Your name: In the name of God, the Most Compassionate, the Most Merciful; O Possessor of majesty and honor, O Ever-Living, O Sustainer, there is no deity but You.",

    "فعلاً پخش صوت در دسترس نیست؛ می‌توانی متن دعا را با آرامش بخوانی.": "Audio is temporarily unavailable; you can still read the prayer peacefully.",
    "کپی متن عربی و ترجمه": "Copy Arabic text and translation",
    "متن عربی و ترجمه کپی شد.": "Arabic text and translation copied.",

    "در حال پخش قرائت دلنشین دعا...": "Playing the beautiful recitation...",
    "امیدواریم این لحظه، آرامش‌بخش دلت بوده باشد.": "May this moment have brought peace to your heart.",
    "هر زمان خواستی، می‌توانی دوباره ادامه بدهی.": "You can continue again whenever you wish.",
    "خلوت دل با خدا": "A quiet moment with God",
    "حرف‌های دلت را بنویس؛ بی‌قضاوت و بی‌عجله": "Write what is in your heart, without judgment or hurry",
    "اینجا می‌توانی هر چه در دل داری، با زبان خودت بنویسی؛ شکر، امید، نگرانی‌ها، آرزوها و دعاهایت.": "Here you can write whatever is in your heart in your own words: gratitude, hope, worries, wishes, and prayers.",
    "نجوای امروز من": "My whisper to God today",
    "خدایا... هر چه در دلت هست بنویس.": "Dear God... write whatever is in your heart.",
    "نگهداری نوشته‌ام": "Save my words",
    "نوشته‌ات روی همین دستگاه نگهداری شد.": "Your writing has been saved on this device.",
    "این خلوت، فقط برای دل توست. هر زمان خواستی بنویس و هر زمان نخواستی، فقط در آرامش بمان. نوشته‌ها روی همین دستگاه ذخیره می‌شوند.": "This quiet space is just for your heart. Write whenever you wish, or simply rest in peace. Your words are saved on this device.",
    "در حال دریافت آیات سوره...": "Loading verses for the selected surah...",
    "برای مطالعه متن کامل دعا یا زیارت، پیوند منبع را باز کن.": "Open the source link to read the full prayer or ziyarat.",
    "متن کامل دعا یا زیارت": "Full prayer or ziyarat text",
    "متن کامل دعا در پیوند منبع": "The full prayer text is available at the source link",
    "سلام بر تو، ای امین خدا در زمین او و حجت او بر بندگانش.": "Peace be upon you, O trustee of God on His earth and His proof among His servants.",
    "سلام بر خاندان یس.": "Peace be upon the family of Ya-Sin.",
    "سلام بر تو ای رسول خدا.": "Peace be upon you, O Messenger of Allah.",
    "سلام بر تو ای وارث آدم، برگزیده خدا.": "Peace be upon you, O heir of Adam, God's chosen one.",
    "خطا در دریافت متن سوره": "Error retrieving the surah text",
    "متن سوره دریافت نشد": "The surah text could not be retrieved",
    "این نخستین آیه سوره است.": "This is the first ayah of the surah.",
    "به آخرین آیه سوره رسیده‌ای.": "You have reached the last ayah of the surah.",
    "شمارنده چله از ابتدا شروع شود؟": "Restart the 40-day counter?",
    "ثبت روزها روی همین دستگاه نگهداری می‌شود.": "Completed days are saved on this device.",
    "این همراهی کاملاً اختیاری است؛ اگر روزی ثبت نکردی، هیچ اشکالی ندارد و هر زمان خواستی می‌توانی ادامه بدهی.": "This practice is entirely optional. Missing a day is okay; you can continue whenever you wish.",
    "ذخیره‌سازی در این مرورگر در دسترس نیست؛ شمارنده پس از بستن صفحه باقی نمی‌ماند.": "Storage is unavailable in this browser; the counter will not be kept after closing the page.",
    "ذخیره روز انجام نشد؛ فضای ذخیره‌سازی مرورگر را بررسی کن.": "The day could not be saved; check your browser storage space.",
    "روز امروز روی همین دستگاه ذخیره شد.": "Today's entry was saved on this device.",
    "بازنشانی ذخیره نشد؛ فضای ذخیره‌سازی مرورگر را بررسی کن.": "The reset could not be saved; check your browser storage space.",
    "شمارنده چله از ابتدا آغاز شد.": "The 40-day counter has been restarted.",
    "ذخیره‌سازی در این مرورگر در دسترس نیست؛ پیش از بستن صفحه، نوشته‌ات را کپی کن.": "Saving is unavailable in this browser; copy your writing before closing the page.",
    "امکان پاک‌کردن ذخیره‌شده در این مرورگر فراهم نیست.": "The saved content cannot be cleared in this browser.",
    "همراهی آرام در دوران بارداری؛ قرآن، دعاها و زیارت‌ها": "A calm companion through pregnancy, with the Quran, supplications, and ziyarat.",
    "پخش قرائت قرآن": "Play Quran recitation",
    "نصب همراه مادر": "Install Mother's Companion",
    "برای نصب: در اندروید از منوی Chrome گزینه Install app یا Add to Home screen را بزن؛ در آیفون، در Safari منوی اشتراک‌گذاری و سپس Add to Home Screen را انتخاب کن.": "To install: on Android, open the Chrome menu and choose Install app or Add to Home screen. On iPhone, open Safari’s Share menu and choose Add to Home Screen.",
    "تلاش دوباره برای دریافت سوره": "Retry loading the surah",
    "ناوبری اصلی همراه مادر": "Mother's Companion main navigation",
    "خدایا، از تو درخواست می‌کنم به رحمتت که همه چیز را فراگرفته است.": "O God, I ask You by Your mercy, which encompasses all things.",
    "خدایا، از تو درخواست می‌کنم و به‌سوی تو روی می‌آورم به‌وسیله پیامبرت، پیامبر رحمت.": "O God, I ask You and turn toward You through Your Prophet, the Prophet of mercy.",
    "ستایش مخصوص خداوند، پروردگار جهانیان است و درود خدا بر سرور ما محمد.": "Praise belongs to God, Lord of the worlds, and may God bless our master Muhammad.",
    "سلام بر شما ای خاندان نبوت و جایگاه رسالت.": "Peace be upon you, O family of prophethood and the station of the message.",
    "سلام بر تو ای اباعبدالله، سلام بر تو ای فرزند رسول خدا.": "Peace be upon you, O Aba Abdillah; peace be upon you, son of the Messenger of God.",
    "با خروج از برنامه، قرائت متوقف شد؛ هر زمان خواستی می‌توانی دوباره پخش کنی.": "Playback paused when you left the app. You can resume whenever you wish.",
    "برای آشنایی آرام با مسیر رشد؛ ماه‌بندی تقریبی است و سن بارداری دقیق را باید بر اساس پرونده و نظر مراقب سلامت در نظر گرفت.": "A gentle overview of development. Month ranges are approximate; use your care team’s dating and guidance for your exact pregnancy week.",
    "هفته‌های ۱ تا ۴": "Weeks 1–4",
    "هفته‌های ۵ تا ۸": "Weeks 5–8",
    "هفته‌های ۹ تا ۱۳": "Weeks 9–13",
    "هفته‌های ۱۴ تا ۱۷": "Weeks 14–17",
    "هفته‌های ۱۸ تا ۲۲": "Weeks 18–22",
    "هفته‌های ۲۳ تا ۲۷": "Weeks 23–27",
    "هفته‌های ۲۸ تا ۳۱": "Weeks 28–31",
    "هفته‌های ۳۲ تا ۳۵": "Weeks 32–35",
    "هفته‌های ۳۶ تا ۴۰": "Weeks 36–40",
    "آغاز بارداری و آماده‌شدن بدن برای تغییرات تازه. رشد اولیه از همین هفته‌ها شروع می‌شود.": "Pregnancy begins and the body starts adapting to new changes. Early development starts during these weeks.",
    "ساختارهای اولیه مغز، قلب و اندام‌ها در حال شکل‌گیری‌اند؛ رشد در این مرحله سریع است.": "The early structures of the brain, heart, and organs are forming; development is rapid at this stage.",
    "چهره، دست‌ها و پاها شکل مشخص‌تری می‌گیرند و اندام‌های بدن به رشد و تکامل ادامه می‌دهند.": "The face, hands, and feet become more defined as the body’s organs continue to develop.",
    "بدن جنین رشد می‌کند و حرکت‌ها بیشتر می‌شوند؛ ممکن است هنوز حرکت‌ها را احساس نکنی.": "Your baby’s body grows and movements increase, though you may not feel them yet.",
    "بسیاری از مادران در این بازه حرکت‌های جنین را واضح‌تر حس می‌کنند؛ زمان احساس حرکت برای همه یکسان نیست.": "Many mothers notice movements more clearly during this period, but timing varies from person to person.",
    "رشد و وزن‌گیری ادامه دارد و صداهای اطراف برای جنین قابل‌درک‌تر می‌شوند.": "Growth and weight gain continue, and your baby becomes more responsive to sounds around them.",
    "سه‌ماهه پایانی آغاز می‌شود؛ مغز و حواس رشد می‌کنند و جنین به تمرین حرکت‌های تنفسی می‌پردازد.": "The final trimester begins. The brain and senses continue developing, and your baby practises breathing movements.",
    "جنین به رشد و وزن‌گیری ادامه می‌دهد و بدنش برای زندگی بیرون از رحم آماده‌تر می‌شود.": "Your baby continues to grow and gain weight as the body prepares for life outside the womb.",
    "جنین به آمادگی تولد نزدیک می‌شود؛ الگوی حرکت روزانه را بشناس و کاهش یا تغییر محسوس حرکت را فوری با مامایی/پزشک در میان بگذار.": "Your baby is nearing birth. Know their usual daily movement pattern and promptly contact your maternity team if movements decrease or noticeably change.",
    "مبنای علمی:": "Reference:",
    "راهنمای رشد جنین، NHS Inform": "How your baby develops week to week, NHS Inform",
    "راهنمای تنفس": "Breathing guide",
    "آیات آرامش و پناه‌جویی": "Verses for peace and seeking refuge",
    "آیت‌الکرسی، اخلاص، فلق و ناس": "Ayat al-Kursi, Al-Ikhlas, Al-Falaq, and An-Nas",
    "چند آیه و سوره برای لحظه‌های خلوت، یاد خدا و آرام‌گرفتن دل": "Verses and chapters for quiet moments, remembrance of God, and peace of heart",
    "هر بخش را که دوست داری انتخاب کن. متن و قرائت از بخش قرآن برنامه باز می‌شود.": "Choose whichever section you like. Its text and recitation will open in the Quran section.",
    "آیت‌الکرسی": "Ayat al-Kursi",
    "سوره بقره، آیه ۲۵۵": "Surah Al-Baqarah, verse 255",
    "پس از بازشدن سوره بقره، به آیه ۲۵۵ برو.": "After Surah Al-Baqarah opens, go to verse 255.",
    "توحید و یگانگی خداوند": "The oneness of God",
    "پناه‌جویی به پروردگار سپیده‌دم": "Seeking refuge in the Lord of daybreak",
    "پناه‌جویی به پروردگار مردم": "Seeking refuge in the Lord of humankind",
    "این مجموعه برای انس با قرآن و آرامش معنوی فراهم شده است؛ جایگزین مراقبت پزشکی یا تضمین‌کننده نتیجه‌ای خاص نیست.": "This collection is offered for connection with the Quran and spiritual comfort; it is not a substitute for medical care or a guarantee of any particular outcome.",
    "آشنایی آرام با رشد جنین و ثبت خاطره‌های این مسیر": "A gentle introduction to your baby’s development and a space to save memories along the way",
    "رشد جنین در این ماه": "Your baby’s development this month",
    "یادآوری‌های مراقبتی": "Care reminders",
    "خاطره‌های ثبت‌شده در این ماه": "Memories from this month",
    "دفتر دل مادر": "A mother’s journal",
    "این یادآوری‌ها عمومی‌اند و جایگزین برنامه مراقبتی فردی نیستند؛ توصیه پزشک یا مامای خودت را در اولویت قرار بده.": "These are general reminders, not a personal care plan. Always follow the advice of your doctor or midwife.",
    "هنوز خاطره‌ای با تاریخ این ماه پیوند نخورده است. با ثبت تاریخ تقریبی زایمان در تقویم، خاطره‌ها به ماه مربوط وصل می‌شوند.": "No memories are linked to this month yet. Add your estimated due date in the calendar to connect dated memories to a pregnancy month.",
    "یک خاطره مادرانه": "A mother’s memory",
    "برای شروع مراقبت‌های بارداری و مرور داروها، مکمل‌ها و بیماری‌های زمینه‌ای با پزشک یا ماما هماهنگ کن.": "Arrange prenatal care and review medicines, supplements, and existing health conditions with your doctor or midwife.",
    "پرسش‌ها و نگرانی‌هایت را یادداشت کن و درباره برنامه ویزیت‌ها و آزمایش‌های لازم از مراقب سلامت راهنمایی بگیر.": "Write down your questions and concerns, and ask your care professional about appointments and any recommended tests.",
    "در ویزیت‌ها درباره نتیجه بررسی‌ها و مراقبت‌های مناسب ادامه بارداری سؤال کن؛ دارو را خودسرانه شروع یا قطع نکن.": "Ask about your check-up results and ongoing care. Do not start or stop medicines on your own.",
    "به خواب، تغذیه متنوع و حمایت عاطفی توجه کن و هر تغییر نگران‌کننده را با مراقب سلامت در میان بگذار.": "Pay attention to rest, varied nutrition, and emotional support. Discuss any concerning changes with your care professional.",
    "اگر حرکت‌های جنین را احساس می‌کنی، به الگوی معمول آن توجه کن و پرسش‌هایت را در ویزیت مطرح کن.": "If you feel your baby moving, become familiar with their usual pattern and raise any questions at your appointment.",
    "برنامه مراقبت و آزمایش‌های توصیه‌شده را با پزشک یا ماما مرور کن و تغییرات جسمی را یادداشت کن.": "Review your care plan and any recommended tests with your doctor or midwife, and note physical changes.",
    "درباره برنامه زایمان، محل مراجعه و فرد همراه مورد اعتمادت با تیم مراقبت گفت‌وگو کن.": "Talk with your care team about birth planning, where to go, and a trusted birth companion.",
    "وسایل و پشتیبانی موردنیاز پس از تولد را متناسب با شرایط خانواده آرام‌آرام آماده کن.": "Gradually prepare the supplies and support you may need after birth, in ways that suit your family.",
    "حرکت جنین را تا زمان زایمان بشناس؛ اگر کاهش یا تغییر محسوس دارد، بی‌درنگ با واحد مامایی یا زایشگاه تماس بگیر.": "Keep noticing your baby’s movements until birth. If they decrease or change noticeably, contact your maternity unit immediately.",
    "آمادگی برای زایمان": "Getting ready for birth",
    "چک‌لیست آرام، خواسته‌ها و برنامه روز تولد": "A gentle checklist, preferences, and birth-day planning",
    "قرار نیست همه‌چیز بی‌نقص باشد؛ قدم‌های کوچک و هماهنگی با تیم مراقبت کافی است.": "Everything does not have to be perfect. Small steps and coordination with your care team are enough.",
    "چک‌لیست روزهای پیش رو": "A checklist for the days ahead",
    "هر مورد را هر زمان آماده شد علامت بزن. وضعیت روی همین دستگاه ذخیره می‌شود.": "Tick each item when it is ready. Your progress is saved on this device.",
    "خواسته‌ها و ترجیحات من": "My wishes and preferences",
    "می‌توانی خواسته‌هایت درباره همراه، آرامش، ارتباط و مراقبت پس از تولد را برای گفت‌وگو با تیم درمان بنویسی.": "Write down your wishes about companionship, comfort, communication, and postnatal care to discuss with your care team.",
    "یادداشت شخصی من": "My personal note",
    "دوست دارم تیم مراقبت چه چیزهایی درباره من بداند؟": "What would I like my care team to know about me?",
    "یادآوری مهم": "An important reminder",
    "این چک‌لیست جایگزین راهنمایی پزشکی نیست. اگر حرکت جنین کمتر یا متفاوت از الگوی معمول شد، خونریزی، خروج مایع یا نشانه نگران‌کننده دیگری داشتی، منتظر تکمیل چک‌لیست نمان و فوراً با زایشگاه یا خدمات فوریت‌های پزشکی محل زندگی‌ات تماس بگیر.": "This checklist does not replace medical advice. If your baby’s movements become reduced or different from usual, you have bleeding, fluid leakage, or another worrying symptom, do not wait to finish the checklist. Contact your maternity unit or local emergency medical service immediately.",
    "گفت‌وگو با پزشک یا ماما درباره محل و شیوه مراقبت هنگام زایمان": "Discuss the place of birth and care options with your doctor or midwife",
    "نوشتن شماره تماس زایشگاه، ماما یا واحد مامایی": "Write down the phone number for your maternity unit or midwife",
    "هماهنگی رفت‌وآمد و مسیر جایگزین برای رسیدن به مرکز درمانی": "Arrange transport and an alternative route to the care facility",
    "انتخاب همراه مورد اعتماد و گفت‌وگو درباره حمایت موردنیاز": "Choose a trusted birth companion and discuss the support you may need",
    "آماده‌کردن مدارک، پرونده بارداری و نتایج آزمایش‌ها": "Prepare your documents, pregnancy records, and test results",
    "آماده‌کردن وسایل موردنیاز مادر و نوزاد طبق راهنمای زایشگاه": "Pack the items needed for you and your baby according to your maternity unit’s guidance",
    "پرسیدن درباره تماس پوست‌به‌پوست و شروع تغذیه نوزاد، در صورت امکان": "Ask about skin-to-skin contact and starting infant feeding, when possible",
    "هماهنگی کمک و استراحت مادر در روزهای پس از تولد": "Arrange support and rest for the mother in the days after birth",
    "وضعیت چک‌لیست در همین دستگاه ذخیره شد.": "Your checklist progress has been saved on this device.",
    "ذخیره‌سازی در دسترس نیست؛ وضعیت چک‌لیست را پیش از بستن صفحه یادداشت کن.": "Saving is unavailable; note your checklist progress before closing the page.",
    "بازگشت به فهرست": "Back to the list",
    "ذخیره‌سازی در دسترس نیست؛ نوشته‌ات را پیش از بستن صفحه کپی کن.": "Saving is unavailable; copy your note before closing the page.",
    "راهنمای رشد جنین": "Your baby’s development guide",
    "برای این دعا فایل صوتیِ بررسی‌شده به برنامه متصل نشده است": "No verified audio file is linked for this supplication.",
    "ای صاحب شکوه و بزرگواری، ای زنده و پاینده، ای زنده‌ای که جز تو معبودی نیست.": "O Possessor of majesty and honor, O Ever-Living, O Sustainer, there is no deity but You.",
    "یک سوره را انتخاب کنید": "Select a surah",
    "توقف قرائت": "Pause recitation",
    "ادامه قرائت": "Resume recitation",
    "پخش قرآن": "Play Quran",
    "توقف قرائت قرآن": "Pause Quran recitation",
    "ادامه قرائت قرآن": "Resume Quran recitation",
    "خانه": "Home",
    "با تغییر بخش، قرائت دعا متوقف شد.": "Dua recitation stopped when you changed sections.",
    "متن و قرائت اینجا فرصتی برای انس با خداست؛ هر زمان که خواستی از آن بهره ببر.": "This text and recitation offer a moment to connect with God; return whenever you wish.",

    "ای خدای من، بلا و گرفتاری بزرگ شده، پوشیدگی آشکار گشته، پرده کنار رفته، امید بریده، زمین تنگ شده و آسمان از رحمت بازداشته است. تویی یاور و پناه؛ شکایت به سوی توست و در سختی و آسایش بر تو تکیه می‌شود.\n\nخدایا، بر محمد و خاندان محمد، صاحبان امر که اطاعتشان را بر ما واجب کردی و مقامشان را به ما شناساندی، درود فرست؛ و به حق آنان، گشایشی فوری و نزدیک، به اندازه چشم برهم‌زدن یا نزدیک‌تر، برای ما فراهم کن.\n\nای محمد، ای علی، مرا کفایت کنید، زیرا شما دو تن کفایت‌کننده‌اید؛ و یاری‌ام کنید، زیرا شما دو تن یاورید. ای مولای ما، ای صاحب زمان، فریادرسی! فریادرسی! فریادرسی! به دادم برس، به دادم برس، به دادم برس؛ همین اکنون، همین اکنون، همین اکنون؛ شتاب، شتاب، شتاب، ای مهربان‌ترین مهربانان، به حق محمد و خاندان پاکش.": "O my God, the affliction has grown great, what was concealed has become manifest, the veil has been lifted, hope has dwindled, the earth has become constricted, and the sky has withheld its mercy. You are our helper and refuge; to You we turn in complaint, and upon You we rely in hardship and ease.\\n\\nO Allah, bless Muhammad and the family of Muhammad, the authorities whose obedience You have made incumbent upon us and whose station You have made known to us. By their right, grant us swift and near relief, as quickly as the blink of an eye or even sooner.\\n\\nO Muhammad, O Ali, suffice me, for you are sufficient; help me, for you are helpers. O our master, O Master of the Age: help, help, help! Come to my aid, come to my aid, come to my aid—now, now, now! Hasten, hasten, hasten, O Most Merciful of the merciful, for the sake of Muhammad and his pure family.",
    "متن کامل دعا": "Complete supplication",
    "بخش عربی، متن کامل یا گزیده آغازین دعا و زیارت را نمایش می‌دهد.": "The Arabic section displays either the complete text or an opening excerpt of a supplication or ziyarat.",

    "خدایا، ای پروردگار نور بزرگ، پروردگار کرسی بلند، پروردگار دریای جوشان، فرودآورنده تورات و انجیل و زبور، پروردگار سایه و گرمای آفتاب، نازل‌کننده قرآن بزرگ و پروردگار فرشتگان مقرب و پیامبران و فرستادگان. خدایا، از تو درخواست می‌کنم به ذات کریمت، به نور چهره نورانی‌ات و فرمانروایی دیرینه‌ات. ای زنده و پاینده، از تو می‌خواهم به نامت که آسمان‌ها و زمین‌ها به آن روشن شدند و به نامت که پیشینیان و پسینیان به آن سامان می‌یابند؛ ای زنده پیش از هر زنده، ای زنده پس از هر زنده، ای زنده آن‌گاه که هیچ زنده‌ای نبود؛ ای زنده‌کننده مردگان و میراننده زندگان؛ ای زنده‌ای که معبودی جز تو نیست.\n\nخدایا، سلام و درود همه مردان و زنان باایمان در شرق و غرب زمین، دشت‌ها و کوه‌ها، خشکی‌ها و دریاهای آن، و نیز درودهای من و پدر و مادرم را، به اندازه سنگینی عرش خدا و شمار کلمات او و آنچه دانشش برشمرده و کتابش دربرگرفته است، به مولایمان امام هدایتگر و هدایت‌شده، قیام‌کننده به فرمانت برسان؛ درود خدا بر او و پدران پاکش. خدایا، در بامداد امروز و تا زمانی که زنده‌ام، عهد و پیمان و بیعتی را با او بر عهده خود تازه می‌کنم؛ پیمانی که هرگز از آن روی‌گردان و جدا نشوم. خدایا، مرا از یاران و یاوران و دفاع‌کنندگان از او قرار ده؛ از شتابندگان به سوی او در برآوردن نیازهایش، حمایت‌کنندگان و پیشگامان در خواسته‌اش و شهیدان در پیشگاهش. خدایا، اگر مرگی که بر بندگانت حتمی و قطعی قرار داده‌ای میان من و او جدایی انداخت،\n\nمرا از قبرم بیرون آور، در حالی که کفنم را به کمر بسته، شمشیرم را از نیام برکشیده و نیزه‌ام را آماده داشته باشم و دعوت آن دعوت‌کننده را در شهر و بیابان پاسخ گویم. خدایا، آن چهره هدایتگر و پیشانی ستوده را به من بنمایان؛ دیدگانم را با نگاهی به او روشن کن؛ در گشایش کارش شتاب فرما، بیرون آمدنش را آسان و راهش را گسترده کن، مرا در مسیر روشن او قرار ده، فرمانش را نافذ و پشتش را استوار گردان. خدایا، به دست او سرزمین‌هایت را آباد و بندگانت را زنده کن؛ زیرا تو فرموده‌ای و سخنت حق است که فساد در خشکی و دریا به سبب دستاوردهای مردم آشکار شده است. پس خدایا، ولیّ خود و فرزند دختر پیامبرت را که هم‌نام فرستاده توست برای ما آشکار ساز،\n\nتا با هیچ باطلی روبه‌رو نشود مگر آنکه آن را درهم شکند و حق را پابرجا و استوار سازد. خدایا، او را پناهگاه بندگان ستمدیده‌ات و یاور کسی قرار ده که جز تو یاوری ندارد؛ احیاکننده احکام تعطیل‌شده کتابت و استوارکننده نشانه‌های دین و سنت‌های پیامبرت قرار ده؛ و او را از کسانی بدار که از گزند متجاوزان محفوظ می‌داری. خدایا، پیامبرت محمد و پیروان دعوتش را با دیدار او شادمان کن و بر درماندگی ما پس از او رحم آور. خدایا، این اندوه را با حضور او از این امت برطرف کن و در ظهورش برای ما شتاب فرما؛ دیگران آن را دور می‌بینند و ما نزدیک می‌دانیم. به رحمتت، ای مهربان‌ترین مهربانان.\n\nشتاب، شتاب؛ ای مولای من، ای صاحب‌الزمان.": "O Allah, Lord of the Great Light, the lofty Throne, the surging sea, the One who sent down the Torah, Gospel, and Psalms, Lord of shade and heat, Sender of the Great Quran, and Lord of the angels brought near, the prophets, and the messengers. O Allah, I ask You by Your noble essence, by the light of Your radiant countenance, and by Your eternal dominion. O Ever-Living, O Sustainer, I ask You by Your Name through which the heavens and earth were illuminated and by which the first and the last are set right. O Living One before every living being, after every living being, and when no living being remains; Giver of life to the dead and Bringer of death to the living; O Ever-Living, there is no deity but You.\n\nO Allah, convey to our master, the guiding and rightly guided Imam who rises by Your command, the blessings of all believing men and women throughout the east and west of the earth, its plains and mountains, its land and sea, and my blessings and those of my parents—blessings as weighty as Your Throne, as numerous as Your words, and encompassing all that Your knowledge and Book contain. O Allah, this morning and for all the days I live, I renew my covenant, pledge, and allegiance to him, which I shall never turn away from or abandon. O Allah, make me one of his supporters, helpers, defenders, those who hasten to fulfill his needs, protect him, follow his will, and are martyred before him. O Allah, if the death You have decreed for Your servants comes between me and him,\n\nBring me forth from my grave, wrapped in my shroud, sword drawn and spear ready, answering the caller’s invitation in town and countryside. O Allah, let me behold his guided appearance and praised countenance; brighten my eyes with a glance at him. Hasten his relief, ease his emergence, widen his path, guide me along his way, make his command effective, and strengthen his support. O Allah, bring prosperity to Your lands through him and give life to Your servants through him. You have said—and Your word is truth—that corruption has appeared on land and sea because of what people’s hands have earned. So reveal to us Your representative, the son of Your Prophet’s daughter, who bears the name of Your Messenger,\n\nso that whenever he encounters falsehood he tears it apart and establishes the truth. O Allah, make him a refuge for Your oppressed servants and a helper for those who have no helper besides You; let him revive the neglected rulings of Your Book and uphold the signs of Your religion and the practices of Your Prophet. Protect him from the aggression of wrongdoers. O Allah, gladden Your Prophet Muhammad and those who follow his call through the sight of him, and have mercy on our helplessness after him. O Allah, remove this distress from this community through his presence and hasten his appearance for us. Others see it as distant, while we see it as near, by Your mercy, O Most Merciful of the merciful.\n\nHasten, hasten, O my master, O Master of the Age.",

    "متن کامل و ترجمه فارسی ثبت‌شده؛ مقابله نهایی با نسخه مرجع انجام نشده": "Complete text and Persian translation are included; final comparison with the reference edition is pending.",
    "گزیده متن؛ نیازمند تکمیل و تطبیق منبع": "Text excerpt; completion and source verification are still needed.",,
    "ش": "Sat",
    "ی": "Sun",
    "د": "Mon",
    "س": "Tue",
    "چ": "Wed",
    "پ": "Thu",
    "ج": "Fri",
    "ماه قبل": "Previous month",
    "ماه بعد": "Next month",
    "روزهای ماه": "Days of month",
    "ماه جاری": "Current month",
    "تقویم روزانه بارداری": "Daily pregnancy calendar",
    "امروز": "Today",
    "روزهای بارداری": "Pregnancy days",
    "روز دارای خاطره": "Day with a memory",
    "برای دیدن وضعیت هر روز، آن را انتخاب کن.": "Select a day to view its status.",
    "میان‌بر ماه‌های بارداری": "Pregnancy month shortcuts"
  };

  const reverse = Object.fromEntries(
    Object.entries(translations).map(([fa, en]) => [en, fa])
  );
  let language = languageSafeGet("hamrah-madar-language") === "en" ? "en" : "fa";
  let translating = false;


  function translateValue(value) {
    const dictionary = language === "en" ? translations : reverse;
    if (dictionary[value]) return dictionary[value];
    if (language === "en") {
      let match = value.match(/^در حال پخش آیه\s*(\d+)\.\.\.$/);
      if (match) return "Playing ayah " + match[1] + "...";
      match = value.match(/^پخش آیه\s*(\d+)$/);
      if (match) return "Play ayah " + match[1];
      match = value.match(/^سوره بارگذاری شد؛\s*(\d+)\s*آیه$/);
      if (match) return "Surah loaded; " + match[1] + " verses";
      match = value.match(/^قرائت (.+) آماده پخش است\.$/);
      if (match) return "Recitation " + (translations[match[1]] || match[1]) + " is ready to play.";
    } else {
      let match = value.match(/^Playing ayah\s*(\d+)\.\.\.$/);
      if (match) return "در حال پخش آیه " + match[1] + "...";
      match = value.match(/^Play ayah\s*(\d+)$/);
      if (match) return "پخش آیه " + match[1];
      match = value.match(/^Surah loaded;\s*(\d+)\s*verses$/);
      if (match) return "سوره بارگذاری شد؛ " + match[1] + " آیه";
      match = value.match(/^Recitation (.+) is ready to play\.$/);
      if (match) return "قرائت " + (reverse[match[1]] || match[1]) + " آماده پخش است.";
    }
    return null;
  }

  // دسترسی جست‌وجوی کتابخانه به معادل فارسی و انگلیسی عنوان‌ها
  window.translateAppText = (value, targetLanguage = language) => {
    const dictionary = targetLanguage === "en" ? translations : reverse;
    return dictionary[value] || value;


  };

  function translateTextNode(node) {
    const original = node.nodeValue;
    const trimmed = original.trim();
    if (!trimmed) return;
    const translated = translateValue(trimmed);
    if (translated) {
      const leading = original.match(/^\s*/)?.[0] || "";
      const trailing = original.match(/\s*$/)?.[0] || "";
      node.nodeValue = leading + translated + trailing;
    }
  }

  function translateElement(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(translateTextNode);

    root.querySelectorAll?.("option").forEach(option => {
      translateTextNode(option.firstChild || document.createTextNode(""));
    });

    const dictionary = language === "en" ? translations : reverse;
    root.querySelectorAll?.("[placeholder], [aria-label], [title], [label], meta[name='description']").forEach(element => {
      const attributes = element.matches("meta[name='description']")
        ? ["content"]
        : ["placeholder", "aria-label", "title", "label"];
      attributes.forEach(attribute => {
        const value = element.getAttribute(attribute);
        const translated = value ? translateValue(value) : null;
        if (translated) {
          element.setAttribute(attribute, translated);
        }
      });
    });
  }

  function formatLocalizedNumbers() {
    const locale = language === "en" ? "en-US" : "fa-IR";
    document.querySelectorAll("[data-number-value]").forEach(element => {
      const value = Number(element.dataset.numberValue);
      if (Number.isFinite(value)) {
        element.textContent = new Intl.NumberFormat(locale).format(value);
      }
    });
  }

  function setLanguage(nextLanguage) {
    language = nextLanguage === "en" ? "en" : "fa";
    languageSafeSet("hamrah-madar-language", language);
    applyLanguage();
  }

  window.setHamrahLanguage = setLanguage;

  function applyLanguage() {
    translating = true;
    try {
      document.documentElement.lang = language;
      document.documentElement.dir = language === "en" ? "ltr" : "rtl";
      document.body.classList.toggle("english-ui", language === "en");
      translateElement(document.head);
      translateElement(document.body);
      const toggle = document.getElementById("languageToggle");
      if (toggle) {
        toggle.textContent = language === "en" ? "فارسی" : "English";
        toggle.setAttribute("aria-label", language === "en" ? "Switch language to Persian" : "Switch language to English");
        toggle.setAttribute("aria-pressed", language === "en" ? "true" : "false");
      }
      formatLocalizedNumbers();
      document.dispatchEvent(new CustomEvent("languagechange", { detail: { language } }));
    } finally {
      translating = false;
    }
  }

  function installToggle() {
    let button = document.getElementById("languageToggle");
    if (!button) {
      button = document.createElement("button");
      button.id = "languageToggle";
      button.type = "button";
      button.className = "language-toggle";
      document.body.appendChild(button);
    }
    if (button.dataset.languageToggleReady !== "true") {
      button.addEventListener("click", () => {
        setLanguage(language === "fa" ? "en" : "fa");
      });
      button.dataset.languageToggleReady = "true";
    }
    applyLanguage();
  }

  const observer = new MutationObserver(records => {
    if (translating || language !== "en") return;
    translating = true;
    records.forEach(record => {
      if (record.type === "characterData") {
        translateTextNode(record.target);
        return;
      }
      record.addedNodes.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
        else if (node.nodeType === Node.ELEMENT_NODE) translateElement(node);
      });
    });
    translating = false;
  });

  document.addEventListener("DOMContentLoaded", () => {
    installToggle();
    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
  });
  if (document.readyState !== "loading") {
    installToggle();
    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
  }
})();
