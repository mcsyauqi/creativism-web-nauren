import { Link } from 'react-router-dom';
import { MessageCircle, Instagram, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const whatsappLink = "https://wa.me/6281234567890?text=Assalamu'alaikum, saya ingin bertanya tentang produk Nauren";

  return (
    <footer className="bg-calm-800 text-white">
      {/* Bismillah Section */}
      <div className="bg-calm-900 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="font-arabic text-2xl text-gold-500">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</p>
          <p className="text-calm-400 text-sm mt-2">Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center">
                <span className="text-gold-500 font-heading font-bold text-xl">N</span>
              </div>
              <span className="font-heading text-2xl font-bold">Nauren</span>
            </div>
            <p className="text-calm-300 text-sm leading-relaxed">
              Garam ruqyah dan produk Islami yang dibuat dengan cara sesuai syariah,
              dibacakan doa dan ayat-ayat Al-Quran oleh ustadz.
            </p>
            <div className="flex space-x-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-calm-700 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com/nauren.official"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-calm-700 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="mailto:info@nauren.id"
                className="w-10 h-10 bg-calm-700 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4 text-gold-500">Menu</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-calm-300 hover:text-white transition-colors">Beranda</Link>
              </li>
              <li>
                <Link to="/products" className="text-calm-300 hover:text-white transition-colors">Produk</Link>
              </li>
              <li>
                <Link to="/about" className="text-calm-300 hover:text-white transition-colors">Tentang Kami</Link>
              </li>
              <li>
                <Link to="/manfaat" className="text-calm-300 hover:text-white transition-colors">Manfaat</Link>
              </li>
              <li>
                <Link to="/testimonials" className="text-calm-300 hover:text-white transition-colors">Testimoni</Link>
              </li>
              <li>
                <Link to="/faq" className="text-calm-300 hover:text-white transition-colors">FAQ</Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4 text-gold-500">Produk</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/products" className="text-calm-300 hover:text-white transition-colors">Garam Ruqyah Premium</Link>
              </li>
              <li>
                <Link to="/products" className="text-calm-300 hover:text-white transition-colors">Garam Ruqyah Reguler</Link>
              </li>
              <li>
                <Link to="/products" className="text-calm-300 hover:text-white transition-colors">Air Ruqyah</Link>
              </li>
              <li>
                <Link to="/products" className="text-calm-300 hover:text-white transition-colors">Minyak Ruqyah</Link>
              </li>
              <li>
                <Link to="/products" className="text-calm-300 hover:text-white transition-colors">Paket Lengkap</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4 text-gold-500">Kontak</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                <span className="text-calm-300">+62 812-3456-7890</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                <span className="text-calm-300">info@nauren.id</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                <span className="text-calm-300">Jakarta, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 pt-8 border-t border-calm-700">
          <div className="bg-calm-700/50 rounded-lg p-4 mb-6">
            <p className="text-calm-300 text-xs text-center leading-relaxed">
              <strong className="text-gold-500">Disclaimer:</strong> Produk ruqyah adalah ikhtiar spiritual dan bukan pengganti pengobatan medis.
              Untuk penyakit fisik, tetap konsultasikan ke dokter. Kesembuhan hanya dari Allah SWT.
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-calm-400 text-sm">
              © {currentYear} Nauren. Hak cipta dilindungi.
            </p>
            <p className="text-calm-400 text-sm">
              Created by <a href="https://creativism.id" target="_blank" rel="noopener noreferrer" className="text-primary-400 hover:text-primary-300">Creativism</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
