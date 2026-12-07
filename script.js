const photoFiles = [
"assets/photo-01.jpg","assets/photo-02.jpg","assets/photo-03.jpg","assets/photo-04.jpg","assets/photo-05.jpg",
"assets/photo-06.jpg","assets/photo-07.jpg","assets/photo-08.jpg","assets/photo-09.jpg","assets/photo-10.jpg",
"assets/photo-11.jpg","assets/photo-12.jpg","assets/photo-13.jpg","assets/photo-14.jpg","assets/photo-15.jpg"
];
const gallery=document.getElementById("gallery");
let current=0;
const cards=photoFiles.map((src,i)=>{const card=document.createElement("div");card.className="photo-card";const img=document.createElement("img");img.src=src;img.alt=`Saved memory ${i+1}`;img.loading=i>2?"lazy":"eager";card.appendChild(img);card.addEventListener("click",()=>openLightbox(i));gallery.appendChild(card);return card});
function showPhoto(){cards.forEach((c,i)=>{c.className="photo-card";const d=(i-current+cards.length)%cards.length;if(d===0)c.classList.add("active");else if(d===1)c.classList.add("right");else if(d===cards.length-1)c.classList.add("left");else c.classList.add("hidden")});document.getElementById("photoCount").textContent=`${String(current+1).padStart(2,"0")} / ${String(cards.length).padStart(2,"0")}`}
function move(n){current=(current+n+cards.length)%cards.length;showPhoto()}
document.getElementById("prevPhoto").onclick=()=>move(-1);document.getElementById("nextPhoto").onclick=()=>move(1);showPhoto();

const lightbox=document.getElementById("lightbox"),lightImg=document.getElementById("lightboxImage");
function openLightbox(i){current=i;lightImg.src=photoFiles[current];lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false")}
function closeLightbox(){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true")}
document.getElementById("closeLightbox").onclick=closeLightbox;
document.getElementById("lightPrev").onclick=()=>{move(-1);lightImg.src=photoFiles[current]};
document.getElementById("lightNext").onclick=()=>{move(1);lightImg.src=photoFiles[current]};
lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLightbox();if(e.key==="ArrowRight"&&lightbox.classList.contains("open"))document.getElementById("lightNext").click();if(e.key==="ArrowLeft"&&lightbox.classList.contains("open"))document.getElementById("lightPrev").click()});

const song=document.getElementById("song"),musicBtn=document.getElementById("musicToggle"),musicLabel=document.getElementById("musicLabel");
musicBtn.addEventListener("click",async()=>{if(song.paused){try{await song.play();musicBtn.classList.add("playing");musicLabel.textContent="Pause our song"}catch(e){musicLabel.textContent="Tap to play song"}}else{song.pause();musicBtn.classList.remove("playing");musicLabel.textContent="Play our song"}});
song.addEventListener("ended",()=>{musicBtn.classList.remove("playing");musicLabel.textContent="Play our song"});

const sparkleBox=document.getElementById("sparkles");
for(let i=0;i<42;i++){const s=document.createElement("span");s.className="spark";s.textContent=Math.random()>.45?"✦":"·";s.style.left=Math.random()*100+"%";s.style.top=Math.random()*100+"%";s.style.setProperty("--dur",3+Math.random()*5+"s");s.style.setProperty("--delay",Math.random()*5+"s");s.style.setProperty("--size",7+Math.random()*11+"px");sparkleBox.appendChild(s)}
function floatHeart(){const h=document.createElement("span");h.className="heart-float";h.textContent=["♡","♥","✧"][Math.floor(Math.random()*3)];h.style.left=Math.random()*100+"vw";h.style.fontSize=12+Math.random()*16+"px";h.style.setProperty("--drift",(Math.random()*100-50)+"px");h.style.animationDuration=6+Math.random()*4+"s";document.body.appendChild(h);setTimeout(()=>h.remove(),10500)}
setInterval(floatHeart,1800);
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
