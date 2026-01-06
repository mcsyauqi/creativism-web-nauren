import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Sparkles, Shield, Home as HomeIcon, Heart, Star,
  ChevronRight, CheckCircle, Droplets, Leaf, BookOpen,
  Award, Users, Package, MessageCircle
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import ProductCard from '../components/ProductCard';
import { products, formatPrice } from '../data/products';
import { testimonials } from '../data/testimonials';

const Home = () => {
  const featuredProducts = products.filter(p => p.featured);
  const featuredTestimonials = testimonials.slice(0, 3);

  const benefits = [
    {
      icon: Sparkles,
      title: "Pembersihan Spiritual",
      description: "Membantu membersihkan energi negatif dan gangguan jin dengan izin Allah"
    },
    {
      icon: Droplets,
      title: "Mandi Ruqyah",
      description: "Untuk mandi istinja dan bersuci dengan keberkahan ayat-ayat suci"
    },
    {
      icon: Shield,
      title: "Perlindungan Rumah",
      description: "Ditaburkan di sudut rumah untuk perlindungan dari gangguan"
    },
    {
      icon: Heart,
      title: "Ikhtiar Kesembuhan",
      description: "Membantu proses penyembuhan penyakit non-medis sebagai ikhtiar"
    }
  ];

  const process = [
    {
      step: 1,
      title: "Pemilihan Garam",
      description: "Garam berkualitas tinggi dari tambak pilihan yang higienis",
      icon: Package
    },
    {
      step: 2,
      title: "Pembacaan Ruqyah",
      description: "Dibacakan ayat Al-Quran dan doa oleh ustadz yang kompeten",
      icon: BookOpen
    },
    {
      step: 3,
      title: "Pengemasan Higienis",
      description: "Dikemas dengan standar kebersihan tinggi dan rapi",
      icon: CheckCircle
    },
    {
      step: 4,
      title: "Doa Pengiriman",
      description: "Didoakan sebelum dikirim agar sampai dengan berkah",
      icon: Heart
    }
  ];

  const trustBadges = [
    { icon: BookOpen, text: "Dibacakan Ustadz" },
    { icon: CheckCircle, text: "100% Halal" },
    { icon: Shield, text: "Izin BPOM" },
    { icon: Users, text: "30.000+ Pelanggan" }
  ];

  const whatsappLink = "https://wa.me/6281234567890?text=Assalamu'alaikum, saya ingin memesan produk Nauren";

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center gradient-islamic pattern-islamic overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-primary-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-gold-200/20 rounded-full blur-3xl" />

        <div className="container-custom w-full section-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              {/* Bismillah */}
              <motion.p
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="font-arabic text-3xl text-primary-700 mb-6"
              >
                بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
              </motion.p>

              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-calm-800 mb-6 leading-tight">
                Garam Ruqyah untuk{' '}
                <span className="text-gradient">Kesehatan Jiwa dan Raga</span>
              </h1>

              <p className="text-lg md:text-xl text-calm-600 mb-8 max-w-xl mx-auto lg:mx-0">
                Garam berkualitas yang telah dibacakan ayat-ayat Al-Quran dan doa ruqyah oleh ustadz.
                Ikhtiar untuk kesehatan spiritual dan fisik.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
                <Link to="/products" className="btn-primary flex items-center justify-center space-x-2">
                  <span>Lihat Produk</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link to="/manfaat" className="btn-outline flex items-center justify-center space-x-2">
                  <span>Pelajari Manfaat</span>
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {trustBadges.map((badge, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-3 py-2 rounded-lg shadow-sm"
                  >
                    <badge.icon className="w-5 h-5 text-primary-600" />
                    <span className="text-sm font-medium text-calm-700">{badge.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="relative w-full max-w-md mx-auto">
                {/* Main Product Display */}
                <div className="bg-gradient-to-br from-white to-primary-50 rounded-3xl p-8 shadow-2xl">
                  <div className="aspect-square bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-32 h-32 mx-auto bg-white rounded-3xl shadow-lg flex items-center justify-center mb-4">
                        <Leaf className="w-16 h-16 text-primary-600" />
                      </div>
                      <h3 className="font-heading text-xl font-bold text-calm-800">Garam Ruqyah Premium</h3>
                      <p className="text-primary-600 font-semibold text-lg mt-1">{formatPrice(75000)}</p>
                    </div>
                  </div>

                  {/* Floating Badges */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 3 }}
                    className="absolute -top-4 -right-4 bg-gold-500 text-calm-900 px-4 py-2 rounded-full font-bold text-sm shadow-lg"
                  >
                    BEST SELLER
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 2.5, delay: 0.5 }}
                    className="absolute -bottom-4 -left-4 bg-white px-4 py-2 rounded-full shadow-lg flex items-center space-x-2"
                  >
                    <Star className="w-4 h-4 text-gold-500 fill-current" />
                    <span className="text-sm font-medium">5.0 Rating</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionTitle
            subtitle="Produk Kami"
            title="Produk Unggulan"
            description="Produk garam ruqyah terbaik untuk kebutuhan spiritual keluarga Anda"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/products" className="btn-outline inline-flex items-center space-x-2">
              <span>Lihat Semua Produk</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding gradient-islamic pattern-geometric">
        <div className="container-custom">
          <SectionTitle
            subtitle="Kenapa Garam Ruqyah?"
            title="Manfaat Garam Ruqyah"
            description="Berbagai manfaat spiritual dan fisik dari penggunaan garam ruqyah"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                  <benefit.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-calm-800 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-calm-600 text-sm">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/manfaat" className="btn-primary inline-flex items-center space-x-2">
              <span>Pelajari Lebih Lanjut</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionTitle
            subtitle="Proses Pembuatan"
            title="Bagaimana Garam Kami Dibuat"
            description="Setiap langkah dilakukan dengan ketelitian dan niat ibadah"
          />

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-primary-200 -translate-y-1/2" />

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {process.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="relative text-center"
                >
                  {/* Step Number */}
                  <div className="relative z-10 w-16 h-16 mx-auto bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg mb-4">
                    {step.step}
                  </div>

                  <div className="bg-primary-50 rounded-2xl p-6">
                    <div className="w-12 h-12 mx-auto bg-white rounded-xl flex items-center justify-center mb-4 shadow">
                      <step.icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-calm-800 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-calm-600 text-sm">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-calm-800 text-white">
        <div className="container-custom">
          <SectionTitle
            subtitle="Testimoni"
            title="Pengalaman Pelanggan Kami"
            description="Alhamdulillah, ribuan pelanggan telah merasakan manfaatnya"
            light
          />

          <div className="grid md:grid-cols-3 gap-8">
            {featuredTestimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold-500 fill-current" />
                  ))}
                </div>
                <p className="text-white/90 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium">{testimonial.name}</p>
                    <p className="text-sm text-white/60">{testimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/testimonials" className="btn-secondary inline-flex items-center space-x-2">
              <span>Lihat Semua Testimoni</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Ustadz Profile Section */}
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
                Pembaca Ruqyah
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-calm-800 mb-4">
                Dibacakan oleh Ustadz Ahmad Fauzi, Lc.
              </h2>
              <p className="text-calm-600 mb-6">
                Setiap produk Nauren dibacakan langsung oleh ustadz yang kompeten dan berpengalaman
                dalam ruqyah syar'iyyah sesuai tuntunan Al-Quran dan Sunnah.
              </p>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary-600" />
                  <span className="text-calm-700">Hafidz 30 Juz Al-Quran</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary-600" />
                  <span className="text-calm-700">Lulusan Universitas Al-Azhar, Mesir</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary-600" />
                  <span className="text-calm-700">10+ tahun pengalaman ruqyah syar'iyyah</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary-600" />
                  <span className="text-calm-700">Pengasuh Pondok Pesantren Daarul Quran</span>
                </div>
              </div>

              <Link to="/about" className="btn-outline inline-flex items-center space-x-2 mt-8">
                <span>Pelajari Lebih Lanjut</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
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
                      <div className="w-32 h-32 mx-auto bg-primary-100 rounded-full flex items-center justify-center mb-4">
                        <Award className="w-16 h-16 text-primary-600" />
                      </div>
                      <h3 className="font-heading text-xl font-bold text-calm-800">Ustadz Ahmad Fauzi, Lc.</h3>
                      <p className="text-calm-600 mt-2">Praktisi Ruqyah Syar'iyyah</p>
                    </div>
                  </div>
                </div>

                {/* Decorative */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gold-500/20 rounded-full blur-xl" />
                <div className="absolute -top-4 -left-4 w-32 h-32 bg-primary-500/20 rounded-full blur-xl" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-700 to-primary-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 pattern-geometric opacity-30" />

        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-arabic text-2xl text-gold-400 mb-4">
              وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِلْمُؤْمِنِينَ
            </p>
            <p className="text-white/80 text-sm mb-8">
              "Dan Kami turunkan dari Al-Quran (sesuatu) yang menjadi penyembuh dan rahmat bagi orang-orang beriman" (QS. Al-Isra: 82)
            </p>

            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Pesan Garam Ruqyah Sekarang
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Dapatkan keberkahan dalam setiap butir garam ruqyah Nauren untuk kesehatan spiritual keluarga Anda
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-primary-700 px-8 py-4 rounded-xl font-semibold hover:bg-primary-50 transition-colors inline-flex items-center justify-center space-x-2 shadow-xl"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Order via WhatsApp</span>
              </a>
              <Link
                to="/order"
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-colors inline-flex items-center justify-center space-x-2"
              >
                <span>Lihat Cara Order</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
