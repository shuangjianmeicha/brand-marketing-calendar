const STORAGE_KEY = 'jomoo-global-marketing-calendar-v1';

const i18n = {
  zh: {
    appTitle: '品牌海外营销日历', events: '项营销事件', monthOnly: '整月 / 日期待定',
    countries:'国家/地区', addEvent:'＋ 添加事件', annualView:'全年总览', detailView:'月份详情', searchPlaceholder:'搜索事件名称或描述', fromMonth:'从', toMonth:'至', reset:'重置',
    allCountries:'全部国家/地区', allTags:'全部标签', eventNameZh:'事件名称（中文）', eventNameEn:'事件名称（英文）', country:'所属国家/地区', timeMode:'时间设置', byMonth:'按月份', exactDate:'具体日期', startMonth:'开始月份', endMonth:'结束月份', startDate:'开始日期', endDate:'结束日期', tags:'标签', descriptionZh:'中文描述（可选）', descriptionEn:'英文描述（可选）', cancel:'取消', save:'保存', addEventTitle:'添加营销事件', editEventTitle:'编辑营销事件', edit:'编辑', delete:'删除', confirmDelete:'确定删除这个事件吗？', invalidRange:'结束时间不能早于开始时间。', selectTag:'请至少选择一个标签。', manageCountries:'管理国家/地区', countryHelp:'修改名称后，所有关联事件会自动同步。删除前需先处理关联事件。', addCountry:'＋ 添加国家/地区', done:'完成', deleteCountryBlocked:'该国家/地区仍有关联事件，无法删除。', countryZh:'中文名称', countryEn:'English name', noEvents:'没有符合条件的事件', annualTitle:'02. 2026海外品牌营销日历', annualSubtitle:'GLOBAL MARKETING ROADMAP',
    export:'导出', pdfPpt:'PDF · PPT 16:9', pngPpt:'PNG · PPT 16:9', pdfA4:'PDF · A4横向', pngA4:'PNG · A4横向', matrixCorner:'国家／地区', backupJson:'导出JSON备份', restoreJson:'导入JSON恢复', tagColors:'标签颜色', manageTags:'管理标签颜色', tagHelp:'颜色修改会即时应用到所有相关事件。', exporting:'正在生成文件…', invalidBackup:'备份文件格式不正确。', restoreConfirm:'导入将替换当前浏览器中的全部日历数据，是否继续？', restoreSuccess:'数据恢复成功。', syncLocal:'本地模式', syncConnecting:'正在连接共享日历…', syncOnline:'实时同步已连接', syncSaving:'正在同步…', syncError:'同步失败，已保存在本机',
    months: ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月']
  },
  en: {
    appTitle: 'Global Marketing Calendar', events: 'marketing events', monthOnly: 'Month only / Date TBD',
    countries:'Countries', addEvent:'+ Add event', annualView:'Annual overview', detailView:'Monthly detail', searchPlaceholder:'Search event names or descriptions', fromMonth:'From', toMonth:'To', reset:'Reset',
    allCountries:'All countries/regions', allTags:'All tags', eventNameZh:'Event name (Chinese)', eventNameEn:'Event name (English)', country:'Country/region', timeMode:'Time setting', byMonth:'By month', exactDate:'Exact date', startMonth:'Start month', endMonth:'End month', startDate:'Start date', endDate:'End date', tags:'Tags', descriptionZh:'Chinese description (optional)', descriptionEn:'English description (optional)', cancel:'Cancel', save:'Save', addEventTitle:'Add marketing event', editEventTitle:'Edit marketing event', edit:'Edit', delete:'Delete', confirmDelete:'Delete this event?', invalidRange:'The end time cannot be earlier than the start time.', selectTag:'Select at least one tag.', manageCountries:'Manage countries/regions', countryHelp:'Renaming automatically updates linked events. A country with events cannot be deleted.', addCountry:'+ Add country/region', done:'Done', deleteCountryBlocked:'This country/region still has linked events and cannot be deleted.', countryZh:'Chinese name', countryEn:'English name', noEvents:'No events match the current filters', annualTitle:'02. 2026 Global Brand Marketing Calendar', annualSubtitle:'GLOBAL MARKETING ROADMAP',
    export:'Export', pdfPpt:'PDF · PPT 16:9', pngPpt:'PNG · PPT 16:9', pdfA4:'PDF · A4 landscape', pngA4:'PNG · A4 landscape', matrixCorner:'Country / Region', backupJson:'Export JSON backup', restoreJson:'Import JSON backup', tagColors:'Tag colors', manageTags:'Manage tag colors', tagHelp:'Color changes apply immediately to every linked event.', exporting:'Generating file…', invalidBackup:'This is not a valid calendar backup.', restoreConfirm:'Importing will replace all calendar data in this browser. Continue?', restoreSuccess:'Calendar data restored.', syncLocal:'Local mode', syncConnecting:'Connecting to shared calendar…', syncOnline:'Realtime sync connected', syncSaving:'Syncing…', syncError:'Sync failed; saved locally',
    months: ['January','February','March','April','May','June','July','August','September','October','November','December']
  }
};

const defaultCountries = [
  ['vietnam','越南','Vietnam'], ['indonesia','印尼','Indonesia'], ['thailand','泰国','Thailand'],
  ['philippines','菲律宾','Philippines'], ['malaysia','马来西亚','Malaysia'], ['laos','老挝','Laos'],
  ['middle-east','中东','Middle East'], ['europe','欧洲','Europe'],
  ['africa-south-central-asia','非洲南亚中亚','Africa, South & Central Asia'], ['russia','俄罗斯','Russia'],
  ['international','国际','International'], ['tbd','待定','TBD']
].map(([id, zh, en]) => ({ id, zh, en }));

const tagDefinitions = {
  exhibition: { zh: '展会', en: 'Exhibition', color: '#4b8cf7' },
  kol: { zh: 'KOL', en: 'KOL', color: '#f59a4a' },
  opening: { zh: '开业', en: 'Opening', color: '#34b979' },
  launch: { zh: '发布／上线', en: 'Launch', color: '#9b6df3' },
  visit: { zh: '探访', en: 'Visit', color: '#2eb8b1' },
  dealer: { zh: '经销商', en: 'Dealer', color: '#e75f7d' },
  training: { zh: '培训', en: 'Training', color: '#6477d8' },
  event: { zh: '品牌活动', en: 'Brand Event', color: '#d9a51b' },
  csr: { zh: '公益', en: 'CSR', color: '#50a66b' },
  promotion: { zh: '促销', en: 'Promotion', color: '#e66c55' },
  content: { zh: '内容传播', en: 'Content', color: '#46a2d9' }
};

// PPT only specifies months. startDay/endDay remain null until a precise date is set.
const seed = [
  ['vietnam',1,1,'越南官网上线','Vietnam Website Launch',['launch']],
  ['vietnam',3,3,'河内经销商大会','Hanoi Dealer Conference',['dealer']],
  ['vietnam',4,4,'公益项目（希望小学落成）','CSR Project (Hope Primary School Completion)',['csr']],
  ['vietnam',4,4,'网球赛赞助活动','Tennis Tournament Sponsorship',['event']],
  ['vietnam',7,7,'北部经销商大会','Northern Dealer Conference',['dealer']],
  ['vietnam',7,7,'客户工厂探访','Customer Factory Visit',['visit']],
  ['vietnam',7,11,'keyshop 门店视频宣传系列','Keyshop Store Video Campaign Series',['content']],
  ['vietnam',9,10,'河内及北部经销商培训项目','Hanoi and Northern Dealer Training Program',['training']],
  ['indonesia',4,4,'印尼官网上线','Indonesia Website Launch',['launch']],
  ['indonesia',5,5,'上海科技大会','Shanghai Technology Conference',['event']],
  ['indonesia',5,5,'KOL 探访','KOL Visit',['kol','visit']],
  ['indonesia',6,6,'建材商超探店','Building Materials Supermarket Visit',['visit']],
  ['indonesia',6,6,'IAI 建筑师沙龙','IAI Architects Salon',['event']],
  ['indonesia',7,7,'panorama 建筑工坊','Panorama Architecture Workshop',['event']],
  ['indonesia',7,7,'达人工厂探访','Influencer Factory Visit',['visit']],
  ['indonesia',9,10,'达人测评','Influencer Product Review',['kol','content']],
  ['indonesia',10,10,'KOL 展厅探访','KOL Showroom Visit',['kol','visit']],
  ['indonesia',11,11,'展厅开业','Showroom Opening',['opening']],
  ['indonesia',11,11,'Mini-exhibition','Mini-exhibition',['exhibition']],
  ['thailand',3,3,'曼谷新闻发布会','Bangkok Press Conference',['launch']],
  ['thailand',5,5,'Architect 展会','Architect Exhibition',['exhibition']],
  ['thailand',5,5,'客户工厂探访','Customer Factory Visit',['visit']],
  ['thailand',9,9,'泰国官网上线','Thailand Website Launch',['launch']],
  ['thailand',10,10,'展厅开业','Showroom Opening',['opening']],
  ['thailand',10,10,'Garden & Living Festival 展会','Garden & Living Festival',['exhibition']],
  ['philippines',7,7,'马尼拉建筑师协会晚宴','Manila Architects Association Dinner',['event']],
  ['philippines',7,7,'KUYSEN 高尔夫球赛','KUYSEN Golf Tournament',['event']],
  ['philippines',9,9,'展厅开业','Showroom Opening',['opening']],
  ['philippines',9,9,'客户工厂探访','Customer Factory Visit',['visit']],
  ['philippines',10,11,'建材商超促销','Building Materials Supermarket Promotion',['promotion']],
  ['philippines',11,11,'KOL 展厅探访','KOL Showroom Visit',['kol','visit']],
  ['malaysia',7,7,'Archidex 展会','Archidex Exhibition',['exhibition']],
  ['malaysia',10,10,'马来官网上线','Malaysia Website Launch',['launch']],
  ['malaysia',10,10,'My Town 开业','My Town Opening',['opening']],
  ['malaysia',10,10,'马来 KOL 敦煌打卡项目','Malaysia KOL Dunhuang Visit',['kol']],
  ['laos',11,11,'KOL 展厅探访','KOL Showroom Visit',['kol','visit']],
  ['middle-east',2,2,'沙特 Big 5 展会','Saudi Big 5 Exhibition',['exhibition']],
  ['middle-east',5,5,'迪拜 INDEX 展会','Dubai INDEX Exhibition',['exhibition']],
  ['middle-east',12,12,'沙特展厅开业','Saudi Showroom Opening',['opening']],
  ['europe',4,5,'CASA DECOR 展会','CASA DECOR Exhibition',['exhibition']],
  ['europe',10,10,'客户沙龙','Customer Salon',['event']],
  ['africa-south-central-asia',6,6,'埃塞俄比亚 Big 5 展会','Ethiopia Big 5 Exhibition',['exhibition']],
  ['africa-south-central-asia',8,8,'土库曼斯坦展厅开业','Turkmenistan Showroom Opening',['opening']],
  ['africa-south-central-asia',12,12,'孟加拉 iAB 展会','Bangladesh iAB Exhibition',['exhibition']],
  ['russia',11,11,'社媒上线','Social Media Launch',['launch']],
  ['russia',12,12,'俄罗斯官网上线','Russia Website Launch',['launch']]
].map((x, i) => ({
  id: `seed-${i+1}`, countryId: x[0], startMonth: x[1], endMonth: x[2], startDay: null, endDay: null,
  nameZh: x[3], nameEn: x[4], descriptionZh: '', descriptionEn: '', tags: x[5], createdAt: '2026-01-01T00:00:00.000Z'
}));

function initialState() {
  return { version: 2, language: 'zh', theme: 'dark', view: 'detail', countries: defaultCountries, tags: tagDefinitions, events: seed };
}

function normalizeState(data) {
  const clean = data?.events && data?.countries ? data : initialState();
  clean.version = 2; clean.view ||= 'detail'; clean.tags ||= structuredClone(tagDefinitions);
  clean.events = clean.events.map((event, index) => {
    const translatedSeed=seed.find(item=>item.id===event.id);
    return { ...event, id:event.id||`event-${index}`, nameZh:event.nameZh||event.name||translatedSeed?.nameZh||'', nameEn:event.nameEn||translatedSeed?.nameEn||event.name||'', descriptionZh:event.descriptionZh||'', descriptionEn:event.descriptionEn||'' };
  });
  return clean;
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return normalizeState(saved);
  } catch { return initialState(); }
}

let state = loadState();
let filters = { search: '', country: '', tag: '', from: 1, to: 12 };
let supabaseClient = null;
let remoteSyncTimer = null;
let syncState = 'local';

function sharedPayload() { return { version:2, countries:state.countries, tags:state.tags, events:state.events }; }
function saveState(syncRemote=true) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (syncRemote && supabaseClient) {
    clearTimeout(remoteSyncTimer);
    remoteSyncTimer=setTimeout(pushSharedState,450);
  }
}
function setSyncState(next) { syncState=next; renderSyncStatus(); }
function renderSyncStatus() {
  const el=document.querySelector('#syncStatus'); if(!el) return;
  const map={local:['syncLocal','#7d8797'],connecting:['syncConnecting','#d9a51b'],online:['syncOnline','#34b979'],saving:['syncSaving','#4b8cf7'],error:['syncError','#e66c55']};
  const [key,color]=map[syncState]||map.local; el.textContent=i18n[state.language][key]; el.style.setProperty('--sync-color',color);
}
async function pushSharedState() {
  if(!supabaseClient) return; setSyncState('saving');
  const config=window.CALENDAR_SUPABASE_CONFIG;
  const {error}=await supabaseClient.from('marketing_calendars').upsert({id:config.workspaceId,data:sharedPayload(),updated_at:new Date().toISOString()});
  setSyncState(error?'error':'online');
}
function applyRemotePayload(payload) {
  if(!payload?.events||!payload?.countries||!payload?.tags) return;
  state=normalizeState({...state,...payload,language:state.language,theme:state.theme,view:state.view});
  localStorage.setItem(STORAGE_KEY,JSON.stringify(state)); applyInterface();
}
async function initializeRealtimeSync() {
  const config=window.CALENDAR_SUPABASE_CONFIG||{};
  if(!config.url||!config.anonKey||!window.supabase?.createClient) { setSyncState('local'); return; }
  setSyncState('connecting'); supabaseClient=window.supabase.createClient(config.url,config.anonKey);
  const {data,error}=await supabaseClient.from('marketing_calendars').select('data').eq('id',config.workspaceId).maybeSingle();
  if(error) { setSyncState('error'); return; }
  if(data?.data) applyRemotePayload(data.data); else await pushSharedState();
  supabaseClient.channel(`calendar-${config.workspaceId}`)
    .on('postgres_changes',{event:'*',schema:'public',table:'marketing_calendars',filter:`id=eq.${config.workspaceId}`},payload=>{
      const remote=payload.new?.data; if(remote) applyRemotePayload(remote);
    }).subscribe(status=>{ if(status==='SUBSCRIBED') setSyncState('online'); if(['CHANNEL_ERROR','TIMED_OUT'].includes(status)) setSyncState('error'); });
}
function countryName(id) {
  const item = state.countries.find(c => c.id === id);
  return item ? item[state.language] || item.zh || item.en : id;
}
function eventName(event) { return state.language === 'en' ? (event.nameEn || event.nameZh) : (event.nameZh || event.nameEn); }
function monthLabel(month) { return i18n[state.language].months[month - 1]; }
function eventDateLabel(event, visibleMonth) {
  if (!event.startDay) return i18n[state.language].monthOnly;
  const start = `${String(event.startMonth).padStart(2,'0')}-${String(event.startDay).padStart(2,'0')}`;
  if (!event.endDay) return start;
  return `${start} – ${String(event.endMonth).padStart(2,'0')}-${String(event.endDay).padStart(2,'0')}`;
}

function renderMonthJump() {
  const nav = document.querySelector('#monthJump');
  nav.replaceChildren(...i18n[state.language].months.map((name, index) => {
    const button = document.createElement('button');
    button.type = 'button'; button.textContent = state.language === 'zh' ? `${index+1}月` : String(index+1).padStart(2,'0');
    button.title = name; button.addEventListener('click', () => document.querySelector(`#month-${index+1}`).scrollIntoView());
    return button;
  }));
}

function renderCalendar() {
  const calendar = document.querySelector('#calendar');
  const fragment = document.createDocumentFragment();
  for (let month = 1; month <= 12; month++) {
    const events = filteredEvents().filter(e => e.startMonth <= month && e.endMonth >= month);
    const section = document.createElement('section'); section.className = 'month-section'; section.id = `month-${month}`;
    const header = document.createElement('header'); header.className = 'month-header';
    header.innerHTML = `<h2 class="month-title"><span class="month-number">${String(month).padStart(2,'0')}</span>${monthLabel(month)}</h2><span class="muted">${events.length} ${i18n[state.language].events}</span>`;
    section.append(header);
    const groups = document.createElement('div'); groups.className = 'country-groups';
    if (!events.length) { const empty=document.createElement('p'); empty.className='country-heading'; empty.textContent=i18n[state.language].noEvents; groups.append(empty); }
    const countryIds = [...new Set(events.map(e => e.countryId))];
    countryIds.sort((a,b) => state.countries.findIndex(c=>c.id===a)-state.countries.findIndex(c=>c.id===b));
    countryIds.forEach(countryId => {
      const group = document.createElement('div'); group.className = 'country-group';
      const heading = document.createElement('h3'); heading.className = 'country-heading'; heading.textContent = countryName(countryId);
      const list = document.createElement('div'); list.className = 'event-list';
      events.filter(e => e.countryId === countryId).forEach(event => list.append(renderEventCard(event, month)));
      group.append(heading, list); groups.append(group);
    });
    section.append(groups); fragment.append(section);
  }
  calendar.replaceChildren(fragment);
}

function renderAnnualOverview() {
  const overview = document.querySelector('#annualOverview');
  const header = document.createElement('header'); header.className = 'annual-report-header';
  header.innerHTML = `<div><p class="annual-report-kicker">${i18n[state.language].annualSubtitle}</p><h2 class="annual-report-title">${i18n[state.language].annualTitle}</h2></div>`;
  const matrix=document.createElement('div'); matrix.className='annual-matrix';
  const matrixHeader=document.createElement('div'); matrixHeader.className='matrix-header';
  const corner=document.createElement('div'); corner.className='matrix-corner'; corner.textContent=i18n[state.language].matrixCorner;
  const months=document.createElement('div'); months.className='matrix-months';
  i18n[state.language].months.forEach((label,index)=>{const month=document.createElement('div');month.className='matrix-month';month.textContent=state.language==='zh'?label:String(index+1).padStart(2,'0');months.append(month);});
  matrixHeader.append(corner,months); matrix.append(matrixHeader);
  state.countries.filter(country=>state.events.some(event=>event.countryId===country.id)).forEach(country=>{
    const events=state.events.filter(event=>event.countryId===country.id).sort((a,b)=>a.startMonth-b.startMonth||a.endMonth-b.endMonth);
    const placed=assignEventLanes(events);
    const row=document.createElement('section'); row.className='matrix-country-row';
    const label=document.createElement('div'); label.className='matrix-country'; label.textContent=countryName(country.id);
    const timeline=document.createElement('div'); timeline.className='matrix-timeline'; timeline.style.setProperty('--lanes',String(Math.max(1,placed.laneCount)));
    placed.events.forEach(({event,lane})=>{
      const bar=document.createElement('div'); bar.className='matrix-event';
      bar.style.gridColumn=`${event.startMonth} / ${event.endMonth+1}`; bar.style.gridRow=String(lane+1);
      bar.style.setProperty('--event-bg',pastelColor((state.tags[event.tags[0]]||{}).color||'#4b8cf7'));
      bar.title=`${countryName(event.countryId)} · ${eventName(event)}`;
      const text=document.createElement('span'); text.textContent=eventName(event); bar.append(text); timeline.append(bar);
    });
    row.append(label,timeline); matrix.append(row);
  });
  overview.replaceChildren(header,matrix);
}

function assignEventLanes(events) {
  const laneEnds=[];
  const placed=events.map(event=>{
    let lane=laneEnds.findIndex(end=>end<event.startMonth);
    if(lane<0){lane=laneEnds.length;laneEnds.push(event.endMonth);}else laneEnds[lane]=event.endMonth;
    return {event,lane};
  });
  return {events:placed,laneCount:laneEnds.length};
}

function pastelColor(hex) {
  const value=hex.replace('#',''); if(!/^[0-9a-f]{6}$/i.test(value)) return '#c8ddff';
  const amount=.58, channels=[0,2,4].map(i=>parseInt(value.slice(i,i+2),16));
  return `rgb(${channels.map(channel=>Math.round(channel+(255-channel)*amount)).join(',')})`;
}

function renderEventCard(event, month) {
  const card = document.querySelector('#eventCardTemplate').content.firstElementChild.cloneNode(true);
  const primaryTag = state.tags[event.tags[0]] || { color: '#4b8cf7' };
  card.style.setProperty('--tag-color', primaryTag.color);
  card.querySelector('.event-country').textContent = countryName(event.countryId);
  card.querySelector('.event-date').textContent = eventDateLabel(event, month);
  card.querySelector('.event-name').textContent = eventName(event);
  const tags = card.querySelector('.event-tags');
  event.tags.forEach(id => {
    const def = state.tags[id]; if (!def) return;
    const tag = document.createElement('span'); tag.className = 'tag'; tag.style.setProperty('--tag-color', def.color); tag.textContent = def[state.language]; tags.append(tag);
  });
  const edit = card.querySelector('.edit-event'); edit.textContent = i18n[state.language].edit; edit.addEventListener('click', () => openEventDialog(event));
  const del = card.querySelector('.delete-event'); del.textContent = i18n[state.language].delete; del.addEventListener('click', () => deleteEvent(event.id));
  return card;
}

function filteredEvents() {
  const q = filters.search.trim().toLocaleLowerCase();
  return state.events.filter(e => {
    const haystack = `${e.nameZh} ${e.nameEn} ${e.descriptionZh} ${e.descriptionEn}`.toLocaleLowerCase();
    return (!q || haystack.includes(q)) && (!filters.country || e.countryId === filters.country) &&
      (!filters.tag || e.tags.includes(filters.tag)) && e.endMonth >= filters.from && e.startMonth <= filters.to;
  });
}

function populateSelect(select, options, selected) {
  select.replaceChildren(...options.map(({value,label}) => { const o=document.createElement('option'); o.value=value; o.textContent=label; o.selected=String(value)===String(selected); return o; }));
}

function renderFilters() {
  const months = i18n[state.language].months.map((label,i)=>({value:i+1,label}));
  populateSelect(document.querySelector('#countryFilter'), [{value:'',label:i18n[state.language].allCountries}, ...state.countries.map(c=>({value:c.id,label:countryName(c.id)}))], filters.country);
  populateSelect(document.querySelector('#tagFilter'), [{value:'',label:i18n[state.language].allTags}, ...Object.entries(state.tags).map(([id,t])=>({value:id,label:t[state.language]}))], filters.tag);
  populateSelect(document.querySelector('#fromMonth'), months, filters.from); populateSelect(document.querySelector('#toMonth'), months, filters.to);
}

function renderEventFormOptions() {
  populateSelect(document.querySelector('#eventCountry'), state.countries.map(c=>({value:c.id,label:countryName(c.id)})));
  const months=i18n[state.language].months.map((label,i)=>({value:i+1,label}));
  populateSelect(document.querySelector('#eventStartMonth'), months, 1); populateSelect(document.querySelector('#eventEndMonth'), months, 1);
  const options=document.querySelector('#eventTagOptions'); options.replaceChildren(...Object.entries(state.tags).map(([id,t])=>{
    const label=document.createElement('label'); label.innerHTML=`<input type="checkbox" value="${id}"><span>${t[state.language]}</span>`; return label;
  }));
}

function openEventDialog(event=null) {
  renderEventFormOptions();
  document.querySelector('#eventDialogTitle').textContent=i18n[state.language][event?'editEventTitle':'addEventTitle'];
  document.querySelector('#eventId').value=event?.id||''; document.querySelector('#eventNameZh').value=event?.nameZh||''; document.querySelector('#eventNameEn').value=event?.nameEn||'';
  document.querySelector('#eventCountry').value=event?.countryId||state.countries[0]?.id||'';
  const exact=Boolean(event?.startDay); document.querySelector(`input[name="dateMode"][value="${exact?'date':'month'}"]`).checked=true; toggleDateMode(exact?'date':'month');
  document.querySelector('#eventStartMonth').value=event?.startMonth||1; document.querySelector('#eventEndMonth').value=event?.endMonth||event?.startMonth||1;
  document.querySelector('#eventStartDate').value=exact?`2026-${String(event.startMonth).padStart(2,'0')}-${String(event.startDay).padStart(2,'0')}`:'';
  document.querySelector('#eventEndDate').value=event?.endDay?`2026-${String(event.endMonth).padStart(2,'0')}-${String(event.endDay).padStart(2,'0')}`:'';
  document.querySelectorAll('#eventTagOptions input').forEach(x=>x.checked=(event?.tags||['event']).includes(x.value));
  document.querySelector('#descriptionZh').value=event?.descriptionZh||''; document.querySelector('#descriptionEn').value=event?.descriptionEn||'';
  document.querySelector('#eventDialog').showModal();
}

function toggleDateMode(mode) {
  document.querySelector('#monthFields').hidden=mode!=='month'; document.querySelector('#dateFields').hidden=mode!=='date';
}

function saveEventFromForm(event) {
  event.preventDefault();
  const mode=document.querySelector('input[name="dateMode"]:checked').value;
  let startMonth,endMonth,startDay=null,endDay=null;
  if(mode==='date') {
    const start=document.querySelector('#eventStartDate').value, end=document.querySelector('#eventEndDate').value;
    if(!start) return alert(i18n[state.language].startDate);
    if(end && end<start) return alert(i18n[state.language].invalidRange);
    [,startMonth,startDay]=start.split('-').map(Number); if(end){[,endMonth,endDay]=end.split('-').map(Number);} else endMonth=startMonth;
  } else {
    startMonth=Number(document.querySelector('#eventStartMonth').value); endMonth=Number(document.querySelector('#eventEndMonth').value)||startMonth;
    if(endMonth<startMonth) return alert(i18n[state.language].invalidRange);
  }
  const tags=[...document.querySelectorAll('#eventTagOptions input:checked')].map(x=>x.value); if(!tags.length) return alert(i18n[state.language].selectTag);
  const id=document.querySelector('#eventId').value;
  const record={ id:id||`event-${Date.now()}`, countryId:document.querySelector('#eventCountry').value, startMonth,endMonth,startDay,endDay,
    nameZh:document.querySelector('#eventNameZh').value.trim(), nameEn:document.querySelector('#eventNameEn').value.trim(), descriptionZh:document.querySelector('#descriptionZh').value.trim(), descriptionEn:document.querySelector('#descriptionEn').value.trim(), tags, createdAt:id?(state.events.find(e=>e.id===id)?.createdAt||new Date().toISOString()):new Date().toISOString() };
  if(!record.nameZh || !record.nameEn) return;
  const index=state.events.findIndex(e=>e.id===id); if(index>=0) state.events[index]=record; else state.events.push(record);
  saveState(); document.querySelector('#eventDialog').close(); applyInterface();
}

function deleteEvent(id) { if(!confirm(i18n[state.language].confirmDelete)) return; state.events=state.events.filter(e=>e.id!==id); saveState(); applyInterface(); }

function renderCountryEditor() {
  const list=document.querySelector('#countryList'); list.replaceChildren(...state.countries.map(c=>{
    const row=document.createElement('div'); row.className='country-row'; row.dataset.id=c.id;
    const zh=document.createElement('input'); zh.value=c.zh; zh.placeholder=i18n[state.language].countryZh; zh.addEventListener('change',()=>{c.zh=zh.value.trim()||c.zh;saveState();});
    const en=document.createElement('input'); en.value=c.en; en.placeholder=i18n[state.language].countryEn; en.addEventListener('change',()=>{c.en=en.value.trim()||c.en;saveState();});
    const del=document.createElement('button'); del.type='button'; del.textContent='×'; del.addEventListener('click',()=>deleteCountry(c.id)); row.append(zh,en,del); return row;
  }));
}
function addCountry() { const id=`country-${Date.now()}`; state.countries.push({id,zh:'新国家/地区',en:'New country/region'}); saveState(); renderCountryEditor(); }
function deleteCountry(id) { if(state.events.some(e=>e.countryId===id)) return alert(i18n[state.language].deleteCountryBlocked); state.countries=state.countries.filter(c=>c.id!==id); saveState(); renderCountryEditor(); }

function renderTagEditor() {
  const editor=document.querySelector('#tagEditor'); editor.replaceChildren(...Object.entries(state.tags).map(([id,tag])=>{
    const row=document.createElement('div'); row.className='tag-editor-row';
    const zh=document.createElement('input'); zh.type='text'; zh.value=tag.zh; zh.addEventListener('change',()=>{tag.zh=zh.value.trim()||tag.zh;saveState();});
    const en=document.createElement('input'); en.type='text'; en.value=tag.en; en.addEventListener('change',()=>{tag.en=en.value.trim()||tag.en;saveState();});
    const color=document.createElement('input'); color.type='color'; color.value=tag.color; color.addEventListener('input',()=>{tag.color=color.value;saveState();});
    row.append(zh,en,color); return row;
  }));
}

function fileDate() { return new Date().toISOString().slice(0,10); }
function downloadBlob(blob, filename) { const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=filename; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000); }
function exportRows() {
  return state.events.map(e=>({
    '事件名称（中文） / Event Name ZH':e.nameZh, 'Event Name (English)':e.nameEn, '国家（中文） / Country ZH':state.countries.find(c=>c.id===e.countryId)?.zh||e.countryId,
    'Country (English)':state.countries.find(c=>c.id===e.countryId)?.en||e.countryId,
    '开始日期 / Start Date':e.startDay?`2026-${String(e.startMonth).padStart(2,'0')}-${String(e.startDay).padStart(2,'0')}`:`2026-${String(e.startMonth).padStart(2,'0')}`,
    '结束日期 / End Date':e.endDay?`2026-${String(e.endMonth).padStart(2,'0')}-${String(e.endDay).padStart(2,'0')}`:`2026-${String(e.endMonth).padStart(2,'0')}`,
    '时间精度 / Date Precision':e.startDay?'具体日期 / Exact date':'月份 / Month only',
    '标签 / Tags':e.tags.map(id=>state.tags[id]?.zh||id).join('、'), '中文描述 / Description ZH':e.descriptionZh||'', '英文描述 / Description EN':e.descriptionEn||''
  }));
}
function exportSpreadsheet(type) {
  const sheet=XLSX.utils.json_to_sheet(exportRows()); sheet['!cols']=[{wch:34},{wch:34},{wch:22},{wch:24},{wch:18},{wch:18},{wch:20},{wch:24},{wch:42},{wch:42}];
  if(type==='csv') { const csv='\ufeff'+XLSX.utils.sheet_to_csv(sheet); downloadBlob(new Blob([csv],{type:'text/csv;charset=utf-8'}),`2026-global-marketing-calendar-${fileDate()}.csv`); }
  else { const book=XLSX.utils.book_new(); XLSX.utils.book_append_sheet(book,sheet,'2026 Marketing Calendar'); XLSX.writeFile(book,`2026-global-marketing-calendar-${fileDate()}.xlsx`); }
}
function exportJson() { downloadBlob(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),`2026-marketing-calendar-backup-${fileDate()}.json`); }

async function captureAnnualOverview(layout) {
  const node=document.querySelector('#annualOverview'), wasHidden=node.hidden; node.hidden=false; node.classList.add('capture-mode',`capture-${layout}`);
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  try { return await html2canvas(node,{scale:2,backgroundColor:getComputedStyle(document.body).backgroundColor,useCORS:true}); }
  finally { node.classList.remove('capture-mode',`capture-${layout}`); node.hidden=wasHidden; }
}
async function exportPng(layout) {
  const canvas=await captureAnnualOverview(layout);
  canvas.toBlob(blob=>downloadBlob(blob,`2026-marketing-calendar-${layout}-${fileDate()}.png`),'image/png');
}
async function exportPdf(layout) {
  const canvas=await captureAnnualOverview(layout); const {jsPDF}=window.jspdf;
  const isPpt=layout==='ppt', pageWidth=isPpt?338.667:297, pageHeight=isPpt?190.5:210;
  const pdf=new jsPDF({orientation:'landscape',unit:'mm',format:isPpt?[pageWidth,pageHeight]:'a4'});
  pdf.addImage(canvas.toDataURL('image/jpeg',.95),'JPEG',0,0,pageWidth,pageHeight,undefined,'FAST');
  pdf.save(`2026-global-marketing-calendar-${layout}-${fileDate()}.pdf`);
}
async function runExport(type) {
  document.querySelector('#exportMenu').hidden=true; const overlay=document.querySelector('#exportOverlay');
  try {
    if(type.startsWith('pdf-')||type.startsWith('png-')) overlay.hidden=false;
    if(type==='xlsx'||type==='csv') exportSpreadsheet(type);
    else if(type==='json') exportJson();
    else if(type.startsWith('png-')) await exportPng(type.split('-')[1]);
    else if(type.startsWith('pdf-')) await exportPdf(type.split('-')[1]);
  }
  finally { overlay.hidden=true; }
}
async function importJson(file) {
  try {
    const data=JSON.parse(await file.text());
    if(!Array.isArray(data.events)||!Array.isArray(data.countries)||!data.tags) throw new Error('invalid');
    if(!confirm(i18n[state.language].restoreConfirm)) return;
    state=normalizeState(data); saveState(); filters={search:'',country:'',tag:'',from:1,to:12}; applyInterface(); alert(i18n[state.language].restoreSuccess);
  } catch { alert(i18n[state.language].invalidBackup); }
}

function applyInterface() {
  document.documentElement.dataset.theme = state.theme;
  document.documentElement.lang = state.language === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = i18n[state.language][el.dataset.i18n]);
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => el.placeholder=i18n[state.language][el.dataset.i18nPlaceholder]);
  document.querySelector('#languageToggle').textContent = state.language === 'zh' ? 'EN' : '中文';
  document.querySelector('#eventCount').textContent = `${state.events.length} ${i18n[state.language].events}`;
  renderSyncStatus();
  document.querySelector('#viewToggle').textContent=i18n[state.language][state.view==='annual'?'detailView':'annualView'];
  document.querySelector('#calendar').hidden=state.view==='annual'; document.querySelector('#annualOverview').hidden=state.view!=='annual';
  renderMonthJump(); renderFilters(); renderCalendar(); renderAnnualOverview();
}

document.querySelector('#themeToggle').addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark'; saveState(false); applyInterface();
});
document.querySelector('#languageToggle').addEventListener('click', () => {
  state.language = state.language === 'zh' ? 'en' : 'zh'; saveState(false); applyInterface();
});
document.querySelector('#viewToggle').addEventListener('click',()=>{state.view=state.view==='annual'?'detail':'annual';saveState(false);applyInterface();});
document.querySelector('#addEventButton').addEventListener('click',()=>openEventDialog());
document.querySelector('#manageCountriesButton').addEventListener('click',()=>{renderCountryEditor();document.querySelector('#countryDialog').showModal();});
document.querySelector('#manageTagsButton').addEventListener('click',()=>{renderTagEditor();document.querySelector('#tagDialog').showModal();});
document.querySelector('#tagDialog').addEventListener('close',applyInterface);
document.querySelector('#addCountryRow').addEventListener('click',addCountry);
document.querySelector('#countryDialog').addEventListener('close',applyInterface);
document.querySelectorAll('input[name="dateMode"]').forEach(x=>x.addEventListener('change',()=>toggleDateMode(x.value)));
document.querySelector('#eventForm').addEventListener('submit',e=>{if(e.submitter?.value==='cancel') return; saveEventFromForm(e);});
document.querySelector('#searchInput').addEventListener('input',e=>{filters.search=e.target.value;renderCalendar();});
document.querySelector('#countryFilter').addEventListener('change',e=>{filters.country=e.target.value;renderCalendar();});
document.querySelector('#tagFilter').addEventListener('change',e=>{filters.tag=e.target.value;renderCalendar();});
document.querySelector('#fromMonth').addEventListener('change',e=>{filters.from=Number(e.target.value);renderCalendar();});
document.querySelector('#toMonth').addEventListener('change',e=>{filters.to=Number(e.target.value);renderCalendar();});
document.querySelector('#resetFilters').addEventListener('click',()=>{filters={search:'',country:'',tag:'',from:1,to:12};document.querySelector('#searchInput').value='';applyInterface();});
document.querySelectorAll('.dismiss-dialog').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));
document.querySelector('#exportMenuButton').addEventListener('click',()=>{const menu=document.querySelector('#exportMenu');menu.hidden=!menu.hidden;});
document.querySelectorAll('[data-export]').forEach(x=>x.addEventListener('click',()=>runExport(x.dataset.export)));
document.querySelector('#importJsonButton').addEventListener('click',()=>document.querySelector('#jsonFileInput').click());
document.querySelector('#jsonFileInput').addEventListener('change',e=>{if(e.target.files[0]) importJson(e.target.files[0]);e.target.value='';});
document.addEventListener('click',e=>{if(!e.target.closest('.menu-wrap')) document.querySelector('#exportMenu').hidden=true;});

applyInterface();
initializeRealtimeSync();
