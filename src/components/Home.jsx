import React from 'react'
import { motion } from 'framer-motion'

const Home = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-200/30 via-teal-200/30 to-cyan-200/30"></div>
      <div className="absolute top-20 left-10 w-20 h-20 bg-emerald-400/30 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-teal-400/30 rounded-full blur-xl"></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-cyan-400/30 rounded-full blur-lg"></div>
      <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-green-300/20 rounded-full blur-2xl"></div>
      <div className="absolute bottom-1/3 left-1/3 w-28 h-28 bg-blue-300/20 rounded-full blur-2xl"></div>

      <div className="container-max text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold text-gray-800 mb-6"
          >
            Преобразуйте Свою
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-health-green to-health-blue">
              Жизнь Сегодня
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed"
          >
            Откройте для себя силу здорового образа жизни. Начните свой путь к благополучию с 
            экспертными советами, практическими рекомендациями и поддерживающим сообществом.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-lg px-8 py-4"
            >
              Начать Путь
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary text-lg px-8 py-4"
            >
              Узнать Больше
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Floating Cards */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex space-x-4"
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4 shadow-lg">
              <div className="text-2xl mb-2">💪</div>
              <div className="text-sm font-semibold text-gray-700">Фитнес</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4 shadow-lg">
              <div className="text-2xl mb-2">🥗</div>
              <div className="text-sm font-semibold text-gray-700">Питание</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4 shadow-lg">
              <div className="text-2xl mb-2">🧘</div>
              <div className="text-sm font-semibold text-gray-700">Благополучие</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Home
