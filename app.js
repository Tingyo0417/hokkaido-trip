const tripDays = {
  day1:{date:'2026-09-03',city:'札幌',lat:43.0618,lon:141.3545,hero:'hero-sapporo',art:'🗼',label:'DAY 01 · 9/3 THU',title:'抵達札幌',subtitle:'落地、入住，和大通的第一個夜晚',route:[[42.775,141.692,'新千歲機場'],[43.058,141.347,'飯店'],[43.059,141.354,'電視塔'],[43.062,141.353,'時計台'],[43.057,141.351,'狸小路']],stops:[
    ['13:35–15:20','✈️','新千歲機場 → 札幌','入境、領行李後搭快速 Airport。自由席可直接刷交通 IC；先不要安排需預約的餐廳。','New Chitose Airport Station','transit'],
    ['15:30–16:15','🧳','入住 alphabed inn 札幌大通公園','放行李、充電、稍作休息。飯店靠近大通，之後以步行為主。','ALPHABED INN Sapporo Odori Park','walking'],
    ['16:20–17:30','🌳','大通公園・札幌電視塔','先熟悉大通東西向街區；有體力再上展望台。','Sapporo TV Tower','walking'],
    ['17:40–18:20','🕰️','札幌市時計台','外觀與周邊散步；若室內已停止入館就留到下次。','Sapporo Clock Tower','walking'],
    ['18:30–20:00','🍛','晚餐：湯咖哩','首選 GARAKU；備案 Suage+。任一店等候超過 45 分鐘就換店。','Soup Curry GARAKU','walking'],
    ['20:00–21:30','🏮','狸小路・すすきの','便利商店補貨與輕鬆散步。第一天不熬夜，22:00 前回飯店。','Tanukikoji Shopping Street','walking'] ]},
  day2:{date:'2026-09-04',city:'小樽',lat:43.1907,lon:140.9947,hero:'hero-otaru',art:'🌊',label:'DAY 02 · 9/4 FRI',title:'小樽，向海而行',subtitle:'小樽站進、南小樽站出，不走回頭路',route:[[43.198,140.994,'小樽站'],[43.201,140.997,'龍宮神社'],[43.197,140.999,'運河'],[43.191,141.001,'堺町通'],[43.188,141.001,'南小樽站']],stops:[
    ['08:00–09:10','🚆','札幌 → 小樽','從札幌站搭 JR。出發前一天依官方時刻／Google Maps 選班次。','Otaru Station','transit'],
    ['09:15–09:50','⛩️','龍宮神社','從小樽站往北短走，參拜後再一路向南。','Ryugu Shrine Otaru','walking'],
    ['10:00–11:30','🏛️','運河館・小樽運河','先走室內與運河北段，再慢慢往堺町方向。','Otaru Canal Museum','walking'],
    ['11:30–13:00','🍣','午餐：小樽壽司／海鮮','首選政寿司本店；備案車站或堺町周邊海鮮。超過 45 分鐘就換，避免壓縮下午店家營業時間。','Otaru Masazushi Main','walking'],
    ['13:00–15:50','🛍️','堺町通・北一硝子・LeTAO','玻璃、甜點與伴手禮主線。小樽店家多在傍晚前關門，先買再拍。','Sakaimachi Street Otaru','walking'],
    ['15:50–16:40','🎵','小樽音樂盒堂本館','收尾景點；確認當日最後入館／營業時間。','Otaru Music Box Museum Main Building','walking'],
    ['17:00–18:15','🚆','南小樽 → 札幌','從南小樽站離開，省去走回小樽站的回頭路。','Minami-Otaru Station','transit'],
    ['18:45–20:00','🍜','札幌晚餐：拉麵','首選拉麵橫丁附近店家；備案改札幌站或狸小路拉麵。熱門店超過 30 分鐘即換。','Sapporo Ramen Alley','walking'] ]},
  day3:{date:'2026-09-05',city:'登別',lat:42.5011,lon:141.1446,hero:'hero-noboribetsu',art:'🌋',label:'DAY 03 · 9/5 SAT',title:'火山、海岬與雙湖',subtitle:'Trip.com 登別地獄谷＋洞爺湖＋地球岬＋支笏湖一日團',route:[[43.068,141.350,'札幌集合'],[42.501,141.145,'登別地獄谷'],[42.519,140.768,'洞爺湖'],[42.302,140.995,'地球岬'],[42.772,141.404,'支笏湖'],[43.068,141.350,'返回札幌']],stops:[
    ['依憑證集合時間','🚌','札幌集合・Trip.com 一日團','前一晚再次確認集合地點、時間、訂單憑證與導遊聯絡方式；建議提早 15 分鐘抵達。','Sapporo Station','walking'],
    ['上午','🌋','登別地獄谷','跟團參觀代表性的火山地熱景觀。步道可能濕滑，穿防滑、好走的鞋。','Noboribetsu Jigokudani','walking'],
    ['中午前後','🌊','洞爺湖','依旅行團當日順序停留；午餐是否包含、用餐地點與自由活動時間以訂單說明為準。','Lake Toya','walking'],
    ['下午','🌏','地球岬','眺望太平洋海岸；風勢可能較強，薄外套放在隨身後背包。','Cape Chikyu Observatory','walking'],
    ['下午稍晚','🌲','支笏湖','欣賞火山湖與山林景色。四站動線較長，實際停留順序以導遊安排為準。','Lake Shikotsu','walking'],
    ['約晚間','🚌','返回札幌','回程容易受交通影響，晚餐不要訂不能取消的時段。','Sapporo Station','transit'],
    ['回札幌後','🍖','晚餐：成吉思汗','首選だるま；若太累或候位過長，就在大通／すすきの就近吃完回飯店。','Jingisukan Daruma 5.5','walking'] ]},
  day4:{date:'2026-09-06',city:'札幌',lat:43.0618,lon:141.3545,hero:'hero-shiroi',art:'⛩️',label:'DAY 04 · 9/6 SUN',title:'甜點、神社與採買',subtitle:'白色戀人公園＋北海道神宮＋札幌諏訪神社＋購物',route:[[43.088,141.273,'白色戀人公園'],[43.053,141.307,'北海道神宮'],[43.078,141.369,'札幌諏訪神社'],[43.060,141.355,'大通購物'],[43.057,141.351,'狸小路']],stops:[
    ['09:45–10:20','🚇','大通 → 宮之澤','搭東西線往宮之澤；週日可用 Donichika，或全程同一張感應信用卡。','Miyanosawa Station','transit'],
    ['10:20–13:00','🍫','白色戀人公園','戶外拍照、付費展示／工廠、甜點、商店。熱門時段可先預約付費區。','Shiroi Koibito Park','walking'],
    ['13:10–14:00','🍽️','宮之澤／圓山午餐','以不排隊、好移動為原則；下午神宮才是重點。','Maruyama Koen Station Sapporo','transit'],
    ['14:20–16:05','⛩️','北海道神宮','保留約 1 小時 45 分參拜、御朱印與境內散步。','Hokkaido Jingu','walking'],
    ['16:30–17:30','⛩️','札幌諏訪神社','從圓山公園一帶轉乘前往北13條東站；出發前確認社務所時間。','Sapporo Suwa Shrine','transit'],
    ['18:00–20:30','🛍️','大通・狸小路購物','服飾、藥妝、百貨與伴手禮自由採買；唱片可選 Tower Records／HMV 支線。','Sapporo PARCO','transit'],
    ['20:30 起','🧳','晚餐・回飯店整理行李','就近吃海鮮或定食，回飯店用行李秤確認重量並分裝戰利品。','Tanukikoji Shopping Street','walking'] ]},
  day5:{date:'2026-09-07',city:'新千歲',lat:42.7752,lon:141.6923,hero:'hero-new-chitose',art:'✈️',label:'DAY 05 · 9/7 MON',title:'從容前往機場',subtitle:'取消北海道大學與千歲市區，把時間留給回程流程',route:[[43.058,141.347,'飯店'],[43.068,141.350,'札幌站'],[42.775,141.692,'新千歲機場'],[42.787,141.681,'國際線航廈']],stops:[
    ['08:00–09:00','🧳','早餐・最後整理・退房','護照、行動電源與貴重物品放後背包；用行李秤做最後一次重量確認。','ALPHABED INN Sapporo Odori Park','walking'],
    ['09:00–10:20','🚆','飯店 → 札幌站 → 新千歲機場','拖行李移動並搭快速 Airport；班次與月台以前一晚及當日官方資訊為準。','New Chitose Airport Station','transit'],
    ['10:20–10:50','🧭','確認航班與報到櫃檯','先看航班資訊、找到國際線航廈與航空公司櫃檯，確認開始受理時間。','New Chitose Airport International Terminal','walking'],
    ['10:50–11:50','🍣','北海道最後午餐','海鮮丼、壽司或拉麵道場擇一；避免排太久的熱門店。','New Chitose Airport Ramen Dojo','walking'],
    ['11:50–12:35','🛍️','伴手禮主力採購','白色戀人、ROYCE\'、六花亭、薯條三兄弟等先買齊；液體與易碎品注意托運／手提配置。','New Chitose Airport Domestic Terminal Shopping','walking'],
    ['約 12:35 起','🎫','報到・托運行李','15:05 起飛；以航空公司實際開櫃與截止時間為準，完成後就往安檢。','New Chitose Airport International Terminal Check-in','walking'],
    ['報到後','🛂','安檢・出境・免稅店・登機','通過安檢與出境審查後再做最後補貨，提早到登機門等候。','New Chitose Airport International Terminal Departures','walking'] ]}
};

const navLink=(q,mode='walking')=>`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}&travelmode=${mode}`;
const stopHTML=s=>`<article class="stop"><div class="dot">${s[1]}</div><div class="stop-card"><div class="stop-head"><div><div class="time">${s[0]}</div><h3>${s[2]}</h3></div></div><p>${s[3]}</p><div class="actions"><a class="nav-btn" href="${navLink(s[4],s[5])}" target="_blank" rel="noopener">📍 從目前位置導航</a><a class="soft-btn" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s[4])}" target="_blank" rel="noopener">查看地點</a></div></div></article>`;
const hero=(d)=>`<div class="hero ${d.hero}"><div class="hero-art">${d.art}</div><div class="hero-copy"><div class="daymark">${d.label}</div><h2>${d.title}</h2><p>${d.subtitle}</p></div></div>`;
const routeMap=(d)=>`<div class="route-map"><div class="route-title">${d.title}｜地圖路線</div><div id="route-map-${d.date}" class="leaflet-map" aria-label="${d.title} 地圖路線"></div><div class="map-caption">紅線依照當日行程順序連接景點；JR、地鐵與步行的實際路徑請以當日導航為準。</div></div>`;
const weather=(d)=>`<div class="weather" id="weather-${d.date}"><div class="weather-icon">🌦️</div><div><strong>${d.city}天氣</strong><small>正在讀取 Open-Meteo…</small></div><div class="weather-temp">—</div></div>`;

document.querySelector('#prep').innerHTML=`${hero({hero:'hero-prep',art:'🎒',label:'BEFORE YOU GO',title:'出發前，先安心',subtitle:'證件、網路、支付與離線備援'})}
<div class="notice"><strong>最重要：</strong>航班、JR 班次、景點休館與餐廳營業，請在出發前 1–2 天再查一次。固定時刻以下皆為建議區間。</div>
<h2 class="section-title">行前檢查</h2><div class="checklist" id="checklist"></div>
<h2 class="section-title">票券與支付</h2><div class="grid two"><div class="info-card"><h3>JR：交通 IC 即可</h3><p>新千歲—札幌—小樽自由席可刷 Suica 等相容 IC。全程不需要北海道 Rail Pass。</p></div><div class="info-card"><h3>週日地下鐵</h3><p>Day 4 移動較多，可在現場比較 Donichika 一日券與感應支付；票價與使用條件以札幌市交通局當日公告為準。</p></div></div>`;

Object.entries(tripDays).forEach(([id,d])=>{document.querySelector('#'+id).innerHTML=`${hero(d)}${weather(d)}${routeMap(d)}${id==='day3'?'<div class="notice"><strong>已定案：</strong>本日固定為 Trip.com 一日團；實際集合時間、停留順序、餐食與取消規則以訂單憑證為準。</div>':id==='day5'?'<div class="notice"><strong>安心收尾：</strong>北海道大學與千歲市區均取消，早點到機場吃午餐、買伴手禮並處理國際線流程。</div>':''}<div class="timeline">${d.stops.map(stopHTML).join('')}</div>`});
const routeMaps={};
function drawRouteMap(d){if(!window.L||!d.route||routeMaps[d.date])return;const el=document.querySelector('#route-map-'+d.date);if(!el||!el.offsetWidth)return;const points=d.route.map(p=>[p[0],p[1]]),map=L.map(el,{scrollWheelZoom:false,zoomControl:true});routeMaps[d.date]=map;L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(map);L.control.scale({imperial:false}).addTo(map);L.polyline(points,{color:'#e46e54',weight:5,opacity:.9}).addTo(map);points.forEach((p,i)=>L.circleMarker(p,{radius:8,color:'#143b4a',weight:3,fillColor:'#f1bd5a',fillOpacity:1}).addTo(map).bindTooltip(`${i+1}. ${d.route[i][2]}`,{permanent:true,direction:i%2?'bottom':'top'}));map.fitBounds(L.latLngBounds(points),{padding:[18,18]})}

document.querySelector('#guide').innerHTML=`${hero({hero:'hero-guide',art:'↗',label:'TRAVEL GUIDE',title:'使用方式與資料來源',subtitle:'把旅行手冊加入手機主畫面，旅途中快速開啟'})}<div class="info-card sources"><h3>加入主畫面</h3><p>以 Safari 或 Chrome 開啟本站後，從瀏覽器選單使用「加入主畫面／安裝應用程式」。主要行程與 Hero 圖會離線快取；Google Maps、Open-Meteo 與地圖圖磚仍需網路。</p><h3>旅行當天</h3><p>每站的「從目前位置導航」不固定起點，會交由 Google Maps 使用裝置當下位置。班次、營業、集合與航班資訊請在前一晚及當日再次確認。</p><h3>資料來源</h3><p><a href="https://www.jrhokkaido.co.jp/global/english/ticket/regular/index.html" target="_blank" rel="noopener">JR 北海道</a> · <a href="https://www.city.sapporo.jp/st/josyaken/card.html" target="_blank" rel="noopener">札幌市交通局</a> · <a href="https://open-meteo.com/en/docs" target="_blank" rel="noopener">Open-Meteo</a> · <a href="https://www.google.com/maps" target="_blank" rel="noopener">Google Maps</a></p></div>`;

const jrOfficial='https://www3.jrhokkaido.co.jp/webunkou/timetable_en.html?id=091';
document.querySelector('#jr').innerHTML=`${hero({hero:'hero-guide',art:'🚆',label:'JR HOKKAIDO',title:'JR 時刻表',subtitle:'依你的行程整理：機場、札幌、小樽與千歲'})}<div class="notice"><strong>先說明：</strong>JR 北海道目前沒有提供給一般網站直接使用的公開時刻表 API。這頁提供官方即時頁面與行程快捷查詢；班次、停駛與延誤請以官方當日資料為準。</div><div class="jr-tools"><label>日期<input id="jr-date" type="date" value="2026-09-04"></label><label>出發站<select id="jr-from"><option>札幌</option><option>新千歲機場</option><option>小樽</option><option>千歲</option><option>南小樽</option></select></label><label>抵達站<select id="jr-to"><option>小樽</option><option>札幌</option><option>新千歲機場</option><option>千歲</option><option>南小樽</option></select></label><button id="jr-search" class="jr-search">開啟查詢</button></div><div id="jr-status" class="jr-status">尚未查詢。開啟後會在官方頁面確認最新資訊。</div><h2 class="section-title">這趟會用到的 JR</h2><div class="grid two"><div class="info-card"><h3>Day 1｜機場 → 札幌</h3><p>快速 Airport。新千歲機場到札幌約 37–40 分鐘，非指定席可刷 IC 卡。</p><a class="soft-btn" href="${jrOfficial}" target="_blank" rel="noopener">官方時刻表</a></div><div class="info-card"><h3>Day 2｜札幌 → 小樽</h3><p>快速 Airport／普通列車，約 33–46 分鐘。上午出發、傍晚從南小樽回札幌。</p><a class="soft-btn" href="${jrOfficial}" target="_blank" rel="noopener">官方時刻表</a></div><div class="info-card"><h3>Day 5｜札幌 → 新千歲</h3><p>早點出發並預留拖行李、候車、航班報到與機場採買緩衝，不要搭最後一班可行車次。</p><a class="soft-btn" href="${jrOfficial}" target="_blank" rel="noopener">官方運行資訊</a></div><div class="info-card"><h3>官方查詢</h3><p>JR 北海道提供車站別發車時刻與運行資訊頁面；手機開啟後可直接查看當日分鐘級延誤。</p><a class="nav-btn" href="https://www3.jrhokkaido.co.jp/trainlocation/index_en.html" target="_blank" rel="noopener">開啟 JR 官方網站</a></div></div>`;
document.querySelector('#jr-search').addEventListener('click',()=>{const from=document.querySelector('#jr-from').value,to=document.querySelector('#jr-to').value,date=document.querySelector('#jr-date').value;document.querySelector('#jr-status').textContent=`已準備查詢：${date}｜${from} → ${to}。官方頁面會顯示當日最新班次與運行狀況。`;window.open(jrOfficial,'_blank','noopener')});

const checks=['護照有效、無損，姓名拼音與機票一致','完成 Visit Japan Web，QR Code 截圖存相簿','確認訂位代號、托運件數／重量與第二件行李費','26–28 吋行李箱去程只裝約 50–60%','後背包裝護照、電子產品與行動電源','折疊旅行袋放進大箱，回程視購物量啟用','攜帶小型行李秤與 2–4 個壓縮袋','投保旅平險與不便險','eSIM 安裝完成；札幌、小樽離線地圖已下載','Suica／支付卡可用，另備日圓現金與零錢包','藥品、充電線、防滑好走的鞋與雨具已打包','Trip.com Day 3 憑證、集合時間與地點已截圖'];
let savedChecks=[];try{savedChecks=JSON.parse(localStorage.getItem('hk-checks')||'[]')}catch{localStorage.removeItem('hk-checks')}
document.querySelector('#checklist').innerHTML=checks.map((x,i)=>`<label class="check${savedChecks.includes(i)?' done':''}"><input type="checkbox" data-check="${i}" ${savedChecks.includes(i)?'checked':''}><span>${x}</span></label>`).join('');
document.querySelector('#checklist').addEventListener('change',e=>{const input=e.target.closest('[data-check]');if(!input)return;input.closest('.check').classList.toggle('done',input.checked);const done=[...document.querySelectorAll('[data-check]:checked')].map(x=>Number(x.dataset.check));localStorage.setItem('hk-checks',JSON.stringify(done))});

document.querySelector('#tabs').addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;document.querySelectorAll('.tab,.page').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelector('#'+b.dataset.page).classList.add('active');history.replaceState(null,'','#'+b.dataset.page);if(tripDays[b.dataset.page])setTimeout(()=>{drawRouteMap(tripDays[b.dataset.page]);routeMaps[tripDays[b.dataset.page].date]?.invalidateSize()},80);scrollTo({top:document.querySelector('.tabs').offsetTop,behavior:'smooth'})});
const initial=location.hash.slice(1);if(document.querySelector('#'+initial)&&document.querySelector(`[data-page="${initial}"]`))document.querySelector(`[data-page="${initial}"]`).click();

const wmo=c=>c===0?['☀️','晴朗']:c<=3?['⛅','多雲']:c<=48?['🌫️','霧']:c<=67?['🌧️','有雨']:c<=77?['🌨️','降雪']:c<=82?['🌦️','陣雨']:c<=86?['🌨️','陣雪']:['⛈️','雷雨'];
async function loadWeather(d){const el=document.querySelector('#weather-'+d.date),target=new Date(d.date+'T12:00:00+09:00'),days=Math.ceil((target-new Date())/86400000);try{const u=`https://api.open-meteo.com/v1/forecast?latitude=${d.lat}&longitude=${d.lon}&current=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=Asia%2FTokyo&forecast_days=16`;const j=await fetch(u).then(r=>{if(!r.ok)throw Error();return r.json()}),now=wmo(j.current.weather_code);el.querySelector('.weather-icon').textContent=now[0];if(days>16){el.querySelector('small').textContent=`目前 ${now[1]} · 目前風速 ${Math.round(j.current.wind_speed_10m)} km/h · 9/3–9/7 預報約出發前 16 天顯示`;el.querySelector('.weather-temp').textContent=`現在 ${Math.round(j.current.temperature_2m)}°`;return}const i=j.daily.time.indexOf(d.date);if(i<0)throw Error();const [ic,txt]=wmo(j.daily.weather_code[i]);el.querySelector('.weather-icon').textContent=ic;el.querySelector('small').textContent=`${txt} · 降雨 ${j.daily.precipitation_probability_max[i]}% · 風 ${Math.round(j.daily.wind_speed_10m_max[i])} km/h`;el.querySelector('.weather-temp').textContent=`${Math.round(j.daily.temperature_2m_max[i])}° / ${Math.round(j.daily.temperature_2m_min[i])}°`}catch{el.querySelector('small').textContent='目前無法取得 API 資料，請稍後重試'}}
Object.values(tripDays).forEach(loadWeather);
const depart=new Date('2026-09-03T08:00:00+08:00'),diff=depart-new Date();document.querySelector('#countdown').textContent=diff>0?`距出發還有 ${Math.ceil(diff/86400000)} 天`:'旅程已開始／完成';
const toast=m=>{const t=document.querySelector('#toast');t.textContent=m;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),2200)};
document.querySelector('#todayBtn').addEventListener('click',()=>{const key=Object.keys(tripDays).find(k=>tripDays[k].date===new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Tokyo'}));const dest=key||'prep';document.querySelector(`[data-page="${dest}"]`).click();toast(key?'已開啟今天的行程':'旅行尚未開始，先看行前準備')});
document.querySelector('#shareBtn').addEventListener('click',async()=>{try{if(navigator.share)await navigator.share({title:document.title,url:location.href});else{await navigator.clipboard.writeText(location.href);toast('網站網址已複製')}}catch(e){if(e.name!=='AbortError')toast('目前無法分享')}});
const themeBtn=document.querySelector('#themeBtn');const syncThemeBtn=()=>{const dark=document.documentElement.dataset.theme==='dark';themeBtn.textContent=dark?'☀ 淺色模式':'◐ 深色模式';themeBtn.setAttribute('aria-pressed',String(dark))};syncThemeBtn();themeBtn.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;localStorage.setItem('hk-theme',next);syncThemeBtn()});
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{scope:'./'}));
