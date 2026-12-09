const $=id=>document.getElementById(id);const video=$('video');const videoInput=$('videoInput');let objectUrl=null;
$('chooseBtn').addEventListener('click',()=>videoInput.click());
$('dropZone').addEventListener('click',e=>{if(e.target.id!=='chooseBtn')videoInput.click()});
$('dropZone').addEventListener('dragover',e=>{e.preventDefault();$('dropZone').classList.add('drag')});
$('dropZone').addEventListener('dragleave',()=>$('dropZone').classList.remove('drag'));
$('dropZone').addEventListener('drop',e=>{e.preventDefault();const f=e.dataTransfer.files[0];if(f&&f.type.startsWith('video/'))loadVideo(f)});
videoInput.addEventListener('change',e=>{if(e.target.files[0])loadVideo(e.target.files[0])});
function loadVideo(file){if(objectUrl)URL.revokeObjectURL(objectUrl);objectUrl=URL.createObjectURL(file);video.src=objectUrl;$('videoWrap').hidden=false;$('dropZone').hidden=true;$('clipName').textContent=file.name;$('aiMessage').textContent='ویدیو آماده است. یک سبک انتخاب کن تا پیشنهاد اولیه را روی پیش‌نمایش ببینی.'}
video.addEventListener('loadedmetadata',()=>{ $('seek').max=video.duration||100;updateTime()});
video.addEventListener('timeupdate',()=>{ $('seek').value=video.currentTime;updateTime()});
function updateTime(){const fmt=n=>{if(!Number.isFinite(n))return'00:00';return String(Math.floor(n/60)).padStart(2,'0')+':'+String(Math.floor(n%60)).padStart(2,'0')};$('timeLabel').textContent=fmt(video.currentTime)+' / '+fmt(video.duration)}
$('playBtn').onclick=()=>{if(!video.src){$('aiMessage').textContent='اول یک ویدیو انتخاب کن.';return}if(video.paused){video.play();$('playBtn').textContent='Ⅱ'}else{video.pause();$('playBtn').textContent='▶'}};
$('seek').addEventListener('input',()=>{if(video.duration)video.currentTime=Number($('seek').value)});
$('speed').onchange=e=>video.playbackRate=Number(e.target.value);
function applyFilters(){const b=$('brightness').value,c=$('contrast').value,s=$('saturation').value;video.style.filter='brightness('+b+'%) contrast('+c+'%) saturate('+s+'%)';$('brightnessVal').textContent=b+'%';$('contrastVal').textContent=c+'%';$('saturationVal').textContent=s+'%'}
['brightness','contrast','saturation'].forEach(id=>$(id).addEventListener('input',applyFilters));
const presets={cinematic:{brightness:96,contrast:118,saturation:88,speed:1,txt:'پیشنهاد سینمایی اعمال شد: کنتراست کمی بیشتر و رنگ‌ها کنترل‌شده‌تر شدند.'},vibrant:{brightness:108,contrast:110,saturation:145,speed:1.15,txt:'پیشنهاد پرانرژی اعمال شد: روشنایی و اشباع رنگ افزایش یافت.'},soft:{brightness:108,contrast:92,saturation:82,speed:1,txt:'پیشنهاد نرم اعمال شد: تصویر روشن‌تر و رنگ‌ها ملایم‌تر شدند.'},mono:{brightness:100,contrast:112,saturation:0,speed:1,txt:'پیشنهاد سیاه‌وسفید اعمال شد.'}};
$('autoBtn').onclick=()=>{if(!video.src){$('aiMessage').textContent='برای شروع، اول ویدیوت رو انتخاب کن.';return}const p=presets[$('mood').value];$('brightness').value=p.brightness;$('contrast').value=p.contrast;$('saturation').value=p.saturation;$('speed').value=p.speed;video.playbackRate=p.speed;applyFilters();$('aiMessage').textContent=p.txt+' این یک preset آزمایشی است، نه تحلیل واقعی هوش مصنوعی.'};
$('resetBtn').onclick=()=>{$('brightness').value=100;$('contrast').value=100;$('saturation').value=100;$('speed').value=1;video.playbackRate=1;applyFilters();$('aiMessage').textContent='تنظیمات به حالت اولیه برگشت.'};