# Acristo Terms

A modern Next.js website for displaying Terms and Conditions and Privacy Policy pages with a sleek, professional design.

## Color Scheme

- **Primary Color**: `#1B1B1A` (Dark charcoal)
- **Secondary Color**: `#FFFFFF` (White)
- **Tertiary Color**: `#AF4510` (Burnt orange)

## Features

- ✨ Modern, responsive design
- 🎨 Custom color scheme
- 📱 Mobile-friendly navigation
- 🔒 Privacy Policy page
- 📋 Terms & Conditions page
- ⚡ Built with Next.js 16 and Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
Acristo-Terms/
├── app/
│   ├── layout.tsx          # Root layout with navigation
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles and color variables
│   ├── terms/
│   │   └── page.tsx        # Terms & Conditions page
│   └── privacy/
│       └── page.tsx        # Privacy Policy page
├── public/                 # Static assets
└── package.json
```

## Pages

### Home Page (`/`)
Landing page with links to Terms & Conditions and Privacy Policy

### Terms & Conditions (`/terms`)
Comprehensive terms and conditions page with placeholder content

### Privacy Policy (`/privacy`)
Detailed privacy policy page with placeholder content

## Customization

### Colors

The color scheme is defined in `app/globals.css`:

```css
:root {
  --color-primary: #1B1B1A;
  --color-secondary: #FFFFFF;
  --color-tertiary: #AF4510;
}
```

### Content

You can edit the content of the Terms & Conditions and Privacy Policy pages by modifying:
- `app/terms/page.tsx`
- `app/privacy/page.tsx`

## Build for Production

```bash
npm run build
npm start
```

## Technologies Used

- [Next.js 16](https://nextjs.org/)
- [React 19](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)

## License

This project is open source and available under the MIT License.
