const anime = [
 {id:1,title:"المحقق كونان",genre:"غموض",year:"1996",emoji:"🔍",desc:"مغامرات وجرائم وألغاز يحاول كونان كشف أسرارها."},
 {id:2,title:"هايكيو!!",genre:"رياضة",year:"2014",emoji:"🏐",desc:"رحلة فريق مدرسي في عالم الكرة الطائرة."},
 {id:3,title:"قاتل الشياطين",genre:"مغامرة",year:"2019",emoji:"⚔️",desc:"مغامرة خيالية حول الشجاعة والعائلة."},
 {id:4,title:"فروتس باسكت",genre:"دراما",year:"2019",emoji:"🍙",desc:"قصة دافئة عن الصداقة والعائلة."},
 {id:5,title:"اسمك",genre:"خيال",year:"2016",emoji:"🌠",desc:"حكاية خيالية عن رابط غامض بين شخصين."},
 {id:6,title:"ديث نوت",genre:"غموض",year:"2006",emoji:"📓",desc:"صراع ذهني مليء بالأسرار والقرارات الصعبة."}
];
const favs = new Set(JSON.parse(localStorage.getItem("lojain-favs")||"[]"));
const grid=document.getElementById("animeGrid"), favGrid=document.getElementById("favoriteGrid");
function card(a){return `<article class="card"><div class="poster" aria-hidden="true">${a.emoji}</div><div class="card-body"><h3>${a.title}</h3><span class="meta">${a.genre} · ${a.year}</span><p>${a.desc}</p><button class="fav" data-id="${a.id}">${favs.has(a.id)?"★ في المفضلة":"☆ أضيفي للمفضلة"}</button></div></article>`}
function render(){const q=document.getElementById("search").value.trim().toLowerCase(),g=document.getElementById("genre").value;const filtered=anime.filter(a=>(a.title.toLowerCase().includes(q)||a.genre.includes(q))&&(!g||a.genre===g));grid.innerHTML=filtered.map(card).join("")||'<p class="empty">لا توجد نتائج مطابقة.</p>';document.getElementById("resultCount").textContent=`${filtered.length} أعمال`;const fs=anime.filter(a=>favs.has(a.id));favGrid.innerHTML=fs.map(card).join("");document.getElementById("emptyFav").hidden=fs.length>0;}
document.addEventListener("click",e=>{const b=e.target.closest(".fav");if(!b)return;const id=Number(b.dataset.id);favs.has(id)?favs.delete(id):favs.add(id);localStorage.setItem("lojain-favs",JSON.stringify([...favs]));render();});
document.getElementById("search").addEventListener("input",render);document.getElementById("genre").addEventListener("change",render);document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));render();
