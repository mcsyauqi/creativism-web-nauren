import { motion } from 'framer-motion';

const SectionTitle = ({ subtitle, title, description, center = true, light = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-12 ${center ? 'text-center' : ''}`}
    >
      {subtitle && (
        <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4 ${
          light
            ? 'bg-white/20 text-white'
            : 'bg-primary-100 text-primary-700'
        }`}>
          {subtitle}
        </span>
      )}
      <h2 className={`font-heading text-3xl md:text-4xl font-bold mb-4 ${
        light ? 'text-white' : 'text-calm-800'
      }`}>
        {title}
      </h2>
      {description && (
        <p className={`max-w-2xl text-lg ${center ? 'mx-auto' : ''} ${
          light ? 'text-white/80' : 'text-calm-600'
        }`}>
          {description}
        </p>
      )}
    </motion.div>
  );
};

export default SectionTitle;
