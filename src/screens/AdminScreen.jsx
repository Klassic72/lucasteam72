import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, SafeAreaView, Alert,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { Colors, Fonts, Radius } from '../theme';
import { Button, Badge } from '../components/UI';

// ─── Admin Login ──────────────────────────────────────────────────────────────
export function AdminLoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (username === 'admin' && password === 'myfish2025') {
      navigation.replace('AdminDashboard');
    } else {
      Alert.alert('Access Denied', 'Invalid admin credentials.');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <TouchableOpacity style={styles.backRow} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={styles.loginWrap}>
          <Text style={styles.loginLogo}>🔒</Text>
          <Text style={styles.loginTitle}>Admin Panel</Text>
          <Text style={styles.loginSub}>MyFish Moderation Dashboard</Text>

          <View style={styles.loginCard}>
            <Text style={styles.fieldLabel}>Admin Username</Text>
            <TextInput style={styles.input} placeholder="admin@myfish.app" placeholderTextColor={Colors.text3} value={username} onChangeText={setUsername} autoCapitalize="none" returnKeyType="next" />
            <Text style={[styles.fieldLabel, { marginTop: 12 }]}>Password</Text>
            <TextInput style={styles.input} placeholder="••••••••" placeholderTextColor={Colors.text3} secureTextEntry value={password} onChangeText={setPassword} returnKeyType="done" onSubmitEditing={handleLogin} />
            <View style={styles.hint}>
              <Text style={styles.hintText}>Demo: admin / myfish2025</Text>
            </View>
            <Button label="Sign In to Admin" onPress={handleLogin} variant="danger" size="lg" style={styles.loginBtn} />
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ─── Admin Dashboard ──────────────────────────────────────────────────────────
const MOCK_ADMIN_USERS = [
  { id:'u1', name:'FishKing88',  initials:'FK', color:'#ef4444', status:'banned',  catches:48, reports:5, risk:'high',   email:'fishking88@email.com' },
  { id:'u2', name:'Jake_Fisher', initials:'JF', color:'#ff6b35', status:'warned',  catches:34, reports:2, risk:'medium', email:'jake@email.com' },
  { id:'u3', name:'Sam_Master',  initials:'SM', color:'#a855f7', status:'active',  catches:89, reports:0, risk:'low',    email:'sam@email.com' },
  { id:'u4', name:'MiaRod_Pro',  initials:'MR', color:'#22c55e', status:'active',  catches:67, reports:0, risk:'low',    email:'mia@email.com' },
  { id:'u5', name:'SpammerX99',  initials:'SX', color:'#6b7280', status:'banned',  catches:2,  reports:8, risk:'high',   email:'spam@email.com' },
];

const MOCK_QUEUE = [
  { id:'c1', icon:'🐟', user:'Jake_Fisher', species:'Largemouth Bass', weight:'8.2 lbs', lake:'Lake Erie',  confidence:61, flag:'Unusual weight for photo angle' },
  { id:'c2', icon:'🦈', user:'FishKing88',  species:'Northern Pike',   weight:'14.1 lbs',lake:'Clear Lake', confidence:48, flag:'Image appears edited — metadata mismatch' },
  { id:'c3', icon:'🐡', user:'MiaRod_Pro',  species:'Pike',            weight:'14.1 lbs',lake:'Silver Lake',confidence:72, flag:'Species unclear in photo' },
];

const MOCK_REPORTS = [
  { id:'r1', reporter:'Sam_Master', against:'FishKing88', type:'Fake Catch',    desc:'"Photo looks like stock image"',            status:'open' },
  { id:'r2', reporter:'MiaRod_Pro', against:'SpammerX99', type:'Account Fraud', desc:'"Buying points and posting fake catches"',   status:'investigating' },
  { id:'r3', reporter:'Jake_Fisher',against:'UserAnon_44',type:'Spam',          desc:'"Keeps mass-reporting every catch I make"',  status:'open' },
];

const ADMIN_TABS = ['Overview', 'Users', 'Queue', 'Reports', 'Bans'];

export function AdminDashboardScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState(0);
  const [users, setUsers]   = useState(MOCK_ADMIN_USERS);
  const [queue, setQueue]   = useState(MOCK_QUEUE);
  const [reports, setReports] = useState(MOCK_REPORTS);
  const [selectedUser, setSelectedUser] = useState(null);

  const banUser = (uid) => {
    Alert.alert('Ban User', 'Choose ban type:', [
      { text: 'Warning',       onPress: () => { setUsers(u => u.map(x => x.id === uid ? { ...x, status:'warned' } : x)); Alert.alert('Warning issued!'); } },
      { text: '7-Day Ban',     onPress: () => { setUsers(u => u.map(x => x.id === uid ? { ...x, status:'banned' } : x)); Alert.alert('7-day ban applied!'); } },
      { text: 'Permanent Ban', onPress: () => { setUsers(u => u.map(x => x.id === uid ? { ...x, status:'banned' } : x)); Alert.alert('Permanent ban applied!'); }, style:'destructive' },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const unbanUser = (uid) => {
    Alert.alert('Unban User', 'Lift all bans for this user?', [
      { text: 'Unban', onPress: () => { setUsers(u => u.map(x => x.id === uid ? { ...x, status:'active' } : x)); Alert.alert('Ban lifted!'); } },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const approveQueueItem = (id) => {
    setQueue(q => q.filter(x => x.id !== id));
    Alert.alert('✅ Approved', 'Catch approved and points awarded!');
  };

  const rejectQueueItem = (id) => {
    setQueue(q => q.filter(x => x.id !== id));
    Alert.alert('❌ Rejected', 'Catch rejected and user notified.');
  };

  const resolveReport = (id) => {
    setReports(r => r.map(x => x.id === id ? { ...x, status:'resolved' } : x));
  };

  const getStatusColor = (s) => ({ active:Colors.accent3, warned:Colors.amber, banned:Colors.red }[s] || Colors.text3);
  const getRiskColor   = (r) => ({ low:Colors.accent3, medium:Colors.amber, high:Colors.red }[r] || Colors.text3);
  const getConfColor   = (c) => c >= 80 ? Colors.accent3 : c >= 60 ? Colors.amber : Colors.red;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: '#07111f' }]}>
      <View style={styles.adminHeader}>
        <Text style={styles.adminLogo}>My<Text style={{ color: Colors.accent2 }}>Fish</Text><Text style={{ color: Colors.red, fontSize: 13 }}> ADMIN</Text></Text>
        <Button label="← Exit" onPress={() => navigation.navigate('Profile')} variant="ghost" size="sm" />
      </View>

      {/* Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.adminTabsScroll} contentContainerStyle={styles.adminTabsInner}>
        {ADMIN_TABS.map((t, i) => (
          <TouchableOpacity key={t} style={[styles.adminTab, activeTab === i && styles.adminTabActive]} onPress={() => setActiveTab(i)}>
            <Text style={[styles.adminTabText, activeTab === i && { color: Colors.accent }]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 14 }}>

        {/* OVERVIEW */}
        {activeTab === 0 && (
          <>
            <View style={styles.statsGrid}>
              {[
                { val:'1,247', label:'Total Users',     color:Colors.accent },
                { val:'94%',   label:'AI Verify Rate',  color:Colors.accent3 },
                { val:queue.length, label:'Queue Items',color:Colors.amber },
                { val:users.filter(u=>u.status==='banned').length, label:'Banned', color:Colors.red },
              ].map(s => (
                <View key={s.label} style={styles.overviewCard}>
                  <Text style={[styles.overviewVal, { color: s.color }]}>{s.val}</Text>
                  <Text style={styles.overviewLabel}>{s.label}</Text>
                </View>
              ))}
            </View>

            <Text style={styles.sectionTitle}>Recent Activity</Text>
            {[
              { icon:'🚫', text:'FishKing88 permanently banned', sub:'2 min ago', color:Colors.red },
              { icon:'✅', text:'MiaRod_Pro catch approved — Pike 14.1 lbs', sub:'15 min ago', color:Colors.accent3 },
              { icon:'⚠️', text:'Warning issued to UserAnon_44', sub:'1h ago',  color:Colors.amber },
              { icon:'🤖', text:'AI flagged catch by Jake_Fisher — 61%', sub:'2h ago', color:Colors.accent },
            ].map((a, i) => (
              <View key={i} style={styles.activityRow}>
                <View style={[styles.actIcon, { backgroundColor: a.color + '20' }]}><Text style={styles.actIconText}>{a.icon}</Text></View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.actText}>{a.text}</Text>
                  <Text style={styles.actTime}>{a.sub}</Text>
                </View>
              </View>
            ))}
          </>
        )}

        {/* USERS */}
        {activeTab === 1 && (
          <>
            <Text style={styles.sectionTitle}>User Accounts</Text>
            {users.map(u => (
              <View key={u.id} style={styles.userRow}>
                <View style={[styles.userAvatar, { backgroundColor: u.color + '25' }]}>
                  <Text style={[styles.userAvatarText, { color: u.color }]}>{u.initials}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.userName}>{u.name}</Text>
                  <Text style={styles.userEmail}>{u.email}</Text>
                  <View style={styles.userMeta}>
                    <Text style={[styles.userStatus, { color: getStatusColor(u.status) }]}>{u.status.toUpperCase()}</Text>
                    <Text style={styles.userSep}>·</Text>
                    <Text style={styles.userCatches}>{u.catches} catches</Text>
                    <Text style={styles.userSep}>·</Text>
                    <Text style={[styles.userRisk, { color: getRiskColor(u.risk) }]}>{u.risk} risk</Text>
                  </View>
                </View>
                <View style={styles.userActions}>
                  <TouchableOpacity style={styles.actionBtn} onPress={() => setSelectedUser(selectedUser?.id === u.id ? null : u)}>
                    <Text style={styles.actionBtnText}>View</Text>
                  </TouchableOpacity>
                  {u.status !== 'banned'
                    ? <TouchableOpacity style={[styles.actionBtn, styles.actionBtnDanger]} onPress={() => banUser(u.id)}><Text style={[styles.actionBtnText, { color: Colors.red }]}>Ban</Text></TouchableOpacity>
                    : <TouchableOpacity style={[styles.actionBtn, styles.actionBtnOk]} onPress={() => unbanUser(u.id)}><Text style={[styles.actionBtnText, { color: Colors.accent3 }]}>Unban</Text></TouchableOpacity>
                  }
                </View>
              </View>
            ))}

            {/* Selected user detail */}
            {selectedUser && (
              <View style={styles.userDetail}>
                <Text style={styles.userDetailTitle}>User Details: {selectedUser.name}</Text>
                <Text style={styles.userDetailRow}>Email: <Text style={styles.userDetailVal}>{selectedUser.email}</Text></Text>
                <Text style={styles.userDetailRow}>Status: <Text style={[styles.userDetailVal, { color: getStatusColor(selectedUser.status) }]}>{selectedUser.status}</Text></Text>
                <Text style={styles.userDetailRow}>Catches: <Text style={styles.userDetailVal}>{selectedUser.catches}</Text></Text>
                <Text style={styles.userDetailRow}>Reports Against: <Text style={[styles.userDetailVal, { color: selectedUser.reports > 2 ? Colors.red : Colors.text }]}>{selectedUser.reports}</Text></Text>
                <Text style={styles.userDetailRow}>Risk Level: <Text style={[styles.userDetailVal, { color: getRiskColor(selectedUser.risk) }]}>{selectedUser.risk.toUpperCase()}</Text></Text>
                <View style={styles.userDetailActions}>
                  {selectedUser.status !== 'banned'
                    ? <Button label="🚫 Ban User" onPress={() => banUser(selectedUser.id)} variant="danger" size="sm" />
                    : <Button label="✓ Unban" onPress={() => unbanUser(selectedUser.id)} variant="outline" size="sm" />}
                  <Button label="⚠️ Warn" onPress={() => Alert.alert('Warning sent to ' + selectedUser.name)} variant="outline" size="sm" />
                </View>
              </View>
            )}
          </>
        )}

        {/* QUEUE */}
        {activeTab === 2 && (
          <>
            <Text style={styles.sectionTitle}>AI Verification Queue ({queue.length})</Text>
            {queue.length === 0 && <Text style={styles.emptyText}>All clear! No catches pending review.</Text>}
            {queue.map(item => (
              <View key={item.id} style={styles.queueCard}>
                <View style={styles.queueTop}>
                  <Text style={styles.queueIcon}>{item.icon}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.queueSpecies}>{item.species} — {item.weight}</Text>
                    <Text style={styles.queueUser}>by {item.user} · {item.lake}</Text>
                  </View>
                  <Text style={[styles.queueConf, { color: getConfColor(item.confidence) }]}>{item.confidence}%</Text>
                </View>
                {/* Confidence bar */}
                <View style={styles.confBarWrap}>
                  <View style={[styles.confBar, { width: `${item.confidence}%`, backgroundColor: getConfColor(item.confidence) }]} />
                </View>
                {item.flag && <Text style={styles.queueFlag}>⚠️ {item.flag}</Text>}
                <View style={styles.queueActions}>
                  <Button label="✓ Approve" onPress={() => approveQueueItem(item.id)} variant="outline" size="sm" style={{ flex: 1, borderColor: Colors.accent3 }} />
                  <Button label="✗ Reject"  onPress={() => rejectQueueItem(item.id)}  variant="danger"  size="sm" style={{ flex: 1 }} />
                </View>
              </View>
            ))}
          </>
        )}

        {/* REPORTS */}
        {activeTab === 3 && (
          <>
            <Text style={styles.sectionTitle}>User Reports ({reports.filter(r => r.status === 'open').length} open)</Text>
            {reports.map(r => (
              <View key={r.id} style={styles.reportCard}>
                <View style={styles.reportTop}>
                  <Text style={styles.reportType}>{r.type}</Text>
                  <Text style={[styles.reportStatus, { color: r.status === 'open' ? Colors.red : r.status === 'investigating' ? Colors.amber : Colors.accent3 }]}>
                    {r.status.toUpperCase()}
                  </Text>
                </View>
                <Text style={styles.reportParties}>{r.reporter} → against <Text style={{ color: Colors.red }}>{r.against}</Text></Text>
                <Text style={styles.reportDesc}>{r.desc}</Text>
                {r.status !== 'resolved' && (
                  <View style={styles.reportActions}>
                    <Button label="Resolve" onPress={() => resolveReport(r.id)} variant="outline" size="sm" />
                    <Button label="Investigate" onPress={() => setReports(rr => rr.map(x => x.id === r.id ? { ...x, status:'investigating' } : x))} variant="ghost" size="sm" />
                  </View>
                )}
              </View>
            ))}
          </>
        )}

        {/* BANS */}
        {activeTab === 4 && (
          <>
            <Text style={styles.sectionTitle}>Active Bans</Text>
            {users.filter(u => u.status === 'banned').map(u => (
              <View key={u.id} style={styles.banCard}>
                <View style={[styles.userAvatar, { backgroundColor: u.color + '25', width: 36, height: 36 }]}>
                  <Text style={[styles.userAvatarText, { color: u.color, fontSize: 12 }]}>{u.initials}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.userName}>{u.name}</Text>
                  <Text style={styles.banReason}>{u.reports} reports · {u.risk} risk</Text>
                </View>
                <Button label="Unban" onPress={() => unbanUser(u.id)} variant="outline" size="sm" />
              </View>
            ))}
            {users.filter(u => u.status === 'banned').length === 0 && (
              <Text style={styles.emptyText}>No active bans.</Text>
            )}
          </>
        )}

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  backRow: { padding: 16 },
  backText: { fontFamily: Fonts.bold, fontSize: 14, color: Colors.accent },
  loginWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  loginLogo: { fontSize: 48, marginBottom: 12 },
  loginTitle: { fontFamily: Fonts.display, fontSize: 32, color: Colors.red, letterSpacing: 1, marginBottom: 4 },
  loginSub: { fontFamily: Fonts.regular, fontSize: 13, color: Colors.text2, marginBottom: 24 },
  loginCard: { backgroundColor: Colors.card, borderRadius: Radius.xl, padding: 20, width: '100%', maxWidth: 360, borderWidth: 1, borderColor: Colors.red + '40' },
  fieldLabel: { fontFamily: Fonts.bold, fontSize: 11, color: Colors.text2, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6 },
  input: { backgroundColor: Colors.card2, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.md, paddingHorizontal: 12, paddingVertical: 10, color: Colors.text, fontFamily: Fonts.regular, fontSize: 14 },
  hint: { backgroundColor: Colors.bg3, borderRadius: 8, padding: 8, marginTop: 10 },
  hintText: { fontFamily: Fonts.regular, fontSize: 11, color: Colors.text3, textAlign: 'center' },
  loginBtn: { marginTop: 16, width: '100%' },

  adminHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.border, backgroundColor: Colors.bg2 },
  adminLogo: { fontFamily: Fonts.display, fontSize: 22, color: Colors.accent, letterSpacing: 1 },

  adminTabsScroll: { maxHeight: 50, backgroundColor: Colors.bg2, borderBottomWidth: 1, borderBottomColor: Colors.border },
  adminTabsInner: { paddingHorizontal: 8, paddingVertical: 8, gap: 4 },
  adminTab: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: Radius.full, borderWidth: 1, borderColor: Colors.border },
  adminTabActive: { borderColor: Colors.accent, backgroundColor: Colors.accent + '15' },
  adminTabText: { fontFamily: Fonts.bold, fontSize: 12, color: Colors.text3 },

  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  overviewCard: { width: '47%', backgroundColor: Colors.card, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, padding: 12 },
  overviewVal: { fontFamily: Fonts.display, fontSize: 30, letterSpacing: 1 },
  overviewLabel: { fontFamily: Fonts.regular, fontSize: 11, color: Colors.text2 },

  sectionTitle: { fontFamily: Fonts.extrabold, fontSize: 13, color: Colors.text2, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 },

  activityRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: Colors.border },
  actIcon: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  actIconText: { fontSize: 13 },
  actText: { fontFamily: Fonts.semibold, fontSize: 12, color: Colors.text },
  actTime: { fontFamily: Fonts.regular, fontSize: 10, color: Colors.text3, marginTop: 1 },

  userRow: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: Colors.card, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, padding: 12, marginBottom: 8 },
  userAvatar: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  userAvatarText: { fontFamily: Fonts.black, fontSize: 14 },
  userName: { fontFamily: Fonts.extrabold, fontSize: 14, color: Colors.text },
  userEmail: { fontFamily: Fonts.regular, fontSize: 10, color: Colors.text3 },
  userMeta: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  userStatus: { fontFamily: Fonts.bold, fontSize: 9 },
  userSep: { color: Colors.text3, fontSize: 9 },
  userCatches: { fontFamily: Fonts.regular, fontSize: 9, color: Colors.text3 },
  userRisk: { fontFamily: Fonts.bold, fontSize: 9 },
  userActions: { gap: 4 },
  actionBtn: { backgroundColor: Colors.bg3, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4, borderWidth: 1, borderColor: Colors.border },
  actionBtnDanger: { borderColor: Colors.red + '60' },
  actionBtnOk: { borderColor: Colors.accent3 + '60' },
  actionBtnText: { fontFamily: Fonts.bold, fontSize: 10, color: Colors.text2 },

  userDetail: { backgroundColor: Colors.card2, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.border2, padding: 14, marginBottom: 14 },
  userDetailTitle: { fontFamily: Fonts.extrabold, fontSize: 14, color: Colors.accent, marginBottom: 10 },
  userDetailRow: { fontFamily: Fonts.semibold, fontSize: 12, color: Colors.text2, marginBottom: 5 },
  userDetailVal: { fontFamily: Fonts.bold, color: Colors.text },
  userDetailActions: { flexDirection: 'row', gap: 8, marginTop: 12 },

  queueCard: { backgroundColor: Colors.card, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.border, padding: 13, marginBottom: 10 },
  queueTop: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  queueIcon: { fontSize: 28 },
  queueSpecies: { fontFamily: Fonts.extrabold, fontSize: 14, color: Colors.text },
  queueUser: { fontFamily: Fonts.regular, fontSize: 11, color: Colors.text2 },
  queueConf: { fontFamily: Fonts.black, fontSize: 20 },
  confBarWrap: { height: 6, backgroundColor: Colors.bg3, borderRadius: 3, overflow: 'hidden', marginBottom: 8 },
  confBar: { height: '100%', borderRadius: 3 },
  queueFlag: { fontFamily: Fonts.semibold, fontSize: 11, color: Colors.amber, marginBottom: 10, backgroundColor: Colors.warnBg, borderRadius: 7, padding: 6 },
  queueActions: { flexDirection: 'row', gap: 8 },

  reportCard: { backgroundColor: Colors.card, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.border, padding: 13, marginBottom: 10 },
  reportTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  reportType: { fontFamily: Fonts.bold, fontSize: 12, color: Colors.amber, backgroundColor: Colors.warnBg, paddingHorizontal: 8, paddingVertical: 2, borderRadius: Radius.full },
  reportStatus: { fontFamily: Fonts.bold, fontSize: 11 },
  reportParties: { fontFamily: Fonts.semibold, fontSize: 12, color: Colors.text2, marginBottom: 4 },
  reportDesc: { fontFamily: Fonts.regular, fontSize: 12, color: Colors.text3, fontStyle: 'italic', marginBottom: 10 },
  reportActions: { flexDirection: 'row', gap: 8 },

  banCard: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: Colors.dangerBg, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.red + '30', padding: 12, marginBottom: 8 },
  banReason: { fontFamily: Fonts.regular, fontSize: 11, color: Colors.text3 },

  emptyText: { fontFamily: Fonts.regular, fontSize: 14, color: Colors.text3, textAlign: 'center', paddingVertical: 20 },
});
