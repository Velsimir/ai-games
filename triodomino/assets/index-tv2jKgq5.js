const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./dist-ATE-EkLc.js","./topic-strategy-DYUzVrES.js","./dist-D2ltREaU.js"])))=>i.map(i=>d[i]);
var i=Object.defineProperty,e=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)i(n,r,{get:e[r],enumerable:!0});return t&1||i(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var a=`ai-games-lang`,fi=e=>e<0?`−${-e}`:`+${e}`,t={game:`Триодомино`,lead:`С ботом или с друзьями, 2-4 игрока`,solo:`Играть с ботом`,friends:`или с друзьями`,yourName:`Ваше имя`,accept:`Войти в комнату`,decline:`Не сюда, на главную`,create:`Создать комнату`,code:`КОД`,codeLabel:`Код комнаты`,join:`Войти`,rules:`Правила игры`,more:`Другие игры`,reset:`Сбросить прогресс`,resetTitle:`Точно сбросить прогресс?`,resetText:`Имя игрока сотрётся, игра откроется как в первый раз.`,resetYes:`Да, сбросить`,language:`Язык`,loading:`Загружаем стол…`,cancel:`Отмена`,copy:`Скопировать ссылку`,copied:`Ссылка скопирована`,timer:`Таймер хода`,start:`Начать`,starting:`Партия начинается`,unready:`Отменить готовность`,keep:`Партия идёт на вашем устройстве. Не закрывайте эту вкладку, иначе игра закончится у всех.`,leaveRoom:`Выйти из комнаты`,toMenu:`В меню`,peek:`К полю`,unpeek:`К результатам`,lost:`Связь прервалась`,again:`Войти снова`,home:`На главную`,leaveTitle:`Выйти из партии?`,stay:`Остаться`,exit:`Выйти`,fit:`Показать всё поле`,sound:`Звук`,help:`Правила`,reaction:`Реакция`,draw:`Взять (−5)`,pass:`Пропустить`,poolEmpty:`базар пуст`,howTo:`Как играть`,gotIt:`Понятно`,book:[[`Цель.`,`Первым набрать 400 очков. Счёт копится от раунда к раунду, и как только у кого-то 400, партия сразу заканчивается.`],[`Ход.`,`Приложите кость стороной к стороне так, чтобы числа во всех общих углах совпали. Очки равны сумме трёх углов.`],[`Раздача.`,`Вдвоём по 9 костей, втроём и вчетвером по 7. Начинает самая большая тройка: +10, а 0-0-0 даёт +40.`],[`Нет хода.`,`Берите из базара до трёх костей, каждая −5. Третья обязательно подойдёт, если в базаре есть подходящая. Если нет: ещё −10, ход переходит дальше.`],[`Мост +40.`,`Кость касается поля одной стороной и противоположным углом.`],[`Шестиугольник +50.`,`Кость замкнула кольцо из шести. Два кольца сразу +60, три +70.`],[`Конец раунда.`,`Кто выложил всё, получает 25 и сумму чужих костей. Если ходов нет ни у кого, каждый теряет сумму своих костей.`],[`Время вышло.`,`−10 и ход переходит дальше.`],[`Поле.`,`Двигайте пальцем или мышью, масштаб меняйте щипком или колесом.`]],reasons:{"timed-out":`Хост не отвечает. Возможно, у него пропал интернет или закрылась вкладка.`,"wrong-build":`У вас и у хоста разные версии игры. Обновите страницу, и пусть хост сделает то же самое.`,"server-left":`Хост вышел, партия закончилась.`,ended:`Хост завершил партию.`,kicked:`Игра открыта в другой вкладке или на другом устройстве под вашим именем.`,banned:`Хост закрыл вам вход в эту комнату.`,full:`За столом уже четыре игрока.`,closed:`Комната закрыта для новых игроков.`,denied:`Хост не пустил вас в комнату.`,left:`Вы вышли из комнаты.`,"in-progress":`Партия уже идёт. Дождитесь следующей.`,"bad-id":`Не удалось войти. Обновите страницу и попробуйте ещё раз.`,open:`Не получилось создать комнату. Проверьте интернет и попробуйте ещё раз.`,join:`Комната не найдена. Проверьте код: возможно, хост уже закрыл игру.`,unknown:`Связь с комнатой потеряна.`,relay:`Связь с сервером комнат пропала, партия закончилась. Создайте новую комнату.`,blocked:`Не получилось войти. Возможно, хост закрыл игру или ваша сеть не пускает к серверу. Попробуйте другую сеть или VPN.`,solo:`Партия с ботом прервалась. Начните новую.`,reloaded:`Вы были хостом: после перезагрузки страницы прежняя партия закончилась. Создайте новую комнату.`},you:`Вы`,player:e=>`Игрок ${e}`,bot:e=>e?`Бот ${e}`:`Бот`,nowPlaying:e=>`Сейчас ходит ${e}`,noFit:`Эта кость сейчас никуда не подходит`,needName:`Сначала напишите имя`,codeLength:`В коде комнаты 6 знаков`,returning:`Возвращаемся в партию…`,direct:`Сервер не отвечает, соединяемся с хостом напрямую…`,entering:e=>`Входим в комнату ${e}…`,creating:`Создаём комнату…`,dealing:`Раздаём кости…`,refused:`Ход не принят. Попробуйте ещё раз`,hostToast:`Вы хост. Не закрывайте эту вкладку до конца партии`,emptySeat:`Свободное место`,addBot:`Добавить бота`,removeBot:`Убрать`,removeLabel:e=>`Убрать: ${e}`,hostTag:`хост`,youTag:`вы`,seconds:e=>e?`${e} с`:`Без`,secondsTitle:e=>e?`${e} секунд на ход`:`Без лимита`,needPlayers:`Позовите друга или добавьте бота`,waitHost:`Ждём, когда хост начнёт партию`,ready:`Готов`,notReady:`Не готов`,readyOff:`отменить`,allReady:`Все готовы, можно начинать`,pressReady:`Нажмите «Готов», когда можно начинать`,waitReady:e=>`Ждём готовности: ${e}`,stopped:e=>e?`Отсчёт остановлен. Ждём: ${e}`:`Отсчёт остановлен`,offline:`не в сети`,tiles:e=>`${e} ${function(e,t,n,r){let i=e%10,a=e%100;return i===1&&a!==11?t:i>=2&&i<=4&&(a<12||a>14)?n:r}(e,`кость`,`кости`,`костей`)}`,pool:e=>`базар: ${e}`,poolLeft:(e,t)=>`базар ${e}, ещё ${t}`,watching:e=>`Вы наблюдаете. Ходит ${e}`,turnOf:e=>`Ходит ${e}`,sending:`Отправляем ход…`,mustDraw:`Хода нет, возьмите кость`,mustPass:`Хода нет, пропустите`,pickSpot:`Выберите место на поле`,yourTurn:`Ваш ход`,pickTile:`Ваш ход: выберите кость`,triple:`тройка`,bridge:`мост`,hexagon:[`шестиугольник`,`два шестиугольника`,`три шестиугольника`],fedOpen:(e,t,n)=>`${e}: первый ход, ${fi(t)}${n&&` (${n})`}`,fedPlace:(e,t,n)=>`${e}: ${fi(t)}${n&&` (${n})`}`,fedDraw:(e,t)=>`${e}: кость из базара, ${fi(t)}`,fedStuck:(e,t)=>`${e}: три кости и ни одного хода, ${fi(t)}`,fedPass:e=>`${e}: пропуск хода`,fedTimeout:(e,t)=>`${e}: время вышло, ${fi(t)}`,fedOut:(e,t)=>`${e}: все кости на столе, ${fi(t)}`,fedBlocked:`Ходов больше нет ни у кого`,fedGoal:(e,t,n)=>`${e}: ${fi(t)}${n&&` (${n})`}, 400 набрано`,goalLine:e=>`${e}: первые 400 очков в партии`,carry:`Партия до 400 очков. Счёт сохраняется в следующем раунде`,next:`Дальше`,nextIn:e=>`Дальше (${e})`,toLobby:`В лобби`,playAgain:`Сыграть ещё`,youWon:`Вы победили!`,won:e=>`Победа: ${e}`,roundOver:e=>`Раунд ${e} окончен`,outLine:(e,t)=>`${e}: все кости на столе. Бонус ${fi(t)}`,blockedLine:`Ходов больше нет ни у кого. Каждый теряет сумму своих костей`,noTiles:`Костей не осталось`,costSolo:`Партия с ботом закончится.`,costHost:`Вы хост: партия закончится у всех игроков.`,costGuest:`Место останется за вами, пока партия идёт. Вернуться можно по тому же коду.`},n={game:`Triodomino`,lead:`Play a bot or your friends, 2-4 players`,solo:`Play vs bot`,friends:`or with friends`,yourName:`Your name`,accept:`Join room`,decline:`Not this room, go to menu`,create:`Create a room`,code:`CODE`,codeLabel:`Room code`,join:`Join`,rules:`How to play`,more:`More games`,reset:`Reset progress`,resetTitle:`Reset your progress?`,resetText:`Your player name will be erased and the game opens as if for the first time.`,resetYes:`Yes, reset`,language:`Language`,loading:`Loading the table…`,cancel:`Cancel`,copy:`Copy invite link`,copied:`Link copied`,timer:`Turn timer`,start:`Start`,starting:`The game is starting`,unready:`I'm not ready`,keep:`The game runs on your device. Keep this tab open, or the game ends for everyone.`,leaveRoom:`Leave the room`,toMenu:`Back to menu`,peek:`See the board`,unpeek:`Back to results`,lost:`Connection lost`,again:`Rejoin`,home:`Main menu`,leaveTitle:`Leave the game?`,stay:`Stay`,exit:`Leave`,fit:`Show the whole board`,sound:`Sound`,help:`Rules`,reaction:`Reaction`,draw:`Draw (−5)`,pass:`Pass`,poolEmpty:`no tiles left`,howTo:`How to play`,gotIt:`Got it`,book:[[`Goal.`,`Be the first to reach 400 points. Scores carry over between rounds, and the game ends as soon as someone gets there.`],[`Your turn.`,`Place a tile side to side so that the numbers match at every shared corner. You score the sum of its three corners.`],[`Deal.`,`Two players get 9 tiles each, three or four get 7. The highest triple goes first: +10, or +40 for 0-0-0.`],[`No move.`,`Draw up to three tiles, −5 each. The third one always fits if the pool has a tile that does. If not: another −10 and your turn ends.`],[`Bridge +40.`,`The tile touches the board with one side and the opposite corner.`],[`Hexagon +50.`,`The tile closes a ring of six. Two rings at once give +60, three give +70.`],[`End of round.`,`Play all your tiles to get 25 plus the sum of everyone else's tiles. If nobody can move, each player loses the sum of their own tiles.`],[`Time is up.`,`−10 and your turn ends.`],[`Board.`,`Drag to move it, pinch or scroll to zoom.`]],reasons:{"timed-out":`The host is not responding. They may have lost connection or closed the tab.`,"wrong-build":`You and the host have different versions of the game. Refresh the page and ask the host to do the same.`,"server-left":`The host left, so the game is over.`,ended:`The host ended the game.`,kicked:`The game is open as you in another tab or on another device.`,banned:`The host has blocked you from this room.`,full:`The table already has four players.`,closed:`The room is closed to new players.`,denied:`The host did not let you in.`,left:`You left the room.`,"in-progress":`The game has already started. Wait for the next one.`,"bad-id":`Could not join. Refresh the page and try again.`,open:`Could not create a room. Check your connection and try again.`,join:`Room not found. Check the code. The host may have closed the game.`,unknown:`Lost connection to the room.`,relay:`Lost connection to the room server, so the game is over. Create a new room.`,blocked:`Could not join. The host may have closed the game, or your network blocks the server. Try another network or a VPN.`,solo:`The game with the bot was interrupted. Start a new one.`,reloaded:`You were the host, so reloading the page ended the game. Create a new room.`},you:`You`,player:e=>`Player ${e}`,bot:e=>e?`Bot ${e}`:`Bot`,nowPlaying:e=>`It is ${e}'s turn`,noFit:`This tile does not fit anywhere right now`,needName:`Enter your name first`,codeLength:`A room code has 6 characters`,returning:`Rejoining the game…`,direct:`The server is not responding. Connecting to the host directly…`,entering:e=>`Joining room ${e}…`,creating:`Creating a room…`,dealing:`Dealing tiles…`,refused:`Your move was not accepted. Try again`,hostToast:`You are the host. Keep this tab open until the game ends`,emptySeat:`Empty seat`,addBot:`Add a bot`,removeBot:`Remove`,removeLabel:e=>`Remove ${e}`,hostTag:`host`,youTag:`you`,seconds:e=>e?`${e} s`:`Off`,secondsTitle:e=>e?`${e} seconds per turn`:`No time limit`,needPlayers:`Invite a friend or add a bot`,waitHost:`Waiting for the host to start`,ready:`Ready`,notReady:`Not ready`,readyOff:`cancel`,allReady:`Everyone is ready, you can start`,pressReady:`Press Ready when you can start`,waitReady:e=>`Not ready yet: ${e}`,stopped:e=>e?`Countdown stopped. Not ready: ${e}`:`Countdown stopped`,offline:`offline`,tiles:e=>`${e} ${e===1?`tile`:`tiles`}`,pool:e=>`pool: ${e}`,poolLeft:(e,t)=>`pool ${e}, ${t} more`,watching:e=>`You are watching. ${e}'s turn`,turnOf:e=>`${e}'s turn`,sending:`Sending your move…`,mustDraw:`No move, draw a tile`,mustPass:`No move, pass`,pickSpot:`Choose a spot on the board`,yourTurn:`Your turn`,pickTile:`Your turn: choose a tile`,triple:`triple`,bridge:`bridge`,hexagon:[`hexagon`,`two hexagons`,`three hexagons`],fedOpen:(e,t,n)=>`${e}: first move, ${fi(t)}${n&&` (${n})`}`,fedPlace:(e,t,n)=>`${e}: ${fi(t)}${n&&` (${n})`}`,fedDraw:(e,t)=>`${e}: drew a tile, ${fi(t)}`,fedStuck:(e,t)=>`${e}: three tiles and still no move, ${fi(t)}`,fedPass:e=>`${e}: passed`,fedTimeout:(e,t)=>`${e}: time is up, ${fi(t)}`,fedOut:(e,t)=>`${e}: played every tile, ${fi(t)}`,fedBlocked:`Nobody has a move left`,fedGoal:(e,t,n)=>`${e}: ${fi(t)}${n&&` (${n})`}, 400 reached`,goalLine:e=>`${e}: first to 400 points`,carry:`Playing to 400 points. Scores carry over to the next round`,next:`Next round`,nextIn:e=>`Next round (${e})`,toLobby:`Back to lobby`,playAgain:`Play again`,youWon:`You won!`,won:e=>`${e} won`,roundOver:e=>`Round ${e} is over`,outLine:(e,t)=>`${e}: played every tile. Bonus ${fi(t)}`,blockedLine:`Nobody has a move left. Each player loses the sum of their own tiles`,noTiles:`No tiles left`,costSolo:`Your game with the bot will end.`,costHost:`You are the host, so the game will end for everyone.`,costGuest:`Your seat stays yours while the game is on. Use the same code to come back.`},o={en:n,ru:t},s=`en`,c=n;function l(e){s=e,c=o[e]}function u(e){localStorage.setItem(a,e),l(e)}var d=()=>function(e,t){return e===`en`||e===`ru`?e:/^(ru|be|uk|kk)\b/i.test(t)?`ru`:`en`}(localStorage.getItem(a),navigator.language);function f(){let e=e=>c[e];document.documentElement.lang=s,document.title=c.game;for(let t of document.querySelectorAll(`[data-t]`))t.textContent=e(t.dataset.t);for(let t of document.querySelectorAll(`[data-label]`))t.setAttribute(`aria-label`,e(t.dataset.label)),t.tagName===`BUTTON`&&(t.title=e(t.dataset.label));for(let t of document.querySelectorAll(`[data-holder]`))t.placeholder=e(t.dataset.holder);for(let e of document.querySelectorAll(`[data-lang]`))e.setAttribute(`aria-pressed`,String(e.dataset.lang===s));document.querySelector(`.book`).replaceChildren(...c.book.map(([e,t])=>{let n=document.createElement(`li`),r=document.createElement(`b`);return r.textContent=e,n.append(r,` ${t}`),n}))}l(d()),f();var p=`modulepreload`,m={},h={},g=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},_=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return g(m,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?h[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:p,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete h[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(h[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},v=/^wss:\/\/purrtransport[a-z0-9-]*\.purrservers\.com:\d+\/?$/,y=2500,b=12e3,x=4e3,S=8,C=100,w=window.WebSocket,T=new Set,E=``,D=!1,O=!1,k=``,A=null,j=``,M=``,N={get path(){return k},get tried(){return O},get trail(){return j},onSwitch(e){T.add(e)},aim(e){E=e,k=``,O=!1,j=``},force(e=!0){D=e}};async function ee(e,t,n){let r={appId:`velsimir-triodomino`,password:`triodomino:${e}`,passive:t},i={nostr:()=>_(()=>import(`./dist-ATE-EkLc.js`),__vite__mapDeps([0,1]),import.meta.url),mqtt:()=>_(()=>import(`./dist-D2ltREaU.js`),__vite__mapDeps([2,1]),import.meta.url)},a=!1,o=[],s=[];return await Promise.allSettled(Object.entries(i).map(async([t,i])=>{let{joinRoom:c,getRelaySockets:l}=await i();if(a)return;let u=c(r,e);o.push(u),s.push(l),n(u,t)})),{reached:()=>s.map(e=>Object.values(e()).filter(e=>e.readyState===1).length),leave(){a=!0;for(let e of o)e.leave().catch(()=>{})}}}function te(e,t){let n=e.getPeers()[t]?.connection;if(!n)return null;let r=n.createDataChannel(`relay`,{negotiated:!0,id:C});return r.binaryType=`arraybuffer`,r}var ne=class extends EventTarget{url;static CONNECTING=0;static OPEN=1;static CLOSING=2;static CLOSED=3;CONNECTING=0;OPEN=1;CLOSING=2;CLOSED=3;readyState=0;binaryType=`blob`;protocol=``;extensions=``;onopen=null;onmessage=null;onerror=null;onclose=null;socket=null;meeting=null;wire=null;greeters=[];seen=`none`;dead={relay:!1,direct:!1};timers=[];asked=!1;constructor(e){super(),this.url=e,D?(this.dead.relay=!0,this.goDirect()):(this.goRelay(),this.timers.push(window.setTimeout(()=>this.goDirect(),y)))}get bufferedAmount(){return this.socket?.bufferedAmount??this.wire?.bufferedAmount??0}send(e){this.readyState===1&&(k===`direct`?this.wire?.send(e):this.socket?.send(e))}close(e,t){this.readyState>=2||this.finish(e??1e3,t??``,!0)}goRelay(){let e=new w(this.url);this.socket=e,e.binaryType=`arraybuffer`,e.onopen=()=>{this.readyState===0&&(this.win(`relay`),this.timers.push(window.setTimeout(()=>this.lost(`relay`,1006,``),x)))},e.onmessage=e=>{this.clear(),this.receive(e.data)},e.onclose=t=>{this.socket===e&&this.lost(`relay`,t.code,t.reason)}}async goDirect(){if(this.asked||this.readyState!==0)return;this.asked=!0,this.timers.push(window.setTimeout(()=>{this.readyState===0&&this.lost(`direct`,1006,``)},b)),O=!0;for(let e of T)e();let e=await ee(E,!1,(e,t)=>{e.onError(e=>{e.code===`peer-connect-failed`&&(this.seen=`nat`)}),e.onPeerJoin(({peerId:n})=>{this.seen=`peer`,this.greet(e,n,t)})});this.readyState>=2?e.leave():this.meeting=e}greet(e,t,n){let r=this.readyState===0?te(e,t):null;if(!r)return;let i=window.setInterval(()=>{r.readyState===`open`&&r.send(this.url)},200);this.greeters.push(i),r.onmessage=e=>{if(this.wire===r)return this.receive(e.data);this.readyState===0&&e.data===`ready`&&(this.wire=r,this.seen=n,r.onclose=()=>this.lost(`direct`,1006,``),this.win(`direct`))}}win(e){k=e,this.readyState=1,this.clear(),e===`direct`?this.dropRelay():this.dropDirect(),this.fire(`open`,new Event(`open`))}receive(e){if(this.readyState!==1)return;let t=e instanceof ArrayBuffer&&this.binaryType===`blob`?new Blob([e]):e;this.fire(`message`,new MessageEvent(`message`,{data:t}))}lost(e,t,n){this.readyState>=2||this.dead[e]||(this.readyState===1?k===e&&this.finish(t,n,!1):(this.dead[e]=!0,e===`relay`&&this.goDirect(),this.dead.relay&&this.dead.direct&&this.finish(t,n,!1)))}finish(e,t,n){this.readyState=3,this.clear(),this.dropRelay(e,t),this.dropDirect(),n||this.fire(`error`,new Event(`error`)),queueMicrotask(()=>this.fire(`close`,new CloseEvent(`close`,{code:e,reason:t,wasClean:n})))}dropRelay(e=1e3,t=``){let n=this.socket;this.socket=null,n&&(n.onopen=n.onmessage=n.onclose=null,e===1e3||e>=3e3&&e<=4999?n.close(e,t):n.close())}dropDirect(){this.asked&&(j=`P2P ${this.seen} ${this.meeting?.reached().join(`+`)??`0`}`);let e=this.wire;this.wire=null,e&&(e.onclose=null),e?.close(),this.meeting?.leave(),this.meeting=null}clear(){for(let e of this.timers)clearTimeout(e);this.timers=[];for(let e of this.greeters)clearInterval(e);this.greeters=[]}fire(e,t){this[`on${e}`]?.(t),this.dispatchEvent(t)}};window.WebSocket=new Proxy(w,{construct(e,t){let n=String(t[0]);return E&&v.test(n)?new ne(n):new e(...t)}});async function re(e){if(M===e)return;ie(),M=e;let t=0,n=await ee(e,!0,e=>{e.onPeerJoin(({peerId:n})=>{let r=t<S?te(e,n):null;r&&(t++,function(e,t){let n=null,r=``;e.onmessage=({data:t})=>{if(typeof t==`string`&&v.test(t)){if(r)return;r=t;let i=new w(t);n=i,i.binaryType=`arraybuffer`,i.onopen=()=>{e.readyState===`open`&&e.send(`ready`)},i.onmessage=t=>{e.readyState===`open`&&e.send(t.data)},i.onclose=()=>e.close()}else n?.readyState===1&&n.send(t)},e.onclose=()=>{n?.close(),t()}}(r,()=>t--))})});M===e?A=n.leave:n.leave()}function ie(){M=``,A?.(),A=null}var ae=`attached`,oe=1e3,se=1001,P=1002,F=1003,ce=1004,le=1005,ue=1006,de=1007,fe=1008,pe=1009,me=1010,he=1011,ge=1012,_e=1013,ve=1014,ye=1015,be=1016,xe=1017,Se=1018,Ce=1020,we=35902,Te=35899,Ee=1021,et=1022,tt=1023,nt=1026,rt=1027,it=1028,at=1029,ot=1030,st=1031,ct=1033,lt=33776,I=33777,ut=33778,dt=33779,ft=35840,L=35841,pt=35842,R=35843,z=36196,mt=37492,ht=37496,gt=37488,_t=37489,vt=37490,yt=37491,bt=37808,xt=37809,St=37810,Ct=37811,wt=37812,Tt=37813,Et=37814,en=37815,tn=37816,nn=37817,rn=37818,an=37819,on=37820,sn=37821,cn=36492,ln=36494,un=36495,dn=36283,fn=36284,pn=36285,mn=36286,hn=2300,gn=2301,_n=2302,vn=2303,yn=2400,bn=2401,xn=2402,Sn=3200,Cn=`srgb`,wn=`srgb-linear`,Tn=`linear`,En=`srgb`,er=7680,tr=35044,nr=35048,rr=2e3;function ir(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ar={};function or(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function sr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=sr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=sr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function cr(...e){let t=e.join(` `);t in ar||(ar[t]=!0,B(...e))}var lr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ur=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},dr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),fr=Math.PI/180,pr=180/Math.PI;function mr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(dr[e&255]+dr[e>>8&255]+dr[e>>16&255]+dr[e>>24&255]+`-`+dr[t&255]+dr[t>>8&255]+`-`+dr[t>>16&15|64]+dr[t>>24&255]+`-`+dr[n&63|128]+dr[n>>8&255]+`-`+dr[n>>16&255]+dr[n>>24&255]+dr[r&255]+dr[r>>8&255]+dr[r>>16&255]+dr[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function hr(e,t,n){return(1-n)*e+n*t}function gr(e){return 2**Math.floor(Math.log2(e))}function _r(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(br.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(br.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yr.copy(this).projectOnVector(e),this.sub(yr)}reflect(e){return this.sub(yr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yr=new W,br=new vr,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return cr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(xr.makeScale(e,t)),this}rotate(e){return cr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(xr.makeRotation(-e)),this}translate(e,t){return cr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(xr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xr=new G,Sr=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cr=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),wr=function(){let e={enabled:!0,workingColorSpace:wn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Tr(e.r),e.g=Tr(e.g),e.b=Tr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Er(e.r),e.g=Er(e.g),e.b=Er(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Tn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[wn]:{primaries:t,whitePoint:r,transfer:Tn,toXYZ:Sr,fromXYZ:Cr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:r,transfer:En,toXYZ:Sr,fromXYZ:Cr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),e}();function Tr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Er(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ei,ti=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ei===void 0&&(ei=ir(`canvas`)),ei.width=e.width,ei.height=e.height;let t=ei.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ei}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ir(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Tr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Tr(t[e]/255)*255):t[e]=Tr(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ni=0,ri=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ni++}),this.uuid=mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ii(r[t].image)):e.push(ii(r[t]))}else e=ii(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ii(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ti.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var ai=0,oi=new W,si=class e extends ur{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=se,i=se,a=ue,o=fe,s=tt,c=pe,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ai++}),this.uuid=mr(),this.name=``,this.source=new ri(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oi).x}get height(){return this.source.getSize(oi).y}get depth(){return this.source.getSize(oi).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oe:e.x-=Math.floor(e.x);break;case se:e.x=e.x<0?0:1;break;case P:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case oe:e.y-=Math.floor(e.y);break;case se:e.y=e.y<0?0:1;break;case P:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};si.DEFAULT_IMAGE=null,si.DEFAULT_MAPPING=300,si.DEFAULT_ANISOTROPY=1;var ci=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=H(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},li=class extends ur{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ci(0,0,e,t),this.scissorTest=!1,this.viewport=new ci(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new si({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ue,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ri(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ui=class extends li{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},di=class extends si{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=F,this.minFilter=F,this.wrapR=se,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},r=class extends si{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=F,this.minFilter=F,this.wrapR=se,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},pi=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/mi.setFromMatrixColumn(e,0).length(),i=1/mi.setFromMatrixColumn(e,1).length(),a=1/mi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gi,e,_i)}lookAt(e,t,n){let r=this.elements;return bi.subVectors(e,t),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),vi.crossVectors(n,bi),vi.lengthSq()===0&&(Math.abs(n.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),vi.crossVectors(n,bi)),vi.normalize(),yi.crossVectors(bi,vi),r[0]=vi.x,r[4]=yi.x,r[8]=bi.x,r[1]=vi.y,r[5]=yi.y,r[9]=bi.y,r[2]=vi.z,r[6]=yi.z,r[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=mi.set(r[0],r[1],r[2]).length(),o=mi.set(r[4],r[5],r[6]).length(),s=mi.set(r[8],r[9],r[10]).length();i<0&&(a=-a),hi.copy(this);let c=1/a,l=1/o,u=1/s;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=l,hi.elements[5]*=l,hi.elements[6]*=l,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,t.setFromRotationMatrix(hi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=rr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=rr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},mi=new W,hi=new pi,gi=new W(0,0,0),_i=new W(1,1,1),vi=new W,yi=new W,bi=new W,xi=new pi,Si=new vr,Ci=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Si.setFromEuler(this),this.setFromQuaternion(Si,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER=`XYZ`;var wi=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Ti=0,Ei=new W,ea=new vr,ta=new pi,na=new W,ra=new W,ia=new W,aa=new vr,oa=new W(1,0,0),sa=new W(0,1,0),ca=new W(0,0,1),la={type:`added`},ua={type:`removed`},da={type:`childadded`,child:null},fa={type:`childremoved`,child:null},pa=!0,ma=!0,ha=class e extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ti++}),this.uuid=mr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new Ci,r=new vr,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pi},normalMatrix:{value:new G}}),this.matrix=new pi,this.matrixWorld=new pi,this.matrixAutoUpdate=pa,this.matrixWorldAutoUpdate=ma,this.matrixWorldNeedsUpdate=!1,this.layers=new wi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ea.setFromAxisAngle(e,t),this.quaternion.multiply(ea),this}rotateOnWorldAxis(e,t){return ea.setFromAxisAngle(e,t),this.quaternion.premultiply(ea),this}rotateX(e){return this.rotateOnAxis(oa,e)}rotateY(e){return this.rotateOnAxis(sa,e)}rotateZ(e){return this.rotateOnAxis(ca,e)}translateOnAxis(e,t){return Ei.copy(e).applyQuaternion(this.quaternion),this.position.add(Ei.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oa,e)}translateY(e){return this.translateOnAxis(sa,e)}translateZ(e){return this.translateOnAxis(ca,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ta.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?na.copy(e):na.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ta.lookAt(ra,na,this.up):ta.lookAt(na,ra,this.up),this.quaternion.setFromRotationMatrix(ta),r&&(ta.extractRotation(r.matrixWorld),ea.setFromRotationMatrix(ta),this.quaternion.premultiply(ea.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(la),da.child=e,this.dispatchEvent(da),da.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ua),fa.child=e,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ta.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ta.multiply(e.parent.matrixWorld)),e.applyMatrix4(ta),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(la),da.child=e,this.dispatchEvent(da),da.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,ia),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,aa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return cr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),pa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){cr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),pa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return cr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ma}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){cr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ma=e}};ha.DEFAULT_UP=new W(0,1,0);var ga=class extends ha{constructor(){super(),this.isGroup=!0,this.type=`Group`}},_a={type:`move`},va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ga,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ga,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ga,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_a)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ga;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ya={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ba={h:0,s:0,l:0},xa={h:0,s:0,l:0};function Sa(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=wr.workingColorSpace){return this.r=e,this.g=t,this.b=n,wr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=wr.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Sa(i,r,e+1/3),this.g=Sa(i,r,e),this.b=Sa(i,r,e-1/3)}return wr.colorSpaceToWorking(this,r),this}setStyle(e,t=Cn){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let n=ya[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return wr.workingToColorSpace(Ca.copy(this),e),Math.round(H(Ca.r*255,0,255))*65536+Math.round(H(Ca.g*255,0,255))*256+Math.round(H(Ca.b*255,0,255))}getHexString(e=Cn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wr.workingColorSpace){wr.workingToColorSpace(Ca.copy(this),t);let n=Ca.r,r=Ca.g,i=Ca.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=wr.workingColorSpace){return wr.workingToColorSpace(Ca.copy(this),t),e.r=Ca.r,e.g=Ca.g,e.b=Ca.b,e}getStyle(e=Cn){wr.workingToColorSpace(Ca.copy(this),e);let t=Ca.r,n=Ca.g,r=Ca.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ba),this.setHSL(ba.h+e,ba.s+t,ba.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ba),e.getHSL(xa),ba.s===0&&(ba.h=xa.h),xa.s===0&&(xa.h=ba.h);let n=hr(ba.h,xa.h,t),r=hr(ba.s,xa.s,t),i=hr(ba.l,xa.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ca=new K;K.NAMES=ya;var wa=class extends ha{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ta=new W,Ea=new W,eo=new W,to=new W,no=new W,ro=new W,io=new W,ao=new W,oo=new W,so=new W,co=new ci,lo=new ci,uo=new ci,fo=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ta.subVectors(e,t),r.cross(Ta);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ta.subVectors(r,t),Ea.subVectors(n,t),eo.subVectors(e,t);let a=Ta.dot(Ta),o=Ta.dot(Ea),s=Ta.dot(eo),c=Ea.dot(Ea),l=Ea.dot(eo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,to)!==null&&to.x>=0&&to.y>=0&&to.x+to.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,to)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,to.x),s.addScaledVector(a,to.y),s.addScaledVector(o,to.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return co.setScalar(0),lo.setScalar(0),uo.setScalar(0),co.fromBufferAttribute(e,t),lo.fromBufferAttribute(e,n),uo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(co,i.x),a.addScaledVector(lo,i.y),a.addScaledVector(uo,i.z),a}static isFrontFacing(e,t,n,r){return Ta.subVectors(n,t),Ea.subVectors(e,t),Ta.cross(Ea).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ta.subVectors(this.c,this.b),Ea.subVectors(this.a,this.b),Ta.cross(Ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;no.subVectors(r,n),ro.subVectors(i,n),ao.subVectors(e,n);let s=no.dot(ao),c=ro.dot(ao);if(s<=0&&c<=0)return t.copy(n);oo.subVectors(e,r);let l=no.dot(oo),u=ro.dot(oo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(no,a);so.subVectors(e,i);let f=no.dot(so),p=ro.dot(so);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ro,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return io.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(io,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(no,a).addScaledVector(ro,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},po=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ho.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ho.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ho.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ho):ho.fromBufferAttribute(r,t),ho.applyMatrix4(e.matrixWorld),this.expandByPoint(ho);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ho),ho.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Co),wo.subVectors(this.max,Co),_o.subVectors(e.a,Co),vo.subVectors(e.b,Co),yo.subVectors(e.c,Co),!ts(es,_o,vo,yo,wo)))return!1;bo.subVectors(vo,_o),xo.subVectors(yo,vo),So.subVectors(_o,yo);let t=[0,-bo.z,bo.y,0,-xo.z,xo.y,0,-So.z,So.y,bo.z,0,-bo.x,xo.z,0,-xo.x,So.z,0,-So.x,-bo.y,bo.x,0,-xo.y,xo.x,0,-So.y,So.x,0];return ts(t,_o,vo,yo,wo)?(To.crossVectors(bo,xo),t=[To.x,To.y,To.z],ts(t,_o,vo,yo,wo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ho).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ho).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(mo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mo)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mo=[new W,new W,new W,new W,new W,new W,new W,new W],ho=new W,go=new po,_o=new W,vo=new W,yo=new W,bo=new W,xo=new W,So=new W,Co=new W,wo=new W,To=new W,Eo=new W,es=[1,0,0,0,1,0,0,0,1];function ts(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Eo.fromArray(e,a);let o=i.x*Math.abs(Eo.x)+i.y*Math.abs(Eo.y)+i.z*Math.abs(Eo.z),s=t.dot(Eo),c=n.dot(Eo),l=r.dot(Eo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ns=new W,rs=new U,is=0,as=class extends ur{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:is++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=tr,this.updateRanges=[],this.gpuType=ye,this.version=0,this._normalizationScale=e===void 0?void 0:_r(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.applyMatrix3(e),this.setXY(t,rs.x,rs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ns.fromBufferAttribute(this,t),ns.applyMatrix3(e),this.setXYZ(t,ns.x,ns.y,ns.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ns.fromBufferAttribute(this,t),ns.applyMatrix4(e),this.setXYZ(t,ns.x,ns.y,ns.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ns.fromBufferAttribute(this,t),ns.applyNormalMatrix(e),this.setXYZ(t,ns.x,ns.y,ns.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ns.fromBufferAttribute(this,t),ns.transformDirection(e),this.setXYZ(t,ns.x,ns.y,ns.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_r(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_r(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},os=class extends as{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ss=class extends as{constructor(e,t,n){super(new Uint32Array(e),t,n)}},cs=class extends as{constructor(e,t,n){super(new Float32Array(e),t,n)}},ls=new po,us=new W,ds=new W,fs=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ls.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;us.subVectors(e,this.center);let t=us.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(us,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ds.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(us.copy(e.center).add(ds)),this.expandByPoint(us.copy(e.center).sub(ds)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ps=0,ms=new pi,hs=new ha,gs=new W,_s=new po,vs=new po,ys=new W,bs=new W,xs=new W,Ss=class e extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ps++}),this.uuid=mr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ss:os)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ms.makeRotationFromQuaternion(e),this.applyMatrix4(ms),this}rotateX(e){return ms.makeRotationX(e),this.applyMatrix4(ms),this}rotateY(e){return ms.makeRotationY(e),this.applyMatrix4(ms),this}rotateZ(e){return ms.makeRotationZ(e),this.applyMatrix4(ms),this}translate(e,t,n){return ms.makeTranslation(e,t,n),this.applyMatrix4(ms),this}scale(e,t,n){return ms.makeScale(e,t,n),this.applyMatrix4(ms),this}lookAt(e){return hs.lookAt(e),hs.updateMatrix(),this.applyMatrix4(hs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new cs(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new po);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_s.setFromBufferAttribute(n),this.morphTargetsRelative?(bs.addVectors(this.boundingBox.min,_s.min),xs.addVectors(this.boundingBox.max,_s.max),this.boundingBox.expandByPoint(bs),this.boundingBox.expandByPoint(xs)):(this.boundingBox.expandByPoint(_s.min),this.boundingBox.expandByPoint(_s.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(_s.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vs.setFromBufferAttribute(n),this.morphTargetsRelative?(bs.addVectors(_s.min,vs.min),xs.addVectors(_s.max,vs.max),_s.expandByPoint(bs),_s.expandByPoint(xs)):(_s.expandByPoint(vs.min),_s.expandByPoint(vs.max))}_s.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ys.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ys));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ys.fromBufferAttribute(a,t),o&&(gs.fromBufferAttribute(e,t),ys.add(gs)),r=Math.max(r,n.distanceToSquared(ys))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new as(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new as(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ys.fromBufferAttribute(e,t),ys.normalize(),e.setXYZ(t,ys.x,ys.y,ys.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new as(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Cs=new W,ws=new W,Ts=new G,Es=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Cs.subVectors(n,t).cross(ws.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Cs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ts.getNormalMatrix(e),r=this.coplanarPoint(Cs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ec=0,tc=class extends ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ec++}),this.uuid=mr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Es().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},nc=new W,rc=new W,ic=new W,ac=new W,oc=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=nc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nc.copy(this.origin).addScaledVector(this.direction,t),nc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){rc.copy(e).add(t).multiplyScalar(.5),ic.copy(t).sub(e).normalize(),ac.copy(this.origin).sub(rc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ic),o=ac.dot(this.direction),s=-ac.dot(ic),c=ac.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(rc).addScaledVector(ic,d),f}intersectSphere(e,t){if(e.radius<0)return null;nc.subVectors(e.center,this.origin);let n=nc.dot(this.direction),r=nc.dot(nc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,nc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,ae=O-ee*A,oe=k-te*A,se=j-ee*N,P=M-te*N,F=se*oe-P*ae,ce=re*P-ie*se,le=ae*ie-oe*re;if(r){if(F<0||ce<0||le<0)return null}else if((F<0||ce<0||le<0)&&(F>0||ce>0||le>0))return null;let ue=F+ce+le;if(ue===0)return null;let de=ne*(F*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sc=class extends tc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cc=new pi,lc=new oc,uc=new fs,dc=new W,fc=new W,pc=new W,mc=new W,hc=new W,gc=new W,_c=new W,vc=new U,yc=new U,bc=new U,xc=new ci,Sc=new ci,Cc=new W,wc=new W,Tc=class extends ha{constructor(e=new Ss,t=new sc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Sc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(xc.fromBufferAttribute(a[e],t),o?Sc.addScaledVector(xc,r):Sc.addScaledVector(xc.sub(n),r))}n.add(Sc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(i),lc.copy(e.ray).recast(e.near),uc.containsPoint(lc.origin)===!1&&(lc.intersectSphere(uc,dc)===null||lc.origin.distanceToSquared(dc)>(e.far-e.near)**2)||(cc.copy(i).invert(),lc.copy(e.ray).applyMatrix4(cc),(n.boundingBox===null||lc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,lc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Ec(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Ec(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Ec(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Ec(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ec(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,fc),e.getVertexAttribute(`position`,c,pc),e.getVertexAttribute(`position`,l,mc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;wc.copy(s),wc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(wc);return c<n.near||c>n.far?null:{distance:c,point:wc.clone(),object:e}}(e,t,n,r,fc,pc,mc,Cc);if(u){let t=new W;fo.getBarycoord(Cc,fc,pc,mc,t),i&&(e.getVertexAttribute(`uv`,s,vc),e.getVertexAttribute(`uv`,c,yc),e.getVertexAttribute(`uv`,l,bc),u.uv=new U().addScaledVector(vc,t.x).addScaledVector(yc,t.y).addScaledVector(bc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,vc),e.getVertexAttribute(`uv1`,c,yc),e.getVertexAttribute(`uv1`,l,bc),u.uv1=new U().addScaledVector(vc,t.x).addScaledVector(yc,t.y).addScaledVector(bc,t.z)),o&&(e.getVertexAttribute(`normal`,s,hc),e.getVertexAttribute(`normal`,c,gc),e.getVertexAttribute(`normal`,l,_c),u.normal=new W().addScaledVector(hc,t.x).addScaledVector(gc,t.y).addScaledVector(_c,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new W,materialIndex:0};fo.getNormal(fc,pc,mc,n.normal),u.face=n,u.barycoord=t}return u}var el=new ci,tl=new ci,nl=new ci,rl=new ci,il=new ci,al=new W,ol=new fs,sl=new pi,cl=new oc,ll=class extends Tc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ae,this.bindMatrix=new pi,this.bindMatrixInverse=new pi,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new po),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,al),this.boundingBox.expandByPoint(al)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fs),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,al),this.boundingSphere.expandByPoint(al)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ol.copy(this.boundingSphere),ol.applyMatrix4(r),e.ray.intersectsSphere(ol)!==!1&&(sl.copy(r).invert(),cl.copy(e.ray).applyMatrix4(sl),this.boundingBox===null||cl.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,cl))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(il.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,il),n.x=il.x,n.y=il.y,n.z=il.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ci,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():B(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;tl.fromBufferAttribute(r.attributes.skinIndex,e),nl.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(el.copy(t),t.set(0,0,0,0)):(el.set(t.x,t.y,t.z,1),t.set(0,0,0)),el.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=nl.getComponent(e);if(r!==0){let i=tl.getComponent(e);rl.copy(el).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(rl,r)}}return t.isVector4&&(t.w=el.w),t.applyMatrix4(this.bindMatrixInverse)}},ul=class extends si{constructor(e=null,t=1,n=1,r,i,a,o,s,c=F,l=F,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dl=class extends as{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fl=new pi,pl=new pi,ml=[],hl=new po,gl=new pi,_l=new Tc,vl=new fs,yl=class extends Tc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,gl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new po),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fl),hl.copy(e.boundingBox).applyMatrix4(fl),this.boundingBox.union(hl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fl),vl.copy(e.boundingSphere).applyMatrix4(fl),this.boundingSphere.union(vl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(_l.geometry=this.geometry,_l.material=this.material,_l.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vl.copy(this.boundingSphere),vl.applyMatrix4(n),e.ray.intersectsSphere(vl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,fl),pl.multiplyMatrices(n,fl),_l.matrixWorld=pl,_l.raycast(e,ml);for(let e=0,n=ml.length;e<n;e++){let n=ml[e];n.instanceId=i,n.object=this,t.push(n)}ml.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ul(new Float32Array(r*this.count),r,this.count,it,ye));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bl=new fs,xl=new U(.5,.5),Sl=new W,Cl=class{constructor(e=new Es,t=new Es,n=new Es,r=new Es,i=new Es,a=new Es){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=rr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bl)}intersectsSprite(e){return bl.center.set(0,0,0),bl.radius=.7071067811865476+xl.distanceTo(e.center),bl.applyMatrix4(e.matrixWorld),this.intersectsSphere(bl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Sl.x=r.normal.x>0?e.max.x:e.min.x,Sl.y=r.normal.y>0?e.max.y:e.min.y,Sl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wl=new pi,Tl=class e{constructor(){this.coordinateSystem=rr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];wl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Cl),n[e].setFromProjectionMatrix(wl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Cl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},El=class extends si{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eu=class extends si{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},tu=class extends si{constructor(e,t,n=ve,r,i,a,o=F,s=F,c,l=nt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ri(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nu=class extends tu{constructor(e,t=ve,n=301,r,i,a=F,o=F,s,c=nt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ru=class extends si{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},iu=class e extends Ss{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new cs(c,3)),this.setAttribute(`normal`,new cs(l,3)),this.setAttribute(`uv`,new cs(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},au=class e extends Ss{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new cs(a,3)),this.setAttribute(`normal`,new cs(o,3)),this.setAttribute(`uv`,new cs(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ou=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new U:new W);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new pi;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(H(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(H(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},su=class extends ou{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cu=class extends su{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function lu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var uu=new W,du=new W,fu=new lu,pu=new lu,mu=new lu,hu=class extends ou{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(du.subVectors(n[0],n[1]).add(n[0]),s=du);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(uu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=uu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),fu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),pu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),mu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(fu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),pu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),mu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(fu.calc(o),pu.calc(o),mu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function _u(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function vu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var yu=class extends ou{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(vu(e,n.x,r.x,i.x,a.x),vu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bu=class extends ou{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(vu(e,n.x,r.x,i.x,a.x),vu(e,n.y,r.y,i.y,a.y),vu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xu=class extends ou{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Su=class extends ou{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cu=class extends ou{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2;return t.set(_u(e,n.x,r.x,i.x),_u(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wu=class extends ou{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2;return t.set(_u(e,n.x,r.x,i.x),_u(e,n.y,r.y,i.y),_u(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tu=class extends ou{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(gu(a,o.x,s.x,c.x,l.x),gu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},Eu=Object.freeze({__proto__:null,ArcCurve:cu,CatmullRomCurve3:hu,CubicBezierCurve:yu,CubicBezierCurve3:bu,EllipseCurve:su,LineCurve:xu,LineCurve3:Su,QuadraticBezierCurve:Cu,QuadraticBezierCurve3:wu,SplineCurve:Tu}),ed=class extends ou{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Eu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Eu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},td=class extends ed{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xu(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Cu(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new yu(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Tu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new su(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},nd=class extends td{constructor(e){super(e),this.uuid=mr(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new td().fromJSON(n))}return this}};function rd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=id(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=id(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(hd(o))}i.sort(dd);for(let e=0;e<i.length;e++)n=fd(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return od(a,o,n,s,c,l,0),o}function id(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Ed(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Ed(i/r|0,e[i],e[i+1],a);return a&&bd(a,a.next)&&(ef(a),a=a.next),a}function ad(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(bd(n,n.next)||yd(n.prev,n,n.next)===0)){if(ef(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function od(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=md(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?cd(e,r,i,a):sd(e))t.push(c.i,e.i,l.i),ef(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=ld(ad(e),t),od(e,t,n,r,i,a,2)):o===2&&ud(e,t,n,r,i,a):od(ad(e),t,n,r,i,a,1);break}}}function sd(e){let t=e.prev,n=e.next;if(yd(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&_d(r,o,i,s,a,c,p.x,p.y)&&yd(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function cd(e,t,n,r){let i=e.prev,a=e.next;if(yd(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=md(f,p,t,n,r),_=md(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&_d(o,l,s,u,c,d,v.x,v.y)&&yd(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&_d(o,l,s,u,c,d,y.x,y.y)&&yd(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&_d(o,l,s,u,c,d,v.x,v.y)&&yd(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&_d(o,l,s,u,c,d,y.x,y.y)&&yd(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ld(e,t){let n=e;do{let r=n.prev,i=n.next.next;!bd(r,i)&&xd(r,n,n.next,i)&&wd(r,i)&&wd(i,r)&&(t.push(r.i,n.i,i.i),ef(n),ef(n.next),n=e=i),n=n.next}while(n!==e);return ad(n)}function ud(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&vd(o,e)){let s=Td(o,e);o=ad(o,o.next),s=ad(s,s.next),od(o,t,n,r,i,a,0),od(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function dd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function fd(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(bd(e,n))return n;do{if(bd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&gd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);wd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&pd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=Td(n,e);return ad(r,r.next),ad(n,n.next)}function pd(e,t){return yd(e.prev,e,t.prev)<0&&yd(t.next,e,e.next)<0}function md(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function hd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function gd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function _d(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&gd(e,t,n,r,i,a,o,s)}function vd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&xd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(wd(e,t)&&wd(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(yd(e.prev,e,t.prev)||yd(e,t.prev,t))||bd(e,t)&&yd(e.prev,e,e.next)>0&&yd(t.prev,t,t.next)>0)}function yd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function bd(e,t){return e.x===t.x&&e.y===t.y}function xd(e,t,n,r){let i=Cd(yd(e,t,n)),a=Cd(yd(e,t,r)),o=Cd(yd(n,r,e)),s=Cd(yd(n,r,t));return!!(i!==a&&o!==s||i===0&&Sd(e,n,t)||a===0&&Sd(e,r,t)||o===0&&Sd(n,e,r)||s===0&&Sd(n,t,r))}function Sd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Cd(e){return e>0?1:e<0?-1:0}function wd(e,t){return yd(e.prev,e,e.next)<0?yd(e,t,e.next)>=0&&yd(e,e.prev,t)>=0:yd(e,t,e.prev)<0||yd(e,e.next,t)<0}function Td(e,t){let n=tf(e.i,e.x,e.y),r=tf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Ed(e,t,n,r){let i=tf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ef(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function tf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var nf=class{static triangulate(e,t,n=2){return rd(e,t,n)}},rf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];af(e),of(n,e);let a=e.length;t.forEach(af);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,of(n,t[e]);let o=nf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function af(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function of(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var sf=class e extends Ss{constructor(e=new nd([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new cs(r,3)),this.setAttribute(`uv`,new cs(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?cf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new W,b=new W,x=new W}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;rf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];rf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||V(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,ee=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),ee=ee.concat(N)}let te;if(p===0)te=rf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=rf.triangulateShape(e,t)}let ne=te.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ee[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ee[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ne;e++){let n=te[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ne;e++){let n=te[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=te[e];oe(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=te[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){P(e),P(t),P(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);F(o[0]),F(o[1]),F(o[2])}function se(e,t,i,a){P(e),P(t),P(a),P(t),P(i),P(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);F(s[0]),F(s[1]),F(s[3]),F(s[1]),F(s[2]),F(s[3])}function P(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function F(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Eu[i.type]().fromJSON(i)),new e(r,t.options)}},cf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}},lf=class e extends Ss{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new cs(p,3)),this.setAttribute(`normal`,new cs(m,3)),this.setAttribute(`uv`,new cs(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},uf=class e extends Ss{constructor(e=new nd([new U(0,.5),new U(-.5,-.5),new U(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new cs(r,3)),this.setAttribute(`normal`,new cs(i,3)),this.setAttribute(`uv`,new cs(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;rf.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];rf.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=rf.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function df(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(pf(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(pf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ff(e){let t={};for(let n=0;n<e.length;n++){let r=df(e[n]);for(let e in r)t[e]=r[e]}return t}function pf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function mf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:wr.workingColorSpace}var hf={clone:df,merge:ff},gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vf=class extends tc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gf,this.fragmentShader=_f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=df(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ci().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new pi().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yf=class extends vf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},bf=class extends tc{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xf=class extends bf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return H(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return cr(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){cr(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Sf=class extends tc{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cf=class extends tc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Sn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wf=class extends tc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ef(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ep=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},tp=class extends ep{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yn,endingEnd:yn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case bn:i=e,o=2*t-n;break;case xn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case bn:a=e,s=2*n-t;break;case xn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},np=class extends ep{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},rp=class extends ep{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ip=class extends ep{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=sp(n,t,g,y,r);i[p]=ap(x,o,_,b,m)}return i}};function ap(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function op(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function sp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ap(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=op(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var cp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Tf(t,this.TimeBufferType),this.values=Tf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tf(e.times,Array),values:Tf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ef(e.settings)&&(n.settings={inTangents:Tf(e.settings.inTangents,Array),outTangents:Tf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new np(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ip(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hn:t=this.InterpolantFactoryMethodDiscrete;break;case gn:t=this.InterpolantFactoryMethodLinear;break;case _n:t=this.InterpolantFactoryMethodSmooth;break;case vn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hn;case this.InterpolantFactoryMethodLinear:return gn;case this.InterpolantFactoryMethodSmooth:return _n;case this.InterpolantFactoryMethodBezier:return vn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ef(this.settings)&&(lp(this.settings.inTangents,e),lp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ef(this.settings)&&(up(this.settings.inTangents,e),up(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===_n,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ef(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function lp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function up(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}cp.prototype.ValueTypeName=``,cp.prototype.TimeBufferType=Float32Array,cp.prototype.ValueBufferType=Float32Array,cp.prototype.DefaultInterpolation=gn;var dp=class extends cp{constructor(e,t,n){super(e,t,n)}};dp.prototype.ValueTypeName=`bool`,dp.prototype.ValueBufferType=Array,dp.prototype.DefaultInterpolation=hn,dp.prototype.InterpolantFactoryMethodLinear=void 0,dp.prototype.InterpolantFactoryMethodSmooth=void 0;var fp=class extends cp{constructor(e,t,n,r){super(e,t,n,r)}};fp.prototype.ValueTypeName=`color`;var pp=class extends cp{constructor(e,t,n,r){super(e,t,n,r)}};pp.prototype.ValueTypeName=`number`;var mp=class extends ep{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)vr.slerpFlat(i,0,a,c-o,a,c,s);return i}},hp=class extends cp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new mp(this.times,this.values,this.getValueSize(),e)}};hp.prototype.ValueTypeName=`quaternion`,hp.prototype.InterpolantFactoryMethodSmooth=void 0;var gp=class extends cp{constructor(e,t,n){super(e,t,n)}};gp.prototype.ValueTypeName=`string`,gp.prototype.ValueBufferType=Array,gp.prototype.DefaultInterpolation=hn,gp.prototype.InterpolantFactoryMethodLinear=void 0,gp.prototype.InterpolantFactoryMethodSmooth=void 0;var _p=class extends cp{constructor(e,t,n,r){super(e,t,n,r)}};_p.prototype.ValueTypeName=`vector`;var vp=class extends ha{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},yp=new pi,bp=new W,xp=new W,Sp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=pe,this.map=null,this.mapPass=null,this.matrix=new pi,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cl,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new ci(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bp.setFromMatrixPosition(e.matrixWorld),t.position.copy(bp),xp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){yp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(yp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cp=new W,wp=new vr,Tp=new W,Ep=class extends ha{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new pi,this.projectionMatrix=new pi,this.projectionMatrixInverse=new pi,this.coordinateSystem=rr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cp,wp,Tp),Tp.x===1&&Tp.y===1&&Tp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cp,wp,Tp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Cp,wp,Tp),Tp.x===1&&Tp.y===1&&Tp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cp,wp,Tp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},em=new W,tm=new U,nm=new U,rm=class extends Ep{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){em.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(em.x,em.y).multiplyScalar(-e/em.z),em.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(em.x,em.y).multiplyScalar(-e/em.z)}getViewSize(e,t){return this.getViewBounds(e,tm,nm),t.subVectors(nm,tm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},im=class extends Sp{constructor(){super(new rm(90,1,.5,500)),this.isPointLightShadow=!0}},am=class extends vp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new im}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},om=class extends Ep{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sm=class extends Sp{constructor(){super(new om(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cm=class extends vp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ha.DEFAULT_UP),this.updateMatrix(),this.target=new ha,this.shadow=new sm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},lm=-90,um=1,dm=class extends ha{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new rm(lm,um,e,t);r.layers=this.layers,this.add(r);let i=new rm(lm,um,e,t);i.layers=this.layers,this.add(i);let a=new rm(lm,um,e,t);a.layers=this.layers,this.add(a);let o=new rm(lm,um,e,t);o.layers=this.layers,this.add(o);let s=new rm(lm,um,e,t);s.layers=this.layers,this.add(s);let c=new rm(lm,um,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fm=class extends rm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},pm=RegExp(`[\\[\\]\\.:\\/]`,`g`),mm=`[^\\[\\]\\.:\\/]`,hm=`((?:WC+[\\/:])*)`.replace(`WC`,mm),gm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,mm),_m=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,mm),vm=RegExp(`^`+hm+`([^\\[\\]:\\/]+)?`+gm+_m+`$`),ym=[`material`,`materials`,`bones`,`map`],bm=[`__proto__`,`constructor`,`prototype`],xm=class{constructor(e,t,n){let r=n||Sm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Sm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(pm,``)}static parseTrackName(e){let t=vm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ym.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(bm.includes(r)||bm.includes(n.objectIndex)||bm.includes(i)||bm.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Sm.Composite=xm,Sm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Sm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Sm.prototype.GetterByBindingType=[Sm.prototype._getValue_direct,Sm.prototype._getValue_array,Sm.prototype._getValue_arrayElement,Sm.prototype._getValue_toArray],Sm.prototype.SetterByBindingTypeAndVersioning=[[Sm.prototype._setValue_direct,Sm.prototype._setValue_direct_setNeedsUpdate,Sm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Sm.prototype._setValue_array,Sm.prototype._setValue_array_setNeedsUpdate,Sm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Sm.prototype._setValue_arrayElement,Sm.prototype._setValue_arrayElement_setNeedsUpdate,Sm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Sm.prototype._setValue_fromArray,Sm.prototype._setValue_fromArray_setNeedsUpdate,Sm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cm=new pi,wm=class{constructor(e,t,n=0,r=1/0){this.ray=new oc(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new wi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Cm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cm),this}intersectObject(e,t=!0,n=[]){return Em(e,this,n,t),n.sort(Tm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Em(e[r],this,n,t);return n.sort(Tm),n}};function Tm(e,t){return e.distance-t.distance}function Em(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Em(r[e],t,n,!0)}}function eh(e,t,n,r){let i=function(e){switch(e){case pe:case me:return{byteLength:1,components:1};case ge:case he:case be:return{byteLength:2,components:1};case xe:case Se:return{byteLength:2,components:4};case ve:case _e:case ye:return{byteLength:4,components:1};case we:case Te:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case Ee:return e*t;case it:case at:return e*t/i.components*i.byteLength;case ot:case st:return e*t*2/i.components*i.byteLength;case et:return e*t*3/i.components*i.byteLength;case tt:case ct:return e*t*4/i.components*i.byteLength;case lt:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ut:case dt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case L:case R:return Math.max(e,16)*Math.max(t,8)/4;case ft:case pt:return Math.max(e,8)*Math.max(t,8)/2;case z:case mt:case gt:case _t:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ht:case vt:case yt:case bt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case St:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ct:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case wt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Tt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Et:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case en:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case tn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case nn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case rn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case an:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case on:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case sn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case cn:case ln:case un:return Math.ceil(e/4)*Math.ceil(t/4)*16;case dn:case fn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case pn:case mn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function th(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function nh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},rh=class extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new El(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new iu(5,5,5),i=new vf({name:`CubemapFromEquirect`,uniforms:df(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Tc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ue),new dm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ih=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new dm(1,10,null),this._boxMesh=new Tc(new iu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ch(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ch(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ah(e,t,n){return new rh(e,{minFilter:fe,generateMipmaps:t,type:be,colorSpace:wn,depthBuffer:n})}function oh(e,t,n){return new vf({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function sh(e){return oh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ch(e){return oh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lh=256,uh=256,dh=512,fh=class{constructor(e){this._cubeMapGenerator=new ih(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(gr(6/i),16),lh),o=Math.min(2*a,uh),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ah(a,!1,!1),n.texture.minFilter=ue);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=oh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(gr(n),uh),dh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ah(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},ph={basic:{uniforms:ff([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:ff([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:ff([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:ff([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:ff([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:ff([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:ff([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:ff([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:ff([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:ff([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:ff([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:ff([J.common,J.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:ff([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};ph.physical={uniforms:ff([ph.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var mh={r:0,b:0,g:0},hh=new pi,gh=new G;gh.set(-1,0,0,0,1,0,0,0,1);function _h(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new fh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(mh,mf(e)),n.buffers.color.setClear(mh.r,mh.g,mh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Tc(new iu(1,1,1),new vf({name:`BackgroundCubeMaterial`,uniforms:df(ph.backgroundCube.uniforms),vertexShader:ph.backgroundCube.vertexShader,fragmentShader:ph.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(hh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gh),l.material.toneMapped=wr.getTransfer(i.colorSpace)!==En,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Tc(new lf(2,2),new vf({name:`BackgroundMaterial`,uniforms:df(ph.background.uniforms),vertexShader:ph.background.vertexShader,fragmentShader:ph.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=wr.getTransfer(i.colorSpace)!==En,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function vh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function yh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function bh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function xh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Es,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Sh=256,Ch=3,wh=20,Th=256,Eh=16,eg=3,tg=new W,ng=new K,rg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ih(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=tg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ng));let h=new dm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sh,gr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Sh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ah(e,!1,!1),n=Math.log2(e)-Ch;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ah(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=oh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Th}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=oh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Eh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Eh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-eg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Th*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=oh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wh}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ig(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new rg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new rg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new rh(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ag(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&cr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function og(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ss:os)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function sg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function cg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function lg(e,t,n){let r=new WeakMap,i=new ci;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new di(h,p,m,u);g.type=ye,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new U(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ug(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var dg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function fg(e,t,n,r,i,a){let o=new ui(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ss;u.setAttribute(`position`,new cs([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new cs([0,2,0,0,2,0],2));let d=new yf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Tc(u,d),p=new om(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ui(t,n,{type:be,depthBuffer:!1,stencilBuffer:!1}),c=new ui(t,n,{type:be,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new tu(t,n),a===!0&&(l.format=rt,l.type=Ce)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},wr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=dg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var pg=new si,mg=new tu(1,1),hg=new nu(1),gg=new di,_g=new r,vg=new El,yg=[],bg=[],xg=new Float32Array(16),Sg=new Float32Array(9),Cg=new Float32Array(4);function wg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=yg[i];if(a===void 0&&(a=new Float32Array(i),yg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Tg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Eg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function e_(e,t){let n=bg[t];n===void 0&&(n=new Int32Array(t),bg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function t_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function n_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Tg(n,t))return;e.uniform2fv(this.addr,t),Eg(n,t)}}function r_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Tg(n,t))return;e.uniform3fv(this.addr,t),Eg(n,t)}}function i_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Tg(n,t))return;e.uniform4fv(this.addr,t),Eg(n,t)}}function a_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Tg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Eg(n,t)}else{if(Tg(n,r))return;Cg.set(r),e.uniformMatrix2fv(this.addr,!1,Cg),Eg(n,r)}}function o_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Tg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Eg(n,t)}else{if(Tg(n,r))return;Sg.set(r),e.uniformMatrix3fv(this.addr,!1,Sg),Eg(n,r)}}function s_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Tg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Eg(n,t)}else{if(Tg(n,r))return;xg.set(r),e.uniformMatrix4fv(this.addr,!1,xg),Eg(n,r)}}function c_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function l_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Tg(n,t))return;e.uniform2iv(this.addr,t),Eg(n,t)}}function u_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Tg(n,t))return;e.uniform3iv(this.addr,t),Eg(n,t)}}function d_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Tg(n,t))return;e.uniform4iv(this.addr,t),Eg(n,t)}}function f_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function p_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Tg(n,t))return;e.uniform2uiv(this.addr,t),Eg(n,t)}}function m_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Tg(n,t))return;e.uniform3uiv(this.addr,t),Eg(n,t)}}function h_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Tg(n,t))return;e.uniform4uiv(this.addr,t),Eg(n,t)}}function g_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function __(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?g_(mg):pg,n.setTexture2D(t||a,i)}function v_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||_g,i)}function y_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?g_(hg):vg,n.setTextureCube(t||a,i)}function b_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||gg,i)}function x_(e,t){e.uniform1fv(this.addr,t)}function S_(e,t){let n=wg(t,this.size,2);e.uniform2fv(this.addr,n)}function C_(e,t){let n=wg(t,this.size,3);e.uniform3fv(this.addr,n)}function w_(e,t){let n=wg(t,this.size,4);e.uniform4fv(this.addr,n)}function T_(e,t){let n=wg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function E_(e,t){let n=wg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function e1(e,t){let n=wg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function t1(e,t){e.uniform1iv(this.addr,t)}function n1(e,t){e.uniform2iv(this.addr,t)}function r1(e,t){e.uniform3iv(this.addr,t)}function i1(e,t){e.uniform4iv(this.addr,t)}function a1(e,t){e.uniform1uiv(this.addr,t)}function o1(e,t){e.uniform2uiv(this.addr,t)}function s1(e,t){e.uniform3uiv(this.addr,t)}function c1(e,t){e.uniform4uiv(this.addr,t)}function l1(e,t,n){let r=this.cache,i=t.length,a=e_(n,i),o;Tg(r,a)||(e.uniform1iv(this.addr,a),Eg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?g_(mg):pg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function u1(e,t,n){let r=this.cache,i=t.length,a=e_(n,i);Tg(r,a)||(e.uniform1iv(this.addr,a),Eg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||_g,a[e])}function d1(e,t,n){let r=this.cache,i=t.length,a=e_(n,i),o;Tg(r,a)||(e.uniform1iv(this.addr,a),Eg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?g_(hg):vg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function f1(e,t,n){let r=this.cache,i=t.length,a=e_(n,i);Tg(r,a)||(e.uniform1iv(this.addr,a),Eg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||gg,a[e])}var p1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return t_;case 35664:return n_;case 35665:return r_;case 35666:return i_;case 35674:return a_;case 35675:return o_;case 35676:return s_;case 5124:case 35670:return c_;case 35667:case 35671:return l_;case 35668:case 35672:return u_;case 35669:case 35673:return d_;case 5125:return f_;case 36294:return p_;case 36295:return m_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return b_}}(t.type)}},m1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return x_;case 35664:return S_;case 35665:return C_;case 35666:return w_;case 35674:return T_;case 35675:return E_;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return r1;case 35669:case 35673:return i1;case 5125:return a1;case 36294:return o1;case 36295:return s1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return d1;case 36289:case 36303:case 36311:case 36292:return f1}}(t.type)}},h1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},g1=/(\w+)(\])?(\[|\.)?/g;function _1(e,t){e.seq.push(t),e.map[t.id]=t}function v1(e,t,n){let r=e.name,i=r.length;for(g1.lastIndex=0;;){let a=g1.exec(r),o=g1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_1(n,l===void 0?new p1(s,e,t):new m1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new h1(s),_1(n,e)),n=e}}}var y1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);v1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function b1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var x1=37297,S1=0,C1=new G;function w1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var T1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},E1=new W;function e0(e){return e!==``}function t0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function n0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r0=/^[ \t]*#include +<([\w\d./]+)>/gm;function i0(e){return e.replace(r0,a0)}function a0(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return i0(n)}var o0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s0(e){return e.replace(o0,c0)}function c0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function l0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var u0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},d0={302:`ENVMAP_MODE_REFRACTION`},f0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function p0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return u0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:d0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:f0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(e0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(e0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(e0).join(`
`)).length>0&&(g+=`
`)):(h=[l0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(e0).join(`
`),g=[l0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=T1[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=function(e){wr._getMatrix(C1,wr.workingColorSpace,e);let t=`mat3( ${C1.elements.map(e=>e.toFixed(4))} )`;switch(wr.getTransfer(e)){case Tn:return[t,`LinearTransferOETF`];case En:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(wr.getLuminanceCoefficients(E1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${E1.x.toFixed(4)}, ${E1.y.toFixed(4)}, ${E1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(e0).join(`
`)),o=i0(o),o=t0(o,n),o=n0(o,n),s=i0(s),s=t0(s,n),s=n0(s,n),o=s0(o),s=s0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=b1(i,i.VERTEX_SHADER,v),x=b1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=w1(i,b,`vertex`),n=w1(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new y1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,x1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=S1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var m0=0,h0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new g0(e),t.set(e,n)),n}},g0=class{constructor(e){this.id=m0++,this.code=e,this.usedTimes=0}};function _0(e,t,n,r,i,a){let o=new wi,s=new h0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ph[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,P=!!i.normalMap,F=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,I=!!i.extensions,ut=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:wr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?dt.length-1:null,envMapSize:ie?dt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:P,displacementMap:F,emissiveMap:ce,normalMapObjectSpace:P&&i.normalMapType===1,normalMapTangentSpace:P&&i.normalMapType===0,packedNormalMap:P&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:P&&p(i.normalMap.channel),displacementMapUv:F&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:st&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(P||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||st),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&P===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&wr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&wr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:I&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(I&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ph[t];n=hf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new p0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function v0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function y0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function b0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function x0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||y0),r.length>1&&r.sort(t||b0),i.length>1&&i.sort(t||b0)}}}function S0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new x0,e.set(t,[i])):n>=r.length?(i=new x0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function C0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new K};break;case`SpotLight`:n={position:new W,direction:new W,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}var w0=0;function T0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function E0(e){let t=new C0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,a=new pi,o=new pi;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(T0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=w0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function ev(e){let t=new E0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function tv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ev(e),t.set(n,[a])):r>=i.length?(a=new ev(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,iv=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],av=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],ov=new pi,sv=new W,cv=new W;function lv(e,t,n){let r=new Cl,i=new U,a=new U,o=new ci,s=new Cf,c=new wf,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new vf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:nv,fragmentShader:rv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ss;m.setAttribute(`position`,new as(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Tc(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ui(i.x,i.y,{format:ot,type:be,minFilter:ue,magFilter:ue,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new tu(i.x,i.y,ye),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=nt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=F,d.map.depthTexture.magFilter=F}else l.isPointLight?(d.map=new rh(i.x),d.map.depthTexture=new nu(i.x,ve)):(d.map=new ui(i.x,i.y),d.map.depthTexture=new tu(i.x,i.y,ve)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=nt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ue,d.map.depthTexture.magFilter=ue):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=F,d.map.depthTexture.magFilter=F);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),sv.setFromMatrixPosition(l.matrixWorld),e.position.copy(sv),cv.copy(e.position),cv.add(iv[t]),e.up.copy(av[t]),e.lookAt(cv),e.updateMatrixWorld(),n.makeTranslation(-sv.x,-sv.y,-sv.z),ov.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ov,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ui(i.x,i.y,{format:ot,type:be}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function uv(e,t){let n=new function(){let t=!1,n=new ci,r=null,i=new ci(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):P(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=lr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):P(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new ci().fromArray(te),ie=new ci().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),se(e.CULL_FACE),le(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function P(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let F={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};F[103]=e.MIN,F[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(P(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(F[n],F[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?P(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):P(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:P,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?P(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):P(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?se(e.SCISSOR_TEST):P(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function dv(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ir(`canvas`)}function v(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Tn:wr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ae(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=wr.getPrimaries(wr.workingColorSpace),r=o.colorSpace===``?null:wr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Se(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ie(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===rt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let te={[oe]:e.REPEAT,[se]:e.CLAMP_TO_EDGE,[P]:e.MIRRORED_REPEAT},ne={[F]:e.NEAREST,[ce]:e.NEAREST_MIPMAP_NEAREST,[le]:e.NEAREST_MIPMAP_LINEAR,[ue]:e.LINEAR,[de]:e.LINEAR_MIPMAP_NEAREST,[fe]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&cr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=F,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ce:F),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=wr.getPrimaries(wr.workingColorSpace),r=o.colorSpace===``?null:wr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=Se(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===rt,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=eh(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=eh(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=Ce(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,be(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=be(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(i.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(wr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&xe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),he(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function fv(e,t){return{convert:function(n,r=``){let i,a=wr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ru(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vf({vertexShader:pv,fragmentShader:mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tc(new lf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gv=class extends ur{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new hv,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new rm;T.viewport=new ci;let E=new rm;E.viewport=new ci;let D=[T,E],O=new fm,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new va,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new va,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new va,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?rt:nt,a=_.stencil?Ce:ve);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ui(d.textureWidth,d.textureHeight,{format:tt,type:pe,depthTexture:new tu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ui(f.framebufferWidth,f.framebufferHeight,{format:tt,type:pe,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new th;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new rm,o.layers.enable(n),o.viewport=new ci,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ru,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},_v=new pi,vv=new G;vv.set(-1,0,0,0,1,0,0,0,1);function yv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(vv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,mf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function bv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sv=null,Cv=class{constructor(e={}){let{canvas:t=function(){let e=ir(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=pe}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ct,st,at]),g=new Set([pe,ve,ge,Ce,xe,Se]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Cn;let j=0,M=0,N=null,ee=-1,te=null,ne=new ci,re=new ci,ie=null,ae=new K(0),oe=0,P=t.width,F=t.height,ce=1,le=null,de=null,me=new ci(0,0,P,F),he=new ci(0,0,P,F),_e=!1,ye=new Cl,we=new Tl,Te=!1,Ee=!1,et=new pi,tt=new W,nt=new ci,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function lt(){return N===null?ce:1}let I=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,L,pt,R,z,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,sn,!1),t.addEventListener(`webglcontextrestored`,cn,!1),t.addEventListener(`webglcontextcreationerror`,ln,!1),I===null){let t=`webgl2`;if((I=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}an()}catch(e){throw t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,ln,!1),V(`WebGLRenderer: `+e.message),e}function an(){dt=new ag(I),dt.init(),tn=new fv(I,dt),ft=new bh(I,dt,e,tn),L=new uv(I,dt),ft.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),pt=new cg(I),R=new v0,z=new dv(I,dt,L,R,ft,tn,pt),mt=new ig(T),ht=new nh(I),nn=new vh(I,ht),gt=new og(I,ht,pt,nn),_t=new ug(I,gt,ht,nn,pt),Tt=new lg(I,ft,z),St=new xh(R),vt=new _0(T,mt,dt,ft,nn,St),yt=new yv(T,R),bt=new S0,xt=new tv(dt),wt=new _h(T,mt,L,_t,p,s),Ct=new lv(T,_t,ft),rn=new bv(I,pt,ft,L),Et=new yh(I,dt,pt),en=new sg(I,dt,pt),pt.programs=vt.programs,T.capabilities=ft,T.extensions=dt,T.properties=R,T.renderLists=bt,T.shadowMap=Ct,T.state=L,T.info=pt}m!==1009&&(w=new fg(m,t.width,t.height,o,r,i));let on=new gv(T,I);function sn(e){e.preventDefault(),or(`WebGLRenderer: Context Lost.`),E=!0}function cn(){or(`WebGLRenderer: Context Restored.`),E=!1;let e=pt.autoReset,t=Ct.enabled,n=Ct.autoUpdate,r=Ct.needsUpdate,i=Ct.type;an(),pt.autoReset=e,Ct.enabled=t,Ct.autoUpdate=n,Ct.needsUpdate=r,Ct.type=i}function ln(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function un(e){let t=e.target;t.removeEventListener(`dispose`,un),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&vt.releaseShaderCache(e)})(e),R.remove(e)}(t)}function dn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),Te===!0&&St.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Sn(e,t,r),e.side=0,e.needsUpdate=!0,Sn(e,t,r),e.side=2):Sn(e,t,r)}this.xr=on,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&e!==ce&&(ce=e,this.setSize(P,F,!1))},this.getSize=function(e){return e.set(P,F)},this.setSize=function(e,n,r=!0){on.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(P=e,F=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(P*ce,F*ce).floor()},this.setDrawingBufferSize=function(e,n,r){P=e,F=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(me)},this.setViewport=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),L.viewport(ne.copy(me).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(he)},this.setScissor=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),L.scissor(re.copy(he).multiplyScalar(lt()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(e){L.setScissorTest(_e=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=wt.getClearColor(),r=wt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,ln,!1),w!==null&&w.dispose(),wt.dispose(),bt.dispose(),xt.dispose(),z.dispose(),R.dispose(),mt.dispose(),_t.dispose(),gt.dispose(),nn.dispose(),rn.dispose(),vt.dispose(),on.dispose(),on.removeEventListener(`sessionstart`,pn),on.removeEventListener(`sessionend`,mn),hn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=rt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=rt),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:wr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=mt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(Te===!0&&(Ee===!0||e!==te)){let t=e===te&&r.id===ee;St.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==St.numPlanes||v.numIntersection!==St.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):Sn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||te!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,tt.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,z),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,z),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,z),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,z)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,z),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,z),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Tt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(Sv===null&&(Sv=new ul(xv,16,16,ot,be),Sv.name=`DFG_LUT`,Sv.minFilter=ue,Sv.magFilter=ue,Sv.wrapS=se,Sv.wrapT=se,Sv.generateMipmaps=!1,Sv.needsUpdate=!0),Sv)),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&yt.refreshFogUniforms(j,a),yt.refreshMaterialUniforms(j,r,ce,F,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}y1.upload(I,wn(v),j,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(y1.upload(I,wn(v),j,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rn.update(n,w),rn.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=gt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nn.setup(i,r,s,n,c);let h,g=Et;if(c!==null&&(h=ht.get(c),(g=en).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*lt()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*lt()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ht.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=xt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),Ee=this.localClippingEnabled,(Te=St.init(this.clippingPlanes,Ee))===!0&&St.setGlobalState(this.clippingPlanes,t),D!==null&&Ct.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dn(o,n,t,e),r.add(o)}else dn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let fn=null;function pn(){hn.stop()}function mn(){hn.start()}let hn=new th;function gn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&nt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(et);let i=_t.update(e),a=e.material;a.visible&&b.push(e,i,a,n,nt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),nt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),nt.copy(e.boundingSphere.center)),nt.applyMatrix4(e.matrixWorld).applyMatrix4(et)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,nt.z,s,t)}}else a.visible&&b.push(e,i,a,n,nt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gn(i[e],t,n,r)}function _n(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),Te===!0&&St.setGlobalState(T.clippingPlanes,n),r&&L.viewport(ne.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ui(1,1,{generateMipmaps:!0,type:e?be:pe,minFilter:fe,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wr.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),it&&wt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),Te===!0&&St.setGlobalState(T.clippingPlanes,r),yn(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function xn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Sn(e,t,n){t.isScene!==!0&&(t=rt);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=mt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,un),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=vt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=St.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=y1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function En(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}hn.setAnimationLoop(function(e){fn&&fn(e)}),typeof self<`u`&&hn.setContext(self),this.setAnimationLoop=function(e){fn=e,on.setAnimationLoop(e),e===null?hn.stop():hn.start()},on.addEventListener(`sessionstart`,pn),on.addEventListener(`sessionend`,mn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=on.enabled===!0&&on.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),on.enabled===!0&&on.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(on.cameraAutoUpdate===!0&&on.updateCamera(t),t=on.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=xt.get(e,C.length),x.init(t),x.state.textureUnits=z.getTextureUnits(),C.push(x),et.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):ye.setFromProjectionMatrix(et,rr,t.reversedDepth),Ee=this.localClippingEnabled,Te=St.init(this.clippingPlanes,Ee),b=bt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,on.enabled===!0&&on.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&gn(e,t,-1/0,T.sortObjects)}gn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(le,de),(it=on.enabled===!1||on.isPresenting===!1||on.hasDepthSensing()===!1)&&wt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&St.beginShadows();let i=x.state.shadowsArray;if(Ct.render(i,e,t),Te===!0&&St.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);it&&wt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_n(b,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),it&&wt.render(e),_n(b,e,t)}N!==null&&M===0&&(z.updateMultisampleRenderTarget(N),z.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),nn.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],z.setTextureUnits(x.state.textureUnits),Te===!0&&St.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,L.viewport(ne),L.scissor(re),L.setScissorTest(ie),ee=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(me).multiplyScalar(ce).round(),re.copy(he).multiplyScalar(ce).round(),ie=_e;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(ne),L.scissor(re),L.setScissorTest(ie),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=R.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,tn.convert(c),tn.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=En(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,tn.convert(u),tn.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=tn.convert(t.format),_=tn.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,L.reset(),nn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return rr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wr._getDrawingBufferColorSpace(e),t.unpackColorSpace=wr._getUnpackColorSpace()}},Y=class extends Error{code;at;trace;reason;output;constructor(e,t,n){super(`${e}: ${t}`,n?.cause===void 0?void 0:{cause:n.cause}),this.name=`PurrError`,this.code=e,n?.at&&(this.at=n.at),n?.trace&&(this.trace=n.trace),n?.reason!==void 0&&(this.reason=n.reason),n?.output&&(this.output=n.output)}};function wv(e){if(e===null)return`null`;if(e===void 0)return`undefined`;if(typeof e==`string`)return e.length>40?`a string`:JSON.stringify(e);if(typeof e==`function`)return`a function${e.name?` (${e.name})`:``}`;if(typeof e==`object`){let t=e.constructor?.name;return t&&t!==`Object`?`${/^[AEIOU]/.test(t)?`an`:`a`} ${t}`:`an object`}return String(e)}function X(e,t=`Call it in a @simulate, @on or @command method.`){return new Y(`PWB0015`,`${e} only works in simulated code. ${t}`)}var Tv=new Float32Array(1),Ev=new Int32Array(Tv.buffer),ey=(e,t)=>e<<t|e>>>32-t;function ty(...e){let t=e.map(e=>(Tv[0]=e+0,e===e?Ev[0]:-4194304)),n;if(t.length===4){let e=(e,n)=>Math.imul(ey(e+Math.imul(t[n],0x85ebca77)|0,13),0x9e3779b1);n=ey(e(4901258280,0),1)+ey(e(0x85ebca77,1),7)+ey(e(0,2),12)+ey(e(-0x9e3779b1,3),18)+16|0}else{n=374761393+t.length*4|0;for(let e of t)n=Math.imul(ey(n+Math.imul(e,0xc2b2ae3d)|0,17),668265263)}return n=Math.imul(n^n>>>15,0x85ebca77),((n=Math.imul(n^n>>>13,0xc2b2ae3d))^n>>>16)&0x7fffffff}var ny=class e{static zero=new e(0,0);static one=new e(1,1);x;y;constructor(e=0,t=0){this.x=e,this.y=t,Object.freeze(this)}add(t){return new e(this.x+t.x,this.y+t.y)}sub(t){return new e(this.x-t.x,this.y-t.y)}mul(t){return new e(this.x*t.x,this.y*t.y)}scale(t){return new e(this.x*t,this.y*t)}div(t){return new e(this.x/t,this.y/t)}neg(){return new e(-this.x,-this.y)}dot(e){return this.x*e.x+this.y*e.y}length(){return Math.sqrt(this.dot(this))}lengthSq(){return this.dot(this)}distance(e){return this.sub(e).length()}normalized(){let t=this.dot(this);return t<=11754943508222875e-54||t!==t?e.zero:this.scale(1/Math.sqrt(t))}lerp(t,n){return new e(this.x+(t.x-this.x)*n,this.y+(t.y-this.y)*n)}hash(){return ty(this.x,this.y)}equals(e){return this.x===e.x&&this.y===e.y}toString(){return`(${this.x}, ${this.y})`}},Z=class e{static zero=new e(0,0,0);static one=new e(1,1,1);static up=new e(0,1,0);static down=new e(0,-1,0);static right=new e(1,0,0);static left=new e(-1,0,0);static forward=new e(0,0,1);static back=new e(0,0,-1);x;y;z;constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n,Object.freeze(this)}add(t){return new e(this.x+t.x,this.y+t.y,this.z+t.z)}sub(t){return new e(this.x-t.x,this.y-t.y,this.z-t.z)}mul(t){return new e(this.x*t.x,this.y*t.y,this.z*t.z)}scale(t){return new e(this.x*t,this.y*t,this.z*t)}div(t){return new e(this.x/t,this.y/t,this.z/t)}neg(){return new e(-this.x,-this.y,-this.z)}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}cross(t){return new e(this.y*t.z-this.z*t.y,this.z*t.x-this.x*t.z,this.x*t.y-this.y*t.x)}length(){return Math.sqrt(this.dot(this))}lengthSq(){return this.dot(this)}distance(e){return this.sub(e).length()}normalized(){let t=this.dot(this);return t<=11754943508222875e-54||t!==t?e.zero:this.scale(1/Math.sqrt(t))}lerp(t,n){return new e(this.x+(t.x-this.x)*n,this.y+(t.y-this.y)*n,this.z+(t.z-this.z)*n)}moveTowards(e,t){let n=e.sub(this),r=n.length();return r<=t||r===0?e:this.add(n.scale(t/r))}hash(){return ty(this.x,this.y,this.z)}equals(e){return this.x===e.x&&this.y===e.y&&this.z===e.z}toString(){return`(${this.x}, ${this.y}, ${this.z})`}},ry=class e{static identity=new e(0,0,0,1);x;y;z;w;constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r,Object.freeze(this)}static axisAngle(t,n){let r=t.normalized(),i=Math.sin(n/2);return new e(r.x*i,r.y*i,r.z*i,Math.cos(n/2))}static euler(t,n,r){return e.axisAngle(Z.up,n).mul(e.axisAngle(Z.right,t)).mul(e.axisAngle(Z.forward,r))}static lookRotation(t,n=Z.up){let r=t.normalized();if(r.lengthSq()===0)return e.identity;let i=n.cross(r);i.length()<1e-5&&(i=Math.abs(r.y)<.9?Z.up.cross(r):Z.right.cross(r)),i=i.normalized();let a=r.cross(i),o=i.x,s=a.x,c=r.x,l=i.y,u=a.y,d=r.y,f=i.z,p=a.z,m=r.z,h=o+u+m;if(h>0){let t=Math.sqrt(h+1)*2;return new e((p-d)/t,(c-f)/t,(l-s)/t,t/4)}if(o>u&&o>m){let t=Math.sqrt(1+o-u-m)*2;return new e(t/4,(s+l)/t,(c+f)/t,(p-d)/t)}if(u>m){let t=Math.sqrt(1+u-o-m)*2;return new e((s+l)/t,t/4,(d+p)/t,(c-f)/t)}let g=Math.sqrt(1+m-o-u)*2;return new e((c+f)/g,(d+p)/g,g/4,(l-s)/g)}mul(t){return new e(this.w*t.x+this.x*t.w+this.y*t.z-this.z*t.y,this.w*t.y-this.x*t.z+this.y*t.w+this.z*t.x,this.w*t.z+this.x*t.y-this.y*t.x+this.z*t.w,this.w*t.w-this.x*t.x-this.y*t.y-this.z*t.z)}rotate(e){let t=new Z(this.x,this.y,this.z).cross(e).scale(2);return e.add(t.scale(this.w)).add(new Z(this.x,this.y,this.z).cross(t))}inverse(){let t=this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w;return t===0?e.identity:new e(-this.x/t,-this.y/t,-this.z/t,this.w/t)}forward(){return this.rotate(Z.forward)}hash(){return ty(this.x,this.y,this.z,this.w)}equals(e){return this.x===e.x&&this.y===e.y&&this.z===e.z&&this.w===e.w}toString(){return`(${this.x}, ${this.y}, ${this.z}, ${this.w})`}};Object.freeze({send(e,t){throw Ey(`Match.send(...)`)},get deltaTime(){throw Ey(`Match.deltaTime`,`Read it in a simulated method.`)},get fixedDeltaTime(){throw Ey(`Match.fixedDeltaTime`,`Read it in a simulated method.`)},get time(){throw Ey(`Match.time`,`Read it in a simulated method.`)},get fixedTime(){throw Ey(`Match.fixedTime`,`Read it in a simulated method.`)},get unscaledDeltaTime(){throw Ey(`Match.unscaledDeltaTime`,`Read it in a simulated method.`)},get unscaledTime(){throw Ey(`Match.unscaledTime`,`Read it in a simulated method.`)},get timeScale(){throw Ey(`Match.timeScale`,`Read it in a simulated method.`)},set timeScale(e){throw Ey(`Match.timeScale`,`Set it in a simulated method.`)},get tick(){throw Ey(`Match.tick`,`Read it in a simulated method.`)},get dt(){throw Ey(`Match.dt`,`Read it in a simulated method.`)},get t(){throw Ey(`Match.t`,`Read it in a simulated method.`)},wait(e){throw Ey(`Match.wait(...)`,`Await it in an async simulated method.`)},nextTick(){throw Ey(`Match.nextTick()`,`Await it in an async simulated method.`)},finish(){throw Ey(`Match.finish()`,`Call it in a simulated method.`)}});var iy;{let e=iy||={};class t{}e.Started=t;class n{}e.EarlySpawned=n;class r{}e.Spawned=r;class i{}e.Destroyed=i;class a{}e.PlayerJoined=a;class o{}e.PlayerLeft=o;class s{}e.Shown=s;class c{}e.Hidden=c}var ay=class{},oy;{let e=oy||={};e.start=function(e,t,...n){let r=typeof e==`function`?e[ly]:void 0;if(!r)throw new Y(`PWB0013`,`Workers.start's first value must be a class's @worker method, as in Workers.start(Terrain.buildHeights, { priority: "urgent" }, seed, 32), not ${wv(e)}. A @worker is a \`static async\` method of a class that extends Simulated, in a project built with purr() of @purrnet/vite.`);if(typeof t!=`object`||!t)throw new Y(`PWB0013`,`Workers.start's second value must be its options, { priority: "urgent" } or {}, not ${wv(t)}. The worker's own values come after it: Workers.start(worker, {}, ...values).`);return new fy(r,n,t.priority===void 0?-1:cy(t.priority,`Workers.start's priority`))}}var sy=[`normal`,`urgent`,`background`];function cy(e,t){let n=sy.indexOf(e);if(n<0)throw new Y(`PWB0013`,`${t} must be "normal", "urgent" or "background", not ${wv(e)}`);return n}var ly=Symbol(`purr.beginWork`),uy=null;function dy(e,t,n,r){if(e.serial!==t||!e.pending)return n(r);let i=null;queueMicrotask(()=>{i=uy,uy=e});let a=uy;uy=e;try{return n(r)}finally{uy=a,queueMicrotask(()=>{uy=i})}}var fy=class{promise;host=null;work=null;awaited=[];constructor(e,t,n){this.promise=new Promise((r,i)=>{let a=e(t,n,e=>{this.over(),r(e)},e=>{this.over(),i(e)});this.host=a.host,this.work=a.work}),this.work||this.over()}over(){this.host=null,this.work=null,this.awaited=null}get then(){let e=this.promise,t=uy;if(!t)return(t,n)=>e.then(t,n);let n=t.serial,r=this.awaited;return r&&!r.some(e=>e.wait===t&&e.serial===n)&&r.push({wait:t,serial:n}),(r,i)=>e.then(r&&(e=>dy(t,n,r,e)),i&&(e=>dy(t,n,i,e)))}catch(e){return this.then(void 0,e)}finally(e){return e?this.then(t=>Promise.resolve(e()).then(()=>t),t=>Promise.resolve(e()).then(()=>{throw t})):this.then()}cancel(){let{host:e,work:t,awaited:n}=this;if(e&&t){this.over(),e.endWork(t);for(let{wait:e,serial:t}of n??[])e.serial===t&&e.pending&&e.forget()}}setPriority(e){let t=cy(e,`A task's priority`);this.host&&this.work&&this.host.workPriority(this.work,t)}},py;{let e=py||={};e.Tick=Object.freeze({}),e.Physics=Object.freeze({}),e.Animation=Object.freeze({})}var my=Symbol(`purr.physicsComponent`),hy=Symbol(`purr.simulated`),gy=Symbol(`purr.definedEntity`),_y=Symbol(`purr.isDefinedEntity`),vy=Symbol(`purr.event`),yy=Symbol(`purr.input`),by=Symbol(`purr.entity`),xy=Symbol(`purr.host`),Sy=!1,Cy=[],wy=class{constructor(){if(!Sy){let e=new.target?Ty(new.target):`A simulated class`;throw new Y(`PWB0015`,`${e} is an entity, so it can't be made with new. Use ${e}.spawn({ ... }) in simulated code, and sim.entities(${e}) on the page.`)}}get parent(){return this[xy].parentOf(this[by])}setParent(e,t=!0){throw Ey(`setParent(...)`)}get localPosition(){return this[xy].localPositionOf(this[by])??Z.zero}set localPosition(e){throw e2(this,`localPosition`)}get localRotation(){return this[xy].localRotationOf(this[by])??ry.identity}set localRotation(e){throw e2(this,`localRotation`)}get localScale(){return this[xy].localScaleOf(this[by])??Z.one}set localScale(e){throw e2(this,`localScale`)}get position(){return this[xy].positionOf(this[by])??Z.zero}set position(e){throw e2(this,`position`)}get rotation(){return this[xy].rotationOf(this[by])??ry.identity}set rotation(e){throw e2(this,`rotation`)}get owner(){return this[xy].ownerOf(this[by])}get isOwner(){return this[xy].isOwner(this[by])}get alive(){return this[xy].isAlive(this[by])}get local(){return!1}send(e,t){throw Ey(`${Ty(this.constructor)}.send(...)`)}giveOwnership(e){throw Ey(`${Ty(this.constructor)}.giveOwnership(...)`)}removeOwnership(){throw Ey(`${Ty(this.constructor)}.removeOwnership()`)}snap(){throw Ey(`${Ty(this.constructor)}.snap()`)}destroy(){throw Ey(`${Ty(this.constructor)}.destroy()`)}static spawn(e){throw Ey(`${Ty(this)}.spawn(...)`)}static findAll(){throw Ey(`${Ty(this)}.findAll()`,`On the page, use sim.entities(${Ty(this)}).`)}};function Ty(e){return e[hy]?.name??e[vy]?.name??e.name}function Ey(e,t=`Send a @command from the page instead.`){return X(e,t)}function e2(e,t){return new Y(`PWB0015`,`The page can't set ${Ty(e.constructor)}'s ${t}. Change it in a @command method the page calls.`+(/osition|otation|Scale/.test(t)?` To move only the model, move a child of it.`:``))}function t2(e,t){if(typeof e!=`function`||!(e.prototype instanceof wy))return null;let n=e[hy];if(!n)throw new Y(`PWB0016`,`${t}: ${e.name} isn't part of the built game. Add purr() from @purrnet/vite to vite.config, and include its file in tsconfig.json.`);return n}function n2(e){let t=r2.get(e);if(t)return t;let n=[];for(let t=e;typeof t==`function`;t=Object.getPrototypeOf(t))Object.hasOwn(t,hy)&&n.unshift(t[hy]);return t=new Map(n.flatMap(e=>Object.entries(e.fields).map(([t,n])=>[t,{component:e.component,purr:n}]))),r2.set(e,t),t}var r2=new WeakMap,i2=new WeakMap;function a2(e){if(e instanceof wy||e&&typeof e==`object`&&by in e)return e[by]}var o2=[];function s2(e,t){if(!e||typeof e!=`object`||!(_y in e))return null;let n=e[gy];if(!n)throw new Y(`PWB0016`,`${t}: this defineEntity isn't part of the built game. Add purr() from @purrnet/vite to vite.config, and include its file in tsconfig.json.`);return n}var c2=[],l2=new Map;function u2(e,t,n,r){let i,a=-1,o=null;Object.defineProperty(e,t,{configurable:!0,get(){let e=this[xy];return(e!==i||e.schemaGen!==a)&&(o=e.fieldAt(n,r),i=e,a=e.schemaGen),e.fieldOf(this[by],o)},set(e){throw e2(this,t)}})}function d2(e,t){Object.defineProperty(e,hy,{value:Object.freeze(t)}),c2.push({type:e,info:t});let n=e.prototype;for(let[e,r]of Object.entries(t.fields))u2(n,e,t.component,r);for(let[n,r]of Object.entries(t.staticFields)){let i=e[n];Object.defineProperty(e,n,{configurable:!0,get(){let e=Cy.find(e=>e.matchesGame(t.game)),n=e&&t.statics?e.singleValues(t.statics)?.[r]:void 0;return n===void 0?i:n},set(e){throw new Y(`PWB0015`,`The page can't set ${t.name}.${n}. Change it in a @command method the page calls.`)}})}for(let[e,{command:r,values:i}]of Object.entries(t.commands)){let a=Object.keys(i),o=Object.values(i);Object.defineProperty(n,e,{configurable:!0,writable:!0,value(...n){if(!(this instanceof wy)||!this[xy])throw new Y(`PWB0013`,`${t.name}.${e} must be called on an entity from sim.entities(${t.name}), not ${wv(this)}`);if(n.length>a.length)throw new Y(`PWB0013`,`${t.name}.${e} takes ${a.length?a.join(`, `):`nothing`}, not ${n.length} values. Pass entity references explicitly. Omit physics components, PurrAnimator and the final sender?: Sender. The match supplies them.`);let i={};o.forEach((e,t)=>{n[t]!==void 0&&(i[e]=n[t])}),this[xy].sendCommand(r,i,this[by])}})}t.workers?.length&&function(e,t,n){for(let{method:r,worker:i,values:a,priority:o}of t.workers??[]){let s=Object.keys(a),c=Object.values(a),l=`${t.name}.${r}`,u=o?sy.indexOf(o):0,d={};s.forEach((e,t)=>{c[t]!==e&&(d[c[t]]=e)});let f=(e,r,a,o)=>{let f=Cy.find(e=>e.matchesGame(t.game))??n;if(!f)throw new Y(`PWB0018`,`${l} needs a compiled worker. Rebuild the Cheetah game and reload the page.`);let p={};for(let t=0;t<s.length;t++){if(e[t]===void 0)throw new Y(`PWB0013`,`${l} needs ${s[t]}. It takes ${s.join(`, `)}.`);p[c[t]]=e[t]}if(e.length>s.length)throw new Y(`PWB0013`,`${l} takes ${s.length?s.join(`, `):`nothing`}, not ${e.length} values`);return{host:f,work:f.startWork(i,l,p,d,r<0?u:r,a,o)}},p=(...e)=>new Promise((t,n)=>{let r=uy;if(!r){f(e,-1,t,n);return}let i=r.serial,a=e=>{dy(r,i,n,e)};try{f(e,-1,e=>{dy(r,i,t,e)},a)}catch(e){a(e)}});Object.defineProperty(p,ly,{value:f}),Object.defineProperty(p,"name",{value:r}),Object.defineProperty(e,r,{configurable:!0,writable:!0,value:p})}}(e,t,t.workerHost);for(let e of t.waits??[]){let t=Object.getOwnPropertyDescriptor(n,e)?.value;if(typeof t!=`function`)continue;let r=new f2,i=function(e){if(r.waiting(this))return;let n=r.enter(this),i;try{i=t.call(this,e)}finally{r.leave(n,i)}};Object.defineProperty(i,"length",{value:t.length}),Object.defineProperty(n,e,{configurable:!0,writable:!0,value:i})}}var f2=class{states=new WeakMap;waiting(e){return this.states.get(e)?.pending===!0}enter(e){let t=this.states.get(e);if(!t){let n=this.states,r={pending:!1,serial:0,before:null,forget:()=>{r.pending=!1,n.get(e)===r&&n.delete(e)},done:()=>{r.pending=!1},failed:e=>{r.pending=!1,function(e){if(e instanceof Y&&(e.code===`PWB0019`||e.code===`PWB0005`))return;let t=globalThis.reportError;typeof t==`function`?t(e):setTimeout(()=>{throw e})}(e)}};this.states.set(e,t=r)}return t.pending=!0,t.serial++,t.before=uy,uy=t,t}leave(e,t){uy=e.before,e.before=null,!t||typeof t.then!=`function`?e.pending=!1:t.then(e.done,e.failed)}},p2=class{[my]=`Animator.Animated`;controller;applyRootMotion;speed;layerCount=0;parameterCount=0;isInitialized=!0;constructor(e={}){this.controller=e.controller,this.applyRootMotion=e.applyRootMotion??!1,this.speed=e.speed??1}static stringToHash(e){let t=new TextEncoder().encode(e),n=0xffffffff;for(let e of t){n^=e;for(let e=0;e<8;e++)n=n&1?n>>>1^0xedb88320:n>>>1}return~n|0}getFloat(e){throw X(`PurrAnimator.getFloat(...)`)}getBool(e){throw X(`PurrAnimator.getBool(...)`)}getInteger(e){throw X(`PurrAnimator.getInteger(...)`)}setFloat(e,t,n,r){throw X(`PurrAnimator.setFloat(...)`)}setBool(e,t){throw X(`PurrAnimator.setBool(...)`)}setInteger(e,t){throw X(`PurrAnimator.setInteger(...)`)}setTrigger(e){throw X(`PurrAnimator.setTrigger(...)`)}resetTrigger(e){throw X(`PurrAnimator.resetTrigger(...)`)}getLayerWeight(e){throw X(`PurrAnimator.getLayerWeight(...)`)}setLayerWeight(e,t){throw X(`PurrAnimator.setLayerWeight(...)`)}getLayerIndex(e){throw X(`PurrAnimator.getLayerIndex(...)`)}getCurrentStateInfo(e){throw X(`PurrAnimator.getCurrentStateInfo(...)`)}getNextStateInfo(e){throw X(`PurrAnimator.getNextStateInfo(...)`)}getTransitionInfo(e){throw X(`PurrAnimator.getTransitionInfo(...)`)}isInTransition(e){throw X(`PurrAnimator.isInTransition(...)`)}hasState(e,t){throw X(`PurrAnimator.hasState(...)`)}play(e,t,n){throw X(`PurrAnimator.play(...)`)}crossFade(e,t,n,r){throw X(`PurrAnimator.crossFade(...)`)}crossFadeInFixedTime(e,t,n,r){throw X(`PurrAnimator.crossFadeInFixedTime(...)`)}rebind(){throw X(`PurrAnimator.rebind(...)`)}},m2=`Animator.Animated`,h2=Symbol(`purr.animator`),g2=new Map;function _2(e){if(typeof e==`number`)return e;let t=g2.get(e);return t===void 0&&(g2.size===1024&&g2.clear(),g2.set(e,t=p2.stringToHash(e))),t}function v2(e,t){let{host:n,entity:r}=e[h2];return n.componentField(r,m2,t)}function y2(e,t,n){let r=v2(e,`shownStates`),i=r?r.length/2:0,a=t>=0&&t<i?r[n?t+i:t]:void 0;return a&&a.state>=0?a:void 0}function b2(e){return Object.freeze({fullPathHash:e?.fullPathHash??0,shortNameHash:e?.shortNameHash??0,tagHash:e?.tagHash??0,normalizedTime:e?.normalizedTime??0,length:e?.length??0,speed:e?.speed??1,speedMultiplier:e?.speedMultiplier??1,loop:e?.loop??!1,isName:t=>e!==void 0&&(e.shortNameHash===_2(t)||e.fullPathHash===_2(t)),isTag:t=>e!==void 0&&e.tagHash===_2(t)})}function x2(e,t){let n=v2(e,`parameterHashes`)?.indexOf(_2(t))??-1;return n<0?0:v2(e,`values`)?.[n]??0}var S2=(e,t)=>({enumerable:!0,get(){return v2(this,e)??t},set(){throw new Y(`PWB0015`,`The page can't set anim.${e}: the animator is the match's. Change it in a @simulate or @command method that asks for the PurrAnimator.`)}}),C2=e=>({enumerable:!0,get:e}),w2=Object.create(p2.prototype,{speed:S2(`speed`,1),applyRootMotion:S2(`applyRootMotion`,!1),layerCount:C2(function(){return v2(this,`layerNames`)?.length??0}),parameterCount:C2(function(){return v2(this,`values`)?.length??0}),isInitialized:C2(function(){return v2(this,`speed`)!==void 0}),controller:C2(function(){let{host:e,entity:t}=this[h2];for(let{def:n,info:r}of o2){let i=r.slots.find(e=>e.componentName===m2);if(i&&e.matchesGame(r.game)&&e.valuesByName(t,r.component.name))return n.components[i.key].controller}})});Object.assign(w2,{getFloat(e){return x2(this,e)},getBool(e){return x2(this,e)!==0},getInteger(e){return Math.trunc(x2(this,e))},getLayerWeight(e){return e===0?1:v2(this,`weights`)?.[e]??0},getLayerIndex(e){return v2(this,`layerNames`)?.indexOf(e)??-1},getCurrentStateInfo(e=0){return b2(y2(this,e,!1))},getNextStateInfo(e=0){return b2(y2(this,e,!0))},getTransitionInfo(e=0){return function(e){return Object.freeze({userNameHash:e?.nameHash??0,normalizedTime:e?.normalizedTime??0,duration:e?.duration??0,anyState:e?.anyState??!1,isUserName:t=>e!==void 0&&e.nameHash===_2(t)})}(y2(this,e,!0)&&v2(this,`shownTransitions`)?.[e])},isInTransition(e=0){return y2(this,e,!0)!==void 0},hasState(e,t){let n=_2(t);return v2(this,`states`)?.some(t=>t.layer===e&&(t.hash===n||t.pathHash===n))??!1}});var T2=new WeakMap,E2;{let e=E2||={};e.gravity=new Z(0,-10,0),e.substeps=4,e.hitSpeed=1,e.bounceSpeed=1,e.sleeping=!0;class t{[my]=`Box3D.Body`;type;position;rotation;velocity;angularVelocity;impulse;angularImpulse;gravityScale;linearDamping;angularDamping;bullet;asleep;rewind;mass;layer;mask;group;force;torque;sleepSpeed;enabled;sleeping;lockPositionX;lockPositionY;lockPositionZ;lockRotationX;lockRotationY;lockRotationZ;constructor(e={}){this.type=e.type??`dynamic`,this.position=e.position??Z.zero,this.rotation=e.rotation??ry.identity,this.velocity=e.velocity??Z.zero,this.angularVelocity=e.angularVelocity??Z.zero,this.impulse=Z.zero,this.angularImpulse=Z.zero,this.gravityScale=e.gravityScale??1,this.linearDamping=e.linearDamping??0,this.angularDamping=e.angularDamping??0,this.bullet=e.bullet??!1,this.asleep=e.asleep??!1,this.rewind=e.rewind??!1,this.mass=e.mass??0,this.layer=e.layer??1,this.mask=e.mask??-1,this.group=e.group??0,this.force=Z.zero,this.torque=Z.zero,this.sleepSpeed=e.sleepSpeed??.05,this.enabled=e.enabled??!0,this.sleeping=e.sleeping??!0,this.lockPositionX=e.lockPositionX??!1,this.lockPositionY=e.lockPositionY??!1,this.lockPositionZ=e.lockPositionZ??!1,this.lockRotationX=e.lockRotationX??!1,this.lockRotationY=e.lockRotationY??!1,this.lockRotationZ=e.lockRotationZ??!1}}e.Body=t;class n{[my]=`Box3D.Box`;size;offset;rotation;density;friction;bounce;trigger;enabled;constructor(e={}){this.size=e.size??Z.one,this.offset=e.offset??Z.zero,this.rotation=e.rotation??ry.identity,this.density=e.density??1e3,this.friction=e.friction??.6,this.bounce=e.bounce??0,this.trigger=e.trigger??!1,this.enabled=e.enabled??!0}}e.BoxCollider=n;class r{[my]=`Box3D.Sphere`;radius;offset;density;friction;bounce;trigger;enabled;constructor(e={}){this.radius=e.radius??.5,this.offset=e.offset??Z.zero,this.density=e.density??1e3,this.friction=e.friction??.6,this.bounce=e.bounce??0,this.trigger=e.trigger??!1,this.enabled=e.enabled??!0}}e.SphereCollider=r;class i{[my]=`Box3D.Capsule`;radius;height;offset;rotation;density;friction;bounce;trigger;enabled;constructor(e={}){this.radius=e.radius??.5,this.height=e.height??2,this.offset=e.offset??Z.zero,this.rotation=e.rotation??ry.identity,this.density=e.density??1e3,this.friction=e.friction??.6,this.bounce=e.bounce??0,this.trigger=e.trigger??!1,this.enabled=e.enabled??!0}}e.CapsuleCollider=i;class a{[my]=`Box3D.HullCollider`;vertices;scale;offset;rotation;density;friction;bounce;trigger;enabled;constructor(e={}){this.vertices=[...e.vertices??[]],this.scale=e.scale??Z.one,this.offset=e.offset??Z.zero,this.rotation=e.rotation??ry.identity,this.density=e.density??1e3,this.friction=e.friction??.6,this.bounce=e.bounce??0,this.trigger=e.trigger??!1,this.enabled=e.enabled??!0}}e.HullCollider=a;class o{[my]=`Box3D.MeshCollider`;vertices;indices;scale;offset;rotation;friction;bounce;enabled;constructor(e={}){this.vertices=[...e.vertices??[]],this.indices=[...e.indices??[]],this.scale=e.scale??Z.one,this.offset=e.offset??Z.zero,this.rotation=e.rotation??ry.identity,this.friction=e.friction??.6,this.bounce=e.bounce??0,this.enabled=e.enabled??!0}}e.MeshCollider=o;class s{[my]=`Box3D.CharacterController`;radius;height;offset;slopeLimit;stepOffset;skinWidth;minMoveDistance;velocity;collisionFlags;enabled;detectCollisions;constructor(e={}){this.radius=e.radius??.5,this.height=e.height??2,this.offset=e.offset??Z.zero,this.slopeLimit=e.slopeLimit??45,this.stepOffset=e.stepOffset??.3,this.skinWidth=e.skinWidth??.08,this.minMoveDistance=e.minMoveDistance??.001,this.velocity=Z.zero,this.collisionFlags=0,this.enabled=e.enabled??!0,this.detectCollisions=e.detectCollisions??!0}get isGrounded(){return!!(this.collisionFlags&4)}move(e){throw X(`Physics3D.CharacterController.move(...)`)}simpleMove(e){throw X(`Physics3D.CharacterController.simpleMove(...)`)}}e.CharacterController=s;class c{[my]=`Box3D.Wheel`;center;rotation;radius;mesh;mass;wheelDampingRate;suspensionDistance;suspensionSpring;forceAppPointDistance;forwardFriction;sidewaysFriction;suspensionExpansionLimited;motorTorque;brakeTorque;steerAngle;enabled;layer;mask;sprungMass;rotationSpeed;rpm;isGrounded;constructor(e={}){this.center=e.center??Z.zero,this.rotation=e.rotation??ry.identity,this.radius=e.radius??.5,this.mesh=e.mesh,this.mass=e.mass??20,this.wheelDampingRate=e.wheelDampingRate??.25,this.suspensionDistance=e.suspensionDistance??.3,this.suspensionSpring={spring:35e3,damper:4500,targetPosition:.5,...e.suspensionSpring},this.forceAppPointDistance=e.forceAppPointDistance??0,this.forwardFriction={extremumSlip:.4,extremumValue:1,asymptoteSlip:.8,asymptoteValue:.5,stiffness:1,...e.forwardFriction},this.sidewaysFriction={extremumSlip:.2,extremumValue:1,asymptoteSlip:.5,asymptoteValue:.75,stiffness:1,...e.sidewaysFriction},this.suspensionExpansionLimited=e.suspensionExpansionLimited??!1,this.motorTorque=e.motorTorque??0,this.brakeTorque=e.brakeTorque??0,this.steerAngle=e.steerAngle??0,this.enabled=e.enabled??!0,this.layer=e.layer??1,this.mask=e.mask??-1,this.sprungMass=e.sprungMass??0,this.rotationSpeed=e.rotationSpeed??0,this.rpm=this.rotationSpeed/6,this.isGrounded=!1}groundHit(){throw this.unbound(`groundHit()`)}worldPose(){throw this.unbound(`worldPose()`)}configureVehicleSubsteps(e,t,n){throw X(`Physics3D.WheelCollider.configureVehicleSubsteps(...)`)}resetSprungMasses(){throw X(`Physics3D.WheelCollider.resetSprungMasses()`)}unbound(e){return new Y(`PWB0015`,`This wheel is defineEntity's description of one, which is nowhere, so ${e} has no answer. Ask a car's own: car.frontLeft.`+e)}}e.WheelCollider=c;class l{[my]=`Box3D.Car`;throttle;steer;brake;handbrake;drive;topSpeed;reverseSpeed;acceleration;brakeForce;steerAngle;steerAngleAtTopSpeed;steerSpeed;antiRoll;downforce;speed;constructor(e={}){this.throttle=e.throttle??0,this.steer=e.steer??0,this.brake=e.brake??0,this.handbrake=e.handbrake??!1,this.drive=e.drive??`rear`,this.topSpeed=e.topSpeed??40,this.reverseSpeed=e.reverseSpeed??10,this.acceleration=e.acceleration??6,this.brakeForce=e.brakeForce??9,this.steerAngle=e.steerAngle??35,this.steerAngleAtTopSpeed=e.steerAngleAtTopSpeed??8,this.steerSpeed=e.steerSpeed??120,this.antiRoll=e.antiRoll??.5,this.downforce=e.downforce??.3,this.speed=0}}e.Car=l;class u{}e.Touched=u;class d{}e.Parted=d;class f{}e.Hit=f;class p{}e.JointBroke=p,e.raycast=function(e,t,n){throw X(`Physics3D.raycast(...)`)},e.raycastAll=function(e,t,n){throw X(`Physics3D.raycastAll(...)`)},e.cast=function(e,t,n,r){throw X(`Physics3D.cast(...)`)},e.castAll=function(e,t,n,r){throw X(`Physics3D.castAll(...)`)},e.sweep=function(e,t,n){throw X(`Physics3D.sweep(...)`)},e.sweepAll=function(e,t,n){throw X(`Physics3D.sweepAll(...)`)},e.overlap=function(e,t,n){throw X(`Physics3D.overlap(...)`)},e.inside=function(e){throw X(`Physics3D.inside(...)`)},e.distanceJoint=function(e,t,n){throw X(`Physics3D.distanceJoint(...)`)},e.hingeJoint=function(e,t,n){throw X(`Physics3D.hingeJoint(...)`)},e.sliderJoint=function(e,t,n){throw X(`Physics3D.sliderJoint(...)`)},e.ballJoint=function(e,t,n){throw X(`Physics3D.ballJoint(...)`)},e.fixedJoint=function(e,t,n){throw X(`Physics3D.fixedJoint(...)`)},e.wheelJoint=function(e,t,n){throw X(`Physics3D.wheelJoint(...)`)},e.ignoreCollision=function(e,t,n){throw X(`Physics3D.ignoreCollision(...)`)}}var e4={layer:[`category`,1],mask:[`mask`,-1],group:[`group`,0]},t4={force:[`force`,Z.zero],torque:[`torque`,Z.zero],sleepSpeed:[`sleepSpeed`,.05],enabled:[`enabled`,!0],sleeping:[`sleeping`,!0],lockPositionX:[`lockPositionX`,!1],lockPositionY:[`lockPositionY`,!1],lockPositionZ:[`lockPositionZ`,!1],lockRotationX:[`lockRotationX`,!1],lockRotationY:[`lockRotationY`,!1],lockRotationZ:[`lockRotationZ`,!1]},n4={"Box3D.Body":[{component:`Box3D.CollisionFilter`,members:e4},{component:`Box3D.BodySettings`,members:t4}],"Box2D.Body":[{component:`Box2D.CollisionFilter`,members:e4}],"Box3D.CharacterController":[{component:`Box3D.Capsule`,members:{radius:[`radius`,.5],height:[`height`,2],offset:[`offset`,Z.zero]}}]};function r4(e){return[e,...(n4[e]??[]).map(e=>e.component)]}var i4=new WeakMap;function a4(e,t,n){if(n===`Animator.Animated`)return function(e,t){if(e.componentField(t,`Animator.Animated`,`speed`)===void 0)return;let n=T2.get(t);return n&&n[h2].host===e||T2.set(t,n=Object.create(w2,{[h2]:{value:{host:e,entity:t}}})),n}(e,t);let r=e.valuesByName(t,n);if(!r)return n.endsWith(`D.Body`)?Object.freeze({}):void 0;let i=n4[n];if(!i&&!(`off`in r)&&n!==`Box3D.Car`)return r;let a=i4.get(r);if(a)return a;let o={...r};typeof o.type==`string`&&(o.type=o.type.toLowerCase()),typeof o.drive==`string`&&(o.drive=o.drive.toLowerCase()),`sensor`in r&&(o.trigger=r.sensor),`off`in r&&(o.enabled=!r.off),`collisionFlags`in r&&(o.isGrounded=!!(Number(r.collisionFlags)&4));for(let{component:n,members:r}of i??[]){let i=e.valuesByName(t,n);for(let[e,[t,n]]of Object.entries(r)){let r=i?i[t]:n;o[e]=typeof r==`bigint`?Number(r):r}}return i4.set(r,a=Object.freeze(o)),a}var o4=`Box3D.Wheel`,s4=Symbol(`purr.wheel`),c4=new WeakMap,l4=Object.create(E2.WheelCollider.prototype,{...Object.fromEntries(Object.entries({center:e=>e.center,rotation:e=>e.rotation,radius:e=>e.radius,mass:e=>e.mass,wheelDampingRate:e=>e.dampingRate,suspensionDistance:e=>e.suspensionDistance,suspensionSpring:e=>Object.freeze({spring:e.spring,damper:e.damper,targetPosition:e.targetPosition}),forceAppPointDistance:e=>e.forceAppPointDistance,forwardFriction:e=>e.forwardFriction,sidewaysFriction:e=>e.sidewaysFriction,suspensionExpansionLimited:e=>e.expansionLimited,motorTorque:e=>e.motorTorque,brakeTorque:e=>e.brakeTorque,steerAngle:e=>e.steerAngle,enabled:e=>e.enabled,layer:e=>Number(e.category),mask:e=>Number(e.mask),sprungMass:e=>e.sprungMass,rotationSpeed:e=>Number(e.spin)*(180/Math.PI),rpm:e=>Number(e.spin)*9.549296,isGrounded:e=>e.grounded}).map(([e,t])=>[e,{enumerable:!0,get(){let{host:e,part:n}=this[s4],r=e.valuesByName(n,o4);return r&&t(r)},set(){let{kept:t}=this[s4];throw new Y(`PWB0015`,`The page can't set ${t.slice(t.indexOf(`_`)+1)}.${e}: the wheel is the match's. Change it in a @simulate or @command method that asks for the wheel.`)}}])),mesh:{enumerable:!0,get(){let{host:e,car:t,kept:n}=this[s4];for(let{def:r,info:i}of o2){let a=i.slots.find(e=>e.part===n);if(a&&e.matchesGame(i.game)&&e.valuesByName(t,i.component.name))return r.components[a.key].mesh}}},groundHit:{value(){let{host:e,part:t}=this[s4];e.valuesByName(t,`Box3D.Part`);let n=e.valuesByName(t,o4),r=n?.grounded?n.ground:null;if(!n||!r)return null;let i=n.normal,a=n.forward,o=e.valuesByName(a2(r)??r,`Box3D.Part`)?.of;return Object.freeze({entity:o??r,part:r,point:n.point,normal:i,forwardDir:a,sidewaysDir:i.cross(a),force:n.force,forwardSlip:n.forwardSlip,sidewaysSlip:n.sidewaysSlip})}},worldPose:{value(){let{host:e,car:t,part:n}=this[s4],r=e.valuesByName(n,o4),i=e.positionOf(t),a=e.rotationOf(t);if(!r||!i||!a)return{position:Z.zero,rotation:ry.identity};let o=r.center.add(r.rotation.rotate(Z.up).scale(function(e){let t=Math.min(Math.max(Number(e.targetPosition),0),1);return Number(e.compression)-Number(e.suspensionDistance)*(1-t)}(r))),s=Number(r.steerAngle)*(Math.PI/360),c=r.turned.angle/2,l=new ry(0,Math.sin(s),0,Math.cos(s)).mul(new ry(Math.sin(c),0,0,Math.cos(c)));return{position:i.add(a.rotate(o)),rotation:a.mul(r.rotation).mul(l)}}}}),u4={phase:0,source:4,x:8,y:12},d4={keys:0,mouseX:16,mouseY:20,wheelX:24,wheelY:28,movedX:32,movedY:36,mouseButtons:40,mouseLocked:44,gamepad:45,touchscreen:46,leftX:48,leftY:52,rightX:56,rightY:60,leftTrigger:64,rightTrigger:68,gamepadButtons:72,textCount:76,text:80,touchCount:208,touches:212,keysPressed:724,mousePressed:740,gamepadPressed:744},f4={keys:16,text:32,touches:32,keysPressed:16},p4={state:0,reason:4,player:8,pingMs:12,verifiedTick:16,predictedTick:20,delayTicks:24,resyncs:28,worldResends:32,repairs:36,sentBytes:40,receivedBytes:48,server:56,open:57,consensus:58,room:60,message:124,quit:380,startHeld:381,match:382,disconnects:384,againTicks:388,sentRate:392,receivedRate:396,againRate:400,aheadTicks:404},m4={room:64,message:256},h4={kind:0,number:4,request:8,ok:12,room:16,text:80},g4={room:64,text:256},_4={state:0,first:4,kept:8,last:12,shown:16,tickRate:20,checked:24,differs:28,unreadable:32,playing:36,otherBuild:37,background:38,followed:39,hash:40,expected:48,got:56,why:64,refused:192,fieldsReset:320,entitiesDropped:324,tasksDropped:328,can:332},v4={why:128,refused:128},y4={tick:0,fieldsReset:4,entitiesDropped:8,tasksDropped:12,converted:16,reopen:17,lost:20,said:276},b4={lost:256,said:512},x4={Unknown:0,Pending:1,Result:2,Refused:3},S4={Connected:1,Disconnected:2,Room:3,Joined:4,Left:5,Host:6,Asked:7},C4=[`off`,`none`,`live`,`paused`,`replay`],w4={Anyone:0,Checked:1,Network:2},T4={Component:1,Singleton:2,ComponentLocal:3,SingletonLocal:4,Strings:5,Events:6},E4=[`offline`,`connecting`,`connected`],e3=[`left`,`timed-out`,`wrong-build`,`server-left`,`failed`,`ended`,`kicked`,`banned`,`full`,`closed`,`denied`],t3={Start:1,Join:2,Connect:3,Leave:4,Open:5,Close:6,Kick:7,KickAll:8,End:9,Ban:13,Unban:14},n3={Began:0,Moved:1,Ended:2,Canceled:3},r3=class e{accepted;account;message;constructor(e,t,n){this.accepted=e,this.account=t,this.message=n}static accept(t){if(typeof t!=`string`||!t)throw new Y(`PWB0017`,`AuthenticationResult.accept needs the player's account, like a login ID, not ${wv(t)}. If the check found no one, return AuthenticationResult.deny("why")`);return new e(!0,t,``)}static deny(t){return new e(!1,``,String(t??``))}},i3=class{},a3=new WeakMap;async function o3(e,t){let n;try{n=JSON.parse(t)}catch{return r3.deny(`The server couldn't read this player's login data.`)}try{let t=await e.validateClientPayload(n);if(t instanceof r3)return t;throw new Y(`PWB0017`,`${e.constructor.name}.validateClientPayload must return AuthenticationResult.accept(account) or AuthenticationResult.deny("why"), not ${wv(t)}`)}catch(e){return console.error(e),null}}var s3=class{authenticator;host;answers=[];proof=0;constructor(e,t){if(this.authenticator=e,this.host=t,t.ask(`authenticates`,w4.Checked)===null)throw new Y(`PWB0003`,`this build of the game can't check who joins. Build it again with this version's purr (purr web)`)}frame(){this.host.ask(`proof_wanted`)&&this.prove(++this.proof);for(let e=this.host.checkNext();e;e=this.host.checkNext())this.check(e,new TextDecoder().decode(this.host.checkProof()?.slice()));for(let e of this.answers.splice(0))e()}async prove(e){let t;try{let e=await this.authenticator.getClientPayload(),n=JSON.stringify(e);if(n===void 0)throw new Y(`PWB0017`,`${this.authenticator.constructor.name}.getClientPayload must return proof of who the player is (text, a number, or an object of those), not ${wv(e)}`);t=()=>this.host.ask(`prove`,new TextEncoder().encode(n))}catch(e){console.error(e);let n=e instanceof Error&&e.message?e.message:String(e);t=()=>this.host.ask(`prove_failed`,n)}e===this.proof&&this.answers.push(t)}async check(e,t){let n=await o3(this.authenticator,t);this.answers.push(()=>{n?.accepted?this.host.ask(`check_answer`,e,new TextEncoder().encode(n.account),0):this.host.ask(`check_answer`,e,0,0,n?n.message:0)})}},c3=`KeyA.KeyB.KeyC.KeyD.KeyE.KeyF.KeyG.KeyH.KeyI.KeyJ.KeyK.KeyL.KeyM.KeyN.KeyO.KeyP.KeyQ.KeyR.KeyS.KeyT.KeyU.KeyV.KeyW.KeyX.KeyY.KeyZ.Digit0.Digit1.Digit2.Digit3.Digit4.Digit5.Digit6.Digit7.Digit8.Digit9.Space.Enter.Escape.Tab.Backspace.Insert.Delete.Home.End.PageUp.PageDown.ArrowUp.ArrowDown.ArrowLeft.ArrowRight.ShiftLeft.ShiftRight.ControlLeft.ControlRight.AltLeft.AltRight.CapsLock.F1.F2.F3.F4.F5.F6.F7.F8.F9.F10.F11.F12.Minus.Equal.BracketLeft.BracketRight.Backslash.Semicolon.Quote.Comma.Period.Slash.Backquote.Numpad0.Numpad1.Numpad2.Numpad3.Numpad4.Numpad5.Numpad6.Numpad7.Numpad8.Numpad9.NumpadEnter.NumpadAdd.NumpadSubtract.NumpadMultiply.NumpadDivide.NumpadDecimal`.split(`.`),l3=[0,2,1,3,4],u3=[0,1,2,3,4,5,10,11,9,8,12,13,14,15],d3=new Map(c3.map((e,t)=>[e,t])),f3=class{target;canvas;input=new Uint8Array(748);view=new DataView(this.input.buffer);captured=!1;keys=new Uint8Array(16);keyPresses=new Uint8Array(16);mousePresses=0;padHeld=0;padLetGo=0;mouseX=0;mouseY=0;wheelX=0;wheelY=0;movedX=0;movedY=0;mouseButtons=0;text=[];touches=[];touchscreen=typeof navigator<`u`&&navigator.maxTouchPoints>0;listening=[];constructor(e,t){this.target=e,this.canvas=t;let n=t??e,r=(e,t,n)=>{e.addEventListener(t,n,{passive:!0}),this.listening.push([e,t,n])};r(e,`keydown`,e=>{if(!function(e){let t=e.target;return!t||typeof t.tagName!=`string`?!1:t.isContentEditable||t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.tagName===`SELECT`}(e)&&(this.key(e.code,!0),e.key.length&&[...e.key].length===1&&!e.ctrlKey&&!e.metaKey)){let t=e.key.codePointAt(0);t!==void 0&&this.text.length<f4.text&&this.text.push(t)}}),r(e,`keyup`,e=>this.key(e.code,!1)),r(e,`blur`,()=>{this.keys.fill(0),this.mouseButtons=0,this.padLetGo=this.padHeld}),r(e,`mousemove`,e=>{[this.mouseX,this.mouseY]=this.place(e.clientX,e.clientY),this.movedX+=e.movementX,this.movedY+=e.movementY}),r(n,`mousedown`,e=>{let t=l3[e.button];t!==void 0&&(this.mouseButtons&1<<t||(this.mousePresses|=1<<t),this.mouseButtons|=1<<t)}),r(e,`mouseup`,e=>{let t=l3[e.button];t!==void 0&&(this.mouseButtons&=~(1<<t))}),r(n,`wheel`,e=>{let t=e.deltaMode===1?1:e.deltaMode===2?3:.01;this.wheelX+=e.deltaX*t,this.wheelY-=e.deltaY*t});let i=e=>t=>{for(let n of Array.from(t.changedTouches)){let[t,r]=this.place(n.clientX,n.clientY);this.touches.length<f4.touches&&this.touches.push({phase:e,source:n.identifier,x:t,y:r})}};r(n,`touchstart`,i(n3.Began)),r(n,`touchmove`,i(n3.Moved)),r(n,`touchend`,i(n3.Ended)),r(n,`touchcancel`,i(n3.Canceled))}set capturing(e){this.captured=e,this.keys.fill(0),this.keyPresses.fill(0),this.mouseButtons=this.mousePresses=0,this.wheelX=this.wheelY=this.movedX=this.movedY=0,this.text.length=this.touches.length=0}size(){return this.canvas?[this.canvas.clientWidth,this.canvas.clientHeight]:[this.target.innerWidth,this.target.innerHeight]}place(e,t){if(!this.canvas)return[e,t];let n=this.canvas.getBoundingClientRect();return[e-n.left,t-n.top]}key(e,t){let n=d3.get(e);n!==void 0&&(t?(this.keys[n>>3]&1<<(n&7)||(this.keyPresses[n>>3]|=1<<(n&7)),this.keys[n>>3]|=1<<(n&7)):this.keys[n>>3]&=~(1<<(n&7)))}read(){let e=this.input.fill(0),t=this.view,n=d4;if(this.captured)return e;for(let t=0;t<16;t++)e[n.keys+t]=this.keys[t]|this.keyPresses[t],e[n.keysPressed+t]=this.keyPresses[t];t.setFloat32(n.mouseX,this.mouseX,!0),t.setFloat32(n.mouseY,this.mouseY,!0),t.setFloat32(n.wheelX,this.wheelX,!0),t.setFloat32(n.wheelY,this.wheelY,!0),t.setFloat32(n.movedX,this.movedX,!0),t.setFloat32(n.movedY,this.movedY,!0),t.setUint32(n.mouseButtons,this.mouseButtons|this.mousePresses,!0),t.setUint32(n.mousePressed,this.mousePresses,!0),t.setUint8(n.mouseLocked,+!!this.target.document.pointerLockElement),t.setUint8(n.touchscreen,+!!this.touchscreen);let r=typeof navigator<`u`&&navigator.getGamepads?navigator.getGamepads():[],i=Array.from(r).find(e=>e&&e.connected&&e.mapping===`standard`)??null;if(i){t.setUint8(n.gamepad,1),t.setFloat32(n.leftX,i.axes[0]??0,!0),t.setFloat32(n.leftY,i.axes[1]??0,!0),t.setFloat32(n.rightX,i.axes[2]??0,!0),t.setFloat32(n.rightY,i.axes[3]??0,!0),t.setFloat32(n.leftTrigger,i.buttons[6]?.value??0,!0),t.setFloat32(n.rightTrigger,i.buttons[7]?.value??0,!0);let e=0;for(let t=0;t<u3.length;t++)i.buttons[u3[t]]?.pressed&&(e|=1<<t);t.setUint32(n.gamepadPressed,e&~this.padHeld,!0),this.padHeld=e,this.padLetGo&=e,t.setUint32(n.gamepadButtons,e&~this.padLetGo,!0)}else this.padHeld=this.padLetGo=0;return t.setUint32(n.textCount,this.text.length,!0),this.text.forEach((e,r)=>t.setUint32(n.text+r*4,e,!0)),t.setUint32(n.touchCount,this.touches.length,!0),this.touches.forEach((e,r)=>{let i=n.touches+r*16;t.setUint32(i+u4.phase,e.phase,!0),t.setUint32(i+u4.source,e.source,!0),t.setFloat32(i+u4.x,e.x,!0),t.setFloat32(i+u4.y,e.y,!0)}),this.wheelX=this.wheelY=this.movedX=this.movedY=0,this.keyPresses.fill(0),this.mousePresses=0,this.text.length=0,this.touches.length=0,e}close(){for(let[e,t,n]of this.listening)e.removeEventListener(t,n);this.listening.length=0}};function p3(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0}function m3(e){return new TextDecoder().decode(e.slice())}function h3(e,t,n){let r=e.slice(t,t+n),i=r.indexOf(0);return new TextDecoder().decode(i<0?r:r.subarray(0,i))}var g3=8,_3=4,v3=6,y3=44,b3=20,x3=class{local;words;row=0;isOwner=!1;alive=!0;parent=null;classes=void 0;pageGen=0;pageObj=void 0;shown=void 0;#e;get localPosition(){return this.#e?.localPositionOf(this)??Z.zero}get localRotation(){return this.#e?.localRotationOf(this)??ry.identity}get localScale(){return this.#e?.localScaleOf(this)??Z.one}setParent(){throw new Y(`PWB0015`,`setParent only works in simulated code. Send a @command from the page instead.`)}constructor(e,t,n){this.local=e,this.words=t,this.#e=n}},S3=class{byLineage=new Map;add(e){let t=C3(e.words[2]),n=this.byLineage.get(t);n===void 0?this.byLineage.set(t,e):Array.isArray(n)?n.push(e):this.byLineage.set(t,[n,e])}remove(e){let t=C3(e.words[2]),n=this.byLineage.get(t);if(n===e)this.byLineage.delete(t);else if(Array.isArray(n)){let r=n.indexOf(e);r>=0&&n.splice(r,1),n.length===1&&this.byLineage.set(t,n[0])}}get(e,t,n,r){let i=this.byLineage.get(C3(n));if(i!==void 0){if(!Array.isArray(i))return w3(i,e,t,n,r)?i:void 0;for(let a=0;a<i.length;a++)if(w3(i[a],e,t,n,r))return i[a]}}get size(){return this.byLineage.size}clear(){this.byLineage.clear()}},C3=e=>e&0x3fffffff;function w3(e,t,n,r,i){let a=e.words;return a[2]===r&&a[3]===i&&a[0]===t&&a[1]===n}var T3=new Uint8Array(new Uint16Array([1]).buffer)[0]===1;function E3(e,t,n){let r=e.byteOffset+t;if(T3&&!(r&3))return new Uint32Array(e.buffer,r,n);let i=new Uint32Array(n);for(let r=0;r<n;r++)i[r]=e.getUint32(t+r*4,!0);return i}function e6(e,t,n){let r=0;for(;r<n&&e[r]===t[r];)r++;return r}function t6(e,t){if(e.length>=t)return e;let n=new Uint32Array(Math.max(t,e.length*2));return n.set(e),n}var n6=class{type;verified;at;entity=void 0;constructor(e,t,n){this.type=e,this.verified=t,this.at=n}moved(e){this.at=e}get value(){return this.at+40}target(e){if(this.entity===void 0){let t=e.view,n=this.at+16;this.entity=e.heardEntity(t.getUint32(n,!0),t.getUint32(n+4,!0),t.getUint32(n+8,!0),t.getUint32(n+12,!0))}return this.entity}},r6=class{host;constructor(e){this.host=e}frame=0;versions=0;lastRead=[];view=null;held=!1;header=null;entities=[];sections=new Map;sectionByType=[];localSections=new Map;strings=-1;stringsCount=0;stringsEntries=0;stringsData=0;heard=[];match=new S3;own=new S3;entitiesStamp=0;rows=new Uint32Array;before=[];arrangement=0;typeRows=[];localTypeRows=[];gone=[];fresh=[];hold(e){if(this.gone.length=0,this.fresh.length=0,this.heard.length=0,this.held=e&&this.view!==null,this.forget(),this.held){let{buffer:e,byteOffset:t,byteLength:n}=this.view;this.view=new DataView(new Uint8Array(e,t,n).slice().buffer)}else this.view=null,this.sections.clear(),this.sectionByType.length=0,this.localSections.clear(),this.strings=-1,this.stringsCount=0,this.stringsEntries=0,this.stringsData=0}forget(){this.entitiesStamp=0,this.lastRead.length=0;for(let e of[...this.typeRows,...this.localTypeRows])e&&(e.stamp=0);for(let e of this.sections.values())e.version=++this.versions,e.cached=null}static inMatch(e){return e!==null&&!!(p3(e,20)&1)}parse(e){if(this.frame++,this.held=!1,this.gone.length=0,this.fresh.length=0,this.sections.clear(),this.sectionByType.length=0,this.localSections.clear(),this.strings=-1,this.stringsCount=0,this.stringsEntries=0,this.stringsData=0,this.heard.length=0,this.past.size&&this.past.clear(),!e||e.length<48){if(this.view=null,this.header=null,this.entitiesStamp=0,this.entities.length){this.arrangement++;for(let e of this.entities)this.retire(e);this.entities.length=0}return null}let t=new DataView(e.buffer,e.byteOffset,e.length);if(t.getUint32(0,!0)!==0x56444954||t.getUint32(4,!0)!==6)return`game.js and the game program are from different builds (view packet version ${t.getUint32(4,!0)}, expected 6). Build the game again with the purr this package came with.`;this.view=t,this.header={gameHash:t.getBigUint64(8,!0),inMatch:!!(t.getUint32(20,!0)&1),tick:t.getUint32(24,!0),alpha:t.getFloat32(32,!0)};let n=t.getUint32(36,!0),r=t.getUint32(40,!0),i=t.getUint32(y3,!0);return i&&i===this.entitiesStamp||this.readEntities(t,n),this.entitiesStamp=i,this.readSections(t,48+n*32,r,e.length),null}reread(e){if(!e||e.length<48||!this.view)return this.parse(e);let t=new DataView(e.buffer,e.byteOffset,e.length);if(t.getUint32(0,!0)!==0x56444954||t.getUint32(4,!0)!==6)return`game.js and the game program are from different builds (view packet version ${t.getUint32(4,!0)}, expected 6). Build the game again with the purr this package came with.`;let n=t.getUint32(36,!0),r=t.getUint32(40,!0),i=t.getBigUint64(8,!0);return n!==this.entities.length||this.header&&this.header.gameHash!==i?this.parse(e):(this.view=t,this.header={gameHash:i,inMatch:!!(t.getUint32(20,!0)&1),tick:t.getUint32(24,!0),alpha:t.getFloat32(32,!0)},this.sections.clear(),this.sectionByType.length=0,this.localSections.clear(),this.strings=-1,this.stringsCount=0,this.stringsEntries=0,this.stringsData=0,this.readSections(t,48+n*32,r,e.length),null)}readSections(e,t,n,r){let i=0,a=t;for(let t=0;t<n&&a+24<=r;t++){a=a+7&-8;let t=e.getUint32(a,!0),n=e.getUint32(a+4,!0),r=e.getUint32(a+8,!0),o=e.getUint32(a+12,!0),s=e.getUint32(a+16,!0),c=a+24;if(t===T4.Component||t===T4.ComponentLocal){let i=c+r*4+7&-8,s=e.getUint32(a+b3,!0),l={kind:t,type:n,count:r,stride:o,rows:c,values:i,stamp:s,version:t===T4.Component?this.versionOf(n,s):++this.versions,known:null,cached:null};t===T4.Component?(this.sections.set(n,l),this.sectionByType[n]=l):this.localSections.set(n,l)}else if(t===T4.Singleton||t===T4.SingletonLocal){let e={kind:t,type:n,count:1,stride:o,rows:0,values:c,stamp:0,version:++this.versions,known:null,cached:null};t===T4.Singleton?(this.sections.set(n,e),this.sectionByType[n]=e):this.localSections.set(n,e)}else t===T4.Strings?(this.strings=a,this.stringsCount=r,this.stringsEntries=c,this.stringsData=c+r*8):t===T4.Events&&(i=this.readHeard(e,c,r,s));a=c+s}this.heard.length=i}versionOf(e,t){let n=this.lastRead[e]??={stamp:0,version:0,arrangement:0};return t&&t===n.stamp&&n.arrangement===this.arrangement||(n.version=++this.versions),n.stamp=t,n.arrangement=this.arrangement,n.version}readHeard(e,t,n,r){let i=0,a=0;for(;a<n&&i+40<=r;a++){let n=e.getUint32(t+i,!0);if(n<40||n&7||i+n>r)break;let o=t+i;a<this.heard.length?this.heard[a].moved(o):this.heard.push(new n6(e.getUint32(o+4,!0),!!(e.getUint32(o+8,!0)&2),o)),i+=n}return a}readEntities(e,t){let n=E3(e,48,t*g3),r=this.entities,i=this.rows,a=r.length,o=Math.floor(e6(n,i,Math.min(t,a)*g3)/g3);if(o===t&&t===a)return;this.arrangement++;let s=this.before,c=a-o;for(let e=0;e<c;e++)s[e]=r[o+e];r.length=t;let l=0;for(let e=o;e<t;e++){let t=e*g3,c=n[t],u=n[t+1],d=n[t+2],f=n[t+3],p=n[t+_3],m=!!(p&4),h=e+l,g=h*g3,_;h>=o&&h<a&&i[g]===c&&i[g+1]===u&&i[g+2]===d&&i[g+3]===f&&!((i[g+_3]^p)&4)?_=s[h-o]:(_=(m?this.own:this.match).get(c,u,d,f))?l=_.row-e:(_=this.meet(new x3(m,[c,u,d,f],this.host)),l--),_.row=e,_.isOwner=!!(p&1),_.parent=null,r[e]=_}for(let e=0;e<c;e++){let t=s[e];t.alive&&r[t.row]!==t&&this.retire(t),s[e]=void 0}this.rows=t6(i,t*g3),this.rows.set(n.subarray(o*g3),o*g3),this.linkParents()}linkParents(){let{rows:e,entities:t}=this,n=t.length;for(let r=0;r<n;r++){let i=e[r*g3+v3];i!==0xffffffff&&(t[r].parent=i<n?t[i]:null)}}renew(e){for(let t of e){let{row:e,isOwner:n,local:r,words:i}=t;this.retire(t);let a=this.meet(new x3(r,i,this.host));a.row=e,a.isOwner=n,this.entities[e]=a}this.arrangement++,this.linkParents();for(let e of[...this.sections.values(),...this.localSections.values()])e.version=++this.versions,e.cached=null}meet(e){return(e.local?this.own:this.match).add(e),this.fresh.push(e),e}retire(e){e.alive=!1,e.parent=null,(e.local?this.own:this.match).remove(e),this.gone.push(e)}entityOf(e,t,n,r){return!e&&!t&&!n&&!r?null:this.match.get(e,t,n,r)??null}localEntityOf(e,t,n,r){return this.own.get(e,t,n,r)??null}heardEntity(e,t,n,r){if(!e&&!t&&!n&&!r)return null;let i=this.match.get(e,t,n,r);if(i)return i;let a=this.past;if(!a.size)for(let e of this.gone)e.local||a.add(e);let o=a.get(e,t,n,r);return o||(o=new x3(!1,[e,t,n,r],this.host),o.alive=!1,a.add(o)),o}past=new S3;entry(e){let t=this.view;if(!e||!t||this.strings<0)return null;let n=t.getUint32(this.strings+8,!0);if(e>n)return null;let r=this.strings+24,i=t.getUint32(r+(e-1)*8,!0),a=t.getUint32(r+(e-1)*8+4,!0);return{at:r+n*8+i,length:a}}rowsOf(e,t=!1){let n=t?this.localTypeRows:this.typeRows,r=n[e]??={rows:new Uint32Array,count:0,index:new Int32Array,version:0,stamp:0},i=this.view?t?this.localSections.get(e):this.sectionByType[e]:void 0;if(i?.known)return r;let a=i?.count??0,o=this.entities.length;if(i?.stamp&&i.stamp===r.stamp&&r.index.length>=o)return i.known=r,r;let s=a?E3(this.view,i.rows,a):null;if(a!==r.count||s&&e6(s,r.rows,a)!==a||r.index.length<o){r.version++,r.count=a,r.index.length<o&&(r.index=new Int32Array(Math.max(o,r.index.length*2)));let e=r.index.fill(-1);if(s){r.rows=t6(r.rows,a),r.rows.set(s);for(let t=0;t<a;t++)s[t]<o&&(e[s[t]]=t)}}return r.stamp=i?.stamp??0,i&&(i.known=r),r}entryIndexOf(e,t){return(e.known??this.rowsOf(e.type,e.kind===T4.ComponentLocal)).index[t.row]??-1}valueOf(e,t,n=!1){let r=n?this.localSections.get(e):this.sectionByType[e];if(!r||!this.view||!t.alive)return-1;let i=this.entryIndexOf(r,t);return i<0?-1:r.values+i*r.stride}entitiesWith(e,t){let{rows:n,count:r}=this.rowsOf(e),i=this.entities,a=0;for(let e=0;e<r;e++){let r=i[n[e]];r&&(t[a++]=r)}return t.length=a,t}},i6=class e{static zero=new e(0,0,0);x;y;z;constructor(e=0,t=0,n=0){this.x=e|0,this.y=t|0,this.z=n|0,Object.freeze(this)}},a6=class{at=i6.zero;dimension=0;group;audience;seen=0;unloading=!1;center=Z.zero;key=``},o6;{let e=o6||={};class t extends a6{}e.Loading=t;class n extends a6{}e.Unloading=n,e.size=16,e.linger=60,e.chunkAt=function(e,t){throw X(`Chunks.chunkAt`)},e.setViewer=function(e,t,n,r){throw X(`Chunks.setViewer`)},e.removeViewer=function(e){throw X(`Chunks.removeViewer`)},e.attach=function(e,t){throw X(`Chunks.attach`)}}var s6=[`x`,`y`,`z`,`w`],c6=[`r`,`g`,`b`,`a`],l6=[`x`,`y`,`width`,`height`],u6=Object.freeze([]),d6=Object.freeze({}),f6=new TextDecoder,p6=new TextEncoder,m6=new Uint8Array(4096);function h6(e,t){return new Y(`PWB0076`,`${e}'s ${t.name} is a ${t.type}, which the page isn't given. Keep what the page shows of it in a list or a map beside it, and read that.`)}var g6={size:1,isNumber:!1,get:(e,t)=>e.getUint8(t)!==0,set:(e,t,n)=>e.setUint8(t,+!!n)},_6={size:8,isNumber:!1,get:(e,t)=>e.getBigInt64(t,!0),set:(e,t,n)=>e.setBigInt64(t,BigInt(n),!0)},v6={size:8,isNumber:!0,get:(e,t)=>e.getFloat64(t,!0),set:(e,t,n)=>e.setFloat64(t,Number(n),!0)},y6={size:4,isNumber:!0,typed:Float32Array,get:(e,t)=>e.getFloat32(t,!0),set:(e,t,n)=>e.setFloat32(t,Number(n),!0)},b6={size:1,isNumber:!0,get:(e,t)=>e.getUint8(t),set:(e,t,n)=>e.setUint8(t,Number(n))},x6={size:2,isNumber:!0,get:(e,t)=>e.getUint16(t,!0),set:(e,t,n)=>e.setUint16(t,Number(n),!0)},S6={size:4,isNumber:!0,typed:Int32Array,get:(e,t)=>e.getInt32(t,!0),set:(e,t,n)=>e.setInt32(t,Number(n),!0)},C6={size:4,isNumber:!0,typed:Uint32Array,get:(e,t)=>e.getUint32(t,!0),set:(e,t,n)=>e.setUint32(t,Number(n),!0)},w6=(e,t,n)=>t.getUint8(n)!==0,T6=(e,t,n)=>t.getBigInt64(n,!0),E6=(e,t,n)=>t.getFloat64(n,!0),eb=(e,t,n)=>t.getFloat32(n,!0),tb=(e,t,n)=>t.getUint8(n),nb=(e,t,n)=>t.getUint16(n,!0),rb=(e,t,n)=>t.getInt32(n,!0),ib=(e,t,n)=>t.getUint32(n,!0),ab=(e,t,n)=>new ny(t.getFloat32(n,!0),t.getFloat32(n+4,!0)),ob=(e,t,n)=>new Z(t.getFloat32(n,!0),t.getFloat32(n+4,!0),t.getFloat32(n+8,!0)),sb=(e,t,n)=>new ry(t.getFloat32(n,!0),t.getFloat32(n+4,!0),t.getFloat32(n+8,!0),t.getFloat32(n+12,!0)),cb=(e,t,n)=>{let r=t.getUint32(n,!0);return r<=1114111?String.fromCodePoint(r):`�`},lb=(e,t,n)=>Object.freeze({r:t.getFloat32(n,!0),g:t.getFloat32(n+4,!0),b:t.getFloat32(n+8,!0),a:t.getFloat32(n+12,!0)}),ub=(e,t,n)=>Object.freeze({x:t.getFloat32(n,!0),y:t.getFloat32(n+4,!0),width:t.getFloat32(n+8,!0),height:t.getFloat32(n+12,!0)}),db=(e,t,n)=>{let r=t.getUint32(n,!0);if(!r||e.strings<0||r>e.stringsCount)return``;let i=e.stringsEntries+(r-1)*8,a=t.getUint32(i+4,!0);if(!a)return``;let o=t.getUint32(i,!0);return function(e,t,n){let r=e.buffer;if(typeof SharedArrayBuffer<`u`&&r instanceof SharedArrayBuffer){let e=new Uint8Array(r,t,n);return n<=m6.length?(m6.set(e),f6.decode(m6.subarray(0,n))):f6.decode(e.slice())}return f6.decode(new Uint8Array(r,t,n))}(t,t.byteOffset+e.stringsData+o,a)},fb=(e,t,n)=>e.entityOf(t.getUint32(n,!0),t.getUint32(n+4,!0),t.getUint32(n+8,!0),t.getUint32(n+12,!0)),pb=(e,t,n)=>e.localEntityOf(t.getUint32(n,!0),t.getUint32(n+4,!0),t.getUint32(n+8,!0),t.getUint32(n+12,!0));function mb(e){if(e===S6)return rb;if(e===y6)return eb;if(e===C6)return ib;if(e===g6)return w6;if(e===v6)return E6;if(e===_6)return T6;if(e===b6)return tb;if(e===x6)return nb;let t=e.get;return(e,n,r)=>t(n,r)}function hb(e){switch(e.kind){case`bool`:return g6;case`byte`:return b6;case`int`:return S6;case`long`:case`object`:return _6;case`double`:case`doubleMatrix`:return v6;case`float`:case`quaternion`:case`color`:case`rect`:case`matrix`:return y6;case`player`:case`prefab`:return C6;case`enum`:return e.size===1?b6:e.size===2?x6:S6;default:return null}}function gb(e,t,n){let r=e.fields.find(e=>e.name===n),i=r&&t[r.shape];if(i&&!/^(long|object|player|prefab)$/.test(i.kind)){let t=hb(i);if(t?.isNumber&&r.offset>=0&&r.offset+r.size<=e.size)return{offset:r.offset,width:r.size/t.size,scalar:t}}throw new Y(`PWB0006`,`Choose a numeric field or vector of ${e.name} instead of '${n}'. Use sim.get for other values.`)}function _b(e){return/^(bool|byte|int|long|float|double|player|prefab|object)$/.test(e.kind)&&e.dim<=3?hb(e):null}function vb(e,t,n){let r=_b(n),i=Math.max(1,n.dim);if(r!==y6&&r!==S6)return!1;let a=r===S6,o=new r.typed(e.buffer);if(i===1){for(let e=0;e<t.length;e++){let n=t[e];if(typeof n!=`number`||!Number.isFinite(n)||a&&(n|0)!==n)return!1;o[e]=n}return!0}for(let e=0;e<t.length;e++){let n=t[e];if(!n||typeof n!=`object`)return!1;for(let t=0;t<i;t++){let r=n[s6[t]];if(typeof r!=`number`||!Number.isFinite(r)||a&&(r|0)!==r)return!1;o[e*i+t]=r}}return!0}var yb;{let e=yb||={};e[e.None=0]=`None`,e[e.F32=1]=`F32`,e[e.I32=2]=`I32`,e[e.U32=3]=`U32`,e[e.Bool=4]=`Bool`,e[e.F64=5]=`F64`}var bb=class{type;offset;plain;read;copies;fresh;made=[];versions=new Uint32Array;constructor(e,t,n,r,i,a){this.type=e,this.offset=t,this.plain=n,this.read=r,this.copies=i,this.fresh=a}of(e,t,n){let r=e.view,i=t.values+n*t.stride+this.offset;switch(this.plain){case yb.F32:return r.getFloat32(i,!0);case yb.I32:return r.getInt32(i,!0);case yb.U32:return r.getUint32(i,!0);case yb.Bool:return r.getUint8(i)!==0;case yb.F64:return r.getFloat64(i,!0)}if(this.fresh)return this.read(e,r,i);if(n>=this.versions.length){let e=Math.max(t.count,this.versions.length*2);this.versions=new Uint32Array(e),this.made=Array(e)}this.versions[n]!==t.version&&(this.made[n]=this.read(e,r,i),this.versions[n]=t.version);let a=this.made[n];return this.copies===0?a:this.copies===1?new Map(a):new Set(a)}},xb=new Map,Sb=new WeakMap,Cb=class{types;shapes;enums;flags;simulated;freeze;cloneMaps;resolveEntity;recordReaders;structReaders;compilingStructs=new Set;holders=new Map;families;constructor(e,t,n,r,i=!1){this.types=e,this.shapes=t,this.enums=n,this.flags=new Set(r),typeof i==`boolean`?(this.simulated=i,this.freeze=!1,this.cloneMaps=!1,this.resolveEntity=void 0):(this.simulated=i.simulated??!1,this.freeze=i.freeze??!1,this.cloneMaps=i.cloneMaps??!1,this.resolveEntity=i.resolveEntity),this.families=typeof i==`object`&&i.simulated&&i.game&&Sb.get(i.game)||{},this.recordReaders=Array(e.length),this.structReaders=Array(e.length)}typescriptEnum(e){return this.simulated&&!e.includes(`.`)}read(e,t,n){let r=this.recordReaders[t];return r===void 0&&(r=this.compileRecord(t,!1,this.cloneMaps),t>=0&&t<this.recordReaders.length&&(this.recordReaders[t]=r)),r(e,e.view,n)}shown(e){let t=this.shapes[e];return t.kind!==`grid`&&t.kind!==`other`&&(t.item<0||this.shown(t.item))&&(t.value<0||this.shown(t.value))}fieldNames(e){return(this.types[e]?.fields??[]).filter(e=>this.shown(e.shape)).map(e=>e.name)}field(e,t){let n=this.types[e]?.fields.find(e=>e.name===t);if(!n||!this.shown(n.shape))return null;let r=this.compileShape(n.shape),i=this.shapes[n.shape].kind,a=this.cloneMaps?i===`set`?2:+(i===`map`):0;return new bb(e,n.offset,r===eb?yb.F32:r===rb?yb.I32:r===ib?yb.U32:r===w6?yb.Bool:r===E6?yb.F64:yb.None,r,a,!this.freeze)}given(e,t){let n=this.types[e],r=n?.fields.find(e=>e.name===t);if(r&&!this.shown(r.shape))throw h6(n.name,r)}reader(e,t){let n=this.types[e]?.fields.find(e=>e.name===t);if(!n||!this.shown(n.shape))return null;let r=this.compileShape(n.shape),i=n.offset;return i?(e,t,n)=>r(e,t,n+i):r}holderOf(e){let{name:t,fields:n}=this.types[e],r=n.filter(e=>!this.shown(e.shape)),i=this.simulated?xb.get(t):void 0;if(!r.length)return i??null;let a=this.holders.get(e);if(!a){this.holders.set(e,a=Object.create(i??Object.prototype));for(let e of r)Object.defineProperty(a,e.name,{get(){throw h6(t,e)}})}return a}kindHolder(e,[t,n]){let{name:r,fields:i}=this.types[e],a=xb.get(`${r}.${t}`);if(!a)throw new Y(`PWB0013`,`This page hasn't loaded the class \`${t}\`, which a \`${r}\` of the match is. Reload the page.`);let o=i.filter(e=>n.includes(e.name)&&!this.shown(e.shape));if(!o.length)return a;let s=Object.create(a);for(let e of o)Object.defineProperty(s,e.name,{get(){throw h6(r,e)}});return s}family(e){return Object.hasOwn(this.families,e)?this.families[e]:void 0}structReader(e){let t=this.structReaders[e];if(t!==void 0)return t;if(this.compilingStructs.has(e))return(t,n,r)=>this.structReaders[e](t,n,r);this.compilingStructs.add(e);try{return t=this.compileRecord(e,this.freeze,!1),e>=0&&e<this.structReaders.length&&(this.structReaders[e]=t),t}finally{this.compilingStructs.delete(e)}}compileRecord(e,t,n){let r=this.types[e]?.fields;if(!r||r.length===0)return t?()=>d6:()=>({});let i=[],a=[],o=[],s=[],c=!1;for(let e of r){if(!this.shown(e.shape))continue;i.push(e.name),a.push(e.offset),o.push(this.compileShape(e.shape));let t=this.shapes[e.shape].kind;s.push(n?t===`set`?2:+(t===`map`):0),c||=s[s.length-1]!==0}let l=this.family(this.types[e].name),u=l&&r.find(e=>e.name===l.tag);if(u){let n=[],r=r=>{let c=l.kinds[r-1],u=this.kindHolder(e,c),d=i.map((e,t)=>t).filter(e=>c[1].includes(i[e])),f=e=>d.map(t=>e[t]);return n[r]=this.recordOf(f(i),f(a),f(o),f(s),t,()=>Object.create(u))};return((e,t,i)=>{let a=t.getInt32(i+u.offset,!0);return a>0&&a<=l.kinds.length?(n[a]??r(a))(e,t,i):null})}let d=i.length,f=this.holderOf(e);if(f){let e=this.recordOf(i,a,o,s,!1,()=>Object.create(f));return t?(t,n,r)=>Object.freeze(e(t,n,r)):e}if(d===0)return t?()=>d6:()=>({});if(!c){if(d===1){let e=i[0],n=a[0],r=o[0];return t?(t,i,a)=>{let o={};return o[e]=r(t,i,a+n),Object.freeze(o)}:(t,i,a)=>{let o={};return o[e]=r(t,i,a+n),o}}if(d===2){let e=i[0],n=a[0],r=o[0],s=i[1],c=a[1],l=o[1];return t?(t,i,a)=>{let o={};return o[e]=r(t,i,a+n),o[s]=l(t,i,a+c),Object.freeze(o)}:(t,i,a)=>{let o={};return o[e]=r(t,i,a+n),o[s]=l(t,i,a+c),o}}if(d===3){let e=i[0],n=a[0],r=o[0],s=i[1],c=a[1],l=o[1],u=i[2],d=a[2],f=o[2];return t?(t,i,a)=>{let o={};return o[e]=r(t,i,a+n),o[s]=l(t,i,a+c),o[u]=f(t,i,a+d),Object.freeze(o)}:(t,i,a)=>{let o={};return o[e]=r(t,i,a+n),o[s]=l(t,i,a+c),o[u]=f(t,i,a+d),o}}if(d===4){let e=i[0],n=a[0],r=o[0],s=i[1],c=a[1],l=o[1],u=i[2],d=a[2],f=o[2],p=i[3],m=a[3],h=o[3];return t?(t,i,a)=>{let o={};return o[e]=r(t,i,a+n),o[s]=l(t,i,a+c),o[u]=f(t,i,a+d),o[p]=h(t,i,a+m),Object.freeze(o)}:(t,i,a)=>{let o={};return o[e]=r(t,i,a+n),o[s]=l(t,i,a+c),o[u]=f(t,i,a+d),o[p]=h(t,i,a+m),o}}return t?(e,t,n)=>{let r={};for(let s=0;s<d;s++)r[i[s]]=o[s](e,t,n+a[s]);return Object.freeze(r)}:(e,t,n)=>{let r={};for(let s=0;s<d;s++)r[i[s]]=o[s](e,t,n+a[s]);return r}}return this.recordOf(i,a,o,s,t,()=>({}))}recordOf(e,t,n,r,i,a){let o=e.length;return(s,c,l)=>{let u=a();for(let i=0;i<o;i++){let a=n[i](s,c,l+t[i]),o=r[i];if(o===1){let t=a;Object.defineProperty(u,e[i],{enumerable:!0,get:()=>new Map(t)})}else if(o===2){let t=a;Object.defineProperty(u,e[i],{enumerable:!0,get:()=>new Set(t)})}else u[e[i]]=a}return i?Object.freeze(u):u}}compileShape(e){let t=this.freeze,n=this.shapes[e];switch(n.kind){case`struct`:return this.structReader(n.ref);case`optional`:{let[e,t]=this.types[n.ref].fields,r=e.offset,i=t.offset,a=this.compileShape(e.shape);return(e,t,n)=>t.getUint8(n+i)?a(e,t,n+r):null}case`text`:return db;case`list`:{let e=this.shapes[n.item],r=e.size;if(!r)return t?()=>u6:()=>[];if(e.kind===`struct`){let n=e.ref,i;return(e,a,o)=>{let s=a.getUint32(o,!0);if(!s||e.strings<0||s>e.stringsCount)return t?u6:[];let c=e.stringsEntries+(s-1)*8,l=a.getUint32(c+4,!0),u=Math.floor(l/r);if(!u)return t?u6:[];let d=e.stringsData+a.getUint32(c,!0),f=i??=this.structReader(n),p=Array(u);for(let t=0,n=d;t<u;t++,n+=r)p[t]=f(e,a,n);return t?Object.freeze(p):p}}let i=_b(e);if(i){let n=Math.max(1,e.dim),a=i.typed,o=i.get;if(n===1){let e=!!a&&r===4;return(n,i,s)=>{let c=i.getUint32(s,!0);if(!c||n.strings<0||c>n.stringsCount)return t?u6:[];let l=n.stringsEntries+(c-1)*8,u=i.getUint32(l+4,!0),d=Math.floor(u/r);if(!d)return t?u6:[];let f=n.stringsData+i.getUint32(l,!0),p=Array(d),m=i.byteOffset+f;if(e&&!(m&3)){let e=new a(i.buffer,m,d);for(let t=0;t<d;t++)p[t]=e[t]}else for(let e=0,t=f;e<d;e++,t+=r)p[e]=o(i,t);return t?Object.freeze(p):p}}if(i.isNumber){let e=i.size,s=!!a&&r===n*4;return(i,c,l)=>{let u=c.getUint32(l,!0);if(!u||i.strings<0||u>i.stringsCount)return t?u6:[];let d=i.stringsEntries+(u-1)*8,f=c.getUint32(d+4,!0),p=Math.floor(f/r);if(!p)return t?u6:[];let m=i.stringsData+c.getUint32(d,!0),h=Array(p),g=c.byteOffset+m;if(s&&!(g&3)){let e=new a(c.buffer,g,p*n);if(n===2)for(let t=0,n=0;t<p;t++,n+=2)h[t]=new ny(e[n],e[n+1]);else for(let t=0,n=0;t<p;t++,n+=3)h[t]=new Z(e[n],e[n+1],e[n+2])}else if(n===2)for(let t=0,n=m;t<p;t++,n+=r)h[t]=new ny(o(c,n),o(c,n+e));else for(let t=0,n=m;t<p;t++,n+=r)h[t]=new Z(o(c,n),o(c,n+e),o(c,n+2*e));return t?Object.freeze(h):h}}}let a=this.compileShape(n.item);return(e,n,i)=>{let o=n.getUint32(i,!0);if(!o||e.strings<0||o>e.stringsCount)return t?u6:[];let s=e.stringsEntries+(o-1)*8,c=n.getUint32(s+4,!0),l=Math.floor(c/r);if(!l)return t?u6:[];let u=e.stringsData+n.getUint32(s,!0),d=Array(l);for(let t=0,i=u;t<l;t++,i+=r)d[t]=a(e,n,i);return t?Object.freeze(d):d}}case`array`:{let e=n.count,r=this.shapes[n.item].size,i=this.compileShape(n.item);return(n,a,o)=>{let s=Array(e);for(let t=0,c=o;t<e;t++,c+=r)s[t]=i(n,a,c);return t?Object.freeze(s):s}}case`set`:{let e=this.shapes[n.item].size,t;return(r,i,a)=>{let o=new Set,s=i.getUint32(a,!0);if(!s||r.strings<0||s>r.stringsCount)return o;let c=r.stringsEntries+(s-1)*8,l=i.getUint32(c+4,!0);if(l<8)return o;let u=r.stringsData+i.getUint32(c,!0),d=i.getUint32(u,!0);if(!d)return o;let f=t??=this.compileShape(n.item),p=Math.min(d,Math.floor((l-8)/e));for(let t=0,n=u+8;t<p;t++,n+=e)o.add(f(r,i,n));return o}}case`map`:{let e=this.shapes[n.item].size,t=this.shapes[n.value].size,r,i;return(a,o,s)=>{let c=new Map,l=o.getUint32(s,!0);if(!l||a.strings<0||l>a.stringsCount)return c;let u=a.stringsEntries+(l-1)*8,d=o.getUint32(u+4,!0);if(d<8)return c;let f=a.stringsData+o.getUint32(u,!0),p=o.getUint32(f,!0);if(!p)return c;let m=r??=this.compileShape(n.item),h=i??=this.compileShape(n.value),g=p*e+7&-8,_=f+8+g,v=d-8-g,y=v<=0?0:Math.min(p,Math.floor(v/t));for(let n=0,r=f+8,i=_;n<y;n++,r+=e,i+=t)c.set(m(a,o,r),h(a,o,i));return c}}case`entity`:{let e=this.resolveEntity;return e?(t,n,r)=>{let i=t.entityOf(n.getUint32(r,!0),n.getUint32(r+4,!0),n.getUint32(r+8,!0),n.getUint32(r+12,!0));return i?e(i):null}:fb}case`localEntity`:return pb;case`char`:return cb;case`color`:return lb;case`rect`:return ub;case`quaternion`:return sb;case`matrix`:case`doubleMatrix`:{let e=n.dim*n.dim,{get:t,size:r}=hb(n);return(n,i,a)=>{let o=Array(e);for(let n=0;n<e;n++)o[n]=t(i,a+n*r);return Object.freeze(o)}}case`enum`:{let e=hb(n);if(this.flags.has(n.type)||this.typescriptEnum(n.type))return mb(e);let t=this.enums[n.ref];if(!t)return mb(e);let r=e.get,i=new Map;for(let e=0;e<t.values.length;e++)i.set(t.values[e],t.members[e]);return(e,t,n)=>{let a=r(t,n);return i.get(a)??a}}default:{let e=hb(n);if(!e)throw Error(`a ${n.type} was to be read, which the page isn't given`);let t=Math.max(1,n.dim);if(t===1)return mb(e);let r=e.get,i=e.size;if(e.isNumber){if(t===2)return e===y6?ab:(e,t,n)=>new ny(r(t,n),r(t,n+i));if(t===3)return e===y6?ob:(e,t,n)=>new Z(r(t,n),r(t,n+i),r(t,n+2*i))}let a=Math.min(t,4);return(e,t,n)=>{let o={};for(let e=0;e<a;e++)o[s6[e]]=r(t,n+e*i);return Object.freeze(o)}}}}write(e,t,n,r,i){let a=this.types[e],o=new Uint8Array(a.size);if(a.defaults)for(let e=0;e<a.size;e++)o[e]=parseInt(a.defaults.slice(e*2,e*2+2),16)||0;let s={name:t,path:[],tail:[]},c=s.tail,l=new DataView(o.buffer),u=new Set(a.fields.map(e=>e.name));for(let e of Object.keys(n))if(!u.has(e))throw new Y(`PWB0013`,`${t} has no value "${e}". It takes ${[...u].join(`, `)||`nothing`}.`);for(let e of a.fields){let t=n[e.name];t===void 0&&r[e.name]!==void 0&&(t=r[e.name]),t!==void 0&&(s.path[0]=i?.[e.name]??e.name,this.writeShape(l,e.shape,e.offset,t,s))}if(!c.length)return o;let d=0,f=c.map(e=>{let t=d;return d+=e.length+7&-8,t}),p=new Uint8Array(o.length+4+c.length*8+d);p.set(o);let m=new DataView(p.buffer),h=o.length;return m.setUint32(h,c.length,!0),h+=4,c.forEach((e,t)=>{m.setUint32(h+t*8,f[t],!0),m.setUint32(h+t*8+4,e.length,!0)}),h+=c.length*8,c.forEach((e,t)=>p.set(e,h+f[t])),p}writeInput(e,t,n,r,i){new Uint8Array(i.buffer,i.byteOffset,i.byteLength).fill(0);let a=this.types[e];for(let e in r){let o=a.fields.find(t=>t.name===r[e]);if(!o)throw new Y(`PWB0007`,`${t}.${e} isn't in the running game. Build the game again and reload the page.`);this.writeShape(i,o.shape,o.offset,n[e],{name:t,path:[e],tail:[]})}}clearAccumulated(e,t,n){for(let r of this.types[e].fields){if(!r.accumulate)continue;let{kind:e,dim:i}=this.shapes[r.shape],a=e===`bool`?!1:i===2?ny.zero:i<3?0:e===`int`?i6.zero:Z.zero;for(let e in n)n[e]===r.name&&(t[e]=a)}}label(e){let t=e.dim<4?`, like a THREE.Vector${e.dim}`:``;switch(e.kind){case`bool`:return`a boolean`;case`char`:return`a string of one character`;case`byte`:case`int`:return e.dim>1?`an object of whole numbers ${s6.slice(0,e.dim).join(`, `)}${t}`:`a whole number`;case`float`:case`double`:return e.dim>1?`an object with ${s6.slice(0,e.dim).join(`, `)}${t}`:`a finite number`;case`long`:case`object`:return`a bigint`;case`quaternion`:return`an object with x, y, z, w, like a THREE.Quaternion`;case`color`:return`an object with r, g, b, like a THREE.Color`;case`rect`:return`an object with x, y, width, height`;case`matrix`:case`doubleMatrix`:return`an array of ${e.dim*e.dim} finite numbers${e.dim>2?`, or a THREE.Matrix${e.dim}`:``}`;case`player`:return`a player's number`;case`prefab`:return`a prefab's number`;case`text`:return`a string`;case`list`:return`an array (\`${e.type}\`)`;case`array`:return`an array of ${e.count} (\`${e.type}\`)`;case`map`:return`a Map (\`${e.type}\`)`;case`set`:return`a Set (\`${e.type}\`)`;case`struct`:return`an object (\`${e.type}\`)`;case`optional`:return`${this.label(this.shapes[e.item])}, or null`;case`entity`:return`an entity from sim.entities or sim.get, or null`;case`enum`:{let t=this.enums[e.ref];return this.flags.has(e.type)?`a number, as \`${e.type}\` is a flags enum,`:!t||this.typescriptEnum(e.type)?`a member of \`${e.type}\``:`one of ${t.members.map(e=>JSON.stringify(e)).join(`, `)}`}default:return`a \`${e.type}\``}}unlike(e,t,n,r=wv(t)){let i=n.path.join(``);return e.kind===`grid`||e.kind===`other`||e.kind===`localEntity`?new Y(`PWB0013`,`${n.name} takes ${this.label(e)} for \`${i}\`, which can't be given from here. Take ${e.kind===`grid`?`a list, and fill the grid from it,`:`numbers, vectors, text, entities, or structs and lists of those`} in its place`):new Y(`PWB0013`,`${n.name} takes ${this.label(e)} for \`${i}\`, not ${r}`)}number(e,t,n,r){let i=e.kind===`float`||e.kind===`double`||e.dim===0&&hb(e)===y6||e.kind.endsWith(`atrix`);if(typeof t==`number`&&(i?Number.isFinite(t):Number.isInteger(t))){if(i)return t;let a=e.size/Math.max(1,e.dim)*8,o=e.kind===`int`||e.kind===`enum`&&a===32,s=o?-(2**31):0,c=o?2**31-1:2**a-1;if(t>=s&&t<=c)return t;r&&n.path.push(r);let l=e.kind===`byte`||e.kind===`int`?`a whole number`:this.label(e).replace(/,$/,``);throw new Y(`PWB0013`,`${n.name} takes ${l} from ${s} to ${c} for \`${n.path.join(``)}\`, not ${t}`)}throw r===void 0?this.unlike(e,t,n):(n.path.push(r),new Y(`PWB0013`,`${n.name} takes ${i?`a finite number`:`a whole number`} for \`${n.path.join(``)}\`, not ${wv(t)}`))}writeShape(e,t,n,r,i){let a=this.shapes[t],{path:o,tail:s}=i;switch(a.kind){case`struct`:{let{name:t,fields:s}=this.types[a.ref],c=this.family(t),l=c&&r&&typeof r==`object`?c.kinds.findIndex(([e])=>xb.get(`${t}.${e}`)===Object.getPrototypeOf(r)):-1;if(c){if(new Uint8Array(e.buffer,e.byteOffset+n,a.size).fill(0),r===null)return;if(l<0)throw this.unlike(a,r,i)}if(!r||typeof r!=`object`)throw this.unlike(a,r,i);for(let t of s){if(c&&(t.name===c.tag&&e.setInt32(n+t.offset,l+1,!0),!c.kinds[l][1].includes(t.name)))continue;let s=r[t.name];if(o.push(`.${t.name}`),s===void 0)throw new Y(`PWB0013`,`${i.name} was given no \`${o.join(``)}\`: a \`${a.type}\` needs each of its fields`);this.writeShape(e,t.shape,n+t.offset,s,i),o.pop()}return}case`optional`:{let[t,o]=this.types[a.ref].fields;if(new Uint8Array(e.buffer,e.byteOffset+n,a.size).fill(0),r===null)return;e.setUint8(n+o.offset,1),this.writeShape(e,t.shape,n+t.offset,r,i);return}case`text`:if(typeof r!=`string`)throw this.unlike(a,r,i);r.length&&(s.push(p6.encode(r)),e.setUint32(n,s.length,!0));return;case`array`:{if(!Array.isArray(r))throw this.unlike(a,r,i);if(r.length!==a.count)throw this.unlike(a,r,i,`${r.length} value${r.length===1?``:`s`}`);let{size:t}=this.shapes[a.item];for(let o=0;o<r.length;o++)this.writeItem(e,a.item,n+o*t,r[o],i,o);return}case`list`:{if(!Array.isArray(r))throw this.unlike(a,r,i);if(!r.length)return;let t=this.shapes[a.item],o=new Uint8Array(r.length*t.size);if(!vb(o,r,t)){let e=new DataView(o.buffer);for(let n=0;n<r.length;n++)this.writeItem(e,a.item,n*t.size,r[n],i,n)}s.push(o),e.setUint32(n,s.length,!0);return}case`set`:case`map`:{if(!(a.kind===`set`?r instanceof Set:r instanceof Map))throw this.unlike(a,r,i);if(!r.size)return;let t=this.shapes[a.item].size,o=a.kind===`map`?this.shapes[a.value].size:0,c=r.size*t+7&-8,l=new Uint8Array(8+c+r.size*o),u=new DataView(l.buffer);u.setUint32(0,r.size,!0);let d=0;for(let[e,n]of r.entries())o?(this.writeItem(u,a.item,8+d*t,e,i,d,`'s key`),this.writeItem(u,a.value,8+c+d*o,n,i,d,`'s value`)):this.writeItem(u,a.item,8+d*t,e,i,d),d++;s.push(l),e.setUint32(n,s.length,!0);return}case`entity`:{if(r===null)return;let t=a2(r)??r,o=t?.words;if(!o||t.local)throw this.unlike(a,r,i);o.forEach((t,r)=>e.setUint32(n+r*4,t,!0));return}case`enum`:{let t=hb(a);if(this.flags.has(a.type)||this.typescriptEnum(a.type)){t.set(e,n,this.number(a,r,i));return}let o=this.enums[a.ref],s=o?o.members.indexOf(r):-1;if(s<0)throw this.unlike(a,r,i);t.set(e,n,o.values[s]);return}case`bool`:if(typeof r!=`boolean`)throw this.unlike(a,r,i);e.setUint8(n,+!!r);return;case`char`:{let t=typeof r==`string`?r.codePointAt(0):void 0;if(t===void 0||String.fromCodePoint(t)!==r)throw this.unlike(a,r,i);e.setUint32(n,t,!0);return}case`long`:case`object`:if(typeof r!=`bigint`)throw this.unlike(a,r,i);if(BigInt.asIntN(64,r)!==r)throw new Y(`PWB0013`,`${i.name} takes a bigint from ${-(2n**63n)} to ${2n**63n-1n} for \`${o.join(``)}\`, not ${r}`);e.setBigInt64(n,r,!0);return;case`matrix`:case`doubleMatrix`:{let t=r?.elements??r,o=hb(a),s=a.dim*a.dim;if(!Array.isArray(t)||t.length!==s)throw this.unlike(a,r,i);for(let r=0;r<s;r++)o.set(e,n+r*o.size,this.number(a,t[r],i,`[${r}]`));return}case`other`:case`grid`:case`localEntity`:throw this.unlike(a,r,i);default:{let t=hb(a),o=a.kind===`color`?c6:a.kind===`rect`?l6:a.kind===`quaternion`?s6:null,s=o?4:Math.max(1,a.dim);if(s===1){t.set(e,n,this.number(a,r,i));return}if(!r||typeof r!=`object`)throw this.unlike(a,r,i);for(let c=0;c<s;c++){let s=(o??s6)[c],l=r[s];l===void 0&&s===`a`&&(l=1),t.set(e,n+c*t.size,this.number(a,l,i,`.${s}`))}}}}writeItem(e,t,n,r,i,a,o=``){i.path.push(`[${a}]${o}`),this.writeShape(e,t,n,r,i),i.path.pop()}},wb=new Uint8Array(new Uint16Array([1]).buffer)[0]===1,Tb=class{packet;type;layout;shapes;refresh;frame;constructor(e,t,n,r,i){this.packet=e,this.type=t,this.layout=n,this.shapes=r,this.refresh=i,this.frame=e.frame}section(){if(this.refresh(),this.packet.frame!==this.frame)throw new Y(`PWB0012`,`These rows belong to an earlier frame. Call sim.findAll again.`);let e=this.packet.sectionByType[this.type];if(e&&(e.stride<this.layout.size||!this.packet.view||e.values+e.count*e.stride>this.packet.view.byteLength))throw new Y(`PWB0007`,`The component rows do not match the game. Rebuild and reload the page.`);return e}get count(){return this.section()?.count??0}copyTo(e,t){let n=this.section(),{offset:r,width:i,scalar:a}=gb(this.layout,this.shapes,t);if(!n)return 0;let{count:o,stride:s,values:c}=n;if(e.length<o*i)throw RangeError(`Pass room for ${o*i} numbers to copy ${o} rows of ${t}.`);let l=this.packet.view,u=l.byteOffset+c+r;if(wb&&a.typed===Float32Array&&e instanceof Float32Array&&!((u|s)&3)){if(s===i*4)return e.set(new Float32Array(l.buffer,u,o*i)),o;if(i===3&&o>0){let t=s/4;return function(e,t,n,r){for(let i=0,a=0;i<r;++i,a+=n)e[3*i]=t[a],e[3*i+1]=t[a+1],e[3*i+2]=t[a+2]}(e,new Float32Array(l.buffer,u,(o-1)*t+3),t,o),o}}let d=0;for(let t=0,n=c+r;t<o;t++,n+=s)for(let t=0;t<i;t++)e[d++]=a.get(l,n+t*a.size);return o}read(e){let t=this.section(),n=t?.count??0,r=this.packet,i=this.type,a=r.view,o=!0;try{e({count:n,field:e=>{let{offset:s,width:c,scalar:l}=gb(this.layout,this.shapes,e);return(u,d=0)=>{if(!o||r.view!==a||r.sectionByType[i]!==t)throw new Y(`PWB0012`,`Read these fields inside read(), before requesting another packet.`);if(!Number.isInteger(u)||u<0||u>=n||!Number.isInteger(d)||d<0||d>=c)throw RangeError(`Choose a row in [0, ${n}) and an axis in [0, ${c}) for ${e}.`);return l.get(a,t.values+u*t.stride+s+d*l.size)}}})}finally{o=!1}}},Eb={"single-player":`single`,consensus:`consensus`,"player-hosted":`player`,"dedicated-server":`dedicated`},e8=(e,t=`failed`)=>({ok:!1,reason:t,message:e,room:``}),t8={onConnected:new Set,onDisconnected:new Set,onRoomChanged:new Set,onPlayerJoined:new Set,onPlayerLeft:new Set,onHostChanged:new Set};function n8(e,t,n){if(typeof n!=`function`)throw new Y(`PWB0010`,`Session.${e} needs a function${t&&` that takes ${t}`}, not ${wv(n)}`);let r=t8[e],i=e=>n(e);return r.add(i),()=>{r.delete(i)}}function r8(e,t){for(let n of[...e])n(t)}var i8=Object.freeze({}),a8="The page's bundle and the game were built from different code. Build the game again (`purr web`, or let the dev server finish), then reload the page without its cache.",o8={position:null,rotation:null,scale:null,body3dPosition:null,body3dRotation:null,body2dPosition:null,body2dAngle:null,owner:null},s8=new Uint8Array(1),c8=class{reloads;constructor(e){this.reloads=e}game;schema;boundValues;workerOf=new Map;works=new Map;workPacket=null;bind(e,t,n){this.game=e,this.schema=t,this.boundValues=n,this.workerOf.clear(),t.workers?.forEach((e,t)=>this.workerOf.set(e.name,t))}get pending(){return this.works.size!==0}startWork(e,t,n,r,i,a,o){let s=this.workerOf.get(e);if(s===void 0)throw new Y(`PWB0018`,`${t} can't start: the running game has no worker ${e}. ${a8}`);let{inputs:c,result:l,shape:u}=this.schema.workers[s],d=c>=0?this.boundValues.write(c,t,n,i8,r):null;if(d&&d.length>=this.game.most)throw new Y(`PWB0013`,`${t} was passed ${d.length} bytes of values, and a worker takes 64 MiB at most. Pass less.`);let f=this.game.start(s,i,d);if(!f)throw new Y(`PWB0018`,`${t} can't start: ${m3(this.game.refused())}`);let p={resolve:a,reject:o,asking:t,worker:e,shape:u??``,inputs:this.reloads?d:null,priority:i,again:!1,result:l,number:f};return this.works.set(f,p),p}startAgain(){if(!this.works.size)return;let e=[...this.works.values()];this.works.clear();for(let t of e)t.number=this.game.again(t.worker,t.shape,t.priority,t.inputs),t.number?(t.again=!0,t.result=this.schema.workers?.[this.workerOf.get(t.worker)??-1]?.result??-1,this.works.set(t.number,t)):t.reject(new Y(`PWB0019`,`${t.asking} has no result: ${m3(this.game.refused())}`))}endWork(e){let t=this.awaitedWork(e);t&&(this.works.delete(t.number),this.game.end(t.number))}workPriority(e,t){let n=this.awaitedWork(e);n&&(n.priority=t,this.game.priority(n.number,t))}awaitedWork(e){return this.works.get(e.number)===e?e:void 0}takeWork(){for(;;){let e=this.game.next();if(!e)return;let t=this.works.get(e);if(!t){this.game.end(e);continue}let{state:n,bytes:r}=this.game.result(e);this.works.delete(e);let i,a=null;if(n===x4.Result)try{i=this.workValue(r,t)}catch(e){a=e}else a=new Y(t.again?`PWB0019`:`PWB0018`,`${t.asking} has no result: ${m3(this.game.refused())}`);this.game.end(e),a?t.reject(a):t.resolve(i)}}workValue(e,t){if(t.result<0)return;let n=this.workPacket??=new r6,r=n.parse(e),i=r?void 0:n.sections.get(t.result);if(!i)throw new Y(`PWB0007`,`${t.asking}'s result can't be read. ${r??a8}`);return this.boundValues.read(n,t.result,i.values).value}dropWork(e){if(!this.works.size)return;let t=[...this.works.values()];this.works.clear();for(let n of t)n.reject(e(n.asking))}},l8=null,u8=class e{_game;get game(){return this._game}objects=new Map;definedObjects=new Map;schemaGen=0;fields=new Map;namedFields=new Map;place=o8;singletonTypeCache=new Map;classGen=1;inHand=s8;cameraNumber=-1;cameraToWorld=null;cameraPlace=new Float64Array(6);cameraMissing=0;namedCamera=null;cameraOffsets=[];sendsCamera=!1;playerCamera=[0,0,0,0,0,0,0,0,0,0,0,0];cameraKnown=!1;page;options;previousHashes=new Set;desyncCheckOn=!1;smoothing=1;timeTravelKeepSeconds=0;devices;detachConsole;packet=new r6(this);typeOf=new Map;partOf=new Map;schema;bundled=new Set;hearers=new Map;verifiedHearers=new Map;hearersOf=-1;staticViews=[];viewWaits=new Map;workQueue=new c8(!0);classes=[];values;boundValues;pageValues;classValues;asked=new Map;listeners=[];wanted=new Uint32Array;sent=new Uint32Array;wantedNames=new Set;wantedDirty=!1;wantedSent=!1;sentAll=!0;viewWantEnabled=!0;lastGameHash=null;closed=!1;reloadNumber=0;pendingHotReload=null;failure=null;lastStatus=null;statusFrame=-1;heldUntil=0;editsHeard=null;registers=null;registering=``;authentication=null;toldRoom=``;here=[];goesOn=!1;awaited=new Map;invited=[];framedAt=0;driver;constructor(e,t,n,r){this._game=e,this.page=t,this.options=r,this.devices=new f3(window,r.canvas??null),this.namedCamera=r.camera??null,this.applySchema(n),this.authenticate(),r.desyncCheck&&this.setDesyncCheck(!0),r.correctionSmoothing!==void 0&&(this.correctionSmoothing=r.correctionSmoothing),r.checkpoint&&r.checkpoint.byteLength>0&&this.loadCheckpoint(r.checkpoint),r.timeTravel?.keepSeconds&&r.timeTravel.keepSeconds>0&&this.setTimeTravel(r.timeTravel.keepSeconds),function(e){Cy.push(e)}(this)}authenticate(){let e=function(e){return a3.get(e)?.()??null}(this._game);this.authentication=e?new s3(e,this.page.host):null}get correctionSmoothing(){return this.smoothing}set correctionSmoothing(e){this.check(),this.smoothing=e,this.page.host.ask(`correction_smoothing`,e)}setDesyncCheck(e){this.check(),this.desyncCheckOn=e,this.page.host.ask(`desync_check`,+!!e)}setTimeTravel(e){this.check(),this.timeTravelKeepSeconds=e,this.page.host.ask(`travel_keep`,e)}pause(){return this.check(),!!this.page.host.ask(`pause`,1)}resume(){return this.check(),!!this.page.host.ask(`pause`,0)}step(){return this.check(),!!this.page.host.ask(`step`)}showTick(e){return this.check(),!!this.page.host.ask(`show`,e>>>0)}continueFromHere(){return this.check(),!!this.page.host.ask(`continue`)}recording(){return this.check(),this.page.host.recording()?.slice()??null}replay(e){return this.check(),e.byteLength>0&&!!this.page.host.ask(`replay`,e)}endReplay(){this.check(),this.page.host.ask(`replay_end`)}inspect(){return this.check(),this.page.host.inspect()?.slice()??null}saveCheckpoint(){this.check();let e=this.page.host.checkpointSave()?.slice()??null;return e||this.checkpointFailed(),e}checkpointFailed(){let e=this.page.host.checkpoint(),t=e?`${h3(e,y4.said,b4.said)}.`:m3(this.page.host.refused());t&&console.warn(`purr: ${t}`)}loadCheckpoint(e){return this.check(),this.statusFrame=-1,this.lastStatus=null,this.clearReadCache(),this.page.host.ask(`checkpoint_load`,e)?!0:(this.checkpointFailed(),!1)}async reload(e,t){this.check(),f8(e);let n=++this.reloadNumber,r,i;if(t){if(!(r=t).host.ready())throw new Y(`PWB0003`,`Can't reload. The new build isn't ready.`);i=v8(e,r.host.work)}else{if(typeof window>`u`||typeof document>`u`)throw new Y(`PWB0001`,`Simulation.reload only works in a web page`);let t=null,a=await b8(e,{...this.options,start:!1},()=>t&&this.page===t?this:null,!!this.page.room);if(t=a.page,r=a.page,i=a.schema,this.closed||n!==this.reloadNumber)return r.dispose?.(),!1}if(this.hostless){for(window.dispatchEvent(new CustomEvent(`purr:waits`));this.hostless&&n===this.reloadNumber;)await new Promise(e=>setTimeout(e,100));if(this.closed||n!==this.reloadNumber)return r.dispose?.(),!1}let{server:a,state:o}=this.status,s,c,l;try{s=a?this.saveCheckpoint():null,l=this.page.host.inputKept()?.slice()??null,c=this.page.room?this.page.host.carry()?.slice()??null:null}catch(e){throw t||r.dispose?.(),e}this._game.name===e.name&&this.previousHashes.add(this._game.typesHash);let u=c!==null&&r!==this.page&&r.host.has(`carried`)&&(r.takeRoom?.(this.page)??!1),d=r!==this.page;d&&(this.page.dispose?.(),this.goesOn=o===`connected`,this.endAsked(`The game was built again before this was done. Try again.`)),function(e,t){let n=a3.get(e);n&&!a3.has(t)&&a3.set(t,n)}(this._game,e),function(e,t){let n=Sb.get(e);n&&!Sb.has(t)&&Sb.set(t,n)}(this._game,e),this._game=e,this.page=r,this.packet.hold(i.typesHash===this.schema.typesHash),this.takeInHand(),this.applySchema(i),d&&this.workQueue.startAgain(),this.authenticate(),this.desyncCheckOn&&this.setDesyncCheck(!0),this.smoothing!==1&&(this.correctionSmoothing=this.smoothing);let f=u&&!!r.host.ask(`carried`,c);u&&!f&&r.leaveRoom?.(),this.heldUntil=f&&!a?performance.now()+5e3:0;let p=f&&!a;if(!p&&s!==null&&s.byteLength>0)p=this.loadCheckpoint(s);else if(!p&&o===`offline`&&r.host.has(`request`)){for(this.request(t3.Leave,`reload`);r.host.sessionNext(););p=!0}return!p&&a&&r.host.has(`request`)&&this.request(t3.Start,`reload`),l&&r.host.ask(`input_again`,l),this.registers&&this.registered(this.registers),this.timeTravelKeepSeconds>0&&this.setTimeTravel(this.timeTravelKeepSeconds),this.lastGameHash=null,this.statusFrame=-1,this.lastStatus=null,this.clearReadCache(),this.onLayoutReload(this.schema),function(e,t){for(let{type:n,info:r}of c2){if(!e.matchesGame(r.game))continue;let i=t.find(e=>e.name===r.component.name);if(i){let e=n.prototype;for(let t of i.fields)t.name.startsWith(`_`)||t.name in e||u2(e,t.name,r.component,t.name)}let a=r.statics?.name??`${r.name}Statics`,o=t.find(e=>e.name===a);if(o)for(let e of o.fields){if(e.name.startsWith(`_`)||e.name in n)continue;let t=e.name;Object.defineProperty(n,t,{configurable:!0,get(){let e=Cy.find(e=>e.matchesGame(r.game));return e?e.singleValuesByName(a)?.[t]:void 0},set(e){throw new Y(`PWB0015`,`The page can't set ${r.name}.${t}. Change it in a @command method the page calls.`)}})}}}(this,this.schema.types),this.viewWantEnabled&&this.sendWant(),typeof window<`u`&&window.dispatchEvent(new CustomEvent(`purr:reloaded`,{detail:{typesHash:e.typesHash,restored:p}})),p}async prepare(e){this.check(),f8(e);let t=null;return t=(await b8(e,{...this.options,start:!1},()=>t&&this.page===t?this:null,!!this.page.room)).page,{game:e,page:t}}hearEdits(e){this.editsHeard=e}takeEdits(e){return this.closed||this.page.host.ask(`edits_take`,e)===1}timed(e){this.closed||this.page.host.ask(`profile`,+!!e)}timeSpent(e,t){return this.closed?null:(t&&this.page.host.ask(`profile_clear`),this.page.host.profileWindow(e))}registered(e){this.registers=e,this.page.host.ask(`consensus_registers`,1)}get hostless(){return!this.closed&&!!this.page.host.status()?.[p4.consensus]}askToRegister(e){let t=this.page.host.unregistered();if(!t){this.registering=``;return}let n=[...t.build].map(e=>e.toString(16).padStart(2,`0`)).join(``);if(this.registering===n)return;this.registering=n;let r=this.page,i=e=>{this.closed||this.page!==r||this.registering!==n||(this.registering=``,r.host.ask(`consensus_registered`,e))};e(this.options.projectKey??``,n,t.players).then(i,e=>i(`The dev server didn't register the build (${e?.message??e}). Try again.`))}takeEditsSaid(){for(let e=0;e<64&&this.editsHeard;e++){let e=this.page.host.editsNext();if(!e)return;this.editsHeard(new TextDecoder().decode(e.slice()))}}static async hotReload(e,t){if(!l8||l8===`loading`||!function(e){return Object.entries(Sb.get(e)??{}).every(([e,{kinds:t}])=>{let n=t.filter(([t])=>xb.has(`${e}.${t}`)).length;return n===0||n===t.length})}(e))return!1;let n=l8,r=()=>n.reload(e,t),i=n.pendingHotReload?n.pendingHotReload.then(r,r):r();n.pendingHotReload=i;try{return await i}finally{n.pendingHotReload===i&&(n.pendingHotReload=null)}}get travel(){this.check();let e=this.page.host.travel()?.slice();if(!e)return{state:`off`,first:0,kept:0,last:0,shown:0,tickRate:0,paused:!1,replaying:!1,playing:!1,checked:0,differs:0,unreadable:0,otherBuild:0,background:!1,followed:0,hash:`0000000000000000`,expected:`0000000000000000`,got:`0000000000000000`,why:``,refused:``,fieldsReset:0,entitiesDropped:0,tasksDropped:0};let t=_4,n=t=>p3(e,t+4).toString(16).padStart(8,`0`)+p3(e,t).toString(16).padStart(8,`0`),r=C4[p3(e,t.state)]??`off`,i=e[t.playing]!==0;return{state:r,first:p3(e,t.first),kept:p3(e,t.kept),last:p3(e,t.last),shown:p3(e,t.shown),tickRate:p3(e,t.tickRate),paused:r===`paused`||r===`replay`&&!i,replaying:r===`replay`,playing:i,checked:p3(e,t.checked),differs:p3(e,t.differs),unreadable:p3(e,t.unreadable),otherBuild:e[t.otherBuild],background:e[t.background]!==0,followed:e[t.followed],hash:n(t.hash),expected:n(t.expected),got:n(t.got),why:h3(e,t.why,v4.why),refused:h3(e,t.refused,v4.refused),fieldsReset:p3(e,t.fieldsReset),entitiesDropped:p3(e,t.entitiesDropped),tasksDropped:p3(e,t.tasksDropped)}}static async load(e,t){let n=t??{};if(f8(e),function(e,t){if(!e||typeof e!=`object`)throw new Y(`PWB0010`,`Simulation.load's options must be an object, like { canvas: renderer.domElement }, not ${wv(e)}`);for(let n of Object.keys(e)){if(n===`host`||n===`join`)throw new Y(`PWB0010`,`Simulation.load has no \`${n}\` option. Call \`await Simulation.load(game)\`, then \`Session.${n===`host`?`open()`:`join(code)`}\`.`);if(!t.includes(n))throw new Y(`PWB0010`,`Simulation.load has no option "${n}". Use ${t.join(`, `)}.`)}if(e.canvas!==void 0&&(typeof HTMLElement>`u`||!(e.canvas instanceof HTMLElement)))throw new Y(`PWB0010`,`Simulation.load's \`canvas\` must be an element, like renderer.domElement, not ${wv(e.canvas)}`);e.camera!==void 0&&p8(e.camera,"Simulation.load's `camera`");for(let t of[`relay`,`projectKey`,`region`])if(e[t]!==void 0&&typeof e[t]!=`string`)throw new Y(`PWB0010`,`Simulation.load's \`${t}\` must be a string, not ${wv(e[t])}`);if(e.start!==void 0&&typeof e.start!=`boolean`)throw new Y(`PWB0010`,`Simulation.load's \`start\` must be true or false, not ${wv(e.start)}`);if(e.hosting!==void 0&&!Object.hasOwn(Eb,e.hosting))throw new Y(`PWB0010`,`Simulation.load's \`hosting\` must be ${Object.keys(Eb).map(e=>`"${e}"`).join(`, `).replace(/, (?=[^,]*$)/,` or `)}, not ${wv(e.hosting)}`);if(e.region&&e.hosting!==void 0&&e.hosting!==`consensus`)throw new Y(`PWB0010`,`Simulation.load's \`region\` is where a Consensus room opens. Remove \`region\`, or \`hosting: "${e.hosting}"\`.`);if(e.checkpoint!==void 0&&!(e.checkpoint instanceof Uint8Array))throw new Y(`PWB0010`,`Simulation.load's \`checkpoint\` must be a Uint8Array from sim.saveCheckpoint(), not ${wv(e.checkpoint)}`)}(n,this.optionNames),this.checkOwnOptions(n),typeof window>`u`||typeof document>`u`)throw new Y(`PWB0001`,`Simulation.load only works in a web page. Call it from the page's own script, not on a server or in a worker.`);if(l8)throw new Y(`PWB0002`,`This page already has a simulation. Call close() on it before loading another.`);l8=`loading`;try{let t=await S8(e,n,(t,r)=>this.create(e,t,r,n));return l8=t,window.dispatchEvent(new CustomEvent(`purr:loaded`,{detail:t})),t}catch(e){throw l8=null,e}}static optionNames=[`start`,`relay`,`projectKey`,`hosting`,`region`,`print`,`printErr`,`canvas`,`camera`,`correctionSmoothing`,`desyncCheck`,`timeTravel`,`checkpoint`];static checkOwnOptions(e){}static create(t,n,r,i){return new e(t,n,r,i)}frame(){this.check();let e=this.page.host;if(!e.ready())return;this.hearersOf!==c2.length&&this.bindHearers(),this.wantedDirty&&this.viewWantEnabled&&this.sendWant();let t=this.devices.read(),[n,r]=this.devices.size();if(this.namedCamera&&(this.cameraNumber>=0||this.sendsCamera)&&this.askNamedCamera(this.namedCamera),this.cameraNumber>=0&&this.writeCamera(n,r),this.cameraKnown&&this.sendsCamera&&e.ask(`player_camera`,...this.playerCamera),this.framedAt=performance.now(),e.frame(0,n,r,t),this.failure)throw this.failure;this.syncPacket()}pageCamera(e,t,n,r){r&&this.takeCamera(r),this.cameraToWorld??=new Float64Array(16);for(let t=0;t<16;t++)this.cameraToWorld[t]=e[t]??0;let i=this.cameraPlace;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=n.x,i[4]=n.y,i[5]=n.z}camera(e){this.check(),p8(e,`sim.camera(camera)`),this.namedCamera=e}setInput(e){this.check();let t=e instanceof ay?e.constructor[yy]??null:null,n=this.schema.inputs??[],r=n.map(e=>this.schema.types[e].name),i=r[0];if(!t)throw e instanceof ay?new Y(`PWB0016`,`sim.setInput was given ${wv(e)}, whose class isn't part of the game. Declare the class in a file that @purrnet/vite builds, as \`export class Controls extends Input { ... }\`.`):new Y(`PWB0013`,`sim.setInput needs an object of the game's input class, like ${i?`sim.setInput(new ${i}())`:`sim.setInput(new Controls())`}, not ${wv(e)}`);if(!this.isOurGame(t.game))throw new Y(`PWB0008`,`${t.name} is another game's input. Pass ${i?`this game's, ${r.join(` or `)}`:`the input of the game this page loaded`}.`);let a=n[r.indexOf(t.name)];if(a===void 0)throw new Y(`PWB0013`,i?`${t.name} isn't ${r.length>1?`an input of this game`:`this game's input`}, so sim.setInput can't send it. Pass a ${r.join(` or `)}.`:`This game takes no input, so sim.setInput can't send ${t.name}. Read it in simulated code: @simulate move(controls: ${t.name}).`);let o=this.scratchOf(this.schema.types[a].size);if(this.values.writeInput(a,t.name,e,t.fields,o),!this.giveLocal(a,o)&&this.page.host.ready())throw new Y(`PWB0007`,`sim.setInput didn't set ${t.name}: ${m3(this.page.host.refused())}`);this.values.clearAccumulated(a,e,t.fields)}askNamedCamera(e){let t=e.matrixWorld.elements,n=e.projectionMatrixInverse.elements,r=this.cameraToWorld??=new Float64Array(16);for(let e=0;e<4;e++)for(let i=0;i<4;i++)r[e*4+i]=t[i]*n[e*4]+t[4+i]*n[e*4+1]+t[8+i]*n[e*4+2]+t[12+i]*n[e*4+3];let i=this.cameraPlace;i[0]=t[12],i[1]=t[13],i[2]=t[14];let a=Math.hypot(t[8],t[9],t[10])||1;i[3]=-t[8]/a,i[4]=-t[9]/a,i[5]=-t[10]/a,this.takeCamera(e)}takeCamera(e){let t=e.matrixWorld.elements,n=Math.hypot(t[0],t[1],t[2]),r=Math.hypot(t[4],t[5],t[6]),i=Math.hypot(t[8],t[9],t[10]),a=t[0]*(t[5]*t[10]-t[9]*t[6])-t[4]*(t[1]*t[10]-t[9]*t[2])+t[8]*(t[1]*t[6]-t[5]*t[2]);a<0&&(n=-n);let o=NaN,s=NaN,c=NaN;if(n&&r&&i&&Number.isFinite(a)){let e=-t[0]/n,a=-t[1]/n,l=-t[2]/n,u=t[5]/r,d=-t[8]/i,f=-t[9]/i,p=-t[10]/i,m=Math.abs(f)<.9999999,h=180/Math.PI;o=Math.asin(-Math.min(Math.max(f,-1),1))*h,s=(m?Math.atan2(d,p):Math.atan2(-l,e))*h,c=m?Math.atan2(a,u)*h:0}let l=0,u=0,d=0,f=0,p=0,m=!1;if(e.isPerspectiveCamera===!0)l=e.fov??0,u=e.aspect??0,d=e.near??0,f=e.far??0;else if(e.isOrthographicCamera===!0){m=!0;let t=e.zoom||1,n=(e.top??0)-(e.bottom??0);p=n/2/t,u=n?((e.right??0)-(e.left??0))/n:0,d=e.near??0,f=e.far??0}else{let t=e.projectionMatrixInverse.elements,n=t[15]-t[11],r=t[15]+t[11];d=-(t[14]-t[10])/n,f=-(t[14]+t[10])/r;let i=(t[5]+t[13]-t[9])/(t[7]+n)-(t[13]-t[9])/n,a=(t[0]+t[12]-t[8])/(t[3]+n)-(t[12]-t[8])/n;m=Math.abs(t[11])<1e-12,u=i?a/i:0,m?p=i:l=2*Math.atan(i/d)*(180/Math.PI)}let h=this.playerCamera;h[0]=t[12],h[1]=t[13],h[2]=t[14],h[3]=o,h[4]=s,h[5]=c,h[6]=l,h[7]=u,h[8]=d,h[9]=f,h[10]=p,h[11]=+!!m,this.cameraKnown=!0}writeCamera(e,t){let n=this.schema.types[this.cameraNumber]?.size??0;if(!n)return;!this.cameraToWorld&&++this.cameraMissing===120&&console.warn(`The game's input reads devices.camera, but the page hasn't said which camera it draws with, so the camera's answers are zero. Name it: Simulation.load(game, { canvas, camera }), or sim.camera(camera) (again to switch cameras). With @purrnet/three's Simulation, drawing its scene with renderer.render(scene, camera) is enough.`);let r=this.scratchOf(n),i=this.cameraOffsets,a=this.cameraToWorld;if(a){for(let e=0;e<4;e++)if(!(i[e]<0))for(let t=0;t<4;t++)r.setFloat32(i[e]+t*4,a[e*4+t],!0);for(let e=0;e<2;e++)if(!(i[4+e]<0))for(let t=0;t<3;t++)r.setFloat32(i[4+e]+t*4,this.cameraPlace[e*3+t],!0)}i[6]>=0&&(r.setFloat32(i[6],e,!0),r.setFloat32(i[6]+4,t,!0)),this.giveLocal(this.cameraNumber,r)}scratch=new DataView(new ArrayBuffer(0));scratchOf(e){return this.scratch.byteLength===e?(new Uint8Array(this.scratch.buffer).fill(0),this.scratch):this.scratch=new DataView(new ArrayBuffer(e))}giveLocal(e,t){return this.page.host.localValue(e,0,0,0,0,new Uint8Array(t.buffer))!==0}backgroundFrame(){this.closed||this.failure||(this.framedAt=performance.now(),this.hearersOf!==c2.length&&this.bindHearers(),this.wantedDirty&&this.viewWantEnabled&&this.sendWant(),this.syncPacket())}syncPacket(){let e=this.page.host;if(this.closed||!e.ready())return;let t=e.view();if(this.packet.held&&performance.now()<this.heldUntil&&!r6.inMatch(t)){this.workQueue.pending&&this.workQueue.takeWork(),this.authentication?.frame(),this.editsHeard&&this.takeEditsSaid(),this.registers&&this.askToRegister(this.registers);return}let n=this.packet.parse(t);if(n)throw this.fail(new Y(`PWB0007`,n));this.takeInHand();let r=this.packet.header?.gameHash??null;r!==null&&this.lastGameHash!==null&&r!==this.lastGameHash?(this.lastGameHash=r,this.reloadLayout()):(r!==null&&(this.lastGameHash=r),this.takeSent()),this.workQueue.pending&&this.workQueue.takeWork(),this.authentication?.frame(),this.meet(),this.atHand(),this.placeFrame(this.packet),this.hear(),this.hearSession();for(let e of this.staticViews)this.atHand(),e();this.atHand();for(let e of this.listeners)e(this.packet);this.editsHeard&&this.takeEditsSaid(),this.registers&&this.askToRegister(this.registers)}hearSession(){let e=this.page.host,t=[];for(let n=e.sessionNext();n;n=e.sessionNext())t.push(n.slice());if(t.length===0)return;let n=this.here,r=[];for(let t=e.ask(`player_at`,0);t;t=e.ask(`player_at`,r.length))r.push(t);this.here=r;let i=!1;for(let e of t){let t=p3(e,h4.number),a=h3(e,h4.text,g4.text),o=e3[t]??`failed`;switch(p3(e,h4.kind)){case S4.Connected:if(i=!0,!this.goesOn)r8(t8.onConnected,void 0);else{this.goesOn=!1;for(let e of n)r.includes(e)||r8(t8.onPlayerLeft,e);for(let e of r)n.includes(e)||r8(t8.onPlayerJoined,e)}break;case S4.Disconnected:this.goesOn=!1,r8(t8.onDisconnected,{reason:o,message:a});for(let e of this.invited.splice(0))e(e8(a,o));break;case S4.Room:if(a===this.toldRoom)break;this.toldRoom=a,r8(t8.onRoomChanged,a);break;case S4.Joined:r8(t8.onPlayerJoined,t);break;case S4.Left:r8(t8.onPlayerLeft,t);break;case S4.Host:r8(t8.onHostChanged,t!==0);break;case S4.Asked:{let t=p3(e,h4.request),n=this.awaited.get(t);this.awaited.delete(t);let r=e[h4.ok]!==0;n?.({ok:r,reason:o,message:a,room:r?h3(e,h4.room,g4.room):``})}}}if(i)for(let e of this.invited.splice(0))e({ok:!0,reason:`left`,message:``,room:this.toldRoom})}get players(){return this.here}ask(e,t,n=null){return this.check(),new Promise(r=>{try{let i=this.request(e,t,n);i?this.awaited.set(i,r):this.invited.push(r),this.drive()}catch(e){if(!(e instanceof Y)||e.code!==`PWB0014`)throw e;console.warn(`Purr: ${e.message}`),r(e8(e.message))}})}drive(){this.framedAt=performance.now(),this.driver??=setInterval(()=>{if((this.closed||this.failure)&&this.endAsked(`This machine's game ended first.`),this.awaited.size===0&&this.invited.length===0)clearInterval(this.driver),this.driver=void 0;else if(performance.now()-this.framedAt>100)try{this.frame()}catch{}},16)}endAsked(e){let t=[...this.awaited.values(),...this.invited];this.awaited.clear(),this.invited=[];for(let n of t)n(e8(e))}takeInHand(){let e=this.packet.view;this.inHand=e?new Uint8Array(e.buffer,e.byteOffset,1):s8}atHand(){if(this.inHand[0]!==void 0||!this.page.host.ready())return;let e=this.packet.reread(this.page.host.view());if(e)throw this.fail(new Y(`PWB0007`,e));this.takeInHand()}placeFrame(e){}meet(){this.hearersOf!==c2.length&&(this.bindHearers(),this.syncWantAfterBind()),this.findTurned();for(let e of this.packet.fresh)this.classify(e)}hear(){if(this.packet.heard.length&&(this.hearers.size||this.verifiedHearers.size)){for(let e=0;e<this.packet.heard.length;e++){let t=this.packet.heard[e],n=(t.verified?this.verifiedHearers:this.hearers).get(t.type);if(n)for(let e of n)this.atHand(),e(t)}this.lastHeard=null}}valuesHeard(e){return this.lastHeard!==e&&(this.lastHeard=e,this.lastValues=this.pageValues.read(this.packet,e.type,e.value)),this.lastValues}lastHeard=null;lastValues={};classify(e){let t;for(let n of this.classes)if(!(this.packet.valueOf(n.component,e)<0)){if(t)Array.isArray(t)?t.push(n.type):t.prototype instanceof n.type||(t=[t,n.type]);else if(t=n.type,!this.bundled.has(n.type))break}return t&&(e.classes=t),t}findTurned(){let e=this.packet;if(!e.view)return;let t=null,n=e=>this.sentAll||!!(this.sent[e.component>>>5]&1<<(e.component&31));for(let r of this.classes){if(!n(r))continue;let{version:i,index:a}=e.rowsOf(r.component),o=r.version<0;if(i===r.version)continue;r.version=i;for(let e of r.entities)e.alive&&(a[e.row]??-1)<0&&(t??=new Set).add(e);let s=e.entitiesWith(r.component,r.entities);for(let e=0;e<s.length;e++){let n=s[e],i=n.classes;i&&i!==r.type&&!(Array.isArray(i)?i:[i]).some(e=>e===r.type||e.prototype instanceof r.type)&&(o?n.classes=void 0:(t??=new Set).add(n))}}if(t){e.renew(t);for(let t of this.classes)n(t)&&e.entitiesWith(t.component,t.entities)}}classOf(e,t){let n=e.classes;if(!n&&e.alive&&(this.hearersOf!==c2.length&&(this.bindHearers(),this.syncWantAfterBind()),n=this.classify(e)),Array.isArray(n)){if(!t)return n[0];for(let e of n)if(e===t||e.prototype instanceof t)return e}else return!t||n===t||n?.prototype instanceof t?n:void 0}bindHearers(){this.hearersOf=c2.length,this.classGen++,this.hearers=new Map,this.verifiedHearers=new Map,this.classes=[],this.staticViews.length=0;let e=e=>this.isOurGame(e);this.bundled.clear();for(let{info:t}of o2){if(!e(t.game))continue;let n=t.slots.filter(e=>e.simulated);if(n.length>1)for(let e of n)this.bundled.add(e.simulated)}for(let{type:t,info:n}of c2){if(!e(n.game))continue;let r=this.typeOf.get(n.component.name);r!==void 0&&(this.classes.push({type:t,info:n,component:r,version:-1,entities:[]}),this.markWanted(r))}let t=e=>{let t=0;for(let n=Object.getPrototypeOf(e);n&&n!==Function.prototype;n=Object.getPrototypeOf(n))t++;return t};this.classes.sort((e,n)=>t(n.type)-t(e.type));let n=(e,t,n)=>{let r=this.typeOf.get(e);if(r===void 0)return;this.markWanted(r);let i=t?this.verifiedHearers:this.hearers,a=i.get(r)??[];a.push(n),i.set(r,a)};for(let{type:t,info:r,component:i}of this.classes){let a=t,o=(e,n,r=null)=>{let i=n.map(e=>{let[t,n]=typeof e==`string`?[e,void 0]:[e.of,e.part],r=this.typeOf.get(n??t)??-1;for(let e of[...n?[n]:[],...r4(t)])this.markWanted(this.typeOf.get(e)??-1);return{index:r,script:this.classes.find(e=>e.component===r),name:t,part:n}}),o=[],s=[],c=(n,o)=>{if(r?.waiting(n))return;for(let e of i)if(n.alive?this.packet.valueOf(e.index,n)<0:!e.script||!this.classOf(n,e.script.type))return;s.length=0;for(let e of o)s.push(e);for(let e of i){let t=e.script?this.objectOf(e.script.type,n):this.componentOf(n,e.name,e.part);if(!t)return;s.push(t)}if(!r){a[e].apply(t,s);return}let c=r.enter(n),l;try{l=a[e].apply(t,s)}finally{r.leave(c,l)}};return(e,t)=>{if(t)c(t,e);else for(let t of this.packet.entitiesWith(i[0].index,o))c(t,e)}};for(let e of r.staticViews??[]){let t=null;if(e.waits){let n=`${r.name}.${e.method}`;(t=this.viewWaits.get(n)??null)||this.viewWaits.set(n,t=new f2)}let n=o(e.method,e.components,t),i=[];this.staticViews.push(()=>n(i))}for(let s of r.heard){let r=l2.get(s.event),c=s.changedParams===0?()=>[]:s.changedParams===1?e=>[this.valuesHeard(e).value]:s.changedParams===void 0?r&&e(r.info.game)?this.eventsOf(r.type,r.info,s.event):e=>[Object.freeze({...this.valuesHeard(e)})]:e=>{let t=this.valuesHeard(e);return[t.old,t.value]};if(s.components){let e=o(s.method,s.components),t=s.eventParam||s.changedParams!==void 0;n(s.event,s.verified,n=>e(t?c(n):[],n.target(this.packet)??void 0));continue}let l=t.prototype[s.method];n(s.event,s.verified,s.isStatic?e=>a[s.method].apply(t,c(e)):e=>{let n=e.target(this.packet);if(!n||(n.alive?this.packet.valueOf(i,n)<0:!this.classOf(n,t)))return;let r=this.objectOf(t,n);r[s.method]===l&&r[s.method].apply(r,c(e))})}for(let e of r.shown){let r=(this.schema.types[this.typeOf.get(e.event)??-1]?.fields??[]).find(e=>e.name===`self`),i=this.pageValues.fieldNames(this.typeOf.get(e.event)??-1).filter(e=>e!==`self`&&e!==`line`);n(e.event,e.verified,n=>{let o=this.valuesHeard(n),s=e.args===void 0?null:Array.from({length:e.args},(e,t)=>o[`a${t}`]),c=null;if(!s){let e={};for(let t=0;t<i.length;t++){let n=i[t];e[n]=o[n]}c=Object.freeze(e)}if(e.isStatic){s?a[e.method].apply(t,s):a[e.method].call(t,c);return}let l=this.packet.view,u=n.value+(r?.offset??0),d=r&&this.packet.heardEntity(l.getUint32(u,!0),l.getUint32(u+4,!0),l.getUint32(u+8,!0),l.getUint32(u+12,!0));if(!d)return;let f=this.objectOf(t,d);s?f[e.method].apply(f,s):t.prototype[e.method].call(f,c)})}}}eventsOf(e,t,n){let r=this.typeOf.get(n)??-1,i=Object.entries(t.fields).map(([e,t])=>({field:e,read:this.pageValues.reader(r,t)})),a=function(e){let t=function(){};return t.prototype=e.prototype,e=>{let n=new t;return e(n),Object.freeze(n)}}(e);return e=>[a(t=>{let n=this.packet;for(let r=0;r<i.length;r++){let{field:a,read:o}=i[r];t[a]=o?.(n,n.view,e.value)}})]}entityObject(e){if(e.pageGen===this.classGen&&this.hearersOf===c2.length)return e.pageObj;let t=this.classOf(e);if(!t)return e;let n=this.madeObject(t,e);return e.pageGen=this.classGen,e.pageObj=n,n}pageValue(e){if(typeof e!=`object`||!e)return e;if(Array.isArray(e))return Object.isFrozen(e)?e:Object.freeze(e.map(e=>this.pageValue(e)));if(e instanceof Map){let t=new Map;for(let[n,r]of e)t.set(this.pageValue(n),this.pageValue(r));return t}if(e instanceof Set){let t=new Set;for(let n of e)t.add(this.pageValue(n));return t}if(e instanceof x3)return this.entityObject(e);if(e.constructor===Object&&!Object.isFrozen(e)){for(let t in e)e[t]=this.pageValue(e[t]);Object.freeze(e)}return e}get status(){if(this.check(),this.atHand(),this.lastStatus&&this.statusFrame===this.packet.frame)return this.lastStatus;let e=this.page.host.status()?.slice();if(!e)throw this.failure??new Y(`PWB0009`,`The game isn't running, so it has no status.`);let t=p4;return this.lastStatus={state:E4[p3(e,t.state)]??`offline`,player:p3(e,t.player),ping:p3(e,t.pingMs),server:e[t.server]!==0,room:h3(e,t.room,m4.room),message:h3(e,t.message,m4.message),reason:e3[p3(e,t.reason)]??`failed`},this.statusFrame=this.packet.frame,this.lastStatus}entities(e){let t=s2(e,`entities`),n=this.typeNumber(e,`entities`,`component`);this.atHand(),this.wantType(n);let r=this.packet.entitiesWith(n,[]);if(t)for(let e=0;e<r.length;e++)r[e]=this.definedObjectOf(t,r[e]);else if(typeof e==`function`)for(let t=0;t<r.length;t++)r[t]=this.objectOf(e,r[t]);return r}findAll(e){let t=this.typeNumber(e,`findAll`,`component`);return this.atHand(),this.wantType(t),new Tb(this.packet,t,this.schema.types[t],this.schema.shapes,this.refreshRows)}refreshRows=()=>{this.check(),this.atHand()};definedObjectOf(e,t){let n=this.definedObjects.get(e);n||this.definedObjects.set(e,n=new WeakMap);let r=n.get(t);return r||n.set(t,r=function(e,t,n){let r={[by]:t,[xy]:n,get parent(){return n.parentOf(t)},setParent(){throw Ey(`setParent(...)`)},get localPosition(){return n.localPositionOf(t)??Z.zero},get localRotation(){return n.localRotationOf(t)??ry.identity},get localScale(){return n.localScaleOf(t)??Z.one},get position(){return n.positionOf(t)??Z.zero},get rotation(){return n.rotationOf(t)??ry.identity},get owner(){return n.ownerOf(t)},get isOwner(){return n.isOwner(t)},get alive(){return n.isAlive(t)},get local(){return!1},send(){throw Ey(`${e.name}.send(...)`)},giveOwnership(){throw Ey(`${e.name}.giveOwnership(...)`)},removeOwnership(){throw Ey(`${e.name}.removeOwnership()`)},snap(){throw Ey(`${e.name}.snap()`)},destroy(){throw Ey(`${e.name}.destroy()`)}};for(let i of e.slots)if(i.kind===`simulated`&&i.simulated){let e=i.simulated;Object.defineProperty(r,i.key,{enumerable:!0,get:()=>n.simulatedFor(e,t)})}else if(i.kind===`component`&&i.componentName){let{componentName:a,part:o,key:s}=i;Object.defineProperty(r,s,o===null?{get(){throw new Y(`PWB0016`,`${e.name}.${s} is a collider of its own that no TypeScript of the game names, so the match doesn't keep which it is. Add the file that reads it to tsconfig.json.`)}}:{enumerable:!0,get:()=>n.componentOf(t,a,o)})}return r}(e,t,this)),r}objectOf(e,t){let n=this.entityObject(t);return n instanceof e?n:this.madeObject(this.classOf(t,e)??e,t)}madeObject(e,t){let n=this.objects.get(e);n||this.objects.set(e,n=new WeakMap);let r=n.get(t);return r||n.set(t,r=function(e,t,n){Sy=!0;try{let r=new e;return Object.defineProperty(r,by,{value:t}),Object.defineProperty(r,xy,{value:n}),r}finally{Sy=!1}}(e,t,this)),r}get(e,t,n){if(n!==void 0){let r=this.asked.get(t)?.get(n)??this.askField(t,n);return this.fieldOf(e instanceof x3?e:this.entity(e,`get(entity, ${d8(t)}, "${n}")`),r)}let r=this.typeNumber(t,`get`,`component`),i=e instanceof x3?e:this.entity(e,`get(entity, ${d8(t)})`);if(this.atHand(),this.wantType(r),typeof t==`function`)return this.classValue(t,r,i);let a=this.packet.valueOf(r,i);return a<0?void 0:this.values.read(this.packet,r,a)}classValue(e,t,n){let r=this.packet.valueOf(t,n);if(r<0)return;if(function(e){let t=i2.get(e);if(t===void 0){let{component:n}=e[hy];t=[...n2(e)].every(([e,t])=>t.component===n&&t.purr===e),i2.set(e,t)}return t}(e))return this.classValues.read(this.packet,t,r);let i={},a,o;for(let[t,{component:r,purr:s}]of n2(e)){if(r!==a){let e=this.typeNumber(a=r,`get`,`component`);this.wantType(e);let t=this.packet.valueOf(e,n);o=t<0?void 0:this.classValues.read(this.packet,e,t)}if(!o||!(s in o))continue;let e=o;Object.hasOwn(e,s)?i[t]=e[s]:Object.defineProperty(i,t,{get:()=>e[s]})}return i}askField(e,t){let n=this.typeNumber(e,`get`,`component`),r=d8(e),i,a;if(typeof e==`function`){let n=n2(e),r=n.get(t);i=r?this.classField(r.component,r.purr):null,a=[...n].filter(([,e])=>this.classField(e.component,e.purr)).map(([e])=>e)}else i=this.values.field(n,t),a=this.values.fieldNames(n);if(!i)throw new Y(`PWB0006`,`get(entity, ${r}, ${typeof t==`string`?`"${t}"`:wv(t)}): ${r} has no such field the page can read. `+(a.length?`It has ${a.join(`, `)}.`:s2(e,`get`)?`Name one of its parts' classes, which have the fields.`:`It has none.`)+(typeof e==`function`?` What isn't the match's is on its object, from sim.entities(${r}).`:``));let o=this.asked.get(e);return o||this.asked.set(e,o=new Map),o.set(t,i),i}single(e){let t=this.typeNumber(e,`single`,`singleton`);this.atHand(),this.wantType(t);let n=this.packet.sections.get(t);return n?this.values.read(this.packet,t,n.values):void 0}send(e,...[t,n]){this.sendValues(e,t,n,this.values)}sendValues(e,t,n,r){let i=this.typeNumber(e,`send`,`command`),a=`send(${e.name}, ...)`;if(t!==void 0&&(typeof t!=`object`||!t))throw new Y(`PWB0013`,`${a} needs its values in an object, like sim.send(${e.name}, { ... }), not ${wv(t)}`);let o=[0,0,0,0];if(e.perEntity){if(n===void 0)throw new Y(`PWB0013`,`${e.name} runs on an entity. Pass one: sim.send(${e.name}, { ... }, entity).`);let t=this.entity(n,a);if(t.local)throw new Y(`PWB0013`,`${a} needs an entity of the match, not one of this machine's local entities`);o=t.words}else if(n!==void 0)throw new Y(`PWB0013`,`${e.name} isn't for an entity, so leave the entity out: sim.send(${e.name}, { ... })`);let s=r.write(i,e.name,t??{},e.texts??{});if(!this.page.host.command(i,o[0],o[1],o[2],o[3],s)){let e=m3(this.page.host.refused());throw this.check(),new Y(`PWB0014`,`${a} wasn't sent: ${e}`)}}close(){this.closed||(this.closed=!0,this.workQueue.dropWork(e=>new Y(`PWB0019`,`${e} has no result: the simulation was closed while it ran.`)),this.endAsked(`This machine's game ended first.`),clearInterval(this.driver),this.page.dispose?.(),this.detachConsole?.(),this.devices.close(),this.listeners.length=0,function(e){Cy=Cy.filter(t=>t!==e)}(this),l8===this&&(l8=null))}listen(e){return this.check(),this.listeners.push(e),()=>{let t=this.listeners.indexOf(e);t>=0&&this.listeners.splice(t,1)}}entity(e,t){let n=a2(e);if(n)return n;if(!(e instanceof x3))throw new Y(`PWB0012`,`${t} needs an entity from sim.entities or a model's function, not ${wv(e)}`);return e}typeNumber(e,t,n){this.check();let r;if(typeof e==`function`){let i=t2(e,t);if(!i||n===`singleton`||n===`command`){let r=i?`${i.name}, a simulated class`:wv(e);throw new Y(`PWB0006`,`${t} needs one of the game's ${n??`component`}s, not ${r}`)}r=i.component}else if(typeof e==`object`&&e&&s2(e,t)){let i=s2(e,t);if(n===`singleton`||n===`command`)throw new Y(`PWB0006`,`${t} needs one of the game's ${n}s, not ${i.name}, a defined entity`);r=i.component}else r=e;if(typeof r!=`string`){if(!r||!(n?[n]:[`component`,`singleton`,`command`]).includes(r.kind)||typeof r.name!=`string`){let e=n===`singleton`?`Tally`:n===`command`?`Mark`:`Runner`,i=r&&typeof r==`object`&&`kind`in r&&typeof r.name==`string`?`${r.name}, a ${r.kind}`:wv(r);throw new Y(`PWB0006`,`${t} needs one of the game's ${n??`component`}s, like \`import { ${e} } from "./game/game.js"\`, not ${i}`)}if(!this.isOurGame(r.game))throw new Y(`PWB0008`,`${t}: ${r.name} is from the game "${r.game?.name}", but "${this.game.name}" is loaded. Import ${r.name} from the same game.js as the game.`)}let i=typeof r==`string`?r:r.name,a=this.typeOf.get(i);if(a===void 0)throw new Y(`PWB0006`,`${t}: the running game has no ${i}. Check the name, or run \`purr web\` again and reload the page.`);return a}fieldAt(e,t){let n=this.classField(e,t);return n||this.pageValues.given(this.typeNumber(e,`a simulated class's field`,`component`),t),n}classField(e,t){let n=this.fields.get(e);n||this.fields.set(e,n=new Map);let r=n.get(t);return r===void 0&&(r=this.pageValues.field(this.typeNumber(e,`a simulated class's field`,`component`),t),n.set(t,r)),r}fieldOf(e,t){if(this.check(),this.atHand(),!t||!e.alive)return;let{packet:n}=this,r=t.type,i=n.sectionByType[r];if(!i&&(this.wantType(r),!(i=n.sectionByType[r]??n.localSections.get(r))))return;let a=n.entryIndexOf(i,e);return a<0?void 0:t.of(n,i,a)}valuesByName(e,t){let n=this.typeOf.get(t);if(n!==void 0)return this.cached(e,n)}componentField(e,t,n){let r=this.namedFields.get(t);r||this.namedFields.set(t,r=new Map);let i=r.get(n);if(i===void 0){let e=this.typeOf.get(t)??-1;r.set(n,i=this.pageValues.field(e,n)??this.pageValues.field(this.schema.types[e]?.local??-1,n))}return this.fieldOf(e,i)}componentOf(e,t,n){return n?function(e,t,n,r){e.valuesByName(t,r);let i=e.valuesByName(t,n)?.of;if(!i)return;if(r!==o4)return a4(e,i,r);let a=c4.get(i);return a||(a=Object.create(l4,{[s4]:{value:{host:e,car:t,part:i,kept:n}}}),c4.set(i,a)),a}(this,e,n,t):a4(this,e,t)}simulatedFor(e,t){return this.objectOf(e,t)}singleValues(e){let t=this.singletonTypeCache.get(e);return t===void 0&&(t=this.typeNumber(e,`single`,`singleton`),this.singletonTypeCache.set(e,t)),this.boundSingleton(t)}parentOf(e){this.check(),this.atHand();let t=e.alive&&e.parent;if(!t)return null;for(let{info:e}of o2){if(!this.isOurGame(e.game))continue;let n=this.typeOf.get(e.component.name);if(n!==void 0&&(this.wantType(n),this.packet.valueOf(n,t)>=0))return this.definedObjectOf(e,t)}return this.entityObject(t)}localPositionOf(e){return this.fieldOf(e,this.place.position)}localRotationOf(e){return this.fieldOf(e,this.place.rotation)}localScaleOf(e){return this.fieldOf(e,this.place.scale)}positionOf(e){let t=this.localPositionOf(e);if(t){for(let n=e.parent;n;n=n.parent){let e=this.localPositionOf(n);e&&(t=e.add(this.localRotationOf(n).rotate(this.localScaleOf(n).mul(t))))}return t}let{body3dPosition:n,body2dPosition:r}=this.place;if(t=this.fieldOf(e,n))return t;let i=this.fieldOf(e,r);return i&&new Z(i.x,i.y,0)}rotationOf(e){let t=this.localRotationOf(e);if(t){for(let n=e.parent;n;n=n.parent){let e=this.localRotationOf(n);e&&(t=e.mul(t))}return t}let{body3dRotation:n,body2dAngle:r}=this.place;if(t=this.fieldOf(e,n))return t;let i=this.fieldOf(e,r);return i===void 0?void 0:ry.axisAngle(Z.forward,i)}ownerOf(e){return Number(this.fieldOf(e,this.place.owner)??0)}isOwner(e){return e.isOwner}request(e,t,n=null,r=0){this.check();let i=this.page.host;if(!i.has(`request`))throw new Y(`PWB0003`,`${t} isn't in this build. Build the game again with \`purr web\`.`);let a=this.page.initialJoin;if(a&&(this.page.initialJoin=``,e===t3.Join&&this.packet.frame===0&&n===a))return 0;this.statusFrame=-1;let o=i.ask(`request`,e,n??0,r>>>0);if(!o){let e=m3(i.refused());throw this.check(),new Y(`PWB0014`,e)}return o}isAlive(e){return e.alive}sendCommand(e,t,n){this.sendValues(e,t,n,this.boundValues)}wantType(e){if((e=this.partOf.get(e)??e)<0||e>=this.schema.types.length)return;let t=e>>>5,n=1<<(e&31);(this.wanted[t]&n)===0&&(this.markWanted(e),this.viewWantEnabled&&this.packet.view&&!this.sentAll&&(this.sent[t]&n)===0&&(this.sendWant(),this.reread()))}setViewWant(e){this.check(),this.viewWantEnabled!==e&&(this.viewWantEnabled=e,e?(this.wantedDirty=this.schema.types.length>0,this.wantedDirty&&this.sendWant(),this.packet.view&&this.reread()):(this.wantedDirty=!1,this.wantedSent=!1,this.page.host.viewWant(0,null),this.packet.view?this.reread():this.sentAll=!0))}markWanted(e){if((e=this.partOf.get(e)??e)<0||e>=this.schema.types.length)return;let t=e>>>5,n=1<<(e&31);if((this.wanted[t]&n)!==0)return;this.wanted[t]|=n;let r=this.schema.types[e]?.name;r&&this.wantedNames.add(r),this.wantedDirty=!0}syncWantAfterBind(){if(!this.wantedDirty||!this.viewWantEnabled||!this.packet.view||this.sentAll)return;let e=!1;for(let t=0;t<this.wanted.length;t++)if((this.wanted[t]&~this.sent[t])!==0){e=!0;break}e&&(this.sendWant(),this.reread())}sendWant(){let e=this.schema.types.length;this.wantedDirty=!1,this.wantedSent=e>0&&this.page.host.viewWant(e,new Uint8Array(this.wanted.buffer))}reread(){if(this.packet.held||!this.page.host.ask(`view_again`))return!1;let e=this.packet.reread(this.page.host.view());if(e)throw this.fail(new Y(`PWB0007`,e));return this.takeInHand(),this.takeSent(),!0}takeSent(){this.wantedSent?(this.sent.length!==this.wanted.length&&(this.sent=new Uint32Array(this.wanted.length)),this.sent.set(this.wanted),this.sentAll=!1):this.sentAll=!0}startWork(...e){return this.check(),this.workQueue.startWork(...e)}endWork(e){this.workQueue.endWork(e)}workPriority(e,t){this.workQueue.workPriority(e,t)}matchesGame(e){return this.isOurGame(e)}singleValuesByName(e){this.check();let t=this.typeOf.get(e);return t===void 0?void 0:this.boundSingleton(t)}boundSingleton(e){this.check(),this.atHand(),this.wantType(e);let t=this.packet.sectionByType[e];if(!t)return;let n=t.cached;if(n!==null){let e=n[0];if(e!==void 0)return e}else t.cached=n=[void 0];let r=this.pageValues.read(this.packet,e,t.values);return n[0]=r,r}isOurGame(e){return e?e===this._game||e.typesHash===this._game.typesHash||e.name===this._game.name&&this.previousHashes.has(e.typesHash):!1}applySchema(e){this.schema=e,this.typeOf.clear(),this.partOf.clear(),e.types.forEach((e,t)=>{e.local!==void 0&&e.local>=0&&this.partOf.set(e.local,t),this.typeOf.has(e.name)||this.typeOf.set(e.name,t)}),this.values=new Cb(e.types,e.shapes,e.enums??[],this._game.flags??[]),this.boundValues=new Cb(e.types,e.shapes,e.enums??[],this._game.flags??[],{simulated:!0,game:this._game}),this.workQueue.bind(this.page.host.work,e,this.boundValues),this.pageValues=new Cb(e.types,e.shapes,e.enums??[],this._game.flags??[],{simulated:!0,game:this._game,freeze:!0,cloneMaps:!0,resolveEntity:e=>this.entityObject(e)}),this.classValues=new Cb(e.types,e.shapes,e.enums??[],this._game.flags??[],{simulated:!0,game:this._game,resolveEntity:e=>this.entityObject(e)}),this.schemaGen++,this.fields.clear(),this.namedFields.clear(),this.asked.clear(),this.singletonTypeCache.clear();let t=(e,t)=>this.pageValues.field(this.typeOf.get(e)??-1,t);this.place={position:t(`Transform`,`localPosition`),rotation:t(`Transform`,`localRotation`),scale:t(`Transform`,`localScale`),body3dPosition:t(`Box3D.Body`,`position`),body3dRotation:t(`Box3D.Body`,`rotation`),body2dPosition:t(`Box2D.Body`,`position`),body2dAngle:t(`Box2D.Body`,`angle`),owner:t(`Owner`,`player`)},this.cameraNumber=this.typeOf.get(`PurrPageCamera`)??-1;let n=e.types[this.cameraNumber],r=e=>n?.fields.find(t=>t.name===e)?.offset??-1;this.cameraOffsets=n?[`toWorld0`,`toWorld1`,`toWorld2`,`toWorld3`,`position`,`forward`,`screen`].map(r):[],this.sendsCamera=this.typeOf.has(`PurrCameraNow`);let i=e.types.length+63>>>6;this.wanted=new Uint32Array(i*2),this.sent=new Uint32Array(i*2),this.sentAll=!0,this.wantedSent=!1,this.wantedDirty=e.types.length>0;for(let e of[`Transform`,`Box3D.Body`,`Box2D.Body`])this.markWanted(this.typeOf.get(e)??-1);for(let e of this.wantedNames){let t=this.typeOf.get(e);t!==void 0&&this.markWanted(t)}this.bindHearers()}reloadLayout(){let e=this.page.host.work.schema();this.applySchema(e?JSON.parse(new TextDecoder().decode(e.slice())):this.schema),this.clearReadCache(),this.onLayoutReload(this.schema),this.viewWantEnabled&&this.sendWant()}onLayoutReload(e){}clearReadCache(){this.packet.forget()}cached(e,t){this.check(),this.atHand(),this.wantType(t);let n=this.packet.sectionByType[t];if(!n||!e.alive)return;let r=this.packet.entryIndexOf(n,e);if(r<0)return;let i=n.cached;if(i!==null){let e=i[r];if(e!==void 0)return e}else n.cached=i=Array(n.count);let a=this.pageValues.read(this.packet,t,n.values+r*n.stride);return i[r]=a,a}check(){if(this.closed)throw new Y(`PWB0009`,`This simulation is closed. Call Simulation.load to start the game again.`);if(this.failure)throw this.failure}fail(e){return this.failure||=e,this.workQueue.dropWork(()=>this.failure),this.failure}};function d8(e){return s2(e,`get`)?.name??t2(e,`get`)?.name??e.name}function f8(e){if(!e||typeof e!=`object`||typeof e.runtime!=`string`||!e.program||typeof e.program.url!=`string`||typeof e.typesHash!=`string`){let t=e&&typeof e==`object`&&`kind`in e;throw new Y(`PWB0003`,`Simulation.load needs the game, \`import { game } from "./game/game.js"\`, not ${wv(e)}`+(t?". Pass `game` itself.":``))}}function p8(e,t){let n=t=>{let n=e[t]?.elements;return!!n&&typeof n==`object`&&n.length===16&&typeof n[0]==`number`};if(!e||typeof e!=`object`||!n(`matrixWorld`)||!n(`projectionMatrixInverse`))throw new Y(`PWB0010`,`${t} must be the camera the page draws with, like the THREE.PerspectiveCamera it gives renderer.render(scene, camera) (anything with Three.js's matrixWorld and projectionMatrixInverse), not ${wv(e)}`)}function m8(e){if(!l8||l8===`loading`)throw new Y(`PWB0009`,`${e} needs a running simulation. Call \`await Simulation.load(game)\` first.`);return l8}function h8(e,t){if(typeof t!=`number`||!Number.isInteger(t)||t<1)throw new Y(`PWB0010`,`${e} needs a player number from 1, not ${wv(t)}`);return t}var g8=Object.freeze({open(e={}){let t=m8(`Session.open()`),n=e?.code;if(n!=null&&typeof n!=`string`)throw new Y(`PWB0010`,`Session.open takes the room's code as text, like { code: "K7QF2M" }, not ${wv(n)}`);return t.ask(t3.Open,`Session.open()`,n||null)},join(e){let t=m8(`Session.join(...)`);if(typeof e!=`string`)throw new Y(`PWB0010`,`Session.join needs a room code from the host's Session.room, like "K7QF2M", not ${wv(e)}`);let n=e.trim();return n?/^[\w-]+(\/[0-9]+)?$/.test(n)?t.ask(t3.Join,`Session.join(...)`,n):Promise.resolve(e8(`"${n}" isn't a match's code. A code is letters and numbers, like K7QF2M.`)):Promise.resolve(e8(`Enter the match's code.`))},leave(){m8(`Session.leave()`).request(t3.Leave,`Session.leave()`)},kick(e,t=``){m8(`Session.kick(...)`).request(t3.Kick,`Session.kick(...)`,t,h8(`Session.kick(...)`,e))},kickAll(e=``){m8(`Session.kickAll()`).request(t3.KickAll,`Session.kickAll()`,e)},ban(e,t=``){m8(`Session.ban(...)`).request(t3.Ban,`Session.ban(...)`,t,h8(`Session.ban(...)`,e))},unban(e){m8(`Session.unban(...)`).request(t3.Unban,`Session.unban(...)`,null,h8(`Session.unban(...)`,e))},close(){m8(`Session.close()`).request(t3.Close,`Session.close()`)},end(){m8(`Session.end()`).request(t3.End,`Session.end()`)},start(){m8(`Session.start()`).request(t3.Start,`Session.start()`)},onConnected:e=>n8(`onConnected`,``,e),onDisconnected:e=>n8(`onDisconnected`,`({ reason, message })`,e),onRoomChanged:e=>n8(`onRoomChanged`,`the room's code`,e),onPlayerJoined:e=>n8(`onPlayerJoined`,`a player`,e),onPlayerLeft:e=>n8(`onPlayerLeft`,`a player`,e),onHostChanged:e=>n8(`onHostChanged`,`whether this machine runs the match`,e),get room(){return!l8||l8===`loading`?``:l8.status.room},get players(){return l8&&l8!==`loading`?l8.players:[]}}),_8=Promise.resolve();function v8(e,t){let n=JSON.parse(new TextDecoder().decode(t.schema()?.slice())||`{}`);if(n.typesHash!==e.typesHash)throw new Y(`PWB0007`,`game.js and the game program are from different builds (${e.typesHash} and ${n.typesHash}). Run \`purr web\` again, then reload the page without its cache.`);return n}var y8=`Call Simulation.load to start again.`;async function b8(e,t,n,r=!1){let i=r||typeof location>`u`?``:(new URLSearchParams(location.search).get(`join`)??``).replace(/[^0-9a-z/]/gi,``),a=i?[`--join`,i]:t.start?[`--start`]:[];a.push(`--hosting`,Eb[t.hosting??`consensus`]),t.region&&a.push(`--region`,t.region);let o=()=>{},s=new Promise((e,t)=>{o=t});s.catch(()=>{});let c=!1,l=(e,t=!0)=>{if(c)return;c=!0;let r=n?.()??null;r?r.fail(e):o(e),t&&function(e){typeof window<`u`&&typeof CustomEvent<`u`&&window.dispatchEvent(new CustomEvent(`purr:failure`,{detail:e}))}(e)},u={wait:!0,pageFrames:!0,arguments:a,initialJoin:i,unlinked:globalThis.PURR_DEV_SERVER===!0,resumes:r,onBackgroundFrame:()=>{let e=n?.()??null;e&&e.backgroundFrame()},print:t.print??(e=>console.log(e)),printErr:t.printErr??(e=>console.error(e)),again:y8,onAbort:(e,{message:t,...n})=>l(new Y(`PWB0005`,t,{cause:e,...n})),onExit:(e,t)=>{let{message:n,...r}=t??{message:`the game ended itself.
${y8}`};l(new Y(`PWB0005`,n,r),e!==0)}};t.relay&&(u.relay=t.relay),t.projectKey&&(u.projectKey=t.projectKey);let d=_8.then(()=>(globalThis.Purr=u,globalThis.PURR_FILES={program:e.program,...e.pack?{pack:e.pack}:{}},function(e){return new Promise((t,n)=>{let r=document.createElement(`script`);r.src=e,r.async=!0,r.onload=()=>{r.remove(),t()},r.onerror=()=>{r.remove(),n(new Y(`PWB0004`,`Couldn't download ${e}, which runs the game. Open the page from a web server, not from disk. If the file is missing, run \`purr web\` again.`))},document.head.appendChild(r)})}(e.runtime)));_8=d.catch(()=>{});try{if(await Promise.race([d,s]),!u.host)throw new Y(`PWB0003`,`${e.runtime} is from another version of PurrNet Cheetah than this package. Build the game again with \`purr web\`, then reload the page without its cache.`);return await x8(e,u,s)}catch(e){throw u.dispose?.(),e}}async function x8(e,t,n){for(t.start().catch(()=>{});!t.host.ready();){let e=t.exports();if(e&&!e.purr_page_ready)throw new Y(`PWB0003`,"This build isn't for a web page. Build the game with `purr web`, not `purr build --web` or `purr unity --web`.");await Promise.race([new Promise(e=>setTimeout(e,4)),n])}return{page:t,schema:v8(e,t.host.work)}}async function S8(e,t,n){let r=null,{page:i,schema:a}=await b8(e,t,()=>r);try{r=n(i,a)}catch(e){throw i.dispose?.(),e}return r}var C8=10,w8=new Float64Array(16);w8[15]=1;var T8=class{model;entities=[];drawn=new Uint8Array;views=[];last=new Float32Array;sizes=new Float32Array;read={arrangement:-1,rows:-1,transform:-1,body3d:-1,body2d:-1};bounds={min:new Float64Array(3),max:new Float64Array(3),scale:0};place=new Float64Array(C8);world=new Float64Array(16);above=new Float64Array(16);constructor(e){this.model=e}arrange(){let e=this.entities.length;if(this.drawn.length<e&&(this.drawn=new Uint8Array(Math.max(e,this.drawn.length*2))),this.drawn.fill(1,0,e),this.last.length<e*C8){let t=new Float32Array(Math.max(e,this.drawn.length)*C8).fill(NaN);t.set(this.last),this.last=t;let n=new Float32Array(t.length/C8);n.set(this.sizes),this.sizes=n}this.model.show(e),this.forget()}forget(){this.read.arrangement=-1}put(e,t,n){this.model.settle();let{sectionByType:r}=e,i=this.read,a=n.transform>=0?r[n.transform]:void 0,o=a?e.rowsOf(n.transform):void 0,s=o?.version??0,c=a?.version??0,l=n.body3d>=0?r[n.body3d]?.version??0:0,u=n.body2d>=0?r[n.body2d]?.version??0:0;if(i.arrangement===e.arrangement&&i.rows===s&&i.transform===c&&i.body3d===l&&i.body2d===u)return;i.arrangement=e.arrangement,i.rows=s,i.transform=c,i.body3d=l,i.body2d=u;let{entities:d,drawn:f,last:p,sizes:m,bounds:h,model:g}=this,{matrices:_}=g,{min:v,max:y}=h,b=o?.index,x=a?a.values>>2:0,S=a?a.stride>>2:0,C=d.length,w=0,T=0,E=1/0,D=1/0,O=1/0,k=-1/0,A=-1/0,j=-1/0;for(let r=0,i=0,a=0;r<d.length;r++,i+=16,a+=C8){let o=d[r],s=f[r]&&b&&!o.parent?b[o.row]:-1,c=!1;if(s>=0){let e=x+s*S;if(c=p[a]!==t[e]||p[a+1]!==t[e+1]||p[a+2]!==t[e+2]||p[a+3]!==t[e+3]||p[a+4]!==t[e+4]||p[a+5]!==t[e+5]||p[a+6]!==t[e+6]||p[a+7]!==t[e+7]||p[a+8]!==t[e+8]||p[a+9]!==t[e+9]){for(let n=0;n<C8;n++)p[a+n]=t[e+n];E8(p,a,_,i),m[r]=tx(_,i)}}else p[a]=NaN,f[r]&&this.placeUnder(e,o,t,n),c=nx(f[r]?this.world:w8,_,i),m[r]=tx(_,i);if(c&&(r<C&&(C=r),w=r+1),!f[r])continue;let l=_[i+12],u=_[i+13],h=_[i+14],g=m[r];l<E&&(E=l),l>k&&(k=l),u<D&&(D=u),u>A&&(A=u),h<O&&(O=h),h>j&&(j=h),g>T&&(T=g)}v[0]=E,v[1]=D,v[2]=O,y[0]=k,y[1]=A,y[2]=j,h.scale=Math.sqrt(T),g.moved(Math.min(C,w),w,h)}placeUnder(e,t,n,r){r.read(e,t,n,this.place),E8(this.place,0,this.world,0);for(let i=t.parent;i;i=i.parent)r.read(e,i,n,this.place),E8(this.place,0,this.above,0),ex(this.above,this.world)}};function E8(e,t,n,r){let i=e[t+3],a=e[t+4],o=e[t+5],s=e[t+6],c=e[t+7],l=e[t+8],u=e[t+9],d=i+i,f=a+a,p=o+o,m=i*d,h=i*f,g=i*p,_=a*f,v=a*p,y=o*p,b=s*d,x=s*f,S=s*p;n[r]=(1-(_+y))*c,n[r+1]=(h+S)*c,n[r+2]=(g-x)*c,n[r+3]=0,n[r+4]=(h-S)*l,n[r+5]=(1-(m+y))*l,n[r+6]=(v+b)*l,n[r+7]=0,n[r+8]=(g+x)*u,n[r+9]=(v-b)*u,n[r+10]=(1-(m+_))*u,n[r+11]=0,n[r+12]=e[t],n[r+13]=e[t+1],n[r+14]=e[t+2],n[r+15]=1}function ex(e,t){for(let n=0;n<16;n+=4){let r=t[n],i=t[n+1],a=t[n+2],o=+(n===12);for(let s=0;s<3;s++)t[n+s]=e[s]*r+e[4+s]*i+e[8+s]*a+e[12+s]*o}}function tx(e,t){let n=e[t],r=e[t+1],i=e[t+2],a=e[t+4],o=e[t+5],s=e[t+6],c=e[t+8],l=e[t+9],u=e[t+10],d=Math.abs(n*a+r*o+i*s),f=Math.abs(a*c+o*l+s*u),p=Math.abs(c*n+l*r+u*i);return Math.max(n*n+r*r+i*i+d+p,a*a+o*o+s*s+d+f,c*c+l*l+u*u+f+p)}function nx(e,t,n){let r=!1;for(let i=0;i<16;i++){let a=Math.fround(e[i]);t[n+i]!==a&&(t[n+i]=a,r=!0)}return r}var rx=class extends u8{factories=[];shown=[];viewed=[];instancing=[];instancedIn=new Int32Array;leaving=!1;arrangement=-1;under=null;standing=new WeakSet;parts;transformType=-1;body3dType=-1;body3dPosOffset=-1;body3dRotOffset=-1;body2dType=-1;body2dPosOffset=-1;body2dAngleOffset=-1;animatedType=-1;animatedLocalType=-1;animPoseOffset=-1;animPoseElem=0;animBonesOffset=-1;animBonesElem=0;animControllerOffset=-1;animControllerSize=0;animLayout=0;textDecoder=new TextDecoder;with=[];passes=0;places={transform:-1,body3d:-1,body2d:-1,read:()=>{}};constructor(e,t,n,r){super(e,t,n,r),this.parts=this.makeParts({want:e=>this.wantType(e),isOurs:e=>this.matchesGame(e),isModel:e=>this.standsForEntity(e)}),this.cachePoseOffsets(n),this.listen(e=>this.show(e))}discard(e){this.detach(e)}destroyed(e){return!1}bonesOf(e){return new Map}makeParts(e){return null}standsForEntity(e){return this.standing.has(e)}flat={view:new Float64Array(16),lens:new Float64Array(16),toWorld:new Float64Array(16)};flatCamera(e,t,n,r,i,a){let o=Math.hypot(n-e,r-t),s=Math.hypot(i-e,a-t);if(this.namedCamera||!(o>0&&s>0))return;let{view:c,lens:l,toWorld:u}=this.flat,d=(n-e)/o,f=(r-t)/o;c.set([d,f,0,0,-f,d,0,0,0,0,1,0,e,t,10,1]),l.set([o,0,0,0,0,s,0,0,0,0,-10,0,0,0,-10,1]),u.set([n-e,r-t,0,0,i-e,a-t,0,0,0,0,-10,0,e,t,0,1]),this.pageCamera(u,{x:e,y:t,z:10},{x:0,y:0,z:-1},{matrixWorld:{elements:c},projectionMatrixInverse:{elements:l}})}onLayoutReload(e){this.cachePoseOffsets(e);for(let t of this.factories)t.type=e.types.findIndex(e=>e.name===t.name);this.factories.length&&this.wantShown();for(let e of this.instancing)e.forget();for(let e of this.shown)e.bones=null;this.arrangement=-1}wantShown(){for(let e of this.factories)this.wantType(e.type);for(let e of[this.body3dType,this.body2dType,this.animatedType,this.animatedLocalType])this.wantType(e);this.parts?.ready()}cachePoseOffsets(e){this.parts?.layout(e),this.transformType=e.types.findIndex(e=>e.name===`Transform`),this.body3dType=e.types.findIndex(e=>e.name===`Box3D.Body`);let t=this.body3dType>=0?e.types[this.body3dType]:void 0;this.body3dPosOffset=t?.fields.find(e=>e.name===`position`)?.offset??-1,this.body3dRotOffset=t?.fields.find(e=>e.name===`rotation`)?.offset??-1,this.body2dType=e.types.findIndex(e=>e.name===`Box2D.Body`);let n=this.body2dType>=0?e.types[this.body2dType]:void 0;this.body2dPosOffset=n?.fields.find(e=>e.name===`position`)?.offset??-1,this.body2dAngleOffset=n?.fields.find(e=>e.name===`angle`)?.offset??-1,this.animatedType=e.types.findIndex(e=>e.name===`Animator.Animated`);let r=this.animatedType>=0?e.types[this.animatedType]:void 0;this.animatedLocalType=typeof r?.local==`number`?r.local:-1;let i=this.animatedLocalType>=0?e.types[this.animatedLocalType]:void 0,a=t=>e.shapes[e.shapes[t?.shape??-1]?.item??-1]?.size??0,o=i?.fields.find(e=>e.name===`pose`),s=i?.fields.find(e=>e.name===`boneNames`);this.animPoseOffset=o?.offset??-1,this.animPoseElem=a(o),this.animBonesOffset=s?.offset??-1,this.animBonesElem=a(s);let c=i?.fields.find(e=>e.name===`shownController`);this.animControllerOffset=c?.offset??-1,this.animControllerSize=c?.size??0,this.animLayout++,this.places={transform:this.transformType,body3d:this.body3dType,body2d:this.body2dType,read:(e,t,n,r)=>this.readPlace(e,t,n,r)}}models(e,t){let n=this.kindOf(e,`models`);if(typeof t!=`function`)throw new Y(`PWB0011`,`models(${n.name}, ...) needs a function that makes a model, like \`() => model.clone()\`, not ${wv(t)}`);this.factories.push({...n,create:t,instances:null,version:-1}),this.wantShown(),!this.parts&&n.defined&&this.sayUnmoved(n.defined)}instanced(e,t){let n=this.kindOf(e,`instances`);n.simulated&&this.checkViews(n.simulated,n.name);for(let{simulated:e}of n.defined?.views??[])this.checkViews(e,n.name);let r=n.defined?ax(n.defined)[0]:void 0;if(r)throw new Y(`PWB0011`,`instances(${n.name}, ...): ${n.name}.${r.key} moves "${r.mesh}" of its car's model, and an instance has no parts to move. Show it with sim.models(${n.name}, ...).`);let i=new T8(t(n.name));this.factories.push({...n,create:null,instances:i,version:-1}),this.instancing.push(i),this.wantShown()}kindOf(e,t){let n=s2(e,t),r=n?null:t2(e,t),i=n?n.component:r?r.component:e,a=this.typeNumber(i,t),o=i.name;if(i.kind!==`component`)throw new Y(`PWB0011`,`${t} needs a component, and ${o} is a ${i.kind}. `+(i.kind===`singleton`?`A singleton has no entities to show.`:`Send a command with sim.send.`));let s=this.factories.find(e=>e.type===a);if(s){let e=s.create?`models`:`instances`;throw new Y(`PWB0011`,e===t&&t===`models`?`models was called twice for ${o}. Use one function and pick the model by its entity.`:e===t?`instances was called twice for ${o}. The first call draws its entities.`:`${t}(${o}, ...): ${e}(${o}, ...) shows its entities already. Keep the one of the two you want.`)}return{type:a,name:o,simulated:r?e:null,defined:n}}checkViews(e,t){let{name:n,views:r}=t2(e,`instances`),i=e.prototype,a=r.find(e=>i[e].length>0);if(a!==void 0)throw new Y(`PWB0011`,`instances(${t}, ...): ${n}.${a} is a @view that takes the model, and instances are one object for every ${t}, so there is no model of each to give it. Show them with sim.models(${t}, ...), or take the parameter out of ${n}.${a} and leave to it what isn't the model's.`)}sayUnmoved(e){for(let{key:t,mesh:n}of ax(e))console.error(new Y(`PWB0011`,`${e.name}.${t} moves "${n}", and this renderer's binding moves no wheels. Leave \`mesh\` out and place the wheel in a @view by its worldPose(), or give the binding a makeParts, as @purrnet/three has.`).message)}modelOf(e){let t=this.entity(e,`modelOf`).shown;return t?.by?t.object:void 0}close(){for(let e of this.shown)this.drop(e);this.shown.length=this.viewed.length=0;for(let{model:e}of this.instancing)this.detach(e.object),e.dispose();this.instancing.length=0,super.close()}placeFrame(e){this.factories.length&&this.parts?.ready();for(let e=this.shown.length-1;e>=0;e--)this.destroyed(this.shown[e].object)&&(this.takeOut(this.shown[e]),this.arrangement=-1);if(this.rearranged(e)){this.collectModels(e),this.attachParents(),this.leaving=!0,this.arrangement=e.arrangement,this.under=this.root;for(let t of this.factories)t.version=e.rowsOf(t.type).version}else for(let e of this.shown)if(this.modelParent(e.object)!==e.under){this.attachParents();break}this.placeModels(e),this.instancing.length&&this.placeInstances(e)}show(e){this.rearranged(e)&&this.placeFrame(e),this.leaving&&this.dropUnseen(),this.leaving=!1;let t=this.viewed;for(let e=0;e<t.length;e++){let{views:n,object:r}=t[e];for(let e of n){let t=e.of;for(let n of e.names)t[n].call(t,r)}}for(let{views:e}of this.instancing)for(let t=0;t<e.length;t++){let n=e[t].of;for(let r of e[t].names)n[r].call(n)}}rearranged(e){if(e.arrangement!==this.arrangement||this.root!==this.under)return!0;for(let t of this.factories)if(e.rowsOf(t.type).version!==t.version)return!0;return!1}collectModels(e){let t=++this.passes;this.instancing.length&&this.instancedIn.length<e.entities.length&&(this.instancedIn=new Int32Array(e.entities.length*2));for(let n of this.factories){if(n.instances){this.collectInstances(e,n,n.instances);continue}let r=e.entitiesWith(n.type,this.with);for(let e=0;e<r.length;e++){let i=r[e];if(this.instancedIn[i.row]===t)continue;let a=i.shown;if(a&&a.by!==n&&!(a.by&&a.seen===t)&&(this.takeOut(a),a=void 0),!a){let e=n.defined?this.definedObjectOf(n.defined,i):null,t=n.simulated?this.objectOf(n.simulated,i):null,r=n.create(e??t??i);if(this.atHand(),!this.isModel(r))throw new Y(`PWB0011`,`models(${n.name}, ...) must return ${this.modelKind}, not ${wv(r)}`);let o=[];if(t){let e=t2(t.constructor,`models`)?.views??[];e.length&&o.push({of:t,names:e})}else if(n.defined)for(let e of n.defined.views)e.names.length&&o.push({of:this.objectOf(e.simulated,i),names:e.names});a=this.showWith(i,r,n,o),o.length&&this.viewed.push(a)}a.seen=t}}}collectInstances(e,t,n){let r=this.passes,{views:i}=n,a=e.entitiesWith(t.type,n.entities);n.arrange(),i.length=0;let o=t.simulated,s=!!o&&c2.some(e=>e.info.views.length>0&&(e.type===o||e.type.prototype instanceof o)),c=this.animatedType>=0&&e.sectionByType[this.animatedType]!==void 0;for(let l=0;l<a.length;l++){let u=a[l],d=u.shown;if(this.instancedIn[u.row]===r||d?.by&&d.seen===r)n.drawn[l]=0;else{if(c&&e.valueOf(this.animatedType,u)>=0)throw new Y(`PWB0011`,`instances(${t.name}, ...): an entity of ${t.name} has an animator, which moves the bones of a model, and an instance has none. Show it with sim.models(${t.name}, ...).`);if(this.instancedIn[u.row]=r,d?.by&&this.takeOut(d),s){let e=this.objectOf(o,u),{names:n}=this.viewsOf(e.constructor,t.name);n.length&&i.push({of:e,names:n})}for(let e of t.defined?.views??[])e.names.length&&i.push({of:this.objectOf(e.simulated,u),names:e.names})}}}viewsOf(e,t){let n=this.instanceViews.get(e);return n||(this.checkViews(e,t),this.instanceViews.set(e,n={names:t2(e,`instances`).views})),n}instanceViews=new Map;showWith(e,t,n,r){let i={entity:e,object:t,under:this.root,by:n,seen:this.passes,views:r,boneLookup:null,bones:null,boneCount:0,boneController:-1,boneLayout:0,boneWait:0,parts:null,partsOf:-1};return this.standing.add(t),e.shown=i,this.shown.push(i),i}attachParents(){let e=this.passes,t=this.root;for(let n of this.shown){if(n.seen!==e||!n.by)continue;let r=n;for(let t=r.entity.parent;t;t=t.parent){let n=t.shown??this.showWith(t,this.makeGroup(),null,[]);if(n.seen=e,r.under=n.object,this.modelParent(r.object)!==n.object){for(let e=this.modelParent(n.object);e;e=this.modelParent(e))if(e===r.object){this.detach(n.object);break}this.attach(n.object,r.object)}r=n}r.under=t,this.modelParent(r.object)!==t&&this.attach(t,r.object)}}dropUnseen(){let e=this.passes,t=!1;for(let n of this.shown)n.seen!==e&&(this.drop(n),t=!0);t&&(ix(this.shown,e),ix(this.viewed,e))}takeOut(e){this.drop(e),this.shown.splice(this.shown.indexOf(e),1);let t=this.viewed.indexOf(e);t>=0&&this.viewed.splice(t,1)}drop(e){this.discard(e.object),e.entity.shown=void 0}placeModels(e){let t=e.view;if(!t)return;let n=this.transformType>=0?e.sectionByType[this.transformType]:void 0,r=n?e.rowsOf(this.transformType).index:ox,i=lx(t),a=n?n.values>>2:0,o=n?n.stride>>2:0,s=this.animatedLocalType>=0&&e.localSections.has(this.animatedLocalType),c=this.shown,l=this.parts,u=this.leaving,d=this.passes;for(let t=0;t<c.length;t++){let n=c[t],{entity:f,object:p}=n;if(u&&n.seen!==d)continue;let m=r[f.row]??-1;if(m>=0){let e=a+m*o;this.placeAt(p,i,e,e+3,e+7)}else this.placeBody(e,f,p,i);s&&this.applyBones(e,n,i),l&&(n.partsOf!==l.version&&(n.parts=n.by?l.of(e,f):null,n.partsOf=l.version),n.parts&&l.place(e,f,p,n.parts))}}placeInstances(e){if(!e.view)return;let t=lx(e.view),n=this.root;for(let r of this.instancing){let{object:i}=r.model;this.modelParent(i)!==n&&this.attach(n,i),r.put(e,t,this.places)}}readPlace(e,t,n,r){let i=this.transformType>=0?e.valueOf(this.transformType,t)>>2:-1;if(i>=0){for(let e=0;e<10;e++)r[e]=n[i+e];return}r.set(sx);let a=this.body3dPosOffset>=0&&this.body3dRotOffset>=0?e.valueOf(this.body3dType,t):-1,o=a<0&&this.body2dPosOffset>=0&&this.body2dAngleOffset>=0?e.valueOf(this.body2dType,t):-1;if(a>=0){for(let e=0;e<3;e++)r[e]=n[(a+this.body3dPosOffset>>2)+e];for(let e=0;e<4;e++)r[3+e]=n[(a+this.body3dRotOffset>>2)+e]}else if(o>=0){for(let e=0;e<2;e++)r[e]=n[(o+this.body2dPosOffset>>2)+e];let e=n[o+this.body2dAngleOffset>>2]*.5;r[5]=Math.sin(e),r[6]=Math.cos(e)}}placeBody(e,t,n,r){let i=this.body3dType>=0&&this.body3dPosOffset>=0&&this.body3dRotOffset>=0?e.valueOf(this.body3dType,t):-1;if(i>=0){this.placeAt(n,r,i+this.body3dPosOffset>>2,i+this.body3dRotOffset>>2,-1);return}let a=this.body2dType>=0&&this.body2dPosOffset>=0&&this.body2dAngleOffset>=0?e.valueOf(this.body2dType,t):-1;if(a>=0){let e=a+this.body2dPosOffset>>2,t=r[a+this.body2dAngleOffset>>2]*.5;this.move(n,r[e],r[e+1],0,0,0,Math.sin(t),Math.cos(t))}}placeAt(e,t,n,r,i){this.move(e,t[n],t[n+1],t[n+2],t[r],t[r+1],t[r+2],t[r+3]),i>=0&&this.resize(e,t[i],t[i+1],t[i+2])}controllerAt(e,t){let n=t+this.animControllerOffset;return this.animControllerOffset<0?-1:this.animControllerSize===1?e.getUint8(n):this.animControllerSize===2?e.getUint16(n,!0):e.getUint32(n,!0)}applyBones(e,t,n){if(this.animPoseOffset<0||this.animPoseElem!==40||!e.view)return;let r=e.view,i=e.valueOf(this.animatedLocalType,t.entity,!0);if(i<0)return;let a=e.entry(r.getUint32(i+this.animPoseOffset,!0));if(!a||a.length<40)return;let o=Math.floor(a.length/40);t.boneWait&&--t.boneWait===0&&(t.bones=null,t.boneLookup=null);let s=this.controllerAt(r,i);if(!t.bones||t.boneCount!==o||t.boneController!==s||t.boneLayout!==this.animLayout){let n=t.boneLookup??=this.bonesOf(t.object),a=Array(o).fill(null);if(this.animBonesOffset>=0&&this.animBonesElem>0){let t=e.entry(r.getUint32(i+this.animBonesOffset,!0));if(t){let i=Math.min(o,Math.floor(t.length/this.animBonesElem));for(let o=0;o<i;o++){let i=e.entry(r.getUint32(t.at+o*this.animBonesElem,!0));if(!i)continue;let s=this.textDecoder.decode(new Uint8Array(r.buffer,r.byteOffset+i.at,i.length).slice());a[o]=n.get(s)??null}}}t.bones=a,t.boneWait=a.some(e=>e)?0:10,t.boneCount=o,t.boneController=s,t.boneLayout=this.animLayout}let c=t.bones;for(let e=0;e<o;e++){let t=c[e],r=(a.at>>2)+e*10;t&&this.placeAt(t,n,r,r+3,r+7)}}};function ix(e,t){let n=0;for(let r of e)r.seen===t&&(e[n++]=r);e.length=n}function ax(e){let t=o2.find(t=>t.info===e)?.def;return e.slots.flatMap(({key:e,componentName:n})=>{let r=n===`Box3D.Wheel`?t?.components[e]?.mesh:void 0;return r===void 0?[]:[{key:e,mesh:r}]})}var ox=new Int32Array,sx=[0,0,0,0,0,0,1,1,1,1],cx=new Uint8Array(new Uint16Array([1]).buffer)[0]===1;function lx(e){let t=e.byteLength>>2;if(cx&&!(e.byteOffset&3))return new Float32Array(e.buffer,e.byteOffset,t);let n=new Float32Array(t);for(let r=0;r<t;r++)n[r]=e.getFloat32(r*4,!0);return n}var ux=Number.parseInt(`188`)<186,dx=new WeakSet,fx=new WeakSet,px=64,mx=class{object;sphere=new fs;colors=null;constructor(e,t,n){(function(e,t,n){let r=`instances(${e}, geometry, material)`;if(!t?.isBufferGeometry){let n=t?.isMesh;throw new Y(`PWB0011`,`${r} needs a Three.js BufferGeometry, not ${wv(t)}. `+(n?`Pass the mesh's parts: mesh.geometry, mesh.material.`:typeof t==`function`?`Every instance is drawn with the same one, so pass it and not a function that makes it.`:`Like \`sim.instances(${e}, new BoxGeometry(), new MeshStandardMaterial())\`.`))}let i=Array.isArray(n)?n:[n],a=i.find(e=>!e?.isMaterial);if(a!==void 0||!i.length||n===void 0)throw new Y(`PWB0011`,`${r} needs a Three.js Material, or an array of them for the geometry's groups, not ${wv(Array.isArray(n)?a:n)}`)})(e,t,n),this.object=new yl(t,n,px),this.object.count=0,this.object.instanceMatrix.setUsage(nr),this.object.boundingSphere=this.sphere.makeEmpty(),function(e){if(!ux)return;dx.add(e);let t=e=>function(...t){(function(e){let t=e._objects;if(!t||fx.has(t))return;fx.add(t);let n=t.createRenderObject;t.createRenderObject=function(...e){let t=n.apply(this,e),r=t.object;if(!dx.has(r))return t;let i=()=>t.dispose(),{onDispose:a,getNodeBuilderState:o}=t;return r.addEventListener(`dispose`,i),t.onDispose=()=>{r.removeEventListener(`dispose`,i),a.call(t)},t.getNodeBuilderState=()=>{let{count:e}=r;r.count=r.instanceMatrix.count;try{return o.call(t)}finally{r.count=e}},t}})(t[0]),e.apply(this,t)},n=t(e.onBeforeRender);Object.defineProperty(e,"onBeforeRender",{enumerable:!0,configurable:!0,get:()=>n,set:e=>{n=t(e)}})}(this.object),Object.defineProperty(this.object,"instanceColor",{enumerable:!0,configurable:!0,get:()=>this.colors,set:e=>{e!==this.colors&&(this.release(),this.colors=e)}})}get matrices(){return this.object.instanceMatrix.array}show(e){let t=this.object.instanceMatrix.count;e>t&&this.grow(Math.max(e,t*2)),this.object.count=e}grow(e){let t=this.object,{colors:n}=this;this.release();let r=new Float32Array(e*16);if(r.set(t.instanceMatrix.array),t.instanceMatrix=new dl(r,16).setUsage(nr),!n)return;let{itemSize:i}=n,a=new Float32Array(e*i).fill(1);a.set(n.array),this.colors=new dl(a,i).setUsage(n.usage)}release(){let e=this.object,{morphTexture:t}=e;e.morphTexture=null,e.dispose(),e.morphTexture=t}moved(e,t,{min:n,max:r,scale:i}){let a=this.object,o=a.instanceMatrix;if(t>e){for(let n of o.updateRanges)e=Math.min(e,n.start/16),t=Math.max(t,(n.start+n.count)/16);o.clearUpdateRanges(),o.addUpdateRange(e*16,(t-e)*16),o.needsUpdate=!0}if(a.boundingBox=null,a.boundingSphere=this.sphere,n[0]>r[0]){this.sphere.makeEmpty();return}a.geometry.boundingSphere||a.geometry.computeBoundingSphere();let{center:s,radius:c}=a.geometry.boundingSphere;this.sphere.center.set((n[0]+r[0])/2,(n[1]+r[1])/2,(n[2]+r[2])/2),this.sphere.radius=Math.hypot(r[0]-n[0],r[1]-n[1],r[2]-n[2])/2+(s.length()+c)*i}settle(){let{position:e,quaternion:t,scale:n}=this.object;e.equals(hx)||e.set(0,0,0),(t.x||t.y||t.z||t.w!==1)&&t.set(0,0,0,1),n.equals(gx)||n.set(1,1,1)}dispose(){this.object.dispose()}},hx=new W,gx=new W(1,1,1),_x=`Box3D.Wheel`;function vx(e,t,n){for(let r of e.children)t(r)||(n(r),vx(r,t,n))}var yx=class{host;version=0;bound=-1;schema={typesHash:``,types:[],shapes:[],enums:[]};wheelType=-1;center=0;rotation=0;distance=0;target=0;steer=0;compression=0;angle=0;cars=[];turns=new WeakMap;said=new Set;at=new W;turned=new vr;by=new vr;constructor(e){this.host=e}layout(e){this.schema=e,this.bound=-1,this.wheelType=this.typeOf(_x),this.center=this.offset(_x,`center`),this.rotation=this.offset(_x,`rotation`),this.distance=this.offset(_x,`suspensionDistance`),this.target=this.offset(_x,`targetPosition`),this.steer=this.offset(_x,`steerAngle`),this.compression=this.offset(_x,`compression`);let t=e.types[this.wheelType]?.fields.find(e=>e.name===`turned`);this.angle=this.offset(_x,`turned`)+(e.types[t?.ref??-1]?.fields.find(e=>e.name===`angle`)?.offset??0)}typeOf(e){return this.schema.types.findIndex(t=>t.name===e)}offset(e,t){return this.schema.types[this.typeOf(e)]?.fields.find(e=>e.name===t)?.offset??0}ready(){if(!(this.bound===o2.length||this.wheelType<0)){this.bound=o2.length,this.version++,this.cars=[];for(let{def:e,info:t}of[...o2].reverse()){let n=this.host.isOurs(t.game)?this.typeOf(t.component.name):-1;if(n<0||this.cars.some(e=>e.type===n))continue;let r=[];for(let{key:n,componentName:i,part:a}of t.slots){let o=i===_x?e.components[n].mesh:void 0;o!==void 0&&a&&r.push({car:t.name,key:n,mesh:o,kept:this.typeOf(a),of:this.offset(a,`of`)})}if(this.cars.push({type:n,wheels:r}),r.length)for(let e of[n,this.wheelType,...r.map(e=>e.kept)])this.host.want(e)}}}of(e,t){return this.cars.find(n=>n.wheels.length&&e.valueOf(n.type,t)>=0)?.wheels.map(e=>({wheel:e,entity:null,child:null,between:[],turn:new vr,searched:-1,wait:0}))??null}place(e,t,n,r){let i=e.view;if(!i)return;let{at:a,turned:o,by:s}=this;for(let c of r){if(!(c.child&&bx(n,c))&&!this.find(n,c))continue;c.entity?.alive||(c.entity=this.entityOf(e,i,t,c.wheel));let r=c.entity?e.valueOf(this.wheelType,c.entity):-1;if(r<0)continue;let l=Math.min(Math.max(i.getFloat32(r+this.target,!0),0),1),u=i.getFloat32(r+this.distance,!0)*(1-l)-i.getFloat32(r+this.compression,!0),d=r+this.rotation,f=r+this.center;o.set(i.getFloat32(d,!0),i.getFloat32(d+4,!0),i.getFloat32(d+8,!0),i.getFloat32(d+12,!0)),a.set(0,-u,0).applyQuaternion(o),a.x+=i.getFloat32(f,!0),a.y+=i.getFloat32(f+4,!0),a.z+=i.getFloat32(f+8,!0);let p=i.getFloat32(r+this.steer,!0)*(Math.PI/360),m=i.getFloat32(r+this.angle,!0)/2,h=Math.sin(p),g=Math.cos(p),_=Math.sin(m),v=Math.cos(m);o.multiply(s.set(g*_,h*v,-h*_,g*v)),xx(n.scale,a,o);for(let e of c.between)s.copy(e.quaternion).conjugate(),a.sub(e.position).applyQuaternion(s),o.premultiply(s).multiply(e.quaternion),xx(e.scale,a,o);c.child.position.copy(a),c.child.quaternion.multiplyQuaternions(o,c.turn)}}entityOf(e,t,n,r){let i=r.kept<0?-1:e.valueOf(r.kept,n);if(i<0)return null;let a=i+r.of;return e.entityOf(t.getUint32(a,!0),t.getUint32(a+4,!0),t.getUint32(a+8,!0),t.getUint32(a+12,!0))}find(e,t){if(t.searched===e.children.length&&t.wait-->0)return!1;let{mesh:n,car:r,key:i}=t.wheel,a=Sm.sanitizeNodeName(n),o=null,s=null,c=!1,l=new Set;vx(e,e=>this.host.isModel(e),e=>{c=!0,e.name&&l.add(e.name),e.name===n?o??=e:e.name===a&&(s??=e)});let u=o??s;if(t.child=u,t.between.length=0,!u){if(t.searched=e.children.length,t.wait=30,(c||`isMesh`in e)&&!this.said.has(`${r}.${i}`)){this.said.add(`${r}.${i}`);let e=[...l];console.error(new Y(`PWB0011`,`${r}.${i} moves "${n}", and the model that models(${r}, ...) made has nothing of that name in it. `+(e.length?`It has ${e.slice(0,20).join(`, `)}${e.length>20?` and ${e.length-20} more`:``}. Give \`mesh\` one of these names, or name the wheel's object so.`:`Name the wheel's object so (\`wheel.name = "${n}"\`), or leave \`mesh\` out.`)).message)}return!1}for(let n=u.parent;n&&n!==e;n=n.parent)t.between.unshift(n);let d=this.turns.get(u);return d||this.turns.set(u,d=u.quaternion.clone()),t.turn=d,!0}};function bx(e,t){let n=t.child.parent;for(let e=t.between.length-1;e>=0;e--){if(n!==t.between[e])return!1;n=n.parent}return n===e}function xx(e,t,n){t.set(t.x/(e.x||1),t.y/(e.y||1),t.z/(e.z||1));let r=e.x<0,i=e.y<0,a=e.z<0;i!==a&&(n.x=-n.x),r!==a&&(n.y=-n.y),r!==i&&(n.z=-n.z)}var Sx=class e extends rx{scene;constructor(e,t,n,r){super(e,t,n,r),this.scene=r.scene}static optionNames=[...u8.optionNames,`scene`];static checkOwnOptions(e){let t=e.scene;if(!(t instanceof ha))throw new Y(`PWB0011`,`Simulation.load from @purrnet/three needs a scene, \`Simulation.load(game, { scene })\`, not ${wv(t)}`+(t&&typeof t==`object`&&`isObject3D`in t?` from another copy of three. Make the page and @purrnet/three share one (your bundler's dedupe).`:``))}static create(t,n,r,i){return new e(t,n,r,i)}modelKind=`a Three.js Object3D, like a Mesh, a Group or model.clone()`;get root(){return this.scene}isModel(e){return e instanceof ha}makeGroup(){return new ga}modelParent(e){return e.parent}attach(e,t){e.add(t)}detach(e){e.removeFromParent()}move(e,t,n,r,i,a,o,s){let c=e.position,l=e.quaternion;(c.x!==t||c.y!==n||c.z!==r)&&c.set(t,n,r),(l.x!==i||l.y!==a||l.z!==o||l.w!==s)&&l.set(i,a,o,s)}resize(e,t,n,r){let i=e.scale;(i.x!==t||i.y!==n||i.z!==r)&&i.set(t,n,r)}placeAt(e,t,n,r,i){let a=e.position,o=e.quaternion,s=e.scale;(a.x!==t[n]||a.y!==t[n+1]||a.z!==t[n+2])&&a.fromArray(t,n),(o.x!==t[r]||o.y!==t[r+1]||o.z!==t[r+2]||o.w!==t[r+3])&&o.fromArray(t,r),i>=0&&(s.x!==t[i]||s.y!==t[i+1]||s.z!==t[i+2])&&s.fromArray(t,i)}bonesOf(e){let t=new Map,n=e=>{if(e.name&&!t.has(e.name)&&t.set(e.name,e),e instanceof ll&&e.skeleton)for(let n of e.skeleton.bones)n.name&&t.set(n.name,n)};return n(e),vx(e,e=>this.standsForEntity(e),n),t}instances(e,t,n){let r;return this.instanced(e,e=>r=new mx(e,t,n)),r.object}makeParts(e){return new yx(e)}drawn=null;toWorld=new pi;eye=new W;look=new W;frame(){this.followDrawing(),super.frame()}followDrawing(){let e=this.scene;for(;e.parent;)e=e.parent;if(!(e instanceof wa)||this.drawn?.scene===e)return;this.stopFollowing();let t=e.onBeforeRender;this.drawn={scene:e,before:t},e.onBeforeRender=(n,r,i,...a)=>{this.drawnWith(i),t.call(e,n,r,i,...a)}}stopFollowing(){this.drawn&&(this.drawn.scene.onBeforeRender=this.drawn.before),this.drawn=null}drawnWith(e){this.namedCamera||(this.toWorld.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse),e.getWorldPosition(this.eye),e.getWorldDirection(this.look),this.pageCamera(this.toWorld.elements,this.eye,this.look,e))}close(){this.stopFollowing(),super.close()}},Cx=e({SeatKeeper:()=>Ex,accountId:()=>Tx,gate:()=>wx}),wx={locked:!1,known:new Set};function Tx(){let e=localStorage.getItem(`triodomino.player`);return e||localStorage.setItem(`triodomino.player`,e=crypto.randomUUID()),e}var Ex=class extends i3{getClientPayload(){return Tx()}validateClientPayload(e){return typeof e!=`string`||e.length<8||e.length>64?r3.deny(`bad-id`):wx.locked&&!wx.known.has(e)?r3.deny(`in-progress`):r3.accept(e)}},e5=Object.freeze({name:`game`,typesHash:`8FEE244D09EDEE51`,simulation:`828564da8a51cbbe1c02dc1b5752459a8662bb59f70b5584818b2272fcc72547`,players:4,runtime:new URL(new URL(`purr-1ca47f2aabaf9f94-q2hKY0a-.js`,import.meta.url).href,``+import.meta.url).href,program:Object.freeze({url:new URL(new URL(`game-6ab348e49af86e11-DAeKPoAy.wasm`,import.meta.url).href,``+import.meta.url).href,size:1611016}),pack:null,flags:Object.freeze([])}),t5=Object.freeze({kind:`component`,name:`Rules`,game:e5}),n5=Object.freeze({kind:`component`,name:`Bot`,game:e5}),r5=Object.freeze({kind:`component`,name:`Table`,game:e5}),i5=Object.freeze({kind:`component`,name:`Hand`,game:e5}),a5=Object.freeze({kind:`component`,name:`Dealer`,game:e5}),o5=Object.freeze({kind:`command`,name:`Table_setName`,perEntity:!0,game:e5}),s5=Object.freeze({kind:`command`,name:`Table_setReady`,perEntity:!0,game:e5}),c5=Object.freeze({kind:`command`,name:`Table_setTimer`,perEntity:!0,game:e5}),l5=Object.freeze({kind:`command`,name:`Table_addBot`,perEntity:!0,game:e5}),u5=Object.freeze({kind:`command`,name:`Table_removeBot`,perEntity:!0,game:e5}),d5=Object.freeze({kind:`command`,name:`Table_react`,perEntity:!0,game:e5}),f5=Object.freeze({kind:`command`,name:`Table_stir`,perEntity:!0,game:e5}),p5=Object.freeze({kind:`command`,name:`Table_claim`,perEntity:!0,game:e5}),m5=Object.freeze({kind:`command`,name:`Table_act`,perEntity:!0,game:e5});{let e=Cx;a3.set(e5,()=>function(e,t){let n=new Set(Object.values(e).filter(e=>typeof e==`function`&&e.prototype instanceof i3));if(n.size!==1)throw new Y(`PWB0017`,n.size?`${t}, which purr({ authenticator }) names, exports ${n.size} authenticators (${[...n].map(e=>e.name).join(`, `)}). Export only one`:`${t}, which purr({ authenticator }) names, has no authenticator. Export a class that extends MatchAuthenticator (from @purrnet/cheetah), with getClientPayload() and validateClientPayload(payload)`);return new[...n][0]}(e,`src/auth.ts`))}var h5=class e extends wy{static digit(e,t){return t===0?Math.trunc(e/100):t===1?Math.trunc(e/10)%10:e%10}static sum(t){return e.digit(t,0)+e.digit(t,1)+e.digit(t,2)}static isTriple(e){return e%111==0}static corner(t,n,r){return e.digit(t,(r+n)%3)}static isUp(e,t){return(e+t)%2==0}static vertexX(t,n,r){return r===0?t+1:e.isUp(t,n)?r===1?t+2:t:r===1?t:t+2}static vertexY(t,n,r){return e.isUp(t,n)?r===0?n+1:n:r===0?n:n+1}static vertexKey(t,n,r){return e.vertexX(t,n,r)*1e3+e.vertexY(t,n,r)}static cellKey(e,t){return e*1e3+t}static edges(t,n,r){let i=0;t.has(e.cellKey(n-1,r))&&(i+=1),t.has(e.cellKey(n+1,r))&&(i+=1);let a=e.isUp(n,r)?r-1:r+1;return t.has(e.cellKey(n,a))&&(i+=1),i}static fits(t,n,r,i,a,o){if(t.has(e.cellKey(i,a))||e.edges(t,i,a)===0)return!1;for(let t=0;t<3;t++){let s=e.vertexKey(i,a,t);if(n.has(s)&&(n.get(s)??0)!==e.corner(r,o,t))return!1}return!0}static hexagons(t,n,r){let i=0;for(let a=0;a<3;a++){let o=e.vertexX(n,r,a),s=e.vertexY(n,r,a),c=0;for(let i=0;i<3;i++)for(let a=0;a<2;a++){let l=o-i,u=s-a;(l===n&&u===r||t.has(e.cellKey(l,u)))&&(c+=1)}c===6&&(i+=1)}return i}static isBridge(t,n,r,i){if(e.edges(t,r,i)!==1)return!1;let a=0;for(let t=0;t<3;t++)n.has(e.vertexKey(r,i,t))&&(a+=1);return a===3}static bonus(t,n,r,i){let a=e.hexagons(t,r,i);return a>0?40+a*10:e.isBridge(t,n,r,i)?40:0}static canPlace(t,n,r){for(let[i]of t){let a=Math.trunc(i/1e3),o=i%1e3,s=e.isUp(a,o)?o-1:o+1;for(let i=0;i<3;i++)if(e.fits(t,n,r,a-1,o,i)||e.fits(t,n,r,a+1,o,i)||e.fits(t,n,r,a,s,i))return!0}return!1}};d2(h5,{name:`Rules`,game:e5,component:t5,statics:null,fields:{},staticFields:{},commands:{},views:[],staticViews:[],heard:[],shown:[]}),d2(class e extends wy{static rank(e,t){return t>=92?2:+(t>=75&&e===0)}static choose(t,n,r,i){let a=[],o=[],s=[],c=[],l=[],u=[];for(let e=0;e<r.length;e++){let i=r[e],d=-1,f=0,p=0,m=0,h=0;for(let[e]of t){let r=Math.trunc(e/1e3),a=e%1e3;for(let e=0;e<3;e++){let o=r,s=a;if(e===0?o=r-1:e===1?o=r+1:s=h5.isUp(r,a)?a-1:a+1,!(o<1||o>198||s<1||s>198))for(let e=0;e<3;e++){if(!h5.fits(t,n,i,o,s,e))continue;let r=h5.bonus(t,n,o,s);h5.sum(i)+r>d&&(d=h5.sum(i)+r,f=r,p=o,m=s,h=e);break}}}d<0||(a.push(i),o.push(d),s.push(f),c.push(p),l.push(m),u.push(h))}let d=[];if(a.length===0)return d;let f=e.top(o),p=e.rank(s[f],i);for(;p>0;){--p,o[f]=-1;let t=e.top(o);if(o[t]<0)break;f=t}return d.push(a[f]),d.push(c[f]),d.push(l[f]),d.push(u[f]),d}static top(e){let t=0;for(let n=1;n<e.length;n++)e[n]>e[t]&&(t=n);return t}},{name:`Bot`,game:e5,component:n5,statics:null,fields:{},staticFields:{},commands:{},views:[],staticViews:[],heard:[],shown:[]});var g5=function(e){return e[e.Lobby=0]=`Lobby`,e[e.Playing=1]=`Playing`,e[e.RoundEnd=2]=`RoundEnd`,e[e.GameOver=3]=`GameOver`,e}({}),_5=function(e){return e[e.Start=0]=`Start`,e[e.Place=1]=`Place`,e[e.Draw=2]=`Draw`,e[e.Pass=3]=`Pass`,e[e.Next=4]=`Next`,e[e.Lobby=5]=`Lobby`,e}({}),v5=function(e){return e[e.None=0]=`None`,e[e.Deal=1]=`Deal`,e[e.Open=2]=`Open`,e[e.Place=3]=`Place`,e[e.Draw=4]=`Draw`,e[e.Stuck=5]=`Stuck`,e[e.Pass=6]=`Pass`,e[e.Timeout=7]=`Timeout`,e[e.Out=8]=`Out`,e[e.Blocked=9]=`Blocked`,e[e.Goal=10]=`Goal`,e}({}),y5=class extends wy{everyone(){for(let e=0;e<this.ready.length;e++)if(!this.ready[e])return!1;return this.ready.length>1}},b5=class extends wy{},x5=class extends wy{humans(){let e=0;for(let t=0;t<this.bots.length;t++)this.bots[t]===0&&(e+=1);return e}opening(e){return h5.isTriple(e)?100+h5.sum(e):h5.sum(e)}held(e){let t=0;for(let n=0;n<this.heldSeat.length;n++)this.heldSeat[n]===e&&(t+=1);return t}heldSum(e){let t=0;for(let n=0;n<this.heldSeat.length;n++)this.heldSeat[n]===e&&(t+=h5.sum(this.heldCode[n]));return t}cellsOf(){let e=new Map;for(let t=0;t<this.cellX.length;t++)e.set(h5.cellKey(this.cellX[t],this.cellY[t]),this.cellCode[t]);return e}cornersOf(){let e=new Map;for(let t=0;t<this.cellX.length;t++)for(let n=0;n<3;n++)e.set(h5.vertexKey(this.cellX[t],this.cellY[t],n),h5.corner(this.cellCode[t],this.cellRot[t],n));return e}canMove(e){let t=this.cellsOf(),n=this.cornersOf();for(let r=0;r<this.heldCode.length;r++)if((e<0||this.heldSeat[r]===e)&&h5.canPlace(t,n,this.heldCode[r]))return!0;return!1}};d2(y5,{name:`Table`,game:e5,component:r5,statics:null,fields:{phase:`phase`,host:`host`,players:`players`,names:`names`,bots:`bots`,online:`online`,ready:`ready`,countAt:`countAt`,scores:`scores`,counts:`counts`,gains:`gains`,leftovers:`leftovers`,reactKind:`reactKind`,reactSeq:`reactSeq`,reactTick:`reactTick`,cellX:`cellX`,cellY:`cellY`,cellCode:`cellCode`,cellRot:`cellRot`,cellSeat:`cellSeat`,round:`round`,turn:`turn`,turnId:`turnId`,draws:`draws`,stuck:`stuck`,pool:`pool`,turnSeconds:`turnSeconds`,startTick:`startTick`,deadline:`deadline`,winner:`winner`,note:`note`,noteSeat:`noteSeat`,notePoints:`notePoints`,noteBonus:`noteBonus`,noteSeq:`noteSeq`,now:`now`},staticFields:{},commands:{setName:{command:o5,values:{name:`name`}},setReady:{command:s5,values:{on:`on`}},setTimer:{command:c5,values:{seconds:`seconds`}},addBot:{command:l5,values:{}},removeBot:{command:u5,values:{id:`id`}},react:{command:d5,values:{kind:`kind`}},stir:{command:f5,values:{a:`a`,b:`b`,c:`c`,d:`d`}},claim:{command:p5,values:{account:`account`}},act:{command:m5,values:{kind:`kind`,turnId:`turnId`,code:`code`,x:`x`,y:`y`,rot:`rot`}}},views:[],staticViews:[],heard:[],shown:[]}),d2(b5,{name:`Hand`,game:e5,component:i5,statics:null,fields:{tiles:`tiles`},staticFields:{},commands:{},views:[],staticViews:[],heard:[],shown:[]}),d2(x5,{name:`Dealer`,game:e5,component:a5,statics:null,fields:{s0:`s0`,s1:`s1`,s2:`s2`,s3:`s3`,stirred:`stirred`,deck:`deck`,heldCode:`heldCode`,heldSeat:`heldSeat`,dirty:`dirty`,host:`host`,players:`players`,online:`online`,bots:`bots`,botAt:`botAt`,turnSeconds:`turnSeconds`,phase:`phase`,scores:`scores`,gains:`gains`,leftovers:`leftovers`,cellX:`cellX`,cellY:`cellY`,cellCode:`cellCode`,cellRot:`cellRot`,cellSeat:`cellSeat`,round:`round`,turn:`turn`,turnId:`turnId`,draws:`draws`,stuck:`stuck`,startTick:`startTick`,deadline:`deadline`,winner:`winner`,note:`note`,noteSeat:`noteSeat`,notePoints:`notePoints`,noteBonus:`noteBonus`,noteSeq:`noteSeq`,pruning:`pruning`,claimBy:`claimBy`,claimId:`claimId`,kinds:`kinds`,seats:`seats`,turnIds:`turnIds`,codes:`codes`,xs:`xs`,ys:`ys`,rots:`rots`},staticFields:{},commands:{},views:[],staticViews:[],heard:[],shown:[]});var S5=`triodomino.place`,C5=await Sx.load(e5,{scene:new wa,hosting:`player-hosted`,projectKey:`pk_pub_dcb4143355c87b67e97385fa07f50b1bc07781af82e50586d44d0f16d4112390`});function w5({reason:e,message:t},n=!1){let r=c.reasons;return e===`denied`?r[t]??r.denied:e===`failed`?r[n?`open`:`join`]:r[e]??r.unknown}function T5(){try{return JSON.parse(sessionStorage.getItem(S5)??`null`)}catch{return null}}function E5(e,t){sessionStorage.setItem(S5,JSON.stringify({room:e,host:t}))}function e7(){sessionStorage.removeItem(S5)}var t7=()=>C5.entities(y5)[0]??null,n7=()=>C5.status.player,r7=!1;new Worker(URL.createObjectURL(new Blob([`setInterval(()=>postMessage(0),50)`]))).onmessage=()=>{(document.hidden||performance.now()-i7.last>45)&&a7()};var i7={frames:0,last:0};function a7(){C5.frame(),i7.frames++,i7.last=performance.now(),function(){let e=t7();if(!e||C5.status.state!==`connected`||(!r7&&e.players.indexOf(n7())>=0&&(r7=!0,e.claim(Tx())),!C5.status.server))return;wx.locked=e.phase!==g5.Lobby;let t=C5.entities(x5)[0];if(!t?.claimBy)return;let n=new Set;for(let r=0;r<t.claimBy.length;r++)e.players.indexOf(t.claimBy[r])>=0&&n.add(t.claimId[r]);wx.known=n}()}var o7=class extends wa{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new iu;e.deleteAttribute(`uv`);let t=new bf({side:1}),n=new bf,r=new am(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new Tc(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new yl(e,n,6),o=new ha;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new Tc(e,s7(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new Tc(e,s7(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new Tc(e,s7(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new Tc(e,s7(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Tc(e,s7(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Tc(e,s7(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function s7(e){return new Sf({color:0,emissive:0xffffff,emissiveIntensity:e})}var c7=new W;function l7(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;c7.copy(t),c7[r]=0,c7.normalize();let l=.5*o/(o+s),u=1-c7.angleTo(e)/c;return Math.sign(c7[n])===1?u*l:s/(o+s)+l+l*(1-u)}var u7=class e extends iu{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new W,c=new W,l=new W(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new W,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=l7(m,c,`z`,`y`,i,n),f[a+1]=1-l7(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-l7(m,c,`z`,`y`,i,n),f[a+1]=1-l7(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-l7(m,c,`x`,`z`,i,e),f[a+1]=l7(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-l7(m,c,`x`,`z`,i,e),f[a+1]=1-l7(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-l7(m,c,`x`,`y`,i,e),f[a+1]=1-l7(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=l7(m,c,`x`,`y`,i,e),f[a+1]=1-l7(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function d7(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Ss;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=f7(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=f7(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function f7(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?ye:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new as(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function p7(e,t=Math.PI/3,n=1e-4){n=Math.max(n,2**-52);let r=e.index?e.toNonIndexed():e,i=r.attributes.position,a=i.count,o;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)o=i.array;else{o=new Float64Array(a*3);for(let e=0;e<a;e++)o[3*e+0]=i.getX(e),o[3*e+1]=i.getY(e),o[3*e+2]=i.getZ(e)}let s=Math.cos(t),c=(1+1e-10)/n,l=a/3,u=new Float64Array(l*3);for(let e=0;e<l;e++){let t=9*e,n=o[t+0],r=o[t+1],i=o[t+2],a=o[t+3],s=o[t+4],c=o[t+5],l=o[t+6],d=o[t+7],f=o[t+8],p=l-a,m=d-s,h=f-c,g=n-a,_=r-s,v=i-c,y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=1/(Math.sqrt(y*y+b*b+x*x)||1);u[3*e+0]=y*S,u[3*e+1]=b*S,u[3*e+2]=x*S}let d=new Int32Array(a),f=new Float64Array(a*3),p=1;for(;p<a*2;)p<<=1;let m=p-1,h=new Int32Array(p),g=0;for(let e=0;e<a;e++){let t=3*e,n=Math.trunc(o[t+0]*c),r=Math.trunc(o[t+1]*c),i=Math.trunc(o[t+2]*c),a=(Math.imul(n,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791))&m;for(;;){let t=h[a];if(t===0){let t=3*g;f[t+0]=n,f[t+1]=r,f[t+2]=i,h[a]=g+1,d[e]=g++;break}let o=3*(t-1);if(f[o+0]===n&&f[o+1]===r&&f[o+2]===i){d[e]=t-1;break}a=a+1&m}}let _=new Int32Array(g+1);for(let e=0;e<a;e++)_[d[e]+1]++;for(let e=0;e<g;e++)_[e+1]+=_[e];let v=new Int32Array(a),y=_.slice(0,g);for(let e=0;e<l;e++){let t=3*e;v[y[d[t+0]]++]=e,v[y[d[t+1]]++]=e,v[y[d[t+2]]++]=e}let b=new Float32Array(a*3);for(let e=0;e<l;e++){let t=3*e,n=u[t+0],r=u[t+1],i=u[t+2];for(let e=0;e<3;e++){let a=t+e,o=d[a],c=0,l=0,f=0;for(let e=_[o],t=_[o+1];e<t;e++){let t=3*v[e],a=u[t+0],o=u[t+1],d=u[t+2];n*a+r*o+i*d>s&&(c+=a,l+=o,f+=d)}let p=1/(Math.sqrt(c*c+l*l+f*f)||1);b[3*a+0]=c*p,b[3*a+1]=l*p,b[3*a+2]=f*p}}return r.setAttribute(`normal`,new as(b,3,!1)),r}var m7=Math.sqrt(3)/2,h7=.13,g7=1/Math.sqrt(3),_7=.028,v7=.072,y7=[[],[[0,0]],[[-1,1],[1,-1]],[[-1,1],[0,0],[1,-1]],[[-1,1],[1,1],[-1,-1],[1,-1]],[[-1,1],[1,1],[0,0],[-1,-1],[1,-1]]];function b7(e,t){let n=[0,1,2].map(t=>{let n=Math.PI/2-t*Math.PI*2/3;return new U(Math.cos(n),Math.sin(n)).multiplyScalar(g7*e)}),r=new nd;return n.forEach((e,i)=>{let a=n[(i+2)%3],o=n[(i+1)%3],s=e.clone().add(a.clone().sub(e).setLength(t)),c=e.clone().add(o.clone().sub(e).setLength(t));i===0?r.moveTo(s.x,s.y):r.lineTo(s.x,s.y),r.quadraticCurveTo(e.x,e.y,c.x,c.y)}),r.closePath(),r}function x7(e){let t=[];return e.forEach((e,n)=>{let r=-(n*Math.PI*2)/3;for(let[n,i]of y7[e]){let e=n*v7,a=i*v7+.275;t.push({x:e*Math.cos(r)-a*Math.sin(r),y:e*Math.sin(r)+a*Math.cos(r)})}}),t}var S7=function(){let e=new sf(b7(.965-2*_7/g7,.075),{depth:h7-_7*2,bevelThickness:_7,bevelSize:_7,bevelSegments:4,curveSegments:6});return e.translate(0,0,_7),p7(e,.7)}(),C7=new Map,w7=new sc({color:1316380}),T7=new sc({color:4541790}),E7=new xf({color:0xfbfaf5,roughness:.32,clearcoat:.5,clearcoatRoughness:.25}),e9=new bf({color:9410728,roughness:.7});function t9(e){return[h5.digit(e,0),h5.digit(e,1),h5.digit(e,2)]}var n9=class extends ga{body;face;constructor(e){super(),this.body=new Tc(S7,E7),this.body.castShadow=!0,this.body.receiveShadow=!0,this.add(this.body);let t=function(e){let t=e.join(``);if(!C7.has(t)){let n=x7(e).map(e=>new au(.031,18).translate(e.x,e.y,.1315));C7.set(t,n.length?d7(n):null)}return C7.get(t)}(e);this.face=t?new Tc(t,w7):null,this.face&&this.add(this.face)}dim(e){this.body.material=e?e9:E7,this.face&&(this.face.material=e?T7:w7)}};function r9(e,t){let n=0,r=0;for(let i=0;i<3;i++)n+=h5.vertexX(e,t,i),r+=h5.vertexY(e,t,i);return{x:(n/3-101)/2,y:(r/3-100.5)*m7}}function i9(e,t,n){return(h5.isUp(e,t)?0:Math.PI)+n*Math.PI*2/3}function a9(e){return`<svg class="mini" viewBox="-52 -60 104 92" aria-hidden="true"><path d="M0-50 43 25H-43Z"/>${x7(t9(e)).map(e=>`<circle cx="${(e.x*100).toFixed(1)}" cy="${(-e.y*100).toFixed(1)}" r="3.6"/>`).join(``)}</svg>`}var o9=.3,s9=32,c9=[0xffc83d,0xff6b5e,6280074,0xc792ff];function l9(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new eu(r);return i.colorSpace=Cn,i.wrapS=i.wrapT=oe,i.anisotropy=8,i}function u9(e){let t=e;return()=>(t=t*16807%0x7fffffff)/0x7fffffff}var d9=class{canvas;handlers;renderer;scene=new wa;camera=new rm(s9,1,.5,200);rackScene=new wa;rackCamera=new om(0,1,1,0,1,3e3);sun=new cm(0xfff2dc,2.5);rackSun=new cm(0xfff2dc,2.3);tiles=new ga;marks=new ga;shelf=new ga;markFill=new sc({color:0xffd34d,transparent:!0,opacity:.4,depthWrite:!1});markHot=new sc({color:0xfff0b0,transparent:!0,opacity:.85,depthWrite:!1});markLine=new sc({color:0xffe9a3,transparent:!0,opacity:.95,depthWrite:!1});markShape=new uf(b7(.9,.1));markRing;wood=new bf({map:function(){let e=u9(4242);return l9(1024,256,t=>{t.fillStyle=`#5b3218`,t.fillRect(0,0,1024,256);for(let n=0;n<190;n++){let n=e()*256,r=(e()-.5)*26;t.strokeStyle=e()>.45?`rgba(28,12,4,${.08+e()*.22})`:`rgba(190,120,66,${.05+e()*.13})`,t.lineWidth=.6+e()*3,t.beginPath(),t.moveTo(0,n),t.bezierCurveTo(340,n+r,680,n-r,1024,n),t.stroke()}})}(),roughness:.55});last;ray=new wm;floor=new Es(new W(0,0,1),0);tweens=new Set;pointers=new Map;cells=[];spots=[];rack=[];handKey=``;ghost=null;ghostKey=``;selected=-1;hidden=-1;hot=null;drag=null;panFrom=null;pinch=0;width=1;height=1;insets={top:0,bottom:0,left:0,right:0};at={x:0,y:0,dist:14};goal={x:0,y:0,dist:14};auto=!0;dirty=!0;clock=0;drift=!1;rackTop=0;onAuto=()=>{};constructor(e,t){this.canvas=e,this.handlers=t,this.renderer=new Cv({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.autoClear=!1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.shadowMap.autoUpdate=!1,this.renderer.toneMapping=7,this.bakeLight(),this.scene.environmentIntensity=.5,this.rackScene.environmentIntensity=.55,this.scene.background=new K(1195904);let n=function(){let e=u9(77);return l9(1024,1024,t=>{t.fillStyle=`#1d5fb4`,t.fillRect(0,0,1024,1024);for(let n=0;n<4;n++){let r=Array.from({length:8},e);for(let e=-1;e<9;e++){let i=(e+n)%2==0,a=e*256/2,o=1024-n*256,s=r[(e+8)%8];t.beginPath(),i?(t.moveTo(a,o),t.lineTo(a+256,o),t.lineTo(a+128,o-256)):(t.moveTo(a,o-256),t.lineTo(a+256,o-256),t.lineTo(a+128,o)),t.closePath(),t.fillStyle=s>.5?`rgba(120,185,255,${(s-.5)*.2})`:`rgba(8,30,90,${(.5-s)*.22})`,t.fill(),t.strokeStyle=`rgba(170,210,255,.10)`,t.lineWidth=3,t.stroke()}}for(let n=0;n<26e3;n++)t.fillStyle=e()>.5?`rgba(255,255,255,.035)`:`rgba(0,10,40,.05)`,t.fillRect(e()*1024,e()*1024,2,2)})}();n.repeat.set(40,40);let r=new Tc(new lf(160,160*m7),new bf({map:n,roughness:.92}));r.position.set(.5,-m7/2,0),r.receiveShadow=!0,this.scene.add(r),this.setupSun(this.sun,2048,4),this.setupSun(this.rackSun,1024,5),this.scene.add(this.sun,this.sun.target,this.tiles,this.marks),this.rackScene.add(this.rackSun,this.rackSun.target,this.shelf),this.rackCamera.position.z=1500;let i=b7(.99,.09);i.holes.push(b7(.87,.075)),this.markRing=new uf(i);let a=b7(1.1,.1);a.holes.push(b7(.95,.075)),this.last=new Tc(new uf(a),new sc({transparent:!0,opacity:.95,depthWrite:!1})),this.last.visible=!1,this.scene.add(this.last),e.addEventListener(`pointerdown`,e=>this.down(e)),e.addEventListener(`pointermove`,e=>this.move(e)),e.addEventListener(`pointerup`,e=>this.up(e,!1)),e.addEventListener(`pointercancel`,e=>this.up(e,!0)),e.addEventListener(`wheel`,e=>this.wheel(e),{passive:!1}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`webglcontextrestored`,()=>{this.bakeLight(),this.wake()})}bakeLight(){let e=new rg(this.renderer);this.scene.environment=this.rackScene.environment=e.fromScene(new o7,.04).texture}setupSun(e,t,n){e.castShadow=!0,e.shadow.mapSize.set(t,t),e.shadow.radius=n,e.shadow.bias=-6e-4,e.shadow.normalBias=.02}wake(){this.dirty=!0}get perPixel(){return 2*Math.tan(s9*Math.PI/360)/this.height}resize(e,t,n){let r=e!==this.width||t!==this.height;this.width=e,this.height=t,this.insets=n;let i=Math.min(devicePixelRatio,2);(r||this.renderer.getPixelRatio()!==i)&&(this.renderer.setPixelRatio(i),this.renderer.setSize(e,t,!1)),this.rackCamera.right=e,this.rackCamera.top=t,this.rackCamera.updateProjectionMatrix();let a=(n.left+e-n.right)/2,o=(n.top+t-n.bottom)/2;this.camera.aspect=e/t,this.camera.setViewOffset(e,t,e/2-a,t/2-o,e,t),this.handKey=``,this.fit(),r&&(this.at={...this.goal}),this.wake()}fit(){if(!this.auto)return;let e=Math.min(150,Math.max(84,Math.min(this.width,this.height)*.16));if(this.drift){this.goal={x:0,y:0,dist:1/(e*this.perPixel)};return}let t=[...this.cells,...this.spots].map(e=>r9(e.x,e.y));t.length===0&&t.push({x:0,y:0});let n=t.map(e=>e.x),r=t.map(e=>e.y),i=Math.min(...n)-1.3,a=Math.max(...n)+1.3,o=Math.min(...r)-1.1,s=Math.max(...r)+1.1,c=Math.max(120,this.width-this.insets.left-this.insets.right),l=Math.max(120,this.height-this.insets.top-this.insets.bottom),u=Math.max((a-i)/(c*this.perPixel),(s-o)*Math.cos(o9)/(l*this.perPixel))+(s-o)*Math.sin(o9)/2;this.goal={x:(i+a)/2,y:(o+s)/2,dist:Math.max(1/(e*this.perPixel),u)}}recenter(){this.setAuto(!0),this.fit(),this.wake()}setAuto(e){this.auto!==e&&(this.auto=e,this.onAuto(e))}setDrift(e){this.drift=e,this.fit(),this.wake()}setBoard(e,t){let n=this.cells,r=e.length>=n.length&&n.every((t,n)=>t.x===e[n].x&&t.y===e[n].y&&t.code===e[n].code);if(r&&e.length===n.length&&!t)return!1;(!r||t)&&this.tiles.clear();let i=r&&!t?n.length:0,a=e.length-i===1;for(let n=i;n<e.length;n++){let r=e[n],i=new n9(t?t[n]:t9(r.code)),o=r9(r.x,r.y);i.position.set(o.x,o.y,0),i.rotation.z=i9(r.x,r.y,t?0:r.rot),this.tiles.add(i),a&&this.tween(.26,e=>{let t=1-e*e;i.position.z=t*1.6,i.rotation.x=t*.35})}this.cells=e;let o=e[e.length-1];if(this.last.visible=!!o&&!t,o&&!t){let e=r9(o.x,o.y);this.last.position.set(e.x,e.y,.012),this.last.rotation.z=i9(o.x,o.y,0),this.last.material.color.set(c9[o.seat]??0xffffff);let t=this.project(o.x,o.y);t.x>this.insets.left&&t.x<this.width-this.insets.right&&t.y>this.insets.top&&t.y<this.height-this.insets.bottom||this.setAuto(!0)}else this.setAuto(!0);return this.fit(),this.wake(),!0}setSpots(e){if(e.length!==0||this.spots.length!==0){this.spots=e,this.hot=null,this.marks.clear();for(let t of e){let e=new ga,n=r9(t.x,t.y),r=new Tc(this.markShape,this.markFill),i=new Tc(this.markRing,this.markLine);i.position.z=.002,e.add(r,i),e.position.set(n.x,n.y,.02),e.rotation.z=i9(t.x,t.y,0),this.marks.add(e)}this.fit(),this.wake()}}setGhost(e,t){let n=t?`${e}:${t.x}:${t.y}:${t.rot}`:``;if(n!==this.ghostKey){if(this.ghostKey=n,this.ghost&&this.scene.remove(this.ghost),this.ghost=null,t){let n=new n9(t9(e)),r=r9(t.x,t.y);n.position.set(r.x,r.y,.1),n.rotation.z=i9(t.x,t.y,t.rot),this.scene.add(n),this.ghost=n}this.wake()}}planRack(e,t,n){let r={rows:1,side:0,per:Math.max(1,e)},i=Math.min(112,Math.max(58,n*.13));for(let a=1;a<=4;a++){let o=Math.max(1,Math.ceil(e/a)),s=Math.min(i,(t-28)/(o*1.05),n*.3/(a*.98));s>r.side*1.25&&(r={rows:a,side:s,per:o})}return{...r,tall:r.rows*r.side*.98+22}}setHand(e,t,n,r,i,a){let o=`${e}|${t?[...t]:`-`}|${r}|${i.left},${i.right},${i.bottom}|${a}|${this.width}x${this.height}`;this.selected=n,o!==this.handKey&&(this.handKey=o,this.hidden=r,this.buildRack(e,t,i,a)),this.wake()}buildRack(e,t,n,r){let i=new Map(this.rack.map(e=>[e.code,e]));this.shelf.clear();for(let t of this.rack)e.includes(t.code)||this.rackScene.remove(t.mesh);if(this.rack=r?this.rack.filter(t=>e.includes(t.code)):(this.rack.forEach(e=>this.rackScene.remove(e.mesh)),[]),!r){this.rackTop=0;return}let a=this.planRack(e.length,n.right-n.left,this.height),o=(n.left+n.right)/2,s=Math.max(220,a.per*a.side*1.05+28),c=this.height-n.bottom;this.rackTop=a.tall;let l=new Tc(new u7(s,a.tall,24,4,9),this.wood);l.position.set(o,c+a.tall/2,0),l.receiveShadow=!0,this.shelf.add(l);for(let e=0;e<a.rows;e++){let t=c+9+e*a.side*.98,n=new Tc(new u7(s-8,10,40,3,4),this.wood);n.position.set(o,t,14),n.castShadow=n.receiveShadow=!0,this.shelf.add(n)}this.rack=e.map((n,r)=>{let s=i.get(n),l=a.rows-1-Math.floor(r/a.per),u=Math.min(a.per,e.length-Math.floor(r/a.per)*a.per),d=o+(r%a.per-(u-1)/2)*a.side*1.05,f=c+13+l*a.side*.98+a.side*.29,p=s?.mesh??new n9(t9(n));s||this.rackScene.add(p);let m=!t||t.has(n);p.dim(!m),p.visible=n!==this.hidden,p.scale.setScalar(a.side);let h={code:n,mesh:p,x:d,y:f,side:a.side,fits:m,shake:0};return!s&&i.size>0?(p.position.set(d,f+a.side,60),this.tween(.25,()=>{})):s||p.position.set(d,f,14),h}),this.rackSun.position.set(o-260,c+420,700),this.rackSun.target.position.set(o,c,0);let u=this.rackSun.shadow.camera,d=Math.max(s,a.tall)/2+80;u.left=-d,u.right=d,u.top=d,u.bottom=-d,u.near=100,u.far=1600,u.updateProjectionMatrix(),this.rackSun.shadow.normalBias=.6,this.rackSun.shadow.bias=-.002}shake(e){let t=this.rack.find(t=>t.code===e);t&&this.tween(.35,e=>{t.shake=Math.sin(e*Math.PI*6)*7*(1-e)},()=>{t.shake=0})}tween(e,t,n){t(0),this.tweens.add({from:this.clock,length:e,run:t,...n?{done:n}:{}})}project(e,t){let n=r9(e,t);this.place();let r=new W(n.x,n.y,h7).project(this.camera);return{x:(r.x+1)/2*this.width,y:(1-r.y)/2*this.height}}tilePoint(e){let t=this.rack.find(t=>t.code===e);return t?{x:t.x,y:this.height-t.y}:null}place(){let{x:e,y:t,dist:n}=this.at;this.camera.up.set(0,1,0),this.camera.position.set(e,t-Math.sin(o9)*n,Math.cos(o9)*n),this.camera.lookAt(e,t,0),this.camera.updateMatrixWorld()}ground(e,t){this.place(),this.ray.setFromCamera(new U(e/this.width*2-1,1-t/this.height*2),this.camera);let n=new W;return this.ray.ray.intersectPlane(this.floor,n)?n:null}spotNear(e,t){let n=null,r=Math.max(34,.5/(this.at.dist*this.perPixel));for(let i of this.spots){let a=this.project(i.x,i.y),o=Math.hypot(a.x-e,a.y-t);o<r&&(r=o,n=i)}return n}tileNear(e,t){let n=this.height-t,r=null,i=1/0;for(let t of this.rack){if(!t.mesh.visible)continue;let a=Math.abs(e-t.x),o=n-t.y;a>t.side*.55||o<-t.side*.42||o>t.side*.68||a<i&&(i=a,r=t)}return r}down(e){if(this.canvas.setPointerCapture(e.pointerId),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pointers.size===2){this.dropDrag(),this.panFrom=null,this.pinch=this.span();return}if(this.pointers.size>2)return;let t=this.tileNear(e.clientX,e.clientY);if(t){let n=new n9(t9(t.code));n.scale.setScalar(t.side),this.drag={code:t.code,mesh:n,id:e.pointerId,x:e.clientX,y:e.clientY,lift:e.pointerType===`touch`?58:0,live:!1}}else this.panFrom={id:e.pointerId,x:e.clientX,y:e.clientY,moved:!1}}span(){let[e,t]=[...this.pointers.values()];return e&&t?Math.hypot(e.x-t.x,e.y-t.y):0}middle(){let e=[...this.pointers.values()];return{x:e.reduce((e,t)=>e+t.x,0)/e.length,y:e.reduce((e,t)=>e+t.y,0)/e.length}}move(e){let t=this.pointers.get(e.pointerId);if(!t){let t=this.tileNear(e.clientX,e.clientY)||this.spotNear(e.clientX,e.clientY);this.canvas.style.cursor=t?`pointer`:`default`,this.selected>=0&&this.heat(this.spotNear(e.clientX,e.clientY));return}if(this.pointers.size===2&&this.pinch>0){let t=this.middle();this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});let n=this.middle(),r=this.span();this.zoom(this.pinch/Math.max(1,r),n.x,n.y),this.pinch=r,this.pan(t,n);return}this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});let n=this.drag;if(n&&n.id===e.pointerId){if(!n.live){if(Math.hypot(e.clientX-n.x,e.clientY-n.y)<8)return;if(!this.handlers.pick(n.code,!0)){this.drag=null;return}n.live=!0,this.rackScene.add(n.mesh)}let t=e.clientX,r=e.clientY-n.lift,i=this.spotNear(t,r);this.heat(i),this.setGhost(n.code,i),n.mesh.visible=!i,n.mesh.position.set(t,this.height-r,200),this.wake();return}let r=this.panFrom;if(r&&r.id===e.pointerId){if(!r.moved&&Math.hypot(e.clientX-r.x,e.clientY-r.y)<8)return;r.moved=!0,this.pan(t,{x:e.clientX,y:e.clientY})}}up(e,t){this.pointers.delete(e.pointerId),this.pointers.size<2&&(this.pinch=0);let n=this.drag;if(n&&n.id===e.pointerId){let r=n.live&&!t?this.spotNear(e.clientX,e.clientY-n.lift):null,i=n.live;this.dropDrag(),r?this.handlers.put(n.code,r):!i&&!t&&this.handlers.pick(n.code,!1);return}let r=this.panFrom;if(r&&r.id===e.pointerId){if(this.panFrom=null,r.moved||t)return;let n=this.selected>=0?this.spotNear(e.clientX,e.clientY):null;n?this.handlers.put(this.selected,n):this.handlers.miss()}}dropDrag(){this.drag&&(this.rackScene.remove(this.drag.mesh),this.drag=null,this.setGhost(0,null),this.heat(null),this.wake())}heat(e){e!==this.hot&&(this.hot=e,this.marks.children.forEach((t,n)=>{t.children[0].material=this.spots[n]===e?this.markHot:this.markFill}),this.wake())}pan(e,t){let n=this.ground(e.x,e.y),r=this.ground(t.x,t.y);n&&r&&(this.setAuto(!1),this.steer(this.at.x+n.x-r.x,this.at.y+n.y-r.y,this.at.dist))}zoom(e,t,n){let r=this.ground(t,n);this.setAuto(!1),this.steer(this.at.x,this.at.y,this.at.dist*e);let i=this.ground(t,n);r&&i&&this.steer(this.at.x+r.x-i.x,this.at.y+r.y-i.y,this.at.dist)}steer(e,t,n){let r=this.cells.map(e=>r9(e.x,e.y)),i=r.map(e=>e.x).concat(0),a=r.map(e=>e.y).concat(0);this.at={x:Math.min(Math.max(...i)+2,Math.max(Math.min(...i)-2,e)),y:Math.min(Math.max(...a)+2,Math.max(Math.min(...a)-2,t)),dist:Math.min(45,Math.max(1/(220*this.perPixel),n))},this.goal={...this.at},this.wake()}wheel(e){e.preventDefault(),this.zoom(Math.exp(Math.max(-120,Math.min(120,e.deltaY))*.0014),e.clientX,e.clientY)}frame(e){this.clock+=e;let t=this.dirty||this.tweens.size>0||this.spots.length>0||this.drift;for(let e of[...this.tweens]){let t=Math.min(1,(this.clock-e.from)/e.length);e.run(t),t===1&&(this.tweens.delete(e),e.done?.())}let n=1-Math.exp(-e*7);Math.abs(this.goal.x-this.at.x)+Math.abs(this.goal.y-this.at.y)+Math.abs(this.goal.dist-this.at.dist)>.002&&(this.at.x+=(this.goal.x-this.at.x)*n,this.at.y+=(this.goal.y-this.at.y)*n,this.at.dist+=(this.goal.dist-this.at.dist)*n,t=!0);let r=1-Math.exp(-e*16);for(let e of this.rack){let n=this.drag?.live&&this.drag.code===e.code;e.mesh.visible=e.code!==this.hidden&&!n;let i=e.code===this.selected?e.side*.2:0,a={x:e.x+e.shake,y:e.y+i,z:i?40:14},o=e.mesh.position;Math.abs(a.x-o.x)+Math.abs(a.y-o.y)+Math.abs(a.z-o.z)<.1||(o.x+=(a.x-o.x)*(e.shake?1:r),o.y+=(a.y-o.y)*r,o.z+=(a.z-o.z)*r,t=!0)}if(!t)return;this.dirty=!1;let i=.5+.5*Math.sin(this.clock*4.5);this.markFill.opacity=.24+i*.24,this.place(),this.drift&&this.camera.rotateZ(Math.sin(this.clock*.12)*.05);let a=Math.min(26,Math.max(6,this.at.dist*.62));this.sun.position.set(this.at.x-a*.5,this.at.y+a*.75,a*1.5),this.sun.target.position.set(this.at.x,this.at.y,0);let o=this.sun.shadow.camera;o.left=o.bottom=-a,o.right=o.top=a,o.near=.5,o.far=a*4,o.updateProjectionMatrix(),this.renderer.shadowMap.needsUpdate=!0,this.renderer.clear(),this.renderer.render(this.scene,this.camera),(this.rack.length>0||this.shelf.children.length>0)&&(this.renderer.clearDepth(),this.renderer.shadowMap.needsUpdate=!0,this.renderer.render(this.rackScene,this.rackCamera))}},f9=null,p9=null,m9=localStorage.getItem(`triodomino.muted`)===`1`;function h9(){f9||(f9=new AudioContext,p9=f9.createGain(),p9.gain.value=m9?0:.5,p9.connect(f9.destination)),f9.state===`suspended`&&f9.resume()}function g9(e,t,n,r,i,a=`sine`){if(!f9||!p9)return;let o=f9.currentTime+n,s=f9.createOscillator(),c=f9.createGain();s.type=a,s.frequency.setValueAtTime(e,o),s.frequency.exponentialRampToValueAtTime(t,o+r),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+.008),c.gain.exponentialRampToValueAtTime(1e-4,o+r),s.connect(c).connect(p9),s.start(o),s.stop(o+r+.02)}function _9(e,t,n,r){if(!f9||!p9)return;let i=f9.currentTime+t,a=Math.ceil(f9.sampleRate*n),o=f9.createBuffer(1,a,f9.sampleRate),s=o.getChannelData(0);for(let e=0;e<a;e++)s[e]=(Math.random()*2-1)*Math.exp(-7*e/a);let c=f9.createBufferSource(),l=f9.createBiquadFilter(),u=f9.createGain();c.buffer=o,l.type=`bandpass`,l.frequency.value=e,l.Q.value=1.6,u.gain.value=r,c.connect(l).connect(u).connect(p9),c.start(i)}function v9(e){f9&&!m9&&(e===`place`?(_9(1900,0,.07,1.6),_9(620,.004,.11,1.4),g9(210,120,0,.09,.35)):e===`draw`?(_9(2600,0,.12,.5),_9(1500,.09,.07,.9)):e===`turn`?(g9(587,587,0,.16,.22,`triangle`),g9(880,880,.12,.28,.22,`triangle`)):e===`bonus`?[523,659,784,1047].forEach((e,t)=>g9(e,e,.08+t*.075,.26,.2,`triangle`)):e===`win`?[523,659,784,1047,784,1047,1319].forEach((e,t)=>g9(e,e,t*.12,.38,.22,`triangle`)):e===`deny`?(g9(220,170,0,.12,.25,`square`),g9(170,130,.12,.16,.2,`square`)):e===`tick`?g9(523,523,0,.18,.28,`triangle`):e===`go`?g9(1047,1047,0,.34,.24,`triangle`):g9(480,760,0,.09,.2))}var Q=e=>document.getElementById(e),y9=`https://velsimir.github.io/ai-games/`,b9=location.hostname.endsWith(`.itch.zone`),x9=[`#ffc83d`,`#ff8379`,`#6fdc97`,`#cfa3ff`],S9=[`👍`,`👏`,`😂`,`😮`,`😢`,`😡`,`🔥`,`⏳`],C9=[30,60,90,0],w9=`loading`,T9=``,E9=!1,eS=0,tS=null,nS=!1,rS=0,iS=(new URLSearchParams(location.search).get(`room`)??``).toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,6),$=null,aS=[],oS=new Map,sS=``,cS=-1,lS=null,uS=-1,dS=-1,fS=new Map,pS=null,mS=0,hS=0,gS=!1,_S=0,vS=!1,yS=0,bS=``,xS=new d9(Q(`game`),{pick(e,t){return wS()?lS?!1:oS.has(e)?(pC(!t&&cS===e?-1:e),!0):(eC(e,c.noFit),!1):($?.phase===g5.Playing&&eC(e,c.nowPlaying(SS($.turn))),!1)},put(e,t){$&&wS()&&!lS&&fC(_5.Place,e,t)},miss(){pC(-1)}});xS.onAuto=e=>{Q(`fit`).hidden=e};function SS(e){let t=$?.bots[e]??0;return t>0?c.bot($.bots.filter(Boolean).length>1?t:0):$?.names[e]||(E9?c.you:c.player(e+1))}function CS(){return $?$.players.findIndex((e,t)=>e===n7()&&!$.bots[t]):-1}function wS(){return!!$&&$.phase===g5.Playing&&$.turn===CS()}var TS=0;function ES(e){let t=Q(`toast`);t.textContent=e,t.classList.add(`show`),clearTimeout(TS),TS=window.setTimeout(()=>t.classList.remove(`show`),2600)}function eC(e,t){v9(`deny`),xS.shake(e),ES(t)}function tC(e){w9=e,e!==`lobby`&&(mS=0,Q(`count`).classList.remove(`open`)),document.body.dataset.screen=e,e!==`table`&&(Q(`result`).classList.remove(`open`),Q(`unpeek`).hidden=!0,Q(`palette`).hidden=!0,Q(`confirm`).hidden=!0),e===`menu`&&(iC(),Q(`invited`).hidden=!iS,Q(`choices`).hidden=Q(`alone`).hidden=!!iS,Q(`accept`).querySelector(`b`).textContent=iS),xS.setDrift(e===`menu`||e===`loading`||e===`lobby`),bS=``}function nC(e,t){Q(`waiting`).textContent=e,Q(`cancel`).hidden=!t,tC(`loading`)}function rC(e=null){tS=e,Q(`notice`).textContent=tS?.()??``,Q(`notice`).hidden=!tS,tC(`menu`)}function iC(){let e=[[0,0],[1,0],[2,0],[0,-1],[1,-1]],t=[[91,101],[107,99],[99,106],[98,95]].flatMap(([t,n])=>e.map(([e,r])=>({x:t+e,y:n+r,code:0,rot:0,seat:0})));xS.setSpots([]),xS.setGhost(0,null),xS.setHand([],null,-1,-1,{left:0,right:0,bottom:0},!1),xS.setBoard(t,t.map(e=>[0,1,2].map(t=>((e,t)=>(e*7+t*13+e*t)%6)(h5.vertexX(e.x,e.y,t),h5.vertexY(e.x,e.y,t)))))}function aC(){$=null,aS=[],oS=new Map,sS=``,cS=-1,lS=null,dS=uS=-1,fS=new Map,pS=null,r7=vS=gS=!1,wx.locked=!1,wx.known=new Set,Q(`feed`).textContent=``,Q(`pops`).textContent=``,Q(`seats`).textContent=``,Q(`own`).textContent=``,xS.setBoard([])}function oC(){let e=Q(`name`),t=e.value.trim().slice(0,14);return t?(localStorage.setItem(`triodomino.name`,t),t):(e.classList.add(`bad`),e.focus(),ES(c.needName),null)}async function sC(e,t=!1){let n=++rS;nS=!0,nC(t?c.returning:c.entering(e),!0),aC(),ie(),N.aim(e);let r=await g8.join(e);if(n!==rS||!r.ok&&[`timed-out`,`failed`].includes(r.reason)&&N.path===`relay`&&(N.force(),N.aim(e),aC(),r=await g8.join(e),n!==rS))return;if(nS=!1,r.ok){T9=r.room||e,E5(T9,!1);return}e7(),N.force(!1);let i=r.reason===`timed-out`||r.reason===`failed`&&N.tried,a=N.trail,o=()=>i?`${c.reasons.blocked}${a?` [${a}]`:``}`:w5(r);t?dC(o(),e):rC(o)}async function cC(){let e=++rS;nS=!0,nC(c.creating,!0),aC(),N.aim(``);let t=await g8.open();e===rS&&(nS=!1,t.ok?(T9=t.room,E5(T9,!0),re(T9)):rC(()=>w5(t,!0)))}function lC(){let e=crypto.getRandomValues(new Int32Array(4));t7()?.stir(e[0],e[1],e[2],e[3]),fC(_5.Start,+!!E9)}function uC(){rS++,ie(),nS=!1,T9=``,E9=!1,e7(),g8.leave(),aC(),rC()}function dC(e,t){T9=t,Q(`reason`).textContent=e,Q(`again`).hidden=!t,tC(`lost`)}N.onSwitch(()=>{nS&&(Q(`waiting`).textContent=c.direct)}),g8.onDisconnected(({reason:e,message:t})=>{if(E9){if(e===`left`)return;E9=!1,aC(),rC(()=>c.reasons.solo);return}if(nS||!T9)return;let n=T5()?.host??!1,r=T9;T9=``,!n&&e===`timed-out`&&N.path===`relay`?(N.force(),sC(r,!0)):n?(ie(),e7(),aC(),rC(()=>c.reasons.relay)):dC(w5({reason:e,message:t}),r)});function fC(e,t=0,n={x:0,y:0,rot:0}){let r=t7();r&&$&&(r.act(e,$.turnId,t,n.x,n.y,n.rot),e!==_5.Start&&e!==_5.Next&&e!==_5.Lobby&&(lS={turnId:$.turnId,draws:$.draws,noteSeq:$.noteSeq,code:e===_5.Place?t:-1,at:performance.now()},e===_5.Place&&xS.setGhost(t,n),pC(-1)))}function pC(e){cS=e,xS.setSpots(e>=0?oS.get(e)??[]:[]),SC(),xC()}var mC=e=>e<0?`−${-e}`:`+${e}`;function hC(e){return $?.note===v5.Open||$?.cells.length===1?e===40?`0-0-0`:c.triple:e===40?c.bridge:c.hexagon[e/10-5]??``}function gC(){if(!$)return``;let e=SS($.noteSeat),t=$.notePoints,n=$.noteBonus>0?`${hC($.noteBonus)} +${$.noteBonus}`:``;return $.note===v5.Open?c.fedOpen(e,t,n):$.note===v5.Place?c.fedPlace(e,t,n):$.note===v5.Draw?c.fedDraw(e,t):$.note===v5.Stuck?c.fedStuck(e,t):$.note===v5.Pass?c.fedPass(e):$.note===v5.Timeout?c.fedTimeout(e,t):$.note===v5.Out?c.fedOut(e,t):$.note===v5.Blocked?c.fedBlocked:$.note===v5.Goal?c.fedGoal(e,t,n):``}function _C(e,t){e.textContent!==t&&(e.textContent=t)}var vC=()=>$.players.map((e,t)=>t).filter(e=>!$.ready[e]);function yC(e,t,n){let r=document.createElement(`button`);return r.type=`button`,r.className=`mini-act`,r.textContent=e,r.setAttribute(`aria-label`,t),r.onclick=n,r}function bC(e){let t=document.createElement(`div`);return t.className=`seat`,t.dataset.seat=String(e),t.style.setProperty(`--seat`,x9[e]),t.innerHTML=`<div class="disc"><svg viewBox="0 0 46 46"><circle class="rail" cx="23" cy="23" r="19"/><circle class="run" cx="23" cy="23" r="19" stroke-dasharray="119.4"/></svg><b></b></div><div class="who"><strong></strong><span></span></div>`,t}function xC(){if(!$)return;let e=wS(),t=oS.size>0,n=Q(`draw`),r=Q(`pass`),i=3-$.draws;r.hidden=!(e&&$.pool===0&&!t),r.disabled=!!lS,n.hidden=!r.hidden||CS()<0,n.disabled=!e||!!lS||$.pool===0||i<=0,n.classList.toggle(`call`,e&&!t),_C(n.querySelector(`small`),e&&$.draws>0&&$.pool>0?c.poolLeft($.pool,i):c.pool($.pool)),r.classList.add(`call`);let a=``;$.phase===g5.Playing&&(a=e?lS?c.sending:t?cS>=0?c.pickSpot:c.pickTile:$.pool>0?c.mustDraw:c.mustPass:CS()<0?c.watching(SS($.turn)):c.turnOf(SS($.turn))),_C(Q(`hint`),a),Q(`hint`).classList.toggle(`mine`,e)}function SC(){if(!$||w9!==`table`)return;let e=innerWidth,t=document.body.classList.contains(`narrow`)?8:Math.max(200,Q(`actions`).offsetWidth+34),n=wC();xS.setHand(aS,wS()?new Set(oS.keys()):null,cS,lS?.code??-1,{left:t+n.left,right:e-t-n.right,bottom:innerHeight-8-n.bottom},CS()>=0);let r=`${Math.round(xS.rackTop)}px`;document.body.style.getPropertyValue(`--rack`)!==r&&(document.body.style.setProperty(`--rack`,r),bS=``,TC())}var CC=document.createElement(`div`);CC.style.cssText=`position:fixed;visibility:hidden;pointer-events:none;padding:var(--sat) var(--sar) var(--sab) var(--sal)`,document.body.append(CC);function wC(){let e=getComputedStyle(CC);return{top:parseFloat(e.paddingTop)||0,right:parseFloat(e.paddingRight)||0,bottom:parseFloat(e.paddingBottom)||0,left:parseFloat(e.paddingLeft)||0}}function TC(){let e=innerWidth,t=innerHeight,n=`${e}x${t}|${w9}|${devicePixelRatio}|${Q(`seats`).childElementCount}`;if(n===bS)return;bS=n;let r=e<760||e<t&&e<1100;if(document.body.classList.toggle(`narrow`,r),document.body.classList.toggle(`low`,t<480),w9!==`table`){xS.resize(e,t,{top:0,bottom:0,left:0,right:0});return}if(t<480&&!r){xS.resize(e,t,{top:Q(`top`).getBoundingClientRect().bottom+6,bottom:xS.rackTop+20+wC().bottom,left:12,right:12});return}let i=Q(`feed`).getBoundingClientRect().bottom||Q(`top`).getBoundingClientRect().bottom,a=t-Q(`hint`).getBoundingClientRect().top;xS.resize(e,t,{top:i+8,bottom:(a<t?a:xS.rackTop+60)+6,left:12,right:12})}function EC(){if(!$)return;let e=$.phase===g5.GameOver,t=(e||$.phase===g5.RoundEnd)&&performance.now()>=_S;if(Q(`result`).classList.toggle(`open`,t&&!gS),Q(`unpeek`).hidden=!(t&&gS),!t)return;let n=Math.max(0,Math.ceil(($.deadline-$.now)/20));_C(Q(`next`),e?E9?c.playAgain:c.toLobby:$.bots.filter(e=>!e).length>1?c.nextIn(n):c.next),_C(Q(`leave`),E9?c.toMenu:c.leaveRoom);let r=`${$.noteSeq}|${$.phase}|${$.names}`;if(Q(`score`).dataset.key===r)return;Q(`score`).dataset.key=r;let i=CS();_C(Q(`title`),e?$.winner===i?c.youWon:c.won(SS($.winner)):c.roundOver($.round)),_C(Q(`subtitle`),$.note===v5.Goal?c.goalLine(SS($.noteSeat)):$.note===v5.Out?c.outLine(SS($.noteSeat),$.notePoints):c.blockedLine),_C(Q(`carry`),c.carry),Q(`carry`).hidden=e;let a=$.players.map((e,t)=>t).sort((e,t)=>$.scores[t]-$.scores[e]);Q(`score`).replaceChildren(...a.map(e=>{let t=document.createElement(`li`);t.className=e===$.winner?`best`:``,t.style.setProperty(`--seat`,x9[e]);let n=$.gains[e],r=$.leftovers[e].split(` `).filter(Boolean).map(Number);return t.innerHTML=`<strong><i></i><span></span></strong><span class="gain ${n>0?`plus`:n<0?`minus`:``}">${n?mC(n):``}</span><span class="sum">${$.scores[e]<0?`−`:``}${Math.abs($.scores[e])}</span><div class="left">${r.length?r.map(a9).join(``):c.noTiles}</div>`,t.querySelector(`strong span`).textContent=e===i&&SS(e)!==c.you?`${SS(e)} (${c.youTag})`:SS(e),t}))}async function ew(){let e=`${b9?`${y9}triodomino/`:`${location.origin}${location.pathname}`}?room=${T9}`;try{await navigator.clipboard.writeText(e)}catch{let t=document.createElement(`textarea`);t.value=e,document.body.append(t),t.select();let n=document.execCommand(`copy`);if(t.remove(),!n){ES(e);return}}Q(`copy`).textContent=c.copied,window.setTimeout(()=>{Q(`copy`).textContent=c.copy},1800)}function tw(){f();for(let e of[`people`,`score`,`seats`])delete Q(e).dataset.key;tS&&(Q(`notice`).textContent=tS()),$&&w9===`table`&&(Q(`feed`).textContent=gC()),bS=``}function nw(){iS=``,history.replaceState(null,``,location.pathname)}for(let e of document.querySelectorAll(`#lang [data-lang]`))e.onclick=()=>{u(e.dataset.lang),tw()};window.addEventListener(`storage`,()=>{d()!==s&&(l(d()),tw())}),Q(`more`).hidden=!function(e,t){return!/^(localhost|.+\.localhost|127\.\d+\.\d+\.\d+|\[::1\]|)$/i.test(e)&&t.lastIndexOf(`/`)>0}(location.hostname,location.pathname),b9&&Object.assign(Q(`more`),{href:y9,target:`_blank`,rel:`noopener`}),b9&&matchMedia(`(pointer: fine)`).matches&&(Q(`actions`).style.marginRight=`32px`),Q(`name`).addEventListener(`input`,()=>Q(`name`).classList.remove(`bad`)),Q(`name`).addEventListener(`keydown`,e=>{e.key===`Enter`&&(iS?Q(`accept`).click():Q(`code`).focus())}),Q(`accept`).onclick=()=>{oC()&&sC(iS)},Q(`decline`).onclick=()=>{nw(),rC()},Q(`solo`).onclick=function(){rS++,ie(),N.aim(``),nS=!1,T9=``,e7(),g8.leave(),aC(),E9=!0,eS=0,nC(c.dealing,!0),g8.start()},Q(`create`).onclick=()=>{oC()&&cC()},Q(`join`).addEventListener(`submit`,e=>{e.preventDefault();let t=Q(`code`).value.trim().toUpperCase();if(t.length!==6)return ES(c.codeLength);oC()&&sC(t)}),Q(`cancel`).onclick=()=>uC(),Q(`copy`).onclick=()=>void ew(),Q(`start`).onclick=lC,Q(`ready`).onclick=()=>{let e=Q(`ready`).getAttribute(`aria-pressed`)!==`true`;t7()?.setReady(e),e&&v9(`pop`)},Q(`halt`).onclick=()=>{performance.now()-hS>400&&t7()?.setReady(!1)},Q(`quit`).onclick=Q(`leave`).onclick=Q(`exit`).onclick=function(){if(w9===`lobby`||!$||E9&&$.phase===g5.GameOver)return uC();Q(`cost`).textContent=E9?c.costSolo:C5.status.server?c.costHost:c.costGuest,Q(`confirm`).hidden=!1},Q(`reset`).onclick=()=>{Q(`wipe`).hidden=!1},Q(`spare`).onclick=()=>{Q(`wipe`).hidden=!0},Q(`erase`).onclick=()=>{localStorage.removeItem(`triodomino.name`),e7(),location.reload()},Q(`stay`).onclick=()=>{Q(`confirm`).hidden=!0},Q(`gone`).onclick=()=>{Q(`confirm`).hidden=!0,iS&&nw(),uC()},Q(`draw`).onclick=()=>{wS()&&!lS&&fC(_5.Draw)},Q(`pass`).onclick=()=>{wS()&&!lS&&fC(_5.Pass)},Q(`next`).onclick=()=>fC($?.phase===g5.GameOver?_5.Lobby:_5.Next),Q(`peek`).onclick=()=>{gS=!0,EC()},Q(`unpeek`).onclick=()=>{gS=!1,EC()},Q(`again`).onclick=()=>void sC(T9,!0),Q(`home`).onclick=()=>uC(),Q(`fit`).onclick=()=>xS.recenter(),Q(`help`).onclick=Q(`rules`).onclick=()=>{Q(`book`).hidden=!1},Q(`shut`).onclick=()=>{Q(`book`).hidden=!0},Q(`mute`).onclick=()=>Q(`mute`).classList.toggle(`muted`,(m9=!m9,localStorage.setItem(`triodomino.muted`,m9?`1`:`0`),p9&&(p9.gain.value=m9?0:.5),m9)),Q(`mute`).classList.toggle(`muted`,m9),Q(`palette`).replaceChildren(...S9.map((e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.textContent=e,n.onclick=()=>{t7()?.react(t),Q(`palette`).hidden=!0},n})),Q(`emoji`).onclick=e=>{e.stopPropagation();let t=Q(`palette`);if(t.hidden=!t.hidden,t.hidden)return;let n=Q(`emoji`).getBoundingClientRect();t.style.left=`${Math.max(8,Math.min(innerWidth-t.offsetWidth-8,n.left))}px`,t.style.top=`${n.top-t.offsetHeight-10}px`},document.addEventListener(`pointerdown`,e=>{h9(),e.target.closest(`#palette, #emoji`)||(Q(`palette`).hidden=!0)},!0),document.addEventListener(`keydown`,e=>{h9(),e.key===`Escape`&&(Q(`book`).hidden=Q(`confirm`).hidden=Q(`wipe`).hidden=Q(`palette`).hidden=!0,cS>=0&&pC(-1))}),window.addEventListener(`beforeunload`,e=>{C5.status.server&&T9&&($?.players.length??0)>1&&e.preventDefault()}),document.addEventListener(`visibilitychange`,()=>xS.wake());var rw=performance.now();function iw(e){a7(),function(){let e=function(){let e=t7();if(!e)return null;let t=[];for(let n=0;n<e.cellCode.length;n++)t.push({x:e.cellX[n],y:e.cellY[n],code:e.cellCode[n],rot:e.cellRot[n],seat:e.cellSeat[n]});return{phase:e.phase,host:e.host,players:[...e.players],names:[...e.names],bots:[...e.bots],online:[...e.online],ready:[...e.ready],countAt:e.countAt,scores:[...e.scores],counts:[...e.counts],gains:[...e.gains],leftovers:[...e.leftovers],reactKind:[...e.reactKind],reactSeq:[...e.reactSeq],cells:t,round:e.round,turn:e.turn,turnId:e.turnId,draws:e.draws,stuck:e.stuck,pool:e.pool,turnSeconds:e.turnSeconds,startTick:e.startTick,deadline:e.deadline,winner:e.winner,note:e.note,noteSeat:e.noteSeat,notePoints:e.notePoints,noteBonus:e.noteBonus,noteSeq:e.noteSeq,now:e.now}}();if(!e||C5.status.state!==`connected`||!(T9||E9))return;let t=!$||$.noteSeq!==e.noteSeq||$.turnId!==e.turnId||$.phase!==e.phase||$.draws!==e.draws;if(!t&&$.now===e.now)return;yS=performance.now(),$=e,!vS&&CS()>=0&&(vS=!0,t7().setName(localStorage.getItem(`triodomino.name`)??``)),function(){if(!lS||!$)return;let e=$.turnId!==lS.turnId||$.draws!==lS.draws||$.noteSeq!==lS.noteSeq||$.phase!==g5.Playing;!e&&performance.now()-lS.at<4e3||(lS=null,xS.setGhost(0,null),e||(v9(`deny`),ES(c.refused)))}(),function(){let e=$,t=e.phase===g5.Lobby&&e.countAt>0?Math.min(3,Math.max(1,Math.ceil((e.countAt-e.now)/20))):0;t!==mS&&(t?(mS||(hS=performance.now()),_C(Q(`number`),String(t)),Q(`number`).classList.remove(`beat`),Q(`number`).offsetWidth,Q(`number`).classList.add(`beat`),v9(`tick`)):e.phase===g5.Lobby?(v9(`deny`),ES(c.stopped(vC().filter(e=>$.names[e]).map(SS).join(`, `)))):v9(`go`),mS=t,Q(`count`).classList.toggle(`open`,t>0))}();let n=$.phase===g5.Lobby?`lobby`:`table`;if(w9!==n&&!(E9&&n===`lobby`)&&tC(n),n===`lobby`){pS!==g5.Lobby&&(pS=g5.Lobby,uS=$.noteSeq,dS=$.turnId,pC(-1),xS.setGhost(0,null),E9||iC()),E9?function(){let e=t7();!e||!$||performance.now()-eS<500||(eS=performance.now(),$.players.length<2&&(e.setTimer(0),e.addBot()),lC())}():function(){if(!$)return;let e=C5.status.server;_C(Q(`room`),T9);let t=$.players.map((e,t)=>`${e}:${$.bots[t]}:${$.names[t]}:${$.ready[t]}`).join()+$.host+$.turnSeconds+n7();Q(`people`).dataset.key!==t&&(Q(`people`).dataset.key=t,Q(`people`).replaceChildren(...[0,1,2,3].map(t=>{var n,r;let i=document.createElement(`li`),a=document.createElement(`i`),o=document.createElement(`span`),s=$.players[t];if(i.append(a,o),s===void 0)return i.className=`empty`,o.textContent=c.emptySeat,e&&i.append(yC(c.addBot,c.addBot,()=>t7()?.addBot())),i;i.style.setProperty(`--seat`,x9[t]),o.textContent=SS(t),E9||i.append((n=$.ready[t],r=document.createElement(`em`),r.className=n?`on`:``,r.title=n?c.ready:c.notReady,r.setAttribute(`role`,`img`),r.setAttribute(`aria-label`,r.title),r));let l=$.bots[t];if(l>0)return i.className=`robot`,e&&i.append(yC(c.removeBot,c.removeLabel(SS(t)),()=>t7()?.removeBot(l))),i;let u=[s===$.host?c.hostTag:``,s===n7()?c.youTag:``].filter(Boolean);if(u.length){let e=document.createElement(`small`);e.textContent=u.join(`, `),i.append(e)}return i})),Q(`timer`).replaceChildren(...C9.map(t=>{let n=document.createElement(`button`);return n.type=`button`,n.textContent=c.seconds(t),n.title=c.secondsTitle(t),n.setAttribute(`aria-pressed`,String($.turnSeconds===t)),n.disabled=!e,n.onclick=()=>t7()?.setTimer(t),n}))),function(e){let t=$.players.indexOf(n7()),n=!!$.ready[t],r=$.players.length<2,i=vC().filter(e=>e!==t);Q(`ready`).hidden=E9||t<0,Q(`ready`).setAttribute(`aria-pressed`,String(n)),_C(Q(`ready`).querySelector(`b`),c.ready),_C(Q(`ready`).querySelector(`small`),n?c.readyOff:``),Q(`start`).disabled=r||!E9&&(!n||i.length>0),_C(Q(`why`),e&&r?c.needPlayers:E9?``:n?i.length?c.waitReady(i.map(SS).join(`, `)):e?c.allReady:c.waitHost:c.pressReady)}(e),Q(`start`).hidden=!e,Q(`keep`).hidden=!e}();return}let r=function(){for(let e of C5.entities(b5))if(e.isOwner&&e.tiles)return[...e.tiles];return[]}(),i=xS.setBoard($.cells),a=`${$.turnId}|${$.draws}|${r}|${$.cells.length}|${$.phase}`;a!==sS&&(sS=a,aS=r,oS=wS()?function(e,t){let n=new Map,r=new Map;for(let t of e){n.set(h5.cellKey(t.x,t.y),t.code);for(let e=0;e<3;e++)r.set(h5.vertexKey(t.x,t.y,e),h5.corner(t.code,t.rot,e))}let i=new Map;for(let t of e){let e=h5.isUp(t.x,t.y)?t.y-1:t.y+1;for(let[r,a]of[[t.x-1,t.y],[t.x+1,t.y],[t.x,e]])n.has(h5.cellKey(r,a))||i.set(h5.cellKey(r,a),[r,a])}let a=new Map;for(let e of t){let t=[];for(let[a,o]of i.values()){let i=[0,1,2].find(t=>h5.fits(n,r,e,a,o,t));i!==void 0&&t.push({x:a,y:o,rot:i})}t.length&&a.set(e,t)}return a}($.cells,aS):new Map,cS>=0&&pC(oS.has(cS)?cS:-1)),(t||i)&&function(){if(!$)return;let e=uS<0;if(uS!==$.noteSeq&&(uS=$.noteSeq,Q(`feed`).textContent=gC(),Q(`feed`).classList.remove(`new`),Q(`feed`).offsetWidth,Q(`feed`).classList.add(`new`),e||($.note===v5.Place||$.note===v5.Open||$.note===v5.Goal?(v9(`place`),$.noteBonus>0&&v9(`bonus`)):$.note===v5.Draw?v9(`draw`):($.note===v5.Timeout||$.note===v5.Stuck)&&$.noteSeat===CS()&&v9(`deny`),function(){if(!$||!$.notePoints||$.note===v5.Out||$.note===v5.Blocked)return;let e=document.createElement(`div`);e.className=`pop${$.notePoints<0?` minus`:$.noteBonus?` bonus`:``}`,e.textContent=mC($.notePoints);let t=$.note===v5.Place||$.note===v5.Open||$.note===v5.Goal,n=$.cells[$.cells.length-1];if(t&&n){if($.noteBonus){let t=document.createElement(`small`),n=hC($.noteBonus);t.textContent=`${n[0].toUpperCase()}${n.slice(1)} +${$.noteBonus}`,e.append(t)}let t=xS.project(n.x,n.y);e.style.left=`${Math.min(innerWidth-90,Math.max(90,t.x))}px`,e.style.top=`${t.y-20}px`}else{let t=document.querySelector(`[data-seat="${$.noteSeat}"]`)?.getBoundingClientRect();if(!t)return;let n=t.top>innerHeight/2;e.style.left=`${Math.min(innerWidth-50,Math.max(50,t.left+t.width/2))}px`,e.style.top=`${n?t.top-26:t.bottom+(innerWidth<760?66:84)}px`}Q(`pops`).append(e),window.setTimeout(()=>e.remove(),2400)}())),dS!==$.turnId&&(dS=$.turnId,wS()&&function(){let e=Q(`call`);e.textContent=c.yourTurn,e.classList.remove(`show`),e.offsetWidth,e.classList.add(`show`)}(),wS()&&!document.hidden&&window.setTimeout(()=>v9(`turn`),260),wS()&&navigator.vibrate&&matchMedia(`(pointer: coarse)`).matches&&!e&&navigator.vibrate(60)),pS!==$.phase){let e=pS;pS=$.phase,gS=!1,$.phase===g5.RoundEnd||$.phase===g5.GameOver?(_S=performance.now()+(e===g5.Playing?1500:0),e===g5.Playing&&window.setTimeout(()=>v9($?.phase===g5.GameOver||$?.winner===CS()?`win`:`bonus`),700)):e===g5.Lobby&&C5.status.server&&!E9&&ES(c.hostToast)}}(),function(){if(!$)return;let e=CS(),t=`${$.players}|${$.bots}|${e}`,n=Q(`seats`);if(n.dataset.key!==t||!n.childElementCount){n.dataset.key=t;let r=[],i=e<0?0:e;for(let t=e<0?0:1;t<$.players.length;t++)r.push(bC((i+t)%$.players.length));n.replaceChildren(...r),n.classList.toggle(`crowd`,r.length>2),document.body.classList.toggle(`crowd`,r.length>2),Q(`own`).replaceChildren(...e<0?[]:[bC(e)]),bS=``}for(let e of document.querySelectorAll(`[data-seat]`)){let t=Number(e.dataset.seat),n=$.phase===g5.Playing&&$.turn===t,r=!$.online[t];e.classList.toggle(`turn`,n),e.classList.toggle(`away`,r),_C(e.querySelector(`strong`),SS(t));let i=$.counts[t],a=`<em>${$.scores[t]<0?`−`:``}${Math.abs($.scores[t])}</em>/400`,o=r?`${a} · ${c.offline}`:`${a} · ${c.tiles(i)}`,s=e.querySelector(`span`);s.innerHTML!==o&&(s.innerHTML=o);let l=1,u=$.bots[t]?`🤖`:SS(t).slice(0,1).toUpperCase(),d=!1;if(n){let e=$.now+(performance.now()-yS)/50,t=r?Math.min($.startTick+300,$.turnSeconds?$.deadline:1/0):$.turnSeconds?$.deadline:0;if(t){let n=Math.max(0,(t-e)/20);l=Math.min(1,n/Math.max(1,(t-$.startTick)/20)),u=String(Math.ceil(n)),d=n<=10}}e.classList.toggle(`hurry`,d),_C(e.querySelector(`b`),u);let f=e.querySelector(`.run`),p=(119.4*(1-l)).toFixed(1);f.style.strokeDashoffset!==p&&(f.style.strokeDashoffset=p)}}(),$&&$.players.forEach((e,t)=>{if($.bots[t])return;let n=$.reactSeq[t],r=fS.get(e);if(fS.set(e,n),r===void 0||r===n||n===0)return;let i=document.querySelector(`[data-seat="${t}"]`);if(!i)return;i.querySelector(`.bubble`)?.remove();let a=document.createElement(`div`);a.className=`bubble`,a.textContent=S9[$.reactKind[t]]??``,i.append(a),window.setTimeout(()=>a.remove(),2400),v9(`pop`)}),xC(),EC(),TC(),SC()}(),TC(),xS.frame(Math.min(.1,(e-rw)/1e3)),rw=e,requestAnimationFrame(iw)}Q(`name`).value=localStorage.getItem(`triodomino.name`)??``;var aw=T5();aw&&!aw.host&&localStorage.getItem(`triodomino.name`)?sC(aw.room,!0):(e7(),rC(aw?.host?()=>c.reasons.reloaded:null)),requestAnimationFrame(iw);