import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Droplets, Home, Heart, Footprints, BookOpen,
  AlertTriangle, ChevronRight, CheckCircle, Info
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

const Manfaat = () => {
  const dalilList = [
    {
      title: "Al-Fatihah",
      arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
      description: "Surah pembuka yang merupakan rukun dalam shalat dan mengandung penyembuhan"
    },
    {
      title: "Ayat Kursi (Al-Baqarah: 255)",
      arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ",
      description: "Ayat paling agung dalam Al-Quran, memberikan perlindungan dari segala kejahatan"
    },
    {
      title: "Al-Ikhlas, Al-Falaq, An-Nas",
      arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ",
      description: "Tiga surah perlindungan yang dibaca Rasulullah SAW setiap malam"
    },
    {
      title: "Ayat-ayat Penyembuhan",
      arabic: "وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ",
      description: "Ayat-ayat yang secara khusus menyebutkan tentang penyembuhan"
    }
  ];

  const benefits = [
    {
      icon: Droplets,
      title: "Mandi Ruqyah",
      description: "Mandi dengan air garam ruqyah untuk pembersihan spiritual",
      howTo: [
        "Siapkan ember berisi air secukupnya",
        "Larutkan 2-3 sendok makan garam ruqyah",
        "Baca Bismillah dan niatkan untuk pembersihan",
        "Mandi biasa terlebih dahulu",
        "Siramkan air garam ruqyah dari kepala ke seluruh badan",
        "Biarkan beberapa saat, tidak perlu dibilas"
      ],
      benefit: "Membantu membersihkan energi negatif, menenangkan jiwa, dan tidur lebih nyenyak",
      timing: "Disarankan sebelum tidur atau saat merasa tidak nyaman secara spiritual"
    },
    {
      icon: Home,
      title: "Perlindungan Rumah",
      description: "Menaburkan garam ruqyah di sekitar rumah untuk perlindungan",
      howTo: [
        "Siapkan garam ruqyah secukupnya",
        "Baca Bismillah sebelum menabur",
        "Taburkan sedikit di sudut-sudut rumah",
        "Fokuskan pada kamar tidur dan pintu masuk",
        "Bisa juga ditaburkan di sekitar kasur"
      ],
      benefit: "Membantu menjauhkan gangguan jin dan membuat rumah terasa lebih nyaman",
      timing: "Bisa dilakukan seminggu sekali atau saat rumah terasa tidak nyaman"
    },
    {
      icon: Heart,
      title: "Air Garam Ruqyah",
      description: "Melarutkan sedikit garam ruqyah dalam air minum",
      howTo: [
        "Siapkan segelas air minum",
        "Tambahkan satu cubitan kecil garam ruqyah",
        "Aduk hingga larut",
        "Baca Bismillah sebelum minum",
        "Minum dengan niat ikhtiar kesembuhan"
      ],
      benefit: "Ikhtiar untuk kesehatan dari dalam tubuh",
      timing: "Bisa diminum pagi atau malam hari. Jangan berlebihan.",
      warning: "BUKAN pengganti pengobatan medis. Tetap konsultasi ke dokter untuk penyakit fisik."
    },
    {
      icon: Footprints,
      title: "Rendaman Kaki",
      description: "Merendam kaki di air garam ruqyah hangat",
      howTo: [
        "Siapkan baskom dengan air hangat",
        "Larutkan 1-2 sendok makan garam ruqyah",
        "Baca Bismillah",
        "Rendam kaki selama 15-20 menit",
        "Lakukan sambil berdzikir atau istighfar"
      ],
      benefit: "Membantu relaksasi, mengurangi stres, dan tidur lebih nyenyak",
      timing: "Ideal dilakukan sebelum tidur malam"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="pt-12 pb-16 gradient-islamic pattern-islamic">
        <div className="container-custom px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <p className="font-arabic text-2xl text-primary-700 mb-4">
              بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-calm-800 mb-4">
              Manfaat & Cara Penggunaan
            </h1>
            <p className="text-lg text-calm-600 max-w-2xl mx-auto">
              Panduan lengkap penggunaan garam ruqyah berdasarkan tuntunan syar'i
            </p>
          </motion.div>
        </div>
      </section>

      {/* Dalil & Dasar Syariah */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionTitle
            subtitle="Dasar Syariah"
            title="Dalil Ruqyah Syar'iyyah"
            description="Ruqyah adalah pengobatan yang diajarkan dalam Al-Quran dan Sunnah"
          />

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-primary-50 rounded-2xl p-6"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-calm-800 mb-2">
                    Apa itu Ruqyah Syar'iyyah?
                  </h3>
                  <p className="text-calm-600">
                    Ruqyah syar'iyyah adalah pengobatan dengan membaca ayat-ayat Al-Quran
                    dan doa-doa yang diajarkan Rasulullah SAW. Berbeda dengan ruqyah syirik
                    yang menggunakan jampi-jampi dan kekuatan selain Allah.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-primary-50 rounded-2xl p-6"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-calm-800 mb-2">
                    Syarat Ruqyah yang Benar
                  </h3>
                  <ul className="text-calm-600 space-y-1">
                    <li>• Menggunakan bacaan Al-Quran dan doa yang ma'tsur</li>
                    <li>• Dalam bahasa Arab yang jelas maknanya</li>
                    <li>• Meyakini kesembuhan hanya dari Allah</li>
                    <li>• Tidak mengandung unsur syirik</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Ayat-ayat */}
          <div className="grid md:grid-cols-2 gap-6">
            {dalilList.map((dalil, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border border-calm-200 rounded-2xl p-6 hover:shadow-lg transition-shadow"
              >
                <h3 className="font-heading text-lg font-semibold text-primary-700 mb-2">
                  {dalil.title}
                </h3>
                <p className="font-arabic text-xl text-calm-700 mb-3 text-right">
                  {dalil.arabic}
                </p>
                <p className="text-calm-600 text-sm">
                  {dalil.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Manfaat Detail */}
      <section className="section-padding gradient-islamic">
        <div className="container-custom">
          <SectionTitle
            subtitle="Cara Penggunaan"
            title="Manfaat Garam Ruqyah"
            description="Berbagai cara menggunakan garam ruqyah untuk keberkahan"
          />

          <div className="space-y-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <div className="grid lg:grid-cols-3">
                  {/* Header */}
                  <div className="bg-primary-600 text-white p-6 lg:p-8">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
                      <benefit.icon className="w-8 h-8" />
                    </div>
                    <h3 className="font-heading text-2xl font-bold mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-white/80">
                      {benefit.description}
                    </p>
                  </div>

                  {/* How To */}
                  <div className="p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-calm-100">
                    <h4 className="font-heading text-lg font-semibold text-calm-800 mb-4">
                      Cara Penggunaan:
                    </h4>
                    <ol className="space-y-2">
                      {benefit.howTo.map((step, i) => (
                        <li key={i} className="flex items-start space-x-3">
                          <span className="w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                            {i + 1}
                          </span>
                          <span className="text-calm-600 text-sm">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Benefits & Timing */}
                  <div className="p-6 lg:p-8 bg-calm-50">
                    <div className="mb-6">
                      <h4 className="font-heading text-lg font-semibold text-calm-800 mb-2">
                        Manfaat:
                      </h4>
                      <p className="text-calm-600 text-sm">
                        {benefit.benefit}
                      </p>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-heading text-lg font-semibold text-calm-800 mb-2">
                        Waktu Terbaik:
                      </h4>
                      <p className="text-calm-600 text-sm">
                        {benefit.timing}
                      </p>
                    </div>

                    {benefit.warning && (
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                        <div className="flex items-start space-x-2">
                          <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                          <p className="text-yellow-800 text-xs">
                            {benefit.warning}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Important Disclaimer */}
      <section className="section-padding bg-red-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white border-2 border-red-200 rounded-2xl p-8 md:p-12"
          >
            <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Info className="w-8 h-8 text-red-600" />
              </div>
              <div>
                <h3 className="font-heading text-2xl font-bold text-red-700 mb-3">
                  PENTING: Disclaimer
                </h3>
                <p className="text-calm-700 mb-4">
                  Garam ruqyah adalah <strong>ikhtiar spiritual</strong> dan <strong>BUKAN pengganti
                  pengobatan medis</strong>. Untuk penyakit fisik, tetap konsultasikan ke dokter.
                  Ruqyah adalah pelengkap, bukan pengganti.
                </p>
                <ul className="text-calm-600 space-y-2">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Tetap berobat ke dokter untuk penyakit fisik</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Ruqyah adalah ikhtiar spiritual sebagai pelengkap</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Kesembuhan hanya dari Allah SWT</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-calm-800 mb-4">
              Siap Merasakan Manfaatnya?
            </h2>
            <p className="text-calm-600 text-lg mb-8 max-w-2xl mx-auto">
              Dapatkan garam ruqyah Nauren dan rasakan keberkahan ruqyah syar'iyyah
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products" className="btn-primary inline-flex items-center space-x-2">
                <span>Lihat Produk</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link to="/order" className="btn-outline inline-flex items-center space-x-2">
                <span>Cara Order</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Manfaat;
