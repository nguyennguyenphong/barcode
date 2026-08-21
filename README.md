# Barcode & QR Studio

> An enterprise-grade, high-precision Barcode & QR Code Generator and Real-time Camera Scanner built with React, TypeScript, and Ant Design.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-61dafb.svg)](https://react.dev/)
[![Ant Design](https://img.shields.io/badge/Ant%20Design-Latest-1677ff.svg)](https://ant.design/)
[![Vite](https://img.shields.io/badge/Vite-6-646cff.svg)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 🌟 Key Features

### 📦 1. Barcode & QR Code Generator
* **GS1 International Supermarket Standard (EAN-13 / EAN-8 / UPC-A)**:
  * Automatic lead digit positioning outside the left margin.
  * 6-left / 6-right digit grouping with extended Guard Bars.
  * Automatic check-digit validation and computation.
* **Versatile Barcode Formats**: Supports `EAN-13`, `EAN-8`, `UPC-A`, `Code 128`, and `Code 39`.
* **Simplified QR Code Generation**: Clean, single-input field for raw text, URLs, or structured data.
* **Text Display & Toggle**: Optional tight text rendering underneath both Barcodes and QR Codes.
* **Strict High-Contrast Black & White Rendering**: Optimized for 100% readability across industrial scanners, supermarket POS systems, and mobile cameras.
* **Export Options**: One-click PNG image download (with composite text baked into the file), print layout, and instant settings reset.

### 📷 2. Real-Time Camera Scanner
* **Live Video Scanning**: Instant barcode and QR code decoding using camera feed with laser scan line animation.
* **Multi-Camera Support**: Seamless switching between front and rear cameras on mobile and desktop devices.
* **Audio & Haptic Feedback**: Plays a crisp audio beep sound and triggers device vibration on successful code detection.
* **Actionable Scan Results**: Quick actions based on decoded content (Open URL link, Send Email, Dial Phone Number).

### 🎨 3. UI & Architecture Highlights
* **Zero-Scroll Viewport Layout**: Engineered to fit 100% within a single viewport (`100vh`) with no browser page scrollbars.
* **100% Pure Ant Design**: Cohesive UI design system using Ant Design components (`Card`, `Form`, `Segmented`, `Slider`, `Switch`, `Tabs`, `Row`, `Col`).
* **Clean Enterprise Codebase**: Decoupled custom React hooks (`useAudioBeep`), type-safe TypeScript interfaces, and validation utilities.

---

## 🛠️ Tech Stack

* **Framework**: [React 18](https://react.dev/) + [Vite 6](https://vitejs.dev/)
* **Language**: [TypeScript](https://www.typescriptlang.org/)
* **UI Component Library**: [Ant Design](https://ant.design/) + [@ant-design/icons](https://ant.design/components/icon)
* **Rendering Libraries**:
  * `jsbarcode`: Barcode canvas rendering
  * `qrcode.react`: QR Code canvas rendering
* **Scanning Engine**: `html5-qrcode`

---

## 📂 Project Structure

```text
barcode/
├── src/
│   ├── components/
│   │   ├── Generator/
│   │   │   ├── BarcodeForm.tsx      # Barcode format options & data input
│   │   │   ├── CustomizeForm.tsx    # Styling sliders & text display toggles
│   │   │   ├── GeneratorTab.tsx     # Main layout for Generator tab
│   │   │   ├── PreviewCard.tsx      # Live preview canvas & PNG export/print
│   │   │   └── QRForm.tsx           # Simplified QR Code text input
│   │   └── Scanner/
│   │       ├── CameraScanner.tsx    # Live camera video stream & laser UI
│   │       ├── ScanResultCard.tsx   # Decoded result card & action buttons
│   │       └── ScannerTab.tsx       # Main layout for Scanner tab
│   ├── hooks/
│   │   └── useAudioBeep.ts          # Web Audio API sound & haptic feedback hook
│   ├── types/
│   │   └── index.ts                 # TypeScript interfaces (GeneratorConfig)
│   ├── utils/
│   │   ├── formatters.ts            # URL detection utility
│   │   └── validators.ts            # EAN/UPC/Code39 format validators
│   ├── App.tsx                      # App root with ConfigProvider & Tabs
│   ├── index.css                    # Pure CSS resets & scanner laser animation
│   └── main.tsx                     # Entrypoint
├── index.html                       # HTML template with SEO metadata
├── package.json
└── tsconfig.json
```

---

## 🚀 Quick Start

### Prerequisites
* **Node.js**: `v18.0.0` or higher
* **pnpm**: `v8.0.0` or higher (or `npm` / `yarn`)

### Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/barcode.git
   cd barcode
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Start the development server**:
   ```bash
   pnpm run dev
   ```
   Open your browser at `http://localhost:5173`.

4. **Build for production**:
   ```bash
   pnpm run build
   ```
   The production-ready static assets will be compiled into the `dist/` directory.

5. **Preview production build locally**:
   ```bash
   pnpm run preview
   ```

---

## 💻 Deployment

The compiled output in `./dist` is static and can be deployed to any hosting platform:

* **Vercel**: `vercel --prod`
* **Netlify**: Drag and drop the `dist` folder to Netlify App
* **Cloudflare Pages**: Point your build output to `dist`
* **Nginx / Apache**: Copy `./dist` contents to your web server web root (`/var/www/html`)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
