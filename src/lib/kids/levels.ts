export interface Level {
  slug: string;
  title: string;
  titleKey: string; // i18n key
  description: string;
  descriptionKey: string; // i18n key
  world: number;
  levelNumber: number;
  concepts: string[];
}

export interface World {
  number: number;
  title: string;
  titleKey: string; // i18n key
  slug: string;
  emoji: string;
  color: string; // Tailwind color class
  levels: Level[];
}

export const worlds: World[] = [
  {
    number: 1,
    title: "Starter Village",
    titleKey: "kids.worlds.1.title",
    slug: "starter-village",
    emoji: "🏠",
    color: "emerald",
    levels: [
      {
        slug: "1-1-meet-peromfu",
        title: "Meet Peromfu!",
        titleKey: "kids.levels.1_1_meet_peromfu.title",
        description: "Say hello to your robot friend and learn what AI is",
        descriptionKey: "kids.levels.1_1_meet_peromfu.description",
        world: 1,
        levelNumber: 1,
        concepts: ["what-is-ai", "introduction"],
      },
      {
        slug: "1-2-first-words",
        title: "Peromfu's First Words",
        titleKey: "kids.levels.1_2_first_words.title",
        description: "Help Peromfu understand by writing your first prompt",
        descriptionKey: "kids.levels.1_2_first_words.description",
        world: 1,
        levelNumber: 2,
        concepts: ["first-prompt", "basics"],
      },
      {
        slug: "1-3-being-clear",
        title: "Being Clear",
        titleKey: "kids.levels.1_3_being_clear.title",
        description: "Learn why clear instructions work better than vague ones",
        descriptionKey: "kids.levels.1_3_being_clear.description",
        world: 1,
        levelNumber: 3,
        concepts: ["clarity", "good-vs-bad"],
      },
    ],
  },
  {
    number: 2,
    title: "Clarity Castle",
    titleKey: "kids.worlds.2.title",
    slug: "clarity-castle",
    emoji: "🏰",
    color: "blue",
    levels: [
      {
        slug: "2-1-missing-details",
        title: "The Missing Details",
        titleKey: "kids.levels.2_1_missing_details.title",
        description: "Discover why details matter - vague vs specific prompts",
        descriptionKey: "kids.levels.2_1_missing_details.description",
        world: 2,
        levelNumber: 1,
        concepts: ["specificity", "details"],
      },
      {
        slug: "2-2-who-and-what",
        title: "Who & What",
        titleKey: "kids.levels.2_2_who_and_what.title",
        description: "Add characters and objects to make prompts come alive",
        descriptionKey: "kids.levels.2_2_who_and_what.description",
        world: 2,
        levelNumber: 2,
        concepts: ["characters", "objects"],
      },
      {
        slug: "2-3-when-and-where",
        title: "When & Where",
        titleKey: "kids.levels.2_3_when_and_where.title",
        description: "Learn to add time and place to your prompts",
        descriptionKey: "kids.levels.2_3_when_and_where.description",
        world: 2,
        levelNumber: 3,
        concepts: ["time", "place"],
      },
      {
        slug: "2-4-detail-detective",
        title: "The Detail Detective",
        titleKey: "kids.levels.2_4_detail_detective.title",
        description: "Become a master of adding all the right details",
        descriptionKey: "kids.levels.2_4_detail_detective.description",
        world: 2,
        levelNumber: 4,
        concepts: ["combining", "mastery"],
      },
    ],
  },
  {
    number: 3,
    title: "Context Caves",
    titleKey: "kids.worlds.3.title",
    slug: "context-caves",
    emoji: "🕳️",
    color: "purple",
    levels: [
      {
        slug: "3-1-setting-the-scene",
        title: "Setting the Scene",
        titleKey: "kids.levels.3_1_setting_the_scene.title",
        description: "Learn why background info helps AI understand you",
        descriptionKey: "kids.levels.3_1_setting_the_scene.description",
        world: 3,
        levelNumber: 1,
        concepts: ["background", "context"],
      },
      {
        slug: "3-2-show-dont-tell",
        title: "Show, Don't Tell",
        titleKey: "kids.levels.3_2_show_dont_tell.title",
        description: "Use examples to show AI exactly what you want",
        descriptionKey: "kids.levels.3_2_show_dont_tell.description",
        world: 3,
        levelNumber: 2,
        concepts: ["examples", "demonstration"],
      },
      {
        slug: "3-3-format-finder",
        title: "The Format Finder",
        titleKey: "kids.levels.3_3_format_finder.title",
        description: "Ask for lists, stories, poems, and more!",
        descriptionKey: "kids.levels.3_3_format_finder.description",
        world: 3,
        levelNumber: 3,
        concepts: ["formats", "structure"],
      },
      {
        slug: "3-4-context-champion",
        title: "Context Champion",
        titleKey: "kids.levels.3_4_context_champion.title",
        description: "Combine all context techniques like a pro",
        descriptionKey: "kids.levels.3_4_context_champion.description",
        world: 3,
        levelNumber: 4,
        concepts: ["combining", "mastery"],
      },
    ],
  },
  {
    number: 4,
    title: "Creation Canyon",
    titleKey: "kids.worlds.4.title",
    slug: "creation-canyon",
    emoji: "🎨",
    color: "orange",
    levels: [
      {
        slug: "4-1-pretend-time",
        title: "Pretend Time!",
        titleKey: "kids.levels.4_1_pretend_time.title",
        description: "Learn role-play prompts - 'Act as...'",
        descriptionKey: "kids.levels.4_1_pretend_time.description",
        world: 4,
        levelNumber: 1,
        concepts: ["roleplay", "personas"],
      },
      {
        slug: "4-2-story-starters",
        title: "Story Starters",
        titleKey: "kids.levels.4_2_story_starters.title",
        description: "Create amazing stories with AI as your co-author",
        descriptionKey: "kids.levels.4_2_story_starters.description",
        world: 4,
        levelNumber: 2,
        concepts: ["storytelling", "narrative"],
      },
      {
        slug: "4-3-character-creator",
        title: "Character Creator",
        titleKey: "kids.levels.4_3_character_creator.title",
        description: "Give AI a personality and watch it come alive",
        descriptionKey: "kids.levels.4_3_character_creator.description",
        world: 4,
        levelNumber: 3,
        concepts: ["characters", "personality"],
      },
      {
        slug: "4-4-world-builder",
        title: "World Builder",
        titleKey: "kids.levels.4_4_world_builder.title",
        description: "Create imaginative worlds and scenarios",
        descriptionKey: "kids.levels.4_4_world_builder.description",
        world: 4,
        levelNumber: 4,
        concepts: ["worldbuilding", "imagination"],
      },
    ],
  },
  {
    number: 5,
    title: "Master Mountain",
    titleKey: "kids.worlds.5.title",
    slug: "master-mountain",
    emoji: "⛰️",
    color: "amber",
    levels: [
      {
        slug: "5-1-perfect-prompt",
        title: "The Perfect Prompt",
        titleKey: "kids.levels.5_1_perfect_prompt.title",
        description: "Combine clarity, details, and context together",
        descriptionKey: "kids.levels.5_1_perfect_prompt.description",
        world: 5,
        levelNumber: 1,
        concepts: ["combining", "advanced"],
      },
      {
        slug: "5-2-fix-it-up",
        title: "Fix It Up!",
        titleKey: "kids.levels.5_2_fix_it_up.title",
        description: "Find and improve weak prompts",
        descriptionKey: "kids.levels.5_2_fix_it_up.description",
        world: 5,
        levelNumber: 2,
        concepts: ["debugging", "improvement"],
      },
      {
        slug: "5-3-prompt-remix",
        title: "Prompt Remix",
        titleKey: "kids.levels.5_3_prompt_remix.title",
        description: "Rewrite prompts for different outcomes",
        descriptionKey: "kids.levels.5_3_prompt_remix.description",
        world: 5,
        levelNumber: 3,
        concepts: ["variation", "adaptation"],
      },
      {
        slug: "5-4-graduation-day",
        title: "Graduation Day",
        titleKey: "kids.levels.5_4_graduation_day.title",
        description: "The final challenge - become a Prompt Master!",
        descriptionKey: "kids.levels.5_4_graduation_day.description",
        world: 5,
        levelNumber: 4,
        concepts: ["final", "mastery"],
      },
    ],
  },
  {
    number: 6,
    title: "Bulan: Bahasa Melayu",
    titleKey: "kids.worlds.6.title",
    slug: "bulan-bm",
    emoji: "🌕",
    color: "sky",
    levels: [
      {
        slug: "6-1-bm-kucing-peromfu",
        title: "Kucing Comel Peromfu",
        titleKey: "kids.levels.6_1_bm_kucing_peromfu.title",
        description: "Bantu Peromfu memilih kata kerja untuk melukis aksi kucing comel",
        descriptionKey: "kids.levels.6_1_bm_kucing_peromfu.description",
        world: 6,
        levelNumber: 1,
        concepts: ["kata-nama", "kata-kerja", "bina-ayat"],
      },
      {
        slug: "6-2-tatabahasa-kata-adjektif",
        title: "Kata Adjektif & Kembangan Ayat",
        titleKey: "kids.levels.6_2_tatabahasa_kata_adjektif.title",
        description: "Bantu Peromfu memilih kata adjektif tepat dan kembangkan ayat deskriptif bermakna",
        descriptionKey: "kids.levels.6_2_tatabahasa_kata_adjektif.description",
        world: 6,
        levelNumber: 2,
        concepts: ["kata-adjektif", "kembangan-ayat", "pancaindera"],
      },
      {
        slug: "6-3-tatabahasa-imbuhan-cerita",
        title: "Imbuhan Awalan, Akhiran & Kata Hubung Gabungan",
        titleKey: "kids.levels.6_3_tatabahasa_imbuhan_cerita.title",
        description: "Bimbing AI membina arahan prompt gabungan menggunakan imbuhan awalan, akhiran, dan kata hubung jitu",
        descriptionKey: "kids.levels.6_3_tatabahasa_imbuhan_cerita.description",
        world: 6,
        levelNumber: 3,
        concepts: ["imbuhan-awalan", "imbuhan-akhiran", "kata-hubung"],
      },,
      {
        slug: "6-4-bm-ayat-majmuk-peribahasa",
        title: "Ayat Majmuk & Peribahasa Dataran Tinggi",
        titleKey: "kids.levels.6_4_bm_ayat_majmuk_peribahasa.title",
        description: "Bimbing AI membina arahan ayat majmuk dan peribahasa kerjasama di Dataran Tinggi Bulan",
        descriptionKey: "kids.levels.6_4_bm_ayat_majmuk_peribahasa.description",
        world: 6,
        levelNumber: 4,
        concepts: ["ayat-majmuk","kata-hubung-pancangan","peribahasa"],
      }
    ],
  },
  {
    number: 7,
    title: "Marikh: Bahasa Inggeris",
    titleKey: "kids.worlds.7.title",
    slug: "marikh-english",
    emoji: "🔴",
    color: "rose",
    levels: [
      {
        slug: "7-1-english-colorful-toys",
        title: "Colorful Toys",
        titleKey: "kids.levels.7_1_english_colorful_toys.title",
        description: "Make polite requests and role-play with a toy shop assistant AI",
        descriptionKey: "kids.levels.7_1_english_colorful_toys.description",
        world: 7,
        levelNumber: 1,
        concepts: ["role-play", "polite-requests", "colors"],
      },
      {
        slug: "7-2-creative-writing-routines",
        title: "Creative Writing & Daily Routines",
        titleKey: "kids.levels.7_2_creative_writing_routines.title",
        description: "Guide AI with chronological connectors and descriptive words to write daily routine stories",
        descriptionKey: "kids.levels.7_2_creative_writing_routines.description",
        world: 7,
        levelNumber: 2,
        concepts: ["time-connectors", "daily-routines", "chronological-sequencing"],
      },
      {
        slug: "7-3-creative-writing-past-events",
        title: "Past Simple Verbs & Chronological Logs",
        titleKey: "kids.levels.7_3_creative_writing_past_events.title",
        description: "Guide AI in recording past Mars expedition logs with accurate past tense and chronological connectors",
        descriptionKey: "kids.levels.7_3_creative_writing_past_events.description",
        world: 7,
        levelNumber: 3,
        concepts: ["past-simple-verbs", "chronological-connectors", "expedition-log"],
      },,
      {
        slug: "7-4-english-past-continuous-adverbs",
        title: "Past Continuous & Vivid Manner Adverbs",
        titleKey: "kids.levels.7_4_english_past_continuous_adverbs.title",
        description: "Guide AI with ongoing Past Continuous action and descriptive manner adverbs in Hellas Planitia",
        descriptionKey: "kids.levels.7_4_english_past_continuous_adverbs.description",
        world: 7,
        levelNumber: 4,
        concepts: ["past-continuous","manner-adverbs","chronology"],
      }
    ],
  },
  {
    number: 8,
    title: "Zuhrah: Matematik",
    titleKey: "kids.worlds.8.title",
    slug: "zuhrah-matematik",
    emoji: "🟡",
    color: "amber",
    levels: [
      {
        slug: "8-1-matematik-tambah-bintang",
        title: "Kira Bintang di Zuhrah",
        titleKey: "kids.levels.8_1_matematik_tambah_bintang.title",
        description: "Bimbing AI mengira langkah demi langkah dan tetapkan format ayat matematik",
        descriptionKey: "kids.levels.8_1_matematik_tambah_bintang.description",
        world: 8,
        levelNumber: 1,
        concepts: ["tambah-asas", "format-jawapan", "langkah-demi-langkah"],
      },
      {
        slug: "8-2-matematik-darab-bahagi",
        title: "Operasi Darab & Bahagi Asas",
        titleKey: "kids.levels.8_2_matematik_darab_bahagi.title",
        description: "Bimbing AI menyelesaikan masalah darab dan bahagi secara langkah demi langkah",
        descriptionKey: "kids.levels.8_2_matematik_darab_bahagi.description",
        world: 8,
        levelNumber: 2,
        concepts: ["darab-asas", "bahagi-kumpulan", "langkah-demi-langkah"],
      },
      {
        slug: "8-3-matematik-darab-bajet",
        title: "Pendaraban Bersiri & Pengurusan Bajet Stesen",
        titleKey: "kids.levels.8_3_matematik_darab_bajet.title",
        description: "Bimbing AI mengira perolehan bekalan stesen dan mengurus kekangan bajet sehingga RM10,000",
        descriptionKey: "kids.levels.8_3_matematik_darab_bajet.description",
        world: 8,
        levelNumber: 3,
        concepts: ["pendaraban-nombor", "pengurusan-bajet", "kiraan-langkah-demi-langkah"],
      },,
      {
        slug: "8-4-matematik-pecahan-perpuluhan",
        title: "Pecahan Wajar & Penukaran Perpuluhan",
        titleKey: "kids.levels.8_4_matematik_pecahan_perpuluhan.title",
        description: "Kawal agihan tenaga bateri rover menggunakan pecahan wajar dan padanan perpuluhan di Beta Regio",
        descriptionKey: "kids.levels.8_4_matematik_pecahan_perpuluhan.description",
        world: 8,
        levelNumber: 4,
        concepts: ["pecahan-wajar","perpuluhan","agihan-kuasa"],
      }
    ],
  },
  {
    number: 9,
    title: "Utarid: Pendidikan Moral",
    titleKey: "kids.worlds.9.title",
    slug: "utarid-moral",
    emoji: "🟣",
    color: "purple",
    levels: [
      {
        slug: "9-1-moral-sahabat-prihatin",
        title: "Sahabat Prihatin",
        titleKey: "kids.levels.9_1_moral_sahabat_prihatin.title",
        description: "Bimbing AI memberikan nasihat yang empati dan tolong-menolong rakan sekelas",
        descriptionKey: "kids.levels.9_1_moral_sahabat_prihatin.description",
        world: 9,
        levelNumber: 1,
        concepts: ["tolong-menolong", "empati", "adab-sopan"],
      },
      {
        slug: "9-2-moral-keharmonian-keluarga",
        title: "Keharmonian & Tanggungjawab Keluarga",
        titleKey: "kids.levels.9_2_moral_keharmonian_keluarga.title",
        description: "Bimbing AI menghasilkan dialog bersopan santun dan memupuk keharmonian keluarga",
        descriptionKey: "kids.levels.9_2_moral_keharmonian_keluarga.description",
        world: 9,
        levelNumber: 2,
        concepts: ["santun-warga-emas", "keharmonian-keluarga", "empati-kerjasama"],
      },
      {
        slug: "9-3-moral-kerjasama-komuniti",
        title: "Kerjasama Warga Sekolah & Nada Santun Komuniti",
        titleKey: "kids.levels.9_3_moral_kerjasama_komuniti.title",
        description: "Bimbing AI menggunakan bahasa santun dan menyusun formula kepimpinan inklusif bagi aktiviti gotong-royong",
        descriptionKey: "kids.levels.9_3_moral_kerjasama_komuniti.description",
        world: 9,
        levelNumber: 3,
        concepts: ["kerjasama-sekolah", "bahasa-santun", "kepimpinan-inklusif"],
      },,
      {
        slug: "9-4-moral-tanggungjawab-komuniti",
        title: "Tanggungjawab Kejiranan & Hak Bersama",
        titleKey: "kids.levels.9_4_moral_tanggungjawab_komuniti.title",
        description: "Bimbing AI mengamalkan tanggungjawab kejiranan, toleransi dan gotong-royong di Rachmaninoff",
        descriptionKey: "kids.levels.9_4_moral_tanggungjawab_komuniti.description",
        world: 9,
        levelNumber: 4,
        concepts: ["tanggungjawab-kejiranan","hak-bersama","gotong-royong"],
      }
    ],
  },
  {
    number: 10,
    title: "Musytari: Sains",
    titleKey: "kids.worlds.10.title",
    slug: "musytari-sains",
    emoji: "🟠",
    color: "amber",
    levels: [
      {
        slug: "10-1-sains-benda-hidup",
        title: "Benda Hidup & Benda Bukan Hidup",
        titleKey: "kids.levels.10_1_sains_benda_hidup.title",
        description: "Bimbing AI memerhati dan membezakan ciri biologi benda hidup serta benda bukan hidup",
        descriptionKey: "kids.levels.10_1_sains_benda_hidup.description",
        world: 10,
        levelNumber: 1,
        concepts: ["benda-hidup", "ciri-biologi", "pemerhatian-sains"],
      },
      {
        slug: "10-2-sains-deria-tumbesaran",
        title: "Pemerhatian Deria & Kitaran Tumbesaran",
        titleKey: "kids.levels.10_2_sains_deria_tumbesaran.title",
        description: "Bimbing AI memerhati perubahan fizikal tumbesaran dan kitaran hidup organisma",
        descriptionKey: "kids.levels.10_2_sains_deria_tumbesaran.description",
        world: 10,
        levelNumber: 2,
        concepts: ["kitaran-hidup", "deria-saintifik", "tumbesaran-tumbuhan"],
      },
      {
        slug: "10-3-sains-haiwan-gigi-tumbuhan",
        title: "Kegigian Haiwan & Ciri Tumbuhan Saintifik",
        titleKey: "kids.levels.10_3_sains_haiwan_gigi_tumbuhan.title",
        description: "Bimbing AI mengelaskan struktur kegigian haiwan dan ciri penyesuaian tumbuhan dengan kata kunci saintifik",
        descriptionKey: "kids.levels.10_3_sains_haiwan_gigi_tumbuhan.description",
        world: 10,
        levelNumber: 3,
        concepts: ["kegigian-haiwan", "ciri-tumbuhan", "pengelasan-saintifik"],
      },,
      {
        slug: "10-4-sains-sifat-bahan-fotosintesis",
        title: "Sifat Bahan & Keperluan Fotosintesis",
        titleKey: "kids.levels.10_4_sains_sifat_bahan_fotosintesis.title",
        description: "Uji sifat bahan kubah dan keperluan fotosintesis daun di Jalur Khatulistiwa Musytari",
        descriptionKey: "kids.levels.10_4_sains_sifat_bahan_fotosintesis.description",
        world: 10,
        levelNumber: 4,
        concepts: ["sifat-bahan","fotosintesis","penebat-haba"],
      }
    ],
  },
  {
    number: 11,
    title: "Zuhal: Sejarah",
    titleKey: "kids.worlds.11.title",
    slug: "zuhal-sejarah",
    emoji: "🪐",
    color: "yellow",
    levels: [
      {
        slug: "11-1-sejarah-garis-masa",
        title: "Garis Masa Diri & Riwayat Keluarga",
        titleKey: "kids.levels.11_1_sejarah_garis_masa.title",
        description: "Bimbing AI menyusun kronologi peristiwa masa lampau dan temu bual keluarga yang bersopan",
        descriptionKey: "kids.levels.11_1_sejarah_garis_masa.description",
        world: 11,
        levelNumber: 1,
        concepts: ["kronologi", "garis-masa", "adab-temubual"],
      },
      {
        slug: "11-2-sejarah-sekolah-komuniti",
        title: "Identiti Sekolah & Warisan Komuniti",
        titleKey: "kids.levels.11_2_sejarah_sekolah_komuniti.title",
        description: "Bimbing AI mengenal pasti lambang identiti sekolah dan menghargai warisan komuniti setempat",
        descriptionKey: "kids.levels.11_2_sejarah_sekolah_komuniti.description",
        world: 11,
        levelNumber: 2,
        concepts: ["identiti-sekolah", "fakta-sejarah", "warisan-komuniti"],
      },
      {
        slug: "11-3-sejarah-kawasan-pemimpin",
        title: "Sejarah Kawasan Setempat & Peranan Pemimpin",
        titleKey: "kids.levels.11_3_sejarah_kawasan_pemimpin.title",
        description: "Bimbing AI meneroka asal-usul kawasan tempat tinggal dan menghargai sumbangan jasa pemimpin tempatan",
        descriptionKey: "kids.levels.11_3_sejarah_kawasan_pemimpin.description",
        world: 11,
        levelNumber: 3,
        concepts: ["sejarah-kawasan", "pemimpin-tempatan", "fakta-kronologi"],
      },,
      {
        slug: "11-4-sejarah-prasejarah-kerajaan-awal",
        title: "Zaman Prasejarah & Kerajaan Melayu Awal",
        titleKey: "kids.levels.11_4_sejarah_prasejarah_kerajaan_awal.title",
        description: "Bina garis masa prasejarah dan kegemilangan pelabuhan Kedah Tua di Titik Putih Zuhal",
        descriptionKey: "kids.levels.11_4_sejarah_prasejarah_kerajaan_awal.description",
        world: 11,
        levelNumber: 4,
        concepts: ["garis-masa-prasejarah","kedah-tua","arkeologi"],
      }
    ],
  },
  {
    number: 12,
    title: "Uranus: Reka Bentuk & Teknologi",
    titleKey: "kids.worlds.12.title",
    slug: "uranus-rbt",
    emoji: "🧊",
    color: "cyan",
    levels: [
      {
        slug: "12-1-rbt-bentuk-asas",
        title: "Bentuk Asas & Blok Binaan",
        titleKey: "kids.levels.12_1_rbt_bentuk_asas.title",
        description: "Bimbing AI mereka bentuk struktur kukuh menggunakan bentuk asas dan blok geometri 3D",
        descriptionKey: "kids.levels.12_1_rbt_bentuk_asas.description",
        world: 12,
        levelNumber: 1,
        concepts: ["bentuk-asas", "blok-geometri", "kestabilan-struktur"],
      },
      {
        slug: "12-2-rbt-alatan-cantuman",
        title: "Alatan Tangan & Kaedah Cantuman",
        titleKey: "kids.levels.12_2_rbt_alatan_cantuman.title",
        description: "Bimbing AI memilih alatan tangan yang selamat dan kaedah mencantum model berfungsi",
        descriptionKey: "kids.levels.12_2_rbt_alatan_cantuman.description",
        world: 12,
        levelNumber: 2,
        concepts: ["alatan-tangan", "kaedah-cantuman", "pemasangan-model"],
      },
      {
        slug: "12-3-rbt-algoritma-litar-elektrik",
        title: "Algoritma Berurutan & Komponen Litar Elektrik",
        titleKey: "kids.levels.12_3_rbt_algoritma_litar_elektrik.title",
        description: "Bimbing AI menyusun algoritma berurutan dan menentukan komponen litar elektrik berfungsi dengan selamat",
        descriptionKey: "kids.levels.12_3_rbt_algoritma_litar_elektrik.description",
        world: 12,
        levelNumber: 3,
        concepts: ["algoritma-berurutan", "litar-elektrik", "transduser-kawalan"],
      },,
      {
        slug: "12-4-rbt-pengaturcaraan-asas-scratch",
        title: "Pengaturcaraan Blok Scratch & Algoritma Jujukan",
        titleKey: "kids.levels.12_4_rbt_pengaturcaraan_asas_scratch.title",
        description: "Programkan algoritma jujukan visual rover di Dataran Kabus Metana Uranus",
        descriptionKey: "kids.levels.12_4_rbt_pengaturcaraan_asas_scratch.description",
        world: 12,
        levelNumber: 4,
        concepts: ["algoritma-jujukan","blok-scratch","carta-alir"],
      }
    ],
  },
  {
    number: 13,
    title: "Neptun: Pendidikan Seni Visual",
    titleKey: "kids.worlds.13.title",
    slug: "neptun-psv",
    emoji: "🎨",
    color: "blue",
    levels: [
      {
        slug: "13-1-psv-warna-imaginasi",
        title: "Warna Asas & Garisan Imaginasi",
        titleKey: "kids.levels.13_1_psv_warna_imaginasi.title",
        description: "Bimbing AI menghasilkan karya kreatif menggunakan warna primer dan corak garisan ekspresif",
        descriptionKey: "kids.levels.13_1_psv_warna_imaginasi.description",
        world: 13,
        levelNumber: 1,
        concepts: ["warna-primer", "corak-garisan", "imaginasi-visual"],
      },
      {
        slug: "13-2-psv-warna-sekunder-jalinan",
        title: "Warna Sekunder & Jalinan Sentuh",
        titleKey: "kids.levels.13_2_psv_warna_sekunder_jalinan.title",
        description: "Bimbing AI meneroka campuran warna sekunder dan menghasilkan karya dengan pelbagai jalinan sentuh",
        descriptionKey: "kids.levels.13_2_psv_warna_sekunder_jalinan.description",
        world: 13,
        levelNumber: 2,
        concepts: ["warna-sekunder", "jalinan-sentuh", "kanvas-seni"],
      },
      {
        slug: "13-3-psv-media-campuran-corak",
        title: "Karya Media Campuran & Eksplorasi Corak Visual",
        titleKey: "kids.levels.13_3_psv_media_campuran_corak.title",
        description: "Bimbing AI menghasilkan karya gubahan media campuran dan susunan corak visual berulang yang harmoni",
        descriptionKey: "kids.levels.13_3_psv_media_campuran_corak.description",
        world: 13,
        levelNumber: 3,
        concepts: ["media-campuran", "corak-visual", "harmoni-seni"],
      },,
      {
        slug: "13-4-psv-kolaj-cetakan",
        title: "Seni Kolaj & Cetakan Timbul Gelung Adams",
        titleKey: "kids.levels.13_4_psv_kolaj_cetakan.title",
        description: "Gubah karya media campuran menggunakan teknik kolaj dan cetakan timbul di Gelung Neptun",
        descriptionKey: "kids.levels.13_4_psv_kolaj_cetakan.description",
        world: 13,
        levelNumber: 4,
        concepts: ["kolaj-koyakan","cetakan-timbul","jalinan-tampak"],
      }
    ],
  },
];

export function getAllLevels(): Level[] {
  return worlds.flatMap((world) => world.levels);
}

/**
 * Earth-exclusive foundational prompt engineering curriculum (Worlds 1 to 5).
 * Worlds 6-9 (Moon, Mars, Venus, Mercury) are dedicated planetary subject worlds
 * navigated and explored via /planets 3D cartography.
 */
export const earthWorlds: World[] = worlds.filter((w) => w.number <= 5);

export function getEarthLevels(): Level[] {
  return earthWorlds.flatMap((world) => world.levels);
}

export function getLevelBySlug(slug: string): Level | undefined {
  return getAllLevels().find((level) => level.slug === slug);
}

export function getWorldByNumber(worldNumber: number): World | undefined {
  return worlds.find((world) => world.number === worldNumber);
}

export function getAdjacentLevels(slug: string): { prev?: Level; next?: Level } {
  const levels = getAllLevels();
  const index = levels.findIndex((level) => level.slug === slug);
  return {
    prev: index > 0 ? levels[index - 1] : undefined,
    next: index < levels.length - 1 ? levels[index + 1] : undefined,
  };
}

export function getLevelIndex(slug: string): number {
  return getAllLevels().findIndex((level) => level.slug === slug);
}

export function getTotalLevels(): number {
  return getAllLevels().length;
}
