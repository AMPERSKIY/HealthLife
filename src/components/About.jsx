import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  const features = [
    {
      icon: "💪",
      title: "Упражнения и Фитнес",
      description: "Развивайте силу, улучшайте сердечно-сосудистое здоровье и повышайте энергию с помощью наших комплексных фитнес-программ, разработанных для всех уровней подготовки.",
      color: "from-red-400 to-pink-500"
    },
    {
      icon: "🥗",
      title: "Питание и Диета",
      description: "Изучайте сбалансированное питание, планирование здоровых приемов пищи и устойчивые пищевые привычки, которые питают ваше тело и разум для оптимальной производительности.",
      color: "from-green-400 to-emerald-500"
    },
    {
      icon: "🧘",
      title: "Психическое Благополучие",
      description: "Развивайте осознанность, снижайте стресс и улучшайте психическое здоровье через медитацию, дыхательные упражнения и позитивные изменения в образе жизни.",
      color: "from-blue-400 to-indigo-500"
    }
  ]

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            О Здоровом Образе Жизни
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Здоровый образ жизни - это больше, чем просто диета и упражнения. Это создание 
            устойчивых привычек, которые питают ваше тело, разум и душу для долгосрочного благополучия.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="card p-8 text-center group"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center text-4xl shadow-lg`}
              >
                {feature.icon}
              </motion.div>
              
              <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-health-green transition-colors duration-300">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-health-green to-health-blue rounded-2xl p-12 text-white text-center"
        >
            <h3 className="text-3xl font-bold mb-8">Присоединяйтесь к Тысячам Довольных Пользователей</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <div className="text-4xl font-bold mb-2">10K+</div>
                <div className="text-health-mint">Активных Пользователей</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">50+</div>
                <div className="text-health-mint">Экспертных Советов</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">95%</div>
                <div className="text-health-mint">Успешных Результатов</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">24/7</div>
                <div className="text-health-mint">Поддержка</div>
              </div>
            </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
