# Muhammad Subhan | Shopify & WordPress Developer

Personal portfolio of Muhammad Subhan, Project Lead at Softogix International (Lahore). It shows the live Shopify and WordPress stores he has built, his work history and how to hire him.

## What's on the page

- **Hero**: name, role, stats (4+ years, 125+ websites, 25+ Shopify stores, PageSpeed 92) and real store screenshots with floating tool badges
- **Services**: six service cards
- **Stores I've built**: Volt Signs (US), Volt Signs Australia, Starlit Sign, Packaging.inc, Baruni and House of Zen, each linking to the live site, with Shopify and WordPress filters
- **About**: short bio, the 54 to 92 PageSpeed result and skill bars
- **Experience**: horizontal timeline for Digiware Solutions and Softogix International
- **Contact**: email, WhatsApp, LinkedIn and GitHub

## Tech

- Plain HTML, CSS and JavaScript, no build step
- [GSAP 3](https://gsap.com) with ScrollTrigger and Flip, loaded from jsDelivr
- Colors: deep navy `#090d16`, indigo `#6366f1`, sky `#38bdf8`, emerald `#10b981`, purple `#a855f7`
- Fonts: Space Grotesk and Plus Jakarta Sans (Google Fonts)
- Project screenshots are WebP files in `assets/projects/`

Animations are kept minimal and are skipped for visitors who turn on "reduce motion" in their system settings. The page still works if GSAP fails to load.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Update a project

1. Add a 800x500 screenshot to `assets/projects/` (WebP works best).
2. Copy one `<article class="card project">` block in `index.html`, then change the link, image, title, description and `data-platform` (`shopify` or `wordpress`).
3. Update the counts on the filter buttons.
