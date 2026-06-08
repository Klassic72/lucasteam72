// MyFish — Design Tokens & Theme
export const Colors = {
  bg:        '#0a1628',
  bg2:       '#0f1f3d',
  bg3:       '#162a50',
  card:      '#1a2f56',
  card2:     '#1f3660',
  accent:    '#00d4ff',
  accent2:   '#ff6b35',
  accent3:   '#4eff91',
  gold:      '#ffd700',
  purple:    '#a855f7',
  red:       '#ef4444',
  amber:     '#f59e0b',
  text:      '#e8f4ff',
  text2:     '#7da5d8',
  text3:     '#4a7ab5',
  border:    'rgba(0,212,255,0.15)',
  border2:   'rgba(0,212,255,0.3)',
  dangerBg:  'rgba(239,68,68,0.12)',
  warnBg:    'rgba(245,158,11,0.12)',
  okBg:      'rgba(78,255,145,0.12)',
  goldBg:    'rgba(255,215,0,0.12)',
};

export const Fonts = {
  regular:  'Nunito_400Regular',
  semibold: 'Nunito_600SemiBold',
  bold:     'Nunito_700Bold',
  extrabold:'Nunito_800ExtraBold',
  black:    'Nunito_900Black',
  display:  'Bangers_400Regular',
};

export const Radius = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 24,
  full: 999,
};

export const Shadow = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  accent: {
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
};
