# Stepverse
if (Test-Path ".\stepverse\package.json") { Set-Location .\stepverse }

$readme = @'
# STEPVERSE

> **"Your world moves when you do."**  
> *Every step matters. Every person belongs. Every journey is an adventure.*

STEPVERSE is a modern, inclusive, and interactive step-counting & virtual adventure web application built with **React, TypeScript, Tailwind CSS, and Vite**. Designed for **all age groups**—children, teenagers, adults, and senior citizens—every real-world step fuels a living virtual world, grows virtual pets, stamps a global travel passport, and connects families together.

---

## Key Features

### 1. Personalised Onboarding & Age-Adaptive Experience
- **4-step onboarding** introducing the STEPVERSE concept, preferred language, age group, activity comfort level, daily step goal, notifications, and accessibility quick-toggles.
- **Multi-language UI:** Switch seamlessly between **English**, **हिन्दी (Hindi)**, and **ગુજરાતી (Gujarati)**.
- **Age-Adaptive Safeguards:** Supports **Child** (parent-managed account mode with public leaderboards disabled & privacy protections), **Teenager**, **Adult**, and **Senior Citizen** modes.

### 2. Step Tracking & Integration Architecture
- **Browser Interactive Demo Mode (Clearly Labelled):** Simulated walk boosts (`+50`, `+250`, `+1,000`), custom step logging, and an **Auto-Walk Demo** toggle for desktop browser testing.
- **Mobile Browser Motion Sensor:** Optional `DeviceMotionEvent` accelerometer listener (including iOS permission support) protected by `StepDeduplicator` to prevent duplicate counting.
- **Native-Ready Adapters:** Clean `IStepProvider` architecture in `src/services/stepTrackingService.ts` prepared for **Android Health Connect** (`HealthConnectAdapter`) and **Apple HealthKit** (`HealthKitAdapter`).
- **Activity History:** Interactive Daily / Weekly / Monthly bar charts, personal records, distance, estimated calories, and active minutes.

### 3. Signature Feature: Living World (6 Interactive Worlds)
Every step generates **World Energy** to grow and discover forests, cottages, waterfalls, gardens, castles, and islands across **6 unique worlds**:
1. **Forest Kingdom**
2. **Ocean Paradise**
3. **Snow Valley**
4. **Magical Mountains**
5. **Space Adventure**
6. **Fantasy City**

*STEPVERSE never punishes missed walking days—your worlds and discoveries are permanent.*

### 4. Virtual Pet Centre
- Collect and care for companions across **6 categories**: Cats, Dogs, Pandas, Dragons, Magical Birds, and Fantasy Creatures.
- Hatch **Mystery Eggs** by walking, feed treats to raise happiness, rename companions, equip outfits/accessories, and evolve pets through **3 stages**.

### 5. Mystery Treasure Rewards & Adaptive Daily Missions
- Open **3 Treasure Chest tiers** (*Meadow*, *Starlight*, *Cosmic*) with chest-shake animations to unlock avatar outfits, pet accessories, world decor, collectible cards, and themes.
- **Adaptive Daily Missions** automatically scale to your personal activity level and daily step goal.

### 6. Virtual Travel Passport (7 Destinations)
Walk toward virtual journeys across **India, Japan, Paris, Switzerland, Italy, Australia, and Egypt**—complete with custom SVG illustrations, educational facts, passport stamps, collectible cards, and coin rewards.

### 7. Family & Community — Walk Together, Even Apart
- Add friends and family members, send celebratory cheers, and join **Shared Family Expeditions** where members in different cities contribute steps toward one shared virtual island.
- **Privacy First:** Never exposes GPS routes or children's locations publicly.

### 8. AI Walking Companion (Astra) & Monthly Walking Story
- **Astra (AI Walking Companion):** Analyzes your step trends, active world, pet status, and goals to give friendly motivation. Supports an optional backend proxy (`VITE_AI_API_URL`) with a complete local fallback and explicit non-medical disclaimer.
- **Monthly Walking Story:** Generates a monthly summary report with **one-click PNG Summary Card download**, copy-to-clipboard, and Web Share support.

### 9. Accessibility & Personalisation
- **Light Mode & Dark Mode**
- **Text Scaling:** Standard, Large, Extra Large
- **Inclusive Toggles:** Large Tap Targets, High Contrast Mode, Reduced Motion, Simple Navigation Mode, Screen Reader ARIA Live Hints, and **Voice Guidance** (Web Speech API).

---

## All 20 Implemented Screens

| # | Screen | # | Screen |
|---|--------|---|--------|
| 1 | Splash Screen | 11 | Mystery Rewards |
| 2 | Onboarding | 12 | Travel Passport |
| 3 | Login | 13 | Daily Missions |
| 4 | Registration | 14 | Community |
| 5 | Home Dashboard | 15 | Family Challenges |
| 6 | Step Tracking | 16 | AI Walking Companion |
| 7 | Activity History | 17 | Monthly Walking Story |
| 8 | Living World | 18 | User Profile |
| 9 | World Exploration | 19 | Settings |
| 10 | Virtual Pet Centre | 20 | Accessibility Settings |

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **Styling:** Tailwind CSS (8-point spacing, pastel palette, light/dark themes)
- **Icons & Graphics:** `lucide-react` + custom inline SVGs (brand logo, pets, avatars, world scenes, travel destinations)
- **Persistence:** Browser `localStorage` (`stepverse_app_state_v1`)

---

## Getting Started Locally

    git clone https://github.com/Fairy23-source/stepverse.git
    cd stepverse
    npm install
    npm run dev

Build for production:

    npm run build

### Optional AI Companion Backend Configuration
To connect Astra to your own server-side AI proxy without exposing API keys in the frontend, create a `.env` file:

    VITE_AI_API_URL=https://your-backend-proxy.example.com/api/companion

When `VITE_AI_API_URL` is not configured, Astra automatically uses the built-in local companion engine.

---

## Project Structure

    src/
    ├── components/       # Custom SVG logo, pet/destination illustrations, navigation
    ├── context/          # AppContext with persistent localStorage state & celebrations
    ├── data/             # i18n (en/hi/gu) & seedData for worlds, pets, destinations
    ├── screens/          # All 20 interactive application screens
    ├── services/         # Step tracking adapters, AI companion, voice guidance
    ├── types/            # Domain & database-ready TypeScript interfaces
    ├── App.tsx           # Root shell, theme/accessibility sync & error boundary
    └── main.tsx          # React entry point

---

## License

This project is open-source and available under the MIT License.
'@

$utf8NoBom = New-Object System.Text.UTF8Encoding $false
[System.IO.File]::WriteAllText((Join-Path $PWD.Path "README.md"), $readme, $utf8NoBom)

Get-ChildItem -Exclude node_modules,dist,.git | Compress-Archive -DestinationPath ..\stepverse.zip -Force
git add README.md
git commit -m "Add complete STEPVERSE README.md"
git push
