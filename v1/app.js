'use strict';
const $ = s=>document.querySelector(s), $$ = s=>Array.from(document.querySelectorAll(s));
const services = [
 {name:['Artist','Management'],label:['매니지먼트','Management'],tag:['밴드와 연주자를 위한 매니지먼트','Management for bands and musicians'],copy:['연주에만 집중하세요. 섭외와 일정, 음반과 공연은 더블에스가 관리합니다.','You focus on playing. We look after bookings, schedules, records and shows.']},
 {name:['Live &','Events'],label:['공연·행사','Live & events'],tag:['연주가 주인공인 무대를 만듭니다','Stages where the players lead'],copy:['클럽 공연과 지역 축제, 기업 행사까지 밴드와 연주자에게 맞는 무대를 찾고 기획합니다.','From club nights to festivals and company events, we find and plan the right stage for each act.']},
 {name:['Music & Film','Production'],label:['음반·영상 제작','Music & film'],tag:['연주를 음반과 영상으로 남깁니다','Your playing, on record and on film'],copy:['곡을 고르고 제작진을 꾸려 녹음과 촬영을 진행합니다. 발매 일정과 홍보도 함께 계획합니다.','We choose repertoire, assemble a crew, record and film, then plan the release and promotion.']},
 {name:['Classical &','Crossover'],label:['클래식·협업','Crossover'],tag:['클래식 연주자도 함께합니다','A home for classical players too'],copy:['연주회와 협연을 기획하고 밴드와 클래식 악기가 만나는 무대를 만듭니다.','We plan recitals and collaborations, and stages where bands meet classical instruments.']}
];
const words={
 skip:['사업 분야 바로가기','Skip to services'], more:['사업 분야 보기','Explore our work'], inquiry:['프로젝트 기획안 보기','Explore our concepts'],
 specialty:['더블에스 아티스트 매니지먼트','DOUBLE S ARTIST MANAGEMENT'],
 projectNote:['밴드 라이브부터 악기 협업까지, 세 가지 기획안','Three concepts, from band shows to collaborations'],
 sheetInfo:['국문·영문 소개서 내려받기','Download a one-page introduction'],
 notice:['프로젝트 기획을 설명하기 위해 힉스필드로 제작한 연출 이미지입니다.','These images were created with Higgsfield to illustrate the project concepts.'],
 talk:['협업 문의','Get in touch'], contactTitle:['협업 문의','Get in touch'],
 contactIntro:['밴드·연주자 섭외, 음반·영상 제작, 소속 활동에 대해 더블에스와 이야기해 보세요.','Talk to Double S about booking a band or musician, making a record or film, or joining us as an artist.'],
 number:['010-7374-7315','+82 10 7374 7315'],copy:['번호 복사','Copy number'],
 heading:['연주하는 사람들을 위한\n엔터테인먼트 회사','An entertainment company\nfor people who play'],
 story:['더블에스는 밴드와 악기 연주자를 관리하는 엔터테인먼트 회사입니다. 대중음악을 중심으로 클래식까지, 기타·베이스·드럼·건반·현악기를 연주하는 아티스트의 섭외와 일정, 음반과 공연을 맡습니다.','Double S is a Korean entertainment company that manages bands and instrumentalists. Centred on popular music and open to classical, we handle bookings, schedules, records and shows for artists who play guitar, bass, drums, keys and strings.'],
 development:['밴드·연주자 매니지먼트','Band and musician management'],
 devbody:['밴드와 연주자를 발굴해 활동을 관리합니다. 섭외 문의와 일정, 출연 조건을 조율하고 프로필과 연주 영상을 준비해 한 해의 활동 계획을 함께 세웁니다.','We discover bands and musicians and manage their work: handling enquiries, schedules and terms, preparing profiles and performance videos, and planning the year together.'],
 music:['공연·행사 기획','Live shows and events'],
 musicbody:['클럽 공연, 지역 축제, 기업 행사에 맞는 밴드와 연주자를 구성합니다. 연주 시간과 곡 순서, 악기와 음향, 리허설 일정까지 조율합니다.','We put together bands and players for club nights, local festivals and company events, and coordinate set lists, backline, sound and rehearsals.'],
 partnership:['음반·영상 제작','Music and film production'],
 partbody:['연주곡과 밴드 음원, 라이브 영상을 기획합니다. 작곡가, 프로듀서, 영상 감독과 팀을 꾸리고 발매 일정과 홍보를 조율합니다.','We plan instrumental tracks, band releases and live films, bring composers, producers and directors together, and coordinate releases and promotion.'],
 touring:['클래식·악기 협업','Classical and crossover'],
 tourbody:['연주회와 협연, 해외 공연을 기획합니다. 영문 소개 자료를 준비하고 밴드와 클래식 연주자가 함께하는 무대도 만듭니다.','We plan recitals, collaborations and concerts abroad, prepare English materials, and create stages that bands and classical players share.'],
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
 {pic:'band',tag:'BAND  /  LIVE',title:['네 사람의 합','Four in the Room'],type:['4인조 밴드 · 라이브 무대','Four-piece band · Live show'],body:['기타, 베이스, 건반, 드럼이 작은 공연장에서 한 시간의 연주를 들려줍니다. 익숙한 곡을 밴드 편곡으로 다시 연주하고, 마지막에 자작곡을 처음 공개합니다.','Guitar, bass, keys and drums fill a small venue for an hour. Familiar songs return in new band arrangements, and the set ends with the first performance of an original.'],role:['공연장과 일정을 잡고 곡 순서를 함께 정합니다. 공연을 라이브 영상으로 촬영해 발매 홍보로 이어 갑니다.','Book the venue, shape the set list with the band, film the show and use the footage to promote the release.']},
 {pic:'guitar',tag:'GUITAR  /  FILM',title:['기타 한 대, 세 장면','One Guitar, Three Scenes'],type:['일렉기타 · 연주 영상','Electric guitar · Performance film'],body:['기타리스트 한 명이 같은 멜로디를 세 가지 소리로 연주합니다. 깨끗한 톤, 거친 드라이브, 길게 남는 잔향에 맞춰 조명과 장면이 바뀝니다.','One guitarist plays the same melody three ways. Clean tones, overdrive and a long reverb tail each cue a change of light and scene.'],role:['연주자의 소리가 잘 드러나는 곡을 고르고 영상을 제작해 섭외와 브랜드 협업에 쓸 소개 자료로 만듭니다.','Choose a piece that shows the player’s sound, produce the film and turn it into a calling card for bookings and brand work.']},
 {pic:'strings',tag:'CELLO & GUITAR  /  CROSSOVER',title:['첼로와 일렉기타','Cello Meets Electric'],type:['첼로와 일렉기타 · 협업 무대','Cello and electric guitar · Collaboration'],body:['첼로와 일렉기타가 대중가요를 악기만으로 다시 연주합니다. 두 악기가 반주와 선율을 번갈아 맡고, 후렴에서는 나란히 멜로디를 이끕니다.','A cello and an electric guitar revisit popular songs without words. They trade accompaniment and melody, then carry the chorus side by side.'],role:['두 연주자에게 맞는 곡을 고르고 편곡을 의뢰해 공연장과 행사에서 선보일 프로그램으로 만듭니다.','Choose songs that suit both players, commission arrangements and turn them into a programme for venues and events.']}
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

