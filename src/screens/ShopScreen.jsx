import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  SafeAreaView, Alert, Modal, Pressable,
} from 'react-native';
import { Colors, Fonts, Radius } from '../theme';
import { useApp } from '../context/AppContext';
import { Button, PointsBadge } from '../components/UI';
import { SHOP_ITEMS, POINTS_PACKAGES } from '../data/mockData';

const SHOP_TABS = [
  { key: 'hats',    icon: '🎩', label: 'Hats' },
  { key: 'rods',    icon: '🎣', label: 'Rods' },
  { key: 'outfits', icon: '👕', label: 'Outfits' },
  { key: 'pets',    icon: '🐾', label: 'Pets' },
  { key: 'boats',   icon: '⛵', label: 'Boats' },
  { key: 'banners', icon: '🎆', label: 'Banners' },
  { key: 'dances',  icon: '🕺', label: 'Dances' },
  { key: 'tackle',  icon: '🧰', label: 'Tackle' },
];

const CAT_TO_SLOT = {
  hats: 'hat', rods: 'rod', outfits: 'outfit',
  pets: 'pet', boats: 'boat', banners: 'banner',
  dances: 'dance', tackle: 'tackle',
};

export default function ShopScreen({ route }) {
  const { user, buyItem } = useApp();
  const initTab = route?.params?.tab ? SHOP_TABS.findIndex(t => CAT_TO_SLOT[t.key] === route.params.tab) : 0;
  const [activeTab, setActiveTab] = useState(initTab >= 0 ? initTab : 0);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showPackages, setShowPackages] = useState(false);

  const currentTab = SHOP_TABS[activeTab];
  const items = SHOP_ITEMS[currentTab.key] || [];

  const handleBuy = () => {
    if (!selectedItem) return;
    if (user.points < selectedItem.pts) {
      Alert.alert('Not enough points!', `You need ${selectedItem.pts - user.points} more points.`, [
        { text: 'Buy Points', onPress: () => { setSelectedItem(null); setShowPackages(true); } },
        { text: 'Cancel', style: 'cancel' },
      ]);
      return;
    }
    const slot = CAT_TO_SLOT[currentTab.key];
    buyItem(selectedItem, slot);
    setSelectedItem(null);
    Alert.alert('✅ Equipped!', `${selectedItem.name} is now equipped!`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.logo}>My<Text style={{ color: Colors.accent2 }}>Fish</Text> <Text style={styles.headerSub}>Shop</Text></Text>
        <PointsBadge points={user.points} />
      </View>

      {/* Points packages banner */}
      <TouchableOpacity style={styles.pkgBanner} onPress={() => setShowPackages(v => !v)} activeOpacity={0.8}>
        <Text style={styles.pkgBannerIcon}>💎</Text>
        <Text style={styles.pkgBannerText}>Buy Points Packages</Text>
        <Text style={styles.pkgBannerArrow}>{showPackages ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      {showPackages && (
        <View style={styles.pkgList}>
          {POINTS_PACKAGES.map(pkg => (
            <TouchableOpacity
              key={pkg.id}
              style={[styles.pkgCard, pkg.featured && styles.pkgCardFeatured]}
              onPress={() => Alert.alert('Buy Points', `Purchase ${pkg.pts.toLocaleString()}${pkg.bonus ? ` +${pkg.bonus} bonus` : ''} pts for ${pkg.price}?`)}
              activeOpacity={0.8}
            >
              {pkg.featured && <View style={styles.pkgFeaturedTag}><Text style={styles.pkgFeaturedTagText}>BEST VALUE</Text></View>}
              <View>
                <Text style={styles.pkgPts}>{pkg.pts.toLocaleString()} pts</Text>
                {pkg.bonus > 0 && <Text style={styles.pkgBonus}>+{pkg.bonus.toLocaleString()} BONUS!</Text>}
                <Text style={styles.pkgLabel}>{pkg.label}</Text>
              </View>
              <Button label={pkg.price} onPress={() => {}} variant="gold" size="sm" />
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Category tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsScroll} contentContainerStyle={styles.tabsInner}>
        {SHOP_TABS.map((t, i) => (
          <TouchableOpacity
            key={t.key}
            style={[styles.shopTab, activeTab === i && styles.shopTabActive]}
            onPress={() => setActiveTab(i)}
          >
            <Text style={styles.shopTabIcon}>{t.icon}</Text>
            <Text style={[styles.shopTabLabel, activeTab === i && { color: Colors.accent }]}>{t.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Items grid */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.itemsGrid}>
        {items.map((item, i) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.shopItem, item.popular && styles.shopItemPopular]}
            onPress={() => setSelectedItem(item)}
            activeOpacity={0.8}
          >
            {item.popular && (
              <View style={styles.popularBadge}>
                <Text style={styles.popularBadgeText}>POPULAR</Text>
              </View>
            )}
            <Text style={styles.shopItemIcon}>{item.icon}</Text>
            <Text style={styles.shopItemName} numberOfLines={1}>{item.name}</Text>
            <Text style={styles.shopItemDesc} numberOfLines={1}>{item.desc}</Text>
            <View style={styles.shopItemPts}>
              <Text style={styles.shopItemPtsText}>🪙 {item.pts.toLocaleString()}</Text>
            </View>
          </TouchableOpacity>
        ))}
        <View style={{ height: 20 }} />
      </ScrollView>

      {/* Item detail modal */}
      <Modal visible={!!selectedItem} transparent animationType="slide" onRequestClose={() => setSelectedItem(null)}>
        <Pressable style={styles.modalOverlay} onPress={() => setSelectedItem(null)}>
          <Pressable style={styles.modal} onPress={() => {}}>
            <TouchableOpacity style={styles.modalClose} onPress={() => setSelectedItem(null)}>
              <Text style={{ color: Colors.text2, fontSize: 16 }}>✕</Text>
            </TouchableOpacity>
            {selectedItem && (
              <>
                <Text style={styles.modalIcon}>{selectedItem.icon}</Text>
                <Text style={styles.modalName}>{selectedItem.name}</Text>
                <Text style={styles.modalDesc}>{selectedItem.desc}</Text>
                <Text style={styles.modalPts}>🪙 {selectedItem.pts.toLocaleString()} pts</Text>
                <View style={styles.modalBalance}>
                  <Text style={styles.modalBalanceText}>Your balance: </Text>
                  <Text style={[styles.modalBalanceText, { color: user.points >= selectedItem.pts ? Colors.accent3 : Colors.red }]}>
                    🪙 {user.points.toLocaleString()} pts
                  </Text>
                </View>
                <View style={styles.modalActions}>
                  <Button label="Cancel" onPress={() => setSelectedItem(null)} variant="ghost" size="md" style={{ flex: 1 }} />
                  <Button
                    label={user.points >= selectedItem.pts ? `Buy & Equip` : 'Need More Points'}
                    onPress={handleBuy}
                    variant={user.points >= selectedItem.pts ? 'gold' : 'danger'}
                    size="md"
                    style={{ flex: 2 }}
                  />
                </View>
              </>
            )}
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.border, backgroundColor: Colors.bg2 },
  logo: { fontFamily: Fonts.display, fontSize: 24, color: Colors.accent, letterSpacing: 1 },
  headerSub: { fontFamily: Fonts.extrabold, fontSize: 16, color: Colors.text2, letterSpacing: 0 },

  pkgBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.goldBg, paddingHorizontal: 16, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: Colors.gold + '30', gap: 8 },
  pkgBannerIcon: { fontSize: 18 },
  pkgBannerText: { flex: 1, fontFamily: Fonts.bold, fontSize: 13, color: Colors.gold },
  pkgBannerArrow: { fontFamily: Fonts.bold, fontSize: 12, color: Colors.gold },

  pkgList: { backgroundColor: Colors.bg2, paddingHorizontal: 12, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: Colors.border, gap: 8 },
  pkgCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: Colors.card, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, padding: 12, position: 'relative', overflow: 'hidden' },
  pkgCardFeatured: { borderColor: Colors.gold + '70', backgroundColor: '#1a1400' },
  pkgFeaturedTag: { position: 'absolute', top: 0, right: 0, backgroundColor: Colors.gold, paddingHorizontal: 8, paddingVertical: 2, borderBottomLeftRadius: 8 },
  pkgFeaturedTagText: { fontFamily: Fonts.black, fontSize: 8, color: '#000' },
  pkgPts: { fontFamily: Fonts.display, fontSize: 22, color: Colors.gold, letterSpacing: 1 },
  pkgBonus: { fontFamily: Fonts.bold, fontSize: 11, color: Colors.accent3 },
  pkgLabel: { fontFamily: Fonts.regular, fontSize: 11, color: Colors.text3 },

  tabsScroll: { maxHeight: 64, borderBottomWidth: 1, borderBottomColor: Colors.border, backgroundColor: Colors.bg2 },
  tabsInner: { paddingHorizontal: 8, paddingVertical: 8, gap: 6, flexDirection: 'row' },
  shopTab: { alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: Radius.full, borderWidth: 1, borderColor: Colors.border, backgroundColor: Colors.card, gap: 2 },
  shopTabActive: { borderColor: Colors.accent, backgroundColor: Colors.accent + '15' },
  shopTabIcon: { fontSize: 16 },
  shopTabLabel: { fontFamily: Fonts.bold, fontSize: 10, color: Colors.text3 },

  itemsGrid: { flexDirection: 'row', flexWrap: 'wrap', padding: 10, gap: 10 },
  shopItem: { width: '47%', backgroundColor: Colors.card, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.border, padding: 12, alignItems: 'center', position: 'relative', overflow: 'hidden' },
  shopItemPopular: { borderColor: Colors.gold + '60' },
  popularBadge: { position: 'absolute', top: 0, left: 0, right: 0, backgroundColor: Colors.gold + '20', paddingVertical: 3, alignItems: 'center' },
  popularBadgeText: { fontFamily: Fonts.black, fontSize: 8, color: Colors.gold, letterSpacing: 0.5 },
  shopItemIcon: { fontSize: 36, marginTop: 14, marginBottom: 6 },
  shopItemName: { fontFamily: Fonts.extrabold, fontSize: 13, color: Colors.text, marginBottom: 2, textAlign: 'center' },
  shopItemDesc: { fontFamily: Fonts.regular, fontSize: 11, color: Colors.text3, marginBottom: 8, textAlign: 'center' },
  shopItemPts: { backgroundColor: Colors.goldBg, borderRadius: Radius.full, paddingHorizontal: 10, paddingVertical: 4, borderWidth: 1, borderColor: Colors.gold + '40' },
  shopItemPtsText: { fontFamily: Fonts.extrabold, fontSize: 12, color: Colors.gold },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.85)', justifyContent: 'flex-end' },
  modal: { backgroundColor: Colors.bg2, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, borderTopWidth: 1, borderColor: Colors.border2, alignItems: 'center' },
  modalClose: { position: 'absolute', top: 16, right: 20, padding: 6 },
  modalIcon: { fontSize: 72, marginBottom: 8 },
  modalName: { fontFamily: Fonts.display, fontSize: 28, color: Colors.accent, letterSpacing: 1, marginBottom: 4 },
  modalDesc: { fontFamily: Fonts.regular, fontSize: 14, color: Colors.text2, marginBottom: 10 },
  modalPts: { fontFamily: Fonts.black, fontSize: 24, color: Colors.gold, marginBottom: 6 },
  modalBalance: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  modalBalanceText: { fontFamily: Fonts.semibold, fontSize: 13, color: Colors.text2 },
  modalActions: { flexDirection: 'row', gap: 10, width: '100%' },
});
