import { HandsEssayBody } from './components/HandsEssay'
import './styles/hands-essay.css'
import { EssayFigure, PhotoEssayBody } from './components/PhotoEssay'
import { LetterForm, LettersConfirmed } from './components/LetterForm'
import { MoonMark } from './components/MoonMark'
import { useEffect, useRef, useState } from 'react'
import { entries } from './content/collection'
import type { Entry } from './content/collection'
import manuscript from './content/reflection.txt?raw'
import { JournalFeature, QuietReturn, JOURNAL_URL } from './QuietReturn'
import { Tonight, PathPage, BeforeYouRead, InstagramArrival, BackToPath, ContinuePath, selectionAt, stages } from './Journeys'
import audienceData from './content/audience-map.json'
const audience:Record<string,{stages:string[];emotions:string[]}> = audienceData

const IG='https://www.instagram.com/moonconfessions112/'
const themes=['Faith & belonging','Light & hope','Becoming & healing','Love & letting go','Ordinary grace']
const returnEntry:Entry={slug:'a-year-of-return',title:'A Year of Return',category:'Faith & belonging',format:'Reflection',excerpt:'365 days. On gratitude, accountability, and finding a place to return to.',paragraphs:manuscript.trim().split(/\n\s*\n/),image:'/media/return.jpg',video:'/media/return.mp4',source:'Original manuscript, 6 October 2026'}
const library=[entries.find(e=>e.slug==='i-knew-those-hands')!,entries.find(e=>e.slug==='the-things-we-carry-into-december')!,entries.find(e=>e.slug==='the-beauty-of-being-here')!,returnEntry,...entries.filter(e=>!['i-knew-those-hands','a-year-of-return','the-beauty-of-being-here','the-things-we-carry-into-december'].includes(e.slug))]
const href=(e:Entry)=>e.slug==='a-year-of-return'?'/reflection/':`/read/${e.slug}/`
const nextReads:Record<string,string[]>={
 'the-things-we-carry-into-december':['coming-home','a-year-of-return'],
 'the-beauty-of-being-here':['gratitude','morning-light'],
 'before-you-read':['a-year-of-return','imaginary-lover'],
 'a-year-of-return':['coming-home','quiet-prayer'],
 'coming-home':['a-year-of-return','the-person-i-needed'],
 'the-light':['your-own-light','the-next-step'],
 'gratitude':['gratitude-before','morning-light'],
 'imaginary-lover':['in-love','letting-go'],
 'the-fear-of-the-fear':['the-best-decision','i-let-the-moment-pass'],
 'unseen':['the-person-i-needed','enough'],
 'unprovoked':['the-person-i-needed','imaginary-lover']
}
const minutes=(e:Entry)=>Math.max(1,Math.ceil(e.paragraphs.join(' ').split(/\s+/).length/190))
function getSaved():string[]{try{const saved=JSON.parse(localStorage.getItem('mc-kept')||'[]');return Array.isArray(saved)?saved.filter((value:unknown):value is string=>typeof value==='string'):[]}catch{return []}}
function Crescent(){return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M22 3A14 14 0 1 0 27 26 15 15 0 0 1 22 3Z" fill="currentColor"/></svg>}
function Header(){const [open,setOpen]=useState(false);return <><a className="skip" href="#main">Skip to content</a><header className="header"><a className="wordmark" href="/" aria-label="Moon Confessions home"><Crescent/><span>MOON<br/> CONFESSIONS</span></a><button className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button><nav id="main-nav" className={open?'navigation open':'navigation'} aria-label="Main navigation"><a href="/read/before-you-read/">Before You Read</a><a href="/collection/">The Writing</a><a href="/films/">Quiet Films</a><a href={JOURNAL_URL}>The Quiet Return Journal</a><a href="/original/">The Tenth Color</a><a className="nav-letter" href="/letters/">Letters to you <MoonMark/></a></nav></header></>}
function Footer(){return <footer className="footer"><a className="footer-name" href="/">Moon Confessions<span>The face stays hidden. The person never does.</span></a><div><a href="/collection/">Explore the writing</a><a href="/find-your-way/">Find a place to begin</a><a href="/from-instagram/">From Instagram</a><a href={JOURNAL_URL}>The Quiet Return Journal</a><a href="/original/">The Tenth Color</a><a href={IG} target="_blank" rel="noreferrer">Find us on Instagram <MoonMark/></a><a href="/privacy/">Privacy</a></div><p>Faith, healing, love and belonging.<br/> © {new Date().getFullYear()} Moon Confessions</p></footer>}

function Card({entry,eager=false}:{entry:Entry;eager?:boolean}){return <a className={`entry-card entry-${entry.slug}${entry.image?'':' entry-text'}`} href={href(entry)} aria-labelledby={`card-${entry.slug}`}>{entry.image&&<div className="image-link"><img src={entry.image} alt="" loading={eager?'eager':'lazy'}/></div>}<div className="entry-meta">{entry.category} <span>{entry.format}</span></div><h3 id={`card-${entry.slug}`}>{entry.title}</h3><p>{entry.excerpt}</p><span className="text-link">Read the {entry.format==='Poem'?'poem':entry.format==='Note'?'note':entry.format==='Essay'?'essay':'reflection'} <MoonMark/></span></a>}
function Home(){
  const piece=(slug:string)=>library.find(e=>e.slug===slug)!
  const december=piece('the-things-we-carry-into-december')
  const hands=piece('i-knew-those-hands')
  const poem=piece('unprovoked'), morning=piece('the-beauty-of-being-here')
  const sky=piece('imaginary-lover'), faith=piece('coming-home'), stillness=piece('stillness'), gratitude=piece('gratitude'), fear=piece('the-fear-of-the-fear')
  return <main id="main" className="passage-site">
    <section className="return-passage hands-passage" aria-labelledby="return-heading">
      <div className="return-disc"><img src={hands.image} alt={hands.imageAlt} fetchPriority="high"/></div>
      <div className="return-words"><p className="site-purpose">Essays, reflections and short films<br className="purpose-break"/> on faith, love and belonging.</p><p className="return-date">THE LATEST ESSAY · DECEMBER 2026</p><h1 id="return-heading">I Knew<br/>Those <em>Hands.</em></h1><p className="return-deck">I was not looking for my grandmother that morning.</p><a className="line-link" href={href(hands)}>Enter the essay <MoonMark/></a></div>
      <div className="passage-colophon"><p>Every lesson was lived<br/> before it was written.</p><a className="scroll-cue" href="#introduction" aria-label="Scroll to discover the introduction and writing">Scroll to discover <MoonMark/></a></div>
    </section>
    <div className="reading-path wrap">
      <section className="opening-confession" id="introduction">
        <div className="path-marker"><Crescent/><span className="eyebrow">FAITH, HEALING,<br/>  LOVE AND BELONGING</span></div>
        <div><h2 className="welcome-heading">A quieter place<br/> to <em>return.</em></h2><p className="welcome-people">For the one who has found Allah, but is still finding themselves.<br/><br/>For the one still wondering.<br/>For the one learning how to belong.</p><p className="confession-context">You do not have to call yourself Muslim yet to be welcome here.</p><a className="text-link" href="/read/before-you-read/">Before you read <MoonMark/></a></div>
      </section>
      <Tonight/>
      <section className="story-orbit" id="selected-writing" aria-label="Selected writing"><Card entry={december}/>
        <a className="morning-feature" href={href(morning)} aria-labelledby="morning-feature-title">
          <div className="morning-feature-image"><img src={morning.image} alt="" loading="lazy" width="1320" height="2346"/></div>
          <div className="morning-feature-copy"><span className="eyebrow">A SUNDAY ESSAY / 18 OCTOBER 2026</span><h2 id="morning-feature-title">The Beauty<br/>of <em>Being Here</em></h2><p>{morning.excerpt}</p><span className="text-link">Read the essay <MoonMark/></span></div>
        </a>
        <a className="poem-feature" href={href(poem)} aria-labelledby="unprovoked-feature-title">
          <div className="poem-feature-image"><img src={poem.image} alt="" loading="lazy" width="1536" height="1024"/></div>
          <div className="poem-feature-copy"><span className="eyebrow">A POEM</span><h2 id="unprovoked-feature-title">Unprovoked</h2><p>{poem.excerpt}</p><span className="text-link">Read the poem <MoonMark/></span></div>
        </a>
        <article className="sky-story">
          <div className="story-note"><span className="eyebrow">LONGING / AN ORDINARY RED LIGHT</span><h2><a href={href(sky)}>To My<br/> <em>Imaginary Lover</em></a></h2><p>{sky.excerpt}</p></div>
          <a className="sky-frame" href={href(sky)} aria-label="Read To My Imaginary Lover"><img src={sky.image} alt="A red traffic light suspended against an expansive evening sky above a city intersection" loading="lazy"/><span className="frame-link">Read the letter <MoonMark/></span></a>
        </article>
        <div className="orbit-satellites">
          <article className="faith-story"><div><span className="eyebrow">FAITH / BELONGING</span><h2><a href={href(faith)}>The way<br/> I came home</a></h2><p>{faith.excerpt}</p><a className="text-link" href={href(faith)}>Read the reflection <MoonMark/></a></div><a href={href(faith)} className="faith-frame" aria-label="Read The way I came home"><img src={faith.image} alt="Evening reflected in an old window" loading="lazy"/></a></article>
          <article className="stillness-story"><a href={href(stillness)} className="stillness-frame" aria-label="Read What the Stillness Knew"><img src={stillness.image} alt="A white horse standing in still water beneath an immense clouded sky" loading="lazy"/></a><div><span className="eyebrow">ORDINARY GRACE</span><h2><a href={href(stillness)}>What the<br/> <em>Stillness Knew</em> <MoonMark/></a></h2></div></article>
        </div>
      </section>
    </div>
    <section className="shadow-passage" id="unfolding"><div className="wrap shadow-layout">
      <div className="shadow-heading"><span className="eyebrow">ALSO PART OF THE STORY</span><h2>The parts<br/> still unfolding.</h2></div>
      <a className="fear-confession" href={href(fear)}><span className="eyebrow">FEAR</span><blockquote>{fear.excerpt}</blockquote><span className="text-link">The fear of the fear <MoonMark/></span></a>
      <div className="shadow-index">{[{slug:'beginning-again',label:'ANGER & BEGINNING AGAIN'},{slug:'letting-go',label:'LONGING & LOSS'},{slug:'unseen',label:'THE NEED TO BE SEEN'}].map(({slug,label})=>{const e=piece(slug);return <a className="moon-row" href={href(e)} key={slug}><span className="eyebrow">{label}</span><h3>{e.title}<MoonMark/></h3></a>})}</div>
    </div></section>
    <section className="light-return" aria-label="Light and gratitude">
      <article className="light-screen"><img src="/media/light.jpg" alt="Moonlight catching a waterfall in the desert" loading="lazy"/><div><span className="eyebrow">A QUIET FILM / 48 SECONDS</span><h2>The Light</h2><p>You don’t have to illuminate the whole road,<br/> just enough to take the next step.</p><a className="line-link" href="/worlds/the-light/">Spend time with The Light <MoonMark/></a></div></article>
      <article className="gratitude-note"><a className="gratitude-orbit" href={href(gratitude)} aria-label="Read A grateful heart can still have dreams"><img src="/media/gratitude.jpg" alt="Light falling on a path between olive trees" loading="lazy"/></a><div><span className="eyebrow">ON GRATITUDE & WANTING MORE</span><h2>A grateful heart<br/> can still <em>have dreams.</em></h2><p>You can thank God for what is<br/> while still praying for what could be.</p><a className="text-link" href={href(gratitude)}>Read the reflection <MoonMark/></a></div></article>
    </section>
    <nav className="collection-path wrap" aria-label="Explore writing by theme"><a className="collection-door moon-row" href="/collection/">Explore all writing <MoonMark/></a><div>{themes.map(t=><a key={t} href={`/collection/?theme=${encodeURIComponent(t)}`}>{t}</a>)}</div></nav>
    <section className="slow-arrival" aria-label="A quiet reminder"><p>You are allowed to arrive slowly.</p></section>
    <JournalFeature/>
    <LetterForm/>
  </main>
}
function Collection(){const params=new URLSearchParams(location.search);const initial=params.get('theme');const [theme,setTheme]=useState(themes.includes(initial||'')?initial!:'All');const [query,setQuery]=useState(params.get('q')||'');const [stage,setStage]=useState(stages.some(s=>s.slug===params.get('stage'))?params.get('stage')!:'all');useEffect(()=>{const next=new URLSearchParams(location.search);if(stage==='all')next.delete('stage');else next.set('stage',stage);if(theme==='All')next.delete('theme');else next.set('theme',theme);if(query)next.set('q',query);else next.delete('q');history.replaceState(null,'',`${location.pathname}${next.size?'?'+next.toString():''}`)},[stage,theme,query]);const [kept,setKept]=useState(false);const [saved]=useState(getSaved);const filtered=library.filter(e=>(stage==='all'||audience[e.slug]?.stages.includes(stage))&&(theme==='All'||e.category===theme)&&(!kept||saved.includes(e.slug))&&`${e.title} ${e.excerpt} ${e.paragraphs.join(' ')} ${audience[e.slug]?.emotions.join(' ')||''}`.toLowerCase().includes(query.toLowerCase()));return <main id="main" className="collection wrap"><header className="page-heading"><span className="eyebrow">THE WRITING</span><h1>Words to <em>return to.</em></h1><p>Essays, poems and small confessions.</p></header><div className="archive-tools"><label className="search-label">Find a word or a feeling<input type="search" placeholder="Search the writing…" value={query} onChange={e=>setQuery(e.target.value)}/></label><div className="archive-choice"><label className="mobile-theme moon-select"><span className="sr-only">Filter by theme</span><select aria-label="Filter by theme" value={theme} onChange={e=>setTheme(e.target.value)}>{['All',...themes].map(t=><option key={t} value={t}>{t==='All'?'All themes':t}</option>)}</select><MoonMark/></label><label className="kept-filter"><input type="checkbox" checked={kept} onChange={e=>setKept(e.target.checked)}/> My kept pieces</label></div></div><div className="filters" role="group" aria-label="Filter by theme">{['All',...themes].map(t=><button key={t} aria-pressed={theme===t} onClick={()=>setTheme(t)}>{t}</button>)}</div><div className="stage-filter"><label htmlFor="audience-stage">Where you are, if you wish</label><span className="stage-select moon-select"><select id="audience-stage" value={stage} onChange={e=>setStage(e.target.value)}><option value="all">Any stage</option>{stages.map(s=><option key={s.slug} value={s.slug}>{s.label}</option>)}</select><MoonMark/></span><a href="/find-your-way/">Begin with a feeling <MoonMark/></a></div><p className="result-count" aria-live="polite">{filtered.length} {filtered.length===1?'piece':'pieces'} to spend time with</p><div className="card-grid archive-grid">{filtered.map(e=><Card key={e.slug} entry={e}/>)}</div>{!filtered.length&&<div className="empty"><h2>No words here just yet.</h2><p>Try another search or explore all the writing.</p><button onClick={()=>{setQuery('');setTheme('All');setStage('all');setKept(false)}}>Show all writing</button></div>}</main>}
function FilmPlayer({entry}:{entry:Entry}){const dialog=useRef<HTMLDialogElement>(null);const video=useRef<HTMLVideoElement>(null);function close(){video.current?.pause();dialog.current?.close()}return <><button className="film-play" onClick={()=>dialog.current?.showModal()}><span aria-hidden="true">▷</span> Watch the film</button><dialog className="film-dialog" ref={dialog} onCancel={()=>video.current?.pause()} onClick={e=>{if(e.target===dialog.current)close()}}><button className="dialog-close" onClick={close} autoFocus>Close film ×</button><h2>{entry.title}</h2><video ref={video} src={entry.video} poster={entry.image} controls playsInline preload="none"/><p>Read the accompanying reflection.</p><a href={href(entry)}>Read {entry.title} <MoonMark/></a></dialog></>}
function Films(){const films=library.filter(e=>e.video);return <main id="main" className="films"><div className="wrap page-heading"><span className="eyebrow">QUIET FILMS</span><h1>A little less noise.<br/> <em>A little more feeling.</em></h1><p>Small films to sit with. Press play when you’re ready.</p></div><div className="wrap film-list">{films.map((e,i)=><article className="film-feature" key={e.slug}><div className="film-poster"><img src={e.image} alt="" loading={i===0?'eager':'lazy'}/><FilmPlayer entry={e}/></div><div><a className="eyebrow film-theme" href={`/collection/?theme=${encodeURIComponent(e.category)}`} aria-label={`Explore writing on ${e.category}`}>0{i+1} / {e.category} <MoonMark/></a><h2>{e.title}</h2><p>{e.excerpt}</p><a className="text-link" href={href(e)}>Read the words <MoonMark/></a></div></article>)}</div><LetterForm/></main>}
function Reader({entry}:{entry:Entry}){
  const openingArtwork=entry.imagePlacement==='opening'
  const imageAfter=openingArtwork?0:3
  const photoEssay=entry.photoEssay
  const [saved,setSaved]=useState(()=>getSaved().includes(entry.slug))
  const [dark,setDark]=useState(false)
  const [progress,setProgress]=useState(0)
  useEffect(()=>{
    const tick=()=>{const max=document.documentElement.scrollHeight-innerHeight;setProgress(max>0?scrollY/max*100:0)}
    addEventListener('scroll',tick,{passive:true});tick()
    return()=>removeEventListener('scroll',tick)
  },[])
  function save(){const next=saved?getSaved().filter(s=>s!==entry.slug):[...getSaved(),entry.slug];try{localStorage.setItem('mc-kept',JSON.stringify(next));setSaved(!saved)}catch{}}
  const next=nextReads[entry.slug]
  const related=next?next.map(slug=>library.find(e=>e.slug===slug)!).filter(Boolean):library.filter(e=>e.category===entry.category&&e.slug!==entry.slug&&e.slug!=='before-you-read').slice(0,2)
  const heading=<>
    <span className="eyebrow">{entry.category} / {entry.format}</span>
    <h1>{entry.title}</h1>
    {(!openingArtwork||entry.subtitle)&&<p className="reader-deck">{entry.subtitle||entry.excerpt}</p>}
    <div className="reader-tools"><span>{minutes(entry)} min read{entry.slug==='a-year-of-return'?' · 6 October 2026':photoEssay?' · 18 October 2026':''}</span><div><button onClick={save} aria-pressed={saved}>{saved?'Kept ✓':'Keep this piece +'}</button><button onClick={()=>setDark(!dark)} aria-pressed={dark}>{dark?'Light reading':'Dim the page'}</button></div></div>
  </>
  return <main id="main" className={`reader ${entry.slug==='i-knew-those-hands'?'hands-reader':entry.slug==='the-things-we-carry-into-december'?'december-reader':''} ${openingArtwork?'opening-artwork':''} ${photoEssay?'photo-essay':''} ${dark?'night-reading':''}`}>
    <div className="reading-progress" style={{width:`${progress}%`}}/>
    <header className="reader-opening wrap">
      <BackToPath entry={entry}/><a className="back-link" href="/collection/">Back to the writing <MoonMark/></a>
      {photoEssay?<><div className="reader-intro">{heading}</div><EssayFigure images={[photoEssay.opening]} opening/></>:heading}
    </header>
    <article className={`manuscript ${entry.format==='Poem'?'poem':''}`} aria-label={entry.title}>
      {entry.slug==='i-knew-those-hands'?<HandsEssayBody entry={entry}/>:photoEssay?<PhotoEssayBody entry={entry}/>:<>
        {entry.paragraphs.slice(0,imageAfter).map((p,i)=><p key={i} className={p.length<35?'quiet-line':''}>{p}</p>)}
        {entry.image&&<div className="reader-image"><img src={entry.image} alt={entry.imageAlt || ''}/>{entry.video&&<FilmPlayer entry={entry}/>}{entry.imageCaption&&<p className="artwork-caption">{entry.imageCaption}</p>}</div>}
        {entry.gallery&&<section className="reader-gallery" aria-label="Images accompanying this reflection"><div>{entry.gallery.map((src,i)=><img key={src} src={src} alt={['A child holding the fabric of an adult’s skirt','A hand beneath a thin sheet of dough','An empty table in warm light'][i]||'A detail from the original series'} loading="lazy"/>)}</div><p>Original Instagram caption. The family photograph mentioned below remains private; these accompanying images are interpretations from the same series.</p></section>}
        {entry.paragraphs.slice(imageAfter).map((p,i)=><p key={i+imageAfter} className={p.length<35?'quiet-line':''}>{p}</p>)}
      </>}
      <div className="essay-end"><Crescent/><p>Moon Confessions</p></div>
    </article>
    <ContinuePath entry={entry} library={library}/>
    {related.length>0&&<section className="related wrap"><span className="eyebrow">READ NEXT</span><h2>Stay a little longer.</h2><div className="related-grid">{related.map(e=><a className="moon-row" key={e.slug} href={href(e)}><span>{e.category}</span><h3>{e.title}</h3><MoonMark/></a>)}</div><a className="text-link" href="/collection/">Back to the writing <MoonMark/></a></section>}
    <LetterForm/>
  </main>
}
function Privacy(){return <main id="main" className="privacy wrap"><span className="eyebrow">A NOTE ON PRIVACY</span><h1>Your quiet is yours.</h1><p>If you subscribe to Letters to you, your email address is shared with Kit to confirm your subscription and send occasional letters from Moon Confessions. You will receive a confirmation email before joining. Kit stores your address, subscription status and signup records, and records delivery, email opens, link clicks, bounces and unsubscribes. We keep optional subscriber-ID and hashed-email tracking in website links switched off. We do not sell your email address or add you to advertising audiences.</p><p>You can unsubscribe using the link in any letter. To ask about your data or request its deletion, write to <a href="mailto:letters@moonconfessions.com">letters@moonconfessions.com</a>. Kit processes subscription information under its <a href="https://kit.com/privacy">privacy policy</a>; its processing may take place outside your country. We retain subscription information while you receive the letters, and limited records as needed to respect an unsubscribe request.</p><p>“Keep this piece” saves only identifiers for the pieces you select in this browser’s local storage. It does not create an account or send your reading choices to a server. You can remove a kept piece using the same button.</p><p>We use Cloudflare Web Analytics to understand visits, the pages people open, how they find this website and how well it loads. It gives us aggregate information such as referring websites, country, browser and device type. It does not use analytics cookies, local storage or fingerprinting to identify visitors. We do not use this information for advertising profiles. You can read more about <a href="https://www.cloudflare.com/web-analytics/">Cloudflare’s approach to privacy</a>.</p><p>Fonts are loaded from Google Fonts; your browser connects to that service to display them. Links to Instagram and Amazon take you to those services, where their privacy terms apply.</p><a className="text-link" href="/">Return home <MoonMark/></a></main>}
export default function MoonSite(){
 const path=decodeURIComponent(location.pathname).replace(/^\/+|\/+$/g,'')
 const entry=['reflection','reflection/index.html'].includes(path)?returnEntry:['about','about/index.html'].includes(path)?library.find(e=>e.slug==='before-you-read'):path.startsWith('read/')?library.find(e=>e.slug===path.split('/')[1]):undefined
 const selected=selectionAt(path)
 const pageTitle=entry?`${entry.title} | Moon Confessions`:selected?`${selected.selection.label} | Moon Confessions`:path.startsWith('collection')?'The Writing | Moon Confessions':path.startsWith('films')?'Quiet films | Moon Confessions':path.startsWith('letters/confirmed')?'You are here | Moon Confessions':path.startsWith('letters')?'Letters to you | Moon Confessions':path.startsWith('the-quiet-return')?'The Quiet Return Journal | Moon Confessions':path.startsWith('find-your-way')?'What brings you here tonight? | Moon Confessions':path.startsWith('from-instagram')?'Come in | Moon Confessions':'Moon Confessions | A quieter place to return'
 useEffect(()=>{document.title=pageTitle},[pageTitle])
 useEffect(()=>{if(!location.hash)return;const frame=requestAnimationFrame(()=>{try{document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({behavior:'instant',block:'start'})}catch{}});return()=>cancelAnimationFrame(frame)},[path])
 let page
 if(entry?.slug==='before-you-read')page=<BeforeYouRead entry={entry} library={library}/>
 else if(entry)page=<Reader entry={entry}/>
 else if(selected)page=<PathPage selection={selected.selection} base={selected.base} library={library}/>
 else if(['','index.html','gateway','gateway/index.html'].includes(path))page=<Home/>
 else if(path.startsWith('collection'))page=<Collection/>
 else if(path.startsWith('films'))page=<Films/>
 else if(['the-quiet-return','the-quiet-return/index.html'].includes(path))page=<QuietReturn/>
 else if(['find-your-way','find-your-way/index.html'].includes(path))page=<main id="main"><Tonight standalone/></main>
 else if(['from-instagram','from-instagram/index.html'].includes(path))page=<InstagramArrival/>
 else if(['letters/confirmed','letters/confirmed/index.html'].includes(path))page=<LettersConfirmed/>
 else if(path.startsWith('letters'))page=<main id="main"><div className="letters-page wrap"><span className="eyebrow">STAY CLOSE</span><h1>When there is<br/> <em>something to say.</em></h1></div><LetterForm full/></main>
 else if(path.startsWith('privacy'))page=<Privacy/>
 else page=<main id="main" className="privacy wrap"><span className="eyebrow">A QUIET DETOUR</span><h1>This page isn’t here.</h1><p>The writing is a good place to find your way back.</p><a className="text-link" href="/collection/">Explore the writing <MoonMark/></a></main>
 return <><Header/>{page}<Footer/></>
}
