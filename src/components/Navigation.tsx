import { motion } from 'framer-motion'

export type TabId = 'map' | 'mission' | 'rewards' | 'progress'

interface NavigationProps {
  activeTab: TabId
  onChange: (tab: TabId) => void
}

const items: Array<{ id: TabId; icon: string; label: string }> = [
  { id: 'map', icon: '🏝️', label: 'Mapa' },
  { id: 'mission', icon: '🎯', label: 'Missão Hoje' },
  { id: 'rewards', icon: '🏆', label: 'Troféus' },
  { id: 'progress', icon: '📅', label: 'Jornada' },
]

export const Navigation = ({ activeTab, onChange }: NavigationProps) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/20 bg-brand-dark/92 px-3 pb-4 pt-3 backdrop-blur-xl">
      <div className="mx-auto grid max-w-5xl grid-cols-4 gap-2">
        {items.map((item) => {
          const active = item.id === activeTab

          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              whileTap={{ scale: 0.95 }}
              className={`min-h-14 rounded-3xl px-2 py-3 text-center transition ${
                active ? 'bg-white text-brand-dark shadow-sun' : 'text-white/85'
              }`}
            >
              <div className="text-2xl">{item.icon}</div>
              <div className="mt-1 text-xs font-extrabold leading-tight">{item.label}</div>
            </motion.button>
          )
        })}
      </div>
    </nav>
  )
}
