# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (static output), no React or other UI framework. Plain CSS scoped in components. Bilingual routing via Astro i18n: French default on `/`, English on `/en/`. Production domain: https://jklstudio.cloud.

## Users

- **Primary: recruiters and hiring managers** screening a web developer candidate. They arrive from LinkedIn, a CV or an application, often skim on a laptop or phone in under a minute, and need to judge quickly: who is he, what has he shipped, can he do the job, how do I reach him.
- **Secondary: prospective clients** (small businesses, independents) looking for someone to build or maintain a website. They want proof of delivered sites and an easy way to get in touch.

## Product Purpose

The personal portfolio of Eric Gicquel, full-stack web developer. It exists to turn a visit into a contact: an interview request first, a client inquiry second. Success means a recruiter understands his profile and sees real shipped work within the first screens, and contacting him takes one click.

## Positioning

A developer with real client sites in production (built at the Newp agency) and an unusual background: musician, sound engineer, certified sailing instructor, a decade living in England and Latin America. Trilingual French / English / Spanish. Range from fast WordPress delivery to custom JavaScript.

## Operating Context

Visitors come from LinkedIn, job applications and GitHub (EricJKL33). The site is read in French or English; switching language must be obvious. Project cards link out to the live client sites.

## Capabilities and Constraints

- One-page home in each language: hero, about, projects, experience, skills, contact.
- All copy lives in `src/data/content.ts` (FR + EN); UI strings in `src/i18n/ui.ts`.
- Project screenshots in `src/assets/projects/`, optimised by Astro `<Image>`.
- Contact today: LinkedIn and GitHub links. A contact form is planned; it must not expose API keys in client code.
- Skills are shown as a categorised list, never as percentage bars (decided with Eric).

## Brand Commitments

- Displayed name: **Eric Gicquel** (not the pseudonym). "JKL" / "JKL Studio" is his personal mark (domain jklstudio.cloud, GitHub EricJKL33); a JKL logo exists (to be supplied by Eric).
- Voice: warm, direct, confident without hype; first person.

## Evidence on Hand

- Five shipped projects with screenshots and live URLs: Wisp Campus, uMEn mutuelles, Ecoccinelle (built at Newp), RoHi Psychology, Mystic Trips (24 h hackathon).
- Experience: Newp web agency 2024–2025, DSIN Gironde internship 2023–2024, Wild Code School 2023.
- To be supplied by Eric: a portrait photo, the JKL logo.
- Absent, never fabricate: testimonials, client logos, metrics, years of experience beyond the above.

## Product Principles

1. Proof before claims: shipped projects are visible early and link to the real sites.
2. A recruiter must grasp the profile in under 30 seconds.
3. The atypical background is a strength, told briefly, not a gimmick.
4. Fast and accessible on any device; both languages are first-class.
5. Contact is always one click away.
