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
Continuar con Google|Продолжить через Google
Volver atrás|Назад
Rusia|Россия
¿De qué país sos?|Из какой ты страны?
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
¿Cómo se juega?|Как играть?
Apuntá a un huevo y tocá Agarrar.|Наведи на яйцо и нажми «Взять».
Llevalo a la limpiadora y tocá Depositar: así ganás plata.|Отнеси его в мойку и нажми «Сдать яйца» — так ты зарабатываешь деньги.
Juntar de a uno es solo al principio: con la plata comprá en la tienda herramientas que juntan muchos huevos a la vez.|Собирать по одному яйцу нужно только в начале: на заработанные деньги купи в магазине инструменты, которые собирают много яиц сразу.
Para caminar usá las flechas o dejá el dedo apretado en la pantalla hacia donde quieras ir. Deslizá el dedo para mirar.|Чтобы идти, используй стрелки или удерживай палец на экране там, куда хочешь пойти. Проведи пальцем, чтобы осмотреться.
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
Tenés huevos de más: dejalos en la lavadora para seguir juntando|У тебя лишние яйца: отнеси их в мойку, чтобы собирать дальше
Ya tenés un huevo en la mano · llevalo a la lavadora|У тебя уже есть яйцо в руке · отнеси его в мойку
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
Pausa|Пауза
TIENDA DE MEJORAS|МАГАЗИН УЛУЧШЕНИЙ
común|обычная
rara|редкая
épica|эпическая
legendaria|легендарная
Huevos Extra|Дополнительные яйца
# huevos al instante.|# яиц мгновенно.
Succión Potenciada|Усиленный сбор
#% más de alcance de succión durante # minutos.|Дальность сбора +#% на # мин.
Producción Doble|Двойное производство
Doble producción durante # minutos.|Двойное производство на # мин.
Lavado Instantáneo|Мгновенная мойка
Lavado instantáneo de un cajón completo.|Мгновенная мойка полного ящика.
#% más de velocidad durante # minutos.|Скорость +#% на # мин.
Trabajador Extra|Дополнительный работник
Gallina Dorada|Золотая курица
Una gallina dorada permanente.|Золотая курица навсегда.
#% de descuento en la próxima mejora.|Скидка #% на следующее улучшение.
Lluvia de Huevos|Яичный дождь
# huevos para tu depósito.|# яиц на склад.
Huevos Valiosos|Ценные яйца
Los próximos # huevos valen el doble.|Следующие # яиц стоят вдвое дороже.
Premio sorpresa: huevos o dinero.|Сюрприз: яйца или деньги.
#% más de radio durante # minutos.|Радиус +#% на # мин.
Producción Rápida|Быстрое производство
#% más de producción durante # minutos.|Производство +#% на # мин.
# plazas adicionales permanentes en el depósito.|Дополнительно # мест на складе навсегда.
Un corral adicional permanente.|Дополнительный загон навсегда.
Imán de Huevos|Магнит для яиц
Atrae huevos cercanos durante # minutos.|Притягивает яйца поблизости на # мин.
Huevo Legendario|Легендарное яйцо
# huevos de diamante exclusivos como premio.|# эксклюзивных алмазных яиц в награду.
Recolector Automático|Автоматический сборщик
Elegí una mejora desbloqueada sin costo.|Выбери открытое улучшение бесплатно.
¡Nueva carta!|Новая карточка!
Mi colección|Моя коллекция
# cartas exclusivas de compra directa. Elegís cuál comprar y su beneficio es permanente. No aparecen en los cofres.|# эксклюзивные карточки для покупки. Выбери любую: эффект навсегда. В сундуках их нет.
Encontralas jugando, en cofres y huevos legendarios. Tocá una carta desbloqueada para verla en grande.|Находи их в игре, сундуках и легендарных яйцах. Нажми на открытую карточку, чтобы рассмотреть её.
Salí al campo y volvé a probar el cofre.|Выйди в поле и попробуй снова открыть сундук.
¡Cartas gratuitas completas! +$#|Все бесплатные карточки собраны! +$#
¿Te gustó la aventura?|Понравилось приключение?
¡Llegaste muy lejos! Mirá todo lo que lograste:|Ты далеко продвинулся! Посмотри на свои достижения:
Huevos recolectados de los mapas|Яиц собрано на картах
Gallinas reunidas en tu granja|Кур собрано на ферме
Tiempo registrado desde esta actualización.|Время игры с этого обновления.
¿Te gustaría terminar el juego? Somos un proyecto independiente. Tu apoyo nos ayuda a seguir creciendo y creando nuevos juegos para que sigas divirtiéndote.|Хочешь пройти игру до конца? Мы независимый проект. Твоя поддержка помогает нам развиваться и создавать новые игры.
Desbloqueá Isla de los huevos para siempre · US$#|Открой Остров яиц навсегда · US$#
Pago único, sin suscripción. Conservás todo tu progreso. ¡Gracias por jugar!|Разовый платёж без подписки. Весь прогресс сохраняется. Спасибо за игру!
Isla de los huevos · mapa final|Остров яиц · финальная карта
Desbloqueá para siempre el mapa final por US$#. Tu progreso queda guardado.|Открой финальную карту навсегда за US$#. Твой прогресс сохранится.
No encontramos una compra confirmada. Entrá con la cuenta que utilizaste para comprar.|Подтверждённая покупка не найдена. Войди в аккаунт, с которого покупал.
¡Recolección completa! Lavá y almacená los huevos restantes.|Все яйца собраны! Вымой и убери оставшиеся яйца на склад.
¡Huevo prehistórico! Desbloqueaste un sombrero|Доисторическое яйцо! Открыта новая шляпа
Herramienta guardada|Инструмент убран
Herramienta lista|Инструмент готов
Comprá otro depósito|Купи ещё один склад
Retirá el cajón listo|Забери готовый ящик
Sin espacio para el cajón · comprá otro depósito|Нет места для ящика · купи ещё один склад
Cajón listo · levantalo junto a la cinta|Ящик готов · забери его у конвейера
Corrales llenos · comprá otro corral o soltá la gallina|Загоны полны · купи ещё один или отпусти курицу
Corral · las gallinas ponen huevos cada 90–120 segundos; alimentadas, cada 45–60|Загон · куры несут яйца каждые 90–120 сек.; сытые — каждые 45–60 сек.
Producción|Производство
Capacidad al equipar|Вместимость с инструментом
Por acción|За действие
Recoge por acción|Собирает за действие
Atrapa gallinas|Ловит кур
Traslado automático al depósito|Автодоставка на склад
Mejora: máquinas adicionales|Улучшение: дополнительные машины
Mejora: huevos por cajón|Улучшение: яиц в ящике
Máxima|Максимум
Ración|Корм
Próximas mejoras|Следующие улучшения
Ocultar mejoras futuras|Скрыть будущие улучшения
# mejoras más por descubrir|Ещё # улучшений впереди
Mejoras de la granja|Улучшения фермы
Guardá # huevos por viaje|Переноси # яиц за раз
Cuchara redonda · recoge hasta # huevos|Круглая ложка · собирает до # яиц
Succioná hasta # por acción|Собирай до # за действие
Limpiadora #|Мойка #
Aumenta la capacidad de cada cajón|Увеличивает вместимость ящиков
Lavá cada tanda en menos tiempo|Мой каждую партию быстрее
Carga los huevos de los recolectores automáticamente|Автоматически загружает яйца сборщиков
Nuevo almacén con espacio para # limpiadoras|Новый сарай для # моек
Lavá otra tanda en paralelo · Cajón propio de # huevos|Мой ещё одну партию одновременно · отдельный ящик на # яиц
Todos los depósitos construidos|Все склады построены
¡Gallina atrapada! Necesitás otro corral.|Курица поймана! Нужен ещё один загон.
Gallina liberada|Курица отпущена
Buscá un lugar libre para soltar la gallina|Найди свободное место, чтобы отпустить курицу
Levantá el cajón y almacenalo en el depósito.|Подними ящик и отнеси на склад.
¡Tutorial completado! Recolectá, lavá y almacená huevos.|Обучение завершено! Собирай, мой и храни яйца.
¿TE ANIMÁS A ACOGOTARTE LA GALLINA?|СМОЖЕШЬ ОСВОБОДИТЬ КУР?
# DE GALLINAS|# КУР
Un millón de gallinas esperan su libertad.|Миллион кур ждут свободы.
PRÓXIMAMENTE|СКОРО
Un nuevo juego de Girá y Adiviná|Новая игра от Girá y Adiviná
Volver al menú|Вернуться в меню
¡LO CONSEGUISTE!|У ТЕБЯ ПОЛУЧИЛОСЬ!
¡COMPLETASTE EL JUEGO!|ИГРА ПРОЙДЕНА!
¡MAPA COMPLETADO!|КАРТА ПРОЙДЕНА!
¡Completaste la recolección y las metas de producción!|Все яйца собраны, цели производства выполнены!
Mapa final · desbloqueo permanente por US$#|Финальная карта · навсегда за US$#
Nuevo mapa desbloqueado|Открыта новая карта
Primero dejá la gallina o el cajón para viajar.|Перед переходом поставь курицу или ящик.
Continuar al siguiente mapa|Перейти на следующую карту
Quedarme para terminar tareas de la granja|Остаться и закончить дела на ферме
Recoger huevos|Собрать яйца
Pack inicial|Стартовый набор
Aspiradora doméstica + $# virtuales|Бытовой пылесос + $# игровых денег
Ganancias dobles para siempre|Двойной доход навсегда
Dinero de lavado ×2|Доход от мойки ×2
Sin anuncios obligatorios|Без обязательной рекламы
Los anuncios voluntarios siguen disponibles|Реклама за награды остаётся доступной
$# virtuales|$# игровых денег
Para herramientas y mejoras|Для инструментов и улучшений
Desbloqueo permanente al completar los primeros cinco mapas.|Открывается навсегда после прохождения первых пяти карт.
Recolección ×2|Сбор ×2
Hasta el doble por acción durante # minutos de juego.|До двух раз больше за действие на # мин. игры.
Dinero para la tienda de la granja.|Деньги для магазина фермы.
Duplicá el dinero del próximo lavado.|Удвой доход от следующей мойки.
Premium de la granja|Премиум фермы
Cinco mapas gratis. El mapa final requiere un pago único en Google Play.|Пять карт бесплатно. Финальная карта доступна за разовый платёж в Google Play.
Cinco mapas gratis. El mapa final requiere un pago único en la web.|Пять карт бесплатно. Финальная карта доступна за разовый платёж на сайте.
Recompensas por anuncios|Награды за рекламу
Tu última aventura|Твоё последнее приключение
Tienda premium · dinero real|Премиум-магазин · реальные деньги
Compras directas con Google Play. No necesitás registrarte. Para jugar en la web con las mismas compras, sincronizá tu partida con Google desde Ajustes.|Покупки через Google Play без регистрации. Чтобы использовать покупки на сайте, синхронизируй игру с Google в настройках.
Pago seguro con PayPal. Se recupera con tu cuenta.|Безопасная оплата PayPal. Покупки восстанавливаются через аккаунт.
Pago único con PayPal Live en USD. El dinero virtual se acredita en esta partida; los beneficios permanentes se recuperan con tu cuenta.|Разовый платёж PayPal в долларах США. Игровые деньги начисляются в эту игру, постоянные бонусы восстанавливаются через аккаунт.
Revisar / recuperar compras|Проверить / восстановить покупки
Activo|Активно
Ver anuncio|Смотреть рекламу
No disponible|Недоступно
Desbloquear por US$ #|Открыть за US$ #
Próximamente|Скоро
No se pudo iniciar el juego. Actualizá para continuar.|Не удалось запустить игру. Обнови страницу.
Actualizar|Обновить
Reintentar|Повторить
Dinero Sorpresa|Сюрприз: деньги
$# de dinero.|$# игровых денег.
Velocidad Turbo|Турбоскорость
Un granjero permanente.|Постоянный фермер.
Descuento Especial|Особая скидка
Caja Sorpresa|Коробка-сюрприз
Alcance Ampliado|Увеличенный радиус
Capacidad Extra|Дополнительная вместимость
Gallinero Plus|Дополнительный курятник
Fertilizante Turbo|Турбоудобрение
Un dron recolector durante # minutos.|Дрон-сборщик на # мин.
Mejora Gratis|Бесплатное улучшение
Evento Especial|Особое событие
Lluvia especial durante # segundos y $#.|Особый дождь на # сек. и $#.
Vista de prueba|Предпросмотр
Detalle de carta|Описание карты
¿Te gustaría terminar el juego?|Хочешь пройти игру до конца?
Mejora gratis disponible|Доступно бесплатное улучшение
Descuento disponible|Доступна скидка
Huevos pendientes de espacio: #|Яйца ожидают свободного места: #
Premios pendientes de espacio o cajón|Награды ожидают свободного места или ящика
¿Cómo se consiguen las cartas?|Как получить карты?
Recorré el campo y encontrá cofres o huevos legendarios. Al acercarte, se abren y recibís una carta gratuita nueva.|Исследуй поле и находи сундуки или легендарные яйца. Подойди ближе, чтобы открыть их и получить новую бесплатную карту.
El próximo tesoro aparece entre # y # minutos de juego después de recoger el anterior. Las cartas no se repiten.|Следующее сокровище появляется через #–# мин. игры после предыдущего. Карты не повторяются.
Cartas premium|Премиум-карты
Álbum de cartas gratuitas|Альбом бесплатных карт
Por descubrir|Ещё не открыто
Ver carta|Посмотреть карту
Ver carta · prueba|Предпросмотр карты
Desbloqueada|Открыта
Ver|Посмотреть
No disponible en Google Play|Недоступно в Google Play
Tiempo de juego|Время игры
Recuperar compra / continuar|Восстановить покупку / продолжить
AYUDANTES|ПОМОЩНИКИ
E / Clic|E / Клик
Limpiadora|Мойка
juntá huevos para depositar|Собери яйца для мойки
Recoger huevos de ayudantes|Забрать яйца у помощников
grupo de #|Группа: #
# huevos|Яйца: #
# huevos originales visibles|Исходные яйца на карте: #
# dorados|Золотые яйца: #
# gallinas libres|Свободные куры: #
Guardado #:#|Сохранено #:#
Ver victoria|Посмотреть победу
Mapa #/#|Карта #/#
Almacenados #/#|На складе #/#
Recogé # más|Собери ещё #
Almacená # más|Сохрани на складе ещё #
Alcance base|Базовый радиус
Ayuda|Помощь
Carga limpiadoras|Загружает мойки
Guarda cajones|Складывает ящики
Mejora: tiempo por tanda|Улучшение: время одной партии
Mejora|Улучшение
Carga sin operario|Загрузка без рабочего
Plazas nuevas|Новые места
Mejora: capacidad adicional|Улучшение: дополнительная вместимость
Espacios de lavado|Места для моек
Mejora al siguiente nivel|Эффект следующего уровня
Adquirido|Куплено
Disponible|Доступно
Tus herramientas|Твои инструменты
Lleva automáticamente los cajones llenos al depósito|Автоматически переносит полные ящики на склад
# plazas adicionales|Дополнительные места: #
#/# ocupadas|Занято #/#
Nuevo espacio permanente para # huevos|Постоянное дополнительное место для # яиц
¡Cofre descubierto! +$#|Сундук найден! +$#
Cajón de #|Ящик: #
llevalo al depósito|Отнеси его на склад
¡Cajón almacenado! #/# huevos|Ящик на складе! Яйца: #/#
¡Gallina en el corral! +$#|Курица в загоне! +$#
¡Gallinas felices! ❤ +#%|Куры довольны! ❤ +#%
+# huevos del corral|+# яиц из загона
Omitir escena|Пропустить сцену
# / # HUEVOS|# / # ЯИЦ
Próxima meta: # huevos|Следующая цель: # яиц
Pago cancelado.|Платёж отменён.
Pago confirmado.|Платёж подтверждён.
No se pudieron sincronizar las compras.|Не удалось синхронизировать покупки.
Para comprar necesitás entrar con Google. ¿Continuar?|Для покупки войди через Google. Продолжить?
¿Confirmás abrir PayPal por US$#?|Открыть PayPal для оплаты US$#?
No se pudo abrir PayPal. Revisá tus compras.|Не удалось открыть PayPal. Проверь свои покупки.
Compra confirmada.|Покупка подтверждена.
Compra pendiente. Revisá tus compras.|Покупка ожидает подтверждения. Проверь свои покупки.
Compra cancelada.|Покупка отменена.
No se pudo confirmar. Revisá tus compras.|Не удалось подтвердить покупку. Проверь свои покупки.
Preparando anuncio…|Подготовка рекламы…
¡Recompensa recibida!|Награда получена!
No hubo confirmación. No se entregó recompensa.|Нет подтверждения. Награда не начислена.
Anuncio no disponible.|Реклама недоступна.
Consultando disponibilidad…|Проверяем доступность…
No se pudo verificar PayPal Live. No se puede cobrar en este momento.|Не удалось проверить PayPal Live. Оплата сейчас недоступна.
Google Play no está disponible en este dispositivo.|Google Play недоступен на этом устройстве.
Google Play aún no está disponible para compras.|Покупки через Google Play пока недоступны.
Los anuncios se habilitan cuando Android confirma su conexión.|Реклама станет доступна после подтверждения подключения Android.
¡EVENTO COMPLETADO!|СОБЫТИЕ ЗАВЕРШЕНО!
¡HUEVO ESPECIAL!|ОСОБОЕ ЯЙЦО!
HUEVO DORADO|ЗОЛОТОЕ ЯЙЦО
HUEVO DE DIAMANTE|АЛМАЗНОЕ ЯЙЦО
HUEVO ARCOÍRIS|РАДУЖНОЕ ЯЙЦО
HUEVO PREHISTÓRICO|ДРЕВНЕЕ ЯЙЦО
HUEVO GIGANTE|ГИГАНТСКОЕ ЯЙЦО
HUEVO LUMINOSO|СВЕТЯЩЕЕСЯ ЯЙЦО
Recolectado|Собрано
valor base al lavar $#|Базовая стоимость мойки: $#
¡Pack inicial recibido!|Стартовый набор получен!
Aspiradora doméstica + $#|Бытовой пылесос + $#
¡Ganancias dobles activadas!|Двойной доход активирован!
¡Sin anuncios obligatorios!|Без обязательной рекламы!
Dinero virtual acreditado|Игровые деньги начислены
¡Isla de los huevos desbloqueada!|Остров яиц открыт!
Tu aventura final te espera|Тебя ждёт финальное приключение
¡Gallina Dorada desbloqueada!|Золотая курица открыта!
Una gallina dorada permanente|Постоянная золотая курица
¡Trabajador Extra desbloqueado!|Дополнительный работник открыт!
Un granjero permanente|Постоянный фермер
¡Capacidad Extra desbloqueada!|Дополнительная вместимость открыта!
¡Compra confirmada!|Покупка подтверждена!
PERMANENTE EN TU CUENTA|НАВСЕГДА В ТВОЁМ АККАУНТЕ
ACREDITADO EN TU PARTIDA|НАЧИСЛЕНО В ТВОЮ ИГРУ
Aceptar|Принять
Hay una corrección disponible. Tu partida guardada no se borra.|Доступно исправление. Сохранённая игра не будет удалена.
Actualizar ahora|Обновить сейчас
Nueva carta|Новая карта
¡Nueva carta desbloqueada!|Новая карта открыта!
¡Genial!|Отлично!
TUTORIAL|ОБУЧЕНИЕ
TUTORIAL · #/#|ОБУЧЕНИЕ · #/#
¡# limpios! +$#|Чистых яиц: #! +$#
Ración: #|Корм: #
Construcciones|Постройки
Habilidades|Навыки
+# huevos|+# яиц
Ilumina el suelo por la noche|Освещает землю ночью
Pago único con PayPal en USD. No necesitás Google. Las compras quedan en este perfil; vinculá Google si querés recuperarlas en otro dispositivo.|Разовая оплата через PayPal в USD. Google не нужен. Покупки сохраняются в этом профиле; привяжи Google, чтобы восстановить их на другом устройстве.
Guardado #:#|Сохранено #:#
Continuar|Продолжить`;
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
 if(r===undefined){
 const patterns=[
 [/^Guardar cajón en depósito (\d+)$/,"Поставить ящик на склад $1"],
 [/^Dejar gallina en corral (\d+)$/,"Отнести курицу в загон $1"],
 [/^¡Bienvenido a (.+)!$/,(_,zone)=>"Добро пожаловать! "+tr(zone)],
 [/^Agarrar (huevo(?: [a-záéíóúñ]+)?)$/i,(_,item)=>"Подобрать: "+tr(item)],
 [/^Ver carta (.+)$/,(_,item)=>"Посмотреть карту: "+tr(item)],
 [/^Comprar (.+)$/,(_,item)=>"Купить "+item],
 [/^([0-9.,]+) huevos(?= ·|$)/,"Яйца: $1"],
 [/^(huevo(?: [a-záéíóúñ]+)?): (\d+)$/i,(_,item,num)=>tr(item)+": "+num],
 [/^(\d+) × Recolectado$/,"$1 × Собрано"],
 [/^([0-9.,]+) mejoras más por descubrir$/,"Ещё $1 улучшений предстоит открыть"]
 ];
 for(const [re,repl] of patterns)if(re.test(n)){r=n.replace(re,repl);break;}
 }
 if(r===undefined&&n.includes(" · ")){const parts=n.split(" · ");const out=parts.map(tr);if(out.some((v,i)=>v!==parts[i]))r=out.join(" · ");}
 if(r===undefined){
  const rules=[[/^Ese nombre ya lo usa otro jugador\..*$/,"Это имя уже занято. Выбери другое."],[/^Elegí un nombre propio, distinto de .+\.$/,"Выбери уникальное имя."],[/^Faltan ([\d.,]+).*$/,"Осталось $1"],[/^Avatar (\d+)$/,"Аватар $1"]];
  for(const [re,repl] of rules)if(re.test(n)){r=n.replace(re,repl);break;}
 }
 return r===undefined?s:s.match(/^\s*/)[0]+r+s.match(/\s*$/)[0];
}
window.GyaRuTranslate=tr;
if(egg){window.gyaTraducir=tr;window.gyaTexto=tr;for(const f of ["alert","confirm","prompt"]){const orig=window[f];if(typeof orig==="function")window[f]=function(m,...a){return orig.call(this,tr(m),...a);};}}
const skip="script,style,textarea,input:not([type=button]):not([type=submit]),canvas,[contenteditable],#perfilNombreTxt";
function walk(n){if(n.nodeType===3){if(n.parentElement&&!n.parentElement.closest(skip)){const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;}return;}
 if(n.nodeType!==1||n.closest("script,style,textarea,canvas,[contenteditable],#perfilNombreTxt"))return;
 for(const a of ["placeholder","title","aria-label","alt"]){if(n.hasAttribute(a)){const v=n.getAttribute(a),t=tr(v);if(v!==t)n.setAttribute(a,t);}}
 for(const c of n.childNodes)walk(c);
}
function allowed(n){const el=n.nodeType===1?n:n.parentElement;return egg||!!el?.closest("#pantPerfil,#toast,.toast,#capaRecuperar,#capaTraer");}
function boot(){if(egg)walk(document.body);else{const p=document.getElementById("pantPerfil");if(p)walk(p);}
 new MutationObserver(ms=>{for(const m of ms){if(m.type==="childList"){for(const n of m.addedNodes)if(allowed(n))walk(n);}else if(allowed(m.target))walk(m.target);}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["placeholder","title","aria-label","alt"]});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();
