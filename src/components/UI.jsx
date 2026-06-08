import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ActivityIndicator,
} from 'react-native';
import { Colors, Fonts, Radius } from '../theme';

// ─── Avatar ─────────────────────────────────────────────────────────────────
export function Avatar({ initials, color = Colors.accent, size = 36, emoji }) {
  return (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2, backgroundColor: color + '30', borderColor: color + '60', borderWidth: 1 }]}>
      {emoji
        ? <Text style={{ fontSize: size * 0.45 }}>{emoji}</Text>
        : <Text style={[styles.avatarText, { fontSize: size * 0.38, color }]}>{initials}</Text>}
    </View>
  );
}

// ─── Badge ───────────────────────────────────────────────────────────────────
export function Badge({ label, color = Colors.accent, bg, small }) {
  const bgColor = bg || color + '20';
  const border  = color + '40';
  return (
    <View style={[styles.badge, { backgroundColor: bgColor, borderColor: border }, small && styles.badgeSm]}>
      <Text style={[styles.badgeText, { color }, small && styles.badgeTextSm]}>{label}</Text>
    </View>
  );
}

// ─── Button ──────────────────────────────────────────────────────────────────
export function Button({ label, onPress, variant = 'primary', size = 'md', icon, disabled, style }) {
  const variants = {
    primary: { bg: Colors.accent,  text: '#000' },
    orange:  { bg: Colors.accent2, text: '#fff' },
    gold:    { bg: Colors.gold,    text: '#000' },
    outline: { bg: 'transparent',  text: Colors.accent,  border: Colors.accent },
    danger:  { bg: Colors.red,     text: '#fff' },
    ghost:   { bg: Colors.card2,   text: Colors.text2,   border: Colors.border },
  };
  const v = variants[variant] || variants.primary;
  const pad = size === 'sm' ? { paddingHorizontal: 12, paddingVertical: 6 } : size === 'lg' ? { paddingHorizontal: 24, paddingVertical: 14 } : { paddingHorizontal: 18, paddingVertical: 10 };
  const fs  = size === 'sm' ? 12 : size === 'lg' ? 16 : 14;
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      style={[styles.btn, pad, { backgroundColor: v.bg, borderColor: v.border || 'transparent', borderWidth: v.border ? 1.5 : 0, opacity: disabled ? 0.5 : 1 }, style]}
    >
      {icon && <Text style={{ fontSize: fs, marginRight: 5 }}>{icon}</Text>}
      <Text style={[styles.btnText, { color: v.text, fontSize: fs }]}>{label}</Text>
    </TouchableOpacity>
  );
}

// ─── Card ────────────────────────────────────────────────────────────────────
export function Card({ children, style, accent }) {
  return (
    <View style={[styles.card, accent && { borderColor: Colors.accent2, borderWidth: 1.5 }, style]}>
      {children}
    </View>
  );
}

// ─── SectionHeader ───────────────────────────────────────────────────────────
export function SectionHeader({ title, right }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {right}
    </View>
  );
}

// ─── StatPill ────────────────────────────────────────────────────────────────
export function StatPill({ icon, label, value, color = Colors.text }) {
  return (
    <View style={styles.statPill}>
      <Text style={styles.statPillIcon}>{icon}</Text>
      <Text style={[styles.statPillValue, { color }]}>{value}</Text>
      {label && <Text style={styles.statPillLabel}>{label}</Text>}
    </View>
  );
}

// ─── LiveDot ─────────────────────────────────────────────────────────────────
export function LiveDot({ color = Colors.accent3 }) {
  return <View style={[styles.liveDot, { backgroundColor: color }]} />;
}

// ─── Divider ─────────────────────────────────────────────────────────────────
export function Divider() {
  return <View style={styles.divider} />;
}

// ─── LoadingSpinner ───────────────────────────────────────────────────────────
export function LoadingSpinner({ color = Colors.accent }) {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={color} />
    </View>
  );
}

// ─── EmptyState ───────────────────────────────────────────────────────────────
export function EmptyState({ icon, title, subtitle, action }) {
  return (
    <View style={styles.emptyState}>
      <Text style={styles.emptyIcon}>{icon || '🎣'}</Text>
      <Text style={styles.emptyTitle}>{title || 'Nothing here yet'}</Text>
      {subtitle && <Text style={styles.emptySubtitle}>{subtitle}</Text>}
      {action}
    </View>
  );
}

// ─── VerifiedBadge ───────────────────────────────────────────────────────────
export function VerifiedBadge({ type = 'verified' }) {
  const configs = {
    verified:  { label: '✓ AI VERIFIED',   bg: Colors.okBg,   color: Colors.accent3, border: Colors.accent3 },
    best:      { label: '⭐ PERSONAL BEST', bg: Colors.goldBg, color: Colors.gold,    border: Colors.gold },
    pending:   { label: '⏳ PENDING',       bg: Colors.warnBg, color: Colors.amber,   border: Colors.amber },
    failed:    { label: '✗ FLAGGED',        bg: Colors.dangerBg, color: Colors.red,   border: Colors.red },
  };
  const c = configs[type] || configs.verified;
  return (
    <View style={[styles.verifiedBadge, { backgroundColor: c.bg, borderColor: c.border }]}>
      <Text style={[styles.verifiedText, { color: c.color }]}>{c.label}</Text>
    </View>
  );
}

// ─── PointsBadge ─────────────────────────────────────────────────────────────
export function PointsBadge({ points, style }) {
  return (
    <View style={[styles.pointsBadge, style]}>
      <Text style={styles.pointsIcon}>🪙</Text>
      <Text style={styles.pointsText}>{points?.toLocaleString()}</Text>
    </View>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  avatar: { alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontFamily: Fonts.black, letterSpacing: 0.5 },

  badge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: Radius.full, borderWidth: 1, alignSelf: 'flex-start' },
  badgeSm: { paddingHorizontal: 7, paddingVertical: 2 },
  badgeText: { fontFamily: Fonts.bold, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5 },
  badgeTextSm: { fontSize: 9 },

  btn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderRadius: Radius.md },
  btnText: { fontFamily: Fonts.extrabold },

  card: { backgroundColor: Colors.card, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.border, padding: 14 },

  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  sectionTitle: { fontFamily: Fonts.extrabold, fontSize: 15, color: Colors.text, textTransform: 'uppercase', letterSpacing: 1 },

  statPill: { backgroundColor: Colors.bg3, borderRadius: Radius.sm, paddingHorizontal: 10, paddingVertical: 5, flexDirection: 'row', alignItems: 'center', gap: 4 },
  statPillIcon: { fontSize: 13 },
  statPillValue: { fontFamily: Fonts.extrabold, fontSize: 13 },
  statPillLabel: { fontFamily: Fonts.semibold, fontSize: 11, color: Colors.text2, marginLeft: 2 },

  liveDot: { width: 7, height: 7, borderRadius: 4 },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: 8 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },

  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 40, gap: 8 },
  emptyIcon: { fontSize: 48 },
  emptyTitle: { fontFamily: Fonts.extrabold, fontSize: 18, color: Colors.text },
  emptySubtitle: { fontFamily: Fonts.regular, fontSize: 14, color: Colors.text2, textAlign: 'center', paddingHorizontal: 20 },

  verifiedBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: Radius.full, borderWidth: 1 },
  verifiedText: { fontFamily: Fonts.black, fontSize: 9, letterSpacing: 0.5 },

  pointsBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: Colors.goldBg, paddingHorizontal: 10, paddingVertical: 5, borderRadius: Radius.full, borderWidth: 1, borderColor: Colors.gold + '40' },
  pointsIcon: { fontSize: 13 },
  pointsText: { fontFamily: Fonts.black, fontSize: 13, color: Colors.gold },
});
