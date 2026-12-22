'use strict'
const $ = id => document.getElementById(id)
const {papers, topics, chapters, guide, studies, links, bib, kinds} = JSON.parse($('records').textContent)
const byId = new Map(papers.map(p => [p.id, p]))
const storageKey = 'unicae-favorites-v2'
const views = [...document.querySelectorAll('[data-view]')]
const perPage = 20
let saved = new Set(), rows = [], exportIds = [], view = 'papers', topic = '', page = 1, timer
try {
  saved = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]').filter(k => byId.has(k)))
} catch {}
const text = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const fold = s => String(s).normalize('NFKD').replace(/\p{M}/gu,'').replace(/[‐‑‒–—]/g,'-').toLowerCase()
const outbound = (href, label, cls='') => '<a target="_blank" rel="noopener noreferrer" class="'+cls+'" href="'+text(href)+'">'+text(label)+'</a>'
const titlecase = s => s.charAt(0).toUpperCase() + s.slice(1)
const chapter = n => chapters[n]?.[1]
const tint = n => 'style="--tint:var(--s'+(Number(n[0])||2)+')"'
const matches = (ns,n) => n === '' || (n === 'intro' ? ns.length === 0 : ns.some(s => s===n || s.startsWith(n+'.')))
const studySections = ids => [...new Set(ids.flatMap(k=>byId.get(k).sections))].sort()
const refs = studies.flatMap(s => s.items.map(item => ({...item,group:s.group,sections:studySections(item.papers)})))
const fields = new Map(papers.map(p => [p.id, fold([p.id,p.title,p.alias,p.url,p.preprint,p.authors,...authorNames(p),p.label,p.venue,p.doi,p.year,p.kind,
  ...p.sections.map(n=>topics[n]),...refs.filter(s=>s.papers.includes(p.id)).map(s=>s.name)].join(' '))]))
function optionList(id, list) {
  for (const [value,label] of list) $(id).add(new Option(label,value))
}
optionList('year',[['','All years'],...[...new Set(papers.map(p=>p.year))].sort((a,b)=>b-a).map(y=>[y,y])])
optionList('type',[['','All resources'],...kinds.map(k=>[k,'With '+k]),['Published','Published'],['Preprint','Preprints'],['Technical report','Reports'],['Accepted','Accepted']])
optionList('topic',[['','All survey topics'],['intro','Background reading']])
for (const [n,c] of Object.entries(chapters)) {
  optionList('topic',[[n,'§'+n+'  '+c[1]],...Object.entries(topics).filter(([s])=>s.startsWith(n+'.')).map(([s,v])=>[s,'§'+s+'  '+v])])
}
$('np').textContent = papers.length
$('ns').textContent = refs.length
$('surveyTitle').textContent = guide.title
$('edition').textContent = 'Survey edition · '+guide.edition
function notify(note){
  $('toast').textContent = note
  $('toast').hidden = false
  clearTimeout(timer)
  timer = setTimeout(()=>$('toast').hidden=true,2400)
}
function navigate(){
  const base = view==='studies' ? refs : view==='saved' ? papers.filter(p=>saved.has(p.id)) : papers
  function nav(n,label,sub=false){
    const count = base.filter(p=>matches(p.sections,n)).length
    return '<button data-topic="'+n+'" '+tint(n)+' class="'+(n===topic?'current ':'')+(sub?'sub':'')+'" aria-pressed="'+(n===topic)+'">'+
      (n && n!=='intro'?'<i>'+n+'</i>':'')+text(label)+'<b>'+count+'</b></button>'
  }
  let s='<div class="rail">'+nav('','All topics')+nav('intro','Background')+'</div>'
  for(const n of Object.keys(chapters)){
    s+=nav(n,chapter(n))
    if(topic.startsWith(n))for(const [code,label] of Object.entries(topics))if(code.startsWith(n+'.'))s+=nav(code,label,true)
  }
  $('sections').innerHTML=s
  $('topic').value=topic
  const name = topics[topic] || chapter(topic) || 'Background reading'
  const desc = guide.questions[topic] || chapters[topic]?.[2] || 'Foundational work and surveys cited outside the numbered subsections.'
  const related=Object.keys(guide.background).filter(k=>guide.background[k]===topic)
  $('scope').hidden=!topic
  $('scope').style.setProperty('--tint','var(--s'+(Number(topic[0])||2)+')')
  $('scope').innerHTML='<h2>'+(topic && topic!=='intro'?'§'+topic+'  ':'')+text(name)+'</h2>'+text(desc)+(related.length?'<div class="topics">Related background '+related.map(k=>outbound(byId.get(k).url,'#'+byId.get(k).number)).join(' · ')+'</div>':'')
}
function saveButton(k){
  const on=saved.has(k)
  return '<button class="save" data-save="'+k+'" aria-pressed="'+on+'" aria-label="'+(on?'Remove':'Save')+' reference '+byId.get(k).number+'">'+
    '<svg viewBox="0 0 16 19" fill="'+(on?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 2H14V17L8 13L2 17Z"/></svg>'+(on?'Saved':'Save')+'</button>'
}
function tags(ns){
  return '<div class="topics">'+(ns.length?ns.map(n=>'<button data-topic="'+n+'" '+tint(n)+'>§'+n+' '+text(topics[n])+'</button>').join(''):'<button data-topic="intro">Background reading</button>')+'</div>'
}
function tools(p,inStudy=false){
  const a=links[p.id]||{}
  const extra=kinds.filter(k=>a[k]).map(k=>outbound(a[k],titlecase(k)))
  if(!inStudy&&refs.some(x=>x.papers.includes(p.id)))extra.push('<button class="studyJump" data-study="'+p.number+'">Study guide</button>')
  if(p.preprint)extra.unshift(outbound(p.preprint,"arXiv"))
  if(a.source && !Object.entries(a).some(([k,v])=>k!=='source'&&v===a.source) && a.source!==p.url)extra.push(outbound(a.source,'Source','proof'))
  return '<div class="tools">'+outbound(p.url,'Paper ↗')+extra.join('')+'<button data-copy="'+p.id+'">Copy BibTeX</button></div>'+
    '<details><summary>Citation and venue</summary><p>'+text(p.venue)+' · '+text(p.kind)+'</p><pre tabindex="0">'+text(bib[p.id])+'</pre></details>'
}
function authorNames(p){
  return p.authors.replace(/\\'([a-z])/gi,'$1\u0301').normalize('NFC').split(' / ').map(name=>{
    const pieces=name.split(', ')
    return pieces.length===2 ? pieces[1]+' '+pieces[0] : name
  })
}
function pages(p){
  const groups=[]
  for(const n of p.pages){
    const previous=groups[groups.length-1]
    if(previous&&previous[1]+1===n)previous[1]=n
    else groups.push([n,n])
  }
  return 'Survey '+(p.pages.length===1?'p. ':'pp. ')+groups.map(([a,b])=>a===b?a:a+'–'+b).join(', ')
}
function card(p){
  const authors=authorNames(p)
  const line = authors.length<=5 ? text(authors.join(', ')) : text(authors.slice(0,4).join(', '))+' <button data-authors="'+p.id+'">+ '+(authors.length-4)+' more</button>'
  return '<article><div class="meta"><span>'+text(p.label)+' '+p.year+'</span><b class="num">#'+p.number+'</b><small>'+pages(p)+'</small>'+saveButton(p.id)+'</div>'+
  '<h3>'+outbound(p.url,p.title)+'</h3><div class="authors">'+line+'</div>'+
  (p.alias?'<strong>'+text(p.alias)+'</strong>':'')+tags(p.sections)+(guide.background[p.id]?'<div class="topics"><button data-related data-topic="'+guide.background[p.id]+'">Related reading · §'+guide.background[p.id]+' '+text(topics[guide.background[p.id]])+'</button></div>':'')+tools(p)+'</article>'
}
function study(r){
  const p=byId.get(r.papers[0])
  const multiple=r.papers.length>1
  const sources=r.papers.map(k=>{
    const source=byId.get(k)
    return '<div class="study-ref" data-paper="'+k+'"><div class="meta">'+
      outbound(source.url,'#'+source.number+' · '+source.title)+(multiple?saveButton(k):'')+'</div>'+tools(source,true)+'</div>'
  }).join('')
  return '<article><div class="meta"><span>'+text(r.group)+'</span>'+(multiple?'':saveButton(p.id))+'</div>'+
    '<h3>'+outbound(p.url,r.name)+'</h3><dl><dt>Sample</dt><dd>'+text(r.unit)+'</dd><dt>Reference</dt><dd>'+text(r.reference)+'</dd>'+
    '<dt>Suggested test</dt><dd>'+text(r.compare)+'</dd></dl>'+tags(r.sections)+sources+'</article>'
}
function updateAddress(push){
  const params=new URLSearchParams()
  for(const [k,v] of Object.entries({view:view==='papers'?'':view,topic,q:$('q').value,type:$('type').value,year:$('year').value,sort:$('sort').value==='survey'?'':$('sort').value,page:page===1?'':page})){
    if(v)params.set(k,v)
  }
  const hash=params.toString()
  if(hash===location.hash.slice(1))return
  try{history[push?'pushState':'replaceState'](null,'','#'+hash)}catch{}
}
function render(resetPage=true,push=false){
  if(resetPage)page=1
  views.forEach(b=>{b.classList.toggle('active',b.dataset.view===view); b.setAttribute('aria-pressed',String(b.dataset.view===view))})
  $('nb').textContent=saved.size
  const terms=fold($('q').value.trim()).split(/\s+/).filter(Boolean),type=$('type').value,year=Number($('year').value)
  const studyMode=view==='studies'
  const sources=r=>studyMode?r.papers.map(k=>byId.get(k)):[r]
  function keep(p,target=''){
    return matches(p.sections,topic)&&(view!=='saved'||saved.has(p.id))&&
      (!year||p.year===year)&&(!type||type===p.kind||Boolean(links[p.id]?.[type]))&&
      terms.every(t=>/^#\d+$/.test(t)?Number(t.slice(1))===p.number:fields.get(p.id).includes(t)||target.includes(t))
  }
  // A study can cite several papers. Display, save and export only the matching sources.
  rows=studyMode ? refs.flatMap(r=>{
    const target=fold([r.name,r.unit,r.reference,r.compare,r.group].join(' '))
    const ids=r.papers.filter(k=>keep(byId.get(k),target))
    return ids.length?[{...r,papers:ids,sections:studySections(ids)}]:[]
  }) : papers.filter(p=>keep(p))
  const sort=$('sort').value
  if(sort==='title')rows.sort((a,b)=>(a.name||a.title).localeCompare(b.name||b.title))
  if(sort==='new'||sort==='old'){
    const edge=r=>(sort==='new'?Math.max:Math.min)(...sources(r).map(p=>p.year))
    rows.sort((a,b)=>(edge(b)-edge(a))*(sort==='new'?1:-1))
  }
  exportIds=[...new Set(rows.flatMap(r=>sources(r).map(p=>p.id)))]
  const max=Math.max(1,Math.ceil(rows.length/perPage))
  page=Math.max(1,Math.min(page,max))
  const start=(page-1)*perPage
  $('list').innerHTML=rows.slice(start,start+perPage).map(studyMode?study:card).join('')||
    '<div class="empty">'+(view==='saved'&&!saved.size?'Use Save on a paper to build a reading list.':'No matches. Try a broader section or clear the filters.')+'</div>'
  $('count').textContent=rows.length+(studyMode?(rows.length===1?' study':' studies'):(rows.length===1?' paper':' papers'))
  $('reset').hidden=!(type||year||topic||terms.length||sort!=='survey')
  $('export').disabled=!rows.length
  $('export').textContent='Export BibTeX ('+exportIds.length+')'
  $('pagination').hidden=max===1
  $('page').textContent=page+' / '+max
  $('prev').disabled=page===1
  $('next').disabled=page===max
  navigate()
  updateAddress(push)
}
function scrollResults(){
  const top=$('search').getBoundingClientRect().top
  if(top<0)window.scrollBy(0,top-18)
}
function clearFilters(){
  for(const k of ['q','type','year'])$(k).value=''
  $('sort').value='survey'
  topic=''
}
function focusResults(){
  $('list').focus({preventScroll:true})
  scrollResults()
}
document.addEventListener('click',async event=>{
  const el=event.target.closest('button')
  if(!el)return
  const d=el.dataset
  if(d.view){view=d.view;clearFilters();render(true,true);return}
  if(d.study){
    view='studies';clearFilters();$('q').value='#'+d.study;render(true,true);focusResults();return
  }
  if('topic' in d){
    const fromNav=$('sections').contains(el)
    if('related' in d){view='papers';clearFilters()}
    topic=d.topic
    render(true,true)
    if(fromNav){
      $('sections').querySelector('.current').focus({preventScroll:true})
      scrollResults()
    }else focusResults()
    return
  }
  if(d.save){
    const active=saved.has(d.save)
    if(active)saved.delete(d.save)
    else saved.add(d.save)
    try{localStorage.setItem(storageKey,JSON.stringify([...saved]))}catch{notify('Saved for this session. Export to keep your list.')}
    if(view==='saved'){
      const i=[...$('list').querySelectorAll('[data-save]')].indexOf(el)
      render(false)
      const remaining=$('list').querySelectorAll('[data-save]')
      const next=remaining[Math.min(i,remaining.length-1)]
      if(next)next.focus()
      else focusResults()
    }else{
      el.outerHTML=saveButton(d.save)
      $('nb').textContent=saved.size
      $('list').querySelector('[data-save="'+d.save+'"]').focus({preventScroll:true})
    }
    return
  }
  if(d.authors){el.parentElement.textContent=authorNames(byId.get(d.authors)).join(', ');return}
  if(d.copy){
    try{await navigator.clipboard.writeText(bib[d.copy]);notify('BibTeX copied')}
    catch{
      const info=el.closest('.study-ref, article').querySelector('details')
      info.open=true
      const sel=window.getSelection(),range=document.createRange()
      range.selectNodeContents(info.querySelector('pre'));sel.removeAllRanges();sel.addRange(range)
      notify('Citation selected. Copy with ⌘C or Ctrl+C.')
    }
  }
})
$('export').onclick=()=>{
  const link=document.createElement('a')
  const data=exportIds.map(k=>bib[k]).join('\n\n')+'\n'
  link.download='unicae-'+view+'-'+exportIds.length+'.bib'
  link.href=URL.createObjectURL(new Blob([data],{type:'text/plain;charset=utf-8'}))
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
$('prev').onclick=()=>{page--;render(false,true);focusResults()}
$('next').onclick=()=>{page++;render(false,true);focusResults()}
$('reset').onclick=()=>{clearFilters();render(true,true);$('q').focus()}
$('topic').onchange=()=>{topic=$('topic').value;render(true,true)}
$('q').oninput=()=>render()
for(const k of ['type','year','sort'])$(k).onchange=()=>render()
document.querySelector('.skip').onclick=ev=>{ev.preventDefault();$('q').focus()}
document.addEventListener('keydown',ev=>{
  if(ev.key==='/'&&!ev.ctrlKey&&!ev.metaKey&&!['INPUT','SELECT','TEXTAREA'].includes(document.activeElement.tagName)){
    ev.preventDefault();$('q').focus()
  }
})
function restore(){
  const params=new URLSearchParams(location.hash.slice(1))
  view=views.some(v=>v.dataset.view===params.get('view'))?params.get('view'):'papers'
  for(const key of ['type','year','sort','topic']){
    const choice=params.get(key)
    $(key).value=[...$(key).options].some(o=>o.value===choice)?choice:$(key).options[0].value
  }
  topic=$('topic').value
  $('q').value=params.get('q')||''
  page=parseInt(params.get('page'),10)||1
  render(false)
}
window.addEventListener('hashchange',()=>{if(location.hash!=='#search')restore()})
restore()
