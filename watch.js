const params=new URLSearchParams(location.search),id=params.get('id');
const fallbackThumb='https://placehold.co/640x360/102945/9bdcff?text=BlueTube';
const esc=s=>String(s??'');
fetch('data/videos.json').then(r=>r.json()).then(videos=>{
 const video=videos.find(v=>String(v.id)===String(id));
 const title=document.getElementById('videoTitle'),frame=document.getElementById('playerFrame');
 if(!video){title.textContent='Video tidak ditemukan';document.getElementById('videoDescription').textContent='Video mungkin telah dipindahkan atau ID tidak valid.';return;}
 document.title=video.title+' — BlueTube';title.textContent=video.title;
 document.getElementById('videoMeta').textContent=`${video.channel||'BlueTube'} · ${video.views||''} · ${video.date||''}`;
 document.getElementById('videoDescription').textContent=video.description||'Tidak ada deskripsi.';
 if(video.embedUrl){frame.innerHTML=`<iframe src="${esc(video.embedUrl)}" title="${esc(video.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>`;}
 else if(video.videoUrl){frame.innerHTML=`<video controls playsinline poster="${esc(video.thumbnail||fallbackThumb)}"><source src="${esc(video.videoUrl)}"></video>`;}
 else{frame.innerHTML='<div class="player-placeholder"><span>▶</span><p>Tambahkan videoUrl atau embedUrl di data/videos.json</p></div>';}
 const others=videos.filter(v=>v.id!==video.id).slice(0,8);
 document.getElementById('recommendations').innerHTML=others.map(v=>`<a class="recommend-card" href="watch.html?id=${encodeURIComponent(v.id)}"><img src="${esc(v.thumbnail||fallbackThumb)}" alt="" onerror="this.src='${fallbackThumb}'"><div><h3>${esc(v.title)}</h3><p>${esc(v.channel||'BlueTube')}</p><p>${esc(v.views||'')}</p></div></a>`).join('');
}).catch(()=>{document.getElementById('videoTitle').textContent='Gagal memuat data video';});
