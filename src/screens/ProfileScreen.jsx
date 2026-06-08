import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Animated, SafeAreaView,
} from 'react-native';
import { Colors, Fonts, Radius, Shadow } from '../theme';
import { useApp } from '../context/AppContext';
import { Button, Avatar, Badge } from '../components/UI';

const TABS = ['Character', 'Catches', 'Friends'];

const EQUIP_SLOTS = [
  { key: 'hat',    icon: '🎩', label: 'Hat / Head' },
  { key: 'rod',    icon: '🎣', label: 'Fishing Rod' },
  { key: 'outfit', icon: '👕', label: 'Outfit' },
  { key: 'pet',    icon: '🐾', label: 'Pet' },
  { key: 'boat',   icon: '⛵', label: 'Boat' },
  { key: 'banner', icon: '🎆', label: 'Banner' },
  { key: 'dance',  icon: '🕺', label: 'Dance' },
  { key: 'tackle', icon: '🧰', label: 'Tackle Box' },
];

const MOCK_FRIENDS = [
  { id:'u2', name:'Jake_Fisher',  handle:'@jake_fisher',  initials:'JF', color:'#ff6b35', status:'Fishing now', online:true },
  { id:'u3', name:'Sam_Master',   handle:'@sam_master',   initials:'SM', color:'#a855f7', status:'Last seen 3h ago', online:false },
  { id:'u4', name:'MiaRod_Pro',   handle:'@miarodpro',    initials:'MR', color:'#4eff91', status:'Bass Hunters party', online:true },
  { id:'u5', name:'WormWrangler', handle:'@wormwrangler', initials:'WW', color:'#00d4ff', status:'Last seen 1d ago', online:false },
];

const MOCK_MY_CATCHES = [
  { icon:'🐟', species:'Bass',   weight:'6.2 lbs', lake:'Lake Erie' },
  { icon:'🎣', species:'Trout',  weight:'4.1 lbs', lake:'Clear Lake' },
  { icon:'🐡', species:'Walleye',weight:'5.8 lbs', lake:'Silver Lake' },
];

export default function ProfileScreen({ navigation }) {
  const { user } = useApp();
  const [activeTab, setActiveTab] = useState(0);
  const bobAnim    = useRef(new Animated.Value(0)).current;
  const petWagAnim = useRef(new Animated.Value(0)).current;

  // Start animations
  React.useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(bobAnim, { toValue: -7, duration: 900, useNativeDriver: true }),
        Animated.timing(bobAnim, { toValue:  0, duration: 900, useNativeDriver: true }),
      ])
    ).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(petWagAnim, { toValue:  1, duration: 700, useNativeDriver: true }),
        Animated.timing(petWagAnim, { toValue: -1, duration: 700, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const petRot = petWagAnim.interpolate({ inputRange: [-1, 1], outputRange: ['-10deg', '10deg'] });
  const { character } = user;

  return (
    <SafeAreaView style={styles.safe}>
      {/* Banner */}
      <View style={[styles.banner, { backgroundColor: character.banner?.color || Colors.bg3 }]}>
        <Text style={styles.bannerEmoji}>🌊</Text>
        <TouchableOpacity style={styles.adminBtn} onPress={() => navigation.navigate('AdminLogin')}>
          <Text style={styles.adminBtnText}>⚙️ Admin</Text>
        </TouchableOpacity>
      </View>

      {/* Avatar */}
      <View style={styles.avatarWrap}>
        <View style={styles.profileAvatar}>
          <Text style={styles.profileAvatarEmoji}>{character.sprite || '🎣'}</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Info */}
        <View style={styles.profileInfo}>
          <View style={styles.profileNameRow}>
            <View>
              <Text style={styles.profileName}>{user.username}</Text>
              <Text style={styles.profileHandle}>{user.handle} · Level {user.level}</Text>
            </View>
            <Button label="Edit" onPress={() => {}} variant="outline" size="sm" />
          </View>

          {/* Stats */}
          <View style={styles.statsGrid}>
            {[
              { val: user.catches, label: 'Catches' },
              { val: user.points.toLocaleString(), label: 'Points' },
              { val: user.followers, label: 'Followers' },
            ].map(s => (
              <View key={s.label} style={styles.statBox}>
                <Text style={styles.statVal}>{s.val}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsRow}>
          {TABS.map((t, i) => (
            <TouchableOpacity key={t} style={[styles.tabBtn, activeTab === i && styles.tabBtnActive]} onPress={() => setActiveTab(i)}>
              <Text style={[styles.tabBtnText, activeTab === i && { color: Colors.accent }]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* CHARACTER TAB */}
        {activeTab === 0 && (
          <View style={styles.tabContent}>
            {/* Character stage */}
            <View style={[styles.charStage, { backgroundColor: character.banner?.color || Colors.bg3 }]}>
              {/* Pet */}
              <Animated.Text style={[styles.petStage, { transform: [{ rotate: petRot }] }]}>
                {character.pet?.icon || '🐶'}
              </Animated.Text>
              {/* Boat */}
              <Text style={styles.boatStage}>{character.boat?.icon || '⛵'}</Text>
              {/* Character */}
              <Animated.View style={{ transform: [{ translateY: bobAnim }], alignItems: 'center' }}>
                <Text style={styles.charSpriteStage}>{character.sprite || '🎣'}</Text>
                <Text style={styles.charStageName}>{user.username}</Text>
                <Text style={styles.charStageLevel}>⭐ Level {user.level}</Text>
              </Animated.View>
            </View>

            {/* Equipment grid */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Equipped Items</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Shop')}>
                <Text style={styles.seeAll}>Open Shop →</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.equipGrid}>
              {EQUIP_SLOTS.map(slot => {
                const equip = character[slot.key];
                return (
                  <TouchableOpacity
                    key={slot.key}
                    style={[styles.equipSlot, equip && styles.equipSlotEquipped]}
                    onPress={() => navigation.navigate('Shop', { tab: slot.key })}
                  >
                    <Text style={styles.equipSlotIcon}>{equip?.icon || slot.icon}</Text>
                    <Text style={styles.equipSlotLabel}>{slot.label}</Text>
                    <Text style={styles.equipSlotName} numberOfLines={1}>{equip?.name || 'None'}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}

        {/* CATCHES TAB */}
        {activeTab === 1 && (
          <View style={styles.tabContent}>
            <View style={styles.catchGrid}>
              {MOCK_MY_CATCHES.map((c, i) => (
                <View key={i} style={styles.catchMini}>
                  <Text style={styles.catchMiniIcon}>{c.icon}</Text>
                  <Text style={styles.catchMiniSpecies}>{c.species}</Text>
                  <Text style={styles.catchMiniWeight}>{c.weight}</Text>
                  <Text style={styles.catchMiniLake}>{c.lake}</Text>
                </View>
              ))}
              <TouchableOpacity style={[styles.catchMini, styles.catchMiniAdd]} onPress={() => navigation.navigate('Log')}>
                <Text style={styles.catchMiniIcon}>➕</Text>
                <Text style={[styles.catchMiniSpecies, { color: Colors.accent }]}>Log Catch</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* FRIENDS TAB */}
        {activeTab === 2 && (
          <View style={styles.tabContent}>
            {MOCK_FRIENDS.map(f => (
              <View key={f.id} style={styles.friendRow}>
                <Avatar initials={f.initials} color={f.color} size={42} />
                <View style={styles.friendInfo}>
                  <Text style={styles.friendName}>{f.name}</Text>
                  <Text style={[styles.friendStatus, { color: f.online ? Colors.accent3 : Colors.text3 }]}>
                    {f.online ? '● ' : ''}{f.status}
                  </Text>
                </View>
                <Button label="Party +" onPress={() => {}} variant="outline" size="sm" />
              </View>
            ))}
          </View>
        )}

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  banner: { height: 110, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  bannerEmoji: { fontSize: 40, opacity: 0.6 },
  adminBtn: { position: 'absolute', top: 12, right: 12, backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5, borderWidth: 1, borderColor: Colors.border },
  adminBtnText: { fontFamily: Fonts.bold, fontSize: 11, color: Colors.text2 },

  avatarWrap: { position: 'absolute', top: 74, left: 16, zIndex: 10 },
  profileAvatar: { width: 68, height: 68, borderRadius: 34, backgroundColor: Colors.card2, borderWidth: 3, borderColor: Colors.bg, alignItems: 'center', justifyContent: 'center' },
  profileAvatarEmoji: { fontSize: 32 },

  profileInfo: { paddingTop: 44, paddingHorizontal: 16, paddingBottom: 4 },
  profileNameRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  profileName: { fontFamily: Fonts.black, fontSize: 22, color: Colors.text },
  profileHandle: { fontFamily: Fonts.regular, fontSize: 13, color: Colors.text3, marginTop: 2 },

  statsGrid: { flexDirection: 'row', gap: 8, marginBottom: 4 },
  statBox: { flex: 1, backgroundColor: Colors.card, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, padding: 10, alignItems: 'center' },
  statVal: { fontFamily: Fonts.black, fontSize: 20, color: Colors.accent },
  statLabel: { fontFamily: Fonts.regular, fontSize: 10, color: Colors.text3, marginTop: 2 },

  tabsRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: Colors.border, marginHorizontal: 16, marginTop: 8 },
  tabBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabBtnActive: { borderBottomColor: Colors.accent },
  tabBtnText: { fontFamily: Fonts.bold, fontSize: 13, color: Colors.text3 },

  tabContent: { padding: 16 },

  charStage: { borderRadius: Radius.xl, padding: 20, alignItems: 'center', justifyContent: 'center', minHeight: 200, position: 'relative', marginBottom: 16, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border2 },
  petStage: { position: 'absolute', bottom: 16, right: 16, fontSize: 36 },
  boatStage: { position: 'absolute', bottom: 10, left: 12, fontSize: 28, opacity: 0.7 },
  charSpriteStage: { fontSize: 72, lineHeight: 80 },
  charStageName: { fontFamily: Fonts.extrabold, fontSize: 15, color: Colors.text, marginTop: 4 },
  charStageLevel: { fontFamily: Fonts.bold, fontSize: 12, color: Colors.accent },

  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  sectionTitle: { fontFamily: Fonts.extrabold, fontSize: 14, color: Colors.text, textTransform: 'uppercase', letterSpacing: 1 },
  seeAll: { fontFamily: Fonts.bold, fontSize: 12, color: Colors.accent },

  equipGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  equipSlot: { width: '47%', backgroundColor: Colors.card2, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, padding: 10, alignItems: 'center' },
  equipSlotEquipped: { borderColor: Colors.accent + '60', backgroundColor: Colors.accent + '08' },
  equipSlotIcon: { fontSize: 26, marginBottom: 4 },
  equipSlotLabel: { fontFamily: Fonts.regular, fontSize: 10, color: Colors.text3, marginBottom: 2 },
  equipSlotName: { fontFamily: Fonts.bold, fontSize: 11, color: Colors.accent },

  catchGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  catchMini: { width: '47%', backgroundColor: Colors.card, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.border, padding: 12, alignItems: 'center' },
  catchMiniAdd: { borderStyle: 'dashed' },
  catchMiniIcon: { fontSize: 32, marginBottom: 6 },
  catchMiniSpecies: { fontFamily: Fonts.bold, fontSize: 13, color: Colors.text, marginBottom: 2 },
  catchMiniWeight: { fontFamily: Fonts.semibold, fontSize: 12, color: Colors.text2 },
  catchMiniLake: { fontFamily: Fonts.regular, fontSize: 10, color: Colors.text3 },

  friendRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: Colors.card, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, padding: 12, marginBottom: 8 },
  friendInfo: { flex: 1 },
  friendName: { fontFamily: Fonts.extrabold, fontSize: 14, color: Colors.text },
  friendStatus: { fontFamily: Fonts.regular, fontSize: 11, marginTop: 2 },
});
