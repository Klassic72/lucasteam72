import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { Colors, Fonts, Radius, Shadow } from '../theme';
import { Avatar, VerifiedBadge, StatPill } from './UI';

export default function CatchCard({ catch: c, onUserPress }) {
  const [reactions, setReactions] = useState(c.reactions || { fire: 0, trophy: 0, comments: 0 });
  const [reacted, setReacted] = useState({});
  const scaleAnim = new Animated.Value(1);

  const bump = (key) => {
    if (reacted[key]) return;
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 1.2, duration: 100, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1.0, duration: 100, useNativeDriver: true }),
    ]).start();
    setReactions(r => ({ ...r, [key]: r[key] + 1 }));
    setReacted(r => ({ ...r, [key]: true }));
  };

  return (
    <View style={[styles.card, Shadow.card]}>
      {/* Photo area */}
      <View style={styles.photoArea}>
        <Text style={styles.fishIcon}>{c.icon}</Text>
        {c.verified
          ? <VerifiedBadge type={c.personalBest ? 'best' : 'verified'} />
          : <VerifiedBadge type="pending" />}
        <View style={styles.stamp}>
          <Text style={styles.stampText}>📍 {c.lake}  ·  {c.timeAgo}</Text>
        </View>
      </View>

      {/* Body */}
      <View style={styles.body}>
        {/* User row */}
        <TouchableOpacity style={styles.userRow} onPress={() => onUserPress?.(c.userId)} activeOpacity={0.7}>
          <Avatar initials={c.initials} color={c.avatarColor} size={34} />
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{c.username}</Text>
            <View style={styles.userMeta}>
              <Text style={styles.userTime}>{c.timeAgo}</Text>
              {c.partyMember && (
                <View style={styles.partyBadge}>
                  <Text style={styles.partyBadgeText}>⚡ Party</Text>
                </View>
              )}
            </View>
          </View>
          {c.pointsEarned > 0 && (
            <View style={styles.ptsBadge}>
              <Text style={styles.ptsBadgeText}>🪙 +{c.pointsEarned}</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Species */}
        <Text style={styles.species}>{c.species}</Text>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <StatPill icon="⚖️" value={`${c.weight} lbs`} color={Colors.text} />
          <StatPill icon="📏" value={`${c.length} in`} color={Colors.text} />
          <StatPill icon="🎣" value={c.bait} color={Colors.text} />
        </View>

        {/* Location + depth */}
        {c.depth && (
          <Text style={styles.locationText}>📍 {c.lake}{c.depth ? ` · Depth ${c.depth}` : ''}</Text>
        )}

        {/* Notes */}
        {c.notes && (
          <Text style={styles.notes}>"{c.notes}"</Text>
        )}

        {/* Reactions */}
        <View style={styles.reactRow}>
          <TouchableOpacity style={[styles.reactBtn, reacted.fire && styles.reactedBtn]} onPress={() => bump('fire')}>
            <Animated.Text style={{ transform: [{ scale: reacted.fire ? scaleAnim : new Animated.Value(1) }] }}>
              <Text style={styles.reactText}>🔥 {reactions.fire}</Text>
            </Animated.Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.reactBtn, reacted.trophy && styles.reactedBtn]} onPress={() => bump('trophy')}>
            <Text style={styles.reactText}>🏆 {reactions.trophy}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.reactBtn} onPress={() => bump('comments')}>
            <Text style={styles.reactText}>💬 {reactions.comments}</Text>
          </TouchableOpacity>
          <View style={{ flex: 1 }} />
          <TouchableOpacity style={styles.shareBtn}>
            <Text style={styles.shareBtnText}>Share</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: Colors.card, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.border, marginHorizontal: 16, marginBottom: 14, overflow: 'hidden' },

  photoArea: { height: 150, backgroundColor: Colors.bg3, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  fishIcon: { fontSize: 60 },

  stamp: { position: 'absolute', bottom: 8, right: 10, backgroundColor: 'rgba(0,0,0,0.65)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3, borderWidth: 1, borderColor: Colors.border2 },
  stampText: { fontFamily: Fonts.bold, fontSize: 10, color: Colors.text2 },

  body: { padding: 13 },

  userRow: { flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 9 },
  userInfo: { flex: 1 },
  userName: { fontFamily: Fonts.extrabold, fontSize: 14, color: Colors.text },
  userMeta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
  userTime: { fontFamily: Fonts.regular, fontSize: 11, color: Colors.text3 },
  partyBadge: { backgroundColor: Colors.accent + '20', borderRadius: Radius.full, paddingHorizontal: 7, paddingVertical: 2, borderWidth: 1, borderColor: Colors.accent + '40' },
  partyBadgeText: { fontFamily: Fonts.bold, fontSize: 9, color: Colors.accent },

  ptsBadge: { backgroundColor: Colors.goldBg, borderRadius: Radius.full, paddingHorizontal: 9, paddingVertical: 4, borderWidth: 1, borderColor: Colors.gold + '40' },
  ptsBadgeText: { fontFamily: Fonts.extrabold, fontSize: 11, color: Colors.gold },

  species: { fontFamily: Fonts.display, fontSize: 22, color: Colors.accent, letterSpacing: 1, marginBottom: 8 },

  statsRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginBottom: 7 },

  locationText: { fontFamily: Fonts.semibold, fontSize: 11, color: Colors.text3, marginBottom: 6 },
  notes: { fontFamily: Fonts.regular, fontSize: 12, color: Colors.text2, fontStyle: 'italic', marginBottom: 10 },

  reactRow: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  reactBtn: { backgroundColor: Colors.bg3, borderRadius: 8, paddingHorizontal: 11, paddingVertical: 6, borderWidth: 1, borderColor: Colors.border },
  reactedBtn: { borderColor: Colors.accent2, backgroundColor: Colors.accent2 + '15' },
  reactText: { fontFamily: Fonts.bold, fontSize: 13, color: Colors.text2 },

  shareBtn: { paddingHorizontal: 12, paddingVertical: 6 },
  shareBtnText: { fontFamily: Fonts.bold, fontSize: 12, color: Colors.accent },
});
