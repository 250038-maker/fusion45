(function () {
  // Tekshirilgan interyer rasmlari to'plami (har bir kvartiraga 3 tadan turli rakurs biriktiriladi)
  const PHOTO_BANK = {
    living: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=800&q=80"
    ],
    bedroom: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&w=800&q=80"
    ],
    kitchen: [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&q=80"
    ]
  };

  // 40 ta Toshkent ijara kvartirasi bazasi
  const RAW_LISTINGS = [
    // MIROBOD (8 ta)
    { district: "Mirobod", street: "Taras Shevchenko ko‘chasi, 21", metro: "Ming O‘rik metro (4 daqiqa)", price: 900, rooms: 3, area: 96, floor: "5/9", furniture: "To‘liq mebelli", repair: "Yevrota’mir", deposit: "$450", isNew: true, desc: "Shahar markazidagi g‘ishtli uyda joylashgan keng 3 xonali kvartira. Barcha xonalar alohida, ikki tomonlama derazalar va shinam balkon mavjud.", amenities: ["Wi-Fi 100 Mbit/s", "2 ta konditsioner", "Kir yuvish mashinasi", "Idish yuvish mashinasi", "Avtoturargoh", "Lift"] },
    { district: "Mirobod", street: "Nukus ko‘chasi, 44", metro: "Oybek metro (5 daqiqa)", price: 650, rooms: 2, area: 66, floor: "4/9", furniture: "To‘liq mebelli", repair: "Zamonaviy ta’mir", deposit: "$325", isNew: true, desc: "Oybek metrosi yaqinidagi yorug‘ va ozoda kvartira. Oshxonada zamonaviy pech, muzlatkich va mikroto‘lqinli pech o‘rnatilgan.", amenities: ["Wi-Fi", "Konditsioner", "Kir yuvish mashinasi", "Smart TV", "Balkon"] },
    { district: "Mirobod", street: "Afrosiyob ko‘chasi, 12", metro: "Kosmonavtlar metro (6 daqiqa)", price: 1100, rooms: 4, area: 124, floor: "7/10", furniture: "To‘liq mebelli", repair: "Dizaynerlik ta’miri", deposit: "$1100", isNew: true, desc: "Katta oila uchun mo‘ljallangan premium toifadagi 4 xonali kvartira. Ikkita sanuzel, kiyinish xonasi va qo‘riqlanadigan hovli.", amenities: ["Qo‘riqlanadigan hovli", "2 ta sanuzel", "3 ta konditsioner", "Wi-Fi", "Yer osti parkovka", "Lift"] },
    { district: "Mirobod", street: "Farg‘ona yo‘li ko‘chasi, 15", metro: "Toshkent metro (8 daqiqa)", price: 480, rooms: 2, area: 56, floor: "3/5", furniture: "Qisman mebelli", repair: "O‘rtacha ta’mir", deposit: "$240", isNew: false, desc: "Tinch va yashil hovliga qaragan 2 xonali kvartira. Zarur oshxona jihozlari va shkaf-kupe bor, o‘z mebelingiz bilan kirish uchun qulay.", amenities: ["Oshxona mebeli", "Muzlatkich", "Kir yuvish mashinasi", "Tinch hovli"] },
    { district: "Mirobod", street: "Shahrisabz ko‘chasi, 30", metro: "Ming O‘rik metro (3 daqiqa)", price: 750, rooms: 2, area: 72, floor: "6/9", furniture: "To‘liq mebelli", repair: "Yevrota’mir", deposit: "$375", isNew: false, desc: "Biznes markazlar va kafelarga piyoda masofada joylashgan studiya-mehmonxonali 2 xonali kvartira.", amenities: ["Wi-Fi", "Konditsioner", "Smart TV", "Kir yuvish mashinasi", "Domofon"] },
    { district: "Mirobod", street: "Fidokor ko‘chasi, 8", metro: "Oybek metro (7 daqiqa)", price: 550, rooms: 1, area: 46, floor: "2/9", furniture: "To‘liq mebelli", repair: "Zamonaviy ta’mir", deposit: "$275", isNew: false, desc: "Bir kishi yoki yosh juftlik uchun juda qulay 1 xonali kvartira. Issiq pol va avtonom isitish tizimi o‘rnatilgan.", amenities: ["Avtonom isitish", "Wi-Fi", "Konditsioner", "Kir yuvish mashinasi"] },
    { district: "Mirobod", street: "Moskva ko‘chasi, 19", metro: "Toshkent metro (6 daqiqa)", price: 600, rooms: 2, area: 62, floor: "5/9", furniture: "Mebelsiz", repair: "Yangi ta’mir", deposit: "$300", isNew: false, desc: "Ta’mirdan yangi chiqqan bo‘sh kvartira. Uzoq muddatga o‘z mebeli bilan ko‘chib kiradigan ijarachilar uchun ayni muddao.", amenities: ["Yangi ta’mir", "Oshxona garnituri", "Gaz plita", "Lift", "Balkon"] },
    { district: "Mirobod", street: "Said Baraka ko‘chasi, 5", metro: "Oybek metro (4 daqiqa)", price: 820, rooms: 3, area: 88, floor: "4/7", furniture: "To‘liq mebelli", repair: "Yevrota’mir", deposit: "$410", isNew: false, desc: "G‘ishtli uyda joylashgan issiq va shinam 3 xonali xonadon. Yaqinida maktab, bog‘cha va supermarketlar mavjud.", amenities: ["Wi-Fi", "2 ta konditsioner", "Kir yuvish mashinasi", "Muzlatkich", "Balkon"] },

    // YUNUSOBOD (9 ta)
    { district: "Yunusobod", street: "Amir Temur shoh ko‘chasi, 88", metro: "Minor metro (3 daqiqa)", price: 680, rooms: 2, area: 68, floor: "4/9", furniture: "To‘liq mebelli", repair: "Yevrota’mir", deposit: "$340", isNew: true, desc: "Minor metrosi ro‘parasidagi yangi ta’mirlangan kvartira. Derazadan shahar manzarasi ko‘rinadi, barcha texnika yangi.", amenities: ["Wi-Fi", "Konditsioner", "Smart TV", "Kir yuvish mashinasi", "Lift"] },
    { district: "Yunusobod", street: "Bog‘ishamol ko‘chasi, 54", metro: "Bodomzor metro (5 daqiqa)", price: 950, rooms: 4, area: 118, floor: "8/10", furniture: "To‘liq mebelli", repair: "Dizaynerlik ta’miri", deposit: "$950", isNew: true, desc: "Yangi qurilgan turar-joy majmuasidagi keng 4 xonali xonadon. Yopiq hovli, bolalar maydonchasi va 24/7 kuzatuv mavjud.", amenities: ["Yopiq hovli", "2 ta sanuzel", "3 ta konditsioner", "Wi-Fi", "Idish yuvish mashinasi", "Lift"] },
    { district: "Yunusobod", street: "Yunusobod 4-mavze, 18-uy", metro: "Turkiston metro (7 daqiqa)", price: 450, rooms: 2, area: 58, floor: "2/4", furniture: "To‘liq mebelli", repair: "Yaxshi ta’mir", deposit: "$225", isNew: false, desc: "Sokin mahallada joylashgan 2 xonali kvartira. Hovlida daraxtlar ko‘p, mashina qo‘yish uchun joy yetarli.", amenities: ["Wi-Fi", "Konditsioner", "Kir yuvish mashinasi", "Muzlatkich", "Balkon"] },
    { district: "Yunusobod", street: "Chinobod ko‘chasi, 10", metro: "Shahriston metro (6 daqiqa)", price: 580, rooms: 2, area: 65, floor: "6/9", furniture: "To‘liq mebelli", repair: "Zamonaviy ta’mir", deposit: "$290", isNew: false, desc: "Shahriston metrosiga yaqin yangi uyda joylashgan kvartira. Keng oshxona va yorug‘ mehmonxona.", amenities: ["Avtonom isitish", "Wi-Fi", "Konditsioner", "Kir yuvish mashinasi", "Lift"] },
    { district: "Yunusobod", street: "Yunusobod 11-mavze, 32-uy", metro: "Yunusobod metro (4 daqiqa)", price: 400, rooms: 1, area: 42, floor: "5/9", furniture: "To‘liq mebelli", repair: "Yaxshi ta’mir", deposit: "$200", isNew: false, desc: "Metro va Mega Planet savdo markaziga piyoda 4 daqiqalik yo‘l. Barcha maishiy texnika soz holatda.", amenities: ["Wi-Fi", "Konditsioner", "Kir yuvish mashinasi", "Muzlatkich"] },
    { district: "Yunusobod", street: "Osiyo ko‘chasi, 16", metro: "Minor metro (6 daqiqa)", price: 780, rooms: 3, area: 86, floor: "3/9", furniture: "To‘liq mebelli", repair: "Yevrota’mir", deposit: "$390", isNew: false, desc: "Markazga yaqin, keng va shinam 3 xonali kvartira. Ikkita yotoqxona va katta zal alohida joylashgan.", amenities: ["Wi-Fi", "2 ta konditsioner", "Kir yuvish mashinasi", "Smart TV", "Balkon"] },
    { district: "Yunusobod", street: "Yunusobod 7-mavze, 9-uy", metro: "Turkiston metro (9 daqiqa)", price: 370, rooms: 2, area: 54, floor: "4/4", furniture: "Qisman mebelli", repair: "O‘rtacha ta’mir", deposit: "$185", isNew: false, desc: "Hamyonbop narxdagi 2 xonali kvartira. Oshxona mebeli, gaz plita va shkaf mavjud.", amenities: ["Oshxona mebeli", "Gaz plita", "Balkon", "Tinch mahalla"] },
    { district: "Yunusobod", street: "Ahmad Donish ko‘chasi, 47", metro: "Yunusobod metro (5 daqiqa)", price: 520, rooms: 2, area: 64, floor: "7/9", furniture: "Mebelsiz", repair: "Yangi ta’mir", deposit: "$260", isNew: false, desc: "Yangi qurilgan uydagi bo‘sh 2 xonali kvartira. Uzoq muddatli oilaviy ijarachilar uchun mo‘ljallangan.", amenities: ["Yangi ta’mir", "Avtonom isitish", "Lift", "Domofon"] },
    { district: "Yunusobod", street: "Niyozbek yo‘li, 28", metro: "Bodomzor metro (7 daqiqa)", price: 860, rooms: 3, area: 94, floor: "5/8", furniture: "To‘liq mebelli", repair: "Yevrota’mir", deposit: "$430", isNew: true, desc: "Bodomzor va moliya instituti yaqinidagi shinam xonadon. To‘liq jihozlangan, darhol ko‘chib kirishga tayyor.", amenities: ["Wi-Fi", "2 ta konditsioner", "Idish yuvish mashinasi", "Kir yuvish mashinasi", "Avtoturargoh"] },

    // CHILONZOR (9 ta)
    { district: "Chilonzor", street: "Muqimiy ko‘chasi, 142", metro: "Novza metro (3 daqiqa)", price: 500, rooms: 2, area: 58, floor: "3/5", furniture: "To‘liq mebelli", repair: "Zamonaviy ta’mir", deposit: "$250", isNew: true, desc: "Novza metrosi yonidagi g‘ishtli uyda joylashgan 2 xonali kvartira. Qishda juda issiq, yozda salqin.", amenities: ["Wi-Fi", "Konditsioner", "Kir yuvish mashinasi", "Smart TV", "Balkon"] },
    { district: "Chilonzor", street: "Bunyodkor shoh ko‘chasi, 52", metro: "Mirzo Ulug‘bek metro (2 daqiqa)", price: 430, rooms: 1, area: 44, floor: "2/9", furniture: "To‘liq mebelli", repair: "Yevrota’mir", deposit: "$215", isNew: true, desc: "Metro bekatidan chiqishingiz bilan 2 daqiqalik masofada. Yangi mebel va zamonaviy oshxona texnikasi o‘rnatilgan.", amenities: ["Wi-Fi", "Konditsioner", "Kir yuvish mashinasi", "Muzlatkich", "Lift"] },
    { district: "Chilonzor", street: "Chilonzor 6-mavze, 24-uy", metro: "Mirzo Ulug‘bek metro (8 daqiqa)", price: 380, rooms: 2, area: 52, floor: "1/4", furniture: "To‘liq mebelli", repair: "Yaxshi ta’mir", deposit: "$190", isNew: false, desc: "Birinchi qavatda joylashgan, alohida kichik bog‘chali qulay kvartira. Bolali oilalar uchun juda mos.", amenities: ["Wi-Fi", "Kir yuvish mashinasi", "Muzlatkich", "Konditsioner"] },
    { district: "Chilonzor", street: "Qatortol ko‘chasi, 60", metro: "Chilonzor metro (9 daqiqa)", price: 550, rooms: 3, area: 74, floor: "4/5", furniture: "To‘liq mebelli", repair: "Yaxshi ta’mir", deposit: "$275", isNew: false, desc: "Keng 3 xonali oilaviy kvartira. Yaqin atrofda bozor, maktablar va poliklinika joylashgan.", amenities: ["Wi-Fi", "Konditsioner", "Kir yuvish mashinasi", "2 ta balkon", "Muzlatkich"] },
    { district: "Chilonzor", street: "Chilonzor 19-mavze, 11-uy", metro: "Olmazor metro (7 daqiqa)", price: 340, rooms: 1, area: 38, floor: "4/4", furniture: "Qisman mebelli", repair: "O‘rtacha ta’mir", deposit: "$170", isNew: false, desc: "Toza va sarishta 1 xonali kvartira. Zarur oshxona jihozlari va divan bor.", amenities: ["Oshxona mebeli", "Muzlatkich", "Gaz plita", "Balkon"] },
    { district: "Chilonzor", street: "Lutfiy ko‘chasi, 33", metro: "Mirzo Ulug‘bek metro (10 daqiqa)", price: 620, rooms: 3, area: 80, floor: "6/9", furniture: "To‘liq mebelli", repair: "Zamonaviy ta’mir", deposit: "$310", isNew: false, desc: "Lutfiy ko‘chasidagi 9 qavatli uyda joylashgan yorug‘ 3 xonali xonadon. Lift doimiy ishlaydi.", amenities: ["Wi-Fi", "2 ta konditsioner", "Kir yuvish mashinasi", "Smart TV", "Lift"] },
    { district: "Chilonzor", street: "Arnasoy ko‘chasi, 18", metro: "Novza metro (6 daqiqa)", price: 720, rooms: 3, area: 88, floor: "5/9", furniture: "To‘liq mebelli", repair: "Yevrota’mir", deposit: "$360", isNew: true, desc: "Yangi turar-joy majmuasidagi keng va zamonaviy kvartira. Yopiq hovli va bolalar maydonchasi bor.", amenities: ["Yopiq hovli", "Wi-Fi", "2 ta konditsioner", "Kir yuvish mashinasi", "Lift"] },
    { district: "Chilonzor", street: "Chilonzor 9-mavze, 41-uy", metro: "Chilonzor metro (6 daqiqa)", price: 410, rooms: 2, area: 54, floor: "3/4", furniture: "Mebelsiz", repair: "Yaxshi ta’mir", deposit: "$205", isNew: false, desc: "Bo‘sh 2 xonali kvartira, devorlari yangilangan va derazalari plastik romlarga almashtirilgan.", amenities: ["Plastik romlar", "Oshxona mebeli", "Balkon", "Tinch hovli"] },
    { district: "Chilonzor", street: "Cho‘ponota ko‘chasi, 27", metro: "Mirzo Ulug‘bek metro (5 daqiqa)", price: 470, rooms: 2, area: 56, floor: "2/5", furniture: "To‘liq mebelli", repair: "Yaxshi ta’mir", deposit: "$235", isNew: false, desc: "Transport qatnovi qulay joyda joylashgan 2 xonali kvartira. Hamma mebel va texnika ishchi holatda.", amenities: ["Wi-Fi", "Konditsioner", "Kir yuvish mashinasi", "Muzlatkich"] },

    // YAKKASAROY (8 ta)
    { district: "Yakkasaroy", street: "Shota Rustaveli ko‘chasi, 45", metro: "Oybek metro (10 daqiqa)", price: 760, rooms: 3, area: 85, floor: "6/9", furniture: "To‘liq mebelli", repair: "Yevrota’mir", deposit: "$380", isNew: true, desc: "Shota Rustaveli ko‘chasidagi nufuzli g‘ishtli uyda joylashgan 3 xonali kvartira. Keng balkon va shinam interyer.", amenities: ["Wi-Fi", "2 ta konditsioner", "Kir yuvish mashinasi", "Smart TV", "Lift"] },
    { district: "Yakkasaroy", street: "Bobur ko‘chasi, 67", metro: "Milliy bog‘ metro (9 daqiqa)", price: 540, rooms: 1, area: 48, floor: "5/9", furniture: "To‘liq mebelli", repair: "Zamonaviy ta’mir", deposit: "$270", isNew: false, desc: "Aeroport va markazga qulay yo‘nalishdagi 1 xonali keng kvartira. To‘liq mebel va texnika bilan.", amenities: ["Wi-Fi", "Konditsioner", "Kir yuvish mashinasi", "Muzlatkich", "Lift"] },
    { district: "Yakkasaroy", street: "Nukus ko‘chasi, 88", metro: "Oybek metro (8 daqiqa)", price: 890, rooms: 3, area: 98, floor: "7/12", furniture: "To‘liq mebelli", repair: "Dizaynerlik ta’miri", deposit: "$890", isNew: true, desc: "Yangi biznes-klass majmuadagi zamonaviy kvartira. Yer osti avtoturargohi va qo‘riqlash xizmati mavjud.", amenities: ["Yer osti parkovka", "2 ta sanuzel", "Wi-Fi", "3 ta konditsioner", "Idish yuvish mashinasi"] },
    { district: "Yakkasaroy", street: "Kichik Beshyog‘och ko‘chasi, 14", metro: "Kosmonavtlar metro (8 daqiqa)", price: 620, rooms: 2, area: 64, floor: "3/5", furniture: "To‘liq mebelli", repair: "Yaxshi ta’mir", deposit: "$310", isNew: false, desc: "Sokin va daraxtzor ko‘chada joylashgan 2 xonali kvartira. Mehmonxona va yotoqxona keng.", amenities: ["Wi-Fi", "Konditsioner", "Kir yuvish mashinasi", "Balkon"] },
    { district: "Yakkasaroy", street: "Usmon Nosir ko‘chasi, 53", metro: "Novza metro (11 daqiqa)", price: 490, rooms: 2, area: 60, floor: "4/9", furniture: "Qisman mebelli", repair: "Yaxshi ta’mir", deposit: "$245", isNew: false, desc: "Yorug‘ va keng 2 xonali kvartira. Oshxona jihozlari, muzlatkich va kir yuvish mashinasi mavjud.", amenities: ["Oshxona jihozlari", "Kir yuvish mashinasi", "Muzlatkich", "Lift"] },
    { district: "Yakkasaroy", street: "Rakat mahallasi, 22-uy", metro: "Kosmonavtlar metro (12 daqiqa)", price: 980, rooms: 4, area: 115, floor: "4/7", furniture: "To‘liq mebelli", repair: "Yevrota’mir", deposit: "$490", isNew: false, desc: "Rakat hududidagi kam qavatli elit uyda joylashgan 4 xonali xonadon. Oila uchun barcha sharoitlar bor.", amenities: ["Yopiq hovli", "2 ta sanuzel", "Wi-Fi", "3 ta konditsioner", "Avtoturargoh"] },
    { district: "Yakkasaroy", street: "Askiya ko‘chasi, 31", metro: "Novza metro (10 daqiqa)", price: 560, rooms: 2, area: 62, floor: "2/5", furniture: "Mebelsiz", repair: "Yangi ta’mir", deposit: "$280", isNew: false, desc: "Askiya bozori yaqinidagi yangi ta’mirlangan bo‘sh kvartira. Uzoq muddatga ijaraga beriladi.", amenities: ["Yangi ta’mir", "Oshxona mebeli", "Balkon", "Tinch hovli"] },
    { district: "Yakkasaroy", street: "Muqimiy ko‘chasi, 19", metro: "Novza metro (7 daqiqa)", price: 670, rooms: 2, area: 68, floor: "5/9", furniture: "To‘liq mebelli", repair: "Yevrota’mir", deposit: "$335", isNew: false, desc: "Zamonaviy uslubda jihozlangan 2 xonali kvartira. Barcha xonalar yorug‘ va shinam.", amenities: ["Wi-Fi", "Konditsioner", "Smart TV", "Kir yuvish mashinasi", "Lift"] },

    // SERGELI (6 ta)
    { district: "Sergeli", street: "Yangi Sergeli ko‘chasi, 25", metro: "5-bekat metro (4 daqiqa)", price: 360, rooms: 2, area: 62, floor: "7/12", furniture: "To‘liq mebelli", repair: "Zamonaviy ta’mir", deposit: "$180", isNew: true, desc: "Yer usti metrosining 5-bekatiga yaqin yangi ko‘p qavatli uyda joylashgan 2 xonali kvartira.", amenities: ["Wi-Fi", "Konditsioner", "Kir yuvish mashinasi", "Muzlatkich", "2 ta lift"] },
    { district: "Sergeli", street: "Sergeli 6-mavze, 14-uy", metro: "3-bekat metro (5 daqiqa)", price: 300, rooms: 1, area: 40, floor: "4/9", furniture: "To‘liq mebelli", repair: "Yaxshi ta’mir", deposit: "$150", isNew: false, desc: "Metrodan 5 daqiqalik piyoda yo‘lda joylashgan toza va hamyonbop 1 xonali kvartira.", amenities: ["Wi-Fi", "Kir yuvish mashinasi", "Muzlatkich", "Lift"] },
    { district: "Sergeli", street: "Qipchoq ko‘chasi, 48", metro: "4-bekat metro (6 daqiqa)", price: 430, rooms: 3, area: 78, floor: "6/9", furniture: "Qisman mebelli", repair: "Zamonaviy ta’mir", deposit: "$215", isNew: false, desc: "Katta oila uchun keng va arzon 3 xonali kvartira. Yangi uyda joylashgan, isitish tizimi a’lo darajada.", amenities: ["Avtonom isitish", "Oshxona mebeli", "Gaz plita", "Lift", "Bolalar maydonchasi"] },
    { district: "Sergeli", street: "Lutfikor ko‘chasi, 11", metro: "2-bekat metro (7 daqiqa)", price: 340, rooms: 2, area: 58, floor: "3/9", furniture: "Mebelsiz", repair: "Yangi ta’mir", deposit: "$170", isNew: false, desc: "Yangi topshirilgan uydagi bo‘sh 2 xonali kvartira. Uzoq muddatga o‘z mebeli bilan yashovchilar uchun.", amenities: ["Yangi ta’mir", "Avtonom isitish", "Lift", "Avtoturargoh"] },
    { district: "Sergeli", street: "Sergeli 8-mavze, 39-uy", metro: "5-bekat metro (6 daqiqa)", price: 410, rooms: 2, area: 64, floor: "5/12", furniture: "To‘liq mebelli", repair: "Yevrota’mir", deposit: "$205", isNew: true, desc: "Yangi ta’mirdan chiqqan va yangi mebellar bilan jihozlangan 2 xonali xonadon. Hech kim yashamagan.", amenities: ["Yangi mebel", "Wi-Fi", "Konditsioner", "Kir yuvish mashinasi", "Lift"] },
    { district: "Sergeli", street: "Mirzo Tursunzoda ko‘chasi, 17", metro: "3-bekat metro (8 daqiqa)", price: 480, rooms: 3, area: 82, floor: "8/12", furniture: "To‘liq mebelli", repair: "Zamonaviy ta’mir", deposit: "$240", isNew: false, desc: "Barcha qulayliklarga ega 3 xonali kvartira. Yaqinida maktab, bog‘cha va yirik savdo majmuasi bor.", amenities: ["Wi-Fi", "Konditsioner", "Kir yuvish mashinasi", "Smart TV", "Lift"] }
  ];

  // Har bir kvartiraga ID va 3 tadan rasm (Mehmonxona, Yotoqxona, Oshxona) biriktiramiz
  const APARTMENTS = RAW_LISTINGS.map((item, idx) => {
    const id = idx + 1;
    return {
      ...item,
      id,
      createdOrder: RAW_LISTINGS.length - idx,
      photos: [
        {
          url: PHOTO_BANK.living[idx % PHOTO_BANK.living.length],
          label: "Mehmonxona"
        },
        {
          url: PHOTO_BANK.bedroom[(idx * 2 + 1) % PHOTO_BANK.bedroom.length],
          label: "Yotoqxona"
        },
        {
          url: PHOTO_BANK.kitchen[(idx * 3 + 2) % PHOTO_BANK.kitchen.length],
          label: "Oshxona"
        }
      ]
    };
  });

  const DISTRICTS = ["Chilonzor", "Yunusobod", "Mirobod", "Yakkasaroy", "Sergeli"];
  const PAGE_SIZE = 12;

  // Xotirada saqlanadigan holat (localStorage ishlatilmaydi)
  const state = {
    district: "all",
    rooms: "all",
    maxPrice: "",
    furniture: "all",
    sort: "newest",
    favoritesOnly: false,
    favorites: new Set(),
    slideIndex: {}, // Har bir kvartira kartochkasidagi joriy rasm indeksi (0, 1, 2)
    visibleCount: PAGE_SIZE
  };

  const listingsGrid = document.getElementById("listings-grid");
  const districtsList = document.getElementById("districts-list");
  const resultsSummary = document.getElementById("results-summary");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const favCountEl = document.getElementById("fav-count");
  const toggleFavBtn = document.getElementById("toggle-favorites-only");
  const sortSelect = document.getElementById("sort-select");
  const loadMoreWrap = document.getElementById("load-more-wrap");
  const loadMoreBtn = document.getElementById("load-more-btn");

  const heroForm = document.getElementById("hero-search-form");
  const districtSelect = document.getElementById("filter-district");
  const roomsSelect = document.getElementById("filter-rooms");
  const maxPriceInput = document.getElementById("filter-max-price");
  const furnitureSelect = document.getElementById("filter-furniture");

  const themeToggle = document.getElementById("theme-toggle");
  const bookingDialog = document.getElementById("booking-dialog");
  const modalDistrictTag = document.getElementById("modal-district-tag");
  const bookingTitle = document.getElementById("booking-title");
  const bookingAptLabel = document.getElementById("booking-apt-label");
  const modalActiveImg = document.getElementById("modal-active-img");
  const modalPhotoCaption = document.getElementById("modal-photo-caption");
  const modalThumbs = document.getElementById("modal-thumbs");
  const modalDetailsBox = document.getElementById("modal-details-box");
  const bookingForm = document.getElementById("booking-form");
  const bookingStatus = document.getElementById("booking-status");
  const closeBookingBtn = document.getElementById("close-booking");

  function getFilteredApartments() {
    let list = APARTMENTS.filter((apt) => {
      if (state.favoritesOnly && !state.favorites.has(apt.id)) return false;
      if (state.district !== "all" && apt.district !== state.district) return false;
      if (state.rooms !== "all") {
        if (state.rooms === "4" && apt.rooms < 4) return false;
        if (state.rooms !== "4" && apt.rooms !== Number(state.rooms)) return false;
      }
      if (state.maxPrice !== "" && Number(state.maxPrice) > 0 && apt.price > Number(state.maxPrice)) {
        return false;
      }
      if (state.furniture !== "all" && apt.furniture !== state.furniture) return false;
      return true;
    });

    if (state.sort === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    } else {
      list.sort((a, b) => b.createdOrder - a.createdOrder);
    }

    return list;
  }

  function hasActiveFilters() {
    return (
      state.district !== "all" ||
      state.rooms !== "all" ||
      state.maxPrice !== "" ||
      state.furniture !== "all" ||
      state.favoritesOnly
    );
  }

  function renderDistricts() {
    districtsList.innerHTML = DISTRICTS.map((name) => {
      const items = APARTMENTS.filter((a) => a.district === name);
      const count = items.length;
      const avg = count
        ? Math.round(items.reduce((sum, a) => sum + a.price, 0) / count)
        : 0;
      const isSelected = state.district === name;

      return `
        <button
          type="button"
          class="district-row"
          data-district="${name}"
          aria-pressed="${isSelected}"
          aria-label="${name} tumani: ${count} ta e’lon, o‘rtacha narx ${avg} dollar"
        >
          <span class="district-name">${name}</span>
          <span class="district-meta">${count} ta faol e’lon</span>
          <span class="district-avg">O‘rtacha: $${avg} / oyiga</span>
          <span class="district-arrow">${isSelected ? "Tanlangan ✓" : "Ko‘rish →"}</span>
        </button>
      `;
    }).join("");
  }

  function renderListings() {
    const filtered = getFilteredApartments();
    favCountEl.textContent = String(state.favorites.size);
    resetFiltersBtn.hidden = !hasActiveFilters();

    if (filtered.length === 0) {
      resultsSummary.textContent = "0 ta kvartira topildi";
      loadMoreWrap.hidden = true;
      listingsGrid.innerHTML = `
        <div class="empty-state">
          <h3>Tanlangan mezonlar bo‘yicha kvartira topilmadi</h3>
          <p>Narx chegarasini oshirib ko‘ring yoki barcha tumanlar ro‘yxatiga qayting.</p>
          <button class="btn-primary" type="button" id="empty-reset-btn">Barcha kvartiralarni ko‘rsatish</button>
        </div>
      `;
      const emptyReset = document.getElementById("empty-reset-btn");
      if (emptyReset) {
        emptyReset.addEventListener("click", resetAllFilters);
      }
      return;
    }

    const visibleItems = filtered.slice(0, state.visibleCount);
    const labelParts = [`Jami ${filtered.length} tadan ${visibleItems.length} tasi ko‘rsatilmoqda`];
    if (state.district !== "all") labelParts.push(`(${state.district} tumani)`);
    resultsSummary.textContent = labelParts.join(" ");

    if (visibleItems.length < filtered.length) {
      loadMoreWrap.hidden = false;
      loadMoreBtn.textContent = `Yana ko‘rsatish (yana ${filtered.length - visibleItems.length} ta kvartira)`;
    } else {
      loadMoreWrap.hidden = true;
    }

    listingsGrid.innerHTML = visibleItems
      .map((apt) => {
        const isFav = state.favorites.has(apt.id);
        const currentSlide = state.slideIndex[apt.id] || 0;
        const activePhoto = apt.photos[currentSlide];

        return `
          <article class="apt-card" data-card-id="${apt.id}">
            <div class="apt-media">
              <img
                class="apt-photo"
                src="${activePhoto.url}"
                alt="${apt.district}, ${apt.street} — ${activePhoto.label}"
                loading="lazy"
              >
              ${apt.isNew ? '<span class="badge-new">Yangi</span>' : ""}
              <button
                type="button"
                class="fav-btn"
                data-fav-id="${apt.id}"
                aria-pressed="${isFav}"
                aria-label="${apt.district}, ${apt.street} kvartirasini sevimlilarga qo‘shish"
              >
                ${isFav ? "♥" : "♡"}
              </button>

              <button
                type="button"
                class="carousel-btn carousel-prev"
                data-slide-dir="-1"
                data-apt-id="${apt.id}"
                aria-label="Oldingi rasm"
              >‹</button>
              <button
                type="button"
                class="carousel-btn carousel-next"
                data-slide-dir="1"
                data-apt-id="${apt.id}"
                aria-label="Keyingi rasm"
              >›</button>

              <div class="photo-dots" aria-label="Rasmlar ro‘yxati">
                ${apt.photos
                  .map(
                    (_, i) => `
                  <button
                    type="button"
                    class="photo-dot ${i === currentSlide ? "active" : ""}"
                    data-dot-index="${i}"
                    data-apt-id="${apt.id}"
                    aria-label="${i + 1}-rasmga o‘tish"
                  ></button>
                `
                  )
                  .join("")}
              </div>
              <span class="photo-counter">${currentSlide + 1}/3</span>
            </div>

            <div class="apt-body">
              <p class="apt-price">$${apt.price} <span>/ oyiga</span></p>
              <p class="apt-location">${apt.district}, ${apt.street}</p>
              <p class="apt-metro">🚇 ${apt.metro}</p>

              <div class="apt-specs">
                <span>${apt.rooms} xona</span>
                <span>${apt.area} m²</span>
                <span>${apt.floor} qavat</span>
                <span>${apt.furniture}</span>
              </div>

              <p class="apt-desc">${apt.desc}</p>

              <div class="apt-actions">
                <button
                  type="button"
                  class="btn-secondary"
                  data-details-id="${apt.id}"
                >
                  Batafsil
                </button>
                <button
                  type="button"
                  class="btn-primary"
                  data-book-id="${apt.id}"
                >
                  Yozilish
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function openApartmentModal(apt, focusForm) {
    const startIdx = state.slideIndex[apt.id] || 0;

    modalDistrictTag.textContent = `${apt.district} tumani • ${apt.metro}`;
    bookingTitle.textContent = `${apt.rooms} xonali kvartira — $${apt.price}/oyiga`;
    bookingAptLabel.textContent = apt.street;

    function setModalPhoto(index) {
      const photo = apt.photos[index];
      modalActiveImg.src = photo.url;
      modalActiveImg.alt = `${apt.street} — ${photo.label}`;
      modalPhotoCaption.textContent = `${photo.label} (${index + 1} / ${apt.photos.length})`;

      modalThumbs.querySelectorAll(".thumb-btn").forEach((btn, i) => {
        btn.classList.toggle("active", i === index);
      });
    }

    modalThumbs.innerHTML = apt.photos
      .map(
        (photo, i) => `
        <button type="button" class="thumb-btn ${i === startIdx ? "active" : ""}" data-thumb-idx="${i}" aria-label="${photo.label} rasmini ko‘rish">
          <img src="${photo.url}" alt="${photo.label}">
        </button>
      `
      )
      .join("");

    setModalPhoto(startIdx);

    modalThumbs.onclick = (e) => {
      const btn = e.target.closest("[data-thumb-idx]");
      if (!btn) return;
      setModalPhoto(Number(btn.dataset.thumbIdx));
    };

    modalDetailsBox.innerHTML = `
      <div class="modal-specs-grid">
        <div class="modal-spec-item">
          <span>Maydon va xonalar</span>
          <strong>${apt.rooms} xona, ${apt.area} m²</strong>
        </div>
        <div class="modal-spec-item">
          <span>Qavat</span>
          <strong>${apt.floor}</strong>
        </div>
        <div class="modal-spec-item">
          <span>Ta’mir va mebel</span>
          <strong>${apt.repair}, ${apt.furniture.toLowerCase()}</strong>
        </div>
        <div class="modal-spec-item">
          <span>Depozit</span>
          <strong>${apt.deposit}</strong>
        </div>
      </div>
      <p class="modal-description">${apt.desc}</p>
      <div class="modal-amenities">
        ${apt.amenities.map((a) => `<span class="amenity-tag">✓ ${a}</span>`).join("")}
      </div>
    `;

    bookingStatus.textContent = "";
    bookingForm.reset();

    if (typeof bookingDialog.showModal === "function") {
      bookingDialog.showModal();
      if (focusForm) {
        document.getElementById("visitor-name").focus();
      }
    }
  }

  function syncControls() {
    districtSelect.value = state.district;
    roomsSelect.value = state.rooms;
    maxPriceInput.value = state.maxPrice;
    furnitureSelect.value = state.furniture;
    sortSelect.value = state.sort;
    toggleFavBtn.setAttribute("aria-pressed", String(state.favoritesOnly));
  }

  function resetAllFilters() {
    state.district = "all";
    state.rooms = "all";
    state.maxPrice = "";
    state.furniture = "all";
    state.favoritesOnly = false;
    state.visibleCount = PAGE_SIZE;
    syncControls();
    renderDistricts();
    renderListings();
  }

  // Hero qidiruv formasi
  heroForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.district = districtSelect.value;
    state.rooms = roomsSelect.value;
    state.maxPrice = maxPriceInput.value.trim();
    state.furniture = furnitureSelect.value;
    state.favoritesOnly = false;
    state.visibleCount = PAGE_SIZE;
    syncControls();
    renderDistricts();
    renderListings();
    document.getElementById("kvartiralar").scrollIntoView({ behavior: "smooth" });
  });

  // Saralash, saqlanganlar va "Yana ko'rsatish"
  sortSelect.addEventListener("change", () => {
    state.sort = sortSelect.value;
    renderListings();
  });

  toggleFavBtn.addEventListener("click", () => {
    state.favoritesOnly = !state.favoritesOnly;
    state.visibleCount = PAGE_SIZE;
    toggleFavBtn.setAttribute("aria-pressed", String(state.favoritesOnly));
    renderListings();
  });

  loadMoreBtn.addEventListener("click", () => {
    state.visibleCount += PAGE_SIZE;
    renderListings();
  });

  resetFiltersBtn.addEventListener("click", resetAllFilters);

  // Tumanlar ro‘yxati bosilganda
  districtsList.addEventListener("click", (event) => {
    const btn = event.target.closest(".district-row");
    if (!btn) return;
    const chosen = btn.dataset.district;
    state.district = state.district === chosen ? "all" : chosen;
    state.favoritesOnly = false;
    state.visibleCount = PAGE_SIZE;
    syncControls();
    renderDistricts();
    renderListings();
    document.getElementById("kvartiralar").scrollIntoView({ behavior: "smooth" });
  });

  // Kartochka ichidagi harakatlar (rasm karuseli, sevimlilar, batafsil, yozilish)
  listingsGrid.addEventListener("click", (event) => {
    // 1. Oldingi / keyingi rasm tugmalari
    const slideBtn = event.target.closest("[data-slide-dir]");
    if (slideBtn) {
      const id = Number(slideBtn.dataset.aptId);
      const dir = Number(slideBtn.dataset.slideDir);
      const current = state.slideIndex[id] || 0;
      state.slideIndex[id] = (current + dir + 3) % 3;
      renderListings();
      return;
    }

    // 2. Rasm nuqtachalari
    const dotBtn = event.target.closest("[data-dot-index]");
    if (dotBtn) {
      const id = Number(dotBtn.dataset.aptId);
      state.slideIndex[id] = Number(dotBtn.dataset.dotIndex);
      renderListings();
      return;
    }

    // 3. Sevimlilar yuragi
    const favBtn = event.target.closest("[data-fav-id]");
    if (favBtn) {
      const id = Number(favBtn.dataset.favId);
      if (state.favorites.has(id)) {
        state.favorites.delete(id);
      } else {
        state.favorites.add(id);
      }
      renderListings();
      return;
    }

    // 4. Batafsil ma'lumot oynasi
    const detailsBtn = event.target.closest("[data-details-id]");
    if (detailsBtn) {
      const id = Number(detailsBtn.dataset.detailsId);
      const apt = APARTMENTS.find((a) => a.id === id);
      if (apt) openApartmentModal(apt, false);
      return;
    }

    // 5. Ko'rishga yozilish
    const bookBtn = event.target.closest("[data-book-id]");
    if (bookBtn) {
      const id = Number(bookBtn.dataset.bookId);
      const apt = APARTMENTS.find((a) => a.id === id);
      if (apt) openApartmentModal(apt, true);
    }
  });

  // Modal boshqaruvi
  closeBookingBtn.addEventListener("click", () => bookingDialog.close());
  bookingDialog.addEventListener("click", (event) => {
    if (event.target === bookingDialog) bookingDialog.close();
  });

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("visitor-name").value.trim();
    bookingStatus.textContent = `Rahmat, ${name}! Mutaxassisimiz 15 daqiqa ichida qo‘ng‘iroq qiladi.`;
  });

  // Qorong‘i / yorug‘ rejim
  themeToggle.addEventListener("click", () => {
    const html = document.documentElement;
    const isDark = html.getAttribute("data-theme") === "dark";
    const nextTheme = isDark ? "light" : "dark";
    html.setAttribute("data-theme", nextTheme);
    themeToggle.setAttribute("aria-pressed", String(!isDark));
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Qorong‘i rejimni yoqish" : "Yorug‘ rejimni yoqish"
    );
  });

  // Dastlabki chizish
  renderDistricts();
  renderListings();
})();