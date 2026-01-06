import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  BookOpen, Shield, Heart, Eye, Award,
  CheckCircle, Star, ChevronRight
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

const About = () => {
  const values = [
    {
      icon: BookOpen,
      title: "Sesuai Syariah",
      description: "Ruqyah berdasarkan Al-Quran dan Sunnah yang shahih, tanpa unsur syirik atau bid'ah"
    },
    {
      icon: Shield,
      title: "Kualitas Terjaga",
      description: "Bahan berkualitas tinggi dengan proses produksi yang higienis dan terstandar"
    },
    {
      icon: Heart,
      title: "Niat Ibadah",
      description: "Bukan sekadar bisnis, tapi juga bentuk dakwah dan berbagi keberkahan"
    },
    {
      icon: Eye,
      title: "Transparan",
      description: "Jelas asal-usul bahan dan proses pembuatan. Tidak ada yang disembunyikan"
    }
  ];

  const credentials = [
    "Hafidz 30 Juz Al-Quran dengan sanad muttashil",
    "Lulusan Universitas Al-Azhar, Mesir - Fakultas Ushuluddin",
    "10+ tahun pengalaman dalam ruqyah syar'iyyah",
    "Pengasuh Pondok Pesantren Daarul Quran",
    "Penulis buku 'Ruqyah Syar'iyyah: Panduan Lengkap'",
    "Narasumber di berbagai kajian dan seminar keislaman"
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
              Tentang Nauren
            </h1>
            <p className="text-lg text-calm-600 max-w-2xl mx-auto">
              Mengenal lebih dekat perjalanan dan nilai-nilai yang kami pegang
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary-100 text-primary-700 mb-4">
                Kisah Kami
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-calm-800 mb-6">
                Bermula dari Pengalaman Pribadi
              </h2>

              <div className="prose prose-lg text-calm-600 space-y-4">
                <p className="font-arabic text-xl text-primary-700">
                  بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
                </p>
                <p>
                  Nauren hadir dari niat untuk menyediakan produk ruqyah yang berkualitas
                  dan sesuai syariah untuk umat Islam Indonesia.
                </p>
                <p>
                  Bermula dari pengalaman pribadi keluarga kami yang merasakan manfaat
                  ruqyah syar'iyyah, kami ingin berbagi keberkahan ini dengan lebih
                  banyak saudara Muslim.
                </p>
                <p>
                  Nama <strong>'Nauren'</strong> berasal dari kata <strong>'Nur'</strong> yang
                  berarti cahaya — harapan kami produk ini membawa cahaya dan keberkahan
                  ke setiap rumah yang menggunakannya.
                </p>
                <p>
                  Setiap produk kami dibuat dengan niat yang tulus, dibacakan oleh
                  ustadz yang kompeten, dan dikemas dengan standar kebersihan tinggi.
                </p>
                <p className="font-arabic text-lg text-calm-500">
                  والله أعلم بالصواب
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-3xl p-8">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto bg-primary-100 rounded-full flex items-center justify-center mb-4">
                      <Star className="w-12 h-12 text-primary-600" />
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-calm-800 mb-2">
                      Nauren
                    </h3>
                    <p className="text-gold-600 font-medium mb-4">
                      Keberkahan dalam Setiap Butir
                    </p>
                    <div className="pt-4 border-t border-calm-100">
                      <p className="text-calm-600 text-sm">
                        Didirikan dengan niat menyebarkan keberkahan ruqyah syar'iyyah
                        ke seluruh rumah tangga Muslim Indonesia
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding gradient-islamic">
        <div className="container-custom">
          <SectionTitle
            subtitle="Nilai Kami"
            title="Yang Kami Pegang Teguh"
            description="Prinsip-prinsip yang menjadi fondasi setiap produk Nauren"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg text-center"
              >
                <div className="w-16 h-16 mx-auto bg-primary-100 rounded-2xl flex items-center justify-center mb-4">
                  <value.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-calm-800 mb-2">
                  {value.title}
                </h3>
                <p className="text-calm-600 text-sm">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ustadz Profile */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary-100 text-primary-700 mb-4">
                Pembaca Ruqyah Kami
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-calm-800 mb-4">
                Ustadz Ahmad Fauzi, Lc.
              </h2>
              <p className="text-calm-600 mb-6">
                Setiap produk Nauren dibacakan langsung oleh ustadz yang kompeten,
                berpengalaman, dan memiliki sanad keilmuan yang jelas dalam ruqyah syar'iyyah.
              </p>

              <div className="space-y-3 mb-8">
                {credentials.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                    <span className="text-calm-700">{item}</span>
                  </motion.div>
                ))}
              </div>

              <div className="bg-primary-50 rounded-xl p-4">
                <p className="text-calm-600 text-sm italic">
                  "Ruqyah adalah obat yang Allah turunkan melalui Al-Quran.
                  Saya berharap melalui produk Nauren, keberkahan ini bisa sampai
                  ke lebih banyak rumah tangga Muslim."
                </p>
                <p className="text-primary-700 font-medium mt-2 text-sm">
                  — Ustadz Ahmad Fauzi, Lc.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <div className="relative">
                <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-3xl p-8">
                  <div className="aspect-[4/5] bg-white rounded-2xl flex items-center justify-center shadow-lg">
                    <div className="text-center p-8">
                      <div className="w-40 h-40 mx-auto bg-primary-100 rounded-full flex items-center justify-center mb-6">
                        <Award className="w-20 h-20 text-primary-600" />
                      </div>
                      <h3 className="font-heading text-2xl font-bold text-calm-800">
                        Ustadz Ahmad Fauzi, Lc.
                      </h3>
                      <p className="text-calm-600 mt-2">Praktisi Ruqyah Syar'iyyah</p>
                      <p className="text-primary-600 font-medium mt-1">Hafidz 30 Juz</p>
                    </div>
                  </div>
                </div>

                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="absolute -top-4 -right-4 bg-gold-500 text-calm-900 px-4 py-2 rounded-xl font-bold text-sm shadow-lg"
                >
                  BERSERTIFIKAT
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Certification */}
      <section className="section-padding bg-calm-800 text-white">
        <div className="container-custom">
          <SectionTitle
            subtitle="Legalitas"
            title="Sertifikasi & Izin"
            description="Produk Nauren telah memenuhi standar yang ditetapkan"
            light
          />

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 text-center"
            >
              <div className="w-20 h-20 mx-auto bg-primary-600 rounded-2xl flex items-center justify-center mb-4">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-2">Halal MUI</h3>
              <p className="text-white/70 text-sm">
                Produk telah melalui proses sertifikasi halal dari Majelis Ulama Indonesia
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 text-center"
            >
              <div className="w-20 h-20 mx-auto bg-primary-600 rounded-2xl flex items-center justify-center mb-4">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-2">BPOM</h3>
              <p className="text-white/70 text-sm">
                Terdaftar dan memenuhi standar keamanan Badan Pengawas Obat dan Makanan
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 text-center"
            >
              <div className="w-20 h-20 mx-auto bg-primary-600 rounded-2xl flex items-center justify-center mb-4">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-2">Izin Edar</h3>
              <p className="text-white/70 text-sm">
                Memiliki izin edar resmi untuk distribusi produk di seluruh Indonesia
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding gradient-islamic">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-calm-800 mb-4">
              Tertarik dengan Produk Kami?
            </h2>
            <p className="text-calm-600 text-lg mb-8 max-w-2xl mx-auto">
              Lihat koleksi lengkap produk Nauren dan rasakan keberkahan ruqyah syar'iyyah
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products" className="btn-primary inline-flex items-center space-x-2">
                <span>Lihat Produk</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link to="/manfaat" className="btn-outline inline-flex items-center space-x-2">
                <span>Pelajari Manfaat</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
