# NeonAuth - Futuristic Identity Interface

A high-performance, immersive Sign-In/Sign-Up authentication interface built with **React** and **Tailwind CSS**. This project focuses on "AAA" game-like UI aesthetics, featuring cyberpunk themes, procedural animations, and interactive feedback.

## 🚀 Features

- **Immersive Visuals**:
  - **Particle Background**: A custom HTML5 Canvas particle system with connection drawing logic.
  - **Holographic Tilt**: 3D perspective tilt effect on the main card based on mouse position.
  - **Glitch Typography**: CSS-based text fragmentation and RGB shift effects on hover.
  - **Neon Glows**: Breathing lighting effects on inputs and active elements.

- **Interactive UI**:
  - **Smooth Transitions**: Seamless state switching between Login and Register modes using CSS transforms.
  - **Dynamic Validation**: Real-time form validation with visual cues (shake animations, neon colors).
  - **Password Strength**: Visual meter checking for length, complexity, and patterns.
  - **Toast Notifications**: Custom animated alert system for success/error feedback.

- **Thematic Elements**:
  - Cyberpunk-inspired copy (e.g., "Neural Address", "Access Key").
  - "Glassmorphism" UI with backdrop blurs.
  - Custom fonts: **Orbitron** (Headings) and **Rajdhani** (Body).

## 🛠️ Tech Stack

- **Framework**: React 19
- **Styling**: Tailwind CSS (with custom animations and keyframes)
- **Icons**: Lucide React
- **Language**: TypeScript

## 📂 Project Structure

- `components/`: Reusable UI elements (Inputs, Modals, Effects).
- `utils/`: Utility functions (Audio engine - *currently disabled*).
- `App.tsx`: Main application logic and layout.
- `index.html`: Entry point with global styles and font imports.

## 🎨 Customization

The design relies heavily on Tailwind's configuration in `index.html`. You can adjust the `neon` color palette in the `tailwind.config` script tag to change the theme (e.g., from Cyan/Purple to Red/Gold).

```javascript
colors: {
  neon: {
    cyan: '#00f3ff', // Primary accent
    pink: '#ff00ff', // Secondary accent
    purple: '#bc13fe', // Tertiary accent
    dark: '#050510'   // Background
  }
}
```
