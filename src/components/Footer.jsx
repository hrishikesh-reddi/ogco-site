import Logo from './Logo'

const columns = [
  {
    heading: 'Platform',
    links: [
      ['Traffic control', '#platform'],
      ['AI firewall', '#capabilities'],
      ['Immune system', '#capabilities'],
      ['Audit trail', '#capabilities'],
    ],
  },
  {
    heading: 'Audience',
    links: [
      ['CISOs', '#top'],
      ['AI governance', '#top'],
      ['Enterprise AI & automation', '#top'],
      ['CIOs', '#top'],
    ],
  },
  {
    heading: 'Company',
    links: [
      ['Approach', '#approach'],
      ['Team', '#team'],
      ['Contact', '#contact'],
      ['LinkedIn', 'https://www.linkedin.com/in/lyra-nayak-b97791413/'],
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-orange text-paper">
      <div className="pad pt-16 pb-10 grid lg:grid-cols-[1.2fr_2fr] gap-12">
        <div>
          <Logo className="w-[104px]" tone="paper" />
          <p className="mt-5 text-[26px] font-semibold tracking-tight">O&amp;G</p>
          <p className="mt-2 text-[14px] leading-[1.5] text-paper/80 max-w-[280px]">
            Agentic AI TRiSM for the autonomous enterprise.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-10">
          {columns.map(col => (
            <div key={col.heading}>
              <h3 className="eyebrow text-paper/70">{col.heading}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(href.startsWith('http')
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="text-[14px] text-paper/90 hover:text-paper hover:underline underline-offset-4"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="pad py-6 border-t border-paper/25 flex flex-wrap gap-x-6 gap-y-2 items-center justify-between">
        <p className="font-mono text-[11.5px] text-paper/75">
          © {new Date().getFullYear()} O&amp;G. All rights reserved.
        </p>
        <p className="font-mono text-[11.5px] text-paper/75">
          Orchestrate · Audit · Immunize
        </p>
      </div>
    </footer>
  )
}
