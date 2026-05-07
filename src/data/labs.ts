import type { Lab } from "../types/lab";

export const labs: Lab[] = [
  {
    id: "reflection",
    title: "Pemantulan Cahaya Laser",
    subtitle: "Menganalisis hubungan sudut datang dan sudut pantul pada berkas laser.",
    objective: "Peserta didik mampu menjelaskan hukum pemantulan cahaya melalui perubahan sudut datang laser pada cermin datar.",
    icon: "↩",
    guide: [
      "Pilih menu Pemantulan Cahaya Laser.",
      "Atur panjang gelombang cahaya tampak, sudut datang, dan panjang bidang cermin.",
      "Amati berkas laser datang, garis normal, dan berkas laser pantul.",
      "Bandingkan besar sudut datang dengan sudut pantul.",
      "Aktifkan gesture kamera. Gunakan telapak terbuka untuk membuka panel, telunjuk atau dua jari untuk memilih variabel, dan jempol atas atau bawah untuk mengubah nilai."
    ],
    theory: [
      {
        title: "Konsep pemantulan cahaya",
        body: "Pemantulan cahaya terjadi ketika berkas cahaya mengenai permukaan pemantul, lalu kembali ke medium asal. Dalam optika geometri, cahaya dimodelkan sebagai sinar yang merambat lurus sehingga arah sinar datang dan sinar pantul dapat dianalisis terhadap garis normal. Sumber: OpenStax University Physics Volume 3 dan Encyclopaedia Britannica."
      },
      {
        title: "Unsur pemantulan",
        body: "Unsur penting pada pemantulan meliputi sinar datang, sinar pantul, titik datang, garis normal, sudut datang, dan sudut pantul. Sudut selalu diukur dari garis normal, bukan dari permukaan cermin."
      },
      {
        title: "Hukum pemantulan",
        body: "Hukum pemantulan menyatakan bahwa sinar datang, garis normal, dan sinar pantul berada pada satu bidang. Besar sudut datang sama dengan sudut pantul.",
        formulas: ["\\theta_i = \\theta_r"]
      },
      {
        title: "Pemantulan teratur dan baur",
        body: "Pemantulan teratur terjadi pada permukaan halus seperti cermin datar sehingga berkas pantul tetap terarah. Pemantulan baur terjadi pada permukaan kasar sehingga cahaya menyebar ke banyak arah."
      },
      {
        title: "Panjang gelombang cahaya tampak",
        body: "Warna laser dalam simulasi ditentukan oleh panjang gelombang cahaya tampak. Rentang yang dipakai mencakup cahaya ungu hingga merah.",
        formulas: ["380\\,\\text{nm} \\leq \\lambda \\leq 750\\,\\text{nm}"]
      }
    ]
  },
  {
    id: "refraction",
    title: "Pembiasan Cahaya Laser",
    subtitle: "Menganalisis perubahan arah laser saat melewati dua medium optik.",
    objective: "Peserta didik mampu menjelaskan pembiasan cahaya berdasarkan indeks bias dan sudut datang.",
    icon: "∿",
    guide: [
      "Pilih menu Pembiasan Cahaya Laser.",
      "Atur panjang gelombang cahaya tampak, sudut datang, indeks bias medium pertama, indeks bias medium kedua, dan ketebalan medium.",
      "Amati perubahan arah laser ketika melewati batas dua medium.",
      "Perhatikan kondisi ketika laser mendekati garis normal, menjauhi garis normal, atau mengalami pemantulan internal total.",
      "Gunakan gesture telapak, telunjuk, dua jari, dan jempol untuk mengatur parameter tanpa swipe."
    ],
    theory: [
      {
        title: "Konsep pembiasan cahaya",
        body: "Pembiasan cahaya terjadi ketika cahaya melewati dua medium dengan indeks bias berbeda. Perubahan indeks bias menyebabkan perubahan cepat rambat cahaya dan perubahan arah rambat. Sumber: OpenStax University Physics Volume 3 dan Encyclopaedia Britannica."
      },
      {
        title: "Indeks bias",
        body: "Indeks bias menyatakan perbandingan cepat rambat cahaya di ruang hampa terhadap cepat rambat cahaya dalam medium. Semakin besar indeks bias, semakin lambat cahaya merambat di medium tersebut.",
        formulas: ["n = \\frac{c}{v}"]
      },
      {
        title: "Hukum Snellius",
        body: "Hukum Snellius menyatakan hubungan antara sudut datang, sudut bias, dan indeks bias dua medium. Jika cahaya masuk ke medium dengan indeks bias lebih besar, sinar membelok mendekati garis normal.",
        formulas: ["n_1 \\sin \\theta_1 = n_2 \\sin \\theta_2"]
      },
      {
        title: "Pemantulan internal total",
        body: "Jika cahaya merambat dari medium berindeks bias besar ke medium berindeks bias kecil, ada sudut kritis tertentu. Jika sudut datang lebih besar dari sudut kritis, cahaya dipantulkan seluruhnya ke medium asal.",
        formulas: ["\\theta_c = \\sin^{-1}\\left(\\frac{n_2}{n_1}\\right),\\ n_1 > n_2"]
      },
      {
        title: "Hubungan panjang gelombang dan frekuensi",
        body: "Panjang gelombang, frekuensi, dan cepat rambat cahaya saling berkaitan melalui persamaan gelombang.",
        formulas: ["v = f\\lambda"]
      }
    ]
  },
  {
    id: "interference",
    title: "Interferensi Cahaya Laser Dua Celah",
    subtitle: "Menganalisis pola terang dan gelap pada layar akibat dua celah.",
    objective: "Peserta didik mampu menjelaskan pola interferensi cahaya laser pada percobaan dua celah berdasarkan panjang gelombang, jarak celah, lebar celah, dan jarak layar.",
    icon: "≈",
    guide: [
      "Pilih menu Interferensi Cahaya Laser Dua Celah.",
      "Atur panjang gelombang cahaya tampak. Warna laser akan berubah otomatis sesuai nilai panjang gelombang.",
      "Ubah jarak dua celah dalam satuan milimeter dan lebar celah dalam mikrometer.",
      "Geser posisi slit dan layar dalam satuan sentimeter.",
      "Gunakan gesture telunjuk atau dua jari untuk memilih variabel, jempol atas atau bawah untuk menambah atau mengurangi nilai, serta dua tangan untuk zoom."
    ],
    theory: [
      {
        title: "Konsep interferensi cahaya",
        body: "Interferensi cahaya terjadi ketika dua gelombang cahaya koheren bertemu dan membentuk penguatan atau pelemahan. Pola terang muncul akibat interferensi konstruktif, sedangkan pola gelap muncul akibat interferensi destruktif. Sumber: OpenStax University Physics Volume 3 dan Encyclopaedia Britannica."
      },
      {
        title: "Prinsip superposisi",
        body: "Prinsip superposisi menyatakan bahwa simpangan resultan di suatu titik merupakan jumlah simpangan gelombang yang bertemu di titik tersebut.",
        formulas: ["y = y_1 + y_2"]
      },
      {
        title: "Syarat terang dan gelap",
        body: "Pola terang terjadi ketika beda lintasan dua berkas sama dengan kelipatan bulat panjang gelombang. Pola gelap terjadi ketika beda lintasan bernilai setengah kelipatan panjang gelombang.",
        formulas: ["d\\sin\\theta = m\\lambda", "d\\sin\\theta = \\left(m + \\frac{1}{2}\\right)\\lambda"]
      },
      {
        title: "Jarak terang berurutan pada layar",
        body: "Untuk sudut kecil, jarak antara dua pita terang berurutan dapat dihitung dari panjang gelombang, jarak layar, dan jarak antarcelah.",
        formulas: ["\\Delta y = \\frac{\\lambda L}{d}"]
      }
    ]
  },
  {
    id: "diffraction",
    title: "Difraksi Cahaya Laser Satu Celah",
    subtitle: "Menganalisis penyebaran laser setelah melewati satu celah sempit.",
    objective: "Peserta didik mampu menjelaskan pengaruh lebar celah dan panjang gelombang terhadap pola difraksi pada layar.",
    icon: "⌁",
    guide: [
      "Pilih menu Difraksi Cahaya Laser Satu Celah.",
      "Atur panjang gelombang cahaya tampak. Warna laser akan berubah otomatis sesuai nilai panjang gelombang.",
      "Ubah lebar celah dalam satuan mikrometer untuk melihat pola difraksi yang lebih sempit atau lebih menyebar.",
      "Geser posisi slit dan posisi layar dalam satuan sentimeter.",
      "Aktifkan gesture kamera dan gunakan kontrol tangan statis untuk mengubah lebar celah, posisi layar, dan jarak layar."
    ],
    theory: [
      {
        title: "Konsep difraksi cahaya",
        body: "Difraksi cahaya terjadi ketika berkas cahaya melewati celah sempit atau tepi penghalang sehingga cahaya menyebar. Gejala ini menunjukkan sifat gelombang cahaya. Sumber: OpenStax University Physics Volume 3, Encyclopaedia Britannica, dan Physics LibreTexts."
      },
      {
        title: "Syarat difraksi jelas",
        body: "Difraksi semakin mudah diamati ketika ukuran celah sebanding dengan panjang gelombang cahaya. Jika celah jauh lebih besar daripada panjang gelombang, penyebaran cahaya tidak terlalu tampak.",
        formulas: ["a \\approx \\lambda"]
      },
      {
        title: "Pola minimum difraksi satu celah",
        body: "Pada difraksi celah tunggal, layar menunjukkan maksimum pusat yang lebar dan pita samping yang lebih redup. Posisi minimum dapat dihitung dari lebar celah, sudut, orde, dan panjang gelombang.",
        formulas: ["a\\sin\\theta = m\\lambda", "y_m \\approx \\frac{m\\lambda L}{a}"]
      },
      {
        title: "Kisi difraksi",
        body: "Kisi difraksi terdiri atas banyak celah sempit sejajar. Alat ini memisahkan cahaya berdasarkan panjang gelombang sehingga berguna dalam spektrometer dan analisis spektrum."
      }
    ]
  },
  {
    id: "polarization",
    title: "Polarisasi Cahaya Laser",
    subtitle: "Menganalisis arah getar cahaya dan perubahan intensitas setelah melewati filter polarisasi.",
    objective: "Peserta didik mampu menjelaskan polarisasi cahaya, sumbu transmisi filter, analisator, dan Hukum Malus melalui simulasi 3D dan AR.",
    icon: "⟂",
    guide: [
      "Pilih menu Polarisasi Cahaya Laser.",
      "Atur panjang gelombang laser untuk melihat perubahan warna cahaya.",
      "Ubah sumbu filter polarisasi dan sudut analisator.",
      "Amati perubahan amplitudo dan intensitas cahaya setelah melewati analisator.",
      "Gunakan telapak terbuka untuk membuka panel, telunjuk untuk memilih variabel berikutnya, dua jari untuk memilih variabel sebelumnya, jempol atas untuk menambah nilai, jempol bawah untuk mengurangi nilai, dan dua tangan untuk zoom."
    ],
    theory: [
      {
        title: "Konsep polarisasi cahaya",
        body: "Polarisasi cahaya adalah pembatasan arah getar medan listrik cahaya pada satu arah tertentu. Gejala ini hanya terjadi pada gelombang transversal, sehingga polarisasi menjadi bukti bahwa cahaya merupakan gelombang elektromagnetik transversal. Sumber: OpenStax University Physics Volume 3 dan Physics LibreTexts."
      },
      {
        title: "Cahaya tidak terpolarisasi dan terpolarisasi",
        body: "Cahaya tidak terpolarisasi memiliki arah getar medan listrik acak. Setelah melewati filter polarisasi, hanya komponen medan listrik yang sejajar dengan sumbu transmisi filter yang diteruskan."
      },
      {
        title: "Hukum Malus",
        body: "Jika cahaya terpolarisasi melewati analisator, intensitas cahaya yang keluar bergantung pada sudut antara arah polarisasi cahaya dan sumbu analisator.",
        formulas: ["I = I_0 \\cos^2 \\theta"]
      },
      {
        title: "Cahaya tidak terpolarisasi melewati filter pertama",
        body: "Untuk filter ideal, cahaya tidak terpolarisasi yang melewati filter pertama menghasilkan intensitas rata-rata setengah dari intensitas awal.",
        formulas: ["I_1 = \\frac{1}{2}I_{awal}"]
      },
      {
        title: "Penerapan polarisasi",
        body: "Konsep polarisasi digunakan pada kacamata polaroid, filter kamera, layar LCD, mikroskop polarisasi, dan pengurangan silau pada permukaan air atau kaca."
      }
    ]
  }
];
