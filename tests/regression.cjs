const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const S=require('../dist/state.js');
const code=fs.readFileSync(require('node:path').join(__dirname,'../dist/prompts.js'),'utf8')+'\n'+fs.readFileSync(require('node:path').join(__dirname,'../dist/visual-guide.js'),'utf8')+'\n'+fs.readFileSync(require('node:path').join(__dirname,'../dist/app.js'),'utf8')+'\n'+fs.readFileSync(require('node:path').join(__dirname,'../dist/course.js'),'utf8')+'\n'+fs.readFileSync(require('node:path').join(__dirname,'../dist/workshop.js'),'utf8')+'\n'+fs.readFileSync(require('node:path').join(__dirname,'../dist/help.js'),'utf8');
function app(initial={},hash='#home'){
 const elements=new Map(),listeners=new Map(),values=new Map([['reels-start-v1',typeof initial==='string'?initial:JSON.stringify(initial)]]);
 const el=k=>{if(!elements.has(k))elements.set(k,{innerHTML:'',textContent:'',dataset:{},style:{},classList:{add(){},remove(){},toggle(){}},querySelector(){return null},focus(){},scrollIntoView(){},showModal(){},insertAdjacentHTML(){},close(){},remove(){},setAttribute(){},removeAttribute(){},disabled:false,isConnected:true});return elements.get(k)};
 const addEventListener=(type,callback,capture=false)=>{
   const key=type+':'+Boolean(capture);
   if(!listeners.has(key))listeners.set(key,[]);
   listeners.get(key).push(callback);
 };
 const dispatch=(type,target)=>Promise.all([...(listeners.get(type+':true')||[]),...(listeners.get(type+':false')||[])].map(fn=>fn({target})));
 const ctx={KadrState:S,structuredClone,console,Date,JSON,Array,Object,Number,String,Boolean,Set,Math,Promise,Blob,URL,location:{hash},history:{pushState(_a,_b,h){ctx.location.hash=h},replaceState(_a,_b,h){ctx.location.hash=h}},localStorage:{getItem:k=>values.get(k)||null,setItem:(k,v)=>values.set(k,v)},document:{querySelector:el,querySelectorAll:()=>[],body:{classList:{toggle(){}}},addEventListener},window:{addEventListener(){},scrollTo(){}},navigator:{},setTimeout:()=>1,clearTimeout(){}};
 vm.createContext(ctx);vm.runInContext(code,ctx);
 return {run:s=>vm.runInContext(s,ctx),values,ctx,
   input:(field,value,type=typeof value==='boolean'?'checkbox':'text')=>dispatch('input',{dataset:{field},value,type,checked:value}),
   click:attribute=>dispatch('click',{closest:selector=>selector==='button'||selector==='button,[data-image]'?{dataset:{},hasAttribute:key=>key===attribute}:null})};
}
test('malformed state shapes cannot break startup',()=>{for(const raw of [null,7,[],{fields:[],done:'bad',activity:[],goal:0},'{']){const a=app(raw);assert.equal(a.run('state.done.length'),0);assert.equal(a.run('state.goal'),1)}});
test('invalid and duplicate mission IDs never inflate XP',()=>{assert.deepEqual(S.normalize({done:[0,0,3,99,-1,'2',null]}).done,[0,3])});
test('different-tab edits retain both fields and progress',()=>{const base=S.normalize({fields:{handle:'@a'}});const local=S.normalize({...base,fields:{...base.fields,bio:'Hello'}});const remote=S.normalize({...base,fields:{...base.fields,name:'Author'},done:[1]});const out=S.merge(base,local,remote);assert.equal(out.fields.bio,'Hello');assert.equal(out.fields.name,'Author');assert.deepEqual(out.done,[1])});
test('explicitly clearing a field survives merge',()=>{const base=S.normalize({fields:{bio:'Old'}});assert.equal(S.merge(base,{...base,fields:{bio:''}},base).fields.bio,'')});
test('deep links restore lesson and invalid routes fall back',()=>{assert.equal(app({},'#mission/5').run('current'),4);assert.equal(S.route('#mission/99'),'home');assert.equal(S.route('#profile'),'profile')});
test('all six mission forms validate required inputs',()=>{const a=app();for(let i=0;i<6;i++)assert.equal(a.run(`valid(${i})`),false);a.run(`state.fields={handle:'@author',accountKind:'Личный аккаунт',access:true,status:'Есть предупреждение',accountsCenterReview:'Один Instagram, проверено',archive:'Оставляю как есть',name:'Автор',format:'С лицом',topics:'Истории',bio:'Личные истории',avatar:true,profileUpdated:true,startDate:'2026-10-27',followers:'0',trial:'Нет',finalCheck:true};shots.forEach(([k])=>state.fields['setting_'+k]='Проверено')`);for(let i=0;i<6;i++)assert.equal(a.run(`valid(${i})`),true)});
test('long bio and fractional or blank follower count rejected',()=>{const a=app();a.run(`state.fields={name:'A',format:'С лицом',topics:'B',bio:'x'.repeat(151),avatar:true,profileUpdated:true}`);assert.equal(a.run('invalidField(4)[0]'),'bio');for(const n of ['',' ', '-1','2.5','Infinity']){a.run(`state.fields={startDate:'2026-10-27',followers:${JSON.stringify(n)},trial:'Нет',finalCheck:true}`);assert.equal(a.run('invalidField(5)[0]'),'followers')}});
test('completion grants XP and day credit once; repetition does not',async()=>{const a=app({fields:{handle:'@author',accountKind:'Личный аккаунт',access:true}},'#mission/1');await a.run('completeMission()');assert.equal(a.run('state.done.length'),1);assert.equal(a.run('todayCount()'),1);await a.run('completeMission()');assert.equal(a.run('state.done.length'),1);assert.equal(a.run('todayCount()'),1);assert.match(a.ctx.document.querySelector('#complete').innerHTML||a.ctx.document.querySelector('#app').innerHTML,/Сохранить и продолжить/)});
test('export retains all previously omitted notes',()=>{const a=app({fields:{tone:'Стиль',archiveNote:'Архив',startNote:'Начало'}});const txt=a.run('materialText()');for(const str of ['Стиль','Архив','Начало',a.run('window.COURSE_PROMPTS.hooks'),a.run('window.COURSE_PROMPTS.description')])assert.ok(str&&txt.includes(str))});
test('corrupt JSON can be replaced by new saved answers',()=>{const a=app('{');a.run(`state.fields.handle='@recovered';persist()`);assert.equal(JSON.parse(a.values.get('reels-start-v1')).fields.handle,'@recovered')});
test('ISO day keys use local calendar and not locale formatting',()=>{assert.equal(S.dateKey(new Date(2026,0,2,0,30)),'2026-01-02')});
test('all 42 missions have unique IDs and usable chapter routes',()=>{const a=app();assert.equal(a.run('missions.length'),42);assert.equal(a.run('lessons.length'),36);for(let i=0;i<42;i++){assert.equal(S.route('#mission/'+(i+1)),i);a.run(`render(${i},'none')`);assert.equal(a.run('current'),i);assert.ok(a.ctx.document.querySelector('#app').innerHTML.includes('id="complete"'))}for(let c=1;c<=7;c++)assert.equal(S.route('#chapter/'+c),'chapter/'+c)});
test('new missions require a saved deliverable and confirmation',()=>{const a=app();a.run(`chapterTwoChecks.forEach(([k])=>state.fields[k]=true)`);for(let i=6;i<42;i++){assert.equal(a.run(`valid(${i})`),false);a.run(`state.fields['answer_${i}']='Практика';state.fields['check_${i}']=true`);if(i===34)a.run("Object.assign(state.fields,{cal_1_start:'2026-11-19',cal_1_d1_done:true})");if(i===13)a.run("state.fields.m3Hook='Мой хук'");if(i===10)a.run("m10StepKeys.forEach(k=>state.fields[k]=true)");assert.equal(a.run(`valid(${i})`),true)}});
test('each later mission awards once and is retained across normalization',async()=>{const a=app();for(const i of [6,17,35,41]){a.run(`render(${i},'none');state.fields['answer_${i}']='Готово';state.fields['check_${i}']=true`);await a.run('completeMission()');await a.run('completeMission()')}assert.equal(a.run('state.done.length'),4);assert.equal(a.run('todayCount()'),4);assert.equal(S.normalize(JSON.parse(a.values.get('reels-start-v1'))).done.length,4)});
test('calendar ramps to 9 + 9 in mixed mode, with daily trial overrides and stable repeated months',()=>{
  const a=app();
  for(const [day,expected] of [[1,3],[2,4],[6,8],[7,9],[8,9],[60,9]]){
    assert.equal(a.run(`calendarPlan(${day},'both').main`),expected);
    assert.equal(a.run(`calendarPlan(${day},'both').trial`),expected);
  }
  assert.equal(a.run("calendarPlan(60,'main').main"),10);
  assert.equal(a.run("calendarPlan(60,'main',false,5).trial"),0);
  assert.equal(a.run("calendarPlan(1,'trial').trial"),3);
  assert.equal(a.run("calendarPlan(1,'both',true).trial"),9);
  assert.equal(a.run("calendarPlan(8,'both',false,5).trial"),5);
  assert.equal(a.run("calendarPlan(9,'trial',false,0).trial"),0);
  assert.equal(a.run("calendarPlan(9,'both',false,1.5).trial"),9);
});
test('reference threshold is 1.8 times followers, with empty and invalid input handled',()=>{const a=app();assert.match(a.run("refResult(10000,18000)"),/Подходит/);assert.match(a.run("refResult(10000,17999)"),/ниже/);assert.match(a.run("refResult('',0)"),/Введи/);assert.match(a.run("refResult(0,1)"),/больше 0/)});
test('calendar dates survive month/year boundaries; export includes workbook and calendar',()=>{const a=app({fields:{answer_41:'Моя система',cal_1_start:'2026-12-31',cal_1_d1_main:'3'}});assert.equal(a.run("calendarDate('2026-12-31',1)"),'2027-01-01');assert.match(a.run('materialText()'),/Моя система/);assert.match(a.run('materialText()'),/cal_1_d1_main: 3/)});
test('calendar rejects impossible dates and accepts leap day',()=>{for(const d of ['2026-02-30','2026-13-01','2026-02-29','',null])assert.equal(S.validDate(d),false);assert.equal(S.validDate('2028-02-29'),true)});
test('restoring a backup prevents stale tabs resurrecting removed progress',()=>{const base=S.normalize({done:[0,1],fields:{old:'value'}});const local=S.normalize({...base,fields:{old:'changed'}});const restored=S.normalize({epoch:'restore-1',done:[5],fields:{new:'saved'}});assert.deepEqual(S.merge(base,local,restored),restored)});
test('help covers every course chapter and app support, with usable solutions',()=>{const a=app();assert.equal(a.run('helpArticles.length'),43);for(let s=0;s<8;s++)assert.ok(a.run(`helpArticles.some(a=>a.stage===${s})`));assert.equal(a.run('helpArticles.every(a=>a.steps.length>0&&a.prevent&&a.escalate)'),true);a.run(`helpQuery='ЭКСПОРТ'`);assert.ok(a.run('helpMatches().length')>0);a.run(`helpQuery='zzzzzz'`);assert.equal(a.run('helpMatches().length'),0)});
test('help bookmarks and stage filters intersect correctly',()=>{const a=app();a.run(`helpSavedOnly=true`);assert.equal(a.run('helpMatches().length'),0);a.run(`state.fields['helpSaved_'+helpArticles[0].id]=true`);assert.equal(a.run('helpMatches().length'),1);a.run(`helpStage='7'`);assert.equal(a.run('helpMatches().length'),0)});
test('preflight uses the chapter three Unicode limit and never reports an invalid caption as ready',async()=>{
  const a=app({fields:{flightHook:'😀',flightCaption:'я'.repeat(1900)}},'#preflight');
  const el=a.ctx.document.querySelector;
  a.run(`preflightItems.forEach((_,i)=>state.fields['flightCheck_'+i]=true);updatePreflight()`);
  assert.match(el('#flightCount').textContent,/Символы в хуке: 1\. Описание: 1900 из 1\s900/);
  assert.match(el('#flightStatus').textContent,/7 \/ 7/);
  await a.input('flightCaption','😀'.repeat(1901));
  assert.match(el('#flightCount').textContent,/Превышение в символах: 1/);
  assert.equal(el('[data-field="flightCheck_1"]').disabled,true);
  assert.equal(el('[data-field="flightCheck_6"]').checked,false);
  assert.match(el('#flightStatus').textContent,/5 \/ 7/);
  await a.input('flightCaption','  ');
  assert.match(el('#flightCount').textContent,/Вставь описание/);
});
test('preflight pulls the montage texts and invalidates only the affected saved checks',async()=>{
  const checks=Object.fromEntries(Array.from({length:7},(_,i)=>['flightCheck_'+i,true]));
  const a=app({fields:{...checks,answer_25:'Хук монтажа',m3Hook:'Ранний хук',m3Caption:'Актуальное описание',flightHook:'Старый хук',flightCaption:'Старое описание'}},'#mission/29');
  await a.click('data-open-preflight');
  assert.equal(a.run('current'),'preflight');
  assert.equal(a.run('state.fields.flightHook'),'Хук монтажа');
  assert.equal(a.run('state.fields.flightCaption'),'Актуальное описание');
  assert.equal(a.run("preflightItems.map((_,i)=>+state.fields['flightCheck_'+i]).join('')"),'0010010');
  await a.input('flightCaption','Правка в проверке');
  a.run('render(28)');
  await a.click('data-open-preflight');
  assert.equal(a.run('state.fields.flightCaption'),'Правка в проверке');
  a.run("render(15)");
  await a.input('m3Caption','Новое описание из главы 3');
  a.run("preflightItems.forEach((_,i)=>state.fields['flightCheck_'+i]=true);render('preflight')");
  assert.equal(a.run('state.fields.flightCaption'),'Новое описание из главы 3');
  assert.equal(a.run("preflightItems.map((_,i)=>+state.fields['flightCheck_'+i]).join('')"),'1011110');
  await a.input('flightHook','Хук после правки');
  assert.equal(a.run("preflightItems.map((_,i)=>+state.fields['flightCheck_'+i]).join('')"),'0010010');
});
test('helper routes remain available and help has no support form',()=>{assert.equal(S.route('#help'),'help');assert.equal(S.route('#preflight'),'preflight');const a=app({},'#help');const html=a.ctx.document.querySelector('#app').innerHTML;assert.match(html,/helpResults/);assert.doesNotMatch(html,/supportReport|отчёт/);assert.doesNotMatch(a.run('JSON.stringify(helpArticles)'),/автору курса/)});

test('accounts center cannot be skipped and unresolved settings remain visible in final review',()=>{const a=app();a.run(`shots.forEach(([k])=>state.fields['setting_'+k]='Проверено')`);assert.equal(a.run('invalidField(2)[0]'),'accountsCenterReview');a.run(`state.fields.accountsCenterReview='Не могу найти раздел';state.fields.setting_tags='Нужно разобраться'`);assert.equal(a.run('valid(2)'),true);const review=a.run('moduleOneReview()');assert.match(review,/Не могу найти раздел/);assert.match(review,/Метки и упоминания: Нужно разобраться/);assert.match(a.run('baseMaterialText()'),/Центр аккаунтов: Не могу найти раздел/)});
test('module three completes without duplicating Telegram materials in app',()=>{const a=app();for(let i=12;i<=17;i++){a.run(`render(${i})`);assert.doesNotMatch(a.ctx.document.querySelector('#app').innerHTML,new RegExp('data-field="answer_'+i+'"'));assert.equal(a.run(`valid(${i})`),false);a.run(`state.fields.check_${i}=true`);if(i===13)a.run("state.fields.m3Hook='Мой хук'");assert.equal(a.run(`valid(${i})`),true)}});
test('module three example uses the cat story, short dashes and course length',()=>{const a=app();const c=a.run('m3ExampleCaption');assert.ok(Array.from(c).length<=1900);assert.match(a.run('m3ExampleHook'),/рыжий кот/);assert.match(c.split('\n').at(-1),/@test_akk/);assert.doesNotMatch(c,/—|yurilevitas|\*\*/);assert.doesNotMatch(a.run('[12,13,14,15,16,17].map(i=>moduleThreeTools(i)+lessons[i-6].join()).join()'),/7 фраз|семь ответов|платном модуле|data-m3-replay/i);for(const f of ['m3CaptionChat','m3FixChat'])assert.match(a.run(f+'()'),/Барон/);assert.doesNotMatch(a.run('m3CaptionChat()+m3FixChat()+m3TelegramChat()'),/Барсик|двух кварталах/);assert.doesNotMatch(a.run('Object.values(window.COURSE_PROMPTS).join()'),/yurilevitas/)});

test('chapter 1 settings accordion opens the first unchecked group and keeps field keys',()=>{const a=app({fields:{accountsCenterReview:'Один Instagram, проверено',setting_type:'Проверено'}});const html=a.run('settingsSteps()');assert.equal((html.match(/class="settings-step"/g)||[]).length,7);for(const k of ['accountsCenterReview','setting_type','setting_tags','setting_reuse','setting_followers','setting_permissions','setting_quality'])assert.ok(html.includes(`data-step-field="${k}"`));assert.ok(/data-step-field="setting_tags" open/.test(html));assert.equal((html.match(/ open>/g)||[]).length,1);assert.ok(html.includes('Проверено 2 из 7'))});
test('chapter 1 new optional fields do not change completion rules and reach the backpack',()=>{const a=app({fields:{handle:'@a',accountKind:'Личный аккаунт',access:true,sec2fa:true,startAvgViews:'350',accountSetup:'Профессиональный и открытый'}});assert.equal(a.run('valid(0)'),true);const t=a.run('materialText()');assert.ok(t.includes('Средние просмотры на старте: 350'));assert.ok(t.includes('Тип и видимость: Профессиональный и открытый'));assert.ok(t.includes('Защита доступа: 2FA'))});
test('chapter 2 reference calculator covers both age groups and skips the middle',()=>{const a=app();assert.match(a.run("refResult(10000,18000,'До 10 дней')"),/Подходит/);assert.match(a.run("refResult(10000,17999)"),/ниже/);assert.match(a.run("refResult('',2000000,'Старше полугода')"),/Подходит по просмотрам/);assert.match(a.run("refResult('',1999999,'Старше полугода')"),/ниже/);assert.match(a.run("refResult(10000,90000,'От 10 дней до полугода')"),/не подходит/);assert.match(a.run("refResult('','','Старше полугода')"),/Введи/)});
test('chapter 2 screenshot mission needs only confirmation, video mission needs its 4 steps, kit mission needs all three marks',()=>{const a=app();assert.equal(a.run('invalidField(9)[0]'),'check_9');a.run('state.fields.check_9=true');assert.equal(a.run('valid(9)'),true);a.run('state.fields.check_10=true;state.fields.answer_10="x"');for(let n=1;n<=4;n++){assert.deepEqual([...a.run('invalidField(10)')],['m10_step_'+n,'Отметь все 4 шага чеклиста, чтобы завершить миссию.']);a.run(`state.fields.m10_step_${n}=true`)}assert.equal(a.run('valid(10)'),true);a.run('delete state.fields.check_10;delete state.fields.answer_10');assert.equal(a.run('valid(10)'),true);a.run(`state.fields.answer_11='Описание';state.fields.check_11=true`);for(const k of ['m2_hook','m2_video','m2_caption']){assert.equal(a.run('invalidField(11)[0]'),k);a.run(`state.fields.${k}=true`)}assert.equal(a.run('valid(11)'),true)});
test('chapter 2 shows Meta source, no early GPT link and an escaped kit summary',()=>{const a=app({fields:{answer_7:'<b>Reel 001</b>'}});const html=i=>{a.run(`render(${i},'none')`);return a.ctx.document.querySelector('#app').innerHTML};assert.match(html(6),/introducing-recommendations-reset-instagram/);assert.doesNotMatch(html(9),/chatgpt\.com\/g\//);const k=html(11);assert.match(k,/Итог главы/);assert.match(k,/&lt;b&gt;Reel 001/);assert.match(html(7),/data-field="refAge"/)});
test('help bookmark IDs do not depend on card order',()=>{const a=app();assert.equal(a.run("helpId('Чат для хуков не отвечает или пишет про лимит')"),'t35p03');assert.equal(a.run("helpId('Описание не помещается в 1 900 символов')"),'t1tmif7');assert.equal(a.run("helpArticles.filter(x=>x.stage===1).length"),8);assert.equal(a.run("helpLegacyTitles.length"),31);assert.equal(a.run("helpLegacyTitles.every((t,i)=>helpArticles.some(x=>x.title===t&&x.id===i))"),true);assert.equal(a.run("new Set(helpArticles.map(x=>String(x.id))).size"),a.run('helpArticles.length'));assert.equal(a.run("helpArticles.find(x=>x.title==='Просмотры скрыты').id"),5);assert.match(String(a.run("helpArticles.find(x=>x.title==='Ролик из подборки не открывается').id")),/^t[0-9a-z]+$/);assert.equal(a.run("helpArticles.every(x=>x.steps.length>0&&x.prevent&&x.escalate)"),true)});

test('chapter 3 caption check passes the course example with a real nick and flags typical problems',()=>{const a=app();const ok=JSON.parse(a.run("JSON.stringify(m3Checks(m3ExampleCaption.replace('@test_akk','@roman.test'),m3ExampleHook).map(r=>r[0]))"));assert.deepEqual(ok,['ok','ok','ok','ok','ok','info']);assert.equal(a.run("m3Checks('1️⃣ один\\n2️⃣ два','Эти 2 ответа')[5][0]"),'ok');const bad=JSON.parse(a.run("JSON.stringify(m3Checks('**Заголовок** — текст\\n\\n1️⃣ один\\n2️⃣ два\\n\\nПодписывайся на @твой_ник','Эти 3 ответа').map(r=>r[0]))"));assert.deepEqual(bad,['ok','bad','bad','bad','bad','bad']);assert.equal(a.run("m3Checks('x'.repeat(1901),'')[0][0]"),'bad');assert.equal(a.run("m3Promise('научи его ЭТИМ 7 ответам')"),7);assert.equal(a.run("m3Promise('пять ошибок новичка')"),5)});
test('chapter 3 hook is required, caption is optional and both reach the backpack',()=>{for(const m3Hook of [undefined,'  \n']){const b=app({fields:{check_13:true,m3Hook}});assert.equal(b.run('valid(13)'),false);assert.equal(b.run('invalidField(13)[0]'),'m3Hook')}assert.equal(app({fields:{check_15:true}}).run('valid(15)'),true);const a=app({fields:{check_13:true,check_15:true,m3Hook:'Мой хук',m3Caption:'Моё описание'}});assert.equal(a.run('valid(13)'),true);assert.equal(a.run('valid(15)'),true);const t=a.run('materialText()');assert.ok(t.includes('Хук: Мой хук'));assert.ok(t.includes('Моё описание'))});
test('chapter 3 dialog mockups render, are labelled as schemes and never show the nick template',()=>{const a=app();for(const f of ['m3HookChat','m3CaptionChat','m3FixChat','m3TelegramChat']){const h=a.run(f+'()');assert.ok(h.includes('data-m3-chat'));assert.match(h,/не скриншот/);assert.ok(!h.includes('@твой_ник'))}for(const i of [13,14,15,17])assert.ok(a.run(`moduleThreeTools(${i})`).includes('data-m3-chat'));assert.equal(a.run('m3HookVariants.length'),3);assert.equal(a.run('m3HookVariants.some(v=>/[—–]/.test(v))'),false)});
test('m2Cards calls always pass index, title and text',()=>{const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'../dist/course.js'),'utf8');const a=app();for(const i of [6,7,8,9,10,11,12,13,14,15,16,17])assert.ok(!a.run(`lessonTools(${i})`).includes('undefined'),'mission '+i)});
test('every workshop mission renders its route, example and actual student deliverable',()=>{
  const a=app();
  for(let i=18;i<42;i++){
    a.run(`render(${i},'none')`);
    const html=a.run('app.innerHTML');
    assert.ok(html.includes('Как я это делаю') && html.includes(i<21?'Разбор на примерах':'Разобрать на примере') && html.includes('Твоя практика'));
    assert.ok(html.includes('data-field="check_'+i+'"'));
    assert.equal((html.match(/class="work-steps"/g)||[]).length>=1,true);
  }
});
test('structured deliverables validate, flow into later missions and into the plain-text export',()=>{
  const a=app();
  a.run(`for(let i=1;i<=3;i++)state.fields['bankShot'+i]='Сцена '+i+', галерея';
    state.fields.check_18=true;state.fields.check_27=true;state.fields.check_28=true;state.fields.check_34=true;state.fields.check_36=true;`);
  assert.equal(a.run('valid(18)'),true);
  assert.equal(a.run('valid(27)'),false);
  a.run("exportChecks.forEach((_,i)=>state.fields['exportCheck'+i]=true)");
  assert.equal(a.run('valid(27)'),true);
  a.run("Object.assign(state.fields,{publishedUrl:'https://www.instagram.com/reel/Example_01/',publishedMode:'Обычный',publishedDate:'2026-11-19',publishedTime:'18:30'})");
  assert.equal(a.run('valid(28)'),true);
  assert.equal(a.run("workshopPractice(36).includes('data-use-release')"),true);
  a.run("state.fields.publishedUrl='https://www.instagram.com/'");assert.equal(a.run('valid(28)'),false);
  assert.equal(a.run('valid(34)'),false);
  a.run("Object.assign(state.fields,{cal_1_start:'2026-11-19',cal_1_d1_done:true,cal_1_d1_main:'0',cal_1_d1_trial:'0'})");
  assert.equal(a.run('valid(34)'),true);
  a.run(`sampleStats.forEach((r,i)=>Object.entries({...r,link:'https://www.instagram.com/reel/Example_'+i+'/'}).forEach(([k,v])=>state.fields[metricKey(i+1,k)]=v))`);
  assert.equal(a.run('valid(36)'),true);
  assert.match(a.run('workshopTools(37)'),/1,20%/);
  let text=a.run('materialText()');
  for(const value of ['Видео 3: Сцена 3, галерея','18:30','Сохранения от охвата: 1,20%','обычных 0'])assert.ok(text.includes(value));
  a.run("state.fields.insight_2_reach='0';state.fields.insight_2_views='0';state.fields.insight_2_saves=''");
  assert.equal(a.run('valid(36)'),true);
  assert.equal(a.run("percent('',0)"),'—');
  a.run("state.fields.insight_1_views=''");assert.equal(a.run('invalidField(36)[0]'),'insight_1_views');
  a.run("state.fields.insight_1_views='0';state.fields.insight_3_hours='24'");
  assert.match(a.run('workshopTools(37)'),/Возраст или режим различаются/);
});
test('mission 19 shows four local example videos, four stocks and no naming task or old training clip',()=>{
  const a=app({},'#mission/19'), html=a.ctx.document.querySelector('#app').innerHTML;
  const videos=[...html.matchAll(/<video ([^>]*)>/g)].map(m=>m[1]);
  assert.deepEqual(videos.map(v=>/src="([^"]+)"/.exec(v)[1]),['good-face','good-faceless','good-pexels','bad'].map(n=>'assets/ch4-m1/'+n+'.mp4'));
  for(const v of videos){assert.match(v,/^muted playsinline/);assert.doesNotMatch(v,/controls/);assert.ok(fs.existsSync(require('node:path').join(__dirname,'../dist',/poster="([^"]+)"/.exec(v)[1])));}
  for(const badge of ['Годно · С лицом','Годно · Без лица','Годно · Сток (Pexels)','Брак · Не берём'])assert.ok(html.includes('>'+badge+'</strong>'));
  for(const url of ['https://www.pexels.com/videos/','https://pixabay.com/videos/','https://mixkit.co/free-stock-video/','https://coverr.co/'])assert.ok(html.includes('href="'+url+'" target="_blank"'));
  for(const control of ['shot-toggle','shot-progress','shot-expand'])assert.equal((html.match(new RegExp('class="'+control+'"','g'))||[]).length,4);
  assert.match(html,/class="work-callout"/);
  assert.equal((a.run('workshopRoute(18)').match(/<li>/g)||[]).length,3);
  assert.doesNotMatch(html,/book-cover|bankFile|bankTopic|[Ии]мя (?:видео|файла)/);
});
test('mission 19 requires three shots, carries them into mission 24 and the export',async()=>{
  const a=app({fields:{check_18:true}},'#mission/19');
  for(const [n,value] of [[1,'Кофе <утро>, галерея'],[2,'Рыжий кот, Pexels'],[3,'Набережная, галерея']]){
    await a.input('bankShot'+n,'  ');
    assert.equal(a.run('invalidField(18)[0]'),'bankShot'+n);
    await a.input('bankShot'+n,value);
  }
  assert.equal(a.run('valid(18)'),true);
  a.run('render(23)');
  assert.match(a.ctx.document.querySelector('#app').innerHTML,/Найденные видео<\/strong><p>Видео 1: Кофе &lt;утро&gt;, галерея\nВидео 2: Рыжий кот, Pexels\nВидео 3: Набережная, галерея<\/p>/);
  assert.match(a.run('materialText()'),/Видео 2: Рыжий кот, Pexels/);
  a.run('render("materials","none")');
  assert.match(a.ctx.document.querySelector('#app').innerHTML,/Видео 2: Рыжий кот, Pexels/);
});
test('old five-file mission 19 answers stay valid, editable and exported',()=>{
  const fields={check_18:true};
  for(let n=1;n<=5;n++)Object.assign(fields,{['bankFile'+n]:'Файл '+n,['bankTopic'+n]:'Тема '+n});
  const a=app({done:[18],fields},'#mission/19');
  assert.equal(a.run('valid(18)'),true);
  assert.match(a.run('workshopPractice(18)'),/Ранее сохранённый список[\s\S]*data-field="bankTopic5"/);
  assert.match(a.run('materialText()'),/Файл 1 — Тема 1\n[\s\S]*Файл 5 — Тема 5/);
  a.run("state.fields.bankShot1='Кот, Pexels'");
  assert.equal(a.run('invalidField(18)[0]'),'bankShot2');
  assert.match(a.run('evidence(18)'),/^Видео 1: Кот, Pexels\nРанее сохранённый список:\nФайл 1 — Тема 1/);
});
test('mission 20 shows three local takes in the custom player and a callout with two tips',()=>{
  const a=app({},'#mission/20'), html=a.ctx.document.querySelector('#app').innerHTML;
  const videos=[...html.matchAll(/<video ([^>]*)>/g)].map(m=>m[1]);
  assert.deepEqual(videos.map(v=>/src="([^"]+)"/.exec(v)[1]),['shoot-1','shoot-reframe','shoot-2'].map(n=>'assets/ch4-m2/'+n+'.mp4'));
  for(const v of videos){assert.match(v,/^muted playsinline/);assert.doesNotMatch(v,/controls/);assert.ok(fs.existsSync(require('node:path').join(__dirname,'../dist',/poster="([^"]+)"/.exec(v)[1])));}
  for(const badge of ['Годно · Сразу готово','Годно · Под укрупнение','Годно · Под обрезку'])assert.ok(html.includes('>'+badge+'</strong>'));
  for(const control of ['shot-toggle','shot-progress','shot-expand'])assert.equal((html.match(new RegExp('class="'+control+'"','g'))||[]).length,3);
  assert.equal((a.run('workshopRoute(19)').match(/<li><strong>/g)||[]).length,3);
  assert.equal((a.run('takeCallout()').match(/<li>/g)||[]).length,2);
  assert.doesNotMatch(html,/\*\*|data-field="answer_19"/);
});
test('mission 20 requires three takes, carries them into mission 24, the backpack and the export',async()=>{
  const a=app({fields:{check_19:true}},'#mission/20');
  for(const [n,value] of [[1,'Ноутбук <у окна>, 12 сек'],[2,'Кофе на кухне, 14 сек'],[3,'Набережная, 11 сек']]){
    await a.input('takeShot'+n,'  ');
    assert.equal(a.run('invalidField(19)[0]'),'takeShot'+n);
    await a.input('takeShot'+n,value);
  }
  assert.equal(a.run('valid(19)'),true);
  a.run('render(23)');
  assert.match(a.ctx.document.querySelector('#app').innerHTML,/Снятые видео<\/strong><p>Видео 1: Ноутбук &lt;у окна&gt;, 12 сек\nВидео 2: Кофе на кухне, 14 сек\nВидео 3: Набережная, 11 сек<\/p>/);
  assert.match(a.run('materialText()'),/Видео 2: Кофе на кухне, 14 сек/);
  a.run('render("materials","none")');
  assert.match(a.ctx.document.querySelector('#app').innerHTML,/Видео 3: Набережная, 11 сек/);
});
test('old mission 20 shooting plan stays valid, editable and exported next to new takes',()=>{
  const a=app({done:[19],fields:{check_19:true,answer_19:'Среда, 14:00. У окна'}},'#mission/20');
  assert.equal(a.run('valid(19)'),true);
  assert.match(a.run('workshopPractice(19)'),/data-field="takeShot3"[\s\S]*data-field="answer_19"/);
  assert.equal(a.run('evidence(19)'),'Среда, 14:00. У окна');
  a.run("state.fields.takeShot1='Кофе, 14 сек'");
  assert.equal(a.run('evidence(19)'),'Видео 1: Кофе, 14 сек\nРанее сохранённый ответ:\nСреда, 14:00. У окна');
  assert.match(a.run('materialText()'),/Среда, 14:00\. У окна/);
});
test('mission 21 shows the profile grid and three videos with sound, real metrics and stats screenshots',()=>{
  const a=app({},'#mission/21'), html=a.ctx.document.querySelector('#app').innerHTML;
  const videos=[...html.matchAll(/<video ([^>]*)>/g)].map(m=>m[1]);
  assert.deepEqual(videos.map(v=>/src="([^"]+)"/.exec(v)[1]),[1,2,3].map(n=>'assets/ch4-m3/faceless-'+n+'.mp4'));
  for(const v of videos){assert.match(v,/^data-audio playsinline/);assert.doesNotMatch(v,/muted|controls/);}
  assert.equal((html.match(/class="shot-mute"/g)||[]).length,3);
  const images=[...html.matchAll(/data-m3-zoom="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(images,['profile-grid','faceless-1-stats','faceless-2-stats','faceless-3-stats'].map(n=>'assets/ch4-m3/'+n+'.jpg'));
  for(const file of [...images,...videos.map(v=>/poster="([^"]+)"/.exec(v)[1])])assert.ok(fs.existsSync(require('node:path').join(__dirname,'../dist',file)),file);
  for(const value of ['4,99 млн','65,2 тыс.','2 185','2,95 млн','17,9 тыс.','2 347','3,2 млн','92,3 тыс.','1 673','Кому подходит формат без лица','<em>Пример из моей практики:</em>'])assert.ok(html.includes(value),value);
  assert.doesNotMatch(html,/book-cover|Материал для тренировки|\*\*|выхлоп|залета|пресет|обкат|data-field="answer_20"/i);
  for(const m of [19,20]){a.run('render('+(m-1)+')');assert.doesNotMatch(a.ctx.document.querySelector('#app').innerHTML,/shot-mute|data-audio/);}
});
test('mission 21 requires a format and three ideas, keeps the old answer and reaches mission 24, backpack and export',async()=>{
  const a=app({fields:{check_20:true}},'#mission/21');
  for(const [key,value] of [['facelessStyle','Стоки <ч/б>'],['facelessShot1','Рыбак'],['facelessShot2','Дорога'],['facelessShot3','Кофе']]){
    await a.input(key,'  ');
    assert.equal(a.run('invalidField(20)[0]'),key);
    await a.input(key,value);
  }
  assert.equal(a.run('valid(20)'),true);
  a.run('render(23)');
  assert.match(a.ctx.document.querySelector('#app').innerHTML,/Идеи без лица<\/strong><p>Формат и стиль: Стоки &lt;ч\/б&gt;\nВидео 1: Рыбак\nВидео 2: Дорога\nВидео 3: Кофе<\/p>/);
  assert.match(a.run('materialText()'),/Формат и стиль: Стоки <ч\/б>\nВидео 1: Рыбак/);
  a.run('render("materials","none")');
  assert.match(a.ctx.document.querySelector('#app').innerHTML,/Видео 3: Кофе/);
  const old=app({done:[20],fields:{check_20:true,answer_20:'Три старых сюжета'}},'#mission/21');
  assert.equal(old.run('valid(20)'),true);
  assert.equal(old.run('evidence(20)'),'Три старых сюжета');
  assert.match(old.run('workshopPractice(20)'),/data-field="facelessShot3"[\s\S]*data-field="answer_20"/);
  old.run("state.fields.facelessStyle='Со спины'");
  assert.equal(old.run('evidence(20)'),'Формат и стиль: Со спины\nРанее сохранённый ответ:\nТри старых сюжета');
});
test('mission 24 requires three complete pairs and carries the selected card into the Edits mission',async()=>{
  const a=app({},'#mission/24');
  const html=a.ctx.document.querySelector('#app').innerHTML;
  assert.equal((html.match(/<legend>Пара [1-3]<\/legend>/g)||[]).length,3);
  assert.equal((html.match(/type="radio" name="montagePair"/g)||[]).length,3);
  assert.doesNotMatch(html,/data-field="answer_23"/);
  const cards=[
    {topic:'Читаемость обложки',hook:'Заголовок читается с телефона?',file:'книга.mp4',segment:'00:03–00:09'},
    {topic:'Контраст <обложки>',hook:'Почему пропал контраст?',file:'контраст.mp4',segment:'00:05–00:10'},
    {topic:'Цвет бумаги',hook:'Как бумага меняет цвет?',file:'бумага.mp4',segment:'00:01–00:07'}
  ];
  assert.equal(a.run('workshopIssue(23)[0]'),'pair_1_topic');
  for(const [index,card] of cards.entries()){
    for(const [key,value] of Object.entries(card))await a.input('pair_'+(index+1)+'_'+key,value);
  }
  await a.input('pair_3_segment','   ');
  assert.equal(a.run('workshopIssue(23)[0]'),'pair_3_segment');
  await a.input('pair_3_segment',cards[2].segment);
  assert.equal(a.run('workshopIssue(23)[0]'),'montagePair');
  await a.input('montagePair','2','radio');
  assert.equal(a.run('invalidField(23)[0]'),'check_23');
  await a.input('check_23',true);
  await a.run('completeMission()');
  const restored=app(a.values.get('reels-start-v1'),'#mission/24');
  assert.match(restored.ctx.document.querySelector('#app').innerHTML,/name="montagePair" data-field="montagePair" value="2" checked/);
  assert.equal(restored.run('state.done.includes(23)'),true);
  restored.run('render(24)');
  const montage=restored.ctx.document.querySelector('#app').innerHTML;
  for(const value of ['Контраст &lt;обложки&gt;',cards[1].hook,cards[1].file,cards[1].segment])assert.ok(montage.includes(value));
  assert.doesNotMatch(montage,/книга\.mp4|бумага\.mp4/);
  assert.match(restored.run('materialText()'),/Пара 2 \(для монтажа\)\nТема: Контраст <обложки>/);
});
test('the montage hook follows the selected pair and keeps each edit with its original pair',async()=>{
  const fields={montagePair:'1',answer_25:'Прежний хук',m3Hook:'Хук из главы 3',check_25:true};
  for(const n of [1,2]){
    Object.assign(fields,{['pair_'+n+'_topic']:'Обложки',['pair_'+n+'_hook']:'Хук пары '+n,
      ['pair_'+n+'_file']:'Книга_'+n+'.mp4',['pair_'+n+'_segment']:'00:03–00:09'});
  }
  const a=app({fields},'#mission/26');
  const el=a.ctx.document.querySelector;
  assert.match(el('#app').innerHTML,/id="positionHook">Хук пары 1</);
  assert.match(el('#app').innerHTML,/Прежний хук/);
  await a.input('pair_1_montageHook','Уточнённый хук первой пары');
  assert.equal(el('#positionHook').textContent,'Уточнённый хук первой пары');
  assert.match(a.run('evidence(25)'),/Уточнённый хук первой пары/);
  a.run('render(23)');
  await a.input('montagePair','2','radio');
  a.run('render(25)');
  assert.match(el('#app').innerHTML,/id="positionHook">Хук пары 2</);
  a.run('render(28)');
  await a.click('data-open-preflight');
  assert.equal(a.run('state.fields.flightHook'),'Хук пары 2');
  a.run('render(23)');
  await a.input('montagePair','1','radio');
  a.run('render(25)');
  assert.match(el('#app').innerHTML,/id="positionHook">Уточнённый хук первой пары</);
  assert.equal(a.run('state.fields.answer_25'),'Прежний хук');
});
test('mission 40 requires all five experiment fields and exports the result for the next series',async()=>{
  const a=app({},'#mission/40');
  const html=a.ctx.document.querySelector('#app').innerHTML;
  const results={
    experimentHypothesis:'Вопрос повысит долю сохранений',
    experimentChange:'В трёх обычных роликах поменяю только хук',
    experimentMetric:'Сохранения на тысячу охваченных',
    experimentTiming:'Замер через 72 часа',
    experimentDecision:'Повторю серию, если медиана вырастет'
  };
  assert.match(html,/Решение в учебном примере\. Было 7 сохранений на тысячу охваченных аккаунтов, стало 12/);
  assert.doesNotMatch(html,/data-field="answer_39"/);
  for(const [key,value] of Object.entries(results)){
    assert.ok(html.includes('data-field="'+key+'"'));
    await a.input(key,'   ');
    assert.equal(a.run('workshopIssue(39)[0]'),key);
    await a.input(key,value);
  }
  assert.equal(a.run('invalidField(39)[0]'),'check_39');
  await a.input('check_39',true);
  await a.run('completeMission()');
  const restored=app(a.values.get('reels-start-v1'),'#mission/40');
  assert.equal(restored.run('state.done.includes(39)'),true);
  assert.match(restored.run('workshopTools(40)'),/Решение: Повторю серию/);
  for(const value of Object.values(results))assert.ok(restored.run('materialText()').includes(value));
});
test('legacy pair and experiment answers remain editable, valid and visible in saved progress',async()=>{
  const fields={answer_23:'Мои старые пары <клип>',answer_25:'Старый хук',answer_39:'Старый план эксперимента',
    check_23:true,check_25:true,check_39:true};
  const a=app({done:[23,25,39],fields},'#mission/24');
  for(const i of [23,25,39]){
    assert.equal(a.run(`valid(${i})`),true);
    assert.equal(a.run(`evidence(${i})`),fields['answer_'+i]);
    assert.match(a.run(`workshopPractice(${i})`),new RegExp('data-field="answer_'+i+'"'));
  }
  assert.match(a.run('workshopTools(24)'),/Мои старые пары &lt;клип&gt;/);
  assert.match(a.run('shotPreview()'),/Старый хук/);
  await a.run('completeMission()');
  assert.equal(a.run('state.done.length'),3);
  await a.input('pair_1_topic','Новая карточка');
  assert.equal(a.run('workshopIssue(23)[0]'),'pair_1_hook');
  assert.match(a.run('materialText()'),/Мои старые пары <клип>/);
  assert.match(a.run('materialText()'),/Старый план эксперимента/);
});
test('mission 29 accepts a verified draft and preserves both publication paths',async()=>{
  const a=app({fields:{check_28:true}},'#mission/29');
  const el=a.ctx.document.querySelector;
  await a.input('releaseRoute','draft');
  assert.equal(el('#releasePublished').hidden,true);
  assert.equal(el('#releaseDraft').hidden,false);
  assert.equal(a.run('workshopIssue(28)[0]'),'draftLocation');
  await a.input('draftLocation','Книга_01.mp4');
  assert.equal(a.run('workshopIssue(28)[0]'),'draftVerified');
  await a.input('draftVerified',true);
  assert.equal(a.run('valid(28)'),true);
  assert.match(a.run('materialText()'),/Проверено: Книга_01\.mp4/);
  await a.input('releaseRoute','published');
  assert.equal(el('#releaseDraft').hidden,true);
  assert.equal(a.run('workshopIssue(28)[0]'),'publishedUrl');
  for(const [key,value] of Object.entries({publishedUrl:'https://www.instagram.com/reel/Book01/',publishedDate:'2026-11-19',publishedTime:'18:30',publishedMode:'Обычный'})){
    await a.input(key,value);
  }
  assert.equal(a.run('valid(28)'),true);
  assert.match(a.run('evidence(28)'),/Book01/);
  await a.input('releaseRoute','draft');
  assert.equal(a.run('valid(28)'),true);
  assert.doesNotMatch(a.run('workshopPractice(36)'),/data-use-release/);
});
test('mission 37 provides feedback and credit on sample data without replacing personal entries',async()=>{
  const a=app({fields:{check_36:true,insight_1_topic:'Моя тема'}},'#mission/37');
  const el=a.ctx.document.querySelector;
  await a.input('insightRoute','sample');
  assert.equal(el('#insightSample').hidden,false);
  assert.equal(el('#insightOwn').hidden,true);
  assert.match(el('#app').innerHTML,/1,20%/);
  assert.equal(a.run('workshopIssue(36)[0]'),'insightSampleConditions');
  await a.input('insightSampleConditions','У них одинаковый охват');
  assert.match(el('#insightSampleConditionsFeedback').textContent,/режим и часы/);
  assert.equal(a.run('valid(36)'),false);
  for(const [key,answer] of [
    ['insightSampleConditions','Совпадают возраст при замере и режим показа'],
    ['insightSampleViews','Один акцент на обложке'],
    ['insightSampleSaves','Как подобрать размер шрифта']
  ]){
    await a.input(key,answer);
    assert.equal(el('#'+key+'Feedback').textContent,'Верно.');
  }
  assert.equal(a.run('valid(36)'),true);
  await a.run('completeMission()');
  assert.equal(a.run('state.done.includes(36)'),true);
  const restored=app(a.values.get('reels-start-v1'),'#mission/37');
  assert.match(restored.run('evidence(36)'),/Учебный разбор/);
  assert.equal(restored.run('state.fields.insight_1_topic'),'Моя тема');
  assert.equal(restored.run('state.fields.insight_1_link'),undefined);
  await restored.input('insightRoute','own');
  assert.equal(restored.run('valid(36)'),false);
});
test('mission 37 flags duplicate Reel links and mismatched conditions as the learner types',async()=>{
  const a=app({fields:{check_36:true,answer_36:'Старый замер'}},'#mission/37');
  const status=a.ctx.document.querySelector('#metricInputStatus');
  a.run(`sampleStats.forEach((r,i)=>Object.entries({...r,link:'https://www.instagram.com/reel/Reel_'+i+'/'}).forEach(([k,v])=>state.fields[metricKey(i+1,k)]=v))`);
  await a.input('insight_2_link','https://m.instagram.com/p/Reel_0?igsh=abc');
  assert.match(status.textContent,/В строках 1 и 2 один и тот же ролик/);
  assert.equal(a.run('workshopIssue(36)[0]'),'insight_2_link');
  await a.input('insight_2_link','https://www.instagram.com/reel/Reel_1/');
  await a.input('insight_2_hours','24');
  assert.match(status.textContent,/Возраст или режим различаются/);
  assert.equal(a.run('valid(36)'),true);
  await a.input('insight_2_mode','Пробный');
  await a.input('insight_2_hours','72');
  assert.match(status.textContent,/Возраст или режим различаются/);
  await a.input('insight_2_mode','Обычный');
  assert.equal(status.textContent,'');
});
test('day one in mission 35 belongs to the selected cycle and opens that day in the calendar',async()=>{
  const a=app({fields:{
    check_34:true,answer_34:'Старая отметка',cal_selected:'2',
    cal_1_start:'2026-11-15',cal_1_d1_done:true,cal_1_d1_main:'0',cal_1_d1_trial:'0',
    cal_2_start:'2026-11-25',cal_2_day:6
  }},'#mission/35');
  assert.match(a.run('workshopIssue(34)[1]'),/выбранного цикла/);
  assert.doesNotMatch(a.run('evidence(34)'),/2026-11-15/);
  await a.click('data-open-calendar-day-one');
  assert.equal(a.run('current'),'calendar');
  assert.equal(a.run('state.fields.cal_2_day'),1);
  a.run('state.fields.cal_2_d1_done=true');
  assert.equal(a.run('valid(34)'),true);
  assert.match(a.run('evidence(34)'),/2026-11-25/);
  assert.match(a.run('workshopExample(33)'),/1 400[\s\S]*104 200/);
});
test('editing the trial plan saves a per-day override without changing actual counts',async()=>{
  const a=app({fields:{cal_1_start:'2026-11-25',cal_1_mode:'both',cal_1_day:8,cal_1_d8_trial:'2'}},'#calendar');
  const el=a.ctx.document.querySelector;
  el('#calendarTrialTarget').dataset.default='9';
  await a.input('cal_1_d8_trial_plan','5');
  assert.equal(el('#calendarTrialTarget').textContent,5);
  assert.equal(a.run('state.fields.cal_1_d8_trial'),'2');
  const restored=app(a.values.get('reels-start-v1'),'#calendar');
  assert.match(restored.ctx.document.querySelector('#calendarBody').innerHTML,/data-default="9">5<\/b>/);
  restored.ctx.document.querySelector('#calendarTrialTarget').dataset.default='9';
  await restored.input('cal_1_d8_trial_plan','-1');
  assert.match(restored.ctx.document.querySelector('#calendarTrialPlanStatus').textContent,/целое число/);
  await restored.input('cal_1_d8_trial_plan','0');
  assert.equal(restored.ctx.document.querySelector('#calendarTrialTarget').textContent,0);
  await restored.input('cal_1_d8_trial_plan','');
  assert.equal(restored.ctx.document.querySelector('#calendarTrialTarget').textContent,'9');
  restored.run('state.fields.cal_1_day=9;calendar()');
  assert.match(restored.ctx.document.querySelector('#calendarBody').innerHTML,/data-default="9">9<\/b>/);
});
test('legacy cycle IDs and independent new cycles remain selectable; student notes render as text',()=>{
  const a=app({fields:{cal_1_start:'2026-10-20',cal_0000000100_foo:'ignored',cal_00000000aa_foo:'ignored',
    'cal_00000000ab-aabbccddeeff00112233445566778899_start':'2026-11-19',answer_28:'<название>'}});
  assert.equal(a.run('cycles().length'),2);
  assert.equal(a.run("cycles()[0]"),'1');
  assert.match(a.run('carried([["Ролик",28]])'), /&lt;название&gt;/);
});
test('complete all 42 missions, reload and repeat the final mission without extra XP',async()=>{
  const a=app();
  a.run(`state.fields={handle:'@author',accountKind:'Личный аккаунт',access:true,status:'Есть предупреждение',accountsCenterReview:'Один Instagram, проверено',archive:'Оставляю как есть',name:'Автор',format:'С лицом',topics:'Книги',bio:'Книжный блог',avatar:true,profileUpdated:true,startDate:'2026-11-19',followers:'0',trial:'Нет',finalCheck:true};
    shots.forEach(([k])=>state.fields['setting_'+k]='Проверено');chapterTwoChecks.forEach(([k])=>state.fields[k]=true);m10StepKeys.forEach(k=>state.fields[k]=true);
    for(let i=6;i<42;i++){
      if(![23,25,39].includes(i))state.fields['answer_'+i]='Мой сохранённый результат';
      state.fields['check_'+i]=true;
    }
    state.fields.m3Hook='Мой хук';state.fields.montagePair='1';
    montagePairNumbers.forEach(n=>montagePairFields.forEach(([key,,hint])=>state.fields[montagePairKey(n,key)]=hint));
    experimentFields.forEach(([key])=>state.fields[key]='Мой результат эксперимента');
    Object.assign(state.fields,{releaseRoute:'draft',draftLocation:'Книга_01.mp4',draftVerified:true,cal_1_start:'2026-11-19',cal_1_d1_done:true,insightRoute:'sample'});
    sampleQuestions.forEach(q=>state.fields[q.key]=q.options[q.correct]);`);
  for(let i=0;i<42;i++){a.run(`render(${i},'none')`);await a.run('completeMission()');}
  const saved=JSON.parse(a.values.get('reels-start-v1')), b=app(saved,'#mission/42');
  await b.run('completeMission()');
  assert.equal(b.run('state.done.length*50'),2100);
  assert.equal(b.run('Object.keys(state.completedOn).length'),42);
  assert.equal(b.run('chapterDone(6)'),6);
});

test('chapter covers resume the current unfinished mission and advance after a completed chapter',()=>{
  const a=app({last:22,done:[18,19]});
  a.run('render("chapter/4","none")');
  const page=()=>a.ctx.document.querySelector('#app').innerHTML;
  assert.match(page(),/class="studio-primary" data-lesson="22"/);
  assert.match(page(),/Продолжить миссию/);
  assert.equal((page().match(/class="stage-key"/g)||[]).length,6);
  a.run('state.done=chapterIds(3);render("chapter/4","none")');
  assert.match(page(),/class="studio-primary" data-view="chapter\/5"/);
  a.run('state.done=Array.from({length:42},(_,i)=>i);render("chapter/4","none")');
  assert.match(page(),/class="studio-primary" data-view="calendar"/);
});

test('both route displays identify the selected mission, and completed states have a text label',()=>{
  const a=app({last:10,done:[6]});
  for(const compact of [false,true]){
    const html=a.run('missionMap(1,10,'+compact+')');
    assert.match(html,/is-finished[\s\S]*?data-lesson="6"[\s\S]*?Пройдена/);
    assert.match(html,/is-next-up[\s\S]*?data-lesson="10"[\s\S]*?Следующая/);
    assert.equal(html.includes('stage-wire'),!compact);
    assert.equal(html.includes('compact-track'),compact);
    assert.equal((html.match(/data-lesson=/g)||[]).length,6);
  }
  for(let i=0;i<42;i++){
    a.run('render('+i+',"none")');
    const page=a.ctx.document.querySelector('#app').innerHTML;
    assert.equal((page.match(/aria-current="step"/g)||[]).length,1);
    assert.equal((page.match(/id="lesson-practice"/g)||[]).length,i<6?0:1);
  }
});

test('seven playable boards keep six distinct stops, a current marker and accessible mission titles',()=>{
  const a=app();
  for(let c=0;c<7;c++){
    const html=a.run(`missionMap(${c},${c*6+2},false)`);
    assert.deepEqual([...html.matchAll(/data-lesson="(\d+)"/g)].map(m=>Number(m[1])),Array.from({length:6},(_,j)=>c*6+j));
    assert.equal((html.match(/aria-current="step"/g)||[]).length,1);
    assert.equal((html.match(/aria-label="Миссия /g)||[]).length,6);
    assert.equal((html.match(/class="wire-core"/g)||[]).length,10);
  }
});
test('only a completed chapter can supply a profile pin, and it survives reload and backup',()=>{
  const a=app({done:[0,1,2,3,4],fields:{profilePin:'camera'}});
  assert.equal(a.run('equippedChapter()'),-1);
  assert.equal(a.run('equipPin(0)'),false);
  a.run('state.done.push(5);persist()');
  for(const n of [1,-1,7,1.3]) assert.equal(a.run(`equipPin(${n})`),false);
  assert.equal(a.run('equipPin(0)'),true);
  assert.equal(a.run('equipPin(0)'),true);
  const b=app(JSON.parse(a.values.get('reels-start-v1')));
  assert.match(b.run('profileMark()'),/camera\.webp/);
  assert.equal(b.run('state.done.length'),6);
  b.run('render("achievements","none")');
  assert.equal((b.ctx.document.querySelector('#app').innerHTML.match(/data-equip=/g)||[]).length,1);
});

test('all seven chapters ship distinct mobile and desktop illustrations and an enamel pin',()=>{
  const a=app();
  const files=new Set();
  for(let c=0;c<7;c++){
    const chapter=a.run(`[sceneFile(${c}), sceneFile(${c},true), pin(${c})]`);
    for(const asset of chapter){
      assert.ok(!files.has(asset),asset);
      files.add(asset);
      const image=fs.readFileSync(require('node:path').join(__dirname,'../dist',asset));
      assert.equal(image.toString('ascii',8,12),'WEBP',asset);
    }
  }
  assert.equal(files.size,21);
});

test('calendar aligns cycle dates to weekdays and restores a completed day',()=>{
  for(const [start,offset,repeat,length] of [['2026-11-22',6,false,60],['2026-11-23',0,true,30]]){
    const a=app({fields:{cal_1_start:start,cal_1_repeat:repeat,cal_1_day:4,cal_1_d4_done:true}});
    a.run('render("calendar","none")');
    const html=a.ctx.document.querySelector('#calendarBody').innerHTML;
    assert.equal((html.match(/class="day-spacer"/g)||[]).length,offset);
    assert.equal((html.match(/data-day=/g)||[]).length,length);
    assert.match(html,/data-day="4" aria-pressed="true" class="selected day-complete"/);
    assert.match(html,/id="unmarkDay" data-key="cal_1_d4_"/);
  }
});
