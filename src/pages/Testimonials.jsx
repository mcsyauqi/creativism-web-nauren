import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Users, ChevronRight, Quote } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { testimonials } from '../data/testimonials';

const Testimonials = () => {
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
              Pengalaman Pelanggan Kami
            </h1>
            <p className="text-lg text-calm-600 max-w-2xl mx-auto">
              Alhamdulillah, 30.000+ pelanggan telah merasakan manfaatnya
            </p>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-8 mt-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-xl px-6 py-4 shadow-lg"
              >
                <div className="flex items-center space-x-2">
                  <Users className="w-6 h-6 text-primary-600" />
                  <span className="text-2xl font-bold text-calm-800">30.000+</span>
                </div>
                <p className="text-sm text-calm-500">Pelanggan Puas</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-xl px-6 py-4 shadow-lg"
              >
                <div className="flex items-center space-x-2">
                  <Star className="w-6 h-6 text-gold-500 fill-current" />
                  <span className="text-2xl font-bold text-calm-800">5.0</span>
                </div>
                <p className="text-sm text-calm-500">Rating Rata-rata</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-xl px-6 py-4 shadow-lg"
              >
                <div className="flex items-center space-x-2">
                  <Quote className="w-6 h-6 text-primary-600" />
                  <span className="text-2xl font-bold text-calm-800">99%</span>
                </div>
                <p className="text-sm text-calm-500">Merekomendasikan</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 6) * 0.1 }}
                className="bg-white border border-calm-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
              >
                {/* Quote Icon */}
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <Quote className="w-5 h-5 text-primary-600" />
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold-500 fill-current" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-calm-700 mb-6 italic leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center space-x-3 pt-4 border-t border-calm-100">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-700 font-bold text-lg">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-calm-800">{testimonial.name}</p>
                    <p className="text-sm text-calm-500">{testimonial.location}</p>
                  </div>
                </div>

                {/* Product */}
                <div className="mt-4">
                  <span className="inline-block px-3 py-1 bg-primary-50 text-primary-700 text-xs rounded-full">
                    {testimonial.product}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials Placeholder */}
      <section className="section-padding gradient-islamic">
        <div className="container-custom">
          <SectionTitle
            subtitle="Video Testimoni"
            title="Cerita Langsung dari Pelanggan"
            description="Dengarkan pengalaman mereka menggunakan produk Nauren"
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg"
              >
                <div className="aspect-video bg-calm-200 flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="w-16 h-16 mx-auto bg-primary-600 rounded-full flex items-center justify-center mb-3">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                    <p className="text-calm-600 text-sm">Video Testimoni #{index + 1}</p>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-heading font-semibold text-calm-800">
                    Pengalaman dengan Garam Ruqyah
                  </h4>
                  <p className="text-sm text-calm-500 mt-1">
                    Pelanggan dari {['Jakarta', 'Bandung', 'Surabaya'][index]}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-calm-600 mt-8">
            Video testimoni lengkap tersedia di Instagram @nauren.official
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-calm-800 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Siap Menjadi Bagian dari Mereka?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Rasakan sendiri manfaat garam ruqyah Nauren untuk keluarga Anda
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products" className="btn-secondary inline-flex items-center space-x-2">
                <span>Lihat Produk</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link to="/order" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors inline-flex items-center space-x-2">
                <span>Order Sekarang</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
