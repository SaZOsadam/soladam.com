# soladam.com - Personal Portfolio

Personal portfolio website for Sarah Oladiran showcasing web development, hardware tinkering, and AI/ML learning journey.

## 🎨 Design System

- **Primary Color:** #FFFFFF (White)
- **Secondary Color:** #cb6ce6 (Brand Purple)
- **Accent Color:** #F2F2F2 (Soft Grey)
- **Highlight Color:** #18df06 (Bright Green)

## 🚀 Tech Stack

- **Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Fonts:** Inter, Poppins, JetBrains Mono

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
soladam-portfolio/
├── src/
│   ├── components/       # Reusable components
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Navigation.jsx
│   │   └── Footer.jsx
│   ├── sections/         # Page sections
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Journey.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎯 Features

- **Responsive Design:** Mobile-first approach, works on all devices
- **Modern UI:** Clean, professional design with smooth animations
- **Interactive Components:** Project modals, contact form, navigation
- **Performance Optimized:** Fast loading with Vite
- **Accessible:** Semantic HTML and ARIA labels

## 📄 Sections

1. **Hero** - Introduction with call-to-action
2. **About** - Personal story and journey
3. **Skills** - Technical skills across development, hardware, and design
4. **Projects** - Portfolio of completed projects
5. **Journey** - Timeline of learning and growth
6. **Contact** - Multiple ways to connect

## 🔧 Customization

### Update Personal Information

- Edit contact details in `src/sections/Contact.jsx`
- Update social links in `src/components/Footer.jsx`
- Modify project details in `src/sections/Projects.jsx`

### Change Colors

Edit `tailwind.config.js`:

```js
colors: {
  primary: '#FFFFFF',
  secondary: '#cb6ce6',
  accent: '#F2F2F2',
  highlight: '#18df06',
}
```

## 📝 License

© 2025 Sarah Oladiran. All rights reserved.

## 🌐 Deployment

This site can be deployed to:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

Build command: `npm run build`  
Output directory: `dist`
