import type { Project, StatItem } from '../types/dashboard'

export const stats: StatItem[] = [
  {
    id: 1,
    title: 'Всего проектов',
    value: '05',
    change: '+2',
    description: 'за этот месяц',
    icon: '▦',
  },
  {
    id: 2,
    title: 'В работе',
    value: '02',
    change: 'На этой неделе',
    description: 'есть активность',
    icon: '◷',
  },
  {
    id: 3,
    title: 'Завершено',
    value: '02',
    change: '+1',
    description: 'за этот месяц',
    icon: '✓',
  },
  {
    id: 4,
    title: 'Запланировано',
    value: '01',
    change: 'В ближайшее время',
    description: 'к запуску',
    icon: '✳',
  },
]

export const projects: Project[] = [
  {
    id: 1,
    name: 'Личный сайт-портфолио',
    description: 'Сайт с кейсами, опытом и контактами. Минималистичный дизайн и адаптивная верстка.',
    status: 'in-progress',
    updatedAt: 'Обновлён сегодня',
    tasks: 8,
    icon: '✦',
  },
  {
    id: 2,
    name: 'Мобильный трекер привычек',
    description: 'Приложение для ежедневных целей, серий и личной статистики.',
    status: 'planning',
    updatedAt: 'Обновлён вчера',
    tasks: 12,
    icon: '◉',
  },
  {
    id: 3,
    name: 'Интернет-магазин растений',
    description: 'Каталог растений с фильтрами, карточками товаров и корзиной.',
    status: 'completed',
    updatedAt: 'Обновлён 12 дек',
    tasks: 16,
    icon: '❋',
  },
  {
    id: 4,
    name: 'Панель аналитики',
    description: 'Дашборд с метриками, графиками и сводкой по активности.',
    status: 'in-progress',
    updatedAt: 'Обновлён 10 дек',
    tasks: 6,
    icon: '⌁',
  },
  {
    id: 5,
    name: 'Приложение для заметок',
    description: 'Быстрые заметки с тегами, поиском и синхронизацией.',
    status: 'completed',
    updatedAt: 'Обновлён 4 дек',
    tasks: 10,
    icon: '▤',
  },
]