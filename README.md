# Sanjeevani Physiotherapy & Rehabilitation Centre: Website

A modern, responsive, frontend-only website for a physiotherapy and rehabilitation centre, built with **React.js** and **React Router** as the first technical assessment for the **Web Development Intern / Trainee** position.

- **Live website:** [https://physiotheraphy8.netlify.app/](https://physiotheraphy8.netlify.app/) (deployed on Netlify)
- **GitHub repository:** [https://github.com/vishal1722/Physiotheraphy-Assigment](https://github.com/vishal1722/Physiotheraphy-Assigment)

---

## Table of contents
1. [Overview](#overview)
2. [Pages and features](#pages-and-features)
3. [Tech stack](#tech-stack)
4. [Project structure](#project-structure)
5. [Getting started](#getting-started)
6. [Form validation rules](#form-validation-rules)
7. [Responsive design](#responsive-design)
8. [Accessibility](#accessibility)
9. [Design decisions](#design-decisions)
10. [Deployment](#deployment)
11. [Assignment requirements checklist](#assignment-requirements-checklist)
12. [Notes and limitations](#notes-and-limitations)
13. [Author](#author)

---

## Overview

Sanjeevani Physio is a fictional physiotherapy centre in Nashik, Maharashtra. The website explains the centre's services, treatment approach, specialists and facilities, and encourages visitors to enquire or book an appointment. The project is entirely frontend: there is no backend or database.

## Pages and features

### 1. Home (`/`)
- Hero section with headline, description, two call-to-action buttons and an animated range-of-motion gauge
- Short introduction to the centre with key statistics
- Overview of six physiotherapy services
- Treatment approaches and specialisations (manual therapy, electrotherapy, dry needling and cupping, gait and posture analysis)
- Meet our experts (physiotherapist cards)
- Patient testimonials
- Facilities and infrastructure highlights
- Appointment booking call-to-action
- Footer with address, phone, email, opening hours and social links

### 2. About Us (`/about`)
- Detailed introduction and centre story with statistics
- Mission and vision
- Services and specialisations, with expandable details for each service
- Treatment methods and the four-stage rehabilitation approach (Assess, Relieve, Rebuild, Return)
- Physiotherapist profiles with qualifications
- Why patients should choose the centre
- Facilities and patient care approach
- Call-to-action for appointments and enquiries

### 3. Contact Us (`/contact`)
- Contact form with name, email, phone number and message fields
- Client-side form validation with inline error messages
- Appointment enquiry option: a toggle between "General enquiry" and "Book appointment", which adds a service selector and a preferred date
- Address, phone, email and opening hours
- Social media links
- Success confirmation after a valid submission

### Site-wide
- Sticky navigation bar with active-link highlighting and a working mobile menu
- Scroll-to-top on every route change
- Consistent colour palette, typography and spacing across all pages
- Hover and focus effects on buttons, cards and links

## Tech stack

| Area | Technology |
| --- | --- |
| Library | React 18 |
| Routing | React Router v6 |
| Build tool | Vite |
| Styling | Custom CSS (CSS variables, Flexbox, Grid) |
| Icons | lucide-react |
| Fonts | Bricolage Grotesque and Figtree (Google Fonts) |
| Language | JavaScript (ES6+), HTML5, CSS3 |
| Version control | Git and GitHub |

No UI template or ready-made website template was used.

## Project structure

```
.
├── index.html
├── package.json
├── vite.config.js
├── vercel.json              # SPA rewrite for Vercel
├── public/
│   └── _redirects           # SPA rewrite for Netlify
└── src/
    ├── main.jsx             # App entry, BrowserRouter
    ├── App.jsx              # Routes, ScrollToTop, layout
    ├── index.css            # Global styles and design tokens
    ├── data.js              # Site details and all page content
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── Logo.jsx
    │   ├── Hero.jsx
    │   ├── SectionHead.jsx
    │   ├── IconCard.jsx
    │   ├── ExpertCard.jsx
    │   ├── Testimonials.jsx
    │   └── CTA.jsx
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        └── Contact.jsx
```

## Getting started

**Requirements:** Node.js 18 or later and npm.

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd <repo-folder>

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
# open http://localhost:5173

# 4. Create a production build
npm run build

# 5. Preview the production build locally
npm run preview
```

## Form validation rules

Validation runs when the form is submitted, and re-runs on each change once an error has been shown.

| Field | Rule |
| --- | --- |
| Full name | At least 2 characters |
| Email | Must match the pattern `name@domain.tld` |
| Phone | Indian mobile number: 10 digits starting with 6 to 9, optional `+91` prefix; spaces and hyphens are ignored |
| Message | At least 10 characters |
| Preferred date | Required for appointments; must be today or a future date |

Invalid fields get a red border and an error message announced with `role="alert"`. A valid submission shows a confirmation screen. The form does not send data anywhere because the project is frontend-only.

## Responsive design

Built mobile-friendly with fluid grids (`auto-fit` and `minmax`), relative units and `clamp()` for headings.

- **Desktop:** multi-column layouts and full navigation bar
- **Tablet (up to 860px):** hero, intro and contact sections stack to a single column
- **Mobile (up to 800px):** navigation collapses into a toggle menu, closing automatically after a link is selected; form rows stack, footer becomes one column

## Accessibility
- Semantic landmarks (`header`, `nav`, `main`, `footer`, `section`) and a logical heading order
- "Skip to content" link
- Every form field has a visible label and `aria-invalid` on error
- Visible keyboard focus styles
- `aria-label` on icon-only buttons and links, `aria-expanded` on the menu toggle
- Animations are disabled for users who prefer reduced motion
- Text and background colours chosen for readable contrast

## Design decisions
- **Data-driven content:** all text for services, experts, testimonials and facilities lives in `src/data.js`, so pages stay short and content is edited in one place.
- **Reusable components:** `IconCard`, `ExpertCard`, `SectionHead` and `CTA` are reused across the Home and About pages to avoid duplication.
- **Single stylesheet with design tokens:** colours and fonts are CSS variables in `:root`, which keeps branding consistent.
- **Router-driven appointment link:** every "Book appointment" button links to `/contact?type=appointment`, and the Contact page reads this query parameter to open the appointment form.
- **Custom visuals:** the logo and hero gauge are hand-written SVG, so there are no broken or external images.

## Deployment

The live site is deployed on **Netlify**. The project is a static single-page app and can also be deployed to any other static host, such as Vercel.

**Vercel**
1. Push the repository to GitHub.
2. In Vercel, choose *Add New Project* and import the repository.
3. Framework preset: *Vite*. Build command: `npm run build`. Output directory: `dist`.

`vercel.json` already rewrites all routes to `index.html`, so refreshing `/about` or `/contact` works.

**Netlify**
1. Import the repository in Netlify.
2. Build command: `npm run build`. Publish directory: `dist`.

`public/_redirects` handles route refreshes.

## Assignment requirements checklist

| Requirement | Status |
| --- | --- |
| Homepage with all required sections | Done |
| About Us page with all required sections | Done |
| Contact Us page with form, validation, details, appointment option and social links | Done |
| React.js with routing across three pages | Done |
| Reusable components and clean folder structure | Done |
| Responsive on desktop, tablet and mobile | Done |
| Working mobile navigation | Done |
| Hover and interactive effects with feedback | Done |
| Frontend only | Done |
| Consistent branding across pages | Done |
| GitHub repository and deployed link | Done (Netlify, links at the top of this file) |

## Notes and limitations
- The centre's name, phone number, email, address, specialists and testimonials are **fictional sample content** created for this assessment.
- The contact form validates and confirms on screen but does not send data, as the assignment is frontend only.
- Visuals use SVG icons and illustrations rather than photographs. Real photos can be added to `public/` and used in the hero, expert cards and facilities.
- Social media links point to `#` placeholders.

## Author

**Vishal Thakare**
- GitHub: [github.com/vishal1722](https://github.com/vishal1722)
- LinkedIn: [linkedin.com/in/vishal-thakare-52911b249](https://www.linkedin.com/in/vishal-thakare-52911b249/)
- Email: thakarevishal286@gmail.com
