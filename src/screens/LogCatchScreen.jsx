import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, Animated, SafeAreaView, Alert,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { Colors, Fonts, Radius } from '../theme';
import { useApp } from '../context/AppContext';
import { Button, SectionHeader } from '../components/UI';
import { calcPoints } from '../data/mockData';

const BAITS = [
  { id: 'crankbait', icon: '🪝', label: 'Crankbait' },
  { id: 'worm',      icon: '🪱', label: 'Worm' },
  { id: 'spinner',   icon: '🌀', label: 'Spinner' },
  { id: 'popper',    icon: '💦', label: 'Popper' },
  { id: 'jig',       icon: '🎯', label: 'Jig' },
  { id: 'fly',       icon: '🪰', label: 'Fly' },
  { id: 'spoon',     icon: '🥄', label: 'Spoon' },
  { id: 'topwater',  icon: '💧', label: 'Topwater' },
];

const AI_STATES = { idle: 'idle', scanning: 'scanning', verified: 'verified', failed: 'failed' };

export default function LogCatchScreen({ navigation }) {
  const { logCatch, selectedLake } = useApp();

  const [photoUploaded, setPhotoUploaded] = useState(false);
  const [aiState, setAiState] = useState(AI_STATES.idle);
  const [aiResult, setAiResult] = useState(null);
  const [selectedBait, setSelectedBait] = useState('');
  const [form, setForm] = useState({
    species: '', weight: '', length: '', lake: selectedLake?.name || '', notes: '',
  });

  const scanAnim = useRef(new Animated.Value(-1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const startScanAnimation = () => {
    Animated.loop(
      Animated.timing(scanAnim, { toValue: 1, duration: 1400, useNativeDriver: true })
    ).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.04, duration: 700, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1.00, duration: 700, useNativeDriver: true }),
      ])
    ).start();
  };

  const handlePhotoUpload = () => {
    setPhotoUploaded(true);
    setAiState(AI_STATES.scanning);
    startScanAnimation();

    setTimeout(() => {
      const confidence = Math.floor(Math.random() * 30) + 70; // 70–100
      const verified = confidence >= 80;
      scanAnim.stopAnimation();
      pulseAnim.stopAnimation();
      setAiResult({ confidence, verified });
      setAiState(verified ? AI_STATES.verified : AI_STATES.failed);
      if (verified) {
        setForm(f => ({
          ...f,
          species: f.species || 'Largemouth Bass',
          weight:  f.weight  || '6.2',
          length:  f.length  || '19',
        }));
      }
    }, 2600);
  };

  const handleSubmit = () => {
    if (!form.species || !form.weight) {
      Alert.alert('Missing Info', 'Please fill in species and weight at minimum.');
      return;
    }
    if (aiState === AI_STATES.idle && !photoUploaded) {
      Alert.alert('Photo Required', 'Please upload a catch photo for verification.');
      return;
    }
    const pts = calcPoints(parseFloat(form.weight) || 0, parseFloat(form.length) || 0);
    logCatch({
      species: form.species,
      weight: parseFloat(form.weight),
      length: parseFloat(form.length),
      bait: selectedBait,
      lake: form.lake || selectedLake?.name,
      notes: form.notes,
      icon: '🐟',
      pointsEarned: pts,
      aiConfidence: aiResult?.confidence || 0,
    });
    Alert.alert('🎉 Catch Logged!', `${form.species} — ${form.weight} lbs\n+${pts} points earned!\n\nYour party has been notified!`, [
      { text: 'View Feed', onPress: () => navigation.navigate('Feed') },
    ]);
    // Reset form
    setForm({ species: '', weight: '', length: '', lake: selectedLake?.name || '', notes: '' });
    setPhotoUploaded(false);
    setAiState(AI_STATES.idle);
    setAiResult(null);
    setSelectedBait('');
  };

  const scanTranslate = scanAnim.interpolate({ inputRange: [-1, 1], outputRange: [-4, 260] });

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Feed')}>
          <Text style={styles.backBtn}>← Feed</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Log Catch</Text>
        <View style={{ width: 60 }} />
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

        {/* Photo Upload */}
        <TouchableOpacity
          style={[styles.uploadZone, photoUploaded && styles.uploadZoneActive]}
          onPress={!photoUploaded ? handlePhotoUpload : undefined}
          activeOpacity={0.8}
        >
          {!photoUploaded ? (
            <>
              <Text style={styles.uploadIcon}>📸</Text>
              <Text style={styles.uploadTitle}>Tap to upload photo</Text>
              <Text style={styles.uploadSub}>AI will verify your catch automatically</Text>
            </>
          ) : (
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 56 }}>🐟</Text>
              <Text style={[styles.uploadTitle, { color: Colors.accent3 }]}>Photo uploaded!</Text>
              <Text style={styles.uploadSub}>📍 Location tagged: {selectedLake?.name || 'Detected'}</Text>
            </View>
          )}

          {/* Scan line overlay */}
          {aiState === AI_STATES.scanning && (
            <View style={styles.scanOverlay} pointerEvents="none">
              <Animated.View style={[styles.scanLine, { transform: [{ translateY: scanTranslate }] }]} />
            </View>
          )}
        </TouchableOpacity>

        {/* AI Status */}
        {aiState === AI_STATES.scanning && (
          <Animated.View style={[styles.aiStatus, styles.aiStatusPending, { transform: [{ scale: pulseAnim }] }]}>
            <Text style={styles.aiStatusIcon}>🤖</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.aiStatusTitle, { color: Colors.amber }]}>AI Analyzing Image...</Text>
              <Text style={styles.aiStatusSub}>Checking species · weight · authenticity · GPS</Text>
            </View>
          </Animated.View>
        )}

        {aiState === AI_STATES.verified && aiResult && (
          <View style={[styles.aiStatus, styles.aiStatusOk]}>
            <Text style={styles.aiStatusIcon}>✅</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.aiStatusTitle, { color: Colors.accent3 }]}>AI Verified — {aiResult.confidence}% confidence</Text>
              <Text style={styles.aiStatusSub}>Species matched · Authentic photo · GPS confirmed</Text>
            </View>
          </View>
        )}

        {aiState === AI_STATES.failed && aiResult && (
          <View style={[styles.aiStatus, styles.aiStatusFail]}>
            <Text style={styles.aiStatusIcon}>⚠️</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.aiStatusTitle, { color: Colors.amber }]}>Low Confidence — {aiResult.confidence}%</Text>
              <Text style={styles.aiStatusSub}>Sent for manual admin review. You may still submit.</Text>
            </View>
          </View>
        )}

        {/* Form */}
        <View style={styles.form}>
          <View style={styles.formRow}>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Species / Breed</Text>
              <TextInput style={styles.input} placeholder="e.g. Bass" placeholderTextColor={Colors.text3} value={form.species} onChangeText={v => setForm(f => ({ ...f, species: v }))} />
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Weight (lbs)</Text>
              <TextInput style={styles.input} placeholder="0.0" placeholderTextColor={Colors.text3} keyboardType="decimal-pad" value={form.weight} onChangeText={v => setForm(f => ({ ...f, weight: v }))} />
            </View>
          </View>

          <View style={styles.formRow}>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Length (in)</Text>
              <TextInput style={styles.input} placeholder="0" placeholderTextColor={Colors.text3} keyboardType="decimal-pad" value={form.length} onChangeText={v => setForm(f => ({ ...f, length: v }))} />
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Lake / Location</Text>
              <TextInput style={styles.input} placeholder="Lake name" placeholderTextColor={Colors.text3} value={form.lake} onChangeText={v => setForm(f => ({ ...f, lake: v }))} />
            </View>
          </View>

          {/* Bait selector */}
          <Text style={styles.label}>Bait Used</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.baitScroll}>
            {BAITS.map(b => (
              <TouchableOpacity
                key={b.id}
                style={[styles.baitChip, selectedBait === b.label && styles.baitChipActive]}
                onPress={() => setSelectedBait(b.label)}
              >
                <Text style={styles.baitIcon}>{b.icon}</Text>
                <Text style={[styles.baitLabel, selectedBait === b.label && { color: Colors.accent }]}>{b.label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Notes */}
          <Text style={[styles.label, { marginTop: 8 }]}>Notes</Text>
          <TextInput
            style={[styles.input, { height: 80, textAlignVertical: 'top', paddingTop: 10 }]}
            placeholder="Weather, depth, tips..."
            placeholderTextColor={Colors.text3}
            multiline
            value={form.notes}
            onChangeText={v => setForm(f => ({ ...f, notes: v }))}
          />

          {/* Info box */}
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>📍 Location auto-tagged from photo EXIF</Text>
            <Text style={styles.infoText}>🏷️ Verified stamp added to your catch card</Text>
            <Text style={styles.infoText}>⚡ Party notified instantly on submission</Text>
          </View>

          {/* Points preview */}
          {form.weight ? (
            <View style={styles.ptsPreview}>
              <Text style={styles.ptsPreviewText}>
                🪙 Estimated: +{calcPoints(parseFloat(form.weight) || 0, parseFloat(form.length) || 0)} pts
              </Text>
            </View>
          ) : null}

          <Button label="Submit Catch" onPress={handleSubmit} variant="primary" size="lg" style={styles.submitBtn} />
          <View style={{ height: 20 }} />
        </View>
      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: Colors.border, backgroundColor: Colors.bg2 },
  backBtn: { fontFamily: Fonts.bold, fontSize: 14, color: Colors.accent },
  headerTitle: { fontFamily: Fonts.extrabold, fontSize: 16, color: Colors.text },
  scroll: { padding: 16 },

  uploadZone: { borderWidth: 2, borderColor: Colors.border2, borderStyle: 'dashed', borderRadius: Radius.xl, padding: 32, alignItems: 'center', marginBottom: 14, backgroundColor: Colors.bg3, minHeight: 160, justifyContent: 'center', overflow: 'hidden', position: 'relative' },
  uploadZoneActive: { borderStyle: 'solid', borderColor: Colors.accent3 },
  uploadIcon: { fontSize: 40, marginBottom: 8 },
  uploadTitle: { fontFamily: Fonts.extrabold, fontSize: 16, color: Colors.text, marginBottom: 4 },
  uploadSub: { fontFamily: Fonts.regular, fontSize: 13, color: Colors.text3 },

  scanOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden' },
  scanLine: { height: 2, backgroundColor: Colors.accent3, width: '100%', opacity: 0.8 },

  aiStatus: { flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 12, padding: 12, borderWidth: 1, marginBottom: 14 },
  aiStatusPending: { backgroundColor: Colors.warnBg, borderColor: Colors.amber + '50' },
  aiStatusOk:      { backgroundColor: Colors.okBg,   borderColor: Colors.accent3 + '50' },
  aiStatusFail:    { backgroundColor: Colors.warnBg,  borderColor: Colors.amber + '50' },
  aiStatusIcon: { fontSize: 22 },
  aiStatusTitle: { fontFamily: Fonts.extrabold, fontSize: 13, marginBottom: 2 },
  aiStatusSub: { fontFamily: Fonts.regular, fontSize: 11, color: Colors.text2 },

  form: {},
  formRow: { flexDirection: 'row', gap: 10, marginBottom: 4 },
  formGroup: { flex: 1, marginBottom: 12 },
  label: { fontFamily: Fonts.bold, fontSize: 11, color: Colors.text2, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6 },
  input: { backgroundColor: Colors.card2, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.md, paddingHorizontal: 12, paddingVertical: 10, color: Colors.text, fontFamily: Fonts.regular, fontSize: 14 },

  baitScroll: { marginBottom: 14 },
  baitChip: { backgroundColor: Colors.bg3, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, marginRight: 8, flexDirection: 'row', alignItems: 'center', gap: 5, borderWidth: 1, borderColor: Colors.border },
  baitChipActive: { borderColor: Colors.accent, backgroundColor: Colors.accent + '15' },
  baitIcon: { fontSize: 16 },
  baitLabel: { fontFamily: Fonts.bold, fontSize: 12, color: Colors.text2 },

  infoBox: { backgroundColor: Colors.bg3, borderRadius: 10, padding: 10, borderWidth: 1, borderColor: Colors.border, marginBottom: 12, gap: 4 },
  infoText: { fontFamily: Fonts.semibold, fontSize: 12, color: Colors.text2 },

  ptsPreview: { backgroundColor: Colors.goldBg, borderRadius: 10, padding: 10, alignItems: 'center', marginBottom: 14, borderWidth: 1, borderColor: Colors.gold + '40' },
  ptsPreviewText: { fontFamily: Fonts.extrabold, fontSize: 15, color: Colors.gold },

  submitBtn: { width: '100%', marginTop: 4 },
});
