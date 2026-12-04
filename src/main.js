import './style.css'
import {
    CORE,
    PERSONAL,
    TYPED_ROLES,
    HERO_STATS,
    SOCIAL_LINKS,
    SKILLS,
    PROJECTS,
    CERTIFICATES,
    EDUCATION,
    EXPERIENCE,
    USERNAMES,
    PLATFORMS,
} from './data/data.js'
import { fetchGitHub, fetchLeetCode, fetchCodeforces } from './api.js'

function esc(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
}

function isRealUrl(url) {
    return Boolean(url && url !== '#')
}

const pdfFiles = import.meta.glob('../pdf/*.pdf', { eager: true, query: '?url', import: 'default' })

function resolveResumeUrl(configuredPath) {
    const entries = Object.entries(pdfFiles)
    if (entries.length) {
        if (isRealUrl(configuredPath)) {
            const filename = configuredPath.split('/').pop()
            const exact = entries.find(([key]) => key.endsWith(`/${filename}`))
            if (exact) return exact[1]
        }
        return entries[0][1]
    }
    if (isRealUrl(configuredPath) && /^https?:\/\//i.test(configuredPath)) {
        return configuredPath
    }
    return ''
}

const ICONS = {
    arrowUpRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    file: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>`,
    award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="8" y2="8"/><line x1="4" x2="20" y1="16" y2="16"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    fileEdit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
    activity: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
    bag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
    database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>`,
    wrench: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
    leetcode: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/></svg>`,
    codeforces: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="2" y="10" width="4.5" height="11" rx="1.2"/><rect x="9.75" y="4" width="4.5" height="17" rx="1.2"/><rect x="17.5" y="13" width="4.5" height="8" rx="1.2"/></svg>`,
    hackerrank: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1.5 21.1 6.75v10.5L12 22.5l-9.1-5.25V6.75L12 1.5Zm-4.2 5.9v9.2h2.2v-3.6h4v3.6h2.2V7.4H14v3.5h-4V7.4H7.8Z"/></svg>`,
}

const PROJECT_ICONS = {
    DocSync: ICONS.fileEdit,
    'Fitness Quest': ICONS.activity,
    DigiMart: ICONS.bag,
}

function renderProjects() {
    return (PROJECTS || []).map((project, idx) => {
        const tags = (project.tags || []).map((tag) => `<li>${esc(tag)}</li>`).join('')
        const links = [
            isRealUrl(project.liveUrl) ? `<a class="link-pill" href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Live Demo ${ICONS.arrowUpRight}</a>` : '',
            isRealUrl(project.demoUrl) ? `<a class="link-pill" href="${esc(project.demoUrl)}" target="_blank" rel="noopener noreferrer">Preview ${ICONS.arrowUpRight}</a>` : '',
            isRealUrl(project.codeUrl) ? `<a class="link-pill" href="${esc(project.codeUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.github} View Code ${ICONS.arrowUpRight}</a>` : '',
        ].filter(Boolean).join('')

        const descContent = Array.isArray(project.desc)
            ? `<ul class="project-points">${project.desc.map((line) => `<li>${esc(line)}</li>`).join('')}</ul>`
            : `<p class="project-points">${esc(project.desc)}</p>`

        const icon = PROJECT_ICONS[project.title] || ICONS.code

        return `
            <article class="project-card spotlight-card" data-reveal style="--reveal-delay: ${idx * 90}ms">
                <div>
                    <div class="project-card__top">
                        <div class="project-badge-group">
                            <span class="project-index">${esc(project.index || String(project.id).padStart(2, '0'))}</span>
                            <span class="project-kind-pill">${esc(project.kind || 'Project')}</span>
                        </div>
                        <span class="project-icon-box">${icon}</span>
                    </div>
                    <h3 class="project-card__title" style="margin-top: 1.1rem;">${esc(project.title)}</h3>
                    ${project.summary ? `<p class="project-card__summary">${esc(project.summary)}</p>` : ''}
                    ${descContent}
                </div>
                <div class="project-card__foot">
                    <ul class="tags">${tags}</ul>
                    ${links ? `<div class="project-links">${links}</div>` : ''}
                </div>
            </article>
        `
    }).join('')
}

function renderExperience() {
    return (EXPERIENCE || []).map((job, idx) => {
        const points = (job.description || []).map((line) => `<li>${esc(line)}</li>`).join('')
        const tags = (job.tags || []).map((tag) => `<li>${esc(tag)}</li>`).join('')
        const companyText = [job.company, job.location].filter(Boolean).join(' · ')
        return `
            <article class="job-card spotlight-card" data-reveal style="--reveal-delay: ${idx * 80}ms">
                <header class="job__head">
                    <div>
                        <h3 class="job__role">${esc(job.role)}</h3>
                        <p class="job__company">${esc(companyText)}</p>
                    </div>
                    <span class="job__when">${esc(job.duration)}${job.type ? ` · ${esc(job.type)}` : ''}</span>
                </header>
                ${points ? `<ul class="job__points">${points}</ul>` : ''}
                ${tags ? `<ul class="tags">${tags}</ul>` : ''}
            </article>
        `
    }).join('')
}

const SKILL_GROUPS_META = {
    web: {
        label: 'Web Technologies',
        badge: 'Core Stack',
        desc: 'Building responsive React frontends and secure Node/Express REST APIs.',
        icon: ICONS.globe,
        wide: true,
    },
    languages: {
        label: 'Languages',
        badge: 'Primary',
        desc: 'Production fluency in JavaScript and TypeScript, plus Python and C/C++.',
        icon: ICONS.code,
        wide: true,
    },
    databases: {
        label: 'Databases',
        badge: 'Data Layer',
        desc: 'Document modeling in MongoDB/Mongoose and relational SQL querying.',
        icon: ICONS.database,
        wide: false,
    },
    tools: {
        label: 'Tools & Platforms',
        badge: 'Shipping',
        desc: 'Git version control, Postman API testing, and Vercel/Netlify deployments.',
        icon: ICONS.wrench,
        wide: false,
    },
    aiTools: {
        label: 'AI & Developer Tools',
        badge: 'Workflow',
        desc: 'Accelerating architecture, debugging, and code review with modern AI tools.',
        icon: ICONS.sparkles,
        wide: false,
    },
}

const STACK_ORDER = ['web', 'languages', 'databases', 'tools', 'aiTools']

function normalizePillAccent(accent) {
    if (!accent || accent.toLowerCase() === '#000000') return '#e4e4e7'
    return accent
}

function renderSkills() {
    const entries = STACK_ORDER
        .filter((key) => SKILLS?.[key]?.length)
        .map((key) => [key, SKILLS[key]])

    return entries.map(([group, items], idx) => {
        const meta = SKILL_GROUPS_META[group] || { label: group, badge: `${items.length}`, desc: '', icon: ICONS.code, wide: false }
        return `
            <div class="stack-card ${meta.wide ? 'stack-card--wide' : ''} spotlight-card" data-reveal style="--reveal-delay: ${idx * 65}ms">
                <div class="stack-card__head">
                    <div class="stack-card__label">
                        <span class="stack-card__icon">${meta.icon}</span>
                        <h3 class="stack-card__title">${esc(meta.label)}</h3>
                    </div>
                    <span class="stack-card__count">${esc(meta.badge)}</span>
                </div>
                ${meta.desc ? `<p class="stack-card__desc">${esc(meta.desc)}</p>` : ''}
                <ul class="skill-pills">
                    ${items.map((item) => {
                        const color = normalizePillAccent(item.accent)
                        return `
                            <li class="skill-pill" style="--pill-accent: ${esc(color)}">
                                <span class="skill-pill__dot"></span>
                                <span>${esc(item.label)}</span>
                            </li>
                        `
                    }).join('')}
                </ul>
            </div>
        `
    }).join('')
}

const PLATFORM_META = {
    github: {
        icon: ICONS.github,
        color: '#e4e4e7',
        desc: 'Source code for full-stack MERN apps, REST APIs, and WebRTC projects.',
        fallback: 'Open Source Repos',
    },
    leetcode: {
        icon: ICONS.leetcode,
        color: '#ffa116',
        desc: 'Consistent practice across data structures, algorithms, and interview problems.',
        fallback: 'DSA Practice',
    },
    codeforces: {
        icon: ICONS.codeforces,
        color: '#38bdf8',
        desc: 'Timed competitive programming contests and algorithmic problem solving.',
        fallback: 'Contest Profile',
    },
    hackerrank: {
        icon: ICONS.hackerrank,
        color: '#34d399',
        desc: 'Verified skill certifications in Software Engineering, JS, React, SQL & Python.',
        fallback: `${CERTIFICATES?.length || 5} Verified Certs`,
    },
}

function renderProfiles() {
    return Object.entries(USERNAMES || {})
        .filter(([, username]) => username?.trim())
        .map(([id, username], idx) => {
            const meta = PLATFORMS[id]
            if (!meta) return ''
            const brand = PLATFORM_META[id] || { icon: ICONS.code, color: '#38bdf8', desc: '', fallback: 'Active Profile' }
            return `
                <a class="profile-card spotlight-card" href="${esc(meta.url)}" target="_blank" rel="noopener noreferrer" data-platform="${esc(id)}" data-reveal style="--reveal-delay: ${idx * 70}ms; --brand-color: ${esc(brand.color)}">
                    <div>
                        <div class="profile-card__top">
                            <div class="profile-card__identity">
                                <span class="profile-card__icon">${brand.icon}</span>
                                <div>
                                    <span class="profile-card__brand">${esc(meta.name)}</span>
                                    <span class="profile-card__user">@${esc(username)}</span>
                                </div>
                            </div>
                            <span class="profile-card__arrow">${ICONS.arrowUpRight}</span>
                        </div>
                        ${brand.desc ? `<p class="profile-card__desc" style="margin-top: 0.85rem;">${esc(brand.desc)}</p>` : ''}
                    </div>
                    <div class="profile-card__foot">
                        <span class="profile-card__badge" id="stats-${esc(id)}" data-loading="true">${esc(brand.fallback)}</span>
                        <span class="profile-card__cta">Open ↗</span>
                    </div>
                </a>
            `
        }).join('')
}

function renderEducation() {
    return (EDUCATION || []).map((edu) => `
        <article class="edu-item">
            <h3>${esc(edu.degree)}</h3>
            <p class="edu-item__inst">${esc(edu.institution)}</p>
            <p class="edu-item__meta">${esc(edu.year)}${edu.grade ? ` · ${esc(edu.grade)}` : ''}</p>
        </article>
    `).join('')
}

function renderCertificates() {
    if (!CERTIFICATES?.length) return ''

    const groups = {}
    CERTIFICATES.forEach((cert) => {
        const issuer = cert.issuer || 'Other'
        if (!groups[issuer]) {
            groups[issuer] = {
                issuer,
                viewUrl: isRealUrl(cert.viewUrl) ? cert.viewUrl : '',
                items: [],
            }
        } else if (!groups[issuer].viewUrl && isRealUrl(cert.viewUrl)) {
            groups[issuer].viewUrl = cert.viewUrl
        }
        groups[issuer].items.push(cert)
    })

    return Object.values(groups).map((group) => {
        const verifyBtn = isRealUrl(group.viewUrl)
            ? `<a class="cert-verify" href="${esc(group.viewUrl)}" target="_blank" rel="noopener noreferrer">Verify ${ICONS.arrowUpRight}</a>`
            : ''

        const sortedItems = [...group.items].sort((a, b) => {
            const dateA = parseInt(String(a.date).match(/\d{4}/)?.[0] || '0', 10)
            const dateB = parseInt(String(b.date).match(/\d{4}/)?.[0] || '0', 10)
            return dateB - dateA
        })

        const items = sortedItems.map((cert) => `
            <li class="cert-item">
                <span class="cert-item__title">${esc(cert.title)}</span>
                <span class="cert-item__date">${esc(cert.date)}</span>
            </li>
        `).join('')

        return `
            <div class="cert-group">
                <div class="cert-group__head">
                    <span class="cert-group__issuer">${esc(group.issuer)} Credentials</span>
                    ${verifyBtn}
                </div>
                <ul class="cert-list">${items}</ul>
            </div>
        `
    }).join('')
}

function renderHeroStats() {
    return (HERO_STATS || []).map((stat) => `
        <div class="stat-cell">
            <span class="stat-cell__num" data-count-to="${Number(stat.target) || 0}" data-suffix="${esc(stat.suffix || '')}">0${esc(stat.suffix || '')}</span>
            <span class="stat-cell__label">${esc(stat.label)}</span>
        </div>
    `).join('')
}

function render() {
    const resumeHref = resolveResumeUrl(PERSONAL.resumeUrl)
    const socials = (SOCIAL_LINKS || []).filter((item) => isRealUrl(item.url))

    const nav = [
        { href: '#work', label: 'Work' },
        EXPERIENCE?.length ? { href: '#experience', label: 'Experience' } : null,
        { href: '#stack', label: 'Stack' },
        { href: '#about', label: 'About' },
        { href: '#contact', label: 'Contact' },
    ].filter(Boolean)

    const navLinks = nav.map((item) => `<a href="${item.href}" data-nav-link>${item.label}</a>`).join('')
    const socialButtons = socials.map((s) => `
        <a class="icon-btn" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.label)}" title="${esc(s.label)}">
            ${ICONS[s.id] || ICONS.arrowUpRight}
        </a>
    `).join('')

    const socialPills = socials.map((s) => `
        <a class="btn btn--secondary" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">
            ${ICONS[s.id] || ''}
            <span>${esc(s.label)}</span>
        </a>
    `).join('')

    document.getElementById('app').innerHTML = `
        <div class="ambient-bg" aria-hidden="true"></div>

        <div class="topbar-wrap">
            <header class="topbar" id="topbar">
                <a class="brand" href="#top">
                    <span class="brand__dot" aria-hidden="true"></span>
                    <span>${esc(PERSONAL.shortName || PERSONAL.name)}<span style="color: var(--accent)">.</span></span>
                </a>
                <nav class="topnav" aria-label="Primary navigation">
                    ${navLinks}
                </nav>
                <div class="topbar__actions">
                    ${resumeHref ? `<a class="nav-cta" href="${esc(resumeHref)}" target="_blank" rel="noopener noreferrer">Resume ${ICONS.arrowUpRight}</a>` : ''}
                    <button class="mobile-toggle" type="button" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Toggle menu">
                        ${ICONS.menu}
                    </button>
                </div>
            </header>
        </div>

        <div class="mobile-drawer" id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Navigation menu" hidden>
            <nav class="mobile-drawer__nav">${navLinks}</nav>
            ${resumeHref ? `
                <div class="mobile-drawer__cta">
                    <a class="btn btn--primary" href="${esc(resumeHref)}" target="_blank" rel="noopener noreferrer">
                        ${ICONS.file} <span>View Resume</span>
                    </a>
                </div>
            ` : ''}
        </div>

        <main class="shell" id="top">
            <section class="hero">
                <div class="hero__grid">
                    <div data-reveal>
                        ${PERSONAL.available ? `
                            <div class="status-pill">
                                <span class="status-pill__pulse" aria-hidden="true"></span>
                                <span>Open to Software Engineering roles · ${esc(CORE.location)}</span>
                            </div>
                        ` : ''}
                        <h1 class="hero__title">${esc(PERSONAL.name)}</h1>
                        <div class="role-line" aria-live="polite">
                            <span class="role-line__prefix">&gt;</span>
                            <span class="role-line__text" id="role-rotator">${esc(TYPED_ROLES?.[0] || PERSONAL.tagline)}</span>
                            <span class="role-line__cursor" aria-hidden="true"></span>
                        </div>
                        <p class="hero__lede">
                            I architect and ship <strong>full-stack web products</strong> — from clean MongoDB schemas and resilient REST APIs to responsive, zero-friction React interfaces.
                        </p>
                        <div class="hero__actions">
                            <div class="email-group">
                                <a class="email-group__mail" href="mailto:${esc(CORE.email)}">
                                    ${ICONS.mail}
                                    <span>Email me</span>
                                </a>
                                <button class="email-group__copy" type="button" data-copy-email="${esc(CORE.email)}" aria-label="Copy email address" title="Copy ${esc(CORE.email)}">
                                    <span class="email-group__icon">${ICONS.copy}</span>
                                    <span class="email-group__tip" role="status" aria-live="polite">Copied!</span>
                                </button>
                            </div>
                            ${resumeHref ? `
                                <a class="btn btn--secondary" href="${esc(resumeHref)}" target="_blank" rel="noopener noreferrer">
                                    ${ICONS.file}
                                    <span>Resume</span>
                                </a>
                            ` : ''}
                            <div class="hero__socials">${socialButtons}</div>
                        </div>
                    </div>

                    <aside class="spec-card spotlight-card" data-reveal style="--reveal-delay: 120ms" aria-label="Developer profile specification">
                        <div class="spec-card__bar">
                            <div class="spec-card__dots" aria-hidden="true"><span></span><span></span><span></span></div>
                            <span class="spec-card__filename">saksham.profile.ts</span>
                            <span class="spec-card__badge">MERN</span>
                        </div>
                        <pre class="spec-card__code"><code><span class="tok-kw">export const</span> <span class="tok-var">engineer</span> <span class="tok-punc">=</span> <span class="tok-punc">{</span>
  <span class="tok-prop">name</span><span class="tok-punc">:</span> <span class="tok-str">"${esc(PERSONAL.name)}"</span><span class="tok-punc">,</span>
  <span class="tok-prop">stack</span><span class="tok-punc">:</span> <span class="tok-punc">[</span><span class="tok-str">"React"</span><span class="tok-punc">,</span> <span class="tok-str">"Node"</span><span class="tok-punc">,</span> <span class="tok-str">"TypeScript"</span><span class="tok-punc">,</span> <span class="tok-str">"MongoDB"</span><span class="tok-punc">],</span>
  <span class="tok-prop">focus</span><span class="tok-punc">:</span> <span class="tok-str">"Real-time web &amp; scalable APIs"</span><span class="tok-punc">,</span>
  <span class="tok-prop">education</span><span class="tok-punc">:</span> <span class="tok-str">"MCA · Himachal Pradesh Univ."</span><span class="tok-punc">,</span>
  <span class="tok-prop">status</span><span class="tok-punc">:</span> <span class="tok-str">"${PERSONAL.available ? 'available_for_hire' : 'building'}"</span>
<span class="tok-punc">}</span></code></pre>
                        <div class="spec-card__stats">
                            ${renderHeroStats()}
                        </div>
                    </aside>
                </div>
            </section>

            <section id="work" class="section">
                <div class="section__head" data-reveal>
                    <div>
                        <p class="eyebrow">01 / Selected Work</p>
                        <h2 class="section__title">Things I’ve engineered.</h2>
                    </div>
                    <p class="section__sub">Real-time peer sync, gamified full-stack tracking, and RESTful digital commerce architectures.</p>
                </div>
                <div class="work-list">
                    ${renderProjects()}
                </div>
            </section>

            ${EXPERIENCE?.length ? `
            <section id="experience" class="section">
                <div class="section__head" data-reveal>
                    <div>
                        <p class="eyebrow">02 / Experience</p>
                        <h2 class="section__title">Where I’ve shipped code.</h2>
                    </div>
                    <p class="section__sub">Hands-on full-stack product engineering from authentication to deployment.</p>
                </div>
                <div class="timeline">${renderExperience()}</div>
            </section>` : ''}

            <section id="stack" class="section">
                <div class="section__head" data-reveal>
                    <div>
                        <p class="eyebrow">03 / Stack &amp; Profiles</p>
                        <h2 class="section__title">Tools &amp; problem solving.</h2>
                    </div>
                    <p class="section__sub">Core languages, frameworks, and live engineering profiles across coding platforms.</p>
                </div>
                <div class="stack-grid">${renderSkills()}</div>
                <div class="profiles-head" data-reveal>
                    <h3 class="profiles-head__title">Coding &amp; Engineering Profiles</h3>
                    <span class="profiles-head__live">Live API Sync</span>
                </div>
                <div class="profiles-grid" id="profiles">${renderProfiles()}</div>
            </section>

            <section id="about" class="section">
                <div class="section__head" data-reveal>
                    <div>
                        <p class="eyebrow">04 / Background</p>
                        <h2 class="section__title">About, education &amp; certs.</h2>
                    </div>
                </div>
                <div class="about-grid">
                    <div class="about-card spotlight-card" data-reveal>
                        <div class="about-copy">
                            ${(PERSONAL.bio || []).map((p) => `<p>${esc(p)}</p>`).join('')}
                        </div>
                        <div class="pillars">
                            <div class="pillar">
                                <h3 class="pillar__title">Schema to UI Ownership</h3>
                                <p class="pillar__desc">Designing MongoDB models, JWT-secured REST endpoints, and responsive React views together.</p>
                            </div>
                            <div class="pillar">
                                <h3 class="pillar__title">Real-Time &amp; Peer-First</h3>
                                <p class="pillar__desc">Building low-latency collaborative systems with CRDTs, WebRTC, and modern state tooling.</p>
                            </div>
                        </div>
                    </div>

                    <div class="about-aside">
                        <div class="edu-card spotlight-card" data-reveal style="--reveal-delay: 80ms">
                            <p class="card-kicker">Education</p>
                            <div class="edu-list">${renderEducation()}</div>
                        </div>
                        ${CERTIFICATES?.length ? `
                        <div class="certs-card spotlight-card" data-reveal style="--reveal-delay: 140ms">
                            <p class="card-kicker">Verified Certificates</p>
                            ${renderCertificates()}
                        </div>` : ''}
                    </div>
                </div>
            </section>

            <section id="contact" class="section">
                <div class="contact-card spotlight-card" data-reveal>
                    <p class="eyebrow" style="justify-content: center;">05 / Contact</p>
                    <h2 class="contact-card__title">Let’s build something reliable.</h2>
                    <p class="contact-card__lede">
                        Looking for a Software Engineer or MERN &amp; Frontend Developer who can own features end-to-end? Let’s connect.
                    </p>
                    <div class="contact-card__actions">
                        <div class="email-group">
                            <a class="email-group__mail" href="mailto:${esc(CORE.email)}">
                                ${ICONS.mail}
                                <span>${esc(CORE.email)}</span>
                            </a>
                            <button class="email-group__copy" type="button" data-copy-email="${esc(CORE.email)}" aria-label="Copy email address" title="Copy ${esc(CORE.email)}">
                                <span class="email-group__icon">${ICONS.copy}</span>
                                <span class="email-group__tip" role="status" aria-live="polite">Copied!</span>
                            </button>
                        </div>
                        <a class="btn btn--secondary" href="tel:${esc(CORE.phone.replace(/\s/g, ''))}">
                            ${ICONS.phone}
                            <span>${esc(CORE.phone)}</span>
                        </a>
                        ${socialPills}
                    </div>
                </div>
            </section>

            <footer class="site-foot">
                <span>© ${new Date().getFullYear()} ${esc(PERSONAL.name)} · ${esc(CORE.location)}</span>
                <a href="#top">Back to top ↑</a>
            </footer>
        </main>
    `
}

function setStat(id, text) {
    const el = document.getElementById(`stats-${id}`)
    if (!el) return
    el.removeAttribute('data-loading')
    if (text) el.textContent = text
}

async function loadProfileStats() {
    if (USERNAMES.github) {
        const data = await fetchGitHub(USERNAMES.github)
        setStat('github', data?.repos ? `${data.repos} Public Repos` : PLATFORM_META.github.fallback)
    }
    if (USERNAMES.leetcode) {
        const data = await fetchLeetCode(USERNAMES.leetcode)
        setStat('leetcode', data && data.totalSolved >= 20 ? `${data.totalSolved} Problems Solved` : PLATFORM_META.leetcode.fallback)
    }
    if (USERNAMES.codeforces) {
        const data = await fetchCodeforces(USERNAMES.codeforces)
        setStat('codeforces', data?.solvedCount > 0 ? `${data.solvedCount} Problems Solved` : PLATFORM_META.codeforces.fallback)
    }
    if (USERNAMES.hackerrank && !PLATFORMS.hackerrank?.live) {
        setStat('hackerrank', PLATFORM_META.hackerrank.fallback)
    }
}

function initScrollSpy() {
    const topbar = document.getElementById('topbar')
    const links = [...document.querySelectorAll('[data-nav-link]')]
    const sections = links
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean)

    function update() {
        if (topbar) {
            topbar.classList.toggle('is-scrolled', window.scrollY > 24)
        }

        const trigger = window.innerHeight * 0.35
        let current = null

        for (let i = sections.length - 1; i >= 0; i--) {
            if (sections[i].getBoundingClientRect().top <= trigger) {
                current = sections[i]
                break
            }
        }

        if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 60) {
            current = sections[sections.length - 1]
        }

        links.forEach((link) => {
            link.classList.toggle('is-active', Boolean(current && link.getAttribute('href') === `#${current.id}`))
        })
    }

    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    update()
}

function initMobileDrawer() {
    const toggle = document.querySelector('.mobile-toggle')
    const drawer = document.getElementById('mobile-drawer')
    if (!toggle || !drawer) return

    const setOpen = (open) => {
        toggle.setAttribute('aria-expanded', String(open))
        toggle.innerHTML = open ? ICONS.close : ICONS.menu
        drawer.hidden = !open
    }

    toggle.addEventListener('click', (event) => {
        event.stopPropagation()
        setOpen(drawer.hidden)
    })

    drawer.querySelectorAll('[data-nav-link]').forEach((link) => {
        link.addEventListener('click', () => setOpen(false))
    })

    document.addEventListener('click', (event) => {
        if (!drawer.hidden && !drawer.contains(event.target) && !toggle.contains(event.target)) {
            setOpen(false)
        }
    })

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !drawer.hidden) setOpen(false)
    })

    window.addEventListener('resize', () => {
        if (window.innerWidth > 760 && !drawer.hidden) setOpen(false)
    })
}

function initScrollReveals() {
    const targets = document.querySelectorAll('[data-reveal]')
    if (!targets.length) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !('IntersectionObserver' in window)) {
        targets.forEach((el) => el.classList.add('is-visible'))
        return
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible')
                observer.unobserve(entry.target)
            }
        })
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' })

    targets.forEach((el) => observer.observe(el))
}

function initCardSpotlights() {
    if (window.matchMedia('(pointer: coarse)').matches) return

    document.querySelectorAll('.spotlight-card').forEach((card) => {
        card.addEventListener('mousemove', (event) => {
            const rect = card.getBoundingClientRect()
            card.style.setProperty('--mx', `${event.clientX - rect.left}px`)
            card.style.setProperty('--my', `${event.clientY - rect.top}px`)
        })
    })
}

function initRoleRotator() {
    const el = document.getElementById('role-rotator')
    if (!el || !TYPED_ROLES?.length || TYPED_ROLES.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let index = 0
    setInterval(() => {
        el.classList.add('is-swapping')
        setTimeout(() => {
            index = (index + 1) % TYPED_ROLES.length
            el.textContent = TYPED_ROLES[index]
            el.classList.remove('is-swapping')
        }, 260)
    }, 3200)
}

function initCountUps() {
    const counters = document.querySelectorAll('[data-count-to]')
    if (!counters.length) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    counters.forEach((el) => {
        const target = parseInt(el.dataset.countTo || '0', 10)
        const suffix = el.dataset.suffix || ''
        if (prefersReduced || target <= 0) {
            el.textContent = `${target}${suffix}`
            return
        }

        const duration = 900
        const start = performance.now()
        const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            const value = Math.round(eased * target)
            el.textContent = `${String(value).padStart(target < 10 ? 2 : 1, '0')}${suffix}`
            if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
    })
}

function initCopyEmail() {
    document.querySelectorAll('[data-copy-email]').forEach((btn) => {
        const iconSlot = btn.querySelector('.email-group__icon') || btn
        const defaultIcon = iconSlot.innerHTML
        let timer = null

        btn.addEventListener('click', async () => {
            const email = btn.getAttribute('data-copy-email')
            if (!email) return
            try {
                await navigator.clipboard.writeText(email)
                btn.classList.add('is-copied')
                iconSlot.innerHTML = ICONS.check
                clearTimeout(timer)
                timer = setTimeout(() => {
                    btn.classList.remove('is-copied')
                    iconSlot.innerHTML = defaultIcon
                }, 1800)
            } catch {
                window.location.href = `mailto:${email}`
            }
        })
    })
}

render()
initScrollSpy()
initMobileDrawer()
initScrollReveals()
initCardSpotlights()
initRoleRotator()
initCountUps()
initCopyEmail()
loadProfileStats()
