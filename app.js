const grid=document.getElementById('videoGrid');
const searchInput=document.getElementById('searchInput');
const chips=document.getElementById('categoryChips');
const categoryLinks=document.getElementById('categoryLinks');
let videos=[],categories=[],activeCategory='Semua',query='';
const fallbackThumb='https://placehold.co/640x360/102945/9bdcff?text=BlueTube';
function safeText(value){return String(value??'');}
function render(){
  const filtered=videos.filter(v=>(activeCategory==='Semua'||v.category===activeCategory)&&
    [v.title,v.channel,v.description,v.category].some(x=>safeText(x).toLowerCase().includes(query.toLowerCase())));
  grid.innerHTML=filtered.map(v=>`<a class="video-card" href="watch.html?id=${encodeURIComponent(v.id)}">
    <div class="thumb-wrap"><img loading="lazy" src="${safeText(v.thumbnail||fallbackThumb)}" alt="${safeText(v.title)}" onerror="this.src='${fallbackThumb}'"><span class="duration">${safeText(v.duration||'')}</span></div>
    <div class="video-info"><div class="channel-avatar">${safeText((v.channel||'B').slice(0,1).toUpperCase())}</div><div><h3>${safeText(v.title)}</h3><p>${safeText(v.channel||'BlueTube')}</p><p>${safeText(v.views||'')} · ${safeText(v.date||'')}</p></div></div>
  </a>`).join('');
  document.getElementById('videoCount').textContent=`${filtered.length} video`;
  document.getElementById('emptyState').hidden=filtered.length!==0;
  document.getElementById('sectionTitle').textContent=query?`Hasil: ${query}`:activeCategory==='Semua'?'Video untuk kamu':activeCategory;
}
function chooseCategory(category){
  activeCategory=category;
  document.querySelectorAll('.chip').forEach(el=>el.classList.toggle('active',el.dataset.category===category));
  render();
}
function renderCategories(){
  const all=['Semua',...categories];
  chips.innerHTML=all.map(c=>`<button class="chip ${c===activeCategory?'active':''}" data-category="${safeText(c)}">${safeText(c)}</button>`).join('');
  categoryLinks.innerHTML=categories.map(c=>`<a class="side-link" href="#latest" data-side-category="${safeText(c)}"><span>•</span>${safeText(c)}</a>`).join('');
  chips.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>chooseCategory(b.dataset.category)));
  categoryLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>chooseCategory(a.dataset.sideCategory)));
}
document.getElementById('searchForm').addEventListener('submit',e=>{e.preventDefault();query=searchInput.value.trim();render();});
searchInput.addEventListener('input',()=>{query=searchInput.value.trim();render();});
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
document.getElementById('year').textContent=new Date().getFullYear();
Promise.all([fetch('data/videos.json').then(r=>r.json()),fetch('data/categories.json').then(r=>r.json())])
.then(([v,c])=>{videos=v;categories=c;renderCategories();render();})
.catch(()=>{grid.innerHTML='<p>Data video belum dapat dimuat. Periksa file data/videos.json.</p>';});
