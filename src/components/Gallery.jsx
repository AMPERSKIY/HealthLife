import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('Все')
  
  const categories = ['Все', 'Еда', 'Фитнес', 'Природа', 'Благополучие']
  
  const galleryItems = [
    {
      id: 1,
      src: 'https://picsum.photos/600/400?random=1',
      icon: '🥗',
      gradient: 'from-green-400 to-green-600',
      category: 'Еда',
      title: 'Питательная Смузи-Чаша'
    },
    {
      id: 2,
      src: 'https://picsum.photos/600/400?random=2',
      icon: '🧘',
      gradient: 'from-blue-400 to-purple-600',
      category: 'Фитнес',
      title: 'Утренняя Йога'
    },
    {
      id: 3,
      src: 'https://picsum.photos/600/400?random=3',
      icon: '🌄',
      gradient: 'from-orange-400 to-pink-600',
      category: 'Природа',
      title: 'Горный Восход'
    },
    {
      id: 4,
      src: 'https://picsum.photos/600/400?random=4',
      icon: '🥬',
      gradient: 'from-emerald-400 to-teal-600',
      category: 'Еда',
      title: 'Свежий Салат'
    },
    {
      id: 5,
      src: 'https://picsum.photos/600/400?random=5',
      icon: '🧘‍♀️',
      gradient: 'from-indigo-400 to-purple-600',
      category: 'Благополучие',
      title: 'Медитация'
    },
    {
      id: 6,
      src: 'https://picsum.photos/600/400?random=6',
      icon: '🌲',
      gradient: 'from-green-500 to-emerald-700',
      category: 'Природа',
      title: 'Лесная Тропа'
    },
    {
      id: 7,
      src: 'https://picsum.photos/600/400?random=7',
      icon: '💪',
      gradient: 'from-red-400 to-orange-600',
      category: 'Фитнес',
      title: 'Силовые Тренировки'
    },
    {
      id: 8,
      src: 'https://picsum.photos/600/400?random=8',
      icon: '🍎',
      gradient: 'from-yellow-400 to-red-500',
      category: 'Еда',
      title: 'Фруктовая Тарелка'
    },
    {
      id: 9,
      src: 'https://picsum.photos/600/400?random=9',
      icon: '🏔️',
      gradient: 'from-slate-400 to-blue-600',
      category: 'Природа',
      title: 'Природный Пейзаж'
    }
  ]

  const filteredItems = selectedCategory === 'Все' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory)

  return (
    <section id="gallery" className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Вдохновляющая Галерея
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Вдохновляйтесь красивыми изображениями здорового образа жизни, питательной еды, 
            бодрящих тренировок и окружающего нас мира природы.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full transition-all duration-300 shadow-md hover:shadow-lg ${
                selectedCategory === category
                  ? 'bg-health-green text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-health-green hover:text-white'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="card overflow-hidden group cursor-pointer"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                  />
                  <div className={`w-full h-64 bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white text-6xl transition-transform duration-500 group-hover:scale-110`} style={{display: 'none'}}>
                    {item.icon}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-200">{item.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-health-green to-health-blue rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Поделитесь Своим Путем к Здоровью
            </h3>
            <p className="text-xl mb-8 opacity-90">
              Присоединяйтесь к нашему сообществу и вдохновляйте других фотографиями вашего здорового образа жизни!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-health-green hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Поделиться Своей Историей
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Gallery
