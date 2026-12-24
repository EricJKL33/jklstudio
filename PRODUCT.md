# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (static output), no React or other UI framework. Plain CSS scoped in components. Trilingual routing via Astro i18n: French default on `/`, English on `/en/`, Spanish on `/es/`. Production address: https://cv.jklstudio.cloud (the root jklstudio.cloud is reserved for Eric's future creative space and temporarily redirects to the portfolio).

## Users

- **Primary: recruiters and hiring managers** screening a web developer candidate, in France and, from 2027, in Spain (Eric will be job hunting there next year, hence the Spanish version). They arrive from LinkedIn, a CV or an application, often skim on a laptop or phone in under a minute, and need to judge quickly: who is he, what has he shipped, can he do the job, how do I reach him.
- **Secondary: prospective clients** (small businesses, independents) looking for someone to build or maintain a website. They want proof of delivered sites and an easy way to get in touch.

## Product Purpose

The personal portfolio of Eric Gicquel, technical all-rounder ("factotum technique"; he does not want to be called a full-stack developer), conceived as a large, spectacular CV: his whole journey and the skills he gained along it. It exists to turn a visit into a contact: an interview request first, a client inquiry second. Success means a recruiter understands his profile and sees real shipped work within the first screens, and contacting him takes one click.

## Positioning

Lead with adaptability and fast learning across very different trades, with technical work as the common thread. Web development is one station, not the whole identity; working with AI is a new skill he is building. A developer with real client sites in production (built at the Newp agency) and an unusual background: musician, sound engineer, certified sailing instructor, a decade living in England and Latin America. Trilingual French / English / Spanish. Range from fast WordPress delivery to custom JavaScript.

## Operating Context

Visitors come from LinkedIn, job applications and GitHub (EricJKL33). The site is read in French, English or Spanish; switching language must be obvious. Project cards link out to the live client sites.

## Capabilities and Constraints

- One-page home in each language: hero, about (A1), journey (A2), skills (A3), contact (A4). There is no separate projects section: each shipped site is an "interchange" attached to the journey station where it was built.
- All copy lives in `src/data/content.ts` (FR + EN + ES); UI strings in `src/i18n/ui.ts`.
- Personal data: no postal address, phone number or e-mail address on the site. The source CVs are used for content only and are never copied into the repository.
- Project screenshots in `src/assets/projects/`, optimised by Astro `<Image>`.
- Contact: a form in the terminus band (handled by our own Cloudflare Worker, no API key; messages are emailed to Eric), plus LinkedIn and GitHub links.
- Skills are shown as a categorised list, never as percentage bars (decided with Eric).

## Brand Commitments

- Displayed name: **Eric Gicquel** (not the pseudonym). "JKL" / "JKL Studio" is his personal mark (domain jklstudio.cloud, portfolio on cv.jklstudio.cloud, GitHub EricJKL33); the JKL logo was chosen by Eric on 23 December 2026 (see DESIGN.md).
- Voice: warm, direct, confident without hype; first person.

## Evidence on Hand

- Four shipped projects with screenshots and live URLs, all checked online on 23 December 2026: Wisp Campus, uMEn mutuelles (built at Newp), RoHi Psychology, Mystic Trips (24 h hackathon).
- Experience, told as ten stations: sound engineering and music (2010–2012), Peru and Colombia (2013–2014), Bristol (2015–2018), sailing instructor and electrician (2018–2023), Wild Code School (2023–2024), DSIN Gironde internship (2023–2024), Newp web agency (2024–2025), Energia (2025), ERS Group (temporary assignment, May 2025–August 2026: mobile maintenance technician, then on site at the Mérignac Soleil shopping centre), Ademtech biotech maintenance technician (since September 2026, current job).
- Portrait photo: `src/assets/portrait.jpg` (from the old repo). Hero background: the woven pattern `Home.jpg` from the old repo.
- JKL logo: `src/assets/jkl-logo.svg`, shown in the header; small-size version in `public/favicon.svg`.
- Absent, never fabricate: testimonials, client logos, metrics, years of experience beyond the above.

## Product Principles

1. Proof before claims: shipped projects are visible early and link to the real sites.
2. A recruiter must grasp the profile in under 30 seconds.
3. The atypical background is a strength, told briefly, not a gimmick.
4. Fast and accessible on any device; all three languages are first-class.
5. Contact is always one click away.
