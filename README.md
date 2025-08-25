Supreme Group Website - Documentation
Project Overview
This is a Next.js website for Supreme Group, showcasing their comprehensive solutions for passenger and commercial vehicles. The site features interactive sections, smooth animations, and a responsive design.

Technology Stack
Framework: Next.js 14+ with App Router

Styling: Tailwind CSS

Animations: Framer Motion

Font: Geist (provided by Next.js)

Icons: Custom SVG icons

Images: Next.js Image optimization

Key Features & Functionality
1. Interactive Vehicle Showcase Section

Dual Category Support:

Passenger vehicles with 5 view options (Complete Body, Front, Cabin, Trunk, Exterior)

Commercial vehicles with 3 view options (Complete Body, Engine, Cabin)

Smooth Transitions: Animated transitions between vehicle views using Framer Motion

Interactive Controls: Play/pause button with circular progress indicator

Scroll-Triggered Navigation: Automatically switches between vehicle categories based on scroll position

2. Responsive Design
Mobile-First Approach: Fully responsive across all device sizes

Breakpoints:

xs: <475px (extra small devices)

sm: ≥640px (small devices)

md: ≥768px (tablets)

lg: ≥1024px (desktops)

xl: ≥1280px (large desktops)

3. Animation System
Smooth Scroll Effects: Parallax-like scrolling animations

Tab Transitions: Animated transitions between content sections

Image Animations: Continuous slow rotation effect on vehicle images

Progress Indicators: Visual feedback for interactive elements

4. Footer Section
Comprehensive Navigation: Organized link sections for Applications, Company, More, and Social Media

Responsive Layout: Adapts to different screen sizes with adjusted grid layouts

Brand Elements: Supreme Group logo with transparent watermark background

Contact Information: Company address and copyright details

Project Structure
text
src/
├── app/
│   ├── page.tsx              # Main homepage component
│   ├── layout.tsx            # Root layout with metadata
│   └── globals.css           # Global styles and Tailwind imports
├── assets/                   # Image and icon assets
│   ├── Passenger Alpha 1.jpg
│   ├── Front.jpg
│   ├── Cabin.jpg
│   ├── Trunk.jpg
│   ├── Exterior.jpg
│   ├── Commercial 3.jpg
│   ├── Passenger Alpha 1.png
│   ├── FrontIcon.png
│   ├── TrunkIcon.png
│   ├── ExteriorIcon.png
│   ├── SupremeLogo.jpg
│   └── transparentlogo.svg
└── components/               # Reusable components (if any)
Getting Started
Prerequisites
Node.js 18.17 or later

npm, yarn, pnpm, or bun

Installation
Clone the repository

bash
git clone <repository-url>
cd supreme-group-website
Install dependencies

bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
Run the development server

bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
Open your browser
Navigate to http://localhost:3000

Build for Production
bash
npm run build
# or
yarn build
# or
pnpm build
# or
bun build
Deployment
The easiest way to deploy is using the Vercel Platform from the creators of Next.js:

Push your code to GitHub

Import your repository to Vercel

Vercel will automatically detect Next.js and optimize the build

Your site will be deployed with a unique URL

Customization
Adding New Vehicle Views
Add new images to the src/assets/ folder

Update the STEPS array in the main component with new slide objects

Add corresponding icons if needed

Modifying Animations
Adjust animation durations and easing in Framer Motion properties

Modify scroll thresholds in the useScroll hooks

Update transition values in Tailwind classes

Styling Changes
Modify Tailwind classes in components for visual changes

Update color scheme in globals.css or component files

Adjust responsive breakpoints as needed

Browser Support
Chrome (latest)

Firefox (latest)

Safari (latest)

Edge (latest)

Performance Features
Next.js Image Optimization: Automatic image optimization and lazy loading

Code Splitting: Automatic code splitting for faster page loads

Font Optimization: Geist font optimized with next/font

SEO Ready: Proper meta tags and semantic HTML structure

Contributing
Fork the repository

Create a feature branch (git checkout -b feature/amazing-feature)

Commit your changes (git commit -m 'Add some amazing feature')

Push to the branch (git push origin feature/amazing-feature)

Open a Pull Request

License
This project is free to clone and use

