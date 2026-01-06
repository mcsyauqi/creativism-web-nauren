import { motion } from 'framer-motion';
import { Package, Droplets, Sparkles, Info } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Products = () => {
  const usageGuide = [
    {
      product: "Garam Ruqyah",
      icon: Package,
      usage: [
        "Mandi: Larutkan 2-3 sendok makan dalam ember air",
        "Rumah: Taburkan sedikit di sudut-sudut rumah",
        "Minum: Sedikit sekali dicampur air (satu cubitan)"
      ]
    },
    {
      product: "Air Ruqyah",
      icon: Droplets,
      usage: [
        "Minum: Langsung diminum dengan membaca Bismillah",
        "Percik: Percikkan di sekitar rumah",
        "Campuran: Campurkan dengan air mandi"
      ]
    },
    {
      product: "Minyak Ruqyah",
      icon: Sparkles,
      usage: [
        "Oles: Oleskan di bagian yang sakit",
        "Pijat: Gunakan untuk memijat tubuh",
        "Dahi: Oleskan sedikit di dahi sebelum tidur"
      ]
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
              Produk Nauren
            </h1>
            <p className="text-lg text-calm-600 max-w-2xl mx-auto">
              Produk Islami untuk keberkahan rumah tangga. Setiap produk dibacakan
              ayat-ayat Al-Quran oleh ustadz yang kompeten.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Usage Guide */}
      <section className="section-padding gradient-islamic">
        <div className="container-custom">
          <SectionTitle
            subtitle="Panduan"
            title="Cara Penggunaan Singkat"
            description="Panduan praktis penggunaan produk Nauren"
          />

          <div className="grid md:grid-cols-3 gap-8">
            {usageGuide.map((guide, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg"
              >
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                  <guide.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-calm-800 mb-4">
                  {guide.product}
                </h3>
                <ul className="space-y-3">
                  {guide.usage.map((item, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 bg-primary-600 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-calm-600 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Disclaimer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 bg-primary-700 text-white rounded-2xl p-6 flex items-start space-x-4"
          >
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Info className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-heading text-lg font-semibold mb-2">Penting untuk Diingat</h4>
              <p className="text-white/90 text-sm">
                Produk ruqyah adalah ikhtiar spiritual dan bukan pengganti pengobatan medis.
                Untuk penyakit fisik, tetap konsultasikan ke dokter. Penggunaan produk ini
                adalah sebagai pelengkap ikhtiar, bukan pengganti. Kesembuhan hanya dari Allah SWT.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Products;
