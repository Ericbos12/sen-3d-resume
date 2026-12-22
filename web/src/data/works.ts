export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: Record<'zh' | 'en', WorksLang> = {
  en: {
    title: 'Projects & Skills',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Focus',
    visitLabel: 'Visit site',
    detailPlaceholder: 'Project details coming soon.',
    phImageLabel: 'Preview',
    phButtonLabel: 'Open link',
    countLabel: (n) => `${n} items`,
    sections: [
      {
        id: 'featured',
        no: '01',
        title: 'Featured Project',
        tagline: 'AttendLoop',
        items: [
          {
            name: 'AttendLoop — QR Classroom Attendance',
            meta: 'attend.ricloop.site',
            tags: ['Web App', 'No-App Check-in'],
            link: 'https://attend.ricloop.site/',
            slug: 'attendloop',
          },
        ],
        footer: 'Rotating QR code attendance tool for classrooms — scan with any phone camera.',
      },
      {
        id: 'brand',
        no: '02',
        title: 'RicLoop',
        tagline: 'Web & Software',
        items: [
          {
            name: 'RicLoop — Personal Hub & Tools',
            meta: 'ricloop.site',
            tags: ['Websites', 'Browser Tools'],
            link: 'https://ricloop.site',
            slug: 'ricloop',
          },
        ],
      },
      {
        id: 'skills',
        no: '03',
        title: 'Skills',
        tagline: 'Web · Software · AI',
        items: [
          {
            name: 'Web Development',
            meta: 'Responsive UI',
            tags: ['Semantic HTML', 'Modern CSS', 'Vanilla JS'],
          },
          {
            name: 'Software Engineering',
            meta: 'Version Control & Structure',
            tags: ['Design Patterns', 'Git', 'GitHub'],
          },
          {
            name: 'Problem Solving & AI',
            meta: 'Practical Exploration',
            tags: ['Problem Solving', 'AI', 'STEM'],
          },
        ],
      },
      {
        id: 'connect',
        no: '04',
        title: 'Social & Contact',
        tagline: 'Tamale, Ghana',
        items: [
          {
            name: 'Instagram',
            meta: '@ricc.dev',
            link: 'https://instagram.com/ricc.dev',
          },
          {
            name: 'LinkedIn',
            meta: 'ericowusu1234567',
            link: 'https://linkedin.com/in/ericowusu1234567',
          },
          {
            name: 'Email',
            meta: 'eric.sekyere01@gmail.com',
            link: 'mailto:eric.sekyere01@gmail.com',
          },
        ],
      },
    ],
  },
  zh: {
    title: 'Projects & Skills',
    closeLabel: '返回',
    openLabel: '展开',
    hint: '继续下滑',
    awardsLabel: '方向',
    visitLabel: '访问链接',
    detailPlaceholder: '项目详情即将补充。',
    phImageLabel: '预览',
    phButtonLabel: '打开链接',
    countLabel: (n) => `${n} 项`,
    sections: [
      {
        id: 'featured',
        no: '01',
        title: '代表项目',
        tagline: 'AttendLoop',
        items: [
          {
            name: 'AttendLoop — 课堂二维码签到工具',
            meta: 'attend.ricloop.site',
            tags: ['Web 应用', '扫码即签'],
            link: 'https://attend.ricloop.site/',
            slug: 'attendloop',
          },
        ],
        footer: '动态刷新的课堂签到二维码工具，学生用手机相机即可完成签到。',
      },
      {
        id: 'brand',
        no: '02',
        title: 'RicLoop',
        tagline: 'Web & 软件',
        items: [
          {
            name: 'RicLoop — 个人主页与工具集',
            meta: 'ricloop.site',
            tags: ['网站', '浏览器工具'],
            link: 'https://ricloop.site',
            slug: 'ricloop',
          },
        ],
      },
      {
        id: 'skills',
        no: '03',
        title: '技能栈',
        tagline: 'Web · 软件工程 · AI',
        items: [
          {
            name: 'Web 开发',
            meta: '响应式界面',
            tags: ['Semantic HTML', 'Modern CSS', 'Vanilla JS'],
          },
          {
            name: '软件工程',
            meta: '版本控制与代码组织',
            tags: ['Design Patterns', 'Git', 'GitHub'],
          },
          {
            name: '问题解决与 AI',
            meta: '实践探索',
            tags: ['Problem Solving', 'AI', 'STEM'],
          },
        ],
      },
      {
        id: 'connect',
        no: '04',
        title: '社交与联系',
        tagline: '加纳 · 塔马利',
        items: [
          {
            name: 'Instagram',
            meta: '@ricc.dev',
            link: 'https://instagram.com/ricc.dev',
          },
          {
            name: 'LinkedIn',
            meta: 'ericowusu1234567',
            link: 'https://linkedin.com/in/ericowusu1234567',
          },
          {
            name: 'Email',
            meta: 'eric.sekyere01@gmail.com',
            link: 'mailto:eric.sekyere01@gmail.com',
          },
        ],
      },
    ],
  },
}

export const SECTION_COVERS: Record<string, string> = {
  featured: `${import.meta.env.BASE_URL}images/attendqr-logo.svg`,
  brand: `${import.meta.env.BASE_URL}images/ricloop-logo.png`,
  skills: `${import.meta.env.BASE_URL}images/mypicture.jpg`,
  connect: `${import.meta.env.BASE_URL}works/covers/product.jpg`,
}

export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
