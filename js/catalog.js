/* PC HUB catalogue: curated retail snapshot captured 10.12.2026.
   Replace this local dataset with a licensed retailer/API feed for automatic price and stock updates. */
(() => {
  const store = 'https://telemart.ua/ua/';
  const categoryUrls = {
    cpu: store + 'processor/', gpu: store + 'videocard/', motherboard: store + 'motherboard/',
    ram: store + 'ram/', ssd: store + 'ssd/', hdd: store + 'external-hdd/', cooler: store + 'sistemy-oxlazhdenija/', psu: store + 'powersuply/', case: store + 'case/'
  };
  const products = [
    {id:'cpu5500f',cat:'cpu',name:'AMD Ryzen 5 5500F Tray',price:4439,brand:'AMD',specs:'6 ядер / 12 потоків · AM4 · до 4,4 ГГц · 65 Вт',socket:'AM4',tdp:65,tier:2,shop:categoryUrls.cpu,stock:'Перевірити в магазині'},
    {id:'cpu7500f',cat:'cpu',name:'AMD Ryzen 5 7500F Tray',price:6499,brand:'AMD',specs:'6 ядер / 12 потоків · AM5 · до 5,0 ГГц · 65 Вт',socket:'AM5',tdp:65,tier:3,shop:categoryUrls.cpu,stock:'Перевірити в магазині'},
    {id:'cpu5700x',cat:'cpu',name:'AMD Ryzen 7 5700X Tray',price:8449,brand:'AMD',specs:'8 ядер / 16 потоків · AM4 · до 4,6 ГГц · 65 Вт',socket:'AM4',tdp:65,tier:3,shop:categoryUrls.cpu,stock:'Перевірити в магазині'},
    {id:'cpu7800x3d',cat:'cpu',name:'AMD Ryzen 7 7800X3D Tray',price:15999,brand:'AMD',specs:'8 ядер / 16 потоків · AM5 · 3D V-Cache · 120 Вт',socket:'AM5',tdp:120,tier:5,shop:categoryUrls.cpu,stock:'Перевірити в магазині'},
    {id:'cpu9800x3d',cat:'cpu',name:'AMD Ryzen 7 9800X3D Tray',price:22499,brand:'AMD',specs:'8 ядер / 16 потоків · AM5 · Zen 5 · 120 Вт',socket:'AM5',tdp:120,tier:6,shop:categoryUrls.cpu,stock:'Перевірити в магазині'},
    {id:'gpu5060',cat:'gpu',name:'ASUS Dual GeForce RTX 5060 Advanced OC 8GB',price:31499,brand:'NVIDIA',specs:'8 ГБ GDDR7 · 128-bit · PCIe 5.0 · орієнтовно 145 Вт',vram:8,tdp:145,tier:3,length:228,shop:categoryUrls.gpu,stock:'Перевірити в магазині'},
    {id:'gpu5060ti8',cat:'gpu',name:'ASUS Dual GeForce RTX 5060 Ti OC 8GB',price:33999,brand:'NVIDIA',specs:'8 ГБ GDDR7 · 128-bit · PCIe 5.0 · орієнтовно 180 Вт',vram:8,tdp:180,tier:4,length:229,shop:categoryUrls.gpu,stock:'Перевірити в магазині'},
    {id:'gpu5060ti16',cat:'gpu',name:'MSI GeForce RTX 5060 Ti VENTUS 2X OC PLUS 16GB',price:49499,brand:'NVIDIA',specs:'16 ГБ GDDR7 · 128-bit · PCIe 5.0 · орієнтовно 180 Вт',vram:16,tdp:180,tier:4,length:227,shop:categoryUrls.gpu,stock:'Перевірити в магазині'},
    {id:'gpu5070',cat:'gpu',name:'ASUS Dual GeForce RTX 5070 OC 12GB',price:60999,brand:'NVIDIA',specs:'12 ГБ GDDR7 · 192-bit · PCIe 5.0 · орієнтовно 250 Вт',vram:12,tdp:250,tier:5,length:249,shop:categoryUrls.gpu,stock:'Перевірити в магазині'},
    {id:'gpurx9070xt',cat:'gpu',name:'XFX Radeon RX 9070 XT Swift 16GB',price:58999,brand:'AMD',specs:'16 ГБ GDDR6 · 256-bit · PCIe 5.0 · 304 Вт',vram:16,tdp:304,tier:5,length:320,shop:categoryUrls.gpu,stock:'Перевірити в магазині'},
    {id:'gpu5070ti',cat:'gpu',name:'Gigabyte GeForce RTX 5070 Ti GAMING OC 16GB',price:96999,brand:'NVIDIA',specs:'16 ГБ GDDR7 · 256-bit · PCIe 5.0 · орієнтовно 300 Вт',vram:16,tdp:300,tier:6,length:340,shop:categoryUrls.gpu,stock:'Перевірити в магазині'},
    {id:'mbb450',cat:'motherboard',name:'ASUS PRIME B450M-K II',price:3399,brand:'ASUS',specs:'AM4 · DDR4 · micro-ATX · B450',socket:'AM4',memory:'DDR4',form:'mATX',shop:categoryUrls.motherboard,stock:'Перевірити в магазині'},
    {id:'mbb550',cat:'motherboard',name:'ASUS PRIME B550M-K ARGB',price:3899,brand:'ASUS',specs:'AM4 · DDR4 · micro-ATX · B550',socket:'AM4',memory:'DDR4',form:'mATX',shop:categoryUrls.motherboard,stock:'Перевірити в магазині'},
    {id:'mbtuf550',cat:'motherboard',name:'ASUS TUF GAMING B550M-PLUS',price:5499,brand:'ASUS',specs:'AM4 · DDR4 · micro-ATX · B550',socket:'AM4',memory:'DDR4',form:'mATX',shop:categoryUrls.motherboard,stock:'Перевірити в магазині'},
    {id:'mbb650',cat:'motherboard',name:'Gigabyte B650M GAMING PLUS WIFI',price:6799,brand:'Gigabyte',specs:'AM5 · DDR5 · micro-ATX · Wi-Fi',socket:'AM5',memory:'DDR5',form:'mATX',shop:categoryUrls.motherboard,stock:'Перевірити в магазині'},
    {id:'mbb850',cat:'motherboard',name:'ASUS TUF GAMING B850-PLUS WIFI',price:10679,brand:'ASUS',specs:'AM5 · DDR5 · ATX · Wi-Fi',socket:'AM5',memory:'DDR5',form:'ATX',shop:categoryUrls.motherboard,stock:'Перевірити в магазині'},
    {id:'mbtomahawk',cat:'motherboard',name:'MSI MAG B850 TOMAHAWK WIFI',price:12499,brand:'MSI',specs:'AM5 · DDR5 · ATX · Wi-Fi',socket:'AM5',memory:'DDR5',form:'ATX',shop:categoryUrls.motherboard,stock:'Перевірити в магазині'},
    {id:'ramddr432',cat:'ram',name:'GoodRAM IRDM X DDR4 32GB (2×16GB) 3200',price:12599,brand:'GoodRAM',specs:'32 ГБ · DDR4 · 3200 MT/s · комплект 2×16 ГБ',memory:'DDR4',capacity:32,shop:categoryUrls.ram,stock:'Перевірити в магазині'},
    {id:'ramkingddr4',cat:'ram',name:'Kingston DDR4 32GB 3200',price:15499,brand:'Kingston',specs:'32 ГБ · DDR4 · 3200 MT/s',memory:'DDR4',capacity:32,shop:categoryUrls.ram,stock:'Перевірити в магазині'},
    {id:'ramking5600',cat:'ram',name:'Kingston DDR5 32GB 5600',price:29499,brand:'Kingston',specs:'32 ГБ · DDR5 · 5600 MT/s',memory:'DDR5',capacity:32,shop:categoryUrls.ram,stock:'Перевірити в магазині'},
    {id:'ramonyx',cat:'ram',name:'Prologix Onyx RGB DDR5 32GB 6000',price:31729,brand:'Prologix',specs:'32 ГБ · DDR5 · 6000 MT/s · RGB',memory:'DDR5',capacity:32,shop:categoryUrls.ram,stock:'Перевірити в магазині'},
    {id:'ramgoodddr5',cat:'ram',name:'GoodRAM IRDM DDR5 32GB 6000',price:32599,brand:'GoodRAM',specs:'32 ГБ · DDR5 · 6000 MT/s',memory:'DDR5',capacity:32,shop:categoryUrls.ram,stock:'Перевірити в магазині'},
    {id:'rambeast',cat:'ram',name:'Kingston FURY Beast DDR5 32GB 6000',price:34199,brand:'Kingston',specs:'32 ГБ · DDR5 · 6000 MT/s',memory:'DDR5',capacity:32,shop:categoryUrls.ram,stock:'Перевірити в магазині'},
    {id:'hddseagate1',cat:'hdd',name:'Seagate Basic 1TB External',price:4329,brand:'Seagate',specs:'Зовнішній HDD · 1 ТБ · USB · портативний архів',capacity:1,shop:categoryUrls.hdd,stock:'Перевірити в магазині'},
    {id:'hddwd1',cat:'hdd',name:'WD Elements 1TB External',price:5399,brand:'Western Digital',specs:'Зовнішній HDD · 1 ТБ · USB · портативний архів',capacity:1,shop:categoryUrls.hdd,stock:'Перевірити в магазині'},
    {id:'hddtoshiba2',cat:'hdd',name:'Toshiba Canvio Ready 2TB',price:5699,brand:'Toshiba',specs:'Зовнішній HDD · 2 ТБ · USB · портативний архів',capacity:2,shop:categoryUrls.hdd,stock:'Перевірити в магазині'},
    {id:'hddwdpassport2',cat:'hdd',name:'WD My Passport 2TB',price:5999,brand:'Western Digital',specs:'Зовнішній HDD · 2 ТБ · USB · портативний архів',capacity:2,shop:categoryUrls.hdd,stock:'Перевірити в магазині'},
    {id:'hddwdelements2',cat:'hdd',name:'WD Elements 2TB External',price:6449,brand:'Western Digital',specs:'Зовнішній HDD · 2 ТБ · USB · портативний архів',capacity:2,shop:categoryUrls.hdd,stock:'Перевірити в магазині'},
    {id:'hddwdpassport4',cat:'hdd',name:'WD My Passport 4TB',price:9699,brand:'Western Digital',specs:'Зовнішній HDD · 4 ТБ · USB · портативний архів',capacity:4,shop:categoryUrls.hdd,stock:'Перевірити в магазині'},
    {id:'ssdnv3',cat:'ssd',name:'Kingston NV3 1TB',price:7499,brand:'Kingston',specs:'1 ТБ · M.2 2280 · NVMe PCIe 4.0',capacity:1,shop:categoryUrls.ssd,stock:'Перевірити в магазині'},
    {id:'ssdsn7100',cat:'ssd',name:'WD Black SN7100 1TB',price:10499,brand:'Western Digital',specs:'1 ТБ · M.2 2280 · NVMe PCIe 4.0',capacity:1,shop:categoryUrls.ssd,stock:'Перевірити в магазині'},
    {id:'ssdkc3000',cat:'ssd',name:'Kingston KC3000 1TB',price:12229,brand:'Kingston',specs:'1 ТБ · M.2 2280 · NVMe PCIe 4.0',capacity:1,shop:categoryUrls.ssd,stock:'Перевірити в магазині'},
    {id:'ssdnv32tb',cat:'ssd',name:'Kingston NV3 2TB',price:15889,brand:'Kingston',specs:'2 ТБ · M.2 2280 · NVMe PCIe 4.0',capacity:2,shop:categoryUrls.ssd,stock:'Перевірити в магазині'},
    {id:'ssdevo',cat:'ssd',name:'Samsung 990 EVO Plus 2TB',price:20869,brand:'Samsung',specs:'2 ТБ · M.2 2280 · NVMe · PCIe 4.0 / 5.0',capacity:2,shop:categoryUrls.ssd,stock:'Перевірити в магазині'},
    {id:'ssdpro',cat:'ssd',name:'Samsung 990 PRO 2TB',price:24799,brand:'Samsung',specs:'2 ТБ · M.2 2280 · NVMe PCIe 4.0',capacity:2,shop:categoryUrls.ssd,stock:'Перевірити в магазині'},
    {id:'coolag200',cat:'cooler',name:'Deepcool AG200',price:639,brand:'Deepcool',specs:'Повітряний кулер · 2 теплові трубки · 92 мм',cooling:'air',height:133,tdp:100,sockets:['AM4','AM5'],shop:categoryUrls.cooler,stock:'Перевірити в магазині'},
    {id:'coolsama',cat:'cooler',name:'SAMA X20',price:579,brand:'SAMA',specs:'Повітряний кулер · баштовий тип',cooling:'air',height:150,tdp:120,sockets:['AM4','AM5'],shop:categoryUrls.cooler,stock:'Перевірити в магазині'},
    {id:'coolarctic8i',cat:'cooler',name:'Arctic Freezer 8i CO',price:799,brand:'Arctic',specs:'Повітряний кулер · компактний формат',cooling:'air',height:135,tdp:120,sockets:['AM4','AM5'],shop:categoryUrls.cooler,stock:'Перевірити в магазині'},
    {id:'cool240',cat:'cooler',name:'Arctic Liquid Freezer III Pro 240',price:4099,brand:'Arctic',specs:'Рідинне охолодження · радіатор 240 мм',cooling:'liquid',rad:240,tdp:250,sockets:['AM4','AM5'],shop:categoryUrls.cooler,stock:'Перевірити в магазині'},
    {id:'cool360',cat:'cooler',name:'Arctic Liquid Freezer III Pro 360',price:4999,brand:'Arctic',specs:'Рідинне охолодження · радіатор 360 мм',cooling:'liquid',rad:360,tdp:300,sockets:['AM4','AM5'],shop:categoryUrls.cooler,stock:'Перевірити в магазині'},
    {id:'cool360rgb',cat:'cooler',name:'Arctic Liquid Freezer III Pro 360 A-RGB',price:5599,brand:'Arctic',specs:'Рідинне охолодження · 360 мм · A-RGB',cooling:'liquid',rad:360,tdp:300,sockets:['AM4','AM5'],shop:categoryUrls.cooler,stock:'Перевірити в магазині'},
    {id:'psu650ss',cat:'psu',name:'Gigabyte P650SS 650W',price:2599,brand:'Gigabyte',specs:'650 Вт · 80 PLUS Silver · ATX',watts:650,shop:categoryUrls.psu,stock:'Перевірити в магазині'},
    {id:'psu650g',cat:'psu',name:'Gigabyte P650G PCIe 5.1 650W',price:2899,brand:'Gigabyte',specs:'650 Вт · 80 PLUS Gold · PCIe 5.1',watts:650,shop:categoryUrls.psu,stock:'Перевірити в магазині'},
    {id:'psu850s',cat:'psu',name:'Thermalright SG-850S 850W',price:3999,brand:'Thermalright',specs:'850 Вт · 80 PLUS Gold · ATX 3.1',watts:850,shop:categoryUrls.psu,stock:'Перевірити в магазині'},
    {id:'psu750sama',cat:'psu',name:'SAMA G750 750W',price:4299,brand:'SAMA',specs:'750 Вт · 80 PLUS Gold · ATX',watts:750,shop:categoryUrls.psu,stock:'Перевірити в магазині'},
    {id:'psuud750',cat:'psu',name:'Gigabyte UD750GM PG5 V2 750W',price:4599,brand:'Gigabyte',specs:'750 Вт · 80 PLUS Gold · PCIe 5.1',watts:750,shop:categoryUrls.psu,stock:'Перевірити в магазині'},
    {id:'psusf850',cat:'psu',name:'Super Flower Leadex III 850W ATX 3.1',price:5699,brand:'Super Flower',specs:'850 Вт · 80 PLUS Gold · ATX 3.1',watts:850,shop:categoryUrls.psu,stock:'Перевірити в магазині'},
    {id:'casecougar',cat:'case',name:'Cougar Airface RGB White',price:2299,brand:'Cougar',specs:'Корпус · ATX / micro-ATX · RGB',formSupports:['ATX','mATX'],maxGpu:330,radSupport:[240],shop:categoryUrls.case,stock:'Перевірити в магазині'},
    {id:'casemsi120',cat:'case',name:'MSI MAG FORGE M120R AirFlow',price:2599,brand:'MSI',specs:'Корпус · micro-ATX · mesh-панель',formSupports:['mATX','ITX'],maxGpu:300,radSupport:[240],shop:categoryUrls.case,stock:'Перевірити в магазині'},
    {id:'casemsi320',cat:'case',name:'MSI MAG Forge 320R AirFlow',price:3299,brand:'MSI',specs:'Корпус · ATX / micro-ATX · AirFlow',formSupports:['ATX','mATX','ITX'],maxGpu:390,radSupport:[240,360],shop:categoryUrls.case,stock:'Перевірити в магазині'},
    {id:'casebequiet',cat:'case',name:'be quiet! Pure Base 501 Airflow',price:3379,brand:'be quiet!',specs:'Корпус · ATX / micro-ATX · Airflow',formSupports:['ATX','mATX','ITX'],maxGpu:368,radSupport:[240,360],shop:categoryUrls.case,stock:'Перевірити в магазині'}
  ];
  const labels = {cpu:'Процесор',gpu:'Відеокарта',motherboard:'Материнська плата',ram:'Оперативна пам’ять',ssd:'SSD',hdd:'Зовнішні HDD',cooler:'Охолодження',psu:'Блок живлення',case:'Корпус'};
  const money = n => new Intl.NumberFormat('uk-UA').format(n) + ' ₴';
  window.PCHub = {products,labels,money,categoryUrls};

  const grid = document.getElementById('productGrid');
  if (grid) {
    const search = document.getElementById('productSearch'), count = document.getElementById('productCount'), empty = document.getElementById('productEmpty'), sort = document.getElementById('productSort');
    const tabs = [...document.querySelectorAll('#catalogTabs [data-category]')];
    const qs = new URLSearchParams(location.search); let category = qs.get('category') || 'all';
    if (!['all',...Object.keys(labels)].includes(category)) category = 'all';
    function draw() {
      const q=(search.value||'').toLocaleLowerCase('uk').trim(); let list=products.filter(p=>(category==='all'||p.cat===category) && (!q||[p.name,p.brand,p.specs,p.cat].join(' ').toLocaleLowerCase('uk').includes(q)));
      if(sort.value==='price-asc') list.sort((a,b)=>a.price-b.price); if(sort.value==='price-desc') list.sort((a,b)=>b.price-a.price); if(sort.value==='name') list.sort((a,b)=>a.name.localeCompare(b.name,'uk'));
      grid.innerHTML=list.map(p=>`<article class="product-card"><div class="product-card-top"><span class="product-category">${labels[p.cat]}</span><span class="snapshot-tag">Зріз 10.12.26</span></div><h3>${p.name}</h3><p class="product-specs">${p.specs}</p><div class="product-card-bottom"><strong>${money(p.price)}</strong><span class="stock-check">${p.stock}</span></div><div class="product-actions"><a class="btn btn-primary" href="${p.shop}" target="_blank" rel="noopener">Перевірити ціну ↗</a><button class="watch-btn" data-watch="${p.id}">♡ Стежити</button></div></article>`).join('');
      count.textContent=`Знайдено: ${list.length} позицій`; empty.hidden=list.length!==0; tabs.forEach(t=>t.classList.toggle('active',t.dataset.category===category));
      grid.querySelectorAll('[data-watch]').forEach(b=>b.addEventListener('click',()=>toggleWatch(b.dataset.watch)));
      refreshWatchButtons();
    }
    tabs.forEach(t=>t.addEventListener('click',()=>{category=t.dataset.category;draw();})); search.addEventListener('input',draw); sort.addEventListener('change',draw); draw();
  }

  const WATCH_KEY='pc-hub-watchlist-v1';
  function getWatch(){try{return JSON.parse(localStorage.getItem(WATCH_KEY)||'[]')}catch{return []}}
  function setWatch(x){localStorage.setItem(WATCH_KEY,JSON.stringify(x))}
  function toggleWatch(id){let w=getWatch();if(w.includes(id))w=w.filter(x=>x!==id);else w.push(id);setWatch(w);renderWatch();refreshWatchButtons()}
  function refreshWatchButtons(){document.querySelectorAll('[data-watch]').forEach(b=>{const on=getWatch().includes(b.dataset.watch);b.classList.toggle('is-watched',on);b.textContent=on?'♥ У списку':'♡ Стежити'})}
  function renderWatch(){const box=document.getElementById('watchlist');if(!box)return;const w=getWatch(),list=w.map(id=>products.find(p=>p.id===id)).filter(Boolean);document.getElementById('watchCount').textContent=`${list.length} товарів`;box.innerHTML=list.length?list.map(p=>`<div class="watch-row"><div><b>${p.name}</b><span>${labels[p.cat]} · ${p.specs}</span></div><strong>${money(p.price)}</strong><a href="${p.shop}" target="_blank" rel="noopener">Перевірити ↗</a><button data-remove-watch="${p.id}" aria-label="Видалити зі списку">×</button></div>`).join(''):'<p class="watch-empty">Тут поки немає збережених товарів.</p>';box.querySelectorAll('[data-remove-watch]').forEach(b=>b.addEventListener('click',()=>toggleWatch(b.dataset.removeWatch)));refreshWatchButtons()}
  document.addEventListener('DOMContentLoaded',renderWatch);
})();
