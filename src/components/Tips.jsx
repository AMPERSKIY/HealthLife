import React from 'react'
import { motion } from 'framer-motion'

const Tips = () => {
  const tips = [
    {
      icon: "🌅",
      title: "Начните День Правильно",
      description: "Просыпайтесь на 30 минут раньше, чтобы насладиться спокойной утренней рутиной с медитацией или легкой растяжкой.",
      category: "Утренняя Рутина"
    },
    {
      icon: "💧",
      title: "Пейте Достаточно Воды",
      description: "Пейте не менее 8 стаканов воды в день. Всегда держите при себе бутылку воды.",
      category: "Гидратация"
    },
    {
      icon: "🥗",
      title: "Ешьте Радугу Цветов",
      description: "Включайте красочные фрукты и овощи в каждый прием пищи для получения необходимых витаминов и антиоксидантов.",
      category: "Питание"
    },
    {
      icon: "🚶",
      title: "Больше Ходите",
      description: "Поднимайтесь по лестнице, паркуйтесь дальше или делайте 10-минутную прогулку каждый час во время работы.",
      category: "Упражнения"
    },
    {
      icon: "😴",
      title: "Качественный Сон",
      description: "Стремитесь к 7-9 часам сна. Создайте вечернюю рутину и избегайте экранов за 1 час до сна.",
      category: "Сон"
    },
    {
      icon: "🧘",
      title: "Осознанное Дыхание",
      description: "Практикуйте 5 минут глубокого дыхания ежедневно, чтобы снизить стресс и улучшить концентрацию.",
      category: "Психическое Здоровье"
    },
    {
      icon: "📱",
      title: "Цифровой Детокс",
      description: "Делайте регулярные перерывы от экранов. Проводите время на природе или с близкими.",
      category: "Благополучие"
    },
    {
      icon: "🍎",
      title: "Подготовка Еды",
      description: "Готовьте здоровые блюда заранее, чтобы избежать нездорового выбора еды в напряженные дни.",
      category: "Планирование"
    },
    {
      icon: "🎯",
      title: "Ставьте Реалистичные Цели",
      description: "Начинайте с малого и набирайте обороты. Празднуйте маленькие победы, чтобы оставаться мотивированными.",
      category: "Мотивация"
    }
  ]

  const categories = ["Все", "Утренняя Рутина", "Гидратация", "Питание", "Упражнения", "Сон", "Психическое Здоровье", "Благополучие", "Планирование", "Мотивация"]

  return (
    <section id="tips" className="section-padding bg-gradient-to-br from-green-50 to-blue-50">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Ежедневные Советы по Здоровью
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Небольшие изменения могут иметь большое значение. Вот практические советы, которые помогут вам 
            выработать здоровые привычки на всю жизнь.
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
              className="px-6 py-3 rounded-full bg-white text-gray-700 hover:bg-health-green hover:text-white transition-all duration-300 shadow-md hover:shadow-lg"
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Tips Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tips.map((tip, index) => (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="card p-6 group cursor-pointer"
            >
              <div className="flex items-start space-x-4">
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="text-4xl flex-shrink-0"
                >
                  {tip.icon}
                </motion.div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-800 group-hover:text-health-green transition-colors duration-300">
                      {tip.title}
                    </h3>
                    <span className="text-xs bg-health-green/10 text-health-green px-2 py-1 rounded-full">
                      {tip.category}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {tip.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-white rounded-2xl p-8 shadow-xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Готовы Изменить Свою Жизнь?
            </h3>
            <p className="text-gray-600 mb-6">
              Присоединяйтесь к нашему сообществу и получайте персонализированные советы в свой почтовый ящик ежедневно.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Получать Ежедневные Советы
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Tips
