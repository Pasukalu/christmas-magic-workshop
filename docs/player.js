const $=id=>document.getElementById(id),a=$('audio'),ctx=$('bars').getContext('2d')
const num=x=>String(x).padStart(2,'0'),clock=x=>num(Math.floor(x/60))+':'+num(Math.floor(x%60))
let n=0
function refresh(){
 const playing=!a.paused
 $('play').textContent=playing?'Ⅱ':'▶'
 $('play').ariaLabel=playing?'暂停':'播放'
 $('disc').style.animationPlayState=playing?'running':'paused'
 $('status').textContent=(playing?'● NOW PLAYING':'◇ TRACK')+'　'+num(n+1)+' / 05'
}
function paint(){
 const p=a.currentTime/(a.duration||tracks[n][2])
 $('seek').value=1000*p
 $('elapsed').textContent=clock(a.currentTime)
 ctx.clearRect(0,0,1080,152)
 tracks[n][3].forEach((v,i)=>{
  ctx.fillStyle=i/216<p?'#ffdb9d':'#69869e'
  ctx.fillRect(i*5,76-v*.72,3,Math.max(3,v*1.44))
 })
 ctx.fillStyle='#fff2cf';ctx.fillRect(p*1078,0,2,152)
}
function start(){a.play().catch(e=>{if(e.name!=='AbortError')$('sub').textContent='音频加载失败，请重新选曲'})}
function select(i,go=true){
 n=(i+tracks.length)%tracks.length
 a.src=n+'.mp3'
 miniTitle.textContent=tracks[n][0]
 $('song').textContent=tracks[n][0];$('sub').textContent=tracks[n][1]
 $('total').textContent=clock(Math.round(tracks[n][2]))
 Array.from($('list').children).forEach((b,j)=>b.classList.toggle('active',n===j))
 paint();refresh();if(go)start()
}
tracks.forEach(([name,scene,d],i)=>{
 const b=document.createElement('button')
 b.innerHTML='<span>'+num(i+1)+'</span><b>'+name+'</b><em>'+scene+'</em><time>'+clock(Math.round(d))+'</time>'
 b.onclick=()=>select(i);$('list').append(b)
})
a.ontimeupdate=paint;a.onplay=a.onpause=refresh;a.onended=()=>select(n+1)
$('seek').oninput=e=>{a.currentTime=(a.duration||tracks[n][2])*e.target.value/1000;paint()}
$('play').onclick=()=>a.paused?start():a.pause()
$('prev').onclick=()=>select(n-1);$('next').onclick=()=>select(n+1)
$('loop').onclick=()=>{$('loop').ariaPressed=String(a.loop=!a.loop)}
$('mute').onclick=()=>{a.muted=!a.muted;$('mute').textContent=a.muted?'×':'♫';$('mute').ariaLabel=a.muted?'取消静音':'静音'}
select(0,false)
const pass=$('pass'),c=pass.getContext('2d'),cover=document.querySelector('article img')
function ticket(){
 c.fillStyle='#ffe9be';c.fillRect(0,0,1400,460)
 c.fillStyle='#12253c';c.fillRect(12,12,1376,436)
 c.strokeStyle='#e7bc74';c.lineWidth=2;c.strokeRect(26,26,1348,408)
 if(cover.naturalWidth)c.drawImage(cover,52,52,356,356)
 c.fillStyle='#ffdc9c';c.font='27px Georgia';c.fillText('NORTH WINDOW STUDIO     /     AURORA EXPRESS',465,99)
 c.font='bold 62px serif';c.fillText('雪村站　→　极光环线',460,209)
 c.font='34px serif';c.fillText('乘客　'+($('guest').value.trim()||'冬夜旅人'),465,310,615)
 c.font='26px serif';c.fillText('圣诞魔法工坊　 ·　纪念票',465,382)
 c.save();c.setLineDash([8,10]);c.beginPath();c.moveTo(1135,30);c.lineTo(1135,430);c.stroke();c.restore()
 c.font='bold 48px Georgia';c.fillText('1225',1190,183);c.font='28px Georgia';c.fillText('SNOW',1208,240);c.fillText('LINE',1219,281)
}
cover.addEventListener('load',ticket);$('guest').oninput=ticket;ticket()
document.querySelector('form').onsubmit=e=>{e.preventDefault();const link=document.createElement('a');link.download='极光列车纪念票.png';link.href=pass.toDataURL();link.click()}

const movie=$('cinema'),video=movie.querySelector('video'),mini=$('mini')
let resumeMusic=false,albumVisible=false,showMini=false
function syncMini(){
 mini.hidden=!showMini||albumVisible||movie.open
 $('miniTitle').textContent=tracks[n][0]
 $('miniPlay').textContent=a.paused?'▶':'Ⅱ'
 $('miniPlay').ariaLabel=a.paused?'播放':'暂停'
 $('listen').textContent=a.paused?'♫　试听原声':'Ⅱ　暂停原声'
}
new IntersectionObserver(([entry])=>{
 albumVisible=entry.isIntersecting
 syncMini()
},{rootMargin:'0px 0px -90px 0px'}).observe(document.querySelector('.buttons'))
a.addEventListener('play',()=>{showMini=true;syncMini()})
a.addEventListener('pause',syncMini)
a.addEventListener('timeupdate',()=>{$('progress').style.width=100*a.currentTime/(a.duration||tracks[n][2])+'%'})
$('listen').onclick=$('miniPlay').onclick=$('play').onclick
$('skip').onclick=$('next').onclick
$('closeBar').onclick=()=>{showMini=false;a.pause();a.currentTime=0;syncMini()}
$('watch').onclick=()=>{
 resumeMusic=!a.paused;a.pause();movie.showModal();syncMini()
 video.play().catch(()=>{})
}
$('exitMovie').onclick=()=>movie.close()
movie.onclose=()=>{video.pause();syncMini();if(resumeMusic)start()}
movie.onclick=e=>{if(e.target===movie)movie.close()}
video.onended=()=>movie.close()

