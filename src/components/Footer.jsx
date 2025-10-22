import React from 'react'
import { motion } from 'framer-motion'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    'Компания': [
      { name: 'О Нас', href: '#about' },
      { name: 'Наша Команда', href: '#' },
      { name: 'Карьера', href: '#' },
      { name: 'Пресса', href: '#' }
    ],
    'Ресурсы': [
      { name: 'Советы по Здоровью', href: '#tips' },
      { name: 'Блог', href: '#' },
      { name: 'Часто Задаваемые Вопросы', href: '#' },
      { name: 'Центр Помощи', href: '#' }
    ],
    'Сообщество': [
      { name: 'Галерея', href: '#gallery' },
      { name: 'Истории Успеха', href: '#' },
      { name: 'Форумы', href: '#' },
      { name: 'События', href: '#' }
    ],
    'Правовая Информация': [
      { name: 'Политика Конфиденциальности', href: '#' },
      { name: 'Условия Использования', href: '#' },
      { name: 'Политика Cookies', href: '#' },
      { name: 'Отказ от Ответственности', href: '#' }
    ]
  }

  const socialLinks = [
    { name: 'Facebook', icon: '📘', href: '#' },
    { name: 'Instagram', icon: '📷', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'YouTube', icon: '📺', href: '#' },
    { name: 'LinkedIn', icon: '💼', href: '#' }
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-max">
        {/* Main Footer Content */}
        <div className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-health-green rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">H</span>
                </div>
                <span className="text-xl font-bold">ЗдоровьеЖизнь</span>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Ваш надежный спутник на пути к более здоровой и счастливой жизни. 
                Мы предоставляем экспертные рекомендации, практические советы и поддерживающее сообщество, 
                чтобы помочь вам достичь ваших целей в области благополучия.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-gray-800 hover:bg-health-green rounded-full flex items-center justify-center text-lg transition-all duration-300"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Footer Links */}
            {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
                className="lg:col-span-1"
              >
                <h3 className="text-lg font-semibold mb-4 text-health-green">{category}</h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <motion.a
                        href={link.href}
                        whileHover={{ x: 5 }}
                        className="text-gray-400 hover:text-white transition-colors duration-300"
                      >
                        {link.name}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 py-8 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-2">Будьте Здоровы, Будьте Осведомлены</h3>
            <p className="text-gray-400 mb-6">
              Подпишитесь на нашу рассылку, чтобы получать еженедельные советы по здоровью, рекомендации по питанию и информацию о благополучии.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Введите ваш адрес электронной почты"
                className="flex-1 px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-health-green focus:border-transparent"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary whitespace-nowrap"
              >
                Подписаться
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 py-6 px-4 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} ЗдоровьеЖизнь. Все права защищены.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                Политика Конфиденциальности
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                Условия Использования
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                Политика Cookies
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
