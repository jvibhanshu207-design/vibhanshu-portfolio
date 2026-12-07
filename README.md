# Personal Developer Portfolio

A production-quality, responsive personal portfolio built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Quick Customization

1. **Edit all content in one place:** Open `src/data/portfolioData.js` and update your name, bio, roles, skills, projects, timeline, and contact links.
2. **Add your Resume PDF:** Replace `public/resume.pdf` with your actual resume PDF.
3. **Add your Photo (optional):** Place your photo at `public/profile.jpg` and set `personal.avatarUrl = './profile.jpg'` in `src/data/portfolioData.js`.
4. **Optional EmailJS:** Fill in `contact.emailJs` (`serviceId`, `templateId`, `publicKey`) in `src/data/portfolioData.js` to send form submissions directly without opening the visitor's mail client.

## Run Locally

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
npm run preview
```
