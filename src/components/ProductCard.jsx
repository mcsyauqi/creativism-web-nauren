import { motion } from 'framer-motion';
import { ShoppingBag, Star } from 'lucide-react';
import { formatPrice } from '../data/products';

const ProductCard = ({ product, index = 0 }) => {
  const whatsappLink = `https://wa.me/6281234567890?text=Assalamu'alaikum, saya ingin memesan ${product.name} (${product.weight}) - ${formatPrice(product.price)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
    >
      {/* Image Container */}
      <div className="relative h-56 bg-gradient-to-br from-primary-50 to-primary-100 overflow-hidden">
        {/* Placeholder Image with Icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 mx-auto bg-white/80 rounded-2xl flex items-center justify-center shadow-lg">
              <ShoppingBag className="w-12 h-12 text-primary-600" />
            </div>
            <p className="mt-3 text-primary-700 font-medium">{product.name}</p>
          </div>
        </div>

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
              product.badge === 'BEST SELLER' ? 'bg-primary-600 text-white' :
              product.badge === 'BEST VALUE' ? 'bg-gold-500 text-calm-900' :
              product.badge === 'PREMIUM' ? 'bg-calm-800 text-gold-500' :
              'bg-red-500 text-white'
            }`}>
              {product.badge}
            </span>
          </div>
        )}

        {/* Rating */}
        <div className="absolute top-4 right-4 flex items-center space-x-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
          <Star className="w-4 h-4 text-gold-500 fill-current" />
          <span className="text-xs font-medium text-calm-700">5.0</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-heading text-lg font-semibold text-calm-800 group-hover:text-primary-600 transition-colors">
              {product.name}
            </h3>
            <span className="text-sm text-calm-500">{product.weight}</span>
          </div>
        </div>

        <p className="text-calm-600 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Usage */}
        <div className="mb-4">
          <p className="text-xs text-calm-500">
            <span className="font-medium">Kegunaan:</span> {product.usage}
          </p>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-2xl font-bold text-primary-600">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="ml-2 text-sm text-calm-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          {product.inStock ? (
            <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">Tersedia</span>
          ) : (
            <span className="text-xs text-red-600 bg-red-50 px-2 py-1 rounded-full">Habis</span>
          )}
        </div>

        {/* CTA */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center bg-primary-600 text-white py-3 rounded-xl font-medium hover:bg-primary-700 transition-colors"
        >
          Beli Sekarang
        </a>
      </div>
    </motion.div>
  );
};

export default ProductCard;
