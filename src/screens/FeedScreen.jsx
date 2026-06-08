import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  FlatList, SafeAreaView,
} from 'react-native';
import { Colors, Fonts, Radius } from '../theme';
import { useApp } from '../context/AppContext';
import { PointsBadge, LiveDot, SectionHeader, Button } from '../components/UI';
import CatchCard from '../components/CatchCard';
import { MOCK_LAKES } from '../data/mockData';

export default function FeedScreen({ navigation }) {
  const { user, catches, party, selectedLake, setSelectedLake, unreadCount } = useApp();
  const [showLakePicker, setShowLakePicker] = useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>My<Text style={{ color: Colors.accent2 }}>Fish</Text></Text>
        <View style={styles.headerRight}>
          <PointsBadge points={user.points} />
          <TouchableOpacity style={styles.notifBtn} onPress={() => navigation.navigate('Notifications')}>
            <Text style={styles.notifIcon}>🔔</Text>
            {unreadCount > 0 && (
              <View style={styles.notifDot}>
                <Text style={styles.notifDotText}>{unreadCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Lake Location Banner */}
        <View style={styles.lakeBanner}>
          <View style={styles.lakeLeft}>
            <Text style={styles.lakeIcon}>{selectedLake.icon}</Text>
            <View>
              <Text style={styles.lakeName}>{selectedLake.name} Feed</Text>
              <View style={styles.lakeActive}>
                <LiveDot />
                <Text style={styles.lakeActiveText}> {selectedLake.active} anglers active nearby</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.changeBtn} onPress={() => setShowLakePicker(v => !v)}>
            <Text style={styles.changeBtnText}>Change</Text>
          </TouchableOpacity>
        </View>

        {/* Lake Picker */}
        {showLakePicker && (
          <View style={styles.lakePicker}>
            {MOCK_LAKES.map(lake => (
              <TouchableOpacity
                key={lake.id}
                style={[styles.lakeOption, lake.id === selectedLake.id && styles.lakeOptionActive]}
                onPress={() => { setSelectedLake(lake); setShowLakePicker(false); }}
              >
                <Text style={styles.lakeOptionIcon}>{lake.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.lakeOptionName}>{lake.name}</Text>
                  <Text style={styles.lakeOptionCount}>{lake.active} anglers active</Text>
                </View>
                {lake.id === selectedLake.id && <Text style={{ color: Colors.accent, fontSize: 16 }}>✓</Text>}
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Mini Map Placeholder */}
        <View style={styles.miniMap}>
          <Text style={styles.miniMapLabel}>Live Catches Near You</Text>
          <View style={styles.mapPins}>
            <Text style={[styles.mapPin, { top: '35%', left: '25%' }]}>📍</Text>
            <Text style={[styles.mapPin, { top: '20%', left: '55%' }]}>📍</Text>
            <Text style={[styles.mapPin, { top: '50%', left: '68%' }]}>📍</Text>
          </View>
        </View>

        {/* Party Widget */}
        <View style={styles.partyCard}>
          <View style={styles.partyHeader}>
            <Text style={styles.partyTitle}>⚡ {party.name}</Text>
            <View style={styles.partyLive}>
              <LiveDot />
              <Text style={styles.partyLiveText}> LIVE</Text>
            </View>
          </View>
          {/* Member avatars */}
          <View style={styles.partyMembers}>
            {party.members.map((m, i) => (
              <View key={m.id} style={[styles.partyAvatar, { backgroundColor: m.color + '30', borderColor: m.color + '60', zIndex: 10 - i }]}>
                <Text style={{ fontSize: 16 }}>{m.sprite}</Text>
              </View>
            ))}
            <Text style={styles.memberCount}>{party.members.length} members</Text>
          </View>
          {/* Today's catches */}
          {party.todayCatches.map((tc, i) => (
            <Text key={i} style={styles.partyCatch}>
              🐟 <Text style={{ color: Colors.text }}>{tc.username}</Text> — {tc.species} {tc.weight} lbs <Text style={{ color: Colors.gold }}>(+{tc.pts} pts)</Text>
            </Text>
          ))}
          <View style={styles.partyActions}>
            <Button label="View Party" onPress={() => navigation.navigate('Party')} variant="outline" size="sm" />
            <Button label="+ Log Catch" onPress={() => navigation.navigate('Log')} variant="orange" size="sm" />
          </View>
        </View>

        {/* Catch Feed */}
        <View style={styles.feedHeader}>
          <Text style={styles.feedTitle}>Recent Catches</Text>
          <View style={styles.feedTabs}>
            <TouchableOpacity style={[styles.feedTab, styles.feedTabActive]}><Text style={[styles.feedTabText, { color: Colors.accent }]}>All</Text></TouchableOpacity>
            <TouchableOpacity style={styles.feedTab}><Text style={styles.feedTabText}>Party</Text></TouchableOpacity>
            <TouchableOpacity style={styles.feedTab}><Text style={styles.feedTabText}>Following</Text></TouchableOpacity>
          </View>
        </View>

        {catches.map(c => (
          <CatchCard
            key={c.id}
            catch={c}
            onUserPress={(uid) => navigation.navigate('UserProfile', { userId: uid })}
          />
        ))}

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.border, backgroundColor: Colors.bg2 },
  logo: { fontFamily: Fonts.display, fontSize: 28, color: Colors.accent, letterSpacing: 2 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  notifBtn: { backgroundColor: Colors.card, borderRadius: 10, padding: 8, borderWidth: 1, borderColor: Colors.border, position: 'relative' },
  notifIcon: { fontSize: 16 },
  notifDot: { position: 'absolute', top: 3, right: 3, width: 14, height: 14, borderRadius: 7, backgroundColor: Colors.red, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: Colors.bg },
  notifDotText: { fontSize: 8, fontFamily: Fonts.black, color: '#fff' },

  scroll: { paddingTop: 12 },

  lakeBanner: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: Colors.card, borderRadius: Radius.lg, marginHorizontal: 16, marginBottom: 12, padding: 12, borderWidth: 1, borderColor: Colors.border },
  lakeLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  lakeIcon: { fontSize: 28 },
  lakeName: { fontFamily: Fonts.extrabold, fontSize: 15, color: Colors.text },
  lakeActive: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  lakeActiveText: { fontFamily: Fonts.semibold, fontSize: 11, color: Colors.accent3 },
  changeBtn: { backgroundColor: Colors.bg3, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6, borderWidth: 1, borderColor: Colors.border2 },
  changeBtnText: { fontFamily: Fonts.bold, fontSize: 12, color: Colors.accent },

  lakePicker: { backgroundColor: Colors.card2, marginHorizontal: 16, borderRadius: Radius.lg, marginBottom: 12, padding: 8, borderWidth: 1, borderColor: Colors.border2 },
  lakeOption: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: 10 },
  lakeOptionActive: { backgroundColor: Colors.accent + '10' },
  lakeOptionIcon: { fontSize: 22 },
  lakeOptionName: { fontFamily: Fonts.bold, fontSize: 14, color: Colors.text },
  lakeOptionCount: { fontFamily: Fonts.regular, fontSize: 11, color: Colors.accent3 },

  miniMap: { height: 90, backgroundColor: Colors.bg3, marginHorizontal: 16, borderRadius: Radius.lg, marginBottom: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: Colors.border, position: 'relative', overflow: 'hidden' },
  miniMapLabel: { fontFamily: Fonts.bold, fontSize: 13, color: Colors.text2 },
  mapPins: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  mapPin: { position: 'absolute', fontSize: 18 },

  partyCard: { backgroundColor: Colors.card, borderRadius: Radius.lg, marginHorizontal: 16, marginBottom: 14, padding: 14, borderWidth: 1, borderColor: Colors.border },
  partyHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  partyTitle: { fontFamily: Fonts.extrabold, fontSize: 14, color: Colors.text, textTransform: 'uppercase', letterSpacing: 0.5 },
  partyLive: { flexDirection: 'row', alignItems: 'center' },
  partyLiveText: { fontFamily: Fonts.black, fontSize: 11, color: Colors.accent3 },
  partyMembers: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  partyAvatar: { width: 36, height: 36, borderRadius: 18, borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginLeft: -6 },
  memberCount: { fontFamily: Fonts.regular, fontSize: 11, color: Colors.text3, marginLeft: 12 },
  partyCatch: { fontFamily: Fonts.semibold, fontSize: 12, color: Colors.text2, marginBottom: 3 },
  partyActions: { flexDirection: 'row', gap: 8, marginTop: 10 },

  feedHeader: { paddingHorizontal: 16, marginBottom: 10 },
  feedTitle: { fontFamily: Fonts.extrabold, fontSize: 16, color: Colors.text, marginBottom: 8 },
  feedTabs: { flexDirection: 'row', gap: 0 },
  feedTab: { paddingVertical: 6, paddingHorizontal: 14, borderBottomWidth: 2, borderBottomColor: 'transparent' },
  feedTabActive: { borderBottomColor: Colors.accent },
  feedTabText: { fontFamily: Fonts.bold, fontSize: 13, color: Colors.text3 },
});
