# Cognify - Brain-Computer Interface Website

A modern, animated website for Cognify, showcasing hands-free assistive technology designed to empower individuals with mobility impairments through brain-computer interfaces.

## 🚀 Features

- **Modern Design**: Clean, futuristic interface with smooth animations
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Interactive Elements**: Animated logo, particle effects, and smooth transitions
- **Single-Page Application**: Seamless scrolling experience with anchor navigation
- **Animated Background**: Custom bubble animation system
- **Accessibility**: Designed with accessibility in mind

## 🛠️ Tech Stack

- **Framework**: Next.js 15.3.5
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber
- **Icons**: Heroicons
- **Deployment**: GitHub Pages, as a static export (see [Deploy](#deploy))

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (version 18.17 or higher)
- **npm** (comes with Node.js) or **yarn**

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/cognify.git
cd cognify
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Run the Development Server

```bash
npm run dev
# or
yarn dev
```

## Deploy

`npm run build` writes a static copy of the site to `out/`. `.github/workflows/deploy.yml` builds and publishes it to GitHub Pages on every push to `main`. In the repository's Settings, under Pages, the source must be set to "GitHub Actions".

On `<user>.github.io/<repo>/` the workflow passes the `/<repo>` prefix to the build through `NEXT_PUBLIC_BASE_PATH`. With a custom domain the prefix is empty and nothing else changes.

## Contact form

The site has no server, so the form on `/contact` opens the visitor's email app with the message filled in. The receiving address is `INBOX` at the top of `src/app/contact/page.tsx`.
