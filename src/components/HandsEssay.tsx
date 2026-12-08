import { Fragment } from 'react'
import type { Entry } from '../content/collection'

function WeavingFigure({memory=false}:{memory?:boolean}) {
  return <figure id={memory?'remembered-loom':'national-day-weaving'} className="hands-figure">
    <img src={`/media/i-knew-those-hands/${memory?'memory':'encounter'}.jpg`}
      alt={memory?'An empty traditional wooden household loom with a partly woven burgundy and cream textile in an imagined rural domestic room.':'An Emirati artisan’s hands weaving red, black, white and gold threads on a floor loom during National Day celebrations.'}
      width={memory?1536:1131} height={memory?1024:1389} loading="lazy" decoding="async"/>
    <figcaption><strong>{memory?<>Razboj · <span lang="sr">Разбој</span></>:<>Al Sadu · <span lang="ar" dir="rtl">السدو</span></>}</strong>
      <span>{memory?'Traditional wooden household loom used for weaving textiles in rural northern Montenegro.':'Traditional Emirati weaving, passed through generations of women and recognised for its distinctive geometric patterns.'}</span>
      <small>{memory?'AI-assisted reconstruction of a rural domestic weaving setting, circa 1975–1985.':'Original photograph by the author · UAE National Day celebrations, Abu Dhabi.'}</small>
    </figcaption>
  </figure>
}

export function HandsEssayBody({entry}:{entry:Entry}) {
  return <>{entry.paragraphs.map((paragraph,index)=><Fragment key={index}>
    {paragraph==='---'?<hr className="hands-pause"/>:<p className={paragraph.length<35?'quiet-line':undefined}>{paragraph}</p>}
    {paragraph==='And then there were the moments when she would sit at her wooden loom.'&&<WeavingFigure memory/>}
    {paragraph==='She was practising Al Sadu, a traditional form of Emirati weaving, preserving a heritage that had travelled through the hands of generations of women.'&&<WeavingFigure/>}
  </Fragment>)}
  </>
}
