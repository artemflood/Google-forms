import { CheckCircle, Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-medium text-white mb-6">Контактна інформація</h3>
        <address className="space-y-4 not-italic font-light">
          <div className="flex items-start space-x-4">
            <Phone className="w-6 h-6 text-white mt-1 flex-shrink-0" aria-hidden="true" />
            <div>
              <p className="text-white font-medium">Телефон</p>
              <a
                href="tel:+380666753737"
                className="text-gray-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 rounded-sm"
                aria-label="Зателефонувати за номером +38 063 664 41 32"
              >
                +38 063 664 41 32
              </a>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <Mail className="w-6 h-6 text-white mt-1 flex-shrink-0" aria-hidden="true" />
            <div>
              <p className="text-white font-medium">Email</p>
              <a
                href="mailto:obelisk79011@gmail.com"
                className="text-gray-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 rounded-sm"
                aria-label="Написати листа на obelisk79011@gmail.com"
              >
                obelisk79011@gmail.com
              </a>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <MapPin className="w-6 h-6 text-white mt-1 flex-shrink-0" aria-hidden="true" />
            <div>
              <p className="text-white font-medium">Адреса</p>
              <a target="_blank"
                 rel="noopener noreferrer" href='https://maps.app.goo.gl/duFjy3enyZq6YScM9' className="text-gray-300">Львів, вул. Шота Руставелі 13</a>
            </div>
          </div>
        </address>
      </div>
      <div className="bg-black/50 p-6 rounded-lg border border-gray-800">
        <h3 className="text-xl font-medium text-white mb-4">Режим роботи</h3>
        <div className="space-y-2 text-gray-300 font-light">
          <p className="flex justify-between">
            <span>Понеділок - П'ятниця:</span>
            <time>9:00 - 18:00</time>
          </p>
          <p className="flex justify-between">
            <span>Субота:</span>
            <time>10:00 - 16:00</time>
          </p>
          <p className="flex justify-between">
            <span>Неділя:</span>
            <span>вихідний</span>
          </p>
        </div>
      </div>
      <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
        <h3 className="text-xl font-medium text-white mb-4">Безкоштовна консультація</h3>
        <p className="text-gray-300 leading-relaxed font-light">
          Наш спеціаліст безкоштовно приїде на об'єкт, проведе заміри, розрахує вартість робіт та надасть
          професійні рекомендації.
        </p>
        <div className="mt-4 flex items-center text-green-400 font-light">
          <CheckCircle className="w-5 h-5 mr-2" aria-hidden="true" />
          <span className="text-sm font-medium">Виїзд протягом 24 годин</span>
        </div>
      </div>
    </div>
  );
};

export default Contact;