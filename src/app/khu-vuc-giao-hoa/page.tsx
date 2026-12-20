import Link from 'next/link'
import type { Metadata } from 'next'
import { getContent, getSite } from '@/lib/content'
import { RichText } from '@/components/RichText'
import { AREA_PREFIX } from '@/data/areas'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ContactBox } from '@/components/AreaPage'
import { pageMeta } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  return pageMeta({
    siteName: site.name,
    title: `Khu vực giao hoa tận nơi tại ${site.city}`,
    description: `${site.name} giao hoa tận nơi Hà Lam và các xã ${site.city}, Quế Sơn, Duy Xuyên, Tam Kỳ. Xem khu vực giao, thời gian và phí giao.`,
    path: '/khu-vuc-giao-hoa'
  })
}

export default async function AreasPage() {
  const content = await getContent()
  const p = content.areasPage
  const cards = content.areas
  const others = content.otherAreas
  const otherText = others.length > 1 ? `${others.slice(0, -1).join(', ')} và ${others[others.length - 1]}` : others.join('')
  return (
    <div className='container'>
      <Breadcrumbs items={[{ name: 'Khu vực giao hoa', path: '/khu-vuc-giao-hoa' }]} />
      <header className='page-head prose' data-edit='areas-head'>
        <h1>{p.title}</h1>
        <RichText text={p.intro} />
      </header>
      <section className='section' data-edit='areas-list'>
        <h2>{p.listTitle}</h2>
        <p className='lead'>{p.listLead}</p>
        <ul className='area-grid'>
          {cards.map((a) => (
            <li key={a.slug} data-edit={`area:${a.slug}`}>
              <Link href={`/${AREA_PREFIX}${a.slug}`}>
                <strong>{a.cardTitle || `Shop hoa tươi ${a.name}`}</strong>
                {a.cardDesc && <span>{a.cardDesc}</span>}
                <span className='muted'>Thời gian giao dự kiến: {a.eta}.</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <div className='section prose' data-edit='otherareas'>
        <h2>{p.otherTitle}</h2>
        <p>{p.otherLead}</p>
        <p>{otherText}.</p>
        <p className='muted'>{p.otherNote}</p>
      </div>
      <div className='section prose' data-edit='areas-bottom'>
        <RichText text={p.bottom} />
      </div>
      <div className='section'><ContactBox /></div>
    </div>
  )
}
