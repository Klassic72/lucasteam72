# 🎣 MyFish — React Native Mobile App

A full-featured social fishing app built with **Expo + React Native**.

---

## Project Structure

```
myfish/
├── App.jsx                          ← Root app with navigation
├── package.json
├── src/
│   ├── theme.js                     ← Colors, fonts, spacing tokens
│   ├── context/
│   │   └── AppContext.jsx           ← Global state (user, catches, party)
│   ├── data/
│   │   └── mockData.js              ← Sample data, shop items, point packages
│   ├── components/
│   │   ├── UI.jsx                   ← Shared UI (Avatar, Button, Badge, etc.)
│   │   ├── CatchCard.jsx            ← Feed catch card component
│   │   └── CatchNotifPopup.jsx      ← Party catch notification popup
│   └── screens/
│       ├── FeedScreen.jsx           ← Home feed + lake selector + party widget
│       ├── LogCatchScreen.jsx       ← Log a catch with AI verification
│       ├── ProfileScreen.jsx        ← Profile + character customization
│       ├── ShopScreen.jsx           ← Item shop + points packages
│       ├── PartyAndNotificationsScreen.jsx  ← Party management + notifications
│       └── AdminScreen.jsx          ← Admin login + full moderation dashboard
```

---

## Quick Start

### 1. Install Expo CLI
```bash
npm install -g expo-cli
# or
npx expo --version
```

### 2. Install dependencies
```bash
cd myfish
npm install
```

### 3. Start the app
```bash
npx expo start
```
- Press **i** for iOS simulator
- Press **a** for Android emulator
- Scan the QR code with **Expo Go** app on your phone

---

## Features

### 🐟 Feed
- Lake-based catch feed (switch lakes from the banner)
- Live angler count per lake with mini map
- Party widget with live member status
- Catch cards with AI verification badges, GPS stamps, bait info
- React with 🔥 🏆 💬

### 📸 Log Catch
- Photo upload with animated AI scan
- Auto-fills species/weight/length from AI detection
- Bait selector (8 types)
- GPS auto-tag, notes field
- Points preview before submit
- Party gets notified instantly on submit

### 🎮 Character / Profile
- Animated character stage with bobbing + pet wag
- 8 equipment slots: Hat, Rod, Outfit, Pet, Boat, Banner, Dance, Tackle Box
- Profile stats, catch history, friends list

### 🛒 Shop
- 8 categories × 8 items = 64 unique items
- Point packages: $1.99 – $19.99
- Buy & equip flow with balance check

### ⚡ Party System
- Create/join parties
- See member status (online / fishing / away)
- Today's party catches with points
- Party catch notification popup (animated character, equipped items, dance, pet)

### 🔒 Admin Panel
- Login: admin / myfish2025
- Overview stats + activity feed
- User management (view, ban, warn, unban)
- User detail modal (status, catches, risk level, ban history)
- AI catch verification queue (approve / reject with confidence bars)
- Reports management (resolve, investigate)
- Active bans log with unban action

---

## Connecting to Real Backend

Replace mock data in `src/data/mockData.js` and `src/context/AppContext.jsx` with real API calls:

```js
// Example: fetch catches from your Node.js backend
const res = await fetch('https://api.myfish.app/catches?lake=lake-erie');
const data = await res.json();
```

See `myfish-backend.md` for the full Node.js + Prisma + Anthropic AI backend spec.

---

## AI Verification (Real Integration)

In `LogCatchScreen.jsx`, replace `simulateAI()` with a real call:

```js
const verifyWithAI = async (imageBase64, formData) => {
  const res = await fetch('https://api.myfish.app/catches/verify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${userToken}` },
    body: JSON.stringify({ image: imageBase64, ...formData }),
  });
  return res.json(); // { verified, confidence, species, flag }
};
```

The backend calls Claude's vision API and returns structured JSON.

---

## Push Notifications

Replace the mock notification popup with **Expo Notifications** + **Firebase FCM**:

```js
import * as Notifications from 'expo-notifications';

// Register device token
const token = await Notifications.getExpoPushTokenAsync();
// Send to backend to store against user

// Handle incoming notification
Notifications.addNotificationReceivedListener(notif => {
  if (notif.request.content.data.type === 'PARTY_CATCH') {
    showCatchPopup(notif.request.content.data);
  }
});
```
