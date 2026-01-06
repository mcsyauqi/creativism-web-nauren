export const products = [
  {
    id: 1,
    name: "Garam Ruqyah Premium",
    weight: "500g",
    price: 75000,
    originalPrice: null,
    description: "Garam ruqyah premium dengan pembacaan lengkap 7 surah (Al-Fatihah, Al-Baqarah ayat kursi, Al-Ikhlas, Al-Falaq, An-Nas, dan ayat-ayat pilihan)",
    usage: "Mandi ruqyah, ditaburkan di rumah, dicampurkan air minum (sedikit)",
    image: "/images/garam-premium.jpg",
    badge: "BEST SELLER",
    inStock: true,
    featured: true
  },
  {
    id: 2,
    name: "Garam Ruqyah Reguler",
    weight: "250g",
    price: 45000,
    originalPrice: null,
    description: "Garam ruqyah dengan pembacaan surah-surah perlindungan untuk kebutuhan sehari-hari",
    usage: "Mandi ruqyah, perlindungan rumah",
    image: "/images/garam-reguler.jpg",
    badge: null,
    inStock: true,
    featured: true
  },
  {
    id: 3,
    name: "Paket Keluarga",
    weight: "1kg",
    price: 135000,
    originalPrice: 150000,
    description: "Paket ekonomis untuk kebutuhan keluarga. Best seller untuk pelanggan yang sudah rutin",
    usage: "Mandi ruqyah, perlindungan rumah, dicampurkan air minum",
    image: "/images/paket-keluarga.jpg",
    badge: "HEMAT",
    inStock: true,
    featured: true
  },
  {
    id: 4,
    name: "Air Ruqyah",
    weight: "1 Liter",
    price: 50000,
    originalPrice: null,
    description: "Air yang telah dibacakan ruqyah, siap minum atau untuk mandi. Praktis dan mudah digunakan",
    usage: "Diminum, dipercikkan di rumah, dicampurkan air mandi",
    image: "/images/air-ruqyah.jpg",
    badge: null,
    inStock: true,
    featured: false
  },
  {
    id: 5,
    name: "Minyak Ruqyah",
    weight: "100ml",
    price: 85000,
    originalPrice: null,
    description: "Minyak zaitun pilihan yang dibacakan ruqyah. Kualitas premium dari Timur Tengah",
    usage: "Dioles di bagian tubuh yang sakit, untuk pijat, dioleskan di dahi",
    image: "/images/minyak-ruqyah.jpg",
    badge: "PREMIUM",
    inStock: true,
    featured: false
  },
  {
    id: 6,
    name: "Paket Lengkap Ruqyah",
    weight: "Komplit",
    price: 199000,
    originalPrice: 210000,
    description: "Paket lengkap berisi Garam 500g + Air 1L + Minyak 100ml. Solusi lengkap untuk perawatan ruqyah",
    usage: "Semua kebutuhan ruqyah dalam satu paket",
    image: "/images/paket-lengkap.jpg",
    badge: "BEST VALUE",
    inStock: true,
    featured: false
  }
];

export const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};
