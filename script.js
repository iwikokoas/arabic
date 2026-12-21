// =========================================================================
// DATA MATERI & SOAL GAME (Mudah diedit atau ditambah dalam satu objek)
// =========================================================================
const GAME_DATA = {
  // 1. Daftar Mufradat (Kosakata Arab dengan harakat utuh + arti + catatan + teks suara)
  mufradat: [
    { ar: `مَرْحَبًا`, id: `Halo`, tag: `Sapaan`, note: `Sapaan ramah untuk siapa saja.`, say: `مرحبا` },
    { ar: `أَهْلًا وَسَهْلًا`, id: `Selamat datang`, tag: `Sapaan`, note: `Ucapan hangat menyambut tamu atau teman.`, say: `أهلا وسهلا` },
    { ar: `اِسْمٌ`, id: `Nama`, tag: `Kata Benda`, note: `Jika namaku menjadi اِسْمِي.`, say: `اسم` },
    { ar: `أَنَا`, id: `Saya`, tag: `Kata Ganti`, note: `Sama untuk laki-laki maupun perempuan.`, say: `أنا` },
    { ar: `أَنْتَ`, id: `Kamu (laki-laki)`, tag: `Muzakkar`, note: `Berakhiran fathah (ـَ) untuk laki-laki.`, say: `أنتَ` },
    { ar: `أَنْتِ`, id: `Kamu (perempuan)`, tag: `Muannats`, note: `Berakhiran kasrah (ـِ) untuk perempuan.`, say: `أنتِ` },
    { ar: `طَالِبٌ`, id: `Siswa/mahasiswa laki-laki`, tag: `Muzakkar`, note: `Tidak memakai huruf ta' marbutah (ـة).`, say: `طالب` },
    { ar: `طَالِبَةٌ`, id: `Siswi/mahasiswi perempuan`, tag: `Muannats`, note: `Memakai ta' marbutah (ـة) penanda perempuan.`, say: `طالبة` },
    { ar: `مُدَرِّسٌ`, id: `Guru/pengajar laki-laki`, tag: `Muzakkar`, note: `Profesi pengajar untuk laki-laki.`, say: `مدرس` },
    { ar: `مُدَرِّسَةٌ`, id: `Guru/pengajar perempuan`, tag: `Muannats`, note: `Profesi pengajar perempuan ditambah (ـة).`, say: `مدرسة` },
    { ar: `تَشَرَّفْنَا`, id: `Senang berkenalan`, tag: `Ungkapan`, note: `Dipakai setelah saling menyebut nama.`, say: `تشرفنا` },
    { ar: `مَعَ السَّلَامَةِ`, id: `Selamat jalan / Sampai jumpa`, tag: `Perpisahan`, note: `Ucapan sopan saat mengakhiri obrolan.`, say: `مع السلامة` },
    { ar: `إِلَى اللِّقَاءِ`, id: `Sampai bertemu lagi`, tag: `Perpisahan`, note: `Balasan indah untuk ucapan perpisahan.`, say: `إلى اللقاء` },
    { ar: `مَدِينَةٌ جَمِيلَةٌ`, id: `Kota yang indah`, tag: `Frasa`, note: `Kata sifat ikut perempuan karena مَدِينَةٌ pakai (ـة).`, say: `مدينة جميلة` },
    { ar: `الجَامِعَةُ`, id: `Universitas`, tag: `Tempat`, note: `Tempat belajar siswa/mahasiswa.`, say: `الجامعة` },
    { ar: `اللُّغَةُ العَرَبِيَّةُ`, id: `Bahasa Arab`, tag: `Pelajaran`, note: `Bahasa Al-Qur'an dan percakapan Ta'aruf.`, say: `اللغة العربية` },
    { ar: `مِصْرُ`, id: `Mesir`, tag: `Negara`, note: `Dalam percakapan kita, Ahmad berasal dari Mesir.`, say: `مصر` },
    { ar: `مَكَّةُ`, id: `Mekkah`, tag: `Kota`, note: `Dalam percakapan kita, Sarah berasal dari Mekkah.`, say: `مكة` }
  ],

  // 2. Data Hiwar (Percakapan Ahmad dari Mesir & Sarah dari Mekkah)
  hiwar: [
    { speaker: `أَحْمَد (Ahmad)`, side: `left`, ar: `السَّلَامُ عَلَيْكُمْ.`, id: `Assalamu'alaikum.`, say: `السلام عليكم` },
    { speaker: `سَارَة (Sarah)`, side: `right`, ar: `وَعَلَيْكُمُ السَّلَامُ. أَهْلًا!`, id: `Wa'alaikumussalam. Halo!`, say: `وعليكم السلام أهلا` },
    { speaker: `أَحْمَد (Ahmad)`, side: `left`, ar: `مَا اسْمُكِ؟`, id: `Siapa namamu? (bertanya ke perempuan)`, say: `ما اسمكِ` },
    { speaker: `سَارَة (Sarah)`, side: `right`, ar: `اِسْمِي سَارَة. وَمَا اسْمُكَ؟`, id: `Namaku Sarah. Dan siapa namamu? (ke laki-laki)`, say: `اسمي سارة وما اسمكَ` },
    { speaker: `أَحْمَد (Ahmad)`, side: `left`, ar: `اِسْمِي أَحْمَد. تَشَرَّفْنَا.`, id: `Namaku Ahmad. Senang berkenalan.`, say: `اسمي أحمد تشرفنا` },
    { speaker: `سَارَة (Sarah)`, side: `right`, ar: `تَشَرَّفْنَا. مِنْ أَيْنَ أَنْتَ؟`, id: `Senang berkenalan. Dari mana kamu? (laki-laki)`, say: `تشرفنا من أين أنتَ` },
    { speaker: `أَحْمَد (Ahmad)`, side: `left`, ar: `أَنَا مِنْ مِصْرَ. وَأَنْتِ؟`, id: `Saya dari Mesir. Dan kamu? (perempuan)`, say: `أنا من مصر وأنتِ` },
    { speaker: `سَارَة (Sarah)`, side: `right`, ar: `أَنَا مِنْ مَكَّةَ. هَلْ أَنْتَ طَالِبٌ؟`, id: `Saya dari Mekkah. Apakah kamu siswa/mahasiswa?`, say: `أنا من مكة هل أنتَ طالب` },
    { speaker: `أَحْمَد (Ahmad)`, side: `left`, ar: `نَعَمْ، أَنَا طَالِبٌ. وَأَنْتِ؟`, id: `Ya, saya siswa/mahasiswa. Dan kamu? (perempuan)`, say: `نعم أنا طالب وأنتِ` },
    { speaker: `سَارَة (Sarah)`, side: `right`, ar: `أَنَا طَالِبَةٌ أَيْضًا.`, id: `Saya siswi/mahasiswi juga.`, say: `أنا طالبة أيضا` },
    { speaker: `أَحْمَد (Ahmad)`, side: `left`, ar: `مَعَ السَّلَامَةِ.`, id: `Selamat jalan / Sampai jumpa.`, say: `مع السلامة` },
    { speaker: `سَارَة (Sarah)`, side: `right`, ar: `إِلَى اللِّقَاءِ.`, id: `Sampai bertemu lagi.`, say: `إلى اللقاء` }
  ],

  // 3. Data Cerita Ahmad (Paragraf utuh + rincian kalimat)
  cerita: {
    paragraf: `السَّلَامُ عَلَيْكُمْ! اِسْمِي أَحْمَد. أَنَا طَالِبٌ فِي الجَامِعَةِ. أَنَا مِنْ بَنْدُونْغ. بَنْدُونْغ مَدِينَةٌ جَمِيلَةٌ فِي إِنْدُونِيسِيَا. الآنَ أَنَا فِي جَاكَرْتَا. أَنَا أَدْرُسُ اللُّغَةَ العَرَبِيَّةَ. أَنَا أُحِبُّ اللُّغَةَ العَرَبِيَّةَ كَثِيرًا. أَنَا أَيْضًا مُدَرِّسٌ. تَشَرَّفْنَا! مَعَ السَّلَامَةِ.`,
    kalimat: [
      { ar: `السَّلَامُ عَلَيْكُمْ! اِسْمِي أَحْمَد.`, id: `Assalamu'alaikum! Namaku Ahmad.` },
      { ar: `أَنَا طَالِبٌ فِي الجَامِعَةِ.`, id: `Saya seorang mahasiswa di universitas.` },
      { ar: `أَنَا مِنْ بَنْدُونْغ.`, id: `Saya berasal dari Bandung.` },
      { ar: `بَنْدُونْغ مَدِينَةٌ جَمِيلَةٌ فِي إِنْدُونِيسِيَا.`, id: `Bandung adalah kota yang indah di Indonesia.` },
      { ar: `الآنَ أَنَا فِي جَاكَرْتَا.`, id: `Sekarang saya berada di Jakarta.` },
      { ar: `أَنَا أَدْرُسُ اللُّغَةَ العَرَبِيَّةَ.`, id: `Saya sedang belajar bahasa Arab.` },
      { ar: `أَنَا أُحِبُّ اللُّغَةَ العَرَبِيَّةَ كَثِيرًا.`, id: `Saya sangat menyukai bahasa Arab.` },
      { ar: `أَنَا أَيْضًا مُدَرِّسٌ. تَشَرَّفْنَا! مَعَ السَّلَامَةِ.`, id: `Saya juga seorang pengajar. Senang berkenalan! Sampai jumpa.` }
    ]
  },

  // 4. Data Tabel Kaidah Perbedaan Laki-laki & Perempuan
  kaidah: [
    {
      topik: `Kata Ganti "Kamu"`,
      lk: `أَنْتَ`,
      pr: `أَنْتِ`,
      penjelasan: `Huruf ت berharakat fathah (أَنْتَ) untuk laki-laki, dan kasrah (أَنْتِ) untuk perempuan.`
    },
    {
      topik: `Bertanya Nama ("Siapa namamu?")`,
      lk: `مَا اسْمُكَ؟`,
      pr: `مَا اسْمُكِ؟`,
      penjelasan: `Akhiran kaf fathah (ـكَ) untuk laki-laki, sedangkan kaf kasrah (ـكِ) untuk perempuan.`
    },
    {
      topik: `Bertanya Asal ("Dari mana kamu?")`,
      lk: `مِنْ أَيْنَ أَنْتَ؟`,
      pr: `مِنْ أَيْنَ أَنْتِ؟`,
      penjelasan: `Gunakan أَنْتَ saat bertanya kepada laki-laki, dan أَنْتِ kepada perempuan.`
    },
    {
      topik: `Profesi: Siswa / Mahasiswa`,
      lk: `طَالِبٌ`,
      pr: `طَالِبَةٌ`,
      penjelasan: `Bentuk perempuan ditambahkan huruf ta' marbutah (ـة) di akhir kata.`
    },
    {
      topik: `Profesi: Guru / Pengajar`,
      lk: `مُدَرِّسٌ`,
      pr: `مُدَرِّسَةٌ`,
      penjelasan: `Akhiran ta' marbutah (ـة) mengubah مُدَرِّسٌ (guru lk) menjadi مُدَرِّسَةٌ (guru pr).`
    },
    {
      topik: `Kata Sifat Mengikuti Kata Benda`,
      lk: `مَدِينَةٌ (kata berakhiran ـة)`,
      pr: `مَدِينَةٌ جَمِيلَةٌ`,
      penjelasan: `Karena مَدِينَةٌ berakhiran (ـة), kata sifat "indah" juga memakai (ـة) menjadi جَمِيلَةٌ.`
    },
    {
      topik: `Kata Netral (Sama untuk Keduanya)`,
      lk: `أَنَا / اِسْمِي / تَشَرَّفْنَا`,
      pr: `أَنَا / اِسْمِي / تَشَرَّفْنَا`,
      penjelasan: `"Saya", "Namaku", dan "Senang berkenalan" dipakai sama oleh laki-laki dan perempuan.`
    }
  ],

  // 5. Soal Level 3 — Susun Kalimat (8 soal)
  susunKalimat: [
    {
      words: [`اِسْمِي`, `أَحْمَد`, `وَمَا`, `اسْمُكِ؟`],
      id: `Namaku Ahmad, dan siapa namamu? (untuk perempuan)`,
      explain: `Susunan yang tepat: اِسْمِي أَحْمَد وَمَا اسْمُكِ؟ (اِسْمُكِ memakai kasrah karena untuk perempuan).`
    },
    {
      words: [`أَنَا`, `مِنْ`, `مِصْرَ`],
      id: `Saya dari Mesir.`,
      explain: `Urutan kalimat asal tempat: أَنَا (Saya) + مِنْ (dari) + مِصْرَ (Mesir).`
    },
    {
      words: [`أَنَا`, `مِنْ`, `مَكَّةَ`],
      id: `Saya dari Mekkah.`,
      explain: `Urutan yang benar adalah أَنَا مِنْ مَكَّةَ.`
    },
    {
      words: [`هَلْ`, `أَنْتَ`, `طَالِبٌ؟`],
      id: `Apakah kamu seorang siswa? (laki-laki)`,
      explain: `Pertanyaan ya/tidak diawali هَلْ diikuti أَنْتَ طَالِبٌ.`
    },
    {
      words: [`أَنَا`, `طَالِبَةٌ`, `أَيْضًا`],
      id: `Saya siswi juga.`,
      explain: `Kata أَيْضًا (juga) diletakkan di akhir kalimat: أَنَا طَالِبَةٌ أَيْضًا.`
    },
    {
      words: [`أَنَا`, `طَالِبٌ`, `فِي`, `الجَامِعَةِ`],
      id: `Saya mahasiswa di universitas.`,
      explain: `فِي berarti "di", sehingga menjadi أَنَا طَالِبٌ فِي الجَامِعَةِ.`
    },
    {
      words: [`بَنْدُونْغ`, `مَدِينَةٌ`, `جَمِيلَةٌ`],
      id: `Bandung adalah kota yang indah.`,
      explain: `Kata sifat جَمِيلَةٌ diletakkan setelah kata benda مَدِينَةٌ.`
    },
    {
      words: [`أَنَا`, `أُحِبُّ`, `اللُّغَةَ`, `العَرَبِيَّةَ`],
      id: `Saya suka bahasa Arab.`,
      explain: `Susunan yang benar adalah أَنَا أُحِبُّ اللُّغَةَ العَرَبِيَّةَ.`
    }
  ],

  // 6. Soal Level 4 — Lengkapi Percakapan (6 soal)
  lengkapiPercakapan: [
    {
      promptAr: `السَّلَامُ عَلَيْكُمْ.`,
      promptId: `Temanmu mengucapkan salam.`,
      say: `السلام عليكم`,
      correct: `وَعَلَيْكُمُ السَّلَامُ. أَهْلًا!`,
      correctId: `Wa'alaikumussalam. Halo!`,
      options: [
        { ar: `وَعَلَيْكُمُ السَّلَامُ. أَهْلًا!`, id: `Wa'alaikumussalam. Halo!` },
        { ar: `مَعَ السَّلَامَةِ.`, id: `Sampai jumpa.` },
        { ar: `أَنَا مِنْ مَكَّةَ.`, id: `Saya dari Mekkah.` }
      ],
      explain: `Salam السَّلَامُ عَلَيْكُمْ dijawab dengan وَعَلَيْكُمُ السَّلَامُ.`
    },
    {
      promptAr: `مَا اسْمُكِ؟`,
      promptId: `Ahmad bertanya siapa namamu (untuk perempuan).`,
      say: `ما اسمكِ`,
      correct: `اِسْمِي سَارَة.`,
      correctId: `Namaku Sarah.`,
      options: [
        { ar: `اِسْمِي سَارَة.`, id: `Namaku Sarah.` },
        { ar: `نَعَمْ، أَنَا طَالِبٌ.`, id: `Ya, saya mahasiswa.` },
        { ar: `إِلَى اللِّقَاءِ.`, id: `Sampai bertemu lagi.` }
      ],
      explain: `Pertanyaan مَا اسْمُكِ؟ (siapa namamu?) dijawab dengan اِسْمِي ... (namaku ...).`
    },
    {
      promptAr: `مِنْ أَيْنَ أَنْتَ؟`,
      promptId: `Sarah bertanya dari mana asalmu, Ahmad.`,
      say: `من أين أنتَ`,
      correct: `أَنَا مِنْ مِصْرَ.`,
      correctId: `Saya dari Mesir.`,
      options: [
        { ar: `أَنَا مِنْ مِصْرَ.`, id: `Saya dari Mesir.` },
        { ar: `وَعَلَيْكُمُ السَّلَامُ.`, id: `Wa'alaikumussalam.` },
        { ar: `اِسْمِي أَحْمَد.`, id: `Namaku Ahmad.` }
      ],
      explain: `Pertanyaan مِنْ أَيْنَ (dari mana) dijawab dengan أَنَا مِنْ ... (saya dari ...).`
    },
    {
      promptAr: `أَنَا مِنْ مِصْرَ. وَأَنْتِ؟`,
      promptId: `Ahmad balik bertanya kepada Sarah tentang asalnya.`,
      say: `أنا من مصر وأنتِ`,
      correct: `أَنَا مِنْ مَكَّةَ.`,
      correctId: `Saya dari Mekkah.`,
      options: [
        { ar: `أَنَا مِنْ مَكَّةَ.`, id: `Saya dari Mekkah.` },
        { ar: `هَلْ أَنْتَ طَالِبٌ؟`, id: `Apakah kamu siswa?` },
        { ar: `تَشَرَّفْنَا.`, id: `Senang berkenalan.` }
      ],
      explain: `Sarah menjawab pertanyaan وَأَنْتِ؟ dengan menyebutkan kota asalnya: أَنَا مِنْ مَكَّةَ.`
    },
    {
      promptAr: `هَلْ أَنْتَ طَالِبٌ؟`,
      promptId: `Sarah bertanya apakah Ahmad seorang mahasiswa.`,
      say: `هل أنتَ طالب`,
      correct: `نَعَمْ، أَنَا طَالِبٌ.`,
      correctId: `Ya, saya seorang mahasiswa.`,
      options: [
        { ar: `نَعَمْ، أَنَا طَالِبٌ.`, id: `Ya, saya seorang mahasiswa.` },
        { ar: `مَا اسْمُكَ؟`, id: `Siapa namamu?` },
        { ar: `مَرْحَبًا.`, id: `Halo.` }
      ],
      explain: `Pertanyaan هَلْ (apakah) dijawab dengan نَعَمْ (ya) diikuti kalimatnya.`
    },
    {
      promptAr: `مَعَ السَّلَامَةِ.`,
      promptId: `Ahmad berpamitan.`,
      say: `مع السلامة`,
      correct: `إِلَى اللِّقَاءِ.`,
      correctId: `Sampai bertemu lagi.`,
      options: [
        { ar: `إِلَى اللِّقَاءِ.`, id: `Sampai bertemu lagi.` },
        { ar: `أَهْلًا وَسَهْلًا.`, id: `Selamat datang.` },
        { ar: `مِنْ أَيْنَ أَنْتِ؟`, id: `Dari mana kamu?` }
      ],
      explain: `Ucapan perpisahan مَعَ السَّلَامَةِ dibalas dengan إِلَى اللِّقَاءِ (sampai bertemu lagi).`
    }
  ],

  // 7. Soal Level 5 — Urutkan Percakapan (2 putaran x 6 baris)
  urutanPercakapan: [
    {
      judul: `Putaran 1: Perkenalan Ahmad (Mesir) & Sarah (Mekkah)`,
      lines: [
        { ar: `السَّلَامُ عَلَيْكُمْ.`, id: `Ahmad: Assalamu'alaikum.` },
        { ar: `وَعَلَيْكُمُ السَّلَامُ. أَهْلًا!`, id: `Sarah: Wa'alaikumussalam. Halo!` },
        { ar: `مَا اسْمُكِ؟`, id: `Ahmad: Siapa namamu?` },
        { ar: `اِسْمِي سَارَة. وَمَا اسْمُكَ؟`, id: `Sarah: Namaku Sarah. Dan siapa namamu?` },
        { ar: `اِسْمِي أَحْمَد. أَنَا مِنْ مِصْرَ.`, id: `Ahmad: Namaku Ahmad. Saya dari Mesir.` },
        { ar: `تَشَرَّفْنَا! أَنَا مِنْ مَكَّةَ.`, id: `Sarah: Senang berkenalan! Saya dari Mekkah.` }
      ],
      explain: `Percakapan dimulai dengan salam, tanya jawab nama, lalu saling berkenalan tempat asal.`
    },
    {
      judul: `Putaran 2: Tanya Profesi & Perpisahan`,
      lines: [
        { ar: `مِنْ أَيْنَ أَنْتِ يَا سَارَة؟`, id: `Ahmad: Dari mana kamu, Sarah?` },
        { ar: `أَنَا مِنْ مَكَّةَ. هَلْ أَنْتَ طَالِبٌ؟`, id: `Sarah: Saya dari Mekkah. Apakah kamu mahasiswa?` },
        { ar: `نَعَمْ، أَنَا طَالِبٌ. وَأَنْتِ؟`, id: `Ahmad: Ya, saya mahasiswa. Dan kamu?` },
        { ar: `أَنَا طَالِبَةٌ أَيْضًا.`, id: `Sarah: Saya mahasiswi juga.` },
        { ar: `مَعَ السَّلَامَةِ.`, id: `Ahmad: Selamat jalan / Sampai jumpa.` },
        { ar: `إِلَى اللِّقَاءِ.`, id: `Sarah: Sampai bertemu lagi.` }
      ],
      explain: `Setelah menanyakan asal dan status طَالِبٌ / طَالِبَةٌ, percakapan ditutup dengan مَعَ السَّلَامَةِ dan إِلَى اللِّقَاءِ.`
    }
  ],

  // 8. Soal Level 6 — Kaidah Kilat (10 soal cepat perbedaan laki-laki & perempuan)
  kaidahKilat: [
    {
      q: `Jika kamu bertanya kepada Sarah (perempuan): "Dari mana kamu?", mana yang benar?`,
      options: [`مِنْ أَيْنَ أَنْتِ؟`, `مِنْ أَيْنَ أَنْتَ؟`, `مِنْ أَيْنَ أَنَا؟`],
      correct: `مِنْ أَيْنَ أَنْتِ؟`,
      explain: `Kata ganti "kamu" untuk perempuan adalah أَنْتِ dengan harakat kasrah di bawah ت.`
    },
    {
      q: `Jika kamu bertanya kepada Ahmad (laki-laki): "Siapa namamu?", mana yang benar?`,
      options: [`مَا اسْمُكَ؟`, `مَا اسْمُكِ؟`, `مَا اسْمِي؟`],
      correct: `مَا اسْمُكَ؟`,
      explain: `Akhiran kaf fathah (ـكَ) digunakan saat berbicara dengan laki-laki.`
    },
    {
      q: `Sarah adalah seorang siswi. Kata Arab yang tepat untuk Sarah adalah...`,
      options: [`طَالِبَةٌ`, `طَالِبٌ`, `مُدَرِّسٌ`],
      correct: `طَالِبَةٌ`,
      explain: `Profesi perempuan memakai ta' marbutah (ـة) di akhir kata: طَالِبَةٌ.`
    },
    {
      q: `Ahmad adalah seorang pengajar laki-laki. Kata yang benar adalah...`,
      options: [`مُدَرِّسٌ`, `مُدَرِّسَةٌ`, `طَالِبَةٌ`],
      correct: `مُدَرِّسٌ`,
      explain: `Pengajar laki-laki (muzakkar) menggunakan مُدَرِّسٌ tanpa ta' marbutah.`
    },
    {
      q: `Mana kata ganti "Saya" yang bisa dipakai baik oleh Ahmad maupun Sarah?`,
      options: [`أَنَا`, `أَنْتَ`, `أَنْتِ`],
      correct: `أَنَا`,
      explain: `أَنَا (saya) bersifat netral, bisa digunakan oleh laki-laki maupun perempuan.`
    },
    {
      q: `Sarah bertanya balik kepada Ahmad: "Siapa namamu?". Mana kalimat yang dipakai Sarah?`,
      options: [`وَمَا اسْمُكَ؟`, `وَمَا اسْمُكِ؟`, `وَمَا طَالِبَةٌ؟`],
      correct: `وَمَا اسْمُكَ؟`,
      explain: `Karena Sarah berbicara kepada Ahmad (laki-laki), Sarah memakai kaf fathah: مَا اسْمُكَ؟.`
    },
    {
      q: `Mengapa "kota yang indah" ditulis مَدِينَةٌ جَمِيلَةٌ?`,
      options: [`Karena مَدِينَةٌ berakhiran ـة, sifatnya ikut pakai ـة`, `Karena untuk laki-laki`, `Karena berasal dari kata أَنْتَ`],
      correct: `Karena مَدِينَةٌ berakhiran ـة, sifatnya ikut pakai ـة`,
      explain: `Kata benda berakhiran ta' marbutah (ـة) diperlakukan muannats, jadi sifatnya ikut berakhiran (ـة).`
    },
    {
      q: `Lengkapi kalimat Ahmad: "هَلْ ___ طَالِبٌ؟" (apakah kamu siswa?)`,
      options: [`أَنْتَ`, `أَنْتِ`, `طَالِبَةٌ`],
      correct: `أَنْتَ`,
      explain: `Karena kata berikutnya طَالِبٌ (laki-laki), kata gantinya harus أَنْتَ.`
    },
    {
      q: `Lengkapi kalimat untuk guru perempuan: "أَنَا ___ فِي الجَامِعَةِ"`,
      options: [`مُدَرِّسَةٌ`, `مُدَرِّسٌ`, `طَالِبٌ`],
      correct: `مُدَرِّسَةٌ`,
      explain: `Guru perempuan memakai ta' marbutah di akhir: مُدَرِّسَةٌ.`
    },
    {
      q: `Manakah ungkapan yang artinya sama untuk laki-laki dan perempuan?`,
      options: [`تَشَرَّفْنَا`, `أَنْتَ`, `طَالِبَةٌ`],
      correct: `تَشَرَّفْنَا`,
      explain: `تَشَرَّفْنَا (senang berkenalan) dipakai sama oleh siapa saja.`
    }
  ]
};

// Informasi 7 Level di Peta Taman Kata (dengan ikon SVG konsisten)
const LEVEL_ICONS = {
  1: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="M12 15v7"/></svg>`,
  2: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="12" height="16" rx="2"/><path d="M9 5V3a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/></svg>`,
  3: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="7" height="7" rx="1.5"/><rect x="14" y="4" width="7" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/></svg>`,
  4: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  5: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>`,
  6: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  7: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18l3-11 5 5 2-6 2 6 5-5 3 11H2z"/><line x1="4" y1="21" x2="20" y2="21"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`
};

const LEVEL_META = [
  { id: 1, title: `Level 1: Balon Kata`, desc: `Tangkap 12 balon mufradat sebelum menyentuh tanah.` },
  { id: 2, title: `Level 2: Pasangkan Kartu`, desc: `Cocokkan kata Arab & artinya (2 ronde × 6 pasang).` },
  { id: 3, title: `Level 3: Susun Kalimat`, desc: `Rangkai 8 kalimat Arab dari kata yang teracak.` },
  { id: 4, title: `Level 4: Lengkapi Percakapan`, desc: `Balas 6 pesan chat dari Ahmad & Sarah.` },
  { id: 5, title: `Level 5: Urutkan Percakapan`, desc: `Susun 6 baris dialog berurutan (2 putaran).` },
  { id: 6, title: `Level 6: Kaidah Kilat`, desc: `10 soal cepat Muzakkar & Muannats (8 dtk/soal).` },
  { id: 7, title: `Level 7: Tantangan Akhir`, desc: `10 balon cepat campuran + Sertifikat Kelulusan!` }
];

const MIMI_GREETINGS = [
  `Ahlan! Aku Mimi. Ketuk aku untuk sapaan Arab!`,
  `مَرْحَبًا! (Marhaban) — Halo, selamat datang!`,
  `تَشَرَّفْنَا! (Tasyarrafna) — Senang berkenalan!`,
  `أَنَا أُحِبُّ اللُّغَةَ العَرَبِيَّةَ — Aku suka bahasa Arab!`,
  `Tips: tekan tombol 1, 2, 3 agar jawab lebih cepat!`
];

const STORAGE_KEY = 'taman_kata_perkenalan_v1';

// =========================================================================
// HELPER SVG (BINTANG, HATI, SUARA)
// =========================================================================
function renderStarsHTML(filledCount, total, size) {
  const s = size || 20;
  let html = '';
  for (let i = 0; i < total; i++) {
    const filled = i < filledCount;
    html += `<svg class="star-svg ${filled ? 'filled' : 'empty'}" viewBox="0 0 24 24" width="${s}" height="${s}" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
  }
  return html;
}

function renderHeartsHTML(lives, maxLives) {
  const m = maxLives || 3;
  let html = '';
  for (let i = 0; i < m; i++) {
    const filled = i < lives;
    html += `<svg class="heart-svg ${filled ? 'filled' : 'empty'}" viewBox="0 0 24 24" width="20" height="20" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
  }
  return html;
}

function getFlowerSVG(size) {
  const s = size || 24;
  return `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none" aria-hidden="true"><circle cx="32" cy="18" r="10" fill="var(--pastel-pink)"/><circle cx="46" cy="28" r="10" fill="var(--pastel-lilac)"/><circle cx="40" cy="44" r="10" fill="var(--pastel-mint)"/><circle cx="24" cy="44" r="10" fill="var(--pastel-pink)"/><circle cx="18" cy="28" r="10" fill="var(--pastel-lilac)"/><circle cx="32" cy="32" r="8" fill="var(--gold-fill)"/></svg>`;
}

// =========================================================================
// STATE APLIKASI & PENYIMPANAN (notebookAppApi + localStorage fallback)
// =========================================================================
const appState = {
  unlockedLevel: 1,
  stars: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 },
  bestScores: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 },
  muted: false
};

const runtime = {
  activeScreen: 'home',
  vocabFilter: 'Semua',
  mimiGreetIdx: 0,
  currentLevel: 1,
  score: 0,
  lives: 3,
  qIndex: 0,
  totalQ: 0,
  questions: [],
  locked: false,
  attempts: 0,
  correctCount: 0,
  streak: 0,
  bestStreak: 0,
  timerId: null,
  rafId: null,
  audioCtx: null,
  arabicVoice: null,
  // Level 2 memory state
  memRound: 1,
  memMoves: 0,
  memMatchedPairs: 0,
  memFlipped: [],
  memLock: false,
  currentDeck: [],
  // Level 3 sentence state
  builtIndices: [],
  // Level 4 optional voice mode
  listenMode: false,
  // Level 5 sort state
  sortRound: 0,
  sortChosen: [],
  currentSortPool: [],
  // Level 6 speed start timestamp
  qStartTime: 0,
  // Level 7 / outcome
  lastPassed: false,
  lastEarnedStars: 0
};

function clearTimers() {
  if (runtime.timerId !== null) {
    clearInterval(runtime.timerId);
    clearTimeout(runtime.timerId);
    runtime.timerId = null;
  }
  if (runtime.rafId !== null) {
    cancelAnimationFrame(runtime.rafId);
    runtime.rafId = null;
  }
}

function applySavedState(saved) {
  if (!saved || typeof saved !== 'object') return;
  if (typeof saved.unlockedLevel === 'number') {
    appState.unlockedLevel = Math.max(1, Math.min(7, saved.unlockedLevel));
  }
  if (saved.stars && typeof saved.stars === 'object') {
    for (let i = 1; i <= 7; i++) {
      if (typeof saved.stars[i] === 'number') appState.stars[i] = Math.max(0, Math.min(3, saved.stars[i]));
    }
  }
  if (saved.bestScores && typeof saved.bestScores === 'object') {
    for (let i = 1; i <= 7; i++) {
      if (typeof saved.bestScores[i] === 'number') appState.bestScores[i] = Math.max(0, saved.bestScores[i]);
    }
  }
  if (typeof saved.muted === 'boolean') {
    appState.muted = saved.muted;
  }
}

async function loadProgress() {
  try {
    if (window.notebookAppApi && typeof window.notebookAppApi.getAppState === 'function') {
      const saved = await window.notebookAppApi.getAppState();
      if (saved) {
        applySavedState(saved);
        return;
      }
    }
  } catch (err) {}

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) applySavedState(JSON.parse(raw));
  } catch (err) {}
}

async function saveProgress() {
  const payload = {
    unlockedLevel: appState.unlockedLevel,
    stars: appState.stars,
    bestScores: appState.bestScores,
    muted: appState.muted
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (err) {}
  try {
    if (window.notebookAppApi && typeof window.notebookAppApi.setAppState === 'function') {
      await window.notebookAppApi.setAppState(payload);
    }
  } catch (err) {}
}

// =========================================================================
// EFEK SUARA (Web Audio API) & SUARA ARAB OPSIONAL (speechSynthesis)
// =========================================================================
function ensureAudioCtx() {
  if (!runtime.audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) runtime.audioCtx = new AudioCtx();
  }
  if (runtime.audioCtx && runtime.audioCtx.state === 'suspended') {
    runtime.audioCtx.resume().catch(function () {});
  }
  return runtime.audioCtx;
}

function playTone(freq, duration, type, delay) {
  if (appState.muted) return;
  try {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const startAt = ctx.currentTime + (delay || 0);
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, startAt);
    gain.gain.setValueAtTime(0.001, startAt);
    gain.gain.exponentialRampToValueAtTime(0.14, startAt + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startAt + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startAt);
    osc.stop(startAt + duration + 0.02);
  } catch (e) {}
}

function playSuccessSound() {
  playTone(523.25, 0.14, 'triangle', 0);
  playTone(659.25, 0.16, 'triangle', 0.09);
  playTone(783.99, 0.22, 'triangle', 0.18);
}

function playErrorSound() {
  playTone(300, 0.16, 'sawtooth', 0);
  playTone(225, 0.24, 'sawtooth', 0.13);
}

function playPopSound() {
  playTone(640, 0.07, 'sine', 0);
  playTone(900, 0.08, 'sine', 0.04);
}

function playFlipSound() {
  playTone(460, 0.06, 'sine', 0);
}

function playFanfare() {
  playTone(523.25, 0.14, 'triangle', 0);
  playTone(659.25, 0.14, 'triangle', 0.11);
  playTone(783.99, 0.14, 'triangle', 0.22);
  playTone(1046.5, 0.35, 'triangle', 0.33);
}

function toggleMute() {
  appState.muted = !appState.muted;
  updateMuteUI();
  saveProgress();
}

function updateMuteUI() {
  const btn = document.getElementById('btn-mute-global');
  const icon = document.getElementById('mute-icon-svg');
  if (!btn || !icon) return;
  btn.setAttribute('aria-pressed', appState.muted ? 'true' : 'false');
  btn.setAttribute('aria-label', appState.muted ? 'Nyalakan suara' : 'Bisukan suara');
  btn.title = appState.muted ? 'Suara sedang dibisukan' : 'Suara aktif';
  icon.innerHTML = appState.muted
    ? `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>`
    : `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>`;
}

function detectArabicVoice() {
  try {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    const found = voices.find(function (v) {
      return v.lang && (v.lang.toLowerCase() === 'ar-sa' || v.lang.toLowerCase().startsWith('ar'));
    });
    if (found) runtime.arabicVoice = found;
  } catch (e) {}
}

function speakArabic(text) {
  if (!text || appState.muted || !runtime.arabicVoice) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ar-SA';
    utter.voice = runtime.arabicVoice;
    utter.rate = 0.85;
    window.speechSynthesis.speak(utter);
  } catch (e) {}
}

// =========================================================================
// UTILITAS, INTERAKSI MIMI & HUD
// =========================================================================
function shuffleArray(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function getTotalScore() {
  let sum = 0;
  for (let i = 1; i <= 7; i++) sum += appState.bestScores[i] || 0;
  return sum;
}

function getTotalStars() {
  let sum = 0;
  for (let i = 1; i <= 7; i++) sum += appState.stars[i] || 0;
  return sum;
}

function getCompletedLevelsCount() {
  let count = 0;
  for (let i = 1; i <= 7; i++) {
    if ((appState.stars[i] || 0) > 0) count += 1;
  }
  return count;
}

function updateTopStats() {
  const scoreEl = document.getElementById('hud-total-score');
  const starEl = document.getElementById('hud-total-stars');
  const homeProgText = document.getElementById('home-progress-text');
  const homeProgFill = document.getElementById('home-progress-fill');
  const totalStars = getTotalStars();
  const completed = getCompletedLevelsCount();

  if (scoreEl) scoreEl.textContent = `Skor: ${getTotalScore()}`;
  if (starEl) {
    starEl.innerHTML = `${renderStarsHTML(1, 1, 15)} <span>${totalStars} / 21</span>`;
    starEl.setAttribute('aria-label', `${totalStars} dari 21 bintang`);
  }
  if (homeProgText) homeProgText.textContent = `${completed} dari 7 level selesai`;
  if (homeProgFill) homeProgFill.style.width = `${Math.round((completed / 7) * 100)}%`;
}

function petMimi() {
  const cat = document.getElementById('home-cat-svg');
  const caption = document.getElementById('home-cat-say');
  runtime.mimiGreetIdx = (runtime.mimiGreetIdx + 1) % MIMI_GREETINGS.length;
  if (caption) caption.textContent = MIMI_GREETINGS[runtime.mimiGreetIdx];
  if (cat) {
    cat.classList.remove('purr');
    void cat.offsetWidth;
    cat.classList.add('purr');
  }
  playPopSound();
}

function recordAttempt(isCorrect) {
  runtime.attempts += 1;
  if (isCorrect) {
    runtime.correctCount += 1;
    runtime.streak += 1;
    if (runtime.streak > runtime.bestStreak) runtime.bestStreak = runtime.streak;
  } else {
    runtime.streak = 0;
  }
  updateStreakPill();
}

function updateStreakPill() {
  const pill = document.getElementById('game-streak-pill');
  if (!pill) return;
  if (runtime.streak >= 2) {
    pill.classList.remove('hidden');
    pill.textContent = `Beruntun ×${runtime.streak}`;
  } else {
    pill.classList.add('hidden');
  }
}

function setCatMood(mood, message) {
  const svg = document.getElementById('game-cat-svg');
  const mouth = document.getElementById('cat-mouth');
  const eyeL = document.getElementById('cat-eye-l');
  const eyeR = document.getElementById('cat-eye-r');
  const textEl = document.getElementById('cat-reaction-text');

  if (textEl && message) textEl.textContent = message;
  if (!svg || !mouth || !eyeL || !eyeR) return;

  svg.classList.remove('happy', 'sad');
  if (mood === 'happy') {
    svg.classList.add('happy');
    mouth.setAttribute('d', 'M49 77 Q60 90 71 77');
    eyeL.setAttribute('r', '5.5');
    eyeR.setAttribute('r', '5.5');
  } else if (mood === 'sad') {
    svg.classList.add('sad');
    mouth.setAttribute('d', 'M51 84 Q60 77 69 84');
    eyeL.setAttribute('r', '4');
    eyeR.setAttribute('r', '4');
  } else {
    mouth.setAttribute('d', 'M51 79 Q60 87 69 79');
    eyeL.setAttribute('r', '5');
    eyeR.setAttribute('r', '5');
  }
}

function updateGameHUD(progressLabel, isMovesMode, progressRatio) {
  const progEl = document.getElementById('game-progress-pill');
  const heartsEl = document.getElementById('game-hearts-pill');
  const scoreEl = document.getElementById('game-score-pill');
  const barEl = document.getElementById('game-q-progress-fill');
  if (progEl) progEl.textContent = progressLabel;
  if (scoreEl) scoreEl.textContent = `Skor: ${runtime.score}`;
  if (heartsEl) {
    if (isMovesMode) {
      heartsEl.textContent = `Langkah: ${runtime.memMoves}`;
      heartsEl.setAttribute('aria-label', `${runtime.memMoves} langkah`);
    } else {
      heartsEl.innerHTML = renderHeartsHTML(runtime.lives, 3);
      heartsEl.setAttribute('aria-label', `${runtime.lives} dari 3 nyawa tersisa`);
    }
  }
  if (barEl && typeof progressRatio === 'number') {
    barEl.style.width = `${Math.max(0, Math.min(100, progressRatio * 100))}%`;
  }
}

// =========================================================================
// NAVIGASI LAYAR & MATERI "BELAJAR DULU"
// =========================================================================
function showScreen(name) {
  clearTimers();
  runtime.activeScreen = name;
  const screens = ['home', 'study', 'map', 'game', 'result'];
  screens.forEach(function (s) {
    const el = document.getElementById(`screen-${s}`);
    if (el) el.classList.toggle('active', s === name);
  });

  const studyBtn = document.getElementById('btn-nav-study');
  const mapBtn = document.getElementById('btn-nav-map');
  if (studyBtn) {
    if (name === 'study') studyBtn.setAttribute('aria-current', 'page');
    else studyBtn.removeAttribute('aria-current');
  }
  if (mapBtn) {
    if (name === 'map') mapBtn.setAttribute('aria-current', 'page');
    else mapBtn.removeAttribute('aria-current');
  }

  if (name === 'map') renderLevelMap();
  if (name === 'study') renderStudyContent();
  updateTopStats();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function switchStudyTab(tabName) {
  const tabs = ['mufradat', 'hiwar', 'cerita', 'kaidah'];
  tabs.forEach(function (t) {
    const btn = document.getElementById(`tab-btn-${t}`);
    const panel = document.getElementById(`tab-panel-${t}`);
    if (btn) btn.setAttribute('aria-selected', t === tabName ? 'true' : 'false');
    if (panel) panel.classList.toggle('active', t === tabName);
  });
}

function setVocabFilter(category) {
  runtime.vocabFilter = category;
  renderVocabSection();
}

function getVocabTagClass(tag) {
  if (tag === 'Muzakkar') return 'tag-muzakkar';
  if (tag === 'Muannats') return 'tag-muannats';
  if (tag === 'Sapaan' || tag === 'Perpisahan') return 'tag-sapaan';
  return '';
}

function renderVocabSection() {
  const filterBar = document.getElementById('study-vocab-filter');
  const vocabGrid = document.getElementById('study-vocab-grid');
  const categories = ['Semua', 'Sapaan', 'Muzakkar', 'Muannats', 'Frasa & Lainnya'];

  if (filterBar) {
    filterBar.innerHTML = categories.map(function (cat) {
      const pressed = runtime.vocabFilter === cat ? 'true' : 'false';
      return `<button type="button" class="filter-chip" aria-pressed="${pressed}" onclick="setVocabFilter('${cat}')">${cat}</button>`;
    }).join('');
  }

  if (!vocabGrid) return;
  const filtered = GAME_DATA.mufradat.map(function (item, idx) {
    return { item: item, idx: idx };
  }).filter(function (entry) {
    const tag = entry.item.tag;
    if (runtime.vocabFilter === 'Semua') return true;
    if (runtime.vocabFilter === 'Sapaan') return tag === 'Sapaan' || tag === 'Perpisahan' || tag === 'Ungkapan';
    if (runtime.vocabFilter === 'Muzakkar') return tag === 'Muzakkar';
    if (runtime.vocabFilter === 'Muannats') return tag === 'Muannats';
    return !['Sapaan', 'Perpisahan', 'Ungkapan', 'Muzakkar', 'Muannats'].includes(tag);
  });

  vocabGrid.innerHTML = filtered.map(function (entry) {
    const item = entry.item;
    const voiceBtn = runtime.arabicVoice
      ? `<button type="button" class="audio-btn" onclick="speakMufradat(${entry.idx})" aria-label="Dengarkan ${item.id}">Dengar</button>`
      : '';
    return `
      <article class="vocab-card">
        <div class="vocab-top">
          <span class="vocab-tag ${getVocabTagClass(item.tag)}">${item.tag}</span>
          ${voiceBtn}
        </div>
        <div class="ar ar-lg" lang="ar" dir="rtl">${item.ar}</div>
        <div class="vocab-meaning">${item.id}</div>
        <div class="vocab-note">${item.note}</div>
      </article>
    `;
  }).join('');
}

function renderStudyContent() {
  renderVocabSection();

  // Tab 2: Hiwar
  const hiwarList = document.getElementById('study-hiwar-list');
  if (hiwarList) {
    hiwarList.innerHTML = GAME_DATA.hiwar.map(function (line, idx) {
      const isAhmad = line.side === 'left';
      const speakBtn = runtime.arabicVoice
        ? `<button type="button" class="audio-btn" style="align-self:flex-start;" onclick="speakHiwar(${idx})">Dengar</button>`
        : '';
      return `
        <div class="chat-row ${line.side}">
          <div class="chat-avatar ${isAhmad ? 'ahmad' : 'sarah'}" aria-hidden="true">${isAhmad ? 'A' : 'S'}</div>
          <div class="chat-col">
            <div class="chat-speaker">${line.speaker}</div>
            <div class="chat-bubble">
              <div class="ar ar-md" lang="ar" dir="rtl">${line.ar}</div>
              <div class="chat-id">${line.id}</div>
              ${speakBtn}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Tab 3: Cerita Ahmad
  const ceritaFull = document.getElementById('study-cerita-full');
  if (ceritaFull) ceritaFull.textContent = GAME_DATA.cerita.paragraf;
  const ceritaLines = document.getElementById('study-cerita-lines');
  if (ceritaLines) {
    ceritaLines.innerHTML = GAME_DATA.cerita.kalimat.map(function (k, idx) {
      return `
        <div class="story-line">
          <div class="story-line-id">
            <span class="story-line-num">${idx + 1}</span>
            <span>${k.id}</span>
          </div>
          <span class="ar ar-sm" lang="ar" dir="rtl" style="flex:1 1 240px;">${k.ar}</span>
        </div>
      `;
    }).join('');
  }

  // Tab 4: Kaidah
  const kaidahBody = document.getElementById('study-kaidah-tbody');
  if (kaidahBody) {
    kaidahBody.innerHTML = GAME_DATA.kaidah.map(function (row) {
      return `
        <tr>
          <td><strong>${row.topik}</strong></td>
          <td><span class="ar ar-sm" lang="ar" dir="rtl">${row.lk}</span></td>
          <td><span class="ar ar-sm" lang="ar" dir="rtl">${row.pr}</span></td>
          <td>${row.penjelasan}</td>
        </tr>
      `;
    }).join('');
  }
}

function speakMufradat(idx) {
  const item = GAME_DATA.mufradat[idx];
  if (item) speakArabic(item.say);
}

function speakHiwar(idx) {
  const item = GAME_DATA.hiwar[idx];
  if (item) speakArabic(item.say);
}

// =========================================================================
// PETA LEVEL & RESET KEMAJUAN
// =========================================================================
function renderLevelMap() {
  const container = document.getElementById('map-path-container');
  const label = document.getElementById('map-progress-label');
  const starsLabel = document.getElementById('map-stars-label');
  const fill = document.getElementById('map-progress-fill');

  const completed = getCompletedLevelsCount();
  const totalStars = getTotalStars();
  if (label) label.textContent = `Progres: ${completed} / 7 level selesai`;
  if (starsLabel) starsLabel.innerHTML = `${renderStarsHTML(1, 1, 16)} <span>${totalStars} / 21 bintang</span>`;
  if (fill) fill.style.width = `${Math.round((completed / 7) * 100)}%`;

  if (!container) return;
  const alignments = ['align-left', 'align-center', 'align-right', 'align-center', 'align-left', 'align-center', 'align-right'];

  container.innerHTML = LEVEL_META.map(function (lvl, idx) {
    const unlocked = lvl.id <= appState.unlockedLevel;
    const stars = appState.stars[lvl.id] || 0;
    const best = appState.bestScores[lvl.id] || 0;
    const completedClass = stars > 0 ? 'completed' : '';
    const lockedClass = unlocked ? '' : 'locked';
    const isCurrent = unlocked && lvl.id === appState.unlockedLevel && stars === 0;
    const currentClass = isCurrent ? 'is-current' : '';
    const statusIcon = unlocked ? LEVEL_ICONS[lvl.id] : LEVEL_ICONS.lock;
    const nextTag = isCurrent ? `<span class="level-next-tag">Lanjut di sini</span>` : '';
    const bestText = best > 0 ? `<span class="level-best">Terbaik: ${best}</span>` : '';
    return `
      <div class="path-node-wrap ${alignments[idx]}">
        <button type="button" class="level-node ${completedClass} ${lockedClass} ${currentClass}"
          ${unlocked ? '' : 'disabled'}
          onclick="startLevel(${lvl.id})">
          <div class="level-badge" aria-hidden="true">${statusIcon}</div>
          <div class="level-info">
            <div class="level-title-row">
              <span class="level-title">${lvl.title}</span>
              ${nextTag}
            </div>
            <div class="level-desc">${unlocked ? lvl.desc : 'Selesaikan level sebelumnya untuk membuka.'}</div>
          </div>
          <div class="level-meta-right">
            <div class="level-stars" aria-label="${stars} dari 3 bintang">${renderStarsHTML(stars, 3, 18)}</div>
            ${bestText}
          </div>
        </button>
      </div>
    `;
  }).join('');
}

function handleResetProgress(btn) {
  if (!btn) return;
  if (btn.dataset.armed !== 'true') {
    btn.dataset.armed = 'true';
    btn.classList.add('btn-danger-armed');
    btn.textContent = 'Klik lagi untuk Reset';
    setTimeout(function () {
      if (btn.dataset.armed === 'true') {
        btn.dataset.armed = 'false';
        btn.classList.remove('btn-danger-armed');
        btn.textContent = 'Reset Kemajuan';
      }
    }, 3500);
    return;
  }
  btn.dataset.armed = 'false';
  btn.classList.remove('btn-danger-armed');
  btn.textContent = 'Reset Kemajuan';
  appState.unlockedLevel = 1;
  for (let i = 1; i <= 7; i++) {
    appState.stars[i] = 0;
    appState.bestScores[i] = 0;
  }
  saveProgress();
  updateTopStats();
  renderLevelMap();
}

// =========================================================================
// KONTROL INTI PERMAINAN & UMPAN BALIK
// =========================================================================
function startLevel(levelId) {
  clearTimers();
  runtime.currentLevel = levelId;
  runtime.score = 0;
  runtime.lives = 3;
  runtime.qIndex = 0;
  runtime.locked = false;
  runtime.attempts = 0;
  runtime.correctCount = 0;
  runtime.streak = 0;
  runtime.bestStreak = 0;
  updateStreakPill();

  const titleEl = document.getElementById('game-level-title');
  const meta = LEVEL_META.find(function (l) { return l.id === levelId; });
  if (titleEl && meta) titleEl.textContent = meta.title;

  hideFeedback();
  setCatMood('neutral', 'Ayo mulai! Mimi siap mendukungmu!');
  showScreen('game');

  if (levelId === 1) initLevel1Balloon(false);
  else if (levelId === 2) initLevel2Memory();
  else if (levelId === 3) initLevel3Sentence();
  else if (levelId === 4) initLevel4Chat();
  else if (levelId === 5) initLevel5Sort();
  else if (levelId === 6) initLevel6Kaidah();
  else if (levelId === 7) initLevel1Balloon(true);
}

function exitLevelToMap() {
  clearTimers();
  showScreen('map');
}

function replayCurrentLevel() {
  startLevel(runtime.currentLevel);
}

function playNextLevel() {
  if (runtime.currentLevel < 7) startLevel(runtime.currentLevel + 1);
  else showScreen('map');
}

function showFeedback(isCorrect, correctAnswerText, explanationText, isArabicAnswer) {
  const box = document.getElementById('feedback-box');
  const titleEl = document.getElementById('feedback-title');
  const ansEl = document.getElementById('feedback-answer');
  const expEl = document.getElementById('feedback-explain');
  if (!box || !titleEl || !ansEl || !expEl) return;

  box.classList.remove('is-correct', 'is-wrong');
  box.classList.add('visible', isCorrect ? 'is-correct' : 'is-wrong');

  titleEl.textContent = isCorrect ? 'Hebat! Jawabanmu Benar' : 'Belum Tepat — Yuk Cek Jawabannya';
  ansEl.innerHTML = isCorrect
    ? ''
    : `Jawaban benar: <span class="${isArabicAnswer ? 'ar ar-sm' : ''}" ${isArabicAnswer ? 'lang="ar" dir="rtl"' : ''}>${correctAnswerText}</span>`;
  expEl.textContent = explanationText;

  const nextBtn = document.getElementById('btn-feedback-next');
  if (nextBtn) nextBtn.focus({ preventScroll: true });
}

function hideFeedback() {
  const box = document.getElementById('feedback-box');
  if (box) box.classList.remove('visible', 'is-correct', 'is-wrong');
}

function advanceAfterFeedback() {
  hideFeedback();
  if (runtime.lives <= 0 && runtime.currentLevel !== 2) {
    finishLevel(false);
    return;
  }
  runtime.qIndex += 1;
  const lvl = runtime.currentLevel;
  if (lvl === 1 || lvl === 7) {
    if (runtime.qIndex >= runtime.questions.length) finishLevel(true);
    else renderBalloonQuestion();
  } else if (lvl === 3) {
    if (runtime.qIndex >= runtime.questions.length) finishLevel(true);
    else renderSentenceQuestion();
  } else if (lvl === 4) {
    if (runtime.qIndex >= runtime.questions.length) finishLevel(true);
    else renderChatQuestion();
  } else if (lvl === 5) {
    if (runtime.sortRound >= GAME_DATA.urutanPercakapan.length) finishLevel(true);
    else renderSortRound();
  } else if (lvl === 6) {
    if (runtime.qIndex >= runtime.questions.length) finishLevel(true);
    else renderKaidahQuestion();
  }
}

function finishLevel(passed) {
  clearTimers();
  runtime.lastPassed = passed;

  let starsEarned = 0;
  if (passed) {
    if (runtime.currentLevel === 2) {
      if (runtime.memMoves <= 18) starsEarned = 3;
      else if (runtime.memMoves <= 24) starsEarned = 2;
      else starsEarned = 1;
    } else {
      if (runtime.lives === 3) starsEarned = 3;
      else if (runtime.lives === 2) starsEarned = 2;
      else starsEarned = 1;
    }

    if (starsEarned > (appState.stars[runtime.currentLevel] || 0)) {
      appState.stars[runtime.currentLevel] = starsEarned;
    }
    if (runtime.score > (appState.bestScores[runtime.currentLevel] || 0)) {
      appState.bestScores[runtime.currentLevel] = runtime.score;
    }
    if (runtime.currentLevel >= appState.unlockedLevel && runtime.currentLevel < 7) {
      appState.unlockedLevel = runtime.currentLevel + 1;
    }
    saveProgress();
    playFanfare();
  } else {
    playErrorSound();
  }

  runtime.lastEarnedStars = starsEarned;
  updateTopStats();

  const resCard = document.getElementById('result-main-card');
  const resStars = document.getElementById('result-stars');
  const resHeading = document.getElementById('result-heading');
  const resSummary = document.getElementById('result-summary');
  const statScore = document.getElementById('result-stat-score');
  const statMidLabel = document.getElementById('result-stat-mid-label');
  const statAcc = document.getElementById('result-stat-acc');
  const statStreak = document.getElementById('result-stat-streak');
  const btnNext = document.getElementById('btn-result-next');
  const certBox = document.getElementById('certificate-box');
  const showCert = passed && runtime.currentLevel === 7;

  if (resCard) resCard.classList.toggle('is-certificate-view', showCert);
  if (resStars) {
    resStars.innerHTML = renderStarsHTML(starsEarned, 3, 44);
    resStars.setAttribute('aria-label', `${starsEarned} dari 3 bintang`);
  }
  if (resHeading) resHeading.textContent = passed ? 'Mission Complete!' : 'Coba Lagi Yuk';

  if (resSummary) {
    if (passed) {
      resSummary.textContent = runtime.currentLevel === 2
        ? `Hebat! Seluruh 12 pasang kartu cocok dalam ${runtime.memMoves} langkah.`
        : `Luar biasa! Kamu menyelesaikan tantangan ini dengan ${starsEarned} dari 3 bintang.`;
    } else {
      resSummary.textContent = `Nyawamu habis, tapi ini bagian dari belajar. Cek kembali materi di Belajar lalu coba lagi!`;
    }
  }

  if (statScore) statScore.textContent = String(runtime.score);
  if (runtime.currentLevel === 2) {
    if (statMidLabel) statMidLabel.textContent = 'Total Langkah';
    if (statAcc) statAcc.textContent = String(runtime.memMoves);
  } else {
    const acc = runtime.attempts > 0 ? Math.round((runtime.correctCount / runtime.attempts) * 100) : 0;
    if (statMidLabel) statMidLabel.textContent = 'Akurasi';
    if (statAcc) statAcc.textContent = `${acc}%`;
  }
  if (statStreak) statStreak.textContent = `×${runtime.bestStreak}`;

  if (btnNext) btnNext.classList.toggle('hidden', !passed || runtime.currentLevel >= 7);

  if (certBox) {
    certBox.classList.toggle('visible', showCert);
    if (showCert) {
      const certScore = document.getElementById('cert-score');
      const certStars = document.getElementById('cert-stars');
      if (certScore) certScore.textContent = `Total Skor: ${getTotalScore()}`;
      if (certStars) certStars.textContent = `Total Bintang: ${getTotalStars()} / 21`;
    }
  }

  showScreen('result');
}

function downloadCertificate() {
  const content = [
    `=========================================`,
    `      SERTIFIKAT TAMAN KATA: PERKENALAN`,
    `             التَّعَارُف (CEFR A1)`,
    `=========================================`,
    `Status        : LULUS PERKENALAN!`,
    `Total Skor    : ${getTotalScore()}`,
    `Total Bintang : ${getTotalStars()} / 21`,
    `Materi        : Mufradat, Hiwar (Ahmad & Sarah),`,
    `                Cerita Ahmad, Kaidah Muzakkar & Muannats`,
    `=========================================`
  ].join('\n');

  try {
    if (window.notebookAppApi && typeof window.notebookAppApi.triggerFileDownload === 'function') {
      window.notebookAppApi.triggerFileDownload({
        content: content,
        contentType: 'text/plain',
        encoding: 'UTF-8',
        filename: 'sertifikat-taman-kata-perkenalan.txt'
      });
      return;
    }
  } catch (e) {}

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'sertifikat-taman-kata-perkenalan.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// =========================================================================
// LEVEL 1 (BALON KATA) & LEVEL 7 (BOSS BALON CEPAT)
// =========================================================================
function buildMufradatBalloonQuestions(count) {
  const pool = shuffleArray(GAME_DATA.mufradat).slice(0, count);
  return pool.map(function (item, idx) {
    const arToId = idx % 2 === 0;
    const distractors = shuffleArray(GAME_DATA.mufradat.filter(function (x) {
      return x.ar !== item.ar;
    })).slice(0, 2);

    if (arToId) {
      return {
        prompt: item.ar,
        promptIsAr: true,
        correct: item.id,
        answerIsAr: false,
        options: shuffleArray([item.id, distractors[0].id, distractors[1].id]),
        explain: `${item.ar} artinya "${item.id}". ${item.note}`
      };
    } else {
      return {
        prompt: item.id,
        promptIsAr: false,
        correct: item.ar,
        answerIsAr: true,
        options: shuffleArray([item.ar, distractors[0].ar, distractors[1].ar]),
        explain: `"${item.id}" dalam bahasa Arab adalah ${item.ar}. ${item.note}`
      };
    }
  });
}

function buildBossQuestions() {
  const list = [];
  buildMufradatBalloonQuestions(4).forEach(function (q) { list.push(q); });
  shuffleArray(GAME_DATA.kaidahKilat).slice(0, 3).forEach(function (k) {
    list.push({
      prompt: k.q,
      promptIsAr: false,
      correct: k.correct,
      answerIsAr: true,
      options: shuffleArray(k.options),
      explain: k.explain
    });
  });
  shuffleArray(GAME_DATA.lengkapiPercakapan).slice(0, 3).forEach(function (c) {
    list.push({
      prompt: c.promptAr,
      promptIsAr: true,
      correct: c.correct,
      answerIsAr: true,
      options: shuffleArray(c.options.map(function (o) { return o.ar; })),
      explain: c.explain
    });
  });
  return shuffleArray(list);
}

function initLevel1Balloon(isBoss) {
  runtime.questions = isBoss ? buildBossQuestions() : buildMufradatBalloonQuestions(12);
  runtime.totalQ = runtime.questions.length;
  renderBalloonQuestion();
}

function renderBalloonQuestion() {
  clearTimers();
  runtime.locked = false;
  const q = runtime.questions[runtime.qIndex];
  const isBoss = runtime.currentLevel === 7;
  const durationMs = isBoss ? 12000 : 16000;

  updateGameHUD(`Soal ${runtime.qIndex + 1} / ${runtime.totalQ}`, false, runtime.qIndex / runtime.totalQ);
  const stage = document.getElementById('game-stage');
  if (!stage) return;

  stage.innerHTML = `
    <div class="balloon-timer-bar" aria-label="Batas waktu balon">
      <div class="balloon-timer-fill"></div>
    </div>
    <div class="balloon-sky">
      <svg class="sky-cloud sky-cloud-left" viewBox="0 0 120 56" fill="none" aria-hidden="true">
        <path d="M24 46h72a15 15 0 0 0 2-29 21 21 0 0 0-39-6 17 17 0 0 0-29 9A14 14 0 0 0 24 46z" fill="#fffafc"/>
      </svg>
      <svg class="sky-cloud sky-cloud-right" viewBox="0 0 120 56" fill="none" aria-hidden="true">
        <path d="M26 46h68a14 14 0 0 0 2-28 20 20 0 0 0-38-6 16 16 0 0 0-28 9A13 13 0 0 0 26 46z" fill="#fffafc"/>
      </svg>
      <div class="falling-balloon">
        <div class="balloon-sway">
          <div class="balloon-body ${q.promptIsAr ? 'is-arabic' : ''}">
            <span class="balloon-shine" aria-hidden="true"></span>
            <span class="balloon-text ${q.promptIsAr ? 'ar ar-md ar-center' : ''}" ${q.promptIsAr ? 'lang="ar" dir="rtl"' : ''}>${q.prompt}</span>
          </div>
          <svg class="balloon-string-svg" viewBox="0 0 36 52" width="36" height="52" aria-hidden="true">
            <polygon points="10,0 26,0 21,10 15,10" fill="#e67aa2" stroke="#fffafc" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M18 10 C11 20, 25 30, 18 41 C15 45, 17 49, 19 52" fill="none" stroke="#6c598c" stroke-width="2.2" stroke-linecap="round"/>
          </svg>
        </div>
      </div>
      <div class="cat-catcher">Mimi siap menembak bintang — pilih sebelum balon tiba!</div>
    </div>
    <div class="choices-grid">
      ${q.options.map(function (opt, i) {
        return `
          <button type="button" class="choice-btn"
            data-opt-idx="${i}"
            onclick="handleBalloonAnswer(${i})">
            <span class="choice-key" aria-hidden="true">${i + 1}</span>
            <span class="choice-text ${q.answerIsAr ? 'ar ar-md ar-center' : ''}" ${q.answerIsAr ? 'lang="ar" dir="rtl"' : ''}>${opt}</span>
          </button>
        `;
      }).join('')}
    </div>
  `;

  const balloonEl = stage.querySelector('.falling-balloon');
  const timerFill = stage.querySelector('.balloon-timer-fill');
  const skyEl = stage.querySelector('.balloon-sky');
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const startTime = performance.now();

  function tick(now) {
    if (runtime.locked) return;
    const elapsed = now - startTime;
    const ratio = Math.min(1, elapsed / durationMs);
    const leftPct = (1 - ratio) * 100;
    if (timerFill) {
      timerFill.style.width = `${leftPct}%`;
      timerFill.classList.toggle('warn', ratio > 0.55 && ratio <= 0.8);
      timerFill.classList.toggle('danger', ratio > 0.8);
    }
    if (balloonEl && skyEl && !reduceMotion) {
      const groundH = 44;
      const maxTop = Math.max(16, skyEl.clientHeight - balloonEl.offsetHeight - groundH);
      balloonEl.style.top = `${10 + ratio * maxTop}px`;
    }
    if (ratio >= 1) {
      handleBalloonTimeout();
      return;
    }
    runtime.rafId = requestAnimationFrame(tick);
  }
  runtime.rafId = requestAnimationFrame(tick);
}

function handleBalloonAnswer(optIdx) {
  if (runtime.locked) return;
  runtime.locked = true;
  clearTimers();

  const q = runtime.questions[runtime.qIndex];
  if (!q || optIdx >= q.options.length) {
    runtime.locked = false;
    return;
  }
  const chosen = q.options[optIdx];
  const stage = document.getElementById('game-stage');
  const buttons = stage ? stage.querySelectorAll('.choice-btn') : [];

  const isCorrect = chosen === q.correct;
  recordAttempt(isCorrect);

  buttons.forEach(function (btn, idx) {
    btn.disabled = true;
    if (q.options[idx] === q.correct) btn.classList.add('correct');
    else if (idx === optIdx) btn.classList.add('wrong');
  });

  if (isCorrect) {
    runtime.score += 10;
    playPopSound();
    playSuccessSound();
    setCatMood('happy', runtime.streak >= 3 ? `Luar biasa! ${runtime.streak} jawaban benar berturut-turut!` : 'Tepat sekali! Bintang mengenai balon!');
    updateGameHUD(`Soal ${runtime.qIndex + 1} / ${runtime.totalQ}`, false, (runtime.qIndex + 1) / runtime.totalQ);

    const sky = stage ? stage.querySelector('.balloon-sky') : null;
    const balloonEl = stage ? stage.querySelector('.falling-balloon') : null;
    if (sky) {
      const star = document.createElement('div');
      star.className = 'shoot-star';
      star.innerHTML = renderStarsHTML(1, 1, 28);
      sky.appendChild(star);

      const burst = document.createElement('div');
      burst.className = 'confetti-burst';
      burst.innerHTML = `${getFlowerSVG(22)}${renderStarsHTML(1, 1, 22)}${getFlowerSVG(22)}`;
      sky.appendChild(burst);
    }
    if (balloonEl) balloonEl.classList.add('popped');

    runtime.timerId = setTimeout(function () {
      runtime.qIndex += 1;
      if (runtime.qIndex >= runtime.questions.length) finishLevel(true);
      else renderBalloonQuestion();
    }, 680);
  } else {
    runtime.lives -= 1;
    playErrorSound();
    setCatMood('sad', 'Balonnya meleset! Yuk lihat arti yang tepat.');
    updateGameHUD(`Soal ${runtime.qIndex + 1} / ${runtime.totalQ}`, false, runtime.qIndex / runtime.totalQ);
    showFeedback(false, q.correct, q.explain, q.answerIsAr);
  }
}

function handleBalloonTimeout() {
  if (runtime.locked) return;
  runtime.locked = true;
  clearTimers();
  recordAttempt(false);

  const q = runtime.questions[runtime.qIndex];
  const stage = document.getElementById('game-stage');
  if (stage) {
    stage.querySelectorAll('.choice-btn').forEach(function (btn, idx) {
      btn.disabled = true;
      if (q.options[idx] === q.correct) btn.classList.add('correct');
    });
  }

  runtime.lives -= 1;
  playErrorSound();
  setCatMood('sad', 'Waktu habis! Balon sudah sampai ke taman.');
  updateGameHUD(`Soal ${runtime.qIndex + 1} / ${runtime.totalQ}`, false, runtime.qIndex / runtime.totalQ);
  showFeedback(false, q.correct, `Waktu habis. ${q.explain}`, q.answerIsAr);
}

// =========================================================================
// LEVEL 2: PASANGKAN KARTU (MEMORY MATCH - 2 RONDE x 6 PASANG, 3D FLIP)
// =========================================================================
function initLevel2Memory() {
  runtime.memRound = 1;
  runtime.memMoves = 0;
  const shuffled = shuffleArray(GAME_DATA.mufradat);
  runtime.questions = [
    shuffled.slice(0, 6),
    shuffled.slice(6, 12)
  ];
  renderMemoryRound();
}

function renderMemoryRound() {
  runtime.memMatchedPairs = 0;
  runtime.memFlipped = [];
  runtime.memLock = false;
  const totalPairsDone = (runtime.memRound - 1) * 6;
  updateGameHUD(`Ronde ${runtime.memRound} / 2`, true, totalPairsDone / 12);

  const pairs = runtime.questions[runtime.memRound - 1];
  const cards = [];
  pairs.forEach(function (p, idx) {
    cards.push({ pairId: idx, text: p.ar, isAr: true });
    cards.push({ pairId: idx, text: p.id, isAr: false });
  });
  runtime.currentDeck = shuffleArray(cards);

  const stage = document.getElementById('game-stage');
  if (!stage) return;
  stage.innerHTML = `
    <div class="stage-top-meta">
      <strong>Ronde ${runtime.memRound}: Cocokkan 6 pasang kata Arab &amp; artinya</strong>
      <span class="stat-pill stat-pill-peach">Target 3 bintang: ≤ 18 langkah total</span>
    </div>
    <div class="memory-grid">
      ${runtime.currentDeck.map(function (c, i) {
        return `
          <button type="button" class="mem-card" data-card-idx="${i}" onclick="flipMemoryCard(${i})" aria-label="Kartu tertutup ${i + 1}">
            <div class="mem-card-inner">
              <div class="mem-face mem-back">${getFlowerSVG(30)}</div>
              <div class="mem-face mem-front">
                <span class="${c.isAr ? 'ar ar-sm ar-center' : ''}" ${c.isAr ? 'lang="ar" dir="rtl"' : ''}>${c.text}</span>
              </div>
            </div>
          </button>
        `;
      }).join('')}
    </div>
  `;
}

function flipMemoryCard(cardIdx) {
  if (runtime.memLock) return;
  const stage = document.getElementById('game-stage');
  if (!stage) return;
  const btn = stage.querySelector(`.mem-card[data-card-idx="${cardIdx}"]`);
  if (!btn || btn.classList.contains('revealed') || btn.classList.contains('matched')) return;

  const card = runtime.currentDeck[cardIdx];
  playFlipSound();
  btn.classList.add('revealed');
  btn.setAttribute('aria-label', card.text);
  runtime.memFlipped.push({ idx: cardIdx, card: card, btn: btn });

  if (runtime.memFlipped.length === 2) {
    runtime.memMoves += 1;
    const first = runtime.memFlipped[0];
    const second = runtime.memFlipped[1];
    const isMatch = first.card.pairId === second.card.pairId;
    recordAttempt(isMatch);

    if (isMatch) {
      first.btn.classList.add('matched');
      second.btn.classList.add('matched');
      first.btn.disabled = true;
      second.btn.disabled = true;
      runtime.memFlipped = [];
      runtime.memMatchedPairs += 1;
      runtime.score += 10;
      const totalPairsDone = (runtime.memRound - 1) * 6 + runtime.memMatchedPairs;
      playSuccessSound();
      setCatMood('happy', 'Cocok! Ingatanmu tajam sekali!');
      updateGameHUD(`Ronde ${runtime.memRound} / 2`, true, totalPairsDone / 12);

      if (runtime.memMatchedPairs === 6) {
        runtime.timerId = setTimeout(function () {
          if (runtime.memRound === 1) {
            runtime.memRound = 2;
            setCatMood('neutral', 'Ronde 1 beres! Yuk lanjut ke Ronde 2!');
            renderMemoryRound();
          } else {
            finishLevel(true);
          }
        }, 650);
      }
    } else {
      runtime.memLock = true;
      const totalPairsDone = (runtime.memRound - 1) * 6 + runtime.memMatchedPairs;
      updateGameHUD(`Ronde ${runtime.memRound} / 2`, true, totalPairsDone / 12);
      playErrorSound();
      setCatMood('sad', 'Belum cocok, ingat posisi kartunya ya!');
      runtime.timerId = setTimeout(function () {
        first.btn.classList.remove('revealed');
        second.btn.classList.remove('revealed');
        first.btn.setAttribute('aria-label', `Kartu tertutup ${first.idx + 1}`);
        second.btn.setAttribute('aria-label', `Kartu tertutup ${second.idx + 1}`);
        runtime.memFlipped = [];
        runtime.memLock = false;
      }, 820);
    }
  }
}

// =========================================================================
// LEVEL 3: SUSUN KALIMAT (8 SOAL)
// =========================================================================
function initLevel3Sentence() {
  runtime.questions = GAME_DATA.susunKalimat.map(function (item) {
    return {
      correctWords: item.words,
      shuffledWords: shuffleArray(item.words.map(function (w, i) { return { text: w, id: i }; })),
      id: item.id,
      explain: item.explain
    };
  });
  runtime.totalQ = runtime.questions.length;
  renderSentenceQuestion();
}

function renderSentenceQuestion() {
  runtime.locked = false;
  runtime.builtIndices = [];
  updateGameHUD(`Soal ${runtime.qIndex + 1} / ${runtime.totalQ}`, false, runtime.qIndex / runtime.totalQ);
  drawSentenceUI();
}

function drawSentenceUI() {
  const q = runtime.questions[runtime.qIndex];
  const stage = document.getElementById('game-stage');
  if (!stage) return;

  const builtHtml = runtime.builtIndices.length === 0
    ? `<span class="tray-placeholder">Ketuk kata di bawah dari kanan ke kiri (←) untuk menyusun kalimat...</span>`
    : runtime.builtIndices.map(function (bankIdx, pos) {
        const wordObj = q.shuffledWords[bankIdx];
        return `<button type="button" class="word-chip in-tray" lang="ar" dir="rtl" onclick="removeSentenceWord(${pos})" aria-label="Hapus kata ${wordObj.text}">${wordObj.text}</button>`;
      }).join('');

  const bankHtml = q.shuffledWords.map(function (w, bankIdx) {
    const isUsed = runtime.builtIndices.indexOf(bankIdx) !== -1;
    return `<button type="button" class="word-chip ${isUsed ? 'used' : ''}" lang="ar" dir="rtl" ${isUsed ? 'disabled' : ''} onclick="pickSentenceWord(${bankIdx})">${w.text}</button>`;
  }).join('');

  stage.innerHTML = `
    <div class="stage-top-meta">
      <div class="stat-pill stat-pill-peach">Arti: ${q.id}</div>
      <span class="stat-pill">${runtime.builtIndices.length} / ${q.correctWords.length} kata</span>
    </div>
    <div class="sentence-tray rtl-tray" aria-label="Susunan kalimatmu">${builtHtml}</div>
    <div class="word-bank" aria-label="Pilihan kata">${bankHtml}</div>
    <div class="stage-actions">
      <button type="button" class="btn btn-soft" onclick="clearSentenceWords()" ${runtime.builtIndices.length === 0 ? 'disabled' : ''}>Ulang Susun</button>
      <button type="button" class="btn btn-primary" ${runtime.builtIndices.length === q.correctWords.length ? '' : 'disabled'} onclick="checkSentenceAnswer()">Periksa Jawaban</button>
    </div>
  `;
}

function pickSentenceWord(bankIdx) {
  if (runtime.locked) return;
  if (runtime.builtIndices.indexOf(bankIdx) === -1) {
    runtime.builtIndices.push(bankIdx);
    playFlipSound();
    drawSentenceUI();
  }
}

function removeSentenceWord(pos) {
  if (runtime.locked) return;
  runtime.builtIndices.splice(pos, 1);
  drawSentenceUI();
}

function clearSentenceWords() {
  if (runtime.locked) return;
  runtime.builtIndices = [];
  drawSentenceUI();
}

function checkSentenceAnswer() {
  if (runtime.locked) return;
  runtime.locked = true;
  const q = runtime.questions[runtime.qIndex];
  const builtText = runtime.builtIndices.map(function (i) { return q.shuffledWords[i].text; }).join(' ');
  const targetText = q.correctWords.join(' ');
  const isCorrect = builtText === targetText;
  recordAttempt(isCorrect);

  if (isCorrect) {
    runtime.score += 10;
    playSuccessSound();
    setCatMood('happy', 'Susunan kalimatmu sempurna!');
    updateGameHUD(`Soal ${runtime.qIndex + 1} / ${runtime.totalQ}`, false, (runtime.qIndex + 1) / runtime.totalQ);
    showFeedback(true, targetText, q.explain, true);
  } else {
    runtime.lives -= 1;
    playErrorSound();
    setCatMood('sad', 'Urutannya masih tertukar, yuk cek susunan benarnya!');
    updateGameHUD(`Soal ${runtime.qIndex + 1} / ${runtime.totalQ}`, false, runtime.qIndex / runtime.totalQ);
    showFeedback(false, targetText, q.explain, true);
  }
}

// =========================================================================
// LEVEL 4: LENGKAPI PERCAKAPAN (+ MODE OPSIONAL DENGAR & PILIH)
// =========================================================================
function initLevel4Chat() {
  runtime.questions = GAME_DATA.lengkapiPercakapan.map(function (item) {
    return {
      promptAr: item.promptAr,
      promptId: item.promptId,
      say: item.say,
      correct: item.correct,
      correctId: item.correctId,
      options: shuffleArray(item.options),
      explain: item.explain
    };
  });
  runtime.totalQ = runtime.questions.length;
  runtime.listenMode = false;
  renderChatQuestion();
}

function toggleListenMode() {
  runtime.listenMode = !runtime.listenMode;
  renderChatQuestion();
}

function renderChatQuestion() {
  runtime.locked = false;
  const q = runtime.questions[runtime.qIndex];
  updateGameHUD(`Chat ${runtime.qIndex + 1} / ${runtime.totalQ}`, false, runtime.qIndex / runtime.totalQ);
  const stage = document.getElementById('game-stage');
  if (!stage) return;

  const listenToggleHtml = runtime.arabicVoice
    ? `<div class="stage-top-meta">
         <button type="button" class="btn btn-mint btn-nav" onclick="toggleListenMode()">
           ${runtime.listenMode ? 'Mode Baca Normal' : 'Mode Dengar & Pilih'}
         </button>
         <button type="button" class="btn btn-peach btn-nav" onclick="playCurrentChatVoice()">Putar Suara Arab</button>
       </div>`
    : '';

  const bubbleContent = runtime.listenMode
    ? `<div style="font-weight:700;">Dengarkan kalimat Arabnya lalu pilih balasan yang tepat!</div>
       <button type="button" class="audio-btn" onclick="playCurrentChatVoice()" style="align-self:flex-start;">Putar Kalimat</button>`
    : `<div class="ar ar-md" lang="ar" dir="rtl">${q.promptAr}</div>
       <div class="chat-id">${q.promptId}</div>`;

  stage.innerHTML = `
    ${listenToggleHtml}
    <div class="hiwar-list level4-chat-thread">
      <div class="chat-row left">
        <div class="chat-avatar ahmad" aria-hidden="true">T</div>
        <div class="chat-col">
          <div class="chat-speaker">Teman Bicara</div>
          <div class="chat-bubble">${bubbleContent}</div>
        </div>
      </div>
    </div>
    <div style="font-weight:700;color:var(--on-surface-variant);">Pilih balasanmu:</div>
    <div class="choices-grid">
      ${q.options.map(function (opt, i) {
        return `
          <button type="button" class="choice-btn" onclick="handleChatReply(${i})">
            <span class="choice-key" aria-hidden="true">${i + 1}</span>
            <span class="choice-chat-body">
              <span class="ar ar-sm ar-center" lang="ar" dir="rtl">${opt.ar}</span>
              <span class="choice-sub">${opt.id}</span>
            </span>
          </button>
        `;
      }).join('')}
    </div>
  `;

  if (runtime.listenMode && runtime.arabicVoice) speakArabic(q.say);
}

function playCurrentChatVoice() {
  const q = runtime.questions[runtime.qIndex];
  if (q) speakArabic(q.say);
}

function handleChatReply(optIdx) {
  if (runtime.locked) return;
  runtime.locked = true;
  const q = runtime.questions[runtime.qIndex];
  if (!q || optIdx >= q.options.length) {
    runtime.locked = false;
    return;
  }
  const chosen = q.options[optIdx];
  const stage = document.getElementById('game-stage');
  const thread = stage ? stage.querySelector('.level4-chat-thread') : null;
  const buttons = stage ? stage.querySelectorAll('.choice-btn') : [];

  const isCorrect = chosen.ar === q.correct;
  recordAttempt(isCorrect);

  buttons.forEach(function (btn, idx) {
    btn.disabled = true;
    if (q.options[idx].ar === q.correct) btn.classList.add('correct');
    else if (idx === optIdx) btn.classList.add('wrong');
  });

  if (isCorrect) {
    runtime.score += 10;
    playSuccessSound();
    setCatMood('happy', 'Balasanmu sopan dan tepat!');
    updateGameHUD(`Chat ${runtime.qIndex + 1} / ${runtime.totalQ}`, false, (runtime.qIndex + 1) / runtime.totalQ);

    if (thread) {
      const replyEl = document.createElement('div');
      replyEl.className = 'chat-row right';
      replyEl.innerHTML = `
        <div class="chat-avatar kamu" aria-hidden="true">K</div>
        <div class="chat-col">
          <div class="chat-speaker">Kamu</div>
          <div class="chat-bubble pop-reply">
            <div class="ar ar-md" lang="ar" dir="rtl">${chosen.ar}</div>
            <div class="chat-id">${chosen.id}</div>
          </div>
        </div>
      `;
      thread.appendChild(replyEl);
    }

    runtime.timerId = setTimeout(function () {
      runtime.qIndex += 1;
      if (runtime.qIndex >= runtime.questions.length) finishLevel(true);
      else renderChatQuestion();
    }, 850);
  } else {
    runtime.lives -= 1;
    playErrorSound();
    setCatMood('sad', 'Balasan itu belum nyambung, yuk cek jawaban benarnya!');
    updateGameHUD(`Chat ${runtime.qIndex + 1} / ${runtime.totalQ}`, false, runtime.qIndex / runtime.totalQ);
    showFeedback(false, q.correct, q.explain, true);
  }
}

// =========================================================================
// LEVEL 5: URUTKAN PERCAKAPAN (2 PUTARAN x 6 BARIS)
// =========================================================================
function initLevel5Sort() {
  runtime.sortRound = 0;
  renderSortRound();
}

function renderSortRound() {
  runtime.locked = false;
  runtime.sortChosen = [];
  const roundObj = GAME_DATA.urutanPercakapan[runtime.sortRound];
  runtime.currentSortPool = shuffleArray(roundObj.lines.map(function (l, i) {
    return { ar: l.ar, id: l.id, correctIdx: i };
  }));
  updateGameHUD(`Putaran ${runtime.sortRound + 1} / 2`, false, runtime.sortRound / 2);
  drawSortUI();
}

function drawSortUI() {
  const roundObj = GAME_DATA.urutanPercakapan[runtime.sortRound];
  const stage = document.getElementById('game-stage');
  if (!stage) return;

  const orderedHtml = runtime.sortChosen.length === 0
    ? `<div class="tray-placeholder" style="padding:var(--space-sm);">Ketuk baris percakapan di bawah dari urutan 1 sampai 6...</div>`
    : runtime.sortChosen.map(function (poolIdx, orderPos) {
        const line = runtime.currentSortPool[poolIdx];
        return `
          <button type="button" class="order-line-btn chosen" onclick="removeSortLine(${orderPos})" aria-label="Hapus baris nomor ${orderPos + 1}">
            <span><span class="order-num-badge">${orderPos + 1}</span>${line.id}</span>
            <span class="ar ar-sm" lang="ar" dir="rtl">${line.ar}</span>
          </button>
        `;
      }).join('');

  const poolHtml = runtime.currentSortPool.map(function (line, poolIdx) {
    const isChosen = runtime.sortChosen.indexOf(poolIdx) !== -1;
    return `
      <button type="button" class="order-line-btn ${isChosen ? 'hidden' : ''}" onclick="pickSortLine(${poolIdx})">
        <span>${line.id}</span>
        <span class="ar ar-sm" lang="ar" dir="rtl">${line.ar}</span>
      </button>
    `;
  }).join('');

  stage.innerHTML = `
    <div class="stage-top-meta">
      <strong>${roundObj.judul}</strong>
      <span class="stat-pill">${runtime.sortChosen.length} / 6 dipilih</span>
    </div>
    <div class="order-slot-list" aria-label="Urutan pilihanmu">${orderedHtml}</div>
    <div style="font-weight:700;font-size:var(--label-size);color:var(--on-surface-variant);">Pilihan baris tersisa:</div>
    <div class="order-slot-list" aria-label="Baris percakapan acak">${poolHtml}</div>
    <div class="stage-actions">
      <button type="button" class="btn btn-soft" onclick="resetSortRound()" ${runtime.sortChosen.length === 0 ? 'disabled' : ''}>Ulang</button>
      <button type="button" class="btn btn-primary" ${runtime.sortChosen.length === 6 ? '' : 'disabled'} onclick="checkSortRound()">Periksa Urutan</button>
    </div>
  `;
}

function pickSortLine(poolIdx) {
  if (runtime.locked) return;
  if (runtime.sortChosen.indexOf(poolIdx) === -1) {
    runtime.sortChosen.push(poolIdx);
    playFlipSound();
    drawSortUI();
  }
}

function removeSortLine(orderPos) {
  if (runtime.locked) return;
  runtime.sortChosen.splice(orderPos, 1);
  drawSortUI();
}

function resetSortRound() {
  if (runtime.locked) return;
  runtime.sortChosen = [];
  drawSortUI();
}

function checkSortRound() {
  if (runtime.locked) return;
  runtime.locked = true;
  const roundObj = GAME_DATA.urutanPercakapan[runtime.sortRound];
  const allRight = runtime.sortChosen.every(function (poolIdx, orderPos) {
    return runtime.currentSortPool[poolIdx].correctIdx === orderPos;
  });
  recordAttempt(allRight);

  if (allRight) {
    runtime.score += 10;
    playSuccessSound();
    setCatMood('happy', 'Alur percakapannya rapi sekali!');
    runtime.sortRound += 1;
    updateGameHUD(`Putaran ${Math.min(2, runtime.sortRound)} / 2`, false, runtime.sortRound / 2);
    showFeedback(true, '', roundObj.explain, false);
  } else {
    runtime.lives -= 1;
    playErrorSound();
    setCatMood('sad', 'Urutannya masih kurang pas. Cek alur salamnya ya!');
    updateGameHUD(`Putaran ${runtime.sortRound + 1} / 2`, false, runtime.sortRound / 2);
    const firstTwo = `${roundObj.lines[0].ar} → ${roundObj.lines[1].ar} ...`;
    runtime.sortChosen = [];
    showFeedback(false, firstTwo, roundObj.explain, true);
  }
}

// =========================================================================
// LEVEL 6: KAIDAH KILAT (10 SOAL, 8 DETIK/SOAL, BONUS +5 JIKA <= 3 DETIK)
// =========================================================================
function initLevel6Kaidah() {
  runtime.questions = shuffleArray(GAME_DATA.kaidahKilat).map(function (item) {
    return {
      q: item.q,
      correct: item.correct,
      options: shuffleArray(item.options),
      explain: item.explain
    };
  });
  runtime.totalQ = runtime.questions.length;
  renderKaidahQuestion();
}

function renderKaidahQuestion() {
  clearTimers();
  runtime.locked = false;
  const q = runtime.questions[runtime.qIndex];
  const durationMs = 8000;
  runtime.qStartTime = performance.now();

  updateGameHUD(`Kaidah ${runtime.qIndex + 1} / ${runtime.totalQ}`, false, runtime.qIndex / runtime.totalQ);
  const stage = document.getElementById('game-stage');
  if (!stage) return;

  stage.innerHTML = `
    <div class="stage-top-meta">
      <span class="stat-pill stat-pill-mint">Jawab ≤ 3 detik untuk Bonus +5</span>
      <span class="stat-pill stat-pill-pink kaidah-sec-label">8.0 dtk</span>
    </div>
    <div class="balloon-timer-bar" aria-label="Waktu tersisa">
      <div class="bonus-zone-marker" aria-hidden="true"></div>
      <div class="balloon-timer-fill"></div>
    </div>
    <div class="kaidah-question-text">${q.q}</div>
    <div class="choices-grid">
      ${q.options.map(function (opt, i) {
        const isAr = /[\u0600-\u06FF]/.test(opt);
        return `
          <button type="button" class="choice-btn"
            onclick="handleKaidahAnswer(${i})">
            <span class="choice-key" aria-hidden="true">${i + 1}</span>
            <span class="choice-text ${isAr ? 'ar ar-md ar-center' : ''}" ${isAr ? 'lang="ar" dir="rtl"' : ''}>${opt}</span>
          </button>
        `;
      }).join('')}
    </div>
  `;

  const fill = stage.querySelector('.balloon-timer-fill');
  const secLabel = stage.querySelector('.kaidah-sec-label');

  function tick(now) {
    if (runtime.locked) return;
    const elapsed = now - runtime.qStartTime;
    const left = Math.max(0, durationMs - elapsed);
    const ratio = elapsed / durationMs;
    if (fill) {
      fill.style.width = `${(left / durationMs) * 100}%`;
      fill.classList.toggle('warn', ratio > 0.5 && ratio <= 0.78);
      fill.classList.toggle('danger', ratio > 0.78);
    }
    if (secLabel) secLabel.textContent = `${(left / 1000).toFixed(1)} dtk`;
    if (left <= 0) {
      handleKaidahTimeout();
      return;
    }
    runtime.rafId = requestAnimationFrame(tick);
  }
  runtime.rafId = requestAnimationFrame(tick);
}

function handleKaidahAnswer(optIdx) {
  if (runtime.locked) return;
  runtime.locked = true;
  clearTimers();

  const elapsed = performance.now() - runtime.qStartTime;
  const q = runtime.questions[runtime.qIndex];
  if (!q || optIdx >= q.options.length) {
    runtime.locked = false;
    return;
  }
  const chosen = q.options[optIdx];
  const stage = document.getElementById('game-stage');
  const buttons = stage ? stage.querySelectorAll('.choice-btn') : [];

  const isCorrect = chosen === q.correct;
  recordAttempt(isCorrect);

  buttons.forEach(function (btn, idx) {
    btn.disabled = true;
    if (q.options[idx] === q.correct) btn.classList.add('correct');
    else if (idx === optIdx) btn.classList.add('wrong');
  });

  if (isCorrect) {
    const speedBonus = elapsed <= 3000 ? 5 : 0;
    runtime.score += 10 + speedBonus;
    playSuccessSound();
    setCatMood('happy', speedBonus ? 'Kilat! Bonus +5 poin!' : 'Benar! Kaidahnya sudah dikuasai!');
    updateGameHUD(`Kaidah ${runtime.qIndex + 1} / ${runtime.totalQ}`, false, (runtime.qIndex + 1) / runtime.totalQ);

    runtime.timerId = setTimeout(function () {
      runtime.qIndex += 1;
      if (runtime.qIndex >= runtime.questions.length) finishLevel(true);
      else renderKaidahQuestion();
    }, 680);
  } else {
    runtime.lives -= 1;
    playErrorSound();
    setCatMood('sad', 'Hati-hati beda laki-laki (ـَ) dan perempuan (ـِ / ـة) ya!');
    updateGameHUD(`Kaidah ${runtime.qIndex + 1} / ${runtime.totalQ}`, false, runtime.qIndex / runtime.totalQ);
    showFeedback(false, q.correct, q.explain, /[\u0600-\u06FF]/.test(q.correct));
  }
}

function handleKaidahTimeout() {
  if (runtime.locked) return;
  runtime.locked = true;
  clearTimers();
  recordAttempt(false);

  const q = runtime.questions[runtime.qIndex];
  const stage = document.getElementById('game-stage');
  if (stage) {
    stage.querySelectorAll('.choice-btn').forEach(function (btn, idx) {
      btn.disabled = true;
      if (q.options[idx] === q.correct) btn.classList.add('correct');
    });
  }

  runtime.lives -= 1;
  playErrorSound();
  setCatMood('sad', 'Waktu 8 detik habis! Yuk baca penjelasannya.');
  updateGameHUD(`Kaidah ${runtime.qIndex + 1} / ${runtime.totalQ}`, false, runtime.qIndex / runtime.totalQ);
  showFeedback(false, q.correct, `Waktu habis. ${q.explain}`, /[\u0600-\u06FF]/.test(q.correct));
}

// =========================================================================
// PINTASAN KEYBOARD (1/2/3 pilih, Enter lanjut, Escape kembali)
// =========================================================================
function handleGlobalKeydown(e) {
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;

  // Navigasi panah pada tab Belajar
  if (runtime.activeScreen === 'study' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
    const activeTab = document.activeElement;
    if (activeTab && activeTab.getAttribute('role') === 'tab') {
      const order = ['mufradat', 'hiwar', 'cerita', 'kaidah'];
      const curIdx = order.findIndex(function (t) { return activeTab.id === `tab-btn-${t}`; });
      if (curIdx !== -1) {
        e.preventDefault();
        const nextIdx = e.key === 'ArrowRight' ? (curIdx + 1) % order.length : (curIdx - 1 + order.length) % order.length;
        switchStudyTab(order[nextIdx]);
        const nextBtn = document.getElementById(`tab-btn-${order[nextIdx]}`);
        if (nextBtn) nextBtn.focus();
      }
    }
    return;
  }

  if (e.key === 'Escape') {
    if (runtime.activeScreen === 'game') exitLevelToMap();
    else if (runtime.activeScreen === 'map' || runtime.activeScreen === 'study') showScreen('home');
    return;
  }

  if (runtime.activeScreen !== 'game') return;

  const feedbackBox = document.getElementById('feedback-box');
  const feedbackOpen = feedbackBox && feedbackBox.classList.contains('visible');
  if (feedbackOpen && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    advanceAfterFeedback();
    return;
  }

  if (!runtime.locked && !feedbackOpen && (e.key === '1' || e.key === '2' || e.key === '3')) {
    const idx = parseInt(e.key, 10) - 1;
    const lvl = runtime.currentLevel;
    if (lvl === 1 || lvl === 7) handleBalloonAnswer(idx);
    else if (lvl === 4) handleChatReply(idx);
    else if (lvl === 6) handleKaidahAnswer(idx);
  }
}

// =========================================================================
// INISIALISASI APLIKASI
// =========================================================================
async function initApp() {
  await loadProgress();
  detectArabicVoice();
  if ('speechSynthesis' in window && typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
    window.speechSynthesis.onvoiceschanged = function () {
      detectArabicVoice();
      if (runtime.activeScreen === 'study') renderStudyContent();
    };
  }
  updateMuteUI();
  updateTopStats();
  renderStudyContent();
  renderLevelMap();
  document.addEventListener('keydown', handleGlobalKeydown);

  try {
    if (window.notebookAppApi && typeof window.notebookAppApi.notifyAppReady === 'function') {
      window.notebookAppApi.notifyAppReady();
    }
  } catch (e) {}
}

document.addEventListener('DOMContentLoaded', initApp);
