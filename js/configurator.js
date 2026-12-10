(() => {
  document.addEventListener('DOMContentLoaded', () => {
    const api=window.PCHub;if(!api)return;
    const {products,labels,money}=api;
    const slots=['case','motherboard','cpu','gpu','ram','ssd','cooler','psu'];
    const selected={};let activeSlot='case';
    const dialog=document.getElementById('componentDialog'),dialogTitle=document.getElementById('dialogTitle'),dialogKicker=document.getElementById('dialogKicker'),dialogProducts=document.getElementById('dialogProducts'),dialogSearch=document.getElementById('dialogSearch');
    const slotBtns=[...document.querySelectorAll('.hotspot')];
    const fmt=n=>new Intl.NumberFormat('uk-UA').format(n);
    const product=id=>products.find(p=>p.id===id);
    const chosen=slot=>selected[slot]?product(selected[slot]):null;
    const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    function openSlot(slot){
      if(slot!=='case'&&!selected.case){document.getElementById('builderStatus').textContent='Спочатку обери корпус';document.getElementById('builderStatus').classList.add('status-warning');openSlot('case');return;}
      activeSlot=slot;dialogTitle.textContent=labels[slot];dialogKicker.textContent=`ОБЕРИ ${labels[slot].toLocaleUpperCase('uk')}`;dialogSearch.value='';drawDialog();dialog.showModal();
    }
    function drawDialog(){const q=dialogSearch.value.toLocaleLowerCase('uk').trim();const list=products.filter(p=>p.cat===activeSlot&&(!q||[p.name,p.specs,p.brand].join(' ').toLocaleLowerCase('uk').includes(q)));dialogProducts.innerHTML=list.map(p=>`<article class="dialog-product"><div class="dialog-product-info"><b>${escapeHtml(p.name)}</b><span>${escapeHtml(p.specs)}</span><strong>${money(p.price)}</strong></div><button class="btn btn-primary" data-select="${p.id}">Обрати</button></article>`).join('')||'<p class="watch-empty">За цим запитом товарів не знайдено.</p>';dialogProducts.querySelectorAll('[data-select]').forEach(b=>b.addEventListener('click',()=>{selected[activeSlot]=b.dataset.select;dialog.close();render();}));}
    dialogSearch.addEventListener('input',drawDialog);document.getElementById('closeDialog').addEventListener('click',()=>dialog.close());
    slotBtns.forEach(b=>b.addEventListener('click',()=>openSlot(b.dataset.slot)));
    function render(){
      const casePart=chosen('case');document.getElementById('pcBuilderCase').classList.toggle('case-selected',!!casePart);document.getElementById('hubBuildState').textContent=casePart?'Конфігурацію створено':'Майбутня система';
      const partMap={motherboard:'.builder-motherboard',cpu:'.builder-cpu',gpu:'.builder-gpu',ram:'.builder-ram',ssd:'.builder-ssd',cooler:'.builder-cooler',psu:'.builder-psu'};Object.entries(partMap).forEach(([slot,selector])=>document.querySelectorAll(selector).forEach(el=>el.classList.toggle('part-active',!!chosen(slot))));
      document.getElementById('builderStatus').textContent=casePart?casePart.name:'Оберіть корпус';document.getElementById('builderStatus').classList.toggle('status-warning',!casePart);
      slotBtns.forEach(b=>{const slot=b.dataset.slot;const isSelected=!!chosen(slot);b.classList.toggle('has-selection',isSelected);b.classList.toggle('is-disabled',slot!=='case'&&!casePart);b.title=isSelected?`${labels[slot]}: ${chosen(slot).name}`:`Додати: ${labels[slot]}`;});
      const summary=document.getElementById('selectedParts');const chosenSlots=slots.filter(s=>chosen(s));
      summary.innerHTML=chosenSlots.length?chosenSlots.map(s=>{const p=chosen(s);return `<div class="selected-part"><div><span>${labels[s]}</span><b>${escapeHtml(p.name)}</b><small>${money(p.price)}</small></div><button data-remove="${s}" aria-label="Видалити ${labels[s]}">×</button></div>`}).join(''):'<p class="summary-empty">Поки нічого не додано. Почни з корпусу.</p>';
      summary.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>{const slot=b.dataset.remove;delete selected[slot];if(slot==='case'){slots.filter(s=>s!=='case').forEach(s=>delete selected[s]);}render();}));
      const total=chosenSlots.reduce((n,s)=>n+chosen(s).price,0);document.getElementById('buildTotal').textContent=money(total);document.getElementById('selectedCount').textContent=`${chosenSlots.length}/8`;
      const drawPower=(chosen('cpu')?.tdp||0)+(chosen('gpu')?.tdp||0)+80;document.getElementById('powerEstimate').textContent=chosen('cpu')||chosen('gpu')?`≈ ${drawPower} Вт під навантаженням`:'—';
      renderCompatibility();
    }
    function renderCompatibility(){
      const cpu=chosen('cpu'),gpu=chosen('gpu'),board=chosen('motherboard'),ram=chosen('ram'),cooler=chosen('cooler'),psu=chosen('psu'),box=chosen('case');
      const results=[];let good=0,bad=0,notes=0;
      const check=(label,state,msg)=>{results.push(`<div class="compat-row ${state}"><span class="compat-icon">${state==='ok'?'✓':state==='bad'?'!':'i'}</span><div><b>${label}</b><p>${msg}</p></div></div>`);if(state==='ok')good++;else if(state==='bad')bad++;else notes++;};
      if(!box){check('Корпус','note','Обери корпус першим — він визначить доступний формат плати та розміри відеокарти.');}
      if(cpu&&board){check('Сокет CPU / плати',cpu.socket===board.socket?'ok':'bad',cpu.socket===board.socket?`Обидва компоненти використовують ${cpu.socket}.`:`Несумісно: процесор ${cpu.socket}, материнська плата ${board.socket}.`)}else check('Сокет CPU / плати','note','Додай процесор і материнську плату для перевірки сокета.');
      if(board&&ram){check('Тип оперативної пам’яті',board.memory===ram.memory?'ok':'bad',board.memory===ram.memory?`Плата та пам’ять використовують ${ram.memory}.`:`Несумісно: плата підтримує ${board.memory}, вибрано ${ram.memory}.`)}else check('Тип оперативної пам’яті','note','Додай плату та RAM, щоб перевірити DDR4/DDR5.');
      if(board&&box){const ok=box.formSupports.includes(board.form);check('Форм-фактор плати',ok?'ok':'bad',ok?`${board.form} підтримується корпусом.`:`Корпус не заявляє підтримку формату ${board.form}.`)}else check('Форм-фактор плати','note','Потрібні корпус і материнська плата.');
      if(gpu&&box){const ok=gpu.length<=box.maxGpu;check('Довжина відеокарти',ok?'ok':'bad',ok?`${gpu.length} мм — у межах орієнтовного ліміту ${box.maxGpu} мм.`:`Відеокарта ${gpu.length} мм, а вказаний ліміт корпусу ${box.maxGpu} мм.`)}else check('Довжина відеокарти','note','Додай корпус і відеокарту. Фактичні розміри потрібно звірити з конкретною ревізією.');
      if(cpu&&cooler){const ok=(cooler.sockets||[]).includes(cpu.socket);check('Кріплення кулера',ok?'ok':'bad',ok?`У специфікації кулера є підтримка ${cpu.socket}.`:`У вибраного кулера не заявлена підтримка ${cpu.socket}.`);if(cooler.tdp<cpu.tdp)check('Запас охолодження','note',`Заявлений орієнтир кулера (${cooler.tdp} Вт) нижчий за TDP процесора (${cpu.tdp} Вт). Потрібен потужніший кулер.`)}else check('Кріплення кулера','note','Додай CPU та кулер.');
      if(cooler&&box&&cooler.rad){const ok=box.radSupport.includes(cooler.rad);check('Радіатор СРО',ok?'ok':'bad',ok?`У картці корпусу вказана підтримка радіатора ${cooler.rad} мм.`:`Підтримка радіатора ${cooler.rad} мм не підтверджена для цього корпусу.`)}
      if(psu&&(cpu||gpu)){const needed=Math.ceil(((cpu?.tdp||0)+(gpu?.tdp||0)+100)*1.35/50)*50;const ok=psu.watts>=needed;check('Потужність блока живлення',ok?'ok':'bad',ok?`${psu.watts} Вт — вище розрахункового орієнтира ${needed} Вт.`:`${psu.watts} Вт може бути замало; орієнтир із запасом — близько ${needed} Вт.`)}else check('Потужність блока живлення','note','Додай відеокарту, процесор і БЖ для приблизної оцінки.');
      if(cpu&&gpu){const diff=Math.abs(cpu.tier-gpu.tier);if(diff<=1)check('Баланс CPU / GPU','ok','Рівні продуктивності виглядають збалансовано для універсальної ігрової збірки.');else if(diff>=3)check('Баланс CPU / GPU','note',gpu.tier>cpu.tier?'Відеокарта значно потужніша за процесор: у CPU-залежних іграх можливе обмеження FPS.':'Процесор значно потужніший за відеокарту: для ігор частину бюджету можна було б перенести в GPU.');else check('Баланс CPU / GPU','ok','Значного перекосу класів не видно; результат залежить від гри, роздільної здатності та налаштувань.');}else check('Баланс CPU / GPU','note','Додай процесор і відеокарту для оцінки співвідношення класів.');
      document.getElementById('compatibilityResults').innerHTML=results.join('');const score=document.getElementById('compatScore');score.textContent=bad?`${bad} помилок`:good?`${good} перевірок OK`:'Очікує деталей';score.className='compat-score '+(bad?'score-bad':good?'score-ok':'');
    }
    document.getElementById('clearBuild').addEventListener('click',()=>{Object.keys(selected).forEach(k=>delete selected[k]);render();});
    document.getElementById('copyBuild').addEventListener('click',async()=>{const rows=slots.filter(s=>chosen(s)).map(s=>`${labels[s]}: ${chosen(s).name} — ${money(chosen(s).price)}`);if(!rows.length){alert('Спочатку додай комплектуючі.');return;}rows.push(`Разом: ${document.getElementById('buildTotal').textContent}`);rows.push('Ціни є збереженим зрізом, перевір наявність у магазині.');try{await navigator.clipboard.writeText(rows.join('\n'));document.getElementById('copyBuild').textContent='Скопійовано ✓';setTimeout(()=>document.getElementById('copyBuild').textContent='Скопіювати збірку ↗',1800)}catch{alert(rows.join('\n'));}});
    const mobile=document.getElementById('builderMobileSlots');mobile.innerHTML=slots.map(s=>`<button class="mobile-slot" data-mobile-slot="${s}"><span>+</span>${labels[s]}</button>`).join('');mobile.querySelectorAll('[data-mobile-slot]').forEach(b=>b.addEventListener('click',()=>openSlot(b.dataset.mobileSlot)));
    render();
  });
})();
