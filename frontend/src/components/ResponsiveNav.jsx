// frontend/src/components/ResponsiveNav.jsx
// Desktop: full horizontal nav. Mobile: brand bar only (BottomNav handles tabs)

import { useTheme } from '../ThemeProvider'
import { TRANSITIONS, SHADOWS } from '../theme'

export default function ResponsiveNav({ items, activeId, onNavigate, branding }) {
  const { theme, isDark, toggleTheme } = useTheme()

  return (
    <>
      <header style={{
        background: theme.bg.primary,
        borderBottom: `1px solid ${theme.border.light}`,
        padding: '0 20px',
        height: 56,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: SHADOWS.sm,
        position: 'sticky',
        top: 0,
        zIndex: 100,
        flexShrink: 0,
      }}>
        {/* Brand */}
        <div style={{
          fontSize: '1.15rem',
          fontWeight: 900,
          background: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.3px',
          flexShrink: 0,
        }}>
          {branding || 'VIT Intelligence'}
        </div>

        {/* Desktop Nav — hidden on mobile via CSS */}
        <nav className="desktop-nav" style={{
          display: 'flex',
          gap: 4,
          alignItems: 'center',
          flex: 1,
          justifyContent: 'center',
          margin: '0 24px',
          overflow: 'hidden',
        }}>
          {items.flatMap(group => group.items || []).map(item => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              style={{
                padding: '7px 14px',
                borderRadius: 8,
                border: 'none',
                background: activeId === item.id ? theme.accent.primary : 'transparent',
                color: activeId === item.id ? '#fff' : theme.text.secondary,
                cursor: 'pointer',
                fontSize: '0.85rem',
                fontWeight: 600,
                transition: `all ${TRANSITIONS.fast}`,
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => {
                if (activeId !== item.id) e.currentTarget.style.background = theme.bg.secondary
              }}
              onMouseLeave={e => {
                if (activeId !== item.id) e.currentTarget.style.background = 'transparent'
              }}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </nav>

        {/* Theme toggle — desktop only */}
        <button
          className="desktop-theme-btn"
          onClick={toggleTheme}
          style={{
            padding: '7px 12px',
            borderRadius: 8,
            border: `1px solid ${theme.border.light}`,
            background: theme.bg.secondary,
            cursor: 'pointer',
            fontSize: '1rem',
            transition: `all ${TRANSITIONS.fast}`,
            flexShrink: 0,
          }}
          title={isDark ? 'Light mode' : 'Dark mode'}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
      </header>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .desktop-theme-btn { display: none !important; }
        }
      `}</style>
    </>
  )
}
