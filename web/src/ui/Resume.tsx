import { motion } from 'framer-motion'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

const SOCIAL_LINKS = [
  {
    id: 'ricloop',
    label: 'RicLoop',
    href: 'https://ricloop.site',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://instagram.com/ricc.dev',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/ericowusu1234567',
  },
  {
    id: 'mail',
    label: 'Email',
    href: 'mailto:eric.sekyere01@gmail.com',
  },
]

interface ResumeGroup {
  heading?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}
const RESUME: Record<'en' | 'zh', { title: string; entries: ResumeEntry[] }> = {
  en: {
    title: 'About & Résumé',
    entries: [
      {
        period: '01 · Background',
        place: 'Tamale, Ghana',
        role: 'Web Developer',
        logo: { src: `${import.meta.env.BASE_URL}images/mypicture.jpg`, alt: 'Eric Boakye Owusu-Sekyere' },
        points: [
          'Building websites and browser-based software tools',
          'Learning by shipping real products people can use',
        ],
      },
      {
        period: '02 · Approach',
        place: 'How I Work',
        role: 'Problem Solving & Craft',
        points: [
          'Break work into small, clear steps and keep code readable',
          'Test responsiveness and usability across screen sizes',
          'Focus on simple web apps that replace repetitive tasks',
        ],
      },
      {
        period: '03 · Featured Project',
        place: 'AttendLoop',
        role: 'QR Classroom Attendance',
        logo: { src: `${import.meta.env.BASE_URL}images/attendqr-logo.svg`, alt: 'AttendLoop' },
        points: [
          'Displays a rotating QR code for classroom check-in',
          'Students scan with their phone camera — no app or sign-in needed',
        ],
        groups: [
          {
            heading: 'attend.ricloop.site',
            link: 'https://attend.ricloop.site/',
          },
        ],
      },
      {
        period: '04 · Skills',
        place: 'Web · Software · AI',
        role: 'Core Stack & Interests',
        points: [
          'Web development: Semantic HTML, Modern CSS, Vanilla JS',
          'Software engineering: Design patterns, Git, GitHub',
          'Problem solving & AI: Exploring AI and STEM topics',
        ],
      },
      {
        period: '05 · Connect',
        place: 'RicLoop & Social',
        groups: [
          {
            heading: 'RicLoop',
            logoImg: `${import.meta.env.BASE_URL}images/ricloop-logo.png`,
            sub: 'ricloop.site',
            link: 'https://ricloop.site',
            items: ['eric.sekyere01@gmail.com · @ricc.dev'],
            links: SOCIAL_LINKS,
          },
        ],
      },
    ],
  },
  zh: {
    title: 'About & Résumé',
    entries: [
      {
        period: '01 · 背景',
        place: '加纳 · 塔马利',
        role: 'Web 开发者',
        logo: { src: `${import.meta.env.BASE_URL}images/mypicture.jpg`, alt: 'Eric Boakye Owusu-Sekyere' },
        points: ['专注于构建网站与基于浏览器的实用工具', '在不断发布真实可用产品的过程中持续学习'],
      },
      {
        period: '02 · 工作方式',
        place: '开发与设计理念',
        role: '解决问题与打磨细节',
        points: ['将复杂任务拆分为清晰的小步骤，保持代码可读性', '兼顾不同屏幕尺寸下的响应式体验', '用简洁的 Web 应用替代重复性的日常工作'],
      },
      {
        period: '03 · 代表项目',
        place: 'AttendLoop',
        role: '课堂二维码签到工具',
        logo: { src: `${import.meta.env.BASE_URL}images/attendqr-logo.svg`, alt: 'AttendLoop' },
        points: ['展示动态刷新的课堂签到二维码', '学生使用手机相机扫码即可签到，无需安装应用或登录'],
        groups: [{ heading: 'attend.ricloop.site', link: 'https://attend.ricloop.site/' }],
      },
      {
        period: '04 · 技能栈',
        place: 'Web · 软件工程 · AI',
        role: '技术能力与探索方向',
        points: ['Web 开发：语义化 HTML、现代 CSS、原生 JavaScript', '软件工程：设计模式、Git、GitHub', '问题解决与 AI：持续探索人工智能与 STEM 领域'],
      },
      {
        period: '05 · 联系与社交',
        place: 'RicLoop & 社交主页',
        groups: [
          {
            heading: 'RicLoop',
            logoImg: `${import.meta.env.BASE_URL}images/ricloop-logo.png`,
            sub: 'ricloop.site',
            link: 'https://ricloop.site',
            items: ['eric.sekyere01@gmail.com · @ricc.dev'],
            links: SOCIAL_LINKS,
          },
        ],
      },
    ],
  },
}

// 履历条目依次对应 glb 里的聚焦锚点（相机停靠点），顺序须与 entries 一致。
// 名单是唯一真源，见 data/focusPoints.ts（Scene.tsx 也从那里取）。
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading = group.link ? (
    <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
      {group.heading}
    </a>
  ) : (
    <span>{group.heading}</span>
  )

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body 包住文字内容（点保持在外做时间轴标记）：移动端可给它加卡片衬底，
          且它紧贴内容高度，不含 tl-entry 用于排布的大 padding。
          用普通 div（非 motion）：framer 变体经 React context 穿透它，叶子元素仍是
          tl-entry 的直接 stagger 子级，入场动画与包裹前完全一致。 */}
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' | 'zh' }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
