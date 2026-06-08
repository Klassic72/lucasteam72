import React, { useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, Modal, TouchableOpacity,
  Animated, Pressable,
} from 'react-native';
import { Colors, Fonts, Radius } from '../theme';
import { Button } from './UI';

export default function CatchNotifPopup({ data, onClose, onViewFeed }) {
  const scaleAnim  = useRef(new Animated.Value(0)).current;
  const opacAnim   = useRef(new Animated.Value(0)).current;
  const bobAnim    = useRef(new Animated.Value(0)).current;
  const petWagAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!data) return;
    // Entrance
    Animated.parallel([
      Animated.spring(scaleAnim, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
      Animated.timing(opacAnim,  { toValue: 1, duration: 200, useNativeDriver: true }),
    ]).start();

    // Character bob loop
    Animated.loop(
      Animated.sequence([
        Animated.timing(bobAnim, { toValue: -8, duration: 900, useNativeDriver: true }),
        Animated.timing(bobAnim, { toValue:  0, duration: 900, useNativeDriver: true }),
      ])
    ).start();

    // Pet wag loop
    Animated.loop(
      Animated.sequence([
        Animated.timing(petWagAnim, { toValue:  1, duration: 600, useNativeDriver: true }),
        Animated.timing(petWagAnim, { toValue: -1, duration: 600, useNativeDriver: true }),
      ])
    ).start();
  }, [data]);

  if (!data) return null;

  const petRotation = petWagAnim.interpolate({ inputRange: [-1, 1], outputRange: ['-10deg', '10deg'] });

  return (
    <Modal transparent animationType="none" visible={!!data} onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Animated.View style={[styles.popup, { opacity: opacAnim, transform: [{ scale: scaleAnim }] }]}>
          <Pressable onPress={() => {}}>

            {/* Close */}
            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>

            {/* Party tag */}
            <View style={styles.partyTag}>
              <Text style={styles.partyTagText}>🎉 NEW CATCH IN YOUR PARTY!</Text>
            </View>

            {/* Banner stage */}
            <View style={[styles.bannerStage, { backgroundColor: data.character?.banner?.color || Colors.bg3 }]}>
              {/* Decorative grid lines */}
              <View style={styles.gridOverlay} pointerEvents="none" />

              {/* Pet */}
              <Animated.Text style={[styles.petEmoji, { transform: [{ rotate: petRotation }] }]}>
                {data.character?.pet?.icon || '🐶'}
              </Animated.Text>

              {/* Boat */}
              <View style={styles.boatArea}>
                <Text style={styles.boatEmoji}>{data.character?.boat?.icon || '⛵'}</Text>
              </View>

              {/* Main character */}
              <Animated.View style={{ transform: [{ translateY: bobAnim }], alignItems: 'center' }}>
                <Text style={styles.charSprite}>{data.character?.sprite || '🎣'}</Text>
                {/* Equipment display */}
                <View style={styles.equipRow}>
                  <Text style={styles.equipIcon}>{data.character?.hat?.icon  || '🎩'}</Text>
                  <Text style={styles.equipIcon}>{data.character?.rod?.icon  || '🎣'}</Text>
                  <Text style={styles.equipIcon}>{data.character?.outfit?.icon || '🦺'}</Text>
                </View>
              </Animated.View>
            </View>

            {/* Info */}
            <View style={styles.infoBody}>
              <Text style={styles.catcherName}>{data.username}</Text>
              <Text style={styles.catchDesc}>just caught a <Text style={{ color: Colors.accent }}>{data.species}!</Text></Text>

              {/* Stats */}
              <View style={styles.statsRow}>
                <View style={styles.statChip}><Text style={styles.statChipText}>⚖️ {data.weight} lbs</Text></View>
                <View style={styles.statChip}><Text style={styles.statChipText}>📏 {data.length || '—'} in</Text></View>
                <View style={styles.statChip}><Text style={styles.statChipText}>📍 {data.lake}</Text></View>
              </View>

              {/* Equipped items row */}
              <View style={styles.gearRow}>
                <Text style={styles.gearLabel}>Gear: </Text>
                <Text style={styles.gearItem}>{data.character?.hat?.icon} {data.character?.hat?.name?.split(' ')[0]}</Text>
                <Text style={styles.gearSep}>·</Text>
                <Text style={styles.gearItem}>{data.character?.rod?.icon} {data.character?.rod?.name?.split(' ')[0]}</Text>
              </View>

              {/* Dance */}
              <View style={styles.danceChip}>
                <Text style={styles.danceLabel}>Dance: </Text>
                <Text style={styles.danceValue}>{data.character?.dance?.icon || '🕺'} {data.character?.dance?.name || 'Victory Spin'}</Text>
              </View>

              {/* Points earned */}
              <View style={styles.ptsEarned}>
                <Text style={styles.ptsEarnedText}>🪙 +{data.pointsEarned || 150} pts earned!</Text>
              </View>

              {/* Actions */}
              <View style={styles.actionRow}>
                <Button label="See in Feed →" onPress={onViewFeed} variant="primary" size="md" style={{ flex: 1 }} />
                <Button label="Close" onPress={onClose} variant="ghost" size="md" style={{ width: 80 }} />
              </View>
            </View>

          </Pressable>
        </Animated.View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.88)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  popup: { backgroundColor: Colors.bg2, borderRadius: 24, width: '100%', maxWidth: 380, borderWidth: 1, borderColor: Colors.border2, overflow: 'hidden' },

  closeBtn: { position: 'absolute', top: 12, right: 12, zIndex: 10, backgroundColor: Colors.card, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6, borderWidth: 1, borderColor: Colors.border },
  closeText: { color: Colors.text2, fontSize: 14, fontFamily: Fonts.bold },

  partyTag: { alignItems: 'center', paddingTop: 16, paddingBottom: 8 },
  partyTagText: { fontFamily: Fonts.black, fontSize: 11, color: Colors.accent, backgroundColor: Colors.bg3, paddingHorizontal: 12, paddingVertical: 4, borderRadius: Radius.full, borderWidth: 1, borderColor: Colors.border2, letterSpacing: 0.5 },

  bannerStage: { marginHorizontal: 14, borderRadius: 16, paddingVertical: 20, paddingHorizontal: 16, alignItems: 'center', justifyContent: 'center', minHeight: 160, position: 'relative', overflow: 'hidden' },
  gridOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.06 },

  petEmoji: { position: 'absolute', bottom: 16, right: 16, fontSize: 32 },
  boatArea: { position: 'absolute', bottom: 10, left: 12 },
  boatEmoji: { fontSize: 28, opacity: 0.7 },

  charSprite: { fontSize: 72, lineHeight: 80 },
  equipRow: { flexDirection: 'row', gap: 6, marginTop: 4 },
  equipIcon: { fontSize: 18 },

  infoBody: { padding: 16 },
  catcherName: { fontFamily: Fonts.black, fontSize: 20, color: Colors.text, textAlign: 'center' },
  catchDesc: { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.text2, textAlign: 'center', marginTop: 4, marginBottom: 12 },

  statsRow: { flexDirection: 'row', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 10 },
  statChip: { backgroundColor: Colors.bg3, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5 },
  statChipText: { fontFamily: Fonts.bold, fontSize: 12, color: Colors.text },

  gearRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: 8 },
  gearLabel: { fontFamily: Fonts.bold, fontSize: 12, color: Colors.text3 },
  gearItem: { fontFamily: Fonts.semibold, fontSize: 12, color: Colors.text2 },
  gearSep: { color: Colors.text3, fontSize: 12 },

  danceChip: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.bg3, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6, marginBottom: 10 },
  danceLabel: { fontFamily: Fonts.bold, fontSize: 12, color: Colors.accent },
  danceValue: { fontFamily: Fonts.semibold, fontSize: 12, color: Colors.text },

  ptsEarned: { backgroundColor: Colors.goldBg, borderWidth: 1, borderColor: Colors.gold + '40', borderRadius: 8, paddingVertical: 6, alignItems: 'center', marginBottom: 12 },
  ptsEarnedText: { fontFamily: Fonts.extrabold, fontSize: 14, color: Colors.gold },

  actionRow: { flexDirection: 'row', gap: 8 },
});
