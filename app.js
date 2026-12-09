const A='assets/';
const products=[
{id:'round',demoPrice:true,name:'Круглый набор',category:'sets',label:'Наборы',image:'4557d2c1e8026218.jpg',badge:'ДЛЯ ОСОБЕННОГО ПОВОДА',description:'Ассорти ягод, фруктов и орехов в шоколаде в круглой коробке. Фотография — пример оформления Morevi. Размер и точное наполнение согласуются при заказе.',variants:[['Наполнение по согласованию',4900]]},
{id:'gift',demoPrice:true,name:'Подарочный набор',category:'sets',label:'Наборы',image:'a895916f98d309c5.jpg',description:'Разные вкусы в одной подарочной коробке. Фотография — пример набора из Instagram Morevi. Укажите пожелания к наполнению в корзине.',variants:[['Наполнение по согласованию',3900]]},
{id:'bars',name:'Шоколадные батончики',category:'bars',label:'Ягоды и орехи',image:'41744e5ab9b0dac8.jpg',picture:'bar-picture',badge:'ВЫБЕРИТЕ СВОЙ ВКУС',description:'Шоколадные батончики с ягодами или орехами. Цены перенесены из актуального «Прайс». Количество в демо считается поштучно; условия заказа уточняются в WhatsApp.',variants:[['С фисташкой',50],['С миндалём',50],['С малиной',60],['С голубикой',60],['С гранатом',60]]},
{id:'nuts',demoPrice:true,name:'Орешки в шоколаде',category:'nuts',label:'Ореховая коллекция',image:'da2e5e80eeba6fa2.jpg',description:'Орешки в шоколаде с грецким орехом. В публикациях Morevi также указаны варианты начинки с изюмом и малиной. Фасовка, доступные вкусы и цена согласуются при заказе.',variants:[['Классические',1200],['С изюмом',1200],['С малиной',1200]]},
{id:'dates',demoPrice:true,name:'Финики в шоколаде',category:'nuts',label:'Финики и орехи',image:'7e9d76ba064fbe42.jpg',description:'Финики с орешками в шоколаде. В публикации Morevi указан бельгийский шоколад. Размер бокса, состав орехов и стоимость уточняются при заказе.',variants:[['Бокс по согласованию',1500]]},
{id:'donuts',name:'Шоколадные пончики',category:'donuts',label:'Авторские сочетания',image:'41ffb3259aba3758.jpg',picture:'donut-picture',description:'Шоколадные пончики с фруктами, ягодами и орехами. Цены перенесены из карточки прайса. Состав и единицу продажи подтвердите при согласовании заказа.',variants:[['Финик, орехи',150],['С гранатом',170],['Малина, голубика, гранат',185],['Малина, голубика',200]]}
];
let cart=[];try{const saved=JSON.parse(localStorage.getItem('morevi-cart-v1')||'[]');if(Array.isArray(saved))cart=saved.filter(x=>products.some(p=>p.id===x.id&&p.variants[x.variant])&&Number.isInteger(x.qty)&&x.qty>0).map(x=>({...x,qty:Math.min(99,x.qty)}));}catch{}
const $=s=>document.querySelector(s), money=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
function priceLabel(p){const vals=p.variants.map(v=>v[1]).filter(v=>v!==null);return vals.length?'от '+money(Math.min(...vals)):'По запросу'}
let favorites=[];try{const saved=JSON.parse(localStorage.getItem('morevi-favorites-v1')||'[]');if(Array.isArray(saved))favorites=saved.filter(id=>products.some(p=>p.id===id));}catch{}
function renderProducts(filter='all') {
  $('#products').innerHTML = products.filter(p => filter === 'all' || p.category === filter).map(p => `
    <article class="card">
      <div class="card-favorite"><button class="favorite" data-favorite="${p.id}" aria-label="В избранное: ${p.name}" aria-pressed="${favorites.includes(p.id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.5a5.5 5.5 0 0 0 0-7.8Z"/></svg></button></div>
      <button class="product-image ${p.picture || ''}" data-detail="${p.id}" aria-label="Подробнее: ${p.name}">
        ${p.picture ? '' : `<img src="${A+p.image}" alt="${p.name} Morevi" loading="lazy">`}
        ${p.category === 'sets' ? '<span class="card-tag" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9H8a3 3 0 1 1 3-3l1 3Zm0 0h4a3 3 0 1 0-3-3l-1 3Z"/></svg>В подарок</span>' : ''}
      </button>
      <div class="card-info">
        <h3><button class="product-name" data-detail="${p.id}">${p.name}</button></h3>
        <div class="card-bottom">
          <strong>${priceLabel(p)}</strong>
          <button class="add" data-add="${p.id}" aria-label="Добавить в корзину: ${p.name}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>
        </div>
      </div>
    </article>`).join('');
}
function showProduct(id) {
  const p = products.find(p => p.id === id);
  $('#productDetail').innerHTML = `<div class="detail-grid">
    <div class="detail-media"><img src="${A+p.image}" alt="${p.name}"></div>
    <div class="detail-copy">
      <span class="eyebrow">${p.label}</span><h2 id="productTitle">${p.name}</h2>
      <p class="detail-price" id="detailPrice">${priceLabel(p)}</p>
      ${p.demoPrice ? '<p class="demo-price-note">Ориентировочная демо-цена. Точную стоимость подтвердит Morevi.</p>' : ''}
      <p>${p.description}</p>
      <label>Вариант<select id="variant">${p.variants.map((v,i)=>`<option value="${i}">${v[0]} · ${v[1]===null?'стоимость уточняется':money(v[1])}${p.demoPrice?' · демо':''}</option>`).join('')}</select></label>
      <label>Количество<input id="qty" type="number" min="1" max="99" value="1" inputmode="numeric"></label>
      <p class="catalog-note">Содержит или может содержать молоко и орехи. Полный состав и аллергены уточните у Morevi.</p>
      <button class="button" id="addProduct">Добавить в корзину</button>
    </div></div>`;
  $('#variant').addEventListener('change', () => {
    const value = p.variants[Number($('#variant').value)][1];
    $('#detailPrice').textContent = (p.demoPrice ? 'от ' : '') + (value === null ? 'Стоимость уточняется' : money(value));
  });
  $('#addProduct').onclick = () => {
    const qty = Number($('#qty').value);
    if (!Number.isInteger(qty) || qty < 1 || qty > 99) { $('#qty').reportValidity(); return; }
    addToCart(id,Number($('#variant').value),qty); $('#productDialog').close();
  };
  $('#productDialog').showModal();
}
function save(){try{localStorage.setItem('morevi-cart-v1',JSON.stringify(cart))}catch{}$('#count').textContent=cart.reduce((s,x)=>s+x.qty,0)}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function orderText(){
 const hasDemo=cart.some(x=>products.find(p=>p.id===x.id).demoPrice);let total=0;
 const lines=['Здравствуйте! Хочу заказать в Morevi Sweets.','','ЗАКАЗ'];
 cart.forEach((x,i)=>{const p=products.find(p=>p.id===x.id),v=p.variants[x.variant];total+=(v[1]||0)*x.qty;lines.push(`${i+1}. ${p.name} — ${v[0]}`,`   ${x.qty} шт. × ${v[1]===null?'цена уточняется':money(v[1])} = ${v[1]===null?'уточнить':money(v[1]*x.qty)}`)});
 lines.push('',`${hasDemo?'Предварительная сумма (демо)':'Сумма по прайсу'}: ${money(total)}`,'Доставка в сумму не включена.');
 if(hasDemo)lines.push('В заказе есть ориентировочные демо-цены; прошу подтвердить окончательную стоимость.');
 lines.push('','КОНТАКТЫ',`Имя: ${$('#customerName').value.trim()}`,`Телефон: ${$('#customerPhone').value.trim()}`,'','ПОЛУЧЕНИЕ',`Способ: ${{pickup:'Самовывоз',delivery:'Доставка',discuss:'Обсудить в WhatsApp'}[$('#fulfillment').value]||'Не выбран'}`);
 if($('#date').value)lines.push('Желаемая дата: '+$('#date').value.split('-').reverse().join('.'));
 if($('#orderTime').value.trim())lines.push('Время: '+$('#orderTime').value.trim());
 if($('#fulfillment').value==='delivery')lines.push('Адрес: '+$('#address').value.trim());
 if($('#comment').value.trim())lines.push('','ПОЖЕЛАНИЯ',$('#comment').value.trim());
 lines.push('','Прошу подтвердить наличие, состав, дату, окончательную стоимость и условия оплаты.','Источник: демо-сайт Morevi.');return lines.join('\n');
}
function updateLink(){$('#orderPreview').textContent=orderText();$('#copyStatus').textContent=''}
function validateCheckout(){
 const phone=$('#customerPhone'),name=$('#customerName');
 phone.setCustomValidity(phone.value.replace(/\D/g,'').length>=10&&phone.value.replace(/\D/g,'').length<=15?'':'Укажите номер телефона с кодом страны, от 10 до 15 цифр.');
 name.setCustomValidity(name.value.trim()?'':'Укажите ваше имя.');
 const address=$('#address');address.setCustomValidity($('#fulfillment').value==='delivery'&&!address.value.trim()?'Укажите адрес доставки.':'');
 return cart.length>0&&$('#checkout').reportValidity();
}
function renderCart(){
 const hasDemo=cart.some(x=>products.find(p=>p.id===x.id).demoPrice),empty=!cart.length;$('#checkout').hidden=empty;
 $('#cartItems').innerHTML=empty?'<p class="empty">Пока здесь нет сладостей.</p><button class="button" id="chooseMore">Посмотреть коллекцию</button>':cart.map((x,i)=>{const p=products.find(p=>p.id===x.id),v=p.variants[x.variant];return `<article class="cart-line"><div class="cart-thumb ${p.picture||''}">${p.picture?'':`<img src="${A+p.image}" alt="${p.name}">`}</div><div class="cart-item-body"><h3>${p.name}</h3>${p.variants.length>1?`<select class="cart-variant" data-variant="${i}" aria-label="Вкус: ${p.name}">${p.variants.map((v,n)=>`<option value="${n}" ${n===x.variant?'selected':''}>${escapeHTML(v[0])}</option>`).join('')}</select>`:`<small>${escapeHTML(v[0])}</small>`}<div class="cart-item-bottom"><div class="quantity"><button type="button" data-change="${i}" data-delta="-1" aria-label="Уменьшить количество ${p.name}">−</button><span aria-label="Количество">${x.qty}</span><button type="button" data-change="${i}" data-delta="1" aria-label="Увеличить количество ${p.name}" ${x.qty>=99?'disabled':''}>+</button></div><strong>${v[1]===null?'Уточнить':money(v[1]*x.qty)}</strong></div><button type="button" class="remove" data-remove="${i}" aria-label="Удалить: ${p.name}">Удалить</button></div></article>`}).join('');
 if(empty){$('#chooseMore').onclick=()=>{$('#cartDialog').close();location.hash='catalog'};return}
 const total=cart.reduce((sum,x)=>sum+(products.find(p=>p.id===x.id).variants[x.variant][1]||0)*x.qty,0);
 $('#total').innerHTML=`<span>${hasDemo?'Предварительно (демо)':'Сумма по прайсу'}</span><strong>${money(total)}</strong>`;updateLink();
}
let toastTimer;
function toast(msg){const el=$('#toast');clearTimeout(toastTimer);el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg><span>'+escapeHTML(msg)+'</span>';el.classList.add('show');toastTimer=setTimeout(()=>el.classList.remove('show'),3000)}
function addToCart(id,variant=0,qty=1){const p=products.find(p=>p.id===id);if(!p||!p.variants[variant])return;const line=cart.find(x=>x.id===id&&x.variant===variant);if(line)line.qty=Math.min(99,line.qty+qty);else cart.push({id,variant,qty});save();toast('Добавлено в корзину · '+p.name+(p.variants.length>1?' · '+p.variants[variant][0]:''));}

document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.favorite){const id=b.dataset.favorite;favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];try{localStorage.setItem('morevi-favorites-v1',JSON.stringify(favorites))}catch{}b.setAttribute('aria-pressed',String(favorites.includes(id)));}if(b.dataset.add){addToCart(b.dataset.add);b.classList.remove('just-added');void b.offsetWidth;b.classList.add('just-added');}if(b.dataset.detail)showProduct(b.dataset.detail);if(b.dataset.filter){document.querySelectorAll('[data-filter]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});renderProducts(b.dataset.filter)}if(b.hasAttribute('data-close'))b.closest('dialog').close();if(b.hasAttribute('data-change')){const i=Number(b.dataset.change);cart[i].qty+=Number(b.dataset.delta);if(cart[i].qty<1)cart.splice(i,1);else cart[i].qty=Math.min(99,cart[i].qty);save();renderCart()}if(b.hasAttribute('data-remove')){cart.splice(Number(b.dataset.remove),1);save();renderCart()}});
$('#openCart').onclick=()=>{renderCart();$('#cartDialog').showModal()};document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));$('#checkout').addEventListener('input',e=>{if(e.target.setCustomValidity)e.target.setCustomValidity('');updateLink()});
$('#fulfillment').addEventListener('change',()=>{const delivery=$('#fulfillment').value==='delivery';$('#addressField').hidden=!delivery;$('#address').required=delivery;$('#address').setCustomValidity('');updateLink()});
$('#cartItems').addEventListener('change',e=>{if(!e.target.hasAttribute('data-variant'))return;const i=Number(e.target.dataset.variant),variant=Number(e.target.value),line=cart[i];if(!line||!products.find(p=>p.id===line.id).variants[variant])return;const match=cart.find((x,n)=>n!==i&&x.id===line.id&&x.variant===variant);if(match){match.qty=Math.min(99,match.qty+line.qty);cart.splice(i,1)}else line.variant=variant;save();renderCart()});
$('#checkout').addEventListener('submit',e=>{e.preventDefault();if(!validateCheckout())return;const url='https://wa.me/79661889797?text='+encodeURIComponent(orderText());window.open(url,'_blank','noopener,noreferrer')});
$('#copyOrder').onclick=async()=>{if(!validateCheckout())return;try{await navigator.clipboard.writeText(orderText());$('#copyStatus').textContent='Текст заказа скопирован.'}catch{$('#copyStatus').textContent='Не удалось скопировать. Откройте WhatsApp кнопкой выше.'}};
const now=new Date();$('#date').min=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;renderProducts();save();
