import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  SafeAreaView, Alert,
} from 'react-native';
import { Colors, Fonts, Radius } from '../theme';
import { useApp } from '../context/AppContext';
import { Button, LiveDot, Avatar } from '../components/UI';

// ─── Party Screen ─────────────────────────────────────────────────────────────
export function PartyScreen({ navigation }) {
  const { party, setParty } = useApp();
  const [tab, setTab] = useState(0);

  const statusColor = (s) => ({ online:'#00d4ff', fishing:Colors.accent3, away:Colors.text3 }[s] || Colors.text3);
  const statusLabel = (s) => ({ online:'Online', fishing:'Fishing now', away:'Away' }[s] || s);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>⚡ {party.name}</Text>
        <TouchableOpacity onPress={() => Alert.alert('Party Settings', 'Rename, make public/private, or disband party.')}>
          <Text style={styles.settingsBtn}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16 }}>
        {/* Party stats */}
        <View style={styles.partyStatsRow}>
          {[
            { label:'Members', val: party.members.length },
            { label:'Catches Today', val: party.todayCatches.length },
            { label:'Party Pts', val: party.todayCatches.reduce((a,c) => a+c.pts, 0) },
          ].map(s => (
            <View key={s.label} style={styles.partyStatCard}>
              <Text style={styles.partyStatVal}>{s.val}</Text>
              <Text style={styles.partyStatLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Member list */}
        <Text style={styles.sectionTitle}>Members</Text>
        {party.members.map(m => (
          <View key={m.id} style={styles.memberRow}>
            <View style={[styles.memberSprite, { backgroundColor: m.color + '20', borderColor: m.color + '60' }]}>
              <Text style={{ fontSize: 24 }}>{m.sprite}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.memberName}>{m.username}</Text>
              <View style={styles.memberStatus}>
                <LiveDot color={statusColor(m.status)} />
                <Text style={[styles.memberStatusText, { color: statusColor(m.status) }]}> {statusLabel(m.status)}</Text>
              </View>
            </View>
            {m.id !== 'u1' && (
              <TouchableOpacity style={styles.removeBtn} onPress={() => Alert.alert('Remove', `Remove ${m.username} from party?`)}>
                <Text style={styles.removeBtnText}>Remove</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}

        {/* Invite */}
        <TouchableOpacity style={styles.inviteBtn} onPress={() => Alert.alert('Invite', 'Search for anglers to add to your party!')}>
          <Text style={styles.inviteBtnIcon}>+</Text>
          <Text style={styles.inviteBtnText}>Invite Angler</Text>
        </TouchableOpacity>

        {/* Today's catches */}
        <Text style={[styles.sectionTitle, { marginTop: 16 }]}>Today's Party Catches</Text>
        {party.todayCatches.length === 0 && (
          <Text style={styles.emptyText}>No catches today yet. Get fishing! 🎣</Text>
        )}
        {party.todayCatches.map((c, i) => (
          <View key={i} style={styles.catchRow}>
            <Text style={{ fontSize: 24 }}>🐟</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.catchRowName}>{c.username}</Text>
              <Text style={styles.catchRowDetails}>{c.species} — {c.weight} lbs</Text>
            </View>
            <Text style={styles.catchRowPts}>🪙 +{c.pts}</Text>
          </View>
        ))}

        {/* Leave */}
        <Button label="Leave Party" onPress={() => Alert.alert('Leave', 'Leave the Bass Hunters party?')} variant="danger" size="md" style={{ marginTop: 20 }} />
        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Notifications Screen ─────────────────────────────────────────────────────
export function NotificationsScreen({ navigation }) {
  const { notifications, markNotificationsRead, activeNotifPopup, dismissNotifPopup } = useApp();

  React.useEffect(() => { markNotificationsRead(); }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={{ width: 60 }} />
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16 }}>
        {notifications.length === 0 && (
          <Text style={styles.emptyText}>No notifications yet.</Text>
        )}
        {notifications.map(n => (
          <View key={n.id} style={styles.notifCard}>
            <View style={styles.notifLeft}>
              <Text style={styles.notifIcon}>🎣</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.notifTitle}>
                <Text style={{ color: Colors.accent }}>{n.username}</Text> caught a {n.species}!
              </Text>
              <Text style={styles.notifSub}>{n.weight} lbs · {n.lake}</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Feed')}>
                <Text style={styles.notifLink}>View in Feed →</Text>
              </TouchableOpacity>
            </View>
            {n.unread && <View style={styles.unreadDot} />}
          </View>
        ))}
        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: Colors.border, backgroundColor: Colors.bg2 },
  backBtn: { fontFamily: Fonts.bold, fontSize: 14, color: Colors.accent },
  headerTitle: { fontFamily: Fonts.extrabold, fontSize: 16, color: Colors.text },
  settingsBtn: { fontSize: 18 },

  partyStatsRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  partyStatCard: { flex: 1, backgroundColor: Colors.card, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, padding: 10, alignItems: 'center' },
  partyStatVal: { fontFamily: Fonts.black, fontSize: 22, color: Colors.accent },
  partyStatLabel: { fontFamily: Fonts.regular, fontSize: 10, color: Colors.text3, marginTop: 2 },

  sectionTitle: { fontFamily: Fonts.extrabold, fontSize: 13, color: Colors.text2, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 },

  memberRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: Colors.card, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, padding: 12, marginBottom: 8 },
  memberSprite: { width: 44, height: 44, borderRadius: 22, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  memberName: { fontFamily: Fonts.extrabold, fontSize: 14, color: Colors.text },
  memberStatus: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  memberStatusText: { fontFamily: Fonts.semibold, fontSize: 11 },
  removeBtn: { backgroundColor: Colors.dangerBg, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4, borderWidth: 1, borderColor: Colors.red + '40' },
  removeBtnText: { fontFamily: Fonts.bold, fontSize: 10, color: Colors.red },

  inviteBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: Colors.bg3, borderRadius: Radius.md, borderWidth: 1.5, borderStyle: 'dashed', borderColor: Colors.border2, padding: 12, marginTop: 4 },
  inviteBtnIcon: { fontFamily: Fonts.black, fontSize: 20, color: Colors.accent },
  inviteBtnText: { fontFamily: Fonts.bold, fontSize: 13, color: Colors.accent },

  catchRow: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: Colors.card, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, padding: 12, marginBottom: 8 },
  catchRowName: { fontFamily: Fonts.extrabold, fontSize: 13, color: Colors.text },
  catchRowDetails: { fontFamily: Fonts.regular, fontSize: 11, color: Colors.text2 },
  catchRowPts: { fontFamily: Fonts.extrabold, fontSize: 12, color: Colors.gold },

  emptyText: { fontFamily: Fonts.regular, fontSize: 14, color: Colors.text3, textAlign: 'center', paddingVertical: 20 },

  notifCard: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, backgroundColor: Colors.card, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, padding: 13, marginBottom: 8 },
  notifLeft: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.accent + '20', alignItems: 'center', justifyContent: 'center' },
  notifIcon: { fontSize: 20 },
  notifTitle: { fontFamily: Fonts.bold, fontSize: 13, color: Colors.text, marginBottom: 2 },
  notifSub: { fontFamily: Fonts.regular, fontSize: 11, color: Colors.text2, marginBottom: 4 },
  notifLink: { fontFamily: Fonts.bold, fontSize: 11, color: Colors.accent },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.red, marginTop: 4 },
});
