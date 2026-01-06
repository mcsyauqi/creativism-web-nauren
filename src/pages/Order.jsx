import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MessageCircle, ShoppingBag, Truck, CreditCard,
  CheckCircle, Plus, Minus, ChevronRight
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { products, formatPrice } from '../data/products';

const Order = () => {
  const [cart, setCart] = useState({});

  const updateQuantity = (productId, delta) => {
    setCart(prev => {
      const newQty = (prev[productId] || 0) + delta;
      if (newQty <= 0) {
        const { [productId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [productId]: newQty };
    });
  };

  const getTotalPrice = () => {
    return Object.entries(cart).reduce((total, [productId, qty]) => {
      const product = products.find(p => p.id === parseInt(productId));
      return total + (product ? product.price * qty : 0);
    }, 0);
  };

  const generateWhatsAppMessage = () => {
    const items = Object.entries(cart)
      .filter(([_, qty]) => qty > 0)
      .map(([productId, qty]) => {
        const product = products.find(p => p.id === parseInt(productId));
        return `- ${product.name} (${product.weight}) x${qty} = ${formatPrice(product.price * qty)}`;
      });

    if (items.length === 0) {
      return "https://wa.me/6281234567890?text=Assalamu'alaikum, saya ingin memesan produk Nauren";
    }

    const message = `Assalamu'alaikum, saya ingin memesan:

${items.join('\n')}

Total: ${formatPrice(getTotalPrice())}

Mohon konfirmasi ketersediaan dan ongkir ke alamat saya. Terima kasih.`;

    return `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
  };

  const paymentMethods = [
    { name: 'Transfer Bank', banks: ['BCA', 'Mandiri', 'BRI', 'BNI'] },
    { name: 'E-Wallet', wallets: ['GoPay', 'OVO', 'DANA', 'ShopeePay'] },
    { name: 'COD', note: 'Tersedia untuk area tertentu' }
  ];

  const expeditions = ['JNE', 'J&T Express', 'SiCepat', 'AnterAja', 'Ninja Express'];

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
              Pesan Sekarang
            </h1>
            <p className="text-lg text-calm-600 max-w-2xl mx-auto">
              Pilih produk dan pesan langsung via WhatsApp atau marketplace favorit Anda
            </p>
          </motion.div>
        </div>
      </section>

      {/* Order Options */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionTitle
            subtitle="Cara Order"
            title="Pilih Metode Pemesanan"
            description="Kami menyediakan berbagai cara untuk memudahkan Anda"
          />

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* WhatsApp Order */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-green-50 border-2 border-green-200 rounded-2xl p-8"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center">
                  <MessageCircle className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-calm-800">
                    Order via WhatsApp
                  </h3>
                  <span className="text-green-600 text-sm font-medium">Direkomendasikan</span>
                </div>
              </div>

              <p className="text-calm-600 mb-6">
                Cara paling cepat dan mudah! Langsung chat dengan admin kami untuk
                konsultasi dan pemesanan.
              </p>

              <ul className="space-y-2 mb-6">
                <li className="flex items-center space-x-2 text-calm-700">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Respon cepat dalam 15 menit</span>
                </li>
                <li className="flex items-center space-x-2 text-calm-700">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Konsultasi produk gratis</span>
                </li>
                <li className="flex items-center space-x-2 text-calm-700">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Cek ongkir langsung</span>
                </li>
              </ul>

              <a
                href={generateWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-green-500 text-white py-4 rounded-xl font-semibold hover:bg-green-600 transition-colors"
              >
                Chat WhatsApp Sekarang
              </a>
            </motion.div>

            {/* Marketplace */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-calm-50 border-2 border-calm-200 rounded-2xl p-8"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-14 h-14 bg-primary-600 rounded-xl flex items-center justify-center">
                  <ShoppingBag className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-calm-800">
                    Order via Marketplace
                  </h3>
                  <span className="text-calm-500 text-sm">Lebih banyak promo</span>
                </div>
              </div>

              <p className="text-calm-600 mb-6">
                Beli melalui marketplace favorit Anda dengan berbagai metode pembayaran
                dan promo menarik.
              </p>

              <div className="space-y-3">
                <a
                  href="https://shopee.co.id/nauren.official"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-white rounded-xl hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <span className="text-orange-500 font-bold">S</span>
                    </div>
                    <div>
                      <p className="font-medium text-calm-800">Shopee</p>
                      <p className="text-sm text-calm-500">nauren.official</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-calm-400" />
                </a>

                <a
                  href="https://tokopedia.com/nauren-official"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-white rounded-xl hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <span className="text-green-600 font-bold">T</span>
                    </div>
                    <div>
                      <p className="font-medium text-calm-800">Tokopedia</p>
                      <p className="text-sm text-calm-500">Nauren Official</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-calm-400" />
                </a>

                <a
                  href="https://lazada.co.id/shop/nauren"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-white rounded-xl hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <span className="text-blue-600 font-bold">L</span>
                    </div>
                    <div>
                      <p className="font-medium text-calm-800">Lazada</p>
                      <p className="text-sm text-calm-500">Nauren</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-calm-400" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Order */}
      <section className="section-padding gradient-islamic">
        <div className="container-custom">
          <SectionTitle
            subtitle="Order Cepat"
            title="Pilih Produk & Order Langsung"
            description="Pilih produk yang Anda inginkan, lalu klik order via WhatsApp"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {products.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-5 shadow-lg"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-heading font-semibold text-calm-800">
                      {product.name}
                    </h4>
                    <p className="text-sm text-calm-500">{product.weight}</p>
                  </div>
                  {product.badge && (
                    <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full">
                      {product.badge}
                    </span>
                  )}
                </div>

                <p className="text-primary-600 font-bold text-lg mb-4">
                  {formatPrice(product.price)}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => updateQuantity(product.id, -1)}
                      className="w-8 h-8 bg-calm-100 rounded-lg flex items-center justify-center hover:bg-calm-200 transition-colors"
                    >
                      <Minus className="w-4 h-4 text-calm-600" />
                    </button>
                    <span className="w-8 text-center font-medium">
                      {cart[product.id] || 0}
                    </span>
                    <button
                      onClick={() => updateQuantity(product.id, 1)}
                      className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center hover:bg-primary-200 transition-colors"
                    >
                      <Plus className="w-4 h-4 text-primary-600" />
                    </button>
                  </div>

                  {cart[product.id] > 0 && (
                    <span className="text-sm text-calm-500">
                      {formatPrice(product.price * cart[product.id])}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Cart Summary */}
          {Object.keys(cart).length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-6 shadow-xl max-w-2xl mx-auto"
            >
              <h3 className="font-heading text-xl font-bold text-calm-800 mb-4">
                Ringkasan Pesanan
              </h3>

              <div className="space-y-3 mb-6">
                {Object.entries(cart).map(([productId, qty]) => {
                  const product = products.find(p => p.id === parseInt(productId));
                  if (!product || qty <= 0) return null;
                  return (
                    <div key={productId} className="flex items-center justify-between">
                      <span className="text-calm-600">
                        {product.name} x{qty}
                      </span>
                      <span className="font-medium text-calm-800">
                        {formatPrice(product.price * qty)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-calm-200 pt-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-lg font-bold text-calm-800">Total</span>
                  <span className="font-heading text-2xl font-bold text-primary-600">
                    {formatPrice(getTotalPrice())}
                  </span>
                </div>
                <p className="text-sm text-calm-500 mt-1">
                  *Belum termasuk ongkos kirim
                </p>
              </div>

              <a
                href={generateWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-green-500 text-white py-4 rounded-xl font-semibold hover:bg-green-600 transition-colors"
              >
                <span className="flex items-center justify-center space-x-2">
                  <MessageCircle className="w-5 h-5" />
                  <span>Order via WhatsApp</span>
                </span>
              </a>
            </motion.div>
          )}
        </div>
      </section>

      {/* Shipping & Payment Info */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Shipping */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                  <Truck className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-heading text-xl font-bold text-calm-800">
                  Informasi Pengiriman
                </h3>
              </div>

              <div className="bg-calm-50 rounded-xl p-6">
                <div className="mb-4">
                  <p className="text-sm text-calm-500 mb-1">Dikirim dari</p>
                  <p className="font-medium text-calm-800">Jakarta, Indonesia</p>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-calm-500 mb-2">Ekspedisi yang tersedia</p>
                  <div className="flex flex-wrap gap-2">
                    {expeditions.map((exp, i) => (
                      <span key={i} className="px-3 py-1 bg-white rounded-full text-sm text-calm-700">
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm text-calm-500 mb-1">Estimasi pengiriman</p>
                  <p className="font-medium text-calm-800">2-5 hari kerja</p>
                </div>
              </div>
            </motion.div>

            {/* Payment */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-heading text-xl font-bold text-calm-800">
                  Metode Pembayaran
                </h3>
              </div>

              <div className="space-y-4">
                {paymentMethods.map((method, index) => (
                  <div key={index} className="bg-calm-50 rounded-xl p-4">
                    <p className="font-medium text-calm-800 mb-2">{method.name}</p>
                    {method.banks && (
                      <div className="flex flex-wrap gap-2">
                        {method.banks.map((bank, i) => (
                          <span key={i} className="px-3 py-1 bg-white rounded-full text-sm text-calm-600">
                            {bank}
                          </span>
                        ))}
                      </div>
                    )}
                    {method.wallets && (
                      <div className="flex flex-wrap gap-2">
                        {method.wallets.map((wallet, i) => (
                          <span key={i} className="px-3 py-1 bg-white rounded-full text-sm text-calm-600">
                            {wallet}
                          </span>
                        ))}
                      </div>
                    )}
                    {method.note && (
                      <p className="text-sm text-calm-500">{method.note}</p>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Order;
