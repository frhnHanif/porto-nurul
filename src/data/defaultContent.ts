import type { PortfolioContent } from '../types/portfolio';

export const defaultContent: PortfolioContent = {
  sections: [
    {
      id: 'hero',
      order: 1,
      visible: true,
      showInNavbar: false,
      navLabel: { en: 'Home', id: 'Beranda' },
    },
    {
      id: 'about',
      order: 2,
      visible: true,
      showInNavbar: true,
      navLabel: { en: 'About', id: 'Tentang' },
    },
    {
      id: 'work',
      order: 3,
      visible: true,
      showInNavbar: true,
      navLabel: { en: 'Projects', id: 'Proyek' },
    },
    {
      id: 'what-i-can-do',
      order: 4,
      visible: true,
      showInNavbar: true,
      navLabel: { en: 'Capabilities', id: 'Keahlian' },
    },
    {
      id: 'experience',
      order: 5,
      visible: true,
      showInNavbar: true,
      navLabel: { en: 'Experience', id: 'Pengalaman' },
    },
    {
      id: 'organizations',
      order: 6,
      visible: true,
      showInNavbar: true,
      navLabel: { en: 'Organizations', id: 'Organisasi' },
    },
    {
      id: 'trainings',
      order: 7,
      visible: true,
      showInNavbar: false,
      navLabel: { en: 'Trainings', id: 'Pelatihan' },
    },
    {
      id: 'awards',
      order: 8,
      visible: true,
      showInNavbar: true,
      navLabel: { en: 'Awards', id: 'Penghargaan' },
    },
    {
      id: 'contact',
      order: 9,
      visible: true,
      showInNavbar: false,
      navLabel: { en: 'Contact', id: 'Kontak' },
    },
  ],
  profile: {
    fullName: 'Nurul Hidayah',
    brandMark: 'N',
    brandText: 'NURUL',
    location: 'Semarang, Central Java, Indonesia',
    email: 'nurulhidayah21123@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/hidayah-nurul',
    linkedinLabel: 'linkedin.com/in/hidayah-nurul',
    whatsappDisplay: '+62 858-6111-7288',
    whatsappUrl: 'https://wa.me/6285861117288',
    cvUrl: '/docs/CV_Nurul_Hidayah.pdf',
    portfolioPdfUrl: '/docs/Portofolio_Lengkap_Nurul_Hidayah.pdf',
  },
  hero: {
    marqueeText: 'NURUL HIDAYAH',
    backdropTitle: 'PORTFOLIO',
    tagline: {
      en: 'Chemical Engineer • Process Analyst • Visual Communicator',
      id: 'Sarjana Teknik Kimia • Analis Proses • Komunikator Visual',
    },
    availabilityBadge: {
      en: 'Open for Engineering & Design Opportunities',
      id: 'Terbuka untuk Peluang Teknik & Desain Visual',
    },
    portrait: {
      src: '',
      alt: {
        en: 'Portrait of Nurul Hidayah in refinery safety wearpack',
        id: 'Foto profil Nurul Hidayah mengenakan wearpack keselamatan kilang',
      },
      placeholderLabel: 'Hero Portrait (Cutout)',
      aspectRatio: '3/4',
    },
    backgroundPhoto: {
      src: '',
      alt: {
        en: 'Full-width hero background photo',
        id: 'Foto background hero lebar penuh',
      },
      placeholderLabel: 'Hero Background Photo (Full-Width)',
      aspectRatio: '16/9',
    },
  },
  about: {
    headline: {
      en: 'Process Analyst. Visual Communicator.',
      id: 'Analis Proses. Komunikator Visual.',
    },
    bio: {
      en: 'Chemical Engineering graduate from Diponegoro University (GPA 3.82/4.00) with hands-on exposure to process engineering, refinery planning, supply chain, Lean Six Sigma quality improvement, laboratory research, plant design, and graphic design. Experienced through industrial internships at PT Kilang Pertamina Internasional RU II Dumai and PT Trans-Pacific Petrochemical Indotama (TPPI), current production administration at PT COX Furniture, and visual communication projects translating complex technical insights into clear presentations, posters, infographics, and digital assets. Fluent in Indonesian and proficient in English (TOEFL: 580).',
      id: 'Lulusan S1 Teknik Kimia Universitas Diponegoro (IPK 3.82/4.00) dengan pengalaman di bidang rekayasa proses, perencanaan kilang, rantai pasok, peningkatan kualitas Lean Six Sigma, riset laboratorium, prarancangan pabrik, serta desain grafis. Berpengalaman melalui magang industri di PT Kilang Pertamina Internasional RU II Dumai dan PT Trans-Pacific Petrochemical Indotama (TPPI), administrasi produksi di PT COX Furniture, serta berbagai proyek komunikasi visual yang mengubah materi teknis kompleks menjadi presentasi, poster, infografis, dan aset digital yang mudah dipahami. Fasih berbahasa Indonesia dan cakap berbahasa Inggris (TOEFL: 580).',
    },
    languageSummary: {
      en: 'Indonesian (Native) • English (Intermediate | TOEFL: 580)',
      id: 'Bahasa Indonesia (Asli) • Bahasa Inggris (Intermediate | TOEFL: 580)',
    },
    portrait: {
      src: '',
      alt: {
        en: 'Formal portrait of Nurul Hidayah',
        id: 'Foto formal Nurul Hidayah',
      },
      placeholderLabel: 'About Formal Portrait',
      aspectRatio: '4/5',
    },
    stats: [
      { label: { en: 'GPA', id: 'IPK' }, value: '3.82/4.00' },
      { label: { en: 'AWARDS', id: 'PENGHARGAAN' }, value: '9' },
      { label: { en: 'UNDIP', id: 'UNDIP' }, value: '2026' },
    ],
    education: [
      {
        institution: 'Diponegoro University',
        degree: {
          en: 'Bachelor of Chemical Engineering',
          id: 'S1 Teknik Kimia',
        },
        period: '2022 – 2026',
        score: 'GPA 3.82/4.00',
        location: 'Semarang, Central Java',
      },
      {
        institution: 'SMA Negeri 1 Pati',
        degree: {
          en: 'Natural Science',
          id: 'Matematika & Ilmu Alam (MIPA)',
        },
        period: '2019 – 2022',
        score: 'Grade 91.78/100.00',
        location: 'Pati, Central Java',
      },
    ],
    currently: [
      {
        label: { en: 'Working', id: 'Bekerja' },
        detail: {
          en: 'Production Administration Staff at PT COX Furniture',
          id: 'Production Administration Staff di PT COX Furniture',
        },
        iconKey: 'briefcase',
      },
      {
        label: { en: 'Focusing', id: 'Fokus' },
        detail: {
          en: 'Chemical Compliance, Process Documentation & Continuous Improvement',
          id: 'Kepatuhan Kimia, Dokumentasi Proses & Perbaikan Berkelanjutan',
        },
        iconKey: 'target',
      },
      {
        label: { en: 'Creating', id: 'Berkarya' },
        detail: {
          en: 'Educational Technical Visuals at CELC',
          id: 'Visual Edukasi Teknik Kimia di CELC',
        },
        iconKey: 'palette',
      },
    ],
    traits: [
      {
        id: 'trait-1',
        label: { en: 'TRAIT 01', id: 'KARAKTER 01' },
        value: { en: 'Detail-Oriented', id: 'Teliti' },
        note: {
          en: 'Systematic verification across process calculations, documentation, and shipment records.',
          id: 'Verifikasi sistematis pada perhitungan proses, dokumentasi, dan data pengiriman.',
        },
      },
      {
        id: 'trait-2',
        label: { en: 'TRAIT 02', id: 'KARAKTER 02' },
        value: { en: 'Analytical Thinker', id: 'Analitis' },
        note: {
          en: 'Data-driven root cause analysis using DMAIC, SPC, and thermodynamic evaluations.',
          id: 'Analisis akar masalah berbasis data dengan DMAIC, SPC, dan evaluasi termodinamika.',
        },
      },
      {
        id: 'trait-3',
        label: { en: 'TRAIT 03', id: 'KARAKTER 03' },
        value: { en: 'Visual Storyteller', id: 'Komunikator Visual' },
        note: {
          en: 'Translating dense chemical engineering findings into crisp presentations and posters.',
          id: 'Menyederhanakan temuan teknik kimia kompleks menjadi presentasi dan poster yang jelas.',
        },
      },
      {
        id: 'trait-4',
        label: { en: 'TRAIT 04', id: 'KARAKTER 04' },
        value: { en: 'Continuous Improver', id: 'Berorientasi Perbaikan' },
        note: {
          en: 'Committed to waste reduction, SOP discipline, and measurable operational stability.',
          id: 'Berkomitmen pada pengurangan reject, disiplin SOP, dan stabilitas operasional terukur.',
        },
      },
    ],
  },
  capabilities: {
    description: {
      en: 'Combining rigorous chemical engineering analysis with clear, structured visual communication for industrial teams and wider audiences.',
      id: 'Memadukan analisis teknik kimia yang presisi dengan komunikasi visual yang jernih dan terstruktur bagi tim industri maupun audiens luas.',
    },
    tools: [
      { name: 'Aspen HYSYS', group: 'engineering', monogram: 'AH' },
      { name: 'Minitab', group: 'engineering', monogram: 'MT' },
      { name: 'Microsoft Excel', group: 'engineering', monogram: 'XL' },
      { name: 'Scilab', group: 'engineering', monogram: 'SC' },
      { name: 'ALOHA', group: 'engineering', monogram: 'AL' },
      { name: 'MARPLOT', group: 'engineering', monogram: 'MP' },
      { name: 'Microsoft Visio', group: 'engineering', monogram: 'VS' },
      { name: 'Canva', group: 'design', monogram: 'CV' },
      { name: 'Figma', group: 'design', monogram: 'FG' },
      { name: 'CapCut', group: 'design', monogram: 'CC' },
      { name: 'PowerPoint', group: 'design', monogram: 'PP' },
      { name: 'Microsoft Word', group: 'design', monogram: 'WD' },
    ],
    bentos: [
      {
        id: 'cap-eng',
        number: '01',
        title: {
          en: 'Process Engineering & Quality Analysis',
          id: 'Rekayasa Proses & Analisis Kualitas',
        },
        description: {
          en: 'Evaluating industrial processes, mass and energy balances, hydraulic systems, DMAIC defect reduction, and disciplined technical documentation.',
          id: 'Mengevaluasi proses industri, neraca massa dan energi, sistem hidrolika, penurunan defect dengan DMAIC, serta dokumentasi teknis yang rapi.',
        },
        tags: [
          'Process & Quality Evaluation',
          'P&ID & PFD Interpretation',
          'Material & Energy Balance',
          'Hydraulic & Pump Sizing',
          'Lean Six Sigma (DMAIC)',
          'SPC / Gage R&R / Cpk',
          'Plant Design',
          'Technical & Production Reporting',
        ],
        visualSlot: {
          src: '',
          alt: {
            en: 'Process engineering visual slot',
            id: 'Slot visual rekayasa proses',
          },
          placeholderLabel: 'Process Visual',
          aspectRatio: '16/7',
        },
      },
      {
        id: 'cap-design',
        number: '02',
        title: {
          en: 'Graphic Design & Technical Visual Communication',
          id: 'Desain Grafis & Komunikasi Visual Teknis',
        },
        description: {
          en: 'Transforming complex engineering data and corporate narratives into clean presentation decks, scientific posters, infographics, and social media campaigns.',
          id: 'Mengolah data teknik dan materi korporat yang kompleks menjadi slide presentasi, poster ilmiah, infografis, dan kampanye media sosial yang komunikatif.',
        },
        tags: [
          'Corporate Presentation Decks',
          'Scientific Posters & Infographics',
          'Social Media Campaigns',
          'Brand & Event Assets',
          'Visual Data Storytelling',
          'Canva',
          'Figma',
          'CapCut',
          'PowerPoint',
        ],
        visualSlot: {
          src: '',
          alt: {
            en: 'Visual design showcase slot',
            id: 'Slot visual desain grafis',
          },
          placeholderLabel: 'Design Visual',
          aspectRatio: '16/7',
        },
      },
    ],
  },
  projects: [
    {
      id: 'proj-pertamina-hcu',
      code: '01',
      category: 'engineering',
      title: {
        en: 'Evaluation of Hydraulic Calculations & Pump Sizing — UCO Injection System for HCU',
        id: 'Evaluasi Perhitungan Hidrolika & Pump Sizing — Sistem Injeksi UCO pada HCU',
      },
      shortTitle: {
        en: 'UCO Injection Hydraulic & Pump Sizing',
        id: 'Hidrolika & Pump Sizing Injeksi UCO',
      },
      organization: {
        en: 'PT Kilang Pertamina Internasional RU II Dumai',
        id: 'PT Kilang Pertamina Internasional RU II Dumai',
      },
      period: 'Sep 2025',
      summary: {
        en: 'Evaluated hydraulic performance, friction loss, NPSHa cavitation margin, and preliminary pump sizing for injecting Used Cooking Oil (UCO) from Daytank DT-01/02 to the HCU #211 tie-in supporting Sustainable Aviation Fuel (SAF) production.',
        id: 'Mengevaluasi performa hidrolika, pressure drop, margin kavitasi NPSHa, dan preliminary pump sizing untuk injeksi Used Cooking Oil (UCO) dari Daytank DT-01/02 ke tie-in HCU #211 guna mendukung produksi Sustainable Aviation Fuel (SAF).',
      },
      details: [
        {
          en: 'Assessed pipe configuration, elevation differences, fittings, fluid viscosity, and operating conditions across the suction and discharge lines.',
          id: 'Mengkaji konfigurasi perpipaan, perbedaan elevasi, fitting, viskositas fluida, dan kondisi operasi pada jalur suction maupun discharge.',
        },
        {
          en: 'Calculated Reynolds number, friction factor, equivalent length, and NPSHa to verify reliable, cavitation-free feed delivery.',
          id: 'Menghitung bilangan Reynolds, faktor friksi, panjang ekivalen, dan NPSHa untuk memastikan penyaluran umpan bebas risiko kavitasi.',
        },
      ],
      scope: [
        { en: 'Hydraulic Analysis', id: 'Analisis Hidrolika' },
        { en: 'Pressure Drop', id: 'Pressure Drop' },
        { en: 'NPSHa Assessment', id: 'Evaluasi NPSHa' },
        { en: 'Pump Sizing', id: 'Pump Sizing' },
      ],
      tools: ['Microsoft Excel', 'P&ID', 'Fluid Mechanics', 'API Pump Sizing'],
      metrics: [
        { label: { en: 'Design Flow', id: 'Laju Alir' }, value: '8.4 m³/h' },
        { label: { en: 'Total Head (TDH)', id: 'TDH' }, value: '119.258 m' },
        { label: { en: 'NPSHa', id: 'NPSHa' }, value: '8.748 m' },
        { label: { en: 'Friction Loss', id: 'Friction Loss' }, value: '3.3071 psia' },
        { label: { en: 'Equivalent Length', id: 'Panjang Ekivalen' }, value: '206.12 m' },
        { label: { en: 'Hydraulic Power', id: 'Daya Hidrolik' }, value: '3.342 kW' },
        { label: { en: 'BHP', id: 'BHP' }, value: '12.006 kW' },
        { label: { en: 'Selected Motor', id: 'Motor' }, value: '15 kW' },
      ],
      highlightBadge: { en: 'Refinery Process Study', id: 'Studi Proses Kilang' },
      cover: {
        src: '',
        alt: {
          en: 'Pertamina RU II Dumai hydraulic calculation project visual',
          id: 'Visual proyek perhitungan hidrolika Pertamina RU II Dumai',
        },
        placeholderLabel: '01 • Pertamina HCU Study',
        aspectRatio: '16/10',
      },
      targetHash: '/work#engineering',
    },
    {
      id: 'proj-tppi-unit201',
      code: '02',
      category: 'engineering',
      title: {
        en: 'Condensate Feed Ratio Optimization for Unit 201 Prefractionation',
        id: 'Optimasi Rasio Umpan Kondensat untuk Unit 201 Prefractionation',
      },
      shortTitle: {
        en: 'Condensate Feed Ratio Optimization',
        id: 'Optimasi Rasio Umpan Kondensat',
      },
      organization: {
        en: 'PT Trans-Pacific Petrochemical Indotama (TPPI), Tuban',
        id: 'PT Trans-Pacific Petrochemical Indotama (TPPI), Tuban',
      },
      period: 'Jan – Feb 2026',
      summary: {
        en: 'Modeled 12 blending scenarios across four condensates (BRC 50%, RU V 22%, Tangguh 20%, NWS 8%) on a 98,000 BD basis using ASTM D86 to TBP conversion (Riazi method) to maximize distillate yield and production value.',
        id: 'Memodelkan 12 skenario blending dari empat jenis kondensat (BRC 50%, RU V 22%, Tangguh 20%, NWS 8%) dengan basis 98,000 BD menggunakan konversi ASTM D86 ke kurva TBP (metode Riazi) guna memaksimalkan yield dan nilai produksi.',
      },
      details: [
        {
          en: 'Evaluated density and distillation profiles across BRC, RU V Balikpapan, Tangguh, and NWS condensates.',
          id: 'Mengevaluasi densitas dan profil distilasi kondensat BRC, RU V Balikpapan, Tangguh, dan NWS.',
        },
        {
          en: 'Identified optimum feed density of 0.758 against an economic threshold of 0.753–0.754, reaching $224,384/day production value.',
          id: 'Mengidentifikasi densitas umpan optimum 0.758 terhadap ambang ekonomi 0.753–0.754 dengan nilai produksi $224,384/hari.',
        },
      ],
      scope: [
        { en: 'Condensate Blending', id: 'Blending Kondensat' },
        { en: 'TBP Conversion', id: 'Konversi TBP' },
        { en: 'Yield Evaluation', id: 'Evaluasi Yield' },
        { en: 'Economic Analysis', id: 'Analisis Ekonomi' },
      ],
      tools: ['Microsoft Excel', 'ASTM D86 / TBP', 'Riazi Method', 'Refinery Planning'],
      metrics: [
        { label: { en: 'Feed Basis', id: 'Basis Umpan' }, value: '98,000 BD' },
        { label: { en: 'Scenarios', id: 'Skenario' }, value: '12' },
        { label: { en: 'Optimum Density', id: 'Densitas Optimum' }, value: '0.758' },
        { label: { en: 'Threshold', id: 'Ambang Ekonomi' }, value: '0.753–0.754' },
        { label: { en: 'Kerosene Yield', id: 'Yield Kerosene' }, value: '3.3%' },
        { label: { en: 'Gas Oil Yield', id: 'Yield Gas Oil' }, value: '1.8%' },
        { label: { en: 'Kerosene + Gas Oil', id: 'Total Distilat' }, value: '4,978 BD/day' },
        { label: { en: 'Max Value', id: 'Nilai Maksimum' }, value: '$224,384/day' },
      ],
      highlightBadge: { en: 'Refinery Planning', id: 'Perencanaan Kilang' },
      cover: {
        src: '',
        alt: {
          en: 'TPPI condensate feed ratio optimization visual',
          id: 'Visual proyek optimasi rasio umpan kondensat TPPI',
        },
        placeholderLabel: '02 • TPPI Unit 201',
        aspectRatio: '16/10',
      },
      targetHash: '/work#engineering',
    },
    {
      id: 'proj-lss-dft',
      code: '03',
      category: 'engineering',
      title: {
        en: 'Reduction of Over/Under Dry Film Thickness (DFT) Reject Rate in Top Coat Painting Process',
        id: 'Penurunan Tingkat Reject Dry Film Thickness (DFT) pada Proses Top Coat Painting',
      },
      shortTitle: {
        en: 'Lean Six Sigma DMAIC — DFT Reject Rate',
        id: 'Lean Six Sigma DMAIC — Reject DFT',
      },
      organization: {
        en: 'Engineering Academy (Anak Teknik Indonesia)',
        id: 'Engineering Academy (Anak Teknik Indonesia)',
      },
      period: '2026',
      summary: {
        en: 'Applied Lean Six Sigma Green Belt (DMAIC) methodology using Gage R&R, SPC control charts, FMEA, Pareto, Fishbone, and hypothesis testing in Minitab to cut top-coat painting reject rates from 8.5% to below 0.5%.',
        id: 'Menerapkan metodologi Lean Six Sigma Green Belt (DMAIC) menggunakan Gage R&R, peta kendali SPC, FMEA, Pareto, Fishbone, dan uji hipotesis di Minitab hingga menurunkan reject rate dari 8.5% menjadi <0.5%.',
      },
      details: [
        {
          en: 'Pinpointed paint viscosity and atomizing air pressure as primary root causes of abnormal Dry Film Thickness variation.',
          id: 'Mengidentifikasi viskositas cat dan tekanan udara atomisasi sebagai akar masalah utama variasi Dry Film Thickness.',
        },
        {
          en: 'Formulated Poka-Yoke interlock alarms, Control Plan, SOP revision, and monthly preventive maintenance checksheets.',
          id: 'Merancang solusi Poka-Yoke dengan alarm interlock, Control Plan, revisi SOP, dan lembar cek perawatan preventif bulanan.',
        },
      ],
      scope: [
        { en: 'DMAIC Framework', id: 'Kerangka DMAIC' },
        { en: 'Gage R&R & SPC', id: 'Gage R&R & SPC' },
        { en: 'Root Cause Analysis', id: 'Analisis Akar Masalah' },
        { en: 'Poka-Yoke & Control Plan', id: 'Poka-Yoke & Control Plan' },
      ],
      tools: ['Minitab', 'SPC', 'FMEA', 'Gage R&R', 'DMAIC'],
      metrics: [
        { label: { en: 'Reject Rate', id: 'Tingkat Reject' }, value: '8.5% → <0.5%' },
        { label: { en: 'Variation Cut', id: 'Penurunan Variasi' }, value: '~60%' },
        { label: { en: 'Capability', id: 'Kapabilitas Proses' }, value: 'Cpk > Target' },
      ],
      highlightBadge: { en: 'Lean Six Sigma Green Belt', id: 'Lean Six Sigma Green Belt' },
      cover: {
        src: '',
        alt: {
          en: 'Lean Six Sigma DMAIC DFT defect reduction visual',
          id: 'Visual proyek Lean Six Sigma DMAIC penurunan reject DFT',
        },
        placeholderLabel: '03 • Lean Six Sigma DFT',
        aspectRatio: '16/10',
      },
      hasCustomDmaicDiagram: true,
      targetHash: '/work#engineering',
    },
    {
      id: 'proj-acetanilide-plant',
      code: '04',
      category: 'engineering',
      title: {
        en: 'Acetanilide Plant Design — 12,000 Tons/Year',
        id: 'Prarancangan Pabrik Acetanilide — 12.000 Ton/Tahun',
      },
      shortTitle: {
        en: 'Acetanilide Plant Design (12,000 t/y)',
        id: 'Prarancangan Pabrik Acetanilide',
      },
      organization: {
        en: 'Diponegoro University — Final Design Project',
        id: 'Universitas Diponegoro — Tugas Akhir Prarancangan Pabrik',
      },
      period: '2025 – 2026',
      summary: {
        en: 'Integrated preliminary plant design producing 12,000 tons/year of Acetanilide via liquid-phase acetylation of Aniline and Acetic Acid (CSTR, 150°C, 2.5 atm, 99% conversion, 99.76% purity) covering PFDs, P&IDs, utilities, safety, and economics.',
        id: 'Prarancangan pabrik terintegrasi berkapasitas 12.000 ton/tahun Acetanilide melalui reaksi asetilasi fasa cair Anilin dan Asam Asetat (CSTR, 150°C, 2.5 atm, konversi 99%, kemurnian 99.76%) mencakup PFD, P&ID, utilitas, keselamatan proses, dan kelayakan ekonomi.',
      },
      details: [
        {
          en: 'Completed material and energy balances, equipment sizing, plant layout, and utility estimates including 1,008,022 m³/day cooling water and 291.5 kW electricity.',
          id: 'Menyelesaikan neraca massa dan energi, perancangan alat, tata letak pabrik, serta kebutuhan utilitas termasuk 1,008,022 m³/hari air pendingin dan 291.5 kW listrik.',
        },
        {
          en: 'Validated economic feasibility with IRR 26.02%, ROI 29.64%, payback period 5 years 2 months, BEP 21.58%, and SDP 10.03%.',
          id: 'Memvalidasi kelayakan ekonomi dengan IRR 26.02%, ROI 29.64%, POT 5 tahun 2 bulan, BEP 21.58%, dan SDP 10.03%.',
        },
      ],
      scope: [
        { en: 'PFD & P&ID', id: 'PFD & P&ID' },
        { en: 'Mass & Energy Balance', id: 'Neraca Massa & Energi' },
        { en: 'Equipment Sizing', id: 'Sizing Peralatan' },
        { en: 'Economic Feasibility', id: 'Kelayakan Ekonomi' },
      ],
      tools: ['Aspen HYSYS', 'Microsoft Visio', 'Microsoft Excel', 'Process Safety'],
      metrics: [
        { label: { en: 'Capacity', id: 'Kapasitas' }, value: '12,000 tons/yr' },
        { label: { en: 'Purity', id: 'Kemurnian' }, value: '99.76%' },
        { label: { en: 'IRR', id: 'IRR' }, value: '26.02%' },
        { label: { en: 'ROI', id: 'ROI' }, value: '29.64%' },
        { label: { en: 'Payback (POT)', id: 'POT' }, value: '5 yrs 2 mos' },
        { label: { en: 'BEP / SDP', id: 'BEP / SDP' }, value: '21.58% / 10.03%' },
      ],
      highlightBadge: { en: 'Final Design Project', id: 'Tugas Akhir Pabrik' },
      cover: {
        src: '',
        alt: {
          en: 'Acetanilide plant design process flow diagram slot',
          id: 'Slot gambar PFD prarancangan pabrik acetanilide',
        },
        placeholderLabel: '04 • Acetanilide Plant',
        aspectRatio: '16/10',
      },
      targetHash: '/work#engineering',
    },
    {
      id: 'proj-aem-membrane',
      code: '05',
      category: 'engineering',
      title: {
        en: 'Quaternized Polysulfone-Based Anion Exchange Membrane Research',
        id: 'Riset Membran Penukar Anion Berbasis Quaternized Polysulfone',
      },
      shortTitle: {
        en: 'Anion Exchange Membrane (PIMNAS 38)',
        id: 'Membran Penukar Anion (PIMNAS 38)',
      },
      organization: {
        en: 'Diponegoro University — Research Project',
        id: 'Universitas Diponegoro — Proyek Riset',
      },
      period: '2024 – 2025',
      summary: {
        en: 'Synthesized and characterized quaternized polysulfone anion exchange membranes reinforced with SiO₂ nano-silica for fuel cell applications, earning a Bronze Medal in Poster & Presentation at PIMNAS 38 (2025).',
        id: 'Menyintesis dan mengkarakterisasi membran penukar anion berbasis quaternized polysulfone berpenguat nano-silika SiO₂ untuk aplikasi fuel cell, meraih Medali Perunggu kategori Poster & Presentasi di PIMNAS 38 (2025).',
      },
      details: [
        {
          en: 'Performed chloromethylation, TMA quaternization, nano-silica incorporation, membrane casting, and standardized characterization.',
          id: 'Melakukan klorometilasi, kuaternisasi TMA, penambahan nano-silika, pencetakan membran, dan karakterisasi terstandar.',
        },
        {
          en: 'Analyzed FTIR, SEM, IEC, OH⁻ conductivity, water uptake, swelling degree, and tensile strength.',
          id: 'Menganalisis FTIR, SEM, IEC, konduktivitas OH⁻, water uptake, swelling degree, dan kuat tarik.',
        },
      ],
      scope: [
        { en: 'Polymer Modification', id: 'Modifikasi Polimer' },
        { en: 'SiO₂ Reinforcement', id: 'Penguatan SiO₂' },
        { en: 'Material Testing', id: 'Uji Material' },
        { en: 'Scientific Poster', id: 'Poster Ilmiah' },
      ],
      tools: ['FTIR', 'SEM', 'Laboratory Testing', 'Data Analysis'],
      metrics: [
        { label: { en: 'Recognition', id: 'Penghargaan' }, value: 'Bronze — PIMNAS 38' },
        { label: { en: 'Application', id: 'Aplikasi' }, value: 'Fuel Cell AEM' },
        { label: { en: 'Filler', id: 'Penguat' }, value: 'Nano-Silica SiO₂' },
      ],
      highlightBadge: { en: 'PIMNAS 38 Bronze Medal', id: 'Perunggu PIMNAS 38' },
      cover: {
        src: '',
        alt: {
          en: 'Anion exchange membrane research visual slot',
          id: 'Slot visual riset membran penukar anion',
        },
        placeholderLabel: '05 • AEM Membrane (PIMNAS 38)',
        aspectRatio: '16/10',
      },
      targetHash: '/work#engineering',
    },
    {
      id: 'proj-uf-membrane',
      code: '06',
      category: 'engineering',
      title: {
        en: 'UV-Crosslinked PES/Gypsum Ultrafiltration Membrane Research',
        id: 'Riset Membran Ultrafiltrasi PES/Gypsum Terikat Silang UV',
      },
      shortTitle: {
        en: 'PES/Gypsum UF Membrane (WSEEC Silver)',
        id: 'Membran UF PES/Gypsum (Perak WSEEC)',
      },
      organization: {
        en: 'Diponegoro University — PKM-RE Research',
        id: 'Universitas Diponegoro — Riset PKM-RE',
      },
      period: '2023 – 2024',
      summary: {
        en: 'Fabricated and compared five PES/gypsum ultrafiltration membrane formulations via phase inversion for textile wastewater Congo Red dye removal, stabilized by 1% glutaraldehyde UV crosslinking over four filtration cycles.',
        id: 'Membuat dan membandingkan lima formulasi membran ultrafiltrasi PES/gypsum melalui metode inversi fasa untuk penyisihan zat warna Congo Red limbah tekstil, distabilkan dengan UV crosslinking glutaraldehida 1% selama empat siklus filtrasi.',
      },
      details: [
        {
          en: 'Evaluated permeability, water flux, Congo Red dye rejection, hydrophilicity, tensile strength, and cyclic antifouling stability.',
          id: 'Mengevaluasi permeabilitas, fluks air, rejeksi zat warna Congo Red, hidrofilisitas, kekuatan mekanik, dan stabilitas siklus antifouling.',
        },
        {
          en: 'Awarded PKM-RE Research Funding (2023) and Silver Medal at the World Science, Environment & Engineering Competition (WSEEC 2023).',
          id: 'Meraih Pendanaan Riset PKM-RE (2023) dan Medali Perak pada World Science, Environment & Engineering Competition (WSEEC 2023).',
        },
      ],
      scope: [
        { en: 'Phase Inversion', id: 'Inversi Fasa' },
        { en: 'UV Crosslinking', id: 'UV Crosslinking' },
        { en: 'Dye Rejection', id: 'Rejeksi Zat Warna' },
        { en: 'Cyclic Stability', id: 'Stabilitas Siklus' },
      ],
      tools: ['Phase Inversion', 'Filtration Testing', 'Wastewater Lab', 'Excel Analysis'],
      metrics: [
        { label: { en: 'Recognition', id: 'Penghargaan' }, value: 'Silver — WSEEC' },
        { label: { en: 'Formulations', id: 'Formulasi' }, value: '5 Samples' },
        { label: { en: 'Stability Test', id: 'Uji Stabilitas' }, value: '4 Cycles' },
      ],
      highlightBadge: { en: 'WSEEC Silver Medal', id: 'Perak WSEEC 2023' },
      cover: {
        src: '',
        alt: {
          en: 'PES/Gypsum ultrafiltration membrane research visual slot',
          id: 'Slot visual riset membran ultrafiltrasi PES/Gypsum',
        },
        placeholderLabel: '06 • UF Membrane (WSEEC)',
        aspectRatio: '16/10',
      },
      targetHash: '/work#engineering',
    },
  ],
  designShowcaseSlide: {
    id: 'proj-visual-design-showcase',
    category: 'design',
    title: {
      en: 'Visual Design, Scientific Posters & Corporate Presentation Decks',
      id: 'Desain Visual, Poster Ilmiah & Dek Presentasi Korporat',
    },
    shortTitle: {
      en: 'Visual Design & Presentations',
      id: 'Desain Visual & Presentasi',
    },
    organization: {
      en: 'PT Instech • CELC • BKKMTKI DIII • CREATION',
      id: 'PT Instech • CELC • BKKMTKI DIII • CREATION',
    },
    period: '2023 – Present',
    summary: {
      en: 'A curated portfolio of educational social media feeds (50+ CELC posts, +9.5K views), national award-winning scientific posters, corporate pitch decks for industrial waste bioconversion, and event branding assets.',
      id: 'Kurasi portofolio konten media sosial edukasi (50+ unggahan CELC, +9.5K tayangan), poster ilmiah pemenang kompetisi nasional, dek presentasi korporat biokonversi limbah industri, serta aset branding acara.',
    },
    metrics: [
      { label: { en: 'CELC Content', id: 'Konten CELC' }, value: '50+ Posts' },
      { label: { en: 'Organic Reach', id: 'Tayangan' }, value: '+9.5K Views' },
      { label: { en: 'BKKMTKI Output', id: 'Output BKKMTKI' }, value: '20+ / month' },
    ],
    cover: {
      src: '',
      alt: {
        en: 'Visual design and presentation showcase slot',
        id: 'Slot showcase desain visual dan presentasi',
      },
      placeholderLabel: '07 • Design & Presentations',
      aspectRatio: '16/10',
    },
    targetHash: '/work#design',
  },
  designWorks: [
    {
      id: 'design-social-media',
      code: '01',
      category: 'social-media',
      categoryLabel: { en: 'Social Media', id: 'Media Sosial' },
      title: {
        en: 'Social Media Campaigns & Educational Feeds',
        id: 'Kampanye Media Sosial & Konten Edukasi',
      },
      client: 'CELC · BKKMTKI DIII · CREATION · PT Instech',
      year: '2023 – Present',
      description: {
        en: 'Structured Instagram, TikTok, and Instastory campaigns translating chemical engineering concepts and environmental bioconversion into clean, accessible visuals.',
        id: 'Kampanye Instagram, TikTok, dan Instastory terstruktur yang menerjemahkan konsep teknik kimia dan biokonversi limbah menjadi visual edukatif yang mudah dipahami.',
      },
      highlights: [
        { en: 'CELC: 50+ posts, +1.1k profile activity, +9.5K views', id: 'CELC: 50+ konten, +1.1k aktivitas profil, +9.5K tayangan' },
        { en: 'BKKMTKI DIII: 20+ visuals/month across 19 associations', id: 'BKKMTKI DIII: 20+ visual/bulan untuk 19 himpunan' },
        { en: 'PT Instech BSF bioconversion & CREATION event feeds', id: 'Feed biokonversi BSF PT Instech & kampanye CREATION' },
      ],
      cover: {
        src: '',
        alt: { en: 'Social media feed showcase', id: 'Showcase feed media sosial' },
        placeholderLabel: 'Social Media Campaigns',
        aspectRatio: '16/10',
      },
      gallery: [
        {
          src: '',
          alt: { en: 'CELC educational feed', id: 'Feed edukasi CELC' },
          placeholderLabel: 'CELC Feed (50+ Posts)',
          aspectRatio: '4/3',
        },
        {
          src: '',
          alt: { en: 'PT Instech social campaign', id: 'Kampanye sosial PT Instech' },
          placeholderLabel: 'PT Instech Feed',
          aspectRatio: '4/3',
        },
      ],
      featured: true,
    },
    {
      id: 'design-posters',
      code: '02',
      category: 'posters',
      categoryLabel: { en: 'Posters', id: 'Poster' },
      title: {
        en: 'Scientific Infographic & Competition Posters',
        id: 'Poster Infografis Ilmiah & Kompetisi',
      },
      client: 'PIMNAS 38 · BKKPII · Undip',
      year: '2023 – 2025',
      description: {
        en: 'High-density technical posters structured with clear visual hierarchy, data charts, and crisp storytelling for national scientific competitions.',
        id: 'Poster teknis padat informasi dengan hierarki visual tegas, grafik data, dan penceritaan ringkas untuk kompetisi ilmiah tingkat nasional.',
      },
      highlights: [
        { en: 'PIMNAS 38 Bronze Medal AEM Poster', id: 'Poster AEM Peraih Perunggu PIMNAS 38' },
        { en: 'BKKPII 1st Winner Poster — Komitmen 2045', id: 'Juara 1 Poster BKKPII — Komitmen 2045' },
        { en: '1st Winner Poster Design — Bangkitkan Potensi UMKM', id: 'Juara 1 Desain Poster — Bangkitkan Potensi UMKM' },
      ],
      cover: {
        src: '',
        alt: { en: 'Scientific poster showcase', id: 'Showcase poster ilmiah' },
        placeholderLabel: 'Scientific & Award Posters',
        aspectRatio: '4/3',
      },
      gallery: [
        {
          src: '',
          alt: { en: 'BKKPII winning poster', id: 'Poster juara BKKPII' },
          placeholderLabel: 'BKKPII Komitmen 2045',
          aspectRatio: '3/4',
        },
        {
          src: '',
          alt: { en: 'PIMNAS 38 AEM poster', id: 'Poster AEM PIMNAS 38' },
          placeholderLabel: 'PIMNAS 38 Poster',
          aspectRatio: '3/4',
        },
      ],
    },
    {
      id: 'design-presentations',
      code: '03',
      category: 'presentations',
      categoryLabel: { en: 'Presentations', id: 'Presentasi' },
      title: {
        en: 'Corporate & Competition Presentation Decks',
        id: 'Dek Presentasi Korporat & Kompetisi',
      },
      client: 'PT Instech Solusi Nusantara · PIMNAS 38 · ISOTERM',
      year: '2024 – 2026',
      description: {
        en: 'Executive-ready pitch decks and research presentations engineered for business stakeholders, investors, and national jury panels.',
        id: 'Slide presentasi tingkat eksekutif dan paparan riset yang dirancang khusus untuk pemangku kepentingan bisnis maupun dewan juri nasional.',
      },
      highlights: [
        { en: 'INSTECH SERIES — Zero Industrial Solid Waste', id: 'INSTECH SERIES — Zero Industrial Solid Waste' },
        { en: 'PIMNAS 38 Deck — QUATHEMICA', id: 'Dek PIMNAS 38 — QUATHEMICA' },
        { en: 'ISOTERM / OKTAN 2026 Competition Deck', id: 'Dek Kompetisi ISOTERM / OKTAN 2026' },
      ],
      cover: {
        src: '',
        alt: { en: 'Presentation deck showcase', id: 'Showcase dek presentasi' },
        placeholderLabel: 'Presentation Decks',
        aspectRatio: '4/3',
      },
      gallery: [
        {
          src: '',
          alt: { en: 'Corporate deck PT Instech', id: 'Dek korporat PT Instech' },
          placeholderLabel: 'INSTECH Corporate Deck',
          aspectRatio: '16/9',
        },
        {
          src: '',
          alt: { en: 'PIMNAS presentation deck', id: 'Dek presentasi PIMNAS' },
          placeholderLabel: 'PIMNAS 38 Deck',
          aspectRatio: '16/9',
        },
      ],
    },
    {
      id: 'design-banners',
      code: '04',
      category: 'banners',
      categoryLabel: { en: 'Banners', id: 'Banner' },
      title: {
        en: 'Event Branding, Outdoor MMT & Standing Banners',
        id: 'Branding Acara, MMT Luar Ruang & Standing Banner',
      },
      client: 'CREATION 2023 · PT Instech · Community Programs',
      year: '2023 – 2026',
      description: {
        en: 'Print-ready large-format banners, roll-up standing banners, and outdoor event branding designed with consistent visual identity.',
        id: 'Banner cetak skala besar, roll-up standing banner, dan branding acara luar ruang dengan identitas visual yang konsisten.',
      },
      highlights: [
        { en: 'CREATION 2023 Research Competition & Tour de Semarang MMT', id: 'MMT CREATION 2023 & Tour de Semarang' },
        { en: 'Bioconversion & UMKM Standing Banners', id: 'Standing Banner Biokonversi & UMKM' },
      ],
      cover: {
        src: '',
        alt: { en: 'Event banner showcase', id: 'Showcase banner acara' },
        placeholderLabel: 'MMT & Standing Banners',
        aspectRatio: '4/3',
      },
      gallery: [
        {
          src: '',
          alt: { en: 'Outdoor MMT banner', id: 'Banner MMT luar ruang' },
          placeholderLabel: 'Outdoor MMT Banner',
          aspectRatio: '16/9',
        },
        {
          src: '',
          alt: { en: 'Standing banners', id: 'Standing banner' },
          placeholderLabel: 'Standing Banners',
          aspectRatio: '3/4',
        },
      ],
    },
  ],
  experiences: [
    {
      id: 'exp-cox',
      company: 'PT COX Furniture',
      role: {
        en: 'Production Administration Staff',
        id: 'Production Administration Staff',
      },
      period: { en: 'Oct 2026 – Present', id: 'Okt 2026 – Sekarang' },
      status: 'current',
      employmentType: { en: 'Full-Time', id: 'Penuh Waktu' },
      location: 'Jepara, Central Java',
      responsibilities: [
        {
          en: 'Maintained product data governance, created structured product codes, and managed documentation systems to streamline inventory identification and administrative workflows.',
          id: 'Mengelola tata kelola data produk, menyusun kode produk terstruktur, dan menata sistem dokumentasi untuk memperlancar identifikasi inventaris dan alur administrasi.',
        },
        {
          en: 'Prepared comprehensive product catalogs and specifications to support cross-departmental operations and client communications.',
          id: 'Menyusun katalog dan spesifikasi produk komprehensif guna mendukung operasi lintas departemen serta komunikasi klien.',
        },
        {
          en: 'Supported export operations for the US market by coordinating packing activities, verifying shipment data accuracy against enterprise records, and ensuring operational compliance.',
          id: 'Mendukung operasi ekspor ke pasar AS melalui koordinasi packing, verifikasi akurasi data pengiriman terhadap catatan perusahaan, dan kepatuhan operasional.',
        },
      ],
      skills: ['Product Data Governance', 'Export Compliance', 'Catalog & Specs', 'Documentation Systems'],
      photos: [
        {
          src: '',
          alt: { en: 'PT COX Furniture work documentation', id: 'Dokumentasi kerja PT COX Furniture' },
          placeholderLabel: 'PT COX Furniture',
          aspectRatio: '16/10',
        },
      ],
    },
    {
      id: 'exp-celc',
      company: 'Chemical Engineering Learning Centre (CELC)',
      role: {
        en: 'Social Media & Creative Specialist',
        id: 'Social Media & Creative Specialist',
      },
      period: { en: 'May 2024 – Present', id: 'Mei 2024 – Sekarang' },
      status: 'current',
      employmentType: { en: 'Freelance', id: 'Freelance' },
      location: 'Remote, Indonesia',
      responsibilities: [
        {
          en: 'Designed and published 50+ educational content pieces, translating complex chemical engineering materials into accessible visual communication (+1.1k profile activity, +9.5K views).',
          id: 'Merancang dan mempublikasikan 50+ konten edukasi, menerjemahkan materi teknik kimia kompleks menjadi komunikasi visual yang mudah dicerna (+1.1k aktivitas profil, +9.5K tayangan).',
        },
        {
          en: 'Managed content scheduling, documentation, and digital outreach to ensure consistent brand presence.',
          id: 'Mengelola penjadwalan konten, dokumentasi, dan jangkauan digital demi menjaga konsistensi citra merek.',
        },
      ],
      skills: ['Educational Design', 'Visual Communication', 'Content Strategy', 'Brand Consistency'],
      photos: [
        {
          src: '',
          alt: { en: 'CELC visual communication showcase', id: 'Dokumentasi visual CELC' },
          placeholderLabel: 'CELC Visuals',
          aspectRatio: '16/10',
        },
      ],
    },
    {
      id: 'exp-instech',
      company: 'PT Instech Solusi Nusantara',
      role: {
        en: 'Graphic Design & Presentation Designer',
        id: 'Graphic Design & Presentation Designer',
      },
      period: { en: 'Apr 2026 – Sep 2026', id: 'Apr 2026 – Sep 2026' },
      status: 'completed',
      employmentType: { en: 'Freelance', id: 'Freelance' },
      location: 'Remote, Indonesia',
      responsibilities: [
        {
          en: 'Developed corporate presentation materials (INSTECH SERIES — Zero Industrial Solid Waste / BSF bioconversion) and digital assets to support clear technical product communication for business stakeholders.',
          id: 'Mengembangkan materi presentasi korporat (INSTECH SERIES — Zero Industrial Solid Waste / biokonversi BSF) dan aset digital untuk komunikasi produk teknis kepada pemangku kepentingan bisnis.',
        },
        {
          en: 'Coordinated with engineering and commercial teams to align communication strategies with business objectives.',
          id: 'Berkoordinasi dengan tim teknik dan komersial untuk menyelaraskan strategi komunikasi dengan tujuan bisnis.',
        },
      ],
      skills: ['Corporate Decks', 'Technical Storytelling', 'Social Media Assets', 'Stakeholder Communication'],
      photos: [
        {
          src: '',
          alt: { en: 'PT Instech corporate presentation work', id: 'Karya presentasi korporat PT Instech' },
          placeholderLabel: 'PT Instech',
          aspectRatio: '16/10',
        },
      ],
    },
    {
      id: 'exp-tppi',
      company: 'PT Trans-Pacific Petrochemical Indotama (TPPI)',
      role: {
        en: 'Refinery Planning & Supply Chain Intern',
        id: 'Refinery Planning & Supply Chain Intern',
      },
      period: { en: 'Jan 2026 – Feb 2026', id: 'Jan 2026 – Feb 2026' },
      status: 'completed',
      employmentType: { en: 'Industrial Internship', id: 'Magang Industri' },
      location: 'Tuban, East Java',
      responsibilities: [
        {
          en: 'Evaluated condensate quality and blending data using Microsoft Excel to support refinery production planning, raw material reporting, and engineering analysis.',
          id: 'Mengevaluasi kualitas kondensat dan data blending menggunakan Microsoft Excel untuk mendukung perencanaan produksi kilang, pelaporan bahan baku, dan analisis teknik.',
        },
        {
          en: 'Analyzed quality-related parameters, ASTM D86 to TBP conversion (Riazi method), and product yield estimation across blending scenarios.',
          id: 'Menganalisis parameter kualitas, konversi ASTM D86 ke TBP (metode Riazi), serta estimasi yield produk pada berbagai skenario blending.',
        },
        {
          en: 'Reviewed and documented analytical results systematically and collaborated with refinery engineers on feedstock quality and production requirements.',
          id: 'Mendokumentasikan hasil analisis secara sistematis serta berkolaborasi dengan insinyur kilang terkait kualitas umpan dan kebutuhan produksi.',
        },
      ],
      skills: ['Refinery Planning', 'Condensate Blending', 'TBP Conversion', 'Excel Modeling'],
      photos: [
        {
          src: '',
          alt: { en: 'TPPI Tuban internship documentation', id: 'Dokumentasi magang TPPI Tuban' },
          placeholderLabel: 'TPPI Tuban',
          aspectRatio: '16/10',
        },
      ],
    },
    {
      id: 'exp-pertamina',
      company: 'PT Kilang Pertamina Internasional Refinery Unit II Dumai',
      role: {
        en: 'Process Engineering Intern',
        id: 'Process Engineering Intern',
      },
      period: { en: 'Sep 2025', id: 'Sep 2025' },
      status: 'completed',
      employmentType: { en: 'Industrial Internship', id: 'Magang Industri' },
      location: 'Dumai, Riau',
      responsibilities: [
        {
          en: 'Reviewed P&ID, operating data, and equipment specifications to support technical evaluation and process verification.',
          id: 'Meninjau P&ID, data operasi, dan spesifikasi peralatan untuk mendukung evaluasi teknis dan verifikasi proses.',
        },
        {
          en: 'Performed hydraulic calculations, pressure-drop analysis, NPSHa cavitation check, and preliminary pump sizing for the UCO injection system (HCU).',
          id: 'Melakukan perhitungan hidrolika, analisis pressure drop, pengecekan kavitasi NPSHa, dan preliminary pump sizing pada sistem injeksi UCO (HCU).',
        },
        {
          en: 'Participated in field inspections across refinery process units, storage facilities, pipelines, and utilities, documenting engineering findings systematically.',
          id: 'Mengikuti inspeksi lapangan di unit proses kilang, tangki penyimpanan, jalur pipa, dan utilitas serta mendokumentasikan temuan teknik secara sistematis.',
        },
      ],
      skills: ['P&ID Review', 'Hydraulic Analysis', 'Pump Sizing', 'Field Inspection'],
      photos: [
        {
          src: '',
          alt: { en: 'Pertamina RU II Dumai internship documentation', id: 'Dokumentasi magang Pertamina RU II Dumai' },
          placeholderLabel: 'Pertamina RU II Dumai',
          aspectRatio: '16/10',
        },
      ],
    },
  ],
  organizations: [
    {
      id: 'org-bkkmtki',
      name: 'BKKMTKI Daerah III',
      role: {
        en: 'Regional Leader of Publication & Documentation',
        id: 'Pimpinan Daerah Publikasi & Dokumentasi',
      },
      period: { en: 'Dec 2024 – May 2026', id: 'Des 2024 – Mei 2026' },
      location: 'Central Java & DIY',
      summary: {
        en: 'Coordinated publication and information management activities across 19 Chemical Engineering Student Associations while leading a 7-member team.',
        id: 'Mengoordinasikan publikasi dan manajemen informasi lintas 19 Himpunan Mahasiswa Teknik Kimia sembari memimpin tim beranggotakan 7 orang.',
      },
      achievement: {
        en: 'Standardized regional digital communication and coordinated multi-campus information flow.',
        id: 'Menstandarkan komunikasi digital regional dan menyelaraskan distribusi informasi antar 19 himpunan.',
      },
      photos: [
        {
          src: '',
          alt: { en: 'BKKMTKI DIII team documentation 1', id: 'Dokumentasi tim BKKMTKI DIII 1' },
          placeholderLabel: 'BKKMTKI Photo 1',
          aspectRatio: '4/3',
        },
        {
          src: '',
          alt: { en: 'BKKMTKI DIII team documentation 2', id: 'Dokumentasi tim BKKMTKI DIII 2' },
          placeholderLabel: 'BKKMTKI Photo 2',
          aspectRatio: '4/3',
        },
      ],
    },
    {
      id: 'org-fst',
      name: 'Forum Studi Teknik (FST) Undip',
      role: {
        en: 'Sector Secretary & Staff of Creative Media',
        id: 'Sekretaris Sektor & Staf Media Kreatif',
      },
      period: { en: 'Mar 2023 – Nov 2024', id: 'Mar 2023 – Nov 2024' },
      location: 'Semarang, Indonesia',
      summary: {
        en: 'Managed creative media documentation, budgeting, and administrative workflows, and produced 20+ graphics, illustrations, and SOP materials per semester.',
        id: 'Mengelola dokumentasi media kreatif, anggaran, dan administrasi, serta memproduksi 20+ grafis, ilustrasi, dan materi SOP per semester.',
      },
      achievement: {
        en: 'Maintained reliable digital branding and cross-divisional workflow scheduling.',
        id: 'Menjaga konsistensi branding digital dan koordinasi jadwal lintas divisi.',
      },
      photos: [
        {
          src: '',
          alt: { en: 'FST Creative Media documentation 1', id: 'Dokumentasi Media Kreatif FST 1' },
          placeholderLabel: 'FST Photo 1',
          aspectRatio: '4/3',
        },
        {
          src: '',
          alt: { en: 'FST Creative Media documentation 2', id: 'Dokumentasi Media Kreatif FST 2' },
          placeholderLabel: 'FST Photo 2',
          aspectRatio: '4/3',
        },
      ],
    },
    {
      id: 'org-creation',
      name: 'CREATION 2023 (HMTK Undip)',
      role: {
        en: 'Vice Director of Marketing',
        id: 'Wakil Direktur Pemasaran',
      },
      period: { en: 'May 2023 – Nov 2023', id: 'Mei 2023 – Nov 2023' },
      location: 'Semarang, Indonesia',
      summary: {
        en: 'Coordinated graphic design, videography, website, and social media teams while conducting audience trend analysis to maximize event engagement.',
        id: 'Mengoordinasikan tim desain grafis, videografi, website, dan media sosial sekaligus menganalisis tren audiens untuk memaksimalkan keterlibatan acara.',
      },
      achievement: {
        en: 'Integrated multiple creative functions into a cohesive digital campaign.',
        id: 'Menyatukan berbagai fungsi kreatif ke dalam kampanye digital yang terpadu.',
      },
      photos: [
        {
          src: '',
          alt: { en: 'CREATION 2023 marketing campaign 1', id: 'Kampanye pemasaran CREATION 2023 1' },
          placeholderLabel: 'CREATION Photo 1',
          aspectRatio: '4/3',
        },
        {
          src: '',
          alt: { en: 'CREATION 2023 marketing campaign 2', id: 'Kampanye pemasaran CREATION 2023 2' },
          placeholderLabel: 'CREATION Photo 2',
          aspectRatio: '4/3',
        },
      ],
    },
    {
      id: 'org-hmtk',
      name: 'HMTK Diponegoro University',
      role: {
        en: 'Research & Technology Staff',
        id: 'Staf Riset & Teknologi',
      },
      period: { en: 'Apr 2023 – Jul 2024', id: 'Apr 2023 – Jul 2024' },
      location: 'Semarang, Indonesia',
      summary: {
        en: 'Supported research programs and scientific competition activities through inter-team coordination and administrative governance.',
        id: 'Mendukung program riset dan kegiatan kompetisi ilmiah melalui koordinasi antar tim dan tata kelola administrasi.',
      },
      achievement: {
        en: 'Strengthened student research initiatives and scientific competition readiness.',
        id: 'Memperkuat inisiatif riset mahasiswa dan kesiapan mengikuti kompetisi ilmiah.',
      },
      photos: [
        {
          src: '',
          alt: { en: 'HMTK Research & Technology activity', id: 'Kegiatan Riset & Teknologi HMTK' },
          placeholderLabel: 'HMTK Photo 1',
          aspectRatio: '4/3',
        },
        {
          src: '',
          alt: { en: 'HMTK team documentation', id: 'Dokumentasi tim HMTK' },
          placeholderLabel: 'HMTK Photo 2',
          aspectRatio: '4/3',
        },
      ],
    },
  ],
  trainings: [
    {
      id: 'tr-lss',
      title: 'Lean Six Sigma Green Belt Training',
      issuer: 'Engineering Academy (Anak Teknik Indonesia)',
      year: '2026',
      focus: { en: 'DMAIC, SPC, Gage R&R, FMEA, Process Capability', id: 'DMAIC, SPC, Gage R&R, FMEA, Kapabilitas Proses' },
      photos: [
        {
          src: '',
          alt: { en: 'Lean Six Sigma certificate slot', id: 'Slot sertifikat Lean Six Sigma' },
          placeholderLabel: 'Lean Six Sigma Cert',
          aspectRatio: '16/10',
        },
      ],
    },
    {
      id: 'tr-excel',
      title: 'Microsoft Excel Basic Specialization',
      issuer: 'MySkill',
      year: '2026',
      focus: { en: 'Data processing, analysis & reporting workflows', id: 'Pengolahan data, analisis & pelaporan' },
      photos: [
        {
          src: '',
          alt: { en: 'Microsoft Excel certificate slot', id: 'Slot sertifikat Microsoft Excel' },
          placeholderLabel: 'Excel Cert',
          aspectRatio: '16/10',
        },
      ],
    },
    {
      id: 'tr-word',
      title: 'Microsoft Word Specialization',
      issuer: 'MySkill',
      year: '2026',
      focus: { en: 'Structured technical & administrative documentation', id: 'Dokumentasi teknis & administratif terstruktur' },
      photos: [
        {
          src: '',
          alt: { en: 'Microsoft Word certificate slot', id: 'Slot sertifikat Microsoft Word' },
          placeholderLabel: 'Word Cert',
          aspectRatio: '16/10',
        },
      ],
    },
    {
      id: 'tr-ppt',
      title: 'Microsoft PowerPoint Specialization',
      issuer: 'MySkill',
      year: '2026',
      focus: { en: 'Visual storytelling & executive presentation design', id: 'Penceritaan visual & desain presentasi eksekutif' },
      photos: [
        {
          src: '',
          alt: { en: 'Microsoft PowerPoint certificate slot', id: 'Slot sertifikat Microsoft PowerPoint' },
          placeholderLabel: 'PowerPoint Cert',
          aspectRatio: '16/10',
        },
      ],
    },
    {
      id: 'tr-hysys',
      title: 'Aspen HYSYS Software Training',
      issuer: 'BKKMTKI & BKKPII',
      year: '2025',
      focus: { en: 'Steady-state chemical process simulation', id: 'Simulasi proses kimia tunak (steady-state)' },
      photos: [
        {
          src: '',
          alt: { en: 'Aspen HYSYS certificate slot', id: 'Slot sertifikat Aspen HYSYS' },
          placeholderLabel: 'Aspen HYSYS Cert',
          aspectRatio: '16/10',
        },
      ],
    },
  ],
  awards: [
    {
      id: 'aw-1',
      title: { en: 'Bronze Medal — Poster & Presentation', id: 'Medali Perunggu — Poster & Presentasi' },
      event: 'PIMNAS 38',
      year: '2025',
      tier: 'national',
    },
    {
      id: 'aw-2',
      title: { en: '1st Winner — Essay & Poster Competition', id: 'Juara 1 — Lomba Esai & Poster' },
      event: 'BKKPII',
      year: '2025',
      tier: 'national',
    },
    {
      id: 'aw-3',
      title: { en: 'PKM-AI Incentive Awardee', id: 'Peraih Insentif PKM-AI' },
      event: 'Kemendikbudristek',
      year: '2024',
      tier: 'national',
    },
    {
      id: 'aw-4',
      title: { en: '1st Winner — Poster Design Competition', id: 'Juara 1 — Lomba Desain Poster' },
      event: 'National Competition',
      year: '2024',
      tier: 'national',
    },
    {
      id: 'aw-5',
      title: { en: 'BAZNAS Scholarship Awardee', id: 'Penerima Beasiswa BAZNAS' },
      event: 'BAZNAS Indonesia',
      year: '2024',
      tier: 'national',
    },
    {
      id: 'aw-6',
      title: { en: 'Gold Medal — International Innovation Competition', id: 'Medali Emas — International Innovation Competition' },
      event: 'UiTM Kelantan',
      year: '2023',
      tier: 'international',
    },
    {
      id: 'aw-7',
      title: { en: 'Silver Medal — World Science, Environment & Engineering Competition', id: 'Medali Perak — WSEEC' },
      event: 'WSEEC',
      year: '2023',
      tier: 'international',
    },
    {
      id: 'aw-8',
      title: { en: 'PKM-RE Research Funding Awardee', id: 'Peraih Pendanaan Riset PKM-RE' },
      event: 'Kemendikbudristek',
      year: '2023',
      tier: 'national',
    },
    {
      id: 'aw-9',
      title: { en: '2nd Winner — National Essay Competition', id: 'Juara 2 — Lomba Esai Nasional' },
      event: 'National Essay Competition',
      year: '2023',
      tier: 'national',
    },
  ],
  awardsCollage: {
    src: '',
    alt: {
      en: 'Awards and certificates collage of Nurul Hidayah',
      id: 'Kolase penghargaan dan sertifikat Nurul Hidayah',
    },
    placeholderLabel: 'Awards & Certificates Collage',
    aspectRatio: '4/5',
  },
  awardsCollageGallery: [],
  contact: {
    headlineLead: { en: "LET'S", id: 'MARI' },
    headlineAccent: { en: 'WORK', id: 'BERKOLABORASI' },
    headlineEnd: { en: 'TOGETHER', id: 'BERSAMA' },
    description: {
      en: 'Ready to turn complex processes into clear, measurable outcomes.',
      id: 'Siap mengubah proses yang kompleks menjadi hasil yang jernih dan terukur.',
    },
    secondary: {
      en: 'Open to opportunities in Process Engineering, Quality & Continuous Improvement, R&D, Production Administration, and Technical Graphic Design.',
      id: 'Terbuka untuk peluang di bidang Process Engineering, Quality & Continuous Improvement, R&D, Administrasi Produksi, dan Desain Grafis Teknis.',
    },
  },
};
