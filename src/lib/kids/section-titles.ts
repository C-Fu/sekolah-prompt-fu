/**
 * Localized Section Title Registry for Kids Lessons
 * Provides explicit, ordered BM and EN titles for each Section within lesson MDX.
 *
 * Rules:
 * - Specific, natural titles derived from lesson headings, activities, and pedagogical flow.
 * - Indexed in exact source Section order (0-based) for both locales.
 * - Covers all 23 registered lesson slugs across Earth (Worlds 1-5) and Planets (Worlds 6-9).
 * - Missing/unknown locale, slug, or index returns undefined (no silent fallback).
 */

export interface SectionTitleLookup {
  en: string[];
  ms: string[];
}

export const ALL_LESSON_SECTION_TITLES: Record<string, SectionTitleLookup> = {
  // ==========================================
  // WORLD 1 — Meet Peromfu & Prompting Basics
  // ==========================================
  "1-1-meet-peromfu": {
    en: [
      "Meet Peromfu",
      "What is AI?",
      "How Peromfu Learns",
      "How Do I Think?",
      "Predicting Next Words",
      "What is a Prompt?",
      "Power of Good Prompts",
      "Let's Try It",
      "Quick Quiz",
      "Lesson Complete",
    ],
    ms: [
      "Kenali Peromfu",
      "Apa Itu AI?",
      "Bagaimana Peromfu Belajar",
      "Bagaimana Saya Berfikir?",
      "Meneka Perkataan Seterusnya",
      "Apa Itu Prompt?",
      "Kuasa Prompt yang Bagus",
      "Mari Cuba",
      "Kuiz Pantas",
      "Pelajaran Selesai",
    ],
  },
  "1-2-first-words": {
    en: [
      "Welcome Back",
      "The Magic of Words",
      "Building Better Prompts",
      "Drag the Pieces",
      "Fill in the Blanks",
      "Your Turn to Choose",
      "Great Job",
    ],
    ms: [
      "Selamat Kembali",
      "Keajaiban Perkataan",
      "Membina Prompt yang Lebih Bagus",
      "Seret Bahagian",
      "Isi Tempat Kosong",
      "Giliran Anda Memilih",
      "Kerja Bagus",
    ],
  },
  "1-3-being-clear": {
    en: [
      "Superstar Welcome",
      "Why Being Clear Matters",
      "Clear vs Unclear",
      "Spot the Clear Request",
      "The Clarity Challenge",
      "Fill in Clear Details",
      "Golden Rules of Clarity",
      "Final Clarity Quiz",
      "World 1 Complete",
    ],
    ms: [
      "Selamat Datang Bintang",
      "Kenapa Menjadi Jelas Itu Penting",
      "Jelas Lawan Tidak Jelas",
      "Cari Permintaan yang Jelas",
      "Cabaran Kejelasan",
      "Isi Butiran yang Jelas",
      "Peraturan Emas Kejelasan",
      "Kuiz Kejelasan Akhir",
      "Dunia 1 Selesai",
    ],
  },

  // ==========================================
  // WORLD 2 — Clarity Castle & Details
  // ==========================================
  "2-1-missing-details": {
    en: [
      "Welcome to Clarity Castle",
      "The Mystery of Missing Details",
      "The Problem with Vague Prompts",
      "Why Specifics Help",
      "Practice Spotting Details",
      "Fix the Vague Prompt",
      "Complete the Details",
      "Castle Explorer Complete",
    ],
    ms: [
      "Selamat Datang ke Istana Kejelasan",
      "Misteri Butiran yang Hilang",
      "Masalah dengan Prompt yang Kabur",
      "Kenapa Butiran Khusus Membantu",
      "Latihan Mengesan Butiran",
      "Baiki Prompt yang Kabur",
      "Lengkapkan Butiran",
      "Penerokaan Istana Selesai",
    ],
  },
  "2-2-who-and-what": {
    en: [
      "Mastering Who and What",
      "Meet the Duo: Who and What",
      "The Power of Who and What",
      "Find the Missing Piece",
      "Build a Who and What Prompt",
      "Combine Who and What",
      "The Who and What Formula",
      "Who and What Challenge",
      "Great Work",
    ],
    ms: [
      "Menguasai Siapa dan Apa",
      "Kenali Pasangan: Siapa dan Apa",
      "Kuasa Siapa dan Apa",
      "Cari Bahagian yang Hilang",
      "Bina Prompt Siapa dan Apa",
      "Gabungkan Siapa dan Apa",
      "Formula Siapa dan Apa",
      "Cabaran Siapa dan Apa",
      "Kerja Cemerlang",
    ],
  },
  "2-3-when-and-where": {
    en: [
      "Adding Time and Place",
      "Meet the Next Duo: When and Where",
      "Why When and Where Matter",
      "Where Does It Belong?",
      "Practice When and Where",
      "Build the Setting",
      "The 4-Part Prompt Formula",
      "The 4-Part Challenge",
      "Awesome Job",
    ],
    ms: [
      "Menambah Masa dan Tempat",
      "Kenali Pasangan: Bila dan Di Mana",
      "Kenapa Bila dan Di Mana Penting",
      "Di Mana Tempatnya?",
      "Latihan Bila dan Di Mana",
      "Bina Suasana Tempat",
      "Formula Prompt 4 Bahagian",
      "Cabaran 4 Bahagian",
      "Hebat Sekali",
    ],
  },
  "2-4-detail-detective": {
    en: [
      "Detective Badge Ready",
      "The 4 Clues of Great Prompts",
      "Become a Detail Detective",
      "Spot the Missing Clue",
      "The Ultimate Prompt Mystery",
      "Fill in All 4 Clues",
      "Write Like a Detective",
      "Final Detective Case",
      "World 2 Complete",
    ],
    ms: [
      "Lencana Detektif Sedia",
      "4 Petunjuk Prompt Hebat",
      "Menjadi Detektif Butiran",
      "Kesan Petunjuk yang Hilang",
      "Misteri Prompt Terhebat",
      "Isi Semua 4 Petunjuk",
      "Tulis Seperti Detektif",
      "Kes Detektif Terakhir",
      "Dunia 2 Selesai",
    ],
  },

  // ==========================================
  // WORLD 3 — Context Caves
  // ==========================================
  "3-1-setting-the-scene": {
    en: [
      "Welcome to Context Caves",
      "Why Context Changes Everything",
      "What is Context?",
      "See the Difference",
      "Setting the Scene",
      "Practice Setting Context",
      "Excellent Start",
    ],
    ms: [
      "Selamat Datang ke Gua Konteks",
      "Kenapa Konteks Mengubah Segalanya",
      "Apa Itu Konteks?",
      "Lihat Perbezaannya",
      "Menetapkan Adegan",
      "Berlatih Menetapkan Konteks",
      "Permulaan yang Cemerlang",
    ],
  },
  "3-2-show-dont-tell": {
    en: [
      "The Secret of Good Examples",
      "The Power of Examples",
      "Learn the Pattern",
      "Why Examples Help",
      "See the Difference",
      "Show Your Style",
      "Give Examples",
      "Create Your Example-Prompt",
      "Examples Are Powerful",
    ],
    ms: [
      "Rahsia Contoh yang Baik",
      "Kuasa Contoh",
      "Pelajari Coraknya",
      "Kenapa Contoh Membantu",
      "Lihat Perbezaannya",
      "Tunjukkan Gaya Anda",
      "Berikan Contoh",
      "Cipta Prompt-Contoh Anda",
      "Contoh Itu Berkuasa",
    ],
  },
  "3-3-format-finder": {
    en: [
      "Welcome to Formats",
      "What is a Format?",
      "Why Format Matters",
      "Format Makes a Difference",
      "Choose Your Format",
      "Format Practice",
      "Pick Your Format",
      "Format Master",
    ],
    ms: [
      "Selamat Datang ke Dunia Format",
      "Apa Itu Format?",
      "Kenapa Format Penting",
      "Format Membuat Perbezaan",
      "Pilih Format Anda",
      "Latihan Format",
      "Tentukan Format Anda",
      "Pakar Format",
    ],
  },
  "3-4-context-champion": {
    en: [
      "Final Challenge of Context Caves",
      "The Context Champion Checklist",
      "Putting It All Together",
      "Champion Challenge 1",
      "Champion Challenge 2",
      "Build a Champion Prompt",
      "Create Your Champion Prompt",
      "Congratulations Champion",
    ],
    ms: [
      "Cabaran Akhir Gua Konteks",
      "Senarai Semak Jaguh Konteks",
      "Menggabungkan Segalanya",
      "Cabaran Jaguh 1",
      "Cabaran Jaguh 2",
      "Bina Prompt Jaguh",
      "Cipta Prompt Jaguh Anda",
      "Tahniah Jaguh",
    ],
  },

  // ==========================================
  // WORLD 4 — Creation Canyon
  // ==========================================
  "4-1-pretend-time": {
    en: [
      "Welcome to Creation Canyon",
      "What is Role-Play?",
      "Why Role-Play Sparks Imagination",
      "See Role-Play in Action",
      "Choose Your Character",
      "Create a Role-Play Prompt",
      "Build Your Own Role-Play",
      "Role-Play Master",
    ],
    ms: [
      "Selamat Datang ke Gaung Penciptaan",
      "Apa Itu Main Peranan?",
      "Kenapa Main Peranan Mencetus Imaginasi",
      "Lihat Main Peranan Beraksi",
      "Pilih Watak Anda",
      "Cipta Prompt Main Peranan",
      "Bina Main Peranan Anda Sendiri",
      "Pakar Main Peranan",
    ],
  },
  "4-2-story-starters": {
    en: [
      "Welcome Back to Creation Canyon",
      "AI as Your Co-Author",
      "The Formula for Story Starters",
      "Story Starters That Work",
      "Continue the Adventure",
      "Start Your Story",
      "Create Your Story Prompt",
      "Story Creator",
    ],
    ms: [
      "Selamat Kembali ke Gaung Penciptaan",
      "AI Sebagai Penulis Bersama",
      "Formula Pembuka Cerita",
      "Pembuka Cerita Yang Berkesan",
      "Teruskan Pengembaraan",
      "Mulakan Cerita Anda",
      "Cipta Prompt Cerita Anda",
      "Pencipta Cerita",
    ],
  },
  "4-3-character-creator": {
    en: [
      "Personality Powers",
      "Give AI a Personality",
      "Why Personality Matters",
      "Personality Makes a Difference",
      "Match the Mood",
      "Create a Character",
      "Design Your AI Personality",
      "Personality Master",
    ],
    ms: [
      "Kuasa Personaliti",
      "Beri AI Personaliti",
      "Kenapa Personaliti Penting",
      "Personaliti Membuat Perbezaan",
      "Padankan Mood",
      "Cipta Satu Watak",
      "Reka Personaliti AI Anda",
      "Pakar Personaliti",
    ],
  },
  "4-4-world-builder": {
    en: [
      "Welcome to World Building",
      "Building Imaginary Worlds",
      "Rules of Your World",
      "World Building in Action",
      "Expand Your World",
      "Create Your World Prompt",
      "Design Your World",
      "Master World Builder",
    ],
    ms: [
      "Selamat Datang ke Pembinaan Dunia",
      "Membina Dunia Imaginasi",
      "Peraturan Dunia Anda",
      "Pembinaan Dunia Beraksi",
      "Kembangkan Dunia Anda",
      "Cipta Prompt Dunia Anda",
      "Reka Dunia Anda",
      "Pakar Pembina Dunia",
    ],
  },

  // ==========================================
  // WORLD 5 — Master Mountain & Graduation
  // ==========================================
  "5-1-perfect-prompt": {
    en: [
      "Welcome to Master Mountain",
      "The Master Checklist",
      "Think Step by Step",
      "Master Formula Tips",
      "Master Challenge 1",
      "Master Challenge 2",
      "Build a Master Prompt",
      "Create Your Master Prompt",
      "Master Skills Unlocked",
    ],
    ms: [
      "Selamat Datang ke Gunung Pakar",
      "Senarai Semak Master",
      "Fikir Langkah Demi Langkah",
      "Tip Formula Master",
      "Cabaran Master 1",
      "Cabaran Master 2",
      "Bina Prompt Master",
      "Cipta Prompt Master Anda",
      "Kemahiran Master Terbuka",
    ],
  },
  "5-2-fix-it-up": {
    en: [
      "Welcome to Prompt Clinic",
      "Spot the Problems",
      "Be the Prompt Doctor",
      "Why Spotting Weakness Helps",
      "Find the Fix",
      "Improve This Prompt",
      "Fix the Prompt",
      "Upgrade Challenge",
      "Prompt Fixer",
    ],
    ms: [
      "Selamat Datang ke Klinik Prompt",
      "Kenal Pasti Masalah",
      "Jadilah Doktor Prompt",
      "Kenapa Membaiki Prompt Penting",
      "Cari Pembaikan",
      "Baiki Prompt Ini",
      "Baiki Prompt Itu",
      "Cabaran Penambahbaikan",
      "Pembaiki Prompt",
    ],
  },
  "5-3-prompt-remix": {
    en: [
      "Ready to Remix",
      "Same Topic Different Results",
      "Try the Prompt Lab",
      "The Power of Remixing",
      "See the Remix",
      "Remix for Different Goals",
      "Try Different Remixes",
      "Create Your Remix",
      "Remix Master",
    ],
    ms: [
      "Sedia untuk Remix",
      "Topik Sama Hasil Berbeza",
      "Cuba Makmal Prompt",
      "Kuasa Mengadun Semula",
      "Lihat Adunan Semula",
      "Adun Semula untuk Matlamat Berbeza",
      "Cuba Adunan Semula Berbeza",
      "Cipta Adunan Semula Anda",
      "Pakar Adunan Semula",
    ],
  },
  "5-4-graduation-day": {
    en: [
      "Welcome to Graduation Day",
      "Look How Far You Have Come",
      "Proud of Your Journey",
      "Final Challenge 1",
      "Final Challenge 2",
      "The Ultimate Prompt Challenge",
      "Create Your Graduation Masterpiece",
      "You Did It",
    ],
    ms: [
      "Selamat Datang ke Hari Graduasi",
      "Lihat Betapa Jauhnya Anda Datang",
      "Bangga dengan Perjalanan Anda",
      "Cabaran Akhir 1",
      "Cabaran Akhir 2",
      "Cabaran Prompt Terunggul",
      "Cipta Karya Graduasi Anda",
      "Anda Berjaya",
    ],
  },

  // ==========================================
  // WORLDS 6-9 — Planetary Subject Missions
  // ==========================================
  "6-1-bm-kucing-peromfu": {
    en: [
      "Welcome to Mars: Malay Language Mission",
      "The Tale of Peromfu's Cat",
      "Challenge 1: Rhyme Words & Adjectives",
      "Challenge 2: Action Verbs & Dialogue",
      "Challenge 3: Magic Words of Politeness",
      "Challenge 4: Prompt Doctor Fix",
      "Mastery Boss: Malay Champion",
    ],
    ms: [
      "Selamat Datang ke Marikh: Misi Bahasa Melayu",
      "Kisah Kucing Peromfu",
      "Cabaran 1: Rima Kata & Kata Sifat",
      "Cabaran 2: Kata Kerja & Dialog Pantas",
      "Cabaran 3: Kata Ajaib Kesantunan",
      "Cabaran 4: Doktor Prompt Baiki Arahan",
      "Cabaran Unggul: Jaguh Bahasa Melayu",
    ],
  },
  "6-2-tatabahasa-kata-adjektif": {
    en: [
      "Welcome to the Moon: Bahasa Melayu Mission",
      "The Power of Adjectives",
      "Challenge 1: Choose the Specific Adjective",
      "Challenge 2: Build an Expanded Sentence Prompt",
      "Challenge 3: Add Sensory Details",
      "Challenge 4: Prompt Doctor — Heal the Vague Prompt",
      "Mastery Boss: Moon Adjective Champion",
    ],
    ms: [
      "Selamat Datang ke Bulan: Misi Bahasa Melayu",
      "Kuasa Kata Adjektif",
      "Cabaran 1: Pilih Kata Adjektif Yang Tepat",
      "Cabaran 2: Bina Prompt Kembangan Ayat",
      "Cabaran 3: Tambah Butiran Pancaindera",
      "Cabaran 4: Doktor Prompt — Rawat Arahan Kabur",
      "Cabaran Unggul: Jaguh Kata Adjektif Bulan",
    ],
  },
  "7-1-english-colorful-toys": {
    en: [
      "Welcome to Jupiter: English Language Mission",
      "The Toy Shop Explorer",
      "Challenge 1: Color & Object Keywords",
      "Challenge 2: Toy Shop Role-Play Prompt",
      "Challenge 3: Magic Words Dialogue",
      "Challenge 4: Fix the Toy Request",
      "Mastery Boss: English Dialogue Master",
    ],
    ms: [
      "Selamat Datang ke Musytari: Misi Bahasa Inggeris",
      "Peneroka Kedai Mainan",
      "Cabaran 1: Kata Kunci Warna & Objek",
      "Cabaran 2: Prompt Peranan Pembantu Kedai",
      "Cabaran 3: Kata Ajaib Perbualan Santun",
      "Cabaran 4: Doktor Prompt Baiki Arahan Mainan",
      "Cabaran Unggul: Jaguh Dialog English",
    ],
  },
  "7-2-creative-writing-routines": {
    en: [
      "Welcome to Mars: English Language Mission",
      "Chronological Sequence Connectors",
      "Challenge 1: Choose the Sequence Connector",
      "Challenge 2: Assemble the Chronological Story Chain",
      "Challenge 3: Daily Routine Magic Words",
      "Challenge 4: Prompt Doctor — Fix the Jumbled Story",
      "Mastery Boss: Mars Storytelling Champion",
    ],
    ms: [
      "Selamat Datang ke Marikh: Misi Bahasa Inggeris",
      "Kata Penghubung Urutan Kronologi",
      "Cabaran 1: Pilih Kata Urutan Masa",
      "Cabaran 2: Susun Rantaian Cerita Mengikut Urutan",
      "Cabaran 3: Kata Ajaib Rutin Keluarga",
      "Cabaran 4: Doktor Prompt — Rawat Cerita Bercelaru",
      "Cabaran Unggul: Jaguh Penceritaan Marikh",
    ],
  },
  "8-1-matematik-tambah-bintang": {
    en: [
      "Welcome to Venus: Mathematics Mission",
      "Why Math Needs Clear Steps",
      "Challenge 1: Count Stars Step by Step",
      "Challenge 2: Constrain Output Format",
      "Challenge 3: Assemble Math Instructions",
      "Challenge 4: Fix the Vague Math Prompt",
      "Mastery Boss: Cosmic Math Champion",
    ],
    ms: [
      "Selamat Datang ke Zuhrah: Misi Matematik",
      "Kenapa Matematik Perlu Langkah Jelas",
      "Cabaran 1: Kira Bintang Langkah Demi Langkah",
      "Cabaran 2: Tetapkan Format Jawapan",
      "Cabaran 3: Susun Formula Prompt Matematik",
      "Cabaran 4: Rawat Prompt Matematik Kabur",
      "Cabaran Unggul: Jaguh Matematik Angkasa",
    ],
  },
  "8-2-matematik-darab-bahagi": {
    en: [
      "Welcome to Venus: Mathematics Mission",
      "Multiplication Arrays & Fair Sharing",
      "Challenge 1: Calculate Battery Packs Step by Step",
      "Challenge 2: Assemble the Math Prompt Formula",
      "Challenge 3: Prompt vs Mistake — Equal Sharing Division",
      "Challenge 4: Prompt Doctor — Heal the Shopping Budget under RM100",
      "Mastery Boss: Venus Math Champion",
    ],
    ms: [
      "Selamat Datang ke Zuhrah: Misi Matematik",
      "Konsep Darab & Pembahagian Sama Rata",
      "Cabaran 1: Kira Sel Bateri Secara Langkah Demi Langkah",
      "Cabaran 2: Susun Formula Prompt Matematik",
      "Cabaran 3: Prompt vs Kesilapan — Pembahagian Sama Rata",
      "Cabaran 4: Doktor Prompt — Rawat Belanjawan Wang Bawah RM100",
      "Cabaran Unggul: Jaguh Matematik Zuhrah",
    ],
  },
  "9-1-moral-sahabat-prihatin": {
    en: [
      "Welcome to Mercury: Moral Education Mission",
      "Supporting Our Classmates",
      "Challenge 1: Empathetic Advice Doctor",
      "Challenge 2: Sincere Encouragement Choice",
      "Challenge 3: Assemble Caring Support Prompt",
      "Challenge 4: Words of Encouragement",
      "Mastery Boss: Ambassador of Caring Values",
    ],
    ms: [
      "Selamat Datang ke Utarid: Misi Pendidikan Moral",
      "Membantu Rakan Sekelas",
      "Cabaran 1: Nasihat Moral Yang Prihatin",
      "Cabaran 2: Bantuan Ikhlas vs Kesilapan",
      "Cabaran 3: Susun Prompt Tindakan Prihatin",
      "Cabaran 4: Kata Ajaib Nilai Murni",
      "Cabaran Unggul: Duta Sahabat Prihatin",
    ],
  },
  "9-2-moral-keharmonian-keluarga": {
    en: [
      "Welcome to Mercury: Moral Education Mission",
      "Empathetic Persona & Family Harmony",
      "Challenge 1: Choose a Respectful Tone for Elders",
      "Challenge 2: Assemble the Family Assistance Prompt",
      "Challenge 3: Prompt vs Mistake — Peaceful Conflict Resolution",
      "Challenge 4: Prompt Doctor — Transform Demands into Loving Cooperation",
      "Mastery Boss: Mercury Family Harmony Champion",
    ],
    ms: [
      "Selamat Datang ke Utarid: Misi Pendidikan Moral",
      "Persona Empati & Keharmonian Keluarga",
      "Cabaran 1: Pilih Nada Santun Bersama Warga Emas",
      "Cabaran 2: Susun Prompt Bantuan Keluarga",
      "Cabaran 3: Prompt vs Kesilapan — Selesaikan Perselisihan Faham",
      "Cabaran 4: Doktor Prompt — Rawat Arahan Kasar Menjadi Kerjasama Mesra",
      "Cabaran Unggul: Duta Keharmonian Keluarga Utarid",
    ],
  },
  "10-1-sains-benda-hidup": {
    en: [
      "Welcome to Jupiter: Science Mission",
      "Living vs Non-Living Traits",
      "Challenge 1: Identify Living Characteristics",
      "Challenge 2: Observation Prompt vs Mistake",
      "Challenge 3: Heal the Science Prompt",
      "Challenge 4: Assemble Science Prompt Formula",
      "Challenge 5: Exploring the Natural World",
      "Mastery Boss: Jupiter Science Champion",
    ],
    ms: [
      "Selamat Datang ke Musytari: Misi Sains",
      "Ciri Benda Hidup & Bukan Hidup",
      "Cabaran 1: Kenal Pasti Ciri Benda Hidup",
      "Cabaran 2: Prompt Pemerhatian vs Kesilapan",
      "Cabaran 3: Rawat Arahan Sains",
      "Cabaran 4: Susun Formula Prompt Sains",
      "Cabaran 5: Kata Ajaib Penerokaan Alam",
      "Cabaran Unggul: Jaguh Sains Musytari",
    ],
  },
  "10-2-sains-deria-tumbesaran": {
    en: [
      "Welcome to Jupiter: Science Mission",
      "Physical Growth & Sensory Attributes",
      "Challenge 1: Choose Frog Life Cycle Attributes",
      "Challenge 2: Comparative Prompt vs Mistake",
      "Challenge 3: Assemble the Science Prompt Formula",
      "Challenge 4: Prompt Doctor — Heal the Plant Growth Prompt",
      "Mastery Boss: Jupiter Science Champion",
    ],
    ms: [
      "Selamat Datang ke Musytari: Misi Sains",
      "Tumbesaran Fizikal & Sifat Deria",
      "Cabaran 1: Pilih Atribut Kitaran Hidup Katak",
      "Cabaran 2: Prompt Perbandingan vs Kesilapan",
      "Cabaran 3: Susun Formula Perbandingan Sains",
      "Cabaran 4: Doktor Prompt — Rawat Arahan Tumbesaran",
      "Cabaran Unggul: Jaguh Sains Musytari",
    ],
  },
  "11-1-sejarah-garis-masa": {
    en: [
      "Welcome to Saturn: History Mission",
      "Chronological Sequence & Respect",
      "Challenge 1: Chronological Time Keywords",
      "Challenge 2: Courteous Interview vs Rude Request",
      "Challenge 3: Heal the Timeline Prompt",
      "Challenge 4: Assemble Chronological Prompt Formula",
      "Challenge 5: Meaningful Milestones",
      "Mastery Boss: Saturn History Champion",
    ],
    ms: [
      "Selamat Datang ke Zuhal: Misi Sejarah",
      "Urutan Kronologi & Adab Bertanya",
      "Cabaran 1: Kata Penanda Masa Kronologi",
      "Cabaran 2: Prompt Temu Bual Santun vs Kasar",
      "Cabaran 3: Rawat Arahan Garis Masa",
      "Cabaran 4: Susun Formula Prompt Kronologi",
      "Cabaran 5: Kata Ajaib Garis Masa Bermakna",
      "Cabaran Unggul: Jaguh Sejarah Zuhal",
    ],
  },
  "11-2-sejarah-sekolah-komuniti": {
    en: [
      "Welcome to Saturn: History Mission",
      "School Identity Symbols & Community Heritage",
      "Challenge 1: Identify School Identity Symbols",
      "Challenge 2: Historical Fact vs Myth Prompt",
      "Challenge 3: Assemble the Community Heritage Formula",
      "Challenge 4: Prompt Doctor — Heal the School History Prompt",
      "Mastery Boss: Saturn History Champion",
    ],
    ms: [
      "Selamat Datang ke Zuhal: Misi Sejarah",
      "Lambang Identiti Sekolah & Warisan Komuniti",
      "Cabaran 1: Kenal Pasti Lambang Identiti Sekolah",
      "Cabaran 2: Prompt Sejarah vs Kesilapan",
      "Cabaran 3: Susun Formula Perbandingan Sejarah",
      "Cabaran 4: Doktor Prompt — Rawat Sejarah Sekolah",
      "Cabaran Unggul: Jaguh Sejarah Zuhal",
    ],
  },
  "12-1-rbt-bentuk-asas": {
    en: [
      "Welcome to Uranus: Design & Tech Mission",
      "3D Building Blocks & Stability",
      "Challenge 1: Choose a Sturdy Structural Base",
      "Challenge 2: Geometric Prompt vs Design Mistake",
      "Challenge 3: Heal the Builder Prompt",
      "Challenge 4: Arrange Design Prompt Formula",
      "Challenge 5: Planetary Rover Vehicle",
      "Ultimate Challenge: Uranus Design Champion",
    ],
    ms: [
      "Selamat Datang ke Uranus: Misi RBT",
      "Blok Geometri & Kestabilan Struktur",
      "Cabaran 1: Pilih Tapak Struktur yang Kukuh",
      "Cabaran 2: Prompt Geometri vs Kesilapan Reka Bentuk",
      "Cabaran 3: Rawat Arahan Jurubina",
      "Cabaran 4: Susun Formula Prompt Reka Bentuk",
      "Cabaran 5: Kata Ajaib Kenderaan Penjelajah Angkasa",
      "Cabaran Unggul: Jaguh Reka Bentuk Uranus",
    ],
  },
  "12-2-rbt-alatan-cantuman": {
    en: [
      "Welcome to Uranus: Design & Tech Mission",
      "Hand Tools & Safe Model Assembly",
      "Challenge 1: Choose the Right Hand Tool",
      "Challenge 2: Assembly Prompt vs Mistake",
      "Challenge 3: Arrange the Sequential Fastening Formula",
      "Challenge 4: Prompt Doctor — Heal the Model Assembly Prompt",
      "Mastery Boss: Uranus Design Champion",
    ],
    ms: [
      "Selamat Datang ke Uranus: Misi RBT",
      "Alatan Tangan & Cantuman Model Selamat",
      "Cabaran 1: Pilih Alatan Tangan yang Tepat",
      "Cabaran 2: Prompt Pemasangan vs Kesilapan",
      "Cabaran 3: Susun Formula Cantuman Berurutan",
      "Cabaran 4: Doktor Prompt — Rawat Arahan Membina Model",
      "Cabaran Unggul: Jaguh RBT Uranus",
    ],
  },
  "13-1-psv-warna-imaginasi": {
    en: [
      "Welcome to Neptune: Visual Arts Mission",
      "Primary Colors & Expressive Lines",
      "Challenge 1: Choose Primary Colors & Expressive Lines",
      "Challenge 2: Visual Art Prompt vs Sketch Mistake",
      "Challenge 3: Heal the Young Artist Prompt",
      "Challenge 4: Arrange Visual Art Prompt Formula",
      "Challenge 5: Neptune Tempest Canvas",
      "Ultimate Challenge: Neptune Art Champion",
    ],
    ms: [
      "Selamat Datang ke Neptun: Misi Seni Visual",
      "Warna Primer & Corak Garisan Seni",
      "Cabaran 1: Pilih Warna Asas dan Garisan Seni",
      "Cabaran 2: Prompt Seni Visual vs Kesilapan Lakaran",
      "Cabaran 3: Rawat Arahan Pelukis Cilik",
      "Cabaran 4: Susun Formula Prompt Seni Visual",
      "Cabaran 5: Kata Ajaib Kanvas Ribut Neptun",
      "Cabaran Unggul: Jaguh Seni Neptun",
    ],
  },
  "13-2-psv-warna-sekunder-jalinan": {
    en: [
      "Welcome to Neptune: Visual Arts Mission",
      "Secondary Color Mixing & Tactile Textures",
      "Challenge 1: Secondary Color Mixing Formula",
      "Challenge 2: Visual Descriptive Prompt vs Mistake",
      "Challenge 3: Arrange the Visual Arts & Texture Formula",
      "Challenge 4: Prompt Doctor — Heal the Art Painting Prompt",
      "Mastery Boss: Neptune Visual Arts Champion",
    ],
    ms: [
      "Selamat Datang ke Neptun: Misi Seni Visual",
      "Campuran Warna Sekunder & Jalinan Sentuh",
      "Cabaran 1: Campuran Warna Sekunder",
      "Cabaran 2: Prompt Visual Deskriptif vs Kesilapan",
      "Cabaran 3: Susun Formula Seni Visual & Jalinan",
      "Cabaran 4: Doktor Prompt — Rawat Arahan Seni Lukis",
      "Cabaran Unggul: Jaguh Seni Neptun",
    ],
  },
  "6-3-tatabahasa-imbuhan-cerita": {
    en: [
      "Welcome to the Moon: Bahasa Melayu Mission",
      "Simultaneous Conjunctions & Action Expansion",
      "Challenge 1: Choose the Simultaneous Conjunction",
      "Challenge 2: Build a Compound Sequence Prompt",
      "Challenge 3: Scientific Affix Verbs",
      "Challenge 4: Prompt Doctor — Heal the Vague Command",
      "Mastery Boss: Lunar Grammar Champion",
    ],
    ms: [
      "Selamat Datang ke Bulan: Misi Bahasa Melayu",
      "Kata Hubung Serentak & Huraian Tindakan",
      "Cabaran 1: Pilih Kata Hubung Serentak",
      "Cabaran 2: Bina Prompt Kembangan Bersiri",
      "Cabaran 3: Kata Berimbuhan Saintifik",
      "Cabaran 4: Doktor Prompt — Rawat Arahan Kabur",
      "Cabaran Unggul: Jaguh Tatabahasa Bulan",
    ],
  },
  "7-3-creative-writing-past-events": {
    en: [
      "Welcome to Mars: English Expedition Log",
      "Past Simple Verbs & Chronological Flow",
      "Challenge 1: Choose the Past Simple Verb",
      "Challenge 2: Assemble the Chronological Expedition Chain",
      "Challenge 3: Compare Chronological Precision",
      "Challenge 4: Prompt Doctor — Heal the Expedition Log",
      "Mastery Boss: Mars Storytelling Champion",
    ],
    ms: [
      "Selamat Datang ke Marikh: Log Ekspedisi Bahasa Inggeris",
      "Kata Kerja Bentuk Lampau & Aliran Kronologi",
      "Cabaran 1: Pilih Kata Kerja Bentuk Lampau",
      "Cabaran 2: Susun Rantaian Ekspedisi Kronologi",
      "Cabaran 3: Bandingkan Ketepatan Kronologi",
      "Cabaran 4: Doktor Prompt — Rawat Log Ekspedisi",
      "Cabaran Unggul: Jaguh Penceritaan Marikh",
    ],
  },
  "8-3-matematik-darab-bajet": {
    en: [
      "Welcome to Venus: Mathematics Mission",
      "Multiplication & Station Budget Constraints",
      "Challenge 1: Calculate Meal Ration Supplies Step by Step",
      "Challenge 2: Assemble the Logistics Budget Prompt",
      "Challenge 3: Prompt vs Mistake — Station Supply Procurement",
      "Challenge 4: Prompt Doctor — Heal Station Battery Procurement",
      "Mastery Boss: Venus Budget Master",
    ],
    ms: [
      "Selamat Datang ke Zuhrah: Misi Matematik",
      "Pendaraban Bersiri & Had Belanjawan Stesen",
      "Cabaran 1: Kira Pesanan Bekalan Makanan Langkah Demi Langkah",
      "Cabaran 2: Susun Prompt Kekangan Bajet Logistik",
      "Cabaran 3: Prompt vs Kesilapan — Senarai Barangan Stesen",
      "Cabaran 4: Doktor Prompt — Rawat Belanjawan Bateri Stesen",
      "Cabaran Unggul: Pakar Pengurus Bajet Zuhrah",
    ],
  },
  "9-3-moral-kerjasama-komuniti": {
    en: [
      "Welcome to Mercury: Civic & Moral Education Mission",
      "Community Cooperation & Courteous Tone",
      "Challenge 1: Choose a Courteous Tone with School Staff",
      "Challenge 2: Assemble the Empathetic Leadership Formula",
      "Challenge 3: Prompt vs Mistake — Inclusive Leadership vs Demands",
      "Challenge 4: Prompt Doctor — Heal Bossy Demands into Community Harmony",
      "Mastery Boss: Mercury Community Ambassador",
    ],
    ms: [
      "Selamat Datang ke Utarid: Misi Pendidikan Moral & Sivik",
      "Kerjasama Komuniti & Bahasa Santun Warga Sekolah",
      "Cabaran 1: Pilih Nada Santun Bersama Warga Sekolah",
      "Cabaran 2: Susun Formula Prompt Kepimpinan Prihatin",
      "Cabaran 3: Prompt vs Kesilapan — Kepimpinan Inklusif vs Paksaan",
      "Cabaran 4: Doktor Prompt — Rawat Arahan Kasar Menjadi Muafakat Komuniti",
      "Cabaran Unggul: Duta Kerjasama Komuniti Utarid",
    ],
  },
  "10-3-sains-haiwan-gigi-tumbuhan": {
    en: [
      "Welcome to Jupiter: Science Mission",
      "Animal Dentition & Plant Adaptive Characteristics",
      "Challenge 1: Identify Carnivore Dental Function",
      "Challenge 2: Scientific Classification Prompt vs Mistake",
      "Challenge 3: Assemble the Jupiter Biology Prompt Formula",
      "Challenge 4: Prompt Doctor — Heal the Biology Prompt",
      "Mastery Boss: North Temperate Belt Science Champion",
    ],
    ms: [
      "Selamat Datang ke Musytari: Misi Sains",
      "Kegigian Haiwan & Ciri Penyesuaian Tumbuhan",
      "Cabaran 1: Pilih Fungsi Struktur Kegigian Karnivor",
      "Cabaran 2: Prompt Pengelasan Sains vs Kesilapan",
      "Cabaran 3: Susun Formula Prompt Biologi Musytari",
      "Cabaran 4: Doktor Prompt — Rawat Arahan Biologi",
      "Cabaran Unggul: Jaguh Sains Jalur Suhu Utara",
    ],
  },
  "11-3-sejarah-kawasan-pemimpin": {
    en: [
      "Welcome to Saturn: History Mission",
      "Local Heritage & Community Leadership",
      "Challenge 1: Identify Local Leadership Roles",
      "Challenge 2: Historical Authenticity Prompt vs Anachronism",
      "Challenge 3: Assemble the Local History Prompt Formula",
      "Challenge 4: Prompt Doctor — Heal the Local Heritage Prompt",
      "Mastery Boss: Encke Gap Horizon History Champion",
    ],
    ms: [
      "Selamat Datang ke Zuhal: Misi Sejarah",
      "Warisan Tempatan & Kepimpinan Komuniti",
      "Cabaran 1: Kenal Pasti Peranan Pemimpin Tempatan",
      "Cabaran 2: Prompt Sejarah Tulen vs Kesilapan Anakronisme",
      "Cabaran 3: Susun Formula Prompt Sejarah Tempatan",
      "Cabaran 4: Doktor Prompt — Rawat Sejarah Kawasan Setempat",
      "Cabaran Unggul: Jaguh Sejarah Jurang Encke",
    ],
  },
  "12-3-rbt-algoritma-litar-elektrik": {
    en: [
      "Welcome to Uranus: Design & Technology Mission",
      "Sequential Algorithms & Electric Circuit Components",
      "Challenge 1: Choose the Acoustic Warning Transducer",
      "Challenge 2: Sequential Algorithm Prompt vs Mistake",
      "Challenge 3: Assemble the D&T Algorithm & Circuit Formula",
      "Challenge 4: Prompt Doctor — Repair the Electric Circuit Prompt",
      "Mastery Boss: Retrograde Cloud Belt D&T Champion",
    ],
    ms: [
      "Selamat Datang ke Uranus: Misi Reka Bentuk & Teknologi",
      "Algoritma Berurutan & Komponen Litar Elektrik",
      "Cabaran 1: Pilih Komponen Transduser Isyarat Bunyi",
      "Cabaran 2: Prompt Algoritma Berurutan vs Kesilapan",
      "Cabaran 3: Susun Formula Algoritma & Litar RBT",
      "Cabaran 4: Doktor Prompt — Rawat Arahan Litar Elektrik",
      "Cabaran Unggul: Jaguh RBT Jalur Awan Retrograd",
    ],
  },
  "13-3-psv-media-campuran-corak": {
    en: [
      "Welcome to Neptune: Visual Arts Mission",
      "Mixed-Media Composition & Visual Patterns",
      "Challenge 1: Identify Themed Photomontage Technique",
      "Challenge 2: Rich Mixed-Media Texture vs Mistake",
      "Challenge 3: Assemble the Mixed-Media Art Formula",
      "Challenge 4: Prompt Doctor — Repair the Decorative Pattern Prompt",
      "Mastery Boss: Scooter Cirrus Clouds PSV Champion",
    ],
    ms: [
      "Selamat Datang ke Neptun: Misi Seni Visual",
      "Karya Media Campuran & Eksplorasi Corak Visual",
      "Cabaran 1: Kenal Pasti Teknik Cantuman Gambar Montaj",
      "Cabaran 2: Prompt Media Campuran Tekstur vs Kesilapan",
      "Cabaran 3: Susun Formula Seni Media Campuran",
      "Cabaran 4: Doktor Prompt — Rawat Arahan Corak Seni",
      "Cabaran Unggul: Jaguh PSV Awan Sirus Pantas",
    ],
  },

  // Year 4, 5, and 6 Planetary Missions (Plan 42, 43, 44)
  "6-4-bm-ayat-majmuk-peribahasa": {
    en: [
      "Sentence Building",
      "Proverb Explorer",
      "AI Proverb Match",
      "Conjunction Master",
      "Story Weaving",
      "Compound Proverb Challenge",
      "Language Badge"
    ],
    ms: [
      "Bina Ayat",
      "Peneroka Peribahasa",
      "Padanan AI",
      "Juara Kata Hubung",
      "Anyaman Cerita",
      "Cabaran Peribahasa",
      "Lencana Bahasa"
    ]
  },

  "7-4-english-past-continuous-adverbs": {
    en: [
      "Time Travelers",
      "Grammar Detective",
      "Action & Manner",
      "Story Continuation",
      "AI Interruption Test",
      "Adverb Adventure",
      "Past Master Badge"
    ],
    ms: [
      "Pengembara Masa",
      "Detektif Tatabahasa",
      "Tindakan & Gaya",
      "Sambungan Cerita",
      "Ujian AI Gangguan",
      "Kembara Adverba",
      "Lencana Penguasaan Masa"
    ]
  },

  "8-4-matematik-pecahan-perpuluhan": {
    en: [
      "Fraction World",
      "Decimal Bridge",
      "Market Math AI",
      "Fraction Calculation",
      "Word Problem Lab",
      "Chef Fraction Puzzle",
      "Math Galaxy Badge"
    ],
    ms: [
      "Dunia Pecahan",
      "Jambatan Perpuluhan",
      "Matematik Pasar AI",
      "Pengiraan Pecahan",
      "Makmal Masalah Kata",
      "Teka-teki Pecahan Chef",
      "Lencana Galaksi Matematik"
    ]
  },

  "9-4-moral-tanggungjawab-komuniti": {
    en: [
      "Community First",
      "Gotong-Royong Plan",
      "Civic Dilemma AI",
      "Neighbourhood Harmony",
      "Roleplay Decision",
      "Community Blueprint",
      "Good Citizen Badge"
    ],
    ms: [
      "Utamakan Komuniti",
      "Pelan Gotong-Royong",
      "Dilema Sivik AI",
      "Keharmonian Kejiranan",
      "Keputusan Lakonan",
      "Rangka Tindakan Komuniti",
      "Lencana Warga Prihatin"
    ]
  },

  "10-4-sains-sifat-bahan-fotosintesis": {
    en: [
      "Plant Kitchen",
      "Material Lab",
      "Solar Synthesis AI",
      "Scientific Properties",
      "Experiment Prompting",
      "Ecosystem Balance",
      "Young Scientist Badge"
    ],
    ms: [
      "Dapur Tumbuhan",
      "Makmal Bahan",
      "Sintesis Suria AI",
      "Sifat Saintifik",
      "Eksperimen Prompt",
      "Keseimbangan Ekosistem",
      "Lencana Saintis Muda"
    ]
  },

  "11-4-sejarah-prasejarah-kerajaan-awal": {
    en: [
      "Prehistoric Caves",
      "Maritime Kingdom",
      "Archaeologist AI",
      "Ancient Trade Hub",
      "Historical Chronicle",
      "Kingdom Reconstruction",
      "Historian Badge"
    ],
    ms: [
      "Gua Prasejarah",
      "Kerajaan Maritim",
      "Ahli Arkeologi AI",
      "Pusat Perdagangan Kuno",
      "Kronikel Sejarah",
      "Rekonstruksi Kerajaan",
      "Lencana Ahli Sejarah"
    ]
  },

  "12-4-rbt-pengaturcaraan-asas-scratch": {
    en: [
      "Code Logic",
      "Loop & Condition",
      "Algorithm Architect",
      "Bug Hunter AI",
      "Interactive Story",
      "Game Builder Logic",
      "Junior Coder Badge"
    ],
    ms: [
      "Logik Kod",
      "Gelung & Syarat",
      "Arkitek Algoritma",
      "Pemburu Pepijat AI",
      "Cerita Interaktif",
      "Logik Pembina Permainan",
      "Lencana Pengaturcara Muda"
    ]
  },

  "13-4-psv-kolaj-cetakan": {
    en: [
      "Texture & Paper",
      "Printmaking Studio",
      "Digital Print AI",
      "Mixed Media Fusion",
      "Composition Harmony",
      "Gallery Exhibition",
      "Master Artisan Badge"
    ],
    ms: [
      "Tekstur & Kertas",
      "Studio Cetakan",
      "Cetakan Digital AI",
      "Gabungan Media Campuran",
      "Harmoni Komposisi",
      "Pameran Galeri",
      "Lencana Seniman Mahir"
    ]
  },

  "6-5-bm-penulisan-karangan-wacana": {
    en: [
      "Essay Blueprint",
      "Discourse Connectors",
      "Idea Expansion AI",
      "Paragraph Architecture",
      "Stylistic Polish",
      "Master Essayist",
      "Author Laureate Badge"
    ],
    ms: [
      "Rangka Karangan",
      "Penanda Wacana",
      "Pengembangan Idea AI",
      "Arkitektur Perenggan",
      "Kekemasan Gaya",
      "Penulis Unggul",
      "Lencana Penulis Tersohor"
    ]
  },

  "7-5-english-conditionals-persuasion": {
    en: [
      "What-If Worlds",
      "Persuasive Speeches",
      "Debate sparring AI",
      "Rhetorical Power",
      "Counter-argument Lab",
      "Persuasion Arena",
      "Orator Crown Badge"
    ],
    ms: [
      "Dunia Andaian",
      "Pidato Pujukan",
      "Latihan Bahas AI",
      "Kekuatan Retorik",
      "Makmal Hujah Balas",
      "Arena Pujukan",
      "Lencana Mahkota Pemidato"
    ]
  },

  "8-5-matematik-peratus-nisbah": {
    en: [
      "Percentage Spark",
      "Ratio Dynamics",
      "Store Discount AI",
      "Financial Reasoning",
      "Multi-step Challenge",
      "Proportional Mastery",
      "Math Pioneer Badge"
    ],
    ms: [
      "Pencetus Peratus",
      "Dinamik Nisbah",
      "Diskaun Kedai AI",
      "Penaakulan Kewangan",
      "Cabaran Pelbagai Langkah",
      "Penguasaan Perkadaran",
      "Lencana Peneroka Matematik"
    ]
  },

  "9-5-moral-keadilan-keberanian": {
    en: [
      "Justice Pillars",
      "Courageous Voices",
      "Fair Play AI",
      "Standing for Truth",
      "Ethical Dilemmas",
      "Guardian Champion",
      "Integrity Shield Badge"
    ],
    ms: [
      "Tonggak Keadilan",
      "Suara Keberanian",
      "Permainan Adil AI",
      "Mempertahankan Kebenaran",
      "Dilema Etika",
      "Wira Pembela",
      "Lencana Perisai Integriti"
    ]
  },

  "10-5-sains-tenaga-sistem-suria": {
    en: [
      "Energy Forms",
      "Solar Mechanics",
      "Energy Auditor AI",
      "Planetary Orbits",
      "Renewable Revolution",
      "Cosmic System Test",
      "Solar Physicist Badge"
    ],
    ms: [
      "Bentuk Tenaga",
      "Mekanik Suria",
      "Juruaudit Tenaga AI",
      "Orbit Planet",
      "Revolusi Boleh Baharu",
      "Ujian Sistem Kosmik",
      "Lencana Ahli Fizik Suria"
    ]
  },

  "11-5-sejarah-tokoh-terbilang-kedaulatan": {
    en: [
      "Distinguished Leaders",
      "Sovereignty Defense",
      "Statesman AI",
      "National Heritage",
      "Constitutional Path",
      "Sovereignty Chronicle",
      "National Pride Badge"
    ],
    ms: [
      "Tokoh Terbilang",
      "Pertahanan Kedaulatan",
      "Negarawan AI",
      "Warisan Negara",
      "Laluan Perlembagaan",
      "Kronikel Kedaulatan",
      "Lencana Kebanggaan Negara"
    ]
  },

  "12-5-rbt-reka-bentuk-elektrik-akuaponik": {
    en: [
      "Circuits & Loads",
      "Aquaponics Ecosystem",
      "Smart Eco-system AI",
      "Sensors & Actuators",
      "Sustainable Model",
      "Eco-engineering Lab",
      "Green Tech Badge"
    ],
    ms: [
      "Litar & Beban",
      "Ekosistem Akuaponik",
      "Sistem Eko Pintar AI",
      "Penderia & Penggerak",
      "Model Mampan",
      "Makmal Eko-Kejuruteraan",
      "Lencana Teknologi Hijau"
    ]
  },

  "13-5-psv-catan-mobail": {
    en: [
      "Color Perspective",
      "Kinetic Mobile",
      "Aesthetic Curator AI",
      "Balance & Motion",
      "3D Kinetic Display",
      "Art Gala Exhibition",
      "Virtuoso Artist Badge"
    ],
    ms: [
      "Perspektif Warna",
      "Mobail Kinetik",
      "Kurator Estetik AI",
      "Keseimbangan & Pergerakan",
      "Paparan Kinetik 3D",
      "Pameran Seni Perdana",
      "Lencana Seniman Virtuoso"
    ]
  },

  "6-6-bm-bahasa-kiasan-tatabahasa": {
    en: [
      "Figurative Master",
      "Critique & Syntax",
      "Idiom Weaver AI",
      "Precision Grammar",
      "Literary Discourse",
      "Mastery Showcase",
      "Grand Laureate Badge"
    ],
    ms: [
      "Pakar Bahasa Kiasan",
      "Kritikan & Sintaksis",
      "Penenun Kiasan AI",
      "Tatabahasa Jitu",
      "Wacana Sastera",
      "Pameran Penguasaan",
      "Lencana Sasterawan Agung"
    ]
  },

  "7-6-english-idiomatic-critical-analysis": {
    en: [
      "Idiom Decoders",
      "Critical Analysis",
      "Editorial AI",
      "Nuance & Voice",
      "Argument Defense",
      "Synthesis Summit",
      "Global Communicator Badge"
    ],
    ms: [
      "Penafsir Simpulan Bahasa",
      "Analisis Kritis",
      "Editorial AI",
      "Nuansa & Nada",
      "Pertahanan Hujah",
      "Sidang Kemuncak Sintesis",
      "Lencana Komunikator Global"
    ]
  },

  "8-6-matematik-koordinat-kebolehjadian": {
    en: [
      "Cartesian Grid",
      "Probability Lab",
      "Data Predictor AI",
      "Geometric Coordinates",
      "Strategic Likelihood",
      "Capstone Navigator",
      "Master Mathematician Badge"
    ],
    ms: [
      "Grid Cartes",
      "Makmal Kebolehjadian",
      "Peramal Data AI",
      "Koordinat Geometrik",
      "Kemungkinan Strategik",
      "Pengemudi Puncak",
      "Lencana Pakar Matematik"
    ]
  },

  "9-6-moral-integriti-global": {
    en: [
      "Global Integrity",
      "Humanitarian Action",
      "Universal Ethics AI",
      "Peace & Tolerance",
      "Global Dilemma Summit",
      "Ambassador of Good",
      "World Harmony Medal"
    ],
    ms: [
      "Integriti Global",
      "Tindakan Kemanusiaan",
      "Etika Sejagat AI",
      "Kedamaian & Toleransi",
      "Sidang Kemuncak Dilema",
      "Duta Kebajikan",
      "Pingat Keharmonian Dunia"
    ]
  },

  "10-6-sains-mikroorganisma-daya-geseran": {
    en: [
      "Microscopic World",
      "Friction Dynamics",
      "Microbe Investigator AI",
      "Forces in Motion",
      "Experimental Rigor",
      "Scientific Breakthrough",
      "Chief Scientist Badge"
    ],
    ms: [
      "Dunia Mikroskopik",
      "Dinamik Geseran",
      "Penyelidik Mikrob AI",
      "Daya dalam Pergerakan",
      "Ketelitian Eksperimen",
      "Pencapaian Saintifik",
      "Lencana Ketua Saintis"
    ]
  },

  "11-6-sejarah-pembentukan-malaysia": {
    en: [
      "Birth of Malaysia",
      "Cobbold Commission",
      "Historical Architect AI",
      "Territorial Unity",
      "National Sovereignty",
      "Nation-Building Epic",
      "Patriot Laureate Badge"
    ],
    ms: [
      "Kelahiran Malaysia",
      "Suruhanjaya Cobbold",
      "Arkitek Sejarah AI",
      "Perpaduan Wilayah",
      "Kedaulatan Negara",
      "Epik Pembinaan Negara",
      "Lencana Tokoh Patriot"
    ]
  },

  "12-6-rbt-robotik-mikropengawal": {
    en: [
      "Microcontroller Core",
      "Robotic Sensors",
      "Automation Engine AI",
      "Logic & Actuation",
      "Autonomous System",
      "Robotics Showcase",
      "Lead Roboticist Badge"
    ],
    ms: [
      "Teras Mikropengawal",
      "Penderia Robotik",
      "Enjin Automasi AI",
      "Logik & Penggerak",
      "Sistem Autonomi",
      "Pameran Robotik",
      "Lencana Ketua Robotik"
    ]
  },

  "13-6-psv-arca-stabil-seni-digital": {
    en: [
      "Stabile Sculpture",
      "Digital Artistry",
      "3D Virtual Gallery AI",
      "Form & Dimension",
      "Curated Installation",
      "Grand Exhibition",
      "Master Sculptor Medal"
    ],
    ms: [
      "Arca Stabil",
      "Seni Digital",
      "Galeri Maya 3D AI",
      "Bentuk & Dimensi",
      "Pemasangan Kurator",
      "Pameran Gemilang",
      "Pingat Pengukir Agung"
    ]
  }
};

// Backwards-compatibility alias for Plan 06 consumer
export const WORLD_1_TO_3_SECTION_TITLES = ALL_LESSON_SECTION_TITLES;

/**
 * Returns the localized section title for a given locale, slug, and 0-based section index.
 * Returns undefined if the slug or index is not found in that locale.
 */
export function getSectionTitle(
  locale: string,
  slug: string,
  index: number
): string | undefined {
  if (locale !== "en" && locale !== "ms") {
    return undefined;
  }
  const lesson = ALL_LESSON_SECTION_TITLES[slug];
  if (!lesson) {
    return undefined;
  }
  const titles = lesson[locale as "en" | "ms"];
  if (!titles || index < 0 || index >= titles.length) {
    return undefined;
  }
  return titles[index];
}

/**
 * Returns all section titles for a given locale and slug.
 */
export function getAllSectionTitles(
  locale: string,
  slug: string
): string[] | undefined {
  if (locale !== "en" && locale !== "ms") {
    return undefined;
  }
  const lesson = ALL_LESSON_SECTION_TITLES[slug];
  if (!lesson) {
    return undefined;
  }
  return lesson[locale as "en" | "ms"];
}
