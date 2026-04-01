# Customization Guide

This portfolio was scaffolded to be replaced quickly. Everything lives in a few files.

---

## 1. Personal Info, Projects & Experience → `data/index.ts`

This is the **single source of truth** for all content. Open it and replace:

| Export | What to change |
|--------|---------------|
| `personal` | Your name, role, tagline, bio, email, location |
| `socialLinks` | Your GitHub, LinkedIn, Twitter, etc. |
| `projects` | Your real projects (title, description, image URL, links, tags) |
| `skills` | Your tech stack (name, category, level 1–5) |
| `experiences` | Your work history and education |

---

## 2. Profile Avatar

Place a square image at `public/avatar.jpg` then in `data/index.ts`:

```ts
avatarUrl: "/avatar.jpg",
```

Then reference it in `AboutSection.tsx` using `next/image`.

---

## 3. Resume / CV

Drop your PDF at `public/resume.pdf`. The Download CV button in the hero already points there.

---

## 4. OG Image (social preview)

Create a `1200 × 630` PNG and place it at `public/og-image.png`.
Tools: [og-image.vercel.app](https://og-image.vercel.app) or Figma.

---

## 5. Contact Form — actually send emails

The form UI is complete. To make it functional, pick one option:

### Option A: Formspree (free, no backend)
1. Sign up at [formspree.io](https://formspree.io)
2. Create a form and copy your form ID
3. In `ContactSection.tsx`, replace the `handleSubmit` body:

```ts
const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(form),
});
setStatus(res.ok ? "success" : "error");
```

### Option B: Resend + Next.js API Route
1. Create `app/api/contact/route.ts`
2. Use the [Resend SDK](https://resend.com/docs) to send transactional email
3. Call `/api/contact` from the form

---

## 6. Colors & Theme

The palette lives in `tailwind.config.ts` → `theme.extend.colors`:

- `ink.*` — neutral scale (background, text, borders)
- `amber.400 / amber.500` — the accent/highlight color

To change the accent (e.g. to teal), do a project-wide find-replace of `amber-400` → `teal-400` and update the config.

---

## 7. Fonts

Fonts are set in `app/layout.tsx`. Current pair:
- **Display** — Playfair Display (serif, elegant)
- **Body** — DM Sans (humanist sans)
- **Mono** — DM Mono (code/labels)

To change, import a different `next/font/google` font and update the `--font-*` variables.

---

## 8. Domain & Deployment

1. Push to GitHub
2. Import repo at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Next.js — click **Deploy**
4. Add your custom domain in Vercel → Project → Domains
5. Update `NEXT_PUBLIC_SITE_URL` in Vercel environment variables

No extra `vercel.json` config is needed.

---

## 9. Adding New Sections

1. Create `components/sections/YourSection.tsx`
2. Wrap content in `<SectionWrapper id="your-id">`
3. Import and add it to `app/page.tsx`
4. Add a nav link in `components/layout/Navbar.tsx` → `NAV_LINKS`

---

## 10. Checklist before going live

- [ ] Replace all `personal.*` fields in `data/index.ts`
- [ ] Add real projects with real images
- [ ] Add `public/resume.pdf`
- [ ] Add `public/og-image.png`
- [ ] Update `metadataBase` URL in `app/layout.tsx`
- [ ] Wire up contact form (Formspree or Resend)
- [ ] Update Twitter/OG metadata with your handle
- [ ] Test on mobile — run Lighthouse audit

---

Good luck! ✦
