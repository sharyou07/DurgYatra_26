# 🚩 DurgYatra — Trails · Forts · Community

> A modern digital platform for discovering Indian forts and trekking trails, tracking treks with GPS simulation, community discoveries with admin approval workflows, state-based trekking communities, real-time simulated chat, social feeds, and explorer badges.

---

## 🏔️ Architecture Overview

The DurgYatra frontend is designed with a **strict service abstraction layer** that decouples UI components from data sources. Currently, all data operations route through `src/services/`, resolving Promise-wrapped mock data (`src/data/`) and synchronizing with `localStorage`.

When connecting the real backend (**Node.js + Express.js + MongoDB + Socket.IO + Cloudinary**), **no UI components need to be modified** — only the service methods need to replace local resolutions with `axios`/`fetch` calls to `/api/*`.

```
src/
├── types/                # TypeScript models (Fort, Route, Discovery, Trek, Post, User, etc.)
├── constants/            # States, categories, badges, and difficulty metadata
├── data/                 # Realistic Indian fort mock datasets (Rajgad, Torna, Sinhagad, etc.)
├── services/             # Backend-ready API service abstractions (fortService, trekService, etc.)
├── context/              # Lightweight React Context providers (Auth, Trek, Post, Discovery, Community)
├── layouts/              # MainLayout, AdminLayout
├── components/
│   ├── common/           # Navbar, MobileBottomNav, DifficultyBadge, StatCard, Avatar, Modal, Tabs, etc.
│   ├── fort/             # FortCard, RouteCard, RouteTimeline, FortMap, ReviewCard
│   ├── feed/             # FeedPostCard, CommentDrawer, ShareModal
│   ├── discovery/        # DiscoveryCard, DiscoveryPinPicker, AdminDiscoveryCard
│   ├── trek/             # ActiveTrekMap, TrekMetricsGrid, ElevationProfile, TrekShareCard
│   └── community/        # StateCommunityHeader, ChannelSidebar, ChatMessageList, ChatInput
└── pages/
    ├── LandingPage.tsx          (/)
    ├── LoginPage.tsx            (/login)
    ├── OnboardingPage.tsx       (/onboarding)
    ├── HomePage.tsx             (/home)
    ├── ExplorePage.tsx          (/explore)
    ├── FortDetailPage.tsx       (/fort/:id)
    ├── SuggestDiscoveryPage.tsx (/fort/:id/suggest)
    ├── CommunityPage.tsx        (/community)
    ├── ProfilePage.tsx          (/profile)
    ├── TrekStartPage.tsx        (/trek/start)
    ├── ActiveTrekPage.tsx       (/trek/active)
    ├── TrekSharePage.tsx        (/trek/share)
    ├── AdminDashboardPage.tsx   (/admin)
    └── AdminDiscoveriesPage.tsx (/admin/discoveries)
```

---

## 🚀 Key Implemented Flows

### 1. 🧭 Explorer Flow
- **Landing & Auth (`/`, `/login`)**: Explore brand highlights, authenticate via Google/Phone or 1-click Demo Persona.
- **State Onboarding (`/onboarding`)**: Choose state trekking community (Maharashtra, Karnataka, Tamil Nadu, Rajasthan, Uttarakhand).
- **Home Social Feed (`/home`)**: Live weather & trail advisory widget, trending forts carousel, Strava/Instagram feed with real-time like toggles, comment drawers, and sharing.
- **Explore Trails (`/explore`)**: Full-text search and filtering by difficulty (Easy, Moderate, Hard) and district; Toggle between responsive list grid and interactive Leaflet map.
- **Fort Intelligence (`/fort/:id`)**: Panoramic hero, 4 dynamic tabs (Routes, History & Overview, Reviews, Approved Community Adds), and interactive route checkpoints map.

### 2. 📍 Discovery Submission & Admin Moderation Workflow
1. Navigate to any Fort Detail page (e.g. `/fort/fort-rajgad`) and click **"Suggest a Discovery"**.
2. Select type (Waterfall, Alternate Path, Viewpoint, Water Source, Danger Zone).
3. Drop interactive GPS pin on the map to capture coordinates.
4. Upload photos, enter description, and submit -> Status is marked `PENDING REVIEW`.
5. Switch role to **"Super Admin"** via header switcher and navigate to `/admin/discoveries`.
6. Click **"Approve Discovery"** -> Status updates to `APPROVED` and the pin instantly goes live under the fort's public **"Community Discoveries"** tab!

### 3. ⏱️ Live GPS Trek Tracking Simulator
1. Navigate to `/trek/start` (pre-loaded with selected fort and route).
2. Review route distance, elevation gain, and complete the pre-trek safety checklist.
3. Click **"Start GPS Trek Tracking"** to enter the immersive full-screen cockpit (`/trek/active`).
4. Watch the live elapsed timer, real-time metrics (Distance, Speed, Elevation Gain, Steps, Pace, Calories), and animated breadcrumb trail on the topographic map.
5. Click **"Pause"** / **"Resume"**, then **"Finish Trek"** -> Navigates to `/trek/share`.
6. Add summit photos, review the auto-generated Strava summary card, and click **"Share to Community Feed"** -> Redirects to `/home` with your new trek post at the top of the feed!

### 4. 💬 State Community Hub & Real-time Simulated Chat
- View state membership count and active trekkers online.
- Switch channels: `#General Trekking`, `#Help & Trail Guides`, `#Food & Homestays`, `#Weekend Meetups`, `#Gear Swap`.
- Send messages with emojis and experience real-time simulated replies and typing indicators from local rangers.

### 5. 🏆 Trekker Profile & Badges
- Track lifetime distance (128.4 km), elevation gain (+8,420 m), and completed summits.
- Weekly trek activity graph visualization.
- Badges showcase (10 Forts Explorer, Waterfall Hunter, Peak Conqueror, Sahyadri Legend).
- Completed trek history gallery with interactive summaries.

---

## 🎭 Prototype Demo Mode Personas

Switch between personas at any time using the header dropdown or login buttons:
- **Explorer User**: `@rider_23` (Sharyou Kulkarni) — Browse, trek, share, submit discoveries, chat.
- **Fort Admin**: `Ranger Tanmay Joshi` — Moderate assigned fort corridor discoveries and broadcast trail advisories.
- **Super Admin**: `DurgYatra Council HQ` — Full access to admin overview, analytics, and moderation queues.

---

## 🛠️ How to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build for production bundle verification
npm run build
```

---

## 🔌 Future Backend Integration Contract

| Endpoint | Method | Service Function | Future Backend Implementation |
|---|---|---|---|
| `/api/forts` | GET | `fortService.getForts()` | Fetch all forts from MongoDB with filter query |
| `/api/forts/:id` | GET | `fortService.getFortById()` | Fetch single fort with route references |
| `/api/discoveries` | POST | `discoveryService.submitDiscovery()` | Create new discovery with Cloudinary image upload |
| `/api/discoveries/pending` | GET | `discoveryService.getPendingDiscoveries()` | Query moderation queue for admin review |
| `/api/discoveries/:id/approve` | PUT | `discoveryService.approveDiscovery()` | Approve and publish pin to public map |
| `/api/treks/start` | POST | `trekService.startTrek()` | Initialize GPS tracking session in DB |
| `/api/treks/:id/finish` | POST | `trekService.finishTrek()` | Save completed trek stats and breadcrumbs |
| `/api/posts` | GET / POST | `postService.getPosts()`, `createPost()` | Social feed posts with likes & comments |
| `/api/chat/:stateId/messages` | GET / POST | `communityService.getMessages()`, `sendMessage()` | Socket.IO real-time channel broadcasting |
