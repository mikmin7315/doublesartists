'use strict';
const $ = s=>document.querySelector(s), $$ = s=>Array.from(document.querySelectorAll(s));
const services = [
 {name:['Artist','Management'],label:['대중음악','Popular music'],tag:['무대가 기다리는 아티스트','Artists made for the stage'],copy:['더블에스는 가수, 밴드, 공연팀을 발굴하고 음반과 무대를 함께 만듭니다.','We discover singers, bands and performance teams, and build their records and shows with them.']},
 {name:['Live &','Events'],label:['행사·공연 기획','Live & events'],tag:['행사에 꼭 맞는 무대를 만듭니다','The right act for every occasion'],copy:['기업 행사와 지역 축제, 단독 공연까지 자리의 성격에 맞춰 출연진과 무대를 기획합니다.','We plan line-ups and stages for company events, local festivals and headline shows.']},
 {name:['Music & Film','Production'],label:['음반·영상 제작','Music & film'],tag:['목소리와 무대를 작품으로 남깁니다','Voices and stages, on record and on film'],copy:['곡을 고르고 제작진을 꾸려 녹음과 촬영을 진행합니다. 발매 일정과 홍보도 함께 계획합니다.','We choose songs, assemble a crew, record and film, then plan the release and promotion.']},
 {name:['Classical &','Crossover'],label:['클래식·연주자','Classical'],tag:['클래식 무대도 함께합니다','A home for classical musicians too'],copy:['연주회와 협연, 해외 공연을 기획하고 대중음악과 클래식이 만나는 무대를 만듭니다.','We plan recitals, collaborations and concerts abroad, and stages where pop meets classical.']}
];
const words={
 skip:['사업 분야 바로가기','Skip to services'], more:['사업 분야 보기','Explore our work'], inquiry:['프로젝트 기획안 보기','Explore our concepts'],
 specialty:['더블에스 아티스트 매니지먼트','DOUBLE S ARTIST MANAGEMENT'],
 projectNote:['라이브 무대부터 협업 공연까지, 세 가지 기획안','Three concepts, from live shows to collaborations'],
 sheetInfo:['국문·영문 소개서 내려받기','Download a one-page introduction'],
 notice:['프로젝트 기획을 설명하기 위해 힉스필드로 제작한 연출 이미지입니다.','These images were created with Higgsfield to illustrate the project concepts.'],
 talk:['협업 문의','Get in touch'], contactTitle:['협업 문의','Get in touch'],
 contactIntro:['공연과 행사 섭외, 음반·영상 제작, 아티스트 활동에 대해 더블에스와 이야기해 보세요.','Talk to Double S about booking a show, making a record or film, or working with us as an artist.'],
 number:['010-7374-7315','+82 10 7374 7315'],copy:['번호 복사','Copy number'],
 heading:['아티스트와 함께 만드는\n다음 무대','Building the next stage\nwith our artists'],
 story:['더블에스는 대중음악을 중심으로 클래식까지 함께하는 아티스트 매니지먼트사입니다. 아티스트를 발굴해 트레이닝하고, 음반과 영상, 공연을 기획합니다.','Double S is a Korean artist management company with popular music at its heart and classical music alongside it. We discover and train artists, and plan their records, films and shows.'],
 development:['대중음악 매니지먼트','Popular music management'],
 devbody:['가수, 밴드, 공연팀을 발굴합니다. 보컬과 무대 트레이닝을 함께 준비하고, 음반 발매와 공연을 한 해의 활동 계획으로 엮습니다.','We discover singers, bands and performance teams, prepare vocal and stage training, and build a yearly plan around releases and shows.'],
 music:['행사·공연 기획','Live shows and events'],
 musicbody:['기업 행사, 지자체 축제, 브랜드 행사에 맞는 출연진을 구성합니다. 공연 시간과 곡 순서, 음향과 조명, 리허설 일정까지 조율합니다.','We put together acts for company events, public festivals and brand occasions, and coordinate set lists, sound, lighting and rehearsals.'],
 partnership:['음반·영상 제작','Music and film production'],
 partbody:['싱글과 라이브 영상을 기획합니다. 작곡가, 프로듀서, 영상 감독과 팀을 꾸리고 발매 일정과 홍보를 조율합니다.','We plan singles and live films, bring composers, producers and directors together, and coordinate releases and promotion.'],
 touring:['클래식·연주자','Classical musicians'],
 tourbody:['연주회와 협연, 해외 공연을 기획합니다. 영문 소개 자료를 준비하고 가수와 연주자가 함께하는 무대도 만듭니다.','We plan recitals, collaborations and concerts abroad, prepare English materials, and create stages that singers and instrumentalists share.'],
 footer:['더블에스 아티스트 매니지먼트','Double S Artist Management']
};
let lang=0,current=0;
const T=(ko,en)=>lang?en:ko, translation=key=>words[key][lang], panel=$('#panel');
function choose(index){
 current=(index+services.length)%services.length;
 const service=services[current];
 $$('.backdrop img').forEach((el,i)=>el.classList.toggle('on',i===current));
 $$('.switches button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===current)));
 $('h1 em').textContent=service.name[0]; $('h1 span').textContent=service.name[1];
 $('.tagline').textContent=service.tag[lang]; $('.description').textContent=service.copy[lang];
 $('.hero').dataset.active=current;
}
function render(){
 $('#copy-status').textContent='';
 document.documentElement.lang=T('ko','en');
 document.title=T('더블에스 아티스트 매니지먼트 | Double S','Double S Artist Management');
 $('#ko').setAttribute('aria-pressed',String(!lang));$('#en').setAttribute('aria-pressed',String(!!lang));
 $('#close').setAttribute('aria-label',T('닫기','Close'));$('#burger').setAttribute('aria-label',T('메뉴','Menu'));
 $$('[data-text]').forEach(el=>el.textContent=translation(el.dataset.text));
 $('.switches').setAttribute('aria-label',T('사업 분야','Services'));
 $('.switches').innerHTML=services.map((a,i)=>'<button data-choose="'+i+'" aria-controls="hero-slide">'+a.label[lang]+'</button>').join('');
 $('.roster').innerHTML=concepts.map((p,i)=>'<button class="artist" data-project="'+i+'" aria-haspopup="dialog"><span class="portrait"><img alt="" loading="lazy" width="1536" height="2048" src="assets/'+p.pic+'.webp"></span><span class="person">'+p.title[lang]+'</span><span class="role">'+T('기획 예시  ·  ','CONCEPT  ·  ')+p.tag.split('  /  ')[0]+'</span><i class="plus" aria-hidden="true"></i></button>').join('');
 choose(current)
}
function menu(on){$('header').classList.toggle('active',on);$('#burger').setAttribute('aria-expanded',String(on))}
function show(html){
 menu(false);$('#content').innerHTML=html;
 if(!panel.open)panel.showModal();panel.scrollTop=0;$('#close').focus({preventScroll:true})
}
const concepts=[
 {pic:'live',tag:'VOCAL & BAND  /  LIVE',title:['오늘 밤, 라이브','Live Tonight'],type:['보컬과 밴드 · 라이브 무대','Vocal and band · Live show'],body:['보컬 한 명과 밴드가 작은 공연장에서 한 시간의 무대를 꾸밉니다. 익숙한 노래를 밴드 편곡으로 새롭게 들려주고, 마지막에 아티스트의 신곡을 처음 공개합니다.','A singer and a band fill a small venue for an hour. Familiar songs return in new band arrangements, and the set ends with the first performance of an original single.'],role:['곡 순서와 편곡을 정하고 공연을 라이브 영상으로 촬영해 신곡 발매 홍보로 이어 갑니다.','Shape the set list and arrangements, film the show and use the footage to promote the release.']},
 {pic:'team',tag:'FESTIVAL  /  EVENT',title:['축제의 첫 무대','Opening the Festival'],type:['공연팀 · 축제와 기업 행사','Performance team · Festivals and events'],body:['퍼포먼스 팀이 행사의 문을 여는 20분 무대입니다. 강한 오프닝으로 시선을 모으고, 관객이 함께 따라 하는 구간을 지나 다음 순서로 자연스럽게 이어집니다.','A performance team opens the event with a twenty-minute set. A strong first number draws the crowd in, a section invites them to join, and the energy carries into the next act.'],role:['행사 성격에 맞춰 출연진과 구성을 제안하고 음향, 조명, 리허설 일정을 주최 측과 조율합니다.','Propose the line-up and running order, then coordinate sound, lighting and rehearsals with the organiser.']},
 {pic:'duet',tag:'CELLO & VOCAL  /  CROSSOVER',title:['첼로와 목소리','Cello and Voice'],type:['첼로와 보컬 · 협업 무대','Cello and vocal · Collaboration'],body:['첼로 한 대와 목소리 하나로 대중가요를 다시 부릅니다. 첼로가 반주와 선율을 번갈아 맡고, 후렴에서는 두 소리가 나란히 노래합니다.','One cello and one voice revisit popular songs. The cello moves between accompaniment and melody, and in the chorus the two sing side by side.'],role:['두 사람에게 맞는 곡을 고르고 편곡을 의뢰해 공연장과 행사에서 선보일 프로그램으로 만듭니다.','Choose songs that suit both artists, commission arrangements and turn them into a programme for venues and events.']}
];
function project(n){
 const p=concepts[n];
 show('<div class="feature"><img src="assets/'+p.pic+'.webp" alt=""><div class="copy"><p class="tag">'+T('기획 예시','PROJECT CONCEPT')+'</p><h2 id="panel_title">'+p.title[lang]+'</h2><h3>'+p.type[lang]+'</h3><p>'+p.body[lang]+'</p><h3>'+T('더블에스의 역할','Our role')+'</h3><p>'+p.role[lang]+'</p><div class="profile-links"><button data-project="'+((n+1)%concepts.length)+'" class="cta">'+T('다음 프로젝트','Next project')+'</button><button data-leave="true" class="secondary">'+T('회사 소개서','Company profile')+'</button></div></div></div>')
}

document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');if(!el)return;
 const d=el.dataset;
 if(d.choose!=null)choose(+d.choose);
 if(d.project!=null)project(+d.project);
 if(d.leave!=null){panel.close();location.hash='downloads'}
 if(el.closest('nav')||el.closest('.logo'))menu(false);
 if(!el.closest('header'))menu(false)
});
$('#hero-open').onclick=()=>{$$('.worklist details').forEach((item,i)=>{item.open=current===i})};
$('#ko').onclick=()=>{lang=0;render()};$('#en').onclick=()=>{lang=1;render()};
$('#burger').onclick=()=>menu(!$('header').classList.contains('active'));
$('#close').onclick=()=>panel.close();
panel.onclick=e=>{if(e.target!==panel)return;const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()};
$('#top').onclick=()=>{scrollTo(0,0);$('.logo').focus({preventScroll:true})};
$('#copy-phone').onclick=async()=>{
 const value=translation('number');
 const feedback=$('#copy-status');
 let copied=false;
 try {
  if(navigator.clipboard){await navigator.clipboard.writeText(value);copied=true}
 } catch {}
 if(!copied) {
  const r=document.createRange();r.selectNodeContents($('#business-number span'));
  const selection=window.getSelection();selection.removeAllRanges();selection.addRange(r);
  try {copied=document.execCommand('copy')} catch {}
  if(copied)selection.removeAllRanges()
 }
 feedback.textContent=copied?T('전화번호를 복사했습니다.','Phone number copied.'):T('선택한 전화번호를 복사해 주세요.','Copy the selected number.');
};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')menu(false);
 if(panel.open||$('header').classList.contains('active')||$('.hero').getBoundingClientRect().bottom<150||e.altKey||e.metaKey)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();choose(current+(e.key==='ArrowLeft'?-1:1));if(e.target.closest('.switches'))$$('.switches button')[current].focus()}
});
let x0=0,y0=0;
$('.hero').addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
$('.hero').addEventListener('touchend',e=>{let x=e.changedTouches[0].clientX-x0,y=e.changedTouches[0].clientY-y0;if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*1.5)choose(current+(x<0?1:-1))},{passive:true});
render()

