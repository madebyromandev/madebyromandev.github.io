const projects=[
['Робожурнал','Учёт работы сварочных роботов','Оператор отмечает загрузку рамы, начало и конец сварки, затем выгрузку. Если работа переходит в следующую смену, история сохраняется под тем же номером рамы.','Инженер видит состояние трёх станций, получает сводку за смену и может запросить историю конкретной рамы.','Python · Telegram Bot API · Railway'],
['WB Agent','Мониторинг магазина Wildberries','Вместо регулярной проверки кабинета продавца бот собирает заказы FBS, остатки, отмены и выплаты в одном чате.','Продавец получает ежедневный отчёт и отдельные уведомления о новых отзывах и вопросах покупателей.','Python · Wildberries API · Telegram'],
['Goszakup Bot','Поиск закупок в Казахстане','Бот отбирает объявления о разработке и видеопроизводстве по тематике и проверяет сроки подачи заявок.','В Telegram поступают подходящие лоты, которые ещё можно рассмотреть.','Python · API закупок · Telegram'],
['Crypto Limit Scout','Ежедневный обзор крипторынка','Сводка показывает изменение цен за сутки и количество растущих и падающих монет. Команда /spot рассчитывает ценовые уровни на 3, 6 и 10 % ниже текущей цены.','Пользователь может сравнить несколько монет в одном сообщении. Бот не совершает сделки.','Python · Telegram'],
['Crypto Alerts API','Уведомления о цене криптовалют','Пользователь выбирает инструмент и задаёт ценовой порог. Фоновый процесс получает котировки с Bybit и проверяет условие.','Когда цена достигает заданного уровня, сообщение приходит в Telegram.','FastAPI · PostgreSQL · Bybit API · Telegram'],
['FastAPI Auth Service','Регистрация и авторизация','Реализовал регистрацию, вход, обновление токенов и выход из аккаунта. Пароли хранятся в виде хешей.','Доступ к профилю требует действительного токена. Проверил успешные запросы и отказ в доступе для неавторизованных пользователей.','FastAPI · JWT · PostgreSQL · Alembic']
];
document.querySelector('#cases').innerHTML=projects.map(([a,b,c,d,e],i)=>'<details '+(!i?'open':'')+'><summary><b>'+a+'</b><small>'+b+'</small></summary><p>'+c+'</p><p>'+d+'</p><p><strong>'+e+'</strong></p></details>').join('');
const menu=document.querySelector('#menu'),nav=document.querySelector('nav');
function show(on){nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',on);menu.textContent=on?'×':'☰'}
menu.onclick=()=>show(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(e.target!==menu)show(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')show(false)});
const cv=document.querySelector('canvas'),ctx=cv.getContext('2d');
ctx.translate(600,600);
let seed=713;function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
for(let j=0;j<1450;j++){
let a=rnd()*6.283,r=270+rnd()*324;
ctx.fillStyle='rgba(90,255,187,'+(rnd()*.7*(600-r)/320)+')';
ctx.fillRect(r*Math.cos(a),r*Math.sin(a),2+rnd()*3,3)}
ctx.rotate(-.18);
const shape=new Path2D('M-204 -156V-310Q-204 -401 0 -401Q204 -401 204 -310V-112Q204 -14 103 -14H-98Q-231 -14 -231 113V182H-302Q-397 182 -397 22Q-397 -130 -302 -130H2V-156Z');
shape.moveTo(-96,-294);shape.arc(-129,-294,33,0,Math.PI*2);
for(let k=0;k<2;k++){
ctx.rotate(Math.PI);
const grad=ctx.createLinearGradient(-260,-360,180,170);
grad.addColorStop(0,k?'#b5ffe1':'#3ac7b7');grad.addColorStop(.55,k?'#41fca2':'#20ebba');grad.addColorStop(1,k?'#12c387':'#90ffdf');
ctx.strokeStyle=grad;ctx.lineWidth=2;ctx.shadowColor='#35ffa6';ctx.shadowBlur=26;
ctx.stroke(shape);ctx.shadowBlur=0;ctx.fillStyle=grad;
for(let y=-410;y<190;y+=9)for(let x=-410;x<220;x+=9){
const u=x+4*Math.cos(y*.018),v=y+13*Math.cos(x*.013+y*.006)
if(!ctx.isPointInPath(shape,ctx.getTransform().transformPoint({x:u,y:v}).x,ctx.getTransform().transformPoint({x:u,y:v}).y,'evenodd'))continue;
ctx.globalAlpha=.62+.37*Math.sin(.012*u+.018*v+k);
ctx.beginPath();ctx.arc(u,v,2.8+.8*Math.cos(.019*u-.012*v),0,6.284);ctx.fill()}
ctx.globalAlpha=1}
