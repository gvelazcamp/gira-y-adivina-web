/* Russian UI, independent of the original ES/EN dictionary. Activated only by a Russian egg link. */
(function(){
"use strict";
const q=new URLSearchParams(location.search),egg=/\/agarrame-un-huevo\.html$/i.test(location.pathname);
if(q.get("lang")!=="ru"||(!egg&&q.get("game")!=="egg"))return;
if(!egg&&!/^[-a-zA-Z0-9_]{1,32}$/.test(q.get("ref")||""))return;
window.gyaCambiarIdioma?.("es",false);
document.documentElement.lang="ru";
const pairs=`ELEGÍ TU NOMBRE|ВВЕДИ СВОЁ ИМЯ
ELEGÍ TU AVATAR|ВЫБЕРИ АВАТАР
Nombre|Имя
escribí tu nombre|Введи своё имя
Confirmar nombre|Подтвердить имя
País de origen|Страна
¿De qué país sos?|Из какой ты страны?
Buscar país…|Поиск страны…
Ver más países|Другие страны
Sin resultados|Нет результатов
América del Sur|Южная Америка
América del Norte|Северная Америка
América Central y Caribe|Центральная Америка и Карибы
Europa|Европа
Asia|Азия
África|Африка
Oceanía|Океания
Otros territorios|Другие территории
Ahora elegí tu avatar|Теперь выбери аватар
Elegí tu avatar|Выбери аватар
Cambiar nombre|Изменить имя
CONTINUAR|ПРОДОЛЖИТЬ
Cerrar|Закрыть
Traé tu partida|Восстановить игру
¿Ya jugás en otro celular, en la app o en la compu?|Уже играешь на другом устройстве?
Iniciá sesión con Google para recuperar tu partida.|Войди через Google, чтобы восстановить игру.
¡Agarrame un huevo!|Лови яйцо!
AGARRAME UN HUEVO|ЛОВИ ЯЙЦО!
Un millón de huevos. ¿Podrás juntarlos todos?|Миллион яиц. Сможешь собрать их все?
Simulador 3D · Recolectá un millón de huevos|3D-симулятор · Собери миллион яиц
VERSIÓN # · SIMULADOR #D|ВЕРСИЯ # · #D-СИМУЛЯТОР
Continuar partida|Продолжить игру
Nueva partida|Новая игра
Seleccionar mapa|Выбрать карту
Ajustes|Настройки
Volver a Girá y Adiviná|Вернуться в Girá y Adiviná
Guardado automático · Controles táctiles|Автосохранение · Сенсорное управление
WASD · Ratón · E interactuar · F depositar · P pausa|WASD · Мышь · E действие · F сдать · P пауза
Tu aventura comienza en la granja.|Твоё приключение начинается на ферме.
Estado de la granja|Состояние фермы
META|ЦЕЛЬ
META TOTAL|ОБЩАЯ ЦЕЛЬ
RECOLECCIÓN|СБОР
CARGA|ГРУЗ
DINERO|ДЕНЬГИ
GALLINAS|КУРЫ
EQUIPO|СНАРЯЖЕНИЕ
RACIÓN|КОРМ
HUEVOS CORRAL|ЯЙЦА В ЗАГОНЕ
CAJÓN|ЯЩИК
DEPÓSITO|СКЛАД
DÍA|ДЕНЬ
NOCHE|НОЧЬ
AMANECER|РАССВЕТ
ATARDECER|ЗАКАТ
Pantalla completa|Полноэкранный режим
Pantalla|Экран
Menú|Меню
Cursor|Курсор
Cámara|Камера
Mapa|Карта
MAPA|КАРТА
M · MAPA|M · КАРТА
Mapa de la granja|Карта фермы
Mi posición|Моё местоположение
Volver (M)|Назад (M)
Volver|Назад
Cancelar|Отмена
Salir|Выйти
Guardar|Сохранить
Extras|Бонусы
Tutorial|Обучение
Omitir evento|Пропустить событие
Evento opcional|Дополнительное событие
EVENTO OPCIONAL|ДОПОЛНИТЕЛЬНОЕ СОБЫТИЕ
Próximo mapa|Следующая карта
Siguiente mapa|Следующая карта
Faltan #|Осталось #
Meta de recolección y producción|Цель сбора и производства
Huevos originales recogidos de la meta|Собрано яиц для достижения цели
Huevos que llevás con tu herramienta|Яйца в твоём инвентаре
Huevos recogidos sin lavar y capacidad|Немытые яйца и вместимость
LLEVÁS|В ИНВЕНТАРЕ
huevos|яиц
HERRAMIENTA|ИНСТРУМЕНТ
Granja|Ферма
OBJETIVO ACTUAL|ТЕКУЩАЯ ЦЕЛЬ
Llená el cajón|Наполни ящик
Cajón de lavado|Ящик для мытых яиц
Depósitos (huevos)|Склады (яйца)
Depósito (cajones)|Склад (ящики)
Retirá el cajón lleno|Забери полный ящик
Llevá tus huevos a la limpiadora|Отнеси яйца к мойке
Cambiar herramienta|Сменить инструмент
Guardar herramienta|Убрать инструмент
Sacar herramienta|Достать инструмент
Manos|Руки
Usá las manos aquí|Здесь нужны руки
Sacá la herramienta al salir al campo|Достань инструмент в поле
Tienda|Магазин
TIENDA|МАГАЗИН
Linterna|Фонарь
Tirar huevo|Бросить яйцо
Huevo|Яйцо
Dorado|Золотое
Gallina libre|Курица на свободе
Gallina en corral|Курица в загоне
Vos|Ты
Galpón, corral y depósito marcados en el plano.|На карте отмечены сарай, загон и склад.
¡Una gallina puso un huevo!|Курица снесла яйцо!
Atrapala antes de que siga poniendo.|Поймай её, пока она не снесла ещё яйца.
[W A S D] Caminar · Ratón: mirar · [Esc] Cursor · [Tab] Volver a cámara|[W A S D] Движение · Мышь: обзор · [Esc] Курсор · [Tab] Камера
Clic para volver a controlar el ratón|Нажми, чтобы управлять мышью
Interactuar|Действие
Depositar|Сдать яйца
Tienda de la granja|Магазин фермы
Volver al campo|Вернуться в поле
LA HISTORIA COMIENZA|НАЧАЛО ИСТОРИИ
¡Las gallinas se escaparon!|Куры сбежали!
Alguien dejó escapar a las gallinas. Ahora tenés un millón de huevos por recoger. ¡Buena suerte!|Кто-то выпустил кур. Теперь тебе предстоит собрать миллион яиц. Удачи!
Empezar a jugar|Начать игру
Ocultar tutorial|Скрыть обучение
Mostrar tutorial|Показать обучение
LIMPIADORA|МОЙКА ЯИЦ
ELEGÍ TU EQUIPO|ВЫБЕРИ СНАРЯЖЕНИЕ
CORRAL|ЗАГОН
HUEVOS|ЯЙЦА
APILÁ LOS CAJONES AQUÍ|СКЛАДЫВАЙ ЯЩИКИ ЗДЕСЬ
MEJORAS|УЛУЧШЕНИЯ
GALPÓN|САРАЙ
GALPÓN #|САРАЙ #
CORRAL #|ЗАГОН #
DEPÓSITO #|СКЛАД #
Mano|Рука
Canasta|Корзина
Cuchara de cocina|Кухонная ложка
Cucharón|Половник
Colador|Дуршлаг
Pala recolectora|Лопата для сбора
Aspiradora doméstica|Бытовой пылесос
Aspiradora de mochila|Ранцевый пылесос
Succionadora industrial|Промышленный пылесос
Tractor recolector|Трактор-сборщик
Camión aspirador|Грузовик-пылесос
Helicóptero recolector|Вертолёт-сборщик
Cosechadora de orugas|Гусеничный комбайн
OVNI succionador|НЛО-сборщик
Velocidad|Скорость
Capacidad de transporte|Вместимость
Alcance|Дальность
Caminar y correr más rápido|Ходи и бегай быстрее
+#% de capacidad por nivel|+#% вместимости за уровень
+#% de alcance por nivel|+#% дальности за уровень
Velocidad de recolección|Скорость сбора
Menor intervalo entre recolecciones|Меньше времени между сборами
Ilumina el suelo por la noche · L|Освещает землю ночью · L
Primero dejá la gallina o el cajón|Сначала поставь курицу или ящик
Depositá los huevos antes de cambiar de herramienta|Сдай яйца перед сменой инструмента
La granja|Ферма
La pradera|Луг
El bosque|Лес
Las montañas|Горы
Valle de las gallinas|Куриная долина
Isla de los huevos|Остров яиц
huevo|яйцо
huevo dorado|золотое яйцо
huevo de diamante|алмазное яйцо
huevo arcoíris|радужное яйцо
huevo prehistórico|доисторическое яйцо
huevo gigante|гигантское яйцо
huevo luminoso|светящееся яйцо
¡Mapa completado!|Карта пройдена!
¡Mapa completado! Abrí M para viajar al siguiente|Карта пройдена! Нажми M для перехода
Q · Más|Q · Ещё
Abrir tienda de mejoras|Открыть магазин улучшений
Depositar y lavar huevos|Сдать и вымыть яйца
Dejar gallina en el corral|Посадить курицу в загон
Alimentar gallinas|Покормить кур
Recoger huevos del corral|Собрать яйца из загона
Levantar cajón|Поднять ящик
Levantar cajón de # huevos|Поднять ящик на # яиц
Agarrar gallina|Поймать курицу
Dejar gallina|Поставить курицу
Soltar gallina|Выпустить курицу
Desenterrar cofre secreto|Выкопать тайный сундук
Llevá el cajón al depósito|Отнеси ящик на склад
Cajón completo: levantalo y llevalo al depósito|Ящик полон: подними и отнеси на склад
Llená el cajón y llevalo al depósito|Наполни ящик и отнеси на склад
Llevá el cajón al depósito (M para ver mapa)|Отнеси ящик на склад (M — карта)
Cajón lleno · levantalo junto a la cinta|Ящик полон · забери его у конвейера
Llevá la gallina a un corral con espacio|Отнеси курицу в свободный загон
Lavando huevos…|Моем яйца…
Inventario lleno · volvé a la limpiadora|Инвентарь полон · вернись к мойке
Apuntá a un huevo · mirá hacia el suelo|Наведи прицел на яйцо · посмотри вниз
Recoge y transporta hasta # huevos|Собирает и переносит до # яиц
Recoge de a # y transporta hasta # huevos|Собирает по # и переносит до # яиц
Recoge # por acción · Capacidad #|Собирает по # · Вместимость #
Equipada|Используется
Equipar|Экипировать
Requiere mejora anterior|Требуется предыдущее улучшение
¡Herramienta nueva!|Новый инструмент!
Máximo|Максимум
Sombrero de la granja|Фермерская шляпа
Personalización de gallinas y ayudantes|Украшение кур и помощников
Quitar sombreros|Снять шляпы
Poner sombreros|Надеть шляпы
Colección de huevos especiales|Коллекция особых яиц
Descubrí huevos especiales en el campo|Найди особые яйца в поле
Colección|Коллекция
Granjero|Фермер
Mono recolector|Обезьяна-сборщик
Cuidador|Смотритель
Operario|Рабочий
Transportista|Грузчик
Robot|Робот
Dron|Дрон
Recolecta huevos y los lleva al punto de carga|Собирает яйца и относит в пункт загрузки
Atrapa gallinas y las lleva al corral|Ловит кур и относит в загон
Carga huevos de ayudantes en las limpiadoras|Загружает яйца помощников в мойки
Traslada cajones al depósito|Переносит ящики на склад
Velocidad de lavado|Скорость мойки
Tamaño de cajón|Размер ящика
Carga automática|Автозагрузка
Cinta transportadora|Конвейер
# huevos por cajón|# яиц в ящике
Nivel #/#|Уровень #/#
Despachar cajones|Отправить ящики
Despachar|Отправить
Nuevo corral|Новый загон
Bolsa de ración|Мешок корма
# porciones · aumenta la felicidad de las gallinas|# порций · повышает счастье кур
Comprar galpón Agarrame un huevo|Купить сарай
Comprar limpiadora de huevos|Купить мойку яиц
Primero comprá otro galpón|Сначала купи ещё один сарай
Comprar depósito de huevos|Купить склад яиц
Corral lleno|Загон полон
Corrales llenos|Загоны полны
Huevos de ayudantes recogidos|Яйца помощников собраны
Corrales llenos · comprá otro corral|Загоны полны · купи ещё один
¡Agarraste una gallina!|Ты поймал курицу!
¡Lavando # huevos!|Моем # яиц!
¡Lluvia de huevos!|Яичный дождь!
¡Una gallina gigante apareció!|Появилась гигантская курица!
¡Una gallina dorada se escapó!|Золотая курица сбежала!
¡Tormenta! Buscá con cuidado|Буря! Будь осторожен
¡Huevos luminosos!|Светящиеся яйца!
¡Invasión de gallinas!|Нашествие кур!
¡Esta noche habrá huevos luminosos!|Этой ночью появятся светящиеся яйца!
Música ambiental|Фоновая музыка
Efectos de sonido|Звуковые эффекты
Tu partida se guarda automáticamente en tu perfil de este dispositivo. P: menú · M: mapa · L: linterna.|Игра автоматически сохраняется в профиле на этом устройстве. P: меню · M: карта · L: фонарь.
Pantalla completa no disponible; probá F11|Полноэкранный режим недоступен; попробуй F11
Comprá una linterna en la tienda|Купи фонарь в магазине
Linterna encendida|Фонарь включён
Linterna apagada|Фонарь выключен
Salí del galpón por la puerta.|Выйди из сарая через дверь.
Recogé tu primer huevo. Apuntá y presioná E o Interactuar.|Собери первое яйцо. Наведи прицел и нажми E или кнопку действия.
Llevá el huevo a la limpiadora y presioná F o Depositar.|Отнеси яйцо к мойке и нажми F или кнопку сдачи.
Esperá a que termine el lavado y ganá tu primer dólar.|Дождись окончания мойки и заработай первый доллар.
Entrá a la tienda y comprá tu primera herramienta.|Зайди в магазин и купи первый инструмент.
Atrapá una gallina libre y llevala al corral.|Поймай курицу и отнеси её в загон.
Llená tu primer cajón de huevos limpios.|Наполни первый ящик чистыми яйцами.
Levantá el cajón completo y llevalo al depósito.|Подними полный ящик и отнеси его на склад.
¡Tutorial completado! Ahora juntá un millón de huevos.|Обучение завершено! Теперь собери миллион яиц.
Partida guardada|Игра сохранена
No se pudo guardar en este navegador|Не удалось сохранить игру в этом браузере
Elegí tu mapa inicial|Выбери начальную карту
Empieza acá|Начать здесь
Bloqueado|Заблокировано
Empezás en La granja. Los demás mapas se desbloquean más adelante.|Ты начинаешь на ферме. Остальные карты откроются позже.
Empezar partida|Начать игру
Se reemplazará la partida actual de este dispositivo. ¿Querés empezar desde cero?|Текущая игра на этом устройстве будет заменена. Начать заново?
Sí, empezar de cero|Да, начать заново
No se pudo reiniciar la partida.|Не удалось перезапустить игру.
¡Nació una gallina!|Вылупился цыплёнок!
Moneda|Монета
Corral · las gallinas ponen un huevo cada # minutos|Загон · куры несут яйцо каждые # минут
Recoger|Собрать
Guardar cajón|Убрать ящик
Abrir cofre|Открыть сундук
Alimentar|Кормить
Herramientas|Инструменты
Ir a la tienda|В магазин
Tienda de mejoras|Магазин улучшений
LA GRANJA · PROGRESO|ФЕРМА · ПРОГРЕСС
Mejoras|Улучшения
Trabajadores|Работники
Edificios|Здания
Comprar|Купить
Comprado|Куплено
Contratar|Нанять
Contratados #|Нанято #
Capacidad|Вместимость
Nivel #|Уровень #
Siguiente nivel|Следующий уровень
Cofre escondido|Спрятанный сундук
¡Huevo dorado!|Золотое яйцо!
Pedido exprés|Срочный заказ
Limpiadora bonificada|Бонусная мойка
Rastro de huevos|Яичный след
Gallina traviesa|Шаловливая курица
Hora de la postura|Время кладки
Ración especial|Особый корм
Caja misteriosa|Таинственный ящик
Visita al depósito|Посещение склада
Huevo luminoso|Светящееся яйцо
Lluvia de huevos|Яичный дождь
Entrega en el galpón|Доставка в сарай
Recolección relámpago|Молниеносный сбор
Tesoro de diamante|Алмазное сокровище
Huevo arcoíris|Радужное яйцо
Ruta de exploración|Маршрут исследования
Lavado a contrarreloj|Мойка на время
Suministros perdidos|Потерянные припасы
Impulso recolector|Ускорение сбора
raciones|порций корма
ración|корм
Próximo lavado ×2|Следующая мойка ×2
Postura ×2 · # s|Кладка ×2 · # с
Recolección ×2 · # s|Сбор ×2 · # с
Premio sorpresa|Сюрприз
Seguí la marca violeta|Следуй к фиолетовой метке
Lavá huevos|Вымой яйца
Recogé huevos del mapa|Собирай яйца на карте
Llevá una gallina al corral|Отнеси курицу в загон
¡Evento completado!|Событие завершено!
EVENTO|СОБЫТИЕ
Succión automática|Автоматический сбор
Succión automática · apuntá a los huevos|Автосбор · направь инструмент на яйца
Guardado|Сохранено
Pausa|Пауза`;
const map=new Map(pairs.split("\n").map(line=>line.split("|")));
const norm=s=>s.replace(/\s+/g," ").trim();
function tr(value){
 const s=String(value??"");const n=norm(s);if(!n||!/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(n))return s;
 let r=map.get(n);
 if(r===undefined){
  const nums=n.match(/\d+(?:[.,]\d+)*/g)||[];const k=n.replace(/\d+(?:[.,]\d+)*/g,"#");const p=map.get(k);
  if(p!==undefined){let i=0;r=p.replace(/#/g,()=>nums[i++]??"#");}
 }
 if(r===undefined){const m=n.match(/^[\s\p{Extended_Pictographic}️‍✓←▶🔒]+\s*/u);if(m&&m[0].length<n.length){const t=n.slice(m[0].length),x=tr(t);if(x!==t)r=m[0]+x;}}
 if(r===undefined&&n.includes(" · ")){const parts=n.split(" · ");const out=parts.map(tr);if(out.some((v,i)=>v!==parts[i]))r=out.join(" · ");}
 if(r===undefined){
  const rules=[[/^Ese nombre ya lo usa otro jugador\..*$/,"Это имя уже занято. Выбери другое."],[/^Elegí un nombre propio, distinto de .+\.$/,"Выбери уникальное имя."],[/^Agarrar (huevo.*)$/,"Подобрать $1"],[/^Faltan ([\d.,]+).*$/,"Осталось $1"],[/^Avatar (\d+)$/,"Аватар $1"]];
  for(const [re,repl] of rules)if(re.test(n)){r=n.replace(re,repl);break;}
 }
 return r===undefined?s:s.match(/^\s*/)[0]+r+s.match(/\s*$/)[0];
}
window.GyaRuTranslate=tr;
if(egg){window.gyaTraducir=tr;window.gyaTexto=tr;for(const f of ["alert","confirm","prompt"]){const orig=window[f];if(typeof orig==="function")window[f]=function(m,...a){return orig.call(this,tr(m),...a);};}}
const skip="script,style,textarea,input:not([type=button]):not([type=submit]),canvas,[contenteditable],#perfilNombreTxt";
function walk(n){if(n.nodeType===3){if(n.parentElement&&!n.parentElement.closest(skip)){const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;}return;}
 if(n.nodeType!==1||n.closest("script,style,textarea,canvas,[contenteditable]"))return;
 for(const a of ["placeholder","title","aria-label","alt"]){if(n.hasAttribute(a)){const v=n.getAttribute(a),t=tr(v);if(v!==t)n.setAttribute(a,t);}}
 for(const c of n.childNodes)walk(c);
}
function allowed(n){const el=n.nodeType===1?n:n.parentElement;return egg||!!el?.closest("#pantPerfil,#toast,.toast,#capaRecuperar,#capaTraer");}
function boot(){if(egg)walk(document.body);else{const p=document.getElementById("pantPerfil");if(p)walk(p);}
 new MutationObserver(ms=>{for(const m of ms){if(m.type==="childList"){for(const n of m.addedNodes)if(allowed(n))walk(n);}else if(allowed(m.target))walk(m.target);}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["placeholder","title","aria-label","alt"]});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();
