import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-900 text-white py-8 sm:py-12 border-t border-white/5">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <div className="text-center">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-lg mx-auto">
              © 2026 Shariar Hasan. Made using React & Tailwind CSS
            </p>
            <nav aria-label="Portfolio information" className="flex justify-center gap-6 mt-4 text-sm text-gray-400">
              <a href="/about" className="hover:text-white">About</a>
              <a href="/contact" className="hover:text-white">Contact</a>
              <a href="/privacy" className="hover:text-white">Privacy</a>
            </nav>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
