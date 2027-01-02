/* Russian platform language: registration and home. Other games keep their existing language support. */
(function(){
"use strict";
const KEY="gya_menu_ru";
const params=new URLSearchParams(location.search),explicit=params.get("lang");
const on=()=>{try{return explicit==="ru"||(!["es","en"].includes(explicit)&&(localStorage.getItem(KEY)==="1"||(!localStorage.getItem("gya_idioma")&&/^ru(?:-|$)/i.test(navigator.language||""))));}catch(e){return explicit==="ru";}};
window.GyaRuMenuActive=on;
/* Inglés = misma plataforma que el ruso (Gonzalo, 11/12/2026): juego principal Catch an Egg!,
   tienda de monedas de mini-juegos y «Jugar con amigos» solo para entrar con código. */
const enEgg=()=>{if(on())return false;try{if(explicit==="en")return true;if(explicit==="es")return false;}catch(e){}return window.GYA_IDIOMA==="en";};
const egg=()=>on()||enEgg();
window.GyaEggPlatform=egg;
const L=(ru,en)=>on()?ru:en;
const EN_EGG={"Monedas, marcos y más":"Mini-game coins and energy","Ofertas diarias":"Buy coins / remove ads","Monedas: se ganan jugando y sirven para comprar en la Tienda":"Mini-game coins: refill your energy","Monedas":"Mini-game coins","Monedas para usar en los juegos de extensiones":"Coins for mini-games","Girá, pedí una consonante y adiviná la frase antes que el otro.":"Collect a million eggs and play 20+ mini-games."};
if(enEgg())window.gyaEnAgregar?.(EN_EGG);
if(on()){
  try{localStorage.setItem(KEY,"1");localStorage.setItem("gya_idioma","es");}catch(e){}
  window.gyaCambiarIdioma?.("es",false);document.documentElement.lang="ru";
}else if(["es","en"].includes(explicit)){
  try{localStorage.removeItem(KEY);}catch(e){}
  window.gyaCambiarIdioma?.(explicit);
}
const pairs=`Girá, pedí una consonante y adiviná la frase antes que el otro.|Крути, называй согласную и угадай фразу раньше соперника.
Tu nombre|Твоё имя
escribí tu nombre|введи своё имя
# rondas|Раундов: #
Tutorial|Обучение
Girá y Adiviná|Крути и угадывай
Juego principal|Главная игра
Girá, resolvé y recorré Uruguay y Argentina|Крути, отгадывай и путешествуй по Уругваю и Аргентине
Jugar online|Играть онлайн
Buscá un rival y arrancá ya|Найди соперника и начни сразу
Sala TV / Familia|Комната ТВ / Семья
Jugá todos juntos|Играйте все вместе
Social|Соцсеть
Compartí y conectá con amigos|Делись и общайся с друзьями
Jugar con amigos|Играть с друзьями
Crear sala o entrar con código|Создать комнату или войти по коду
Conocé jugadores y chateá|Знакомься с игроками и общайся
Tienda|Магазин
Monedas, marcos y más|Монеты, рамки и многое другое
Torneos|Турниры
Competí contra otros jugadores|Соревнуйся с другими игроками
Liga competitiva online|Онлайн-лига
Competí y ascendé|Соревнуйся и расти в лиге
Jugá más juegos de Girá y Adiviná|Больше игр Girá y Adiviná
Tutti Frutti, El Rosco, Ahorcado y más|Tutti Frutti, Роско, Виселица и другие
Ruleta de premios|Рулетка призов
Ranking de amigos|Рейтинг друзей
Objetivos diarios|Ежедневные задания
Misiones diarias|Ежедневные миссии
🎯 Misiones diarias|🎯 Ежедневные миссии
Logros|Достижения
¡Lista!|Готова!
Entrar a Sala TV|Войти в комнату ТВ
Crear sala|Создать комнату
Entrar con código|Войти по коду
Continuar con Google|Продолжить через Google
Continuar tus partidas|Продолжить свои игры
Continue your games|Продолжить свои игры
monedas|монет
Racha de días jugados|Дни игры подряд
Monedas: se ganan jugando y sirven para comprar en la Tienda|Монеты: зарабатываются в игре и тратятся в магазине
Silenciar todo el sonido|Отключить звук
Jugar en la tele|Играть на ТВ
Novedades|Новости
Más opciones|Ещё
Cambiar perfil|Сменить профиль
Idioma|Язык
Más para disfrutar|Ещё больше удовольствия
Pequeños desafíos, grandes momentos|Маленькие вызовы, большие моменты
Cultura. Amigos. Trivia. Rioplatense.|Культура. Друзья. Викторина. Рио-де-ла-Плата.
ELEGÍ TU NOMBRE|ВВЕДИ СВОЁ ИМЯ
ELEGÍ TU AVATAR|ВЫБЕРИ АВАТАР
EDITAR PERFIL|РЕДАКТИРОВАТЬ ПРОФИЛЬ
GUARDAR CAMBIOS|СОХРАНИТЬ ИЗМЕНЕНИЯ
Nombre|Имя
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
← Cambiar nombre|← Изменить имя
CONTINUAR|ПРОДОЛЖИТЬ
Cerrar|Закрыть
Volver|Назад
Volver atrás|Назад
Traé tu partida|Восстановить игру
¿Ya jugás en otro celular, en la app o en la compu?|Уже играешь на другом устройстве?
Iniciá sesión con Google para recuperar tu partida.|Войди через Google, чтобы восстановить игру.
La Ruleta|Рулетка
Palabra Secreta|Секретное слово
El Rosco|Роско
Ahorcado|Виселица
Truco|Труко
Se juega en la tele|Играй на ТВ
Online|Онлайн
Con amigos|С друзьями
Creá tu jugador y empezá a jugar|Создай игрока и начни играть
Más de # juegos|Более # игр
Jugar ahora|Играть сейчас
¡Agarrame un huevo!|Лови яйцо!
Un millón de huevos. ¿Podrás juntarlos todos?|Миллион яиц. Сможешь собрать их все?
Ajustes|Настройки
Salir|Выйти
Cancelar|Отмена
Aceptar|Принять
Continuar|Продолжить
Guardar|Сохранить
Recuperar partida|Восстановить игру
Juegos|Игры
Buscar juego|Поиск игры
Próximamente|Скоро
Más juegos|Другие игры
Juegos disponibles|Доступные игры
Avatar #|Аватар #
Idioma / Language: Español|Язык: Русский
Idioma / Language: English|Язык: Русский
Instalar app en el celular|Установить игру на телефон
Buscá "Instalar app" o "Agregar a inicio" en el menú de tu navegador.|Найди «Установить приложение» или «Добавить на главный экран» в меню браузера.
Ofertas diarias|Ежедневные предложения
# monedas|# монет
Paquete chico|Маленький набор
# + # de regalo|# + # в подарок
Vidas llenas al instante|Мгновенное восстановление жизней
Recargá las vidas de la Rueda|Когда не хватает монет
Vidas infinitas # min|Безлимитные жизни на # мин
Vidas infinitas #hs|Безлимитные жизни на # ч
Vidas infinitas # h|Безлимитные жизни на # ч
Jugá la Rueda sin límite un rato|Играй без ограничений
Jugá la Rueda sin límite por un día|Играй без ограничений весь день
Jugá todo el día sin límite|Играй весь день без ограничений
Sin publicidad|Без рекламы
Sacá los anuncios para siempre|Отключи рекламу навсегда
Avatares premium|Премиум-аватары
Avatares premium 🔻|Премиум-аватары 🔻
Marcos de avatar|Рамки аватара
Marcos de avatar 🔻|Рамки аватара 🔻
Avatar exclusivo de la tienda.|Эксклюзивный аватар из магазина.
Sin marco|Без рамки
Tu avatar tal cual, sin marco.|Твой аватар без рамки.
Dorado|Золотая
Corazón|Сердце
Fuego|Огонь
Neón|Неон
Esmeralda|Изумруд
Rubí|Рубин
Eléctrico|Электричество
Diamante|Алмаз
Real|Королевская
Celestial|Небесная
Elegancia que destaca tu perfil.|Элегантная рамка для твоего профиля.
Mostrale cariño a tu perfil.|Добавь сердечко к профилю.
Encendé tu avatar.|Огненный стиль для аватара.
Brillo urbano nocturno.|Сияние ночного города.
Verde precioso y elegante.|Элегантный зелёный цвет.
Rojo intenso de joya.|Насыщенный рубиновый цвет.
Energía pura a tu alrededor.|Чистая энергия вокруг тебя.
El brillo más exclusivo.|Роскошное сияние.
Un marco digno de la corona.|Рамка, достойная короны.
Estrellas que te acompañan.|Звёзды рядом с тобой.
Tóxico|Токсик
Fantasma Verde|Зелёный призрак
Diablita Neón|Неоновая чертовка
Hielo Ártico|Арктический лёд
Gatita Lunar|Лунная кошечка
Arácnida|Паучиха
Calabaza|Тыква
Slime Rosa|Розовый слайм
Alien Cósmico|Космический пришелец
Morocho Urbano|Городской парень
Guerrero de Barrio|Уличный боец
Guerrera Solar|Солнечная воительница
Rockero Barbudo|Бородатый рокер
EQUIPADO ✓|ВЫБРАНО ✓
EQUIPAR|ВЫБРАТЬ
COMPRAR 🪙 #|КУПИТЬ 🪙 #
COMPRAR|КУПИТЬ
Pase VIP · mensual|VIP-пропуск · месяц
Pase VIP · anual|VIP-пропуск · год
Todos los mini-juegos con energía ⚡ infinita + sin publicidad|Все мини-игры без траты энергии ⚡ + без рекламы
Todos los mini-juegos con energía ⚡ infinita + sin publicidad · ahorrás más del 50%|Все мини-игры без траты энергии ⚡ + без рекламы · экономия больше 50%
Pase VIP|VIP-пропуск
Pase VIP · 31 días|VIP-пропуск · 31 день
Pase VIP · 366 días|VIP-пропуск · 366 дней
Todos los mini-juegos con energía ⚡ infinita + sin publicidad · pago único PayPal|Все мини-игры без траты энергии ⚡ + без рекламы · разовый платёж PayPal
El Pase VIP se compra desde la app de Google Play|VIP-пропуск покупается в приложении Google Play
Pase VIP (mini-juegos sin vidas + sin publicidad) · 31 días, pago único, NO se renueva|VIP-пропуск (мини-игры без энергии + без рекламы) · 31 день, разовый платёж, НЕ продлевается
Pase VIP (mini-juegos sin vidas + sin publicidad) · 366 días, pago único, NO se renueva|VIP-пропуск (мини-игры без энергии + без рекламы) · 366 дней, разовый платёж, НЕ продлевается
Pase de extensiones · 31 días|Пропуск мини-игр · 31 день
Pase de extensiones · 366 días|Пропуск мини-игр · 366 дней
Pago único con PayPal · no se renueva|Разовый платёж PayPal · без автопродления
Pase de extensiones · mensual|Пропуск мини-игр · месяц
Pase de extensiones · anual|Пропуск мини-игр · год
Todos los juegos de Extensiones sin fichas|Все мини-игры без энергии
Un año sin fichas · ahorrás más del 50%|Год без энергии · экономия больше 50%
Comprar|Купить
Comprado|Куплено
Equipar|Выбрать
Equipado|Выбрано
No tenés suficientes monedas.|Недостаточно монет.
Te faltan # monedas|Не хватает # монет
Pagar con PayPal|Оплатить через PayPal
Abriendo PayPal…|Открываем PayPal…
Confirmando el pago…|Подтверждаем оплату…
No se pudo abrir PayPal. Probá de nuevo.|Не удалось открыть PayPal. Попробуй ещё раз.
No se pudo abrir Google|Не удалось открыть Google
No se pudo completar la compra|Не удалось завершить покупку
Pago cancelado, no se cobró nada|Оплата отменена, деньги не списаны
¡Gracias por tu compra!|Спасибо за покупку!
Disponible solo en la app instalada desde Google Play|Доступно только в приложении из Google Play
Disponible cuando el juego esté en la Play Store|Доступно в приложении из Google Play
Aviso|Уведомление
Vidas|Жизни
Vidas llenas|Все жизни восстановлены
Vida instantánea|Мгновенное восстановление жизни
Seguí jugando ya|Продолжай играть
¡Te quedaste sin vidas!|У тебя закончились жизни!
O gratis|Или бесплатно
Pedile una vida a un amigo|Попроси жизнь у друга
Compartí el juego y te regalamos 1 ❤️ — una vez por día|Поделись игрой и получи 1 ❤️ раз в день
Compartir|Поделиться
Ver anuncio|Посмотреть рекламу
Ver publicidad|Посмотреть рекламу
Ver anuncio y ganar una vida|Посмотри рекламу и получи жизнь
Anuncio no disponible|Реклама недоступна
Vidas infinitas por # min|Безлимитные жизни на # мин
Vidas infinitas por #hs|Безлимитные жизни на # ч
Listo, sin anuncios para siempre|Готово! Реклама отключена навсегда
Recoger|Забрать
Monedas gratis|Бесплатные монеты
regalo diario|Ежедневный подарок
Premios|Награды
Comunidad|Сообщество
Seguir ›|Далее ›
Seguir|Далее
Contactanos|Связаться с нами
Mis amigos|Мои друзья
Invitar amigos|Пригласить друзей
Invitar amigos por WhatsApp|Пригласить друзей через WhatsApp
Los que invitaste vos o los que te invitaron. Desde acá los invitás a una partida.|Твои друзья и игроки, которые пригласили тебя. Здесь можно пригласить их в игру.
¿Aceptás participar en Comunidad?|Хочешь присоединиться к сообществу?
Otros participantes podrán ver tu apodo y si estás conectado, invitarte a jugar y leer tus mensajes en el chat general y tus publicaciones del muro. Tu avance y tus estadísticas privadas no se muestran. Podés retirarte, bloquear o denunciar en cualquier momento.|Участники смогут видеть твой ник и статус, приглашать тебя в игру и читать сообщения в общем чате и публикации на стене. Твой прогресс и личная статистика скрыты. Ты можешь выйти, заблокировать игрока или пожаловаться в любое время.
Respetá a los demás. No compartas datos personales, teléfonos, enlaces, insultos ni contenido inapropiado.|Уважай других. Не публикуй личные данные, телефоны, ссылки, оскорбления и неприемлемый контент.
Acepto aparecer en Comunidad, recibir invitaciones y participar en el chat y el muro. Acepto las reglas.|Я согласен участвовать в сообществе, получать приглашения, писать в чате и на стене. Я принимаю правила.
No, gracias|Нет, спасибо
Jugadores|Игроки
Muro|Стена
Chat general|Общий чат
Privacidad|Конфиденциальность
Jugadores que aceptaron participar y rivales para jugar. ◆ Rival automático.|Игроки, согласившиеся участвовать, и соперники для игры. ◆ Автоматический соперник.
Jugadores que aceptaron participar y rivales para jugar.|Игроки, согласившиеся участвовать, и соперники для игры.
Buscar jugador|Поиск игрока
Chat general de Comunidad. Los participantes pueden leer tus mensajes. No compartas datos personales.|Общий чат сообщества. Участники могут читать твои сообщения. Не делись личными данными.
Escribí un mensaje|Напиши сообщение
Mensaje|Сообщение
Enviar|Отправить
¿Buscás con quién jugar? Publicá una invitación o respondé a otro jugador. Solo los miembros de Comunidad pueden leer el muro.|Ищешь компанию для игры? Опубликуй приглашение или ответь другому игроку. Стену видят только участники сообщества.
¿Quién se prende al Rosco?|Кто хочет сыграть?
Publicación del muro|Публикация на стене
Publicar|Опубликовать
Jugadores bloqueados|Заблокированные игроки
Retirar consentimiento y salir|Отозвать согласие и выйти
Denunciar|Пожаловаться
Bloquear|Заблокировать
Desbloquear|Разблокировать
Responder|Ответить
Agregar amigo|Добавить в друзья
Amigo|Друг
Conectado|В сети
Desconectado|Не в сети
No hay jugadores conectados|Нет игроков в сети
Usuarios|Пользователи
¡Te invitaron a jugar!|Тебя пригласили сыграть!
te invitó a jugar|приглашает тебя сыграть
¿A qué querés invitar a|В какую игру пригласить
¡Tu opinión nos ayuda a mejorar!|Твоё мнение помогает нам стать лучше!
Sugerir un juego|Предложить игру
Reportar un error|Сообщить об ошибке
Mensaje de contacto|Связаться с командой
Enviar mensaje|Отправить сообщение
Tu mensaje y nombre de perfil se enviarán al equipo del juego. No incluyas contraseñas ni datos sensibles.|Сообщение и имя профиля получит команда игры. Не указывай пароли и конфиденциальные данные.
Conectar mi cuenta de Google|Подключить аккаунт Google
Mi cuenta|Мой аккаунт
Mis récords|Мои рекорды
Compartir el juego|Поделиться игрой
Idioma / Language|Язык
Estadísticas|Статистика
Mensajes|Сообщения
Actualizar|Обновить
Cargando…|Загрузка…
Cargando|Загрузка
Sin conexión|Нет соединения
Intentá de nuevo|Попробуй снова
Tu apodo|Твой ник
Entrar al ranking|Войти в рейтинг
Cambiar apodo|Изменить ник
Elegí un apodo para aparecer en el ranking junto a todos los que jueguen.|Выбери ник, чтобы появиться в рейтинге игроков.
Entrar|Войти
Tu nombre en el juego|Твоё имя в игре
Buscar mi partida|Найти мою игру
¿Sos vos?|Это ты?
No soy yo, elijo otro nombre|Это не я, выберу другое имя
Ese nombre ya tiene una partida guardada. Para traerla a este celular, tocá el avatar que usabas:|С этим именем уже есть сохранённая игра. Чтобы восстановить её на этом устройстве, выбери свой аватар:
Escribí el nombre con el que jugás en tu otro aparato (celular, app de Play Store o compu). Te vamos a pedir que toques tu avatar para confirmar que sos vos.|Введи имя, с которым играешь на другом устройстве. Затем выбери свой аватар, чтобы подтвердить личность.
No pudimos conectar con la liga. Revisá tu conexión y tocá Actualizar.|Не удалось подключиться к лиге. Проверь соединение и нажми «Обновить».
No se pudo completar la solicitud.|Не удалось выполнить запрос.
Reconectando con la liga…|Переподключение к лиге…
No pudimos comprobar tu sesión. Probá nuevamente.|Не удалось проверить сессию. Попробуй ещё раз.
Comprobando tu acceso…|Проверяем доступ…
Reconectando…|Переподключение…
Reintentar|Повторить
¿Aceptás estar visible online?|Хочешь быть видимым в сети?
Otros jugadores de la liga podrán encontrarte, ver cuándo estás conectado e invitarte a competir online. También podrán agregarse como amigos desde Social e invitarse a jugar partidas fuera de la liga. Podés cambiar tu decisión de visibilidad en cualquier momento.|Игроки лиги смогут найти тебя, видеть твой статус и приглашать к соревнованиям. Они также смогут добавлять тебя в друзья и приглашать в игры вне лиги. Настройки видимости можно изменить в любое время.
Acepto aparecer online y recibir invitaciones.|Я согласен быть видимым в сети и получать приглашения.
No, prefiero estar invisible|Нет, хочу оставаться невидимым
En línea|В сети
Categorías|Категории
Ranking|Рейтинг
Historial|История
Rivales online|Соперники в сети
No disponible|Недоступен
Disponible|Доступен
Invitar|Пригласить
Jugar|Играть
Invitaciones|Приглашения
Pendiente|Ожидает
Aceptada|Принято
Rechazada|Отклонено
Cancelada|Отменено
Recibida|Получено
Enviada|Отправлено
Desafíos de juegos|Игровые вызовы
Esperando confirmación|Ожидаем подтверждения
Partida disponible|Игра доступна
General|Общий
Semanal|За неделю
Ranking semanal|Рейтинг недели
Ranking general|Общий рейтинг
Cargando clasificación…|Загрузка рейтинга…
Premios semanales|Еженедельные призы
Saldo compartido:|Общий баланс:
Juego principal y extensiones|Основная игра и другие игры
Mis premios|Мои призы
Campeones anteriores|Предыдущие чемпионы
Cómo clasificar y desempates|Правила рейтинга и тай-брейка
Victoria|Победа
Derrota|Поражение
Empate|Ничья
Sin confirmar|Не подтверждено
Todas|Все
Competitivas|Соревновательные
Prácticas|Тренировочные
Práctica|Тренировка
Ganadas|Победы
Perdidas|Поражения
Empates|Ничьи
Rival|Соперник
Rival virtual|Виртуальный соперник
Partida contra un rival virtual|Игра против виртуального соперника
Partidas contra rivales virtuales|Игры против виртуальных соперников
Competitiva|Соревновательная
Finalizada|Завершена
Puntos no competitivos|Очки вне рейтинга
No hay partidas de este tipo|Нет таких игр
Tu historia empieza acá|Твоя история начинается здесь
Elegí otra categoría o jugá una partida.|Выбери другую категорию или сыграй.
Jugá tu primera partida y acá vas a ver tus resultados, rivales y puntos.|Сыграй первую игру, и здесь появятся результаты, соперники и очки.
Buscar rival|Поиск соперника
Historial de partidas|История игр
Cargando historial…|Загрузка истории…
Marcador|Счёт
Ganador|Победитель
Ejemplos simulados|Примеры симуляции
Ejemplos de partidas|Примеры игр
Simulación|Симуляция
No suma puntos.|Очки не начисляются.
Elegí un juego|Выбери игру
Buscar juego…|Поиск игры…
Configurar privacidad|Настройки конфиденциальности
Duelo en curso|Дуэль в процессе
Tenés una invitación|У тебя приглашение
Campeón semanal|Чемпион недели
Subcampeón semanal|Серебряный призёр недели
Tercer puesto semanal|Третье место недели
# victorias seguidas|# побед подряд
Jugador Diamante|Алмазный игрок
Invicto de la semana|Непобедимый игрок недели
Pentacampeón|Пятикратный чемпион
Jugador fundador|Игрок-основатель
# ganadas|# побед
# perdidas|# поражений
# vidas compartidas|# общих жизней
# días sin anuncios|# дней без рекламы
# día sin anuncios|# день без рекламы
#.º puesto|# место
Semana|Неделя
Vos|Ты
(vos)|(ты)
el domingo|в воскресенье
Enterate de los nuevos juegos y funcionalidades.|Узнавай о новых играх и возможностях.
Marcar todas como leídas|Отметить всё как прочитанное
Objetivo diario|Ежедневная цель
Gratis|Бесплатно
Sin anuncios|Без рекламы
Monedas, vidas y personalización|Монеты, жизни и оформление
Sin conexión.|Нет соединения.
No se pudo completar.|Не удалось выполнить.
¿Bloquear a este jugador?|Заблокировать этого игрока?
Borrar publicación|Удалить публикацию
¿Borrar tu publicación?|Удалить твою публикацию?
Invitar a jugar|Пригласить играть
Jugador desconectado|Игрок не в сети
¿Denunciar este mensaje? Se ocultará para vos.|Пожаловаться на сообщение? Оно будет скрыто для тебя.
Denuncia registrada para revisión.|Жалоба отправлена на проверку.
Eliminar|Удалить
¿Eliminar este mensaje para todos?|Удалить сообщение для всех?
Mensaje eliminado.|Сообщение удалено.
No tenés jugadores bloqueados.|Нет заблокированных игроков.
No se pudo actualizar.|Не удалось обновить.
Conectando…|Подключение…
No se pudo comprobar el consentimiento. Podés reintentar.|Не удалось проверить согласие. Попробуй ещё раз.
Completá tu apodo en el juego.|Укажи свой ник в игре.
¿Salir de Comunidad y dejar de aparecer?|Выйти из сообщества и скрыть профиль?
Cargando publicaciones…|Загрузка публикаций…
El máximo es de 10.000 caracteres. Tu texto no se perdió.|Максимум 10 000 символов. Твой текст сохранён.
Bronce|Бронза
Plata|Серебро
Oro|Золото
Leyenda|Легенда
● Disponible|● Доступен
● No disponible|● Недоступен
Bot inicial|Начальный бот
Bot intermedio|Бот среднего уровня
Bot avanzado|Продвинутый бот
Bot|Бот
Duelo de preguntas|Дуэль вопросов
Silabario|Слоги
Sopa Fugaz|Поиск слов
Rueda de Letras|Колесо букв
Memoria en Giro|Игра на память
Frases en Giro|Фразы
Línea del tiempo|Хронология
100 Rioplatenses|100 респондентов
Pee vs Poop|Пи-пи против какашек
Pee vs Pop|Пи-пи против какашек
Cierre: 00:00 del|Закрытие: 00:00
(Uruguay)|(Уругвай)
1.º puesto|1-е место
2.º puesto|2-е место
3.º puesto|3-е место
4.º al 10.º|4–10-е места
De lunes a domingo. Participan resultados competitivos confirmados entre jugadores con perfil visible, al menos una victoria y puntos positivos. Desempate: victorias, menos derrotas y primera victoria. Los desafíos automáticos no cuentan. El ranking general no se reinicia.|С понедельника по воскресенье. Учитываются подтверждённые соревновательные результаты игроков с видимым профилем, хотя бы одной победой и положительными очками. При равенстве учитываются победы, меньшее число поражений и первая победа. Автоматические вызовы не учитываются. Общий рейтинг не обнуляется.
Amigos|Друзья
Tu cuenta|Твой аккаунт
Cerrar sesión|Выйти из аккаунта
Iniciar sesión|Войти
Continuar con Google|Продолжить через Google
Sincronizar|Синхронизировать
Cuenta|Аккаунт
No hay novedades|Нет новостей
Vidas infinitas|Безлимитные жизни
Sin publicidad (para siempre)|Без рекламы (навсегда)
Monedas, marcos y más|Монеты мини-игр и энергия
Ofertas diarias|Купить монеты / убрать рекламу
Monedas: se ganan jugando y sirven para comprar en la Tienda|Монеты мини-игр: для пополнения энергии
Monedas|Монеты мини-игр
Recargar|Пополнить
Sacar publicidad|Убрать рекламу
¡Nuevo juego para todos: Pool Bar! 🎱|Новая игра для всех: Pool Bar! 🎱
Concurso de Triples|Конкурс трёхочковых
Conga|Конга
Chinchón|Чинчон
Rummy|Рамми
El chinchón: armá juegos con comodín y cortá con 5 o menos|Чинчон: собирай комбинации с джокером и заканчивай с 5 очками или меньше
Rummy con cartas francesas: armá juegos y cortá antes que los demás|Рамми французскими картами: собирай комбинации и заканчивай раньше всех
El pife brasileño: 9 cartas, armá trincas y secuencias y batí|Бразильский пифе: 9 карт, собирай сеты и последовательности и заканчивай
Pife|Пифе
Canicas|Шарики
Pegale a las canicas del otro y llevate las que toques|Попади в шарик соперника и забери те, которых коснулся
Bolsa de 50|Мешок из 50
La conga uruguaya: armá juegos con comodín y cortá con menos de 3|Уругвайская конга: собирай комбинации с джокером и заканчивай, когда меньше 3 очков
Cartas con comodín|Карты с джокером
5 posiciones, 6 pelotas y contra reloj, como en el All-Star|5 позиций, 6 мячей и на время, как на Матче всех звёзд
Llegó el pool como en el bar: lisas contra rayadas y la negra va a la tronera de tu última bola. Jugá contra rivales online o invitá a un amigo por WhatsApp. Dale tiza al taco, chateá durante la partida, subí de nivel con cada victoria y compartí el resultado. ¡Ya disponible para todos!|Пул как в баре: сплошные против полосатых, а чёрный шар — в лузу твоего последнего шара. Играй с соперниками онлайн или пригласи друга через WhatsApp. Натри кий мелом, общайся в чате во время партии, повышай уровень с каждой победой и делись результатом. Уже доступно всем!
¡Ahora se juega en la tele con el control!|Теперь можно играть на телевизоре с пультом!
Adaptamos casi todos los juegos de la tele para jugarlos solo con el control remoto, sin celular: flechitas para elegir y OK para jugar 🎮. Ahorcado, Silabario, Penales, Pool Bar, Reloj Mental, Impostor Trivia, La Ruleta y muchos más. ¿Cómo entrar? Si tu tele tiene Google TV o Android TV, buscá «Girá y Adiviná» en la Play Store de la tele y descargalo gratis. Si es otra Smart TV, abrí el buscador 🔍 de la tele y entrá a girayadivina.com. ¡A jugar en familia! 🫶🏽|Мы адаптировали почти все игры для телевизора, чтобы в них можно было играть только с пультом, без телефона: стрелки — выбрать, OK — играть 🎮. Виселица, Слоги, Пенальти, Pool Bar, Часы в голове, Impostor Trivia, Рулетка и многое другое. Как зайти? Если у телевизора Google TV или Android TV, найди «Gira y Adivina» в Play Store на телевизоре и скачай бесплатно. Любой другой Smart TV: открой браузер 🔍 на телевизоре и зайди на girayadivina.com. Играйте всей семьёй! 🫶🏽
No hay un anuncio disponible en este momento.|Сейчас реклама недоступна.`;
const map=new Map(pairs.split("\n").map(l=>l.split("|")));
/* Auditoría del menú ruso (sw v1174) */
`Novedades, # novedades sin leer|Новости, непрочитанных: #
Novedades, # novedad sin leer|Новости, непрочитанных: #
Novedades|Новости
Cerrar|Закрыть
Escondé tus cacas y limpiá las del rival por coordenadas|Спрячь свои какашки и убери чужие по координатам
ej: Fede|напр.: Федя
Todavía no tenés amigos acá. Invitá a alguien por WhatsApp: cuando entre con tu link, aparece en esta lista.|Здесь пока нет друзей. Пригласи кого-нибудь через WhatsApp: когда он зайдёт по твоей ссылке, появится в этом списке.
Imagen descargada. ¡Compartila donde quieras!|Картинка скачана. Делись где хочешь!
Inicio de sesión no disponible|Вход недоступен
No se pudo comprobar la conexión con Google. Tu partida sigue guardada en este dispositivo.|Не удалось проверить подключение к Google. Твой прогресс сохранён на этом устройстве.
Reintentar|Повторить
Reintentar conexión|Повторить подключение
Entrá con Google para competir y guardar tu ranking. Tu partida actual se conserva.|Войди через Google, чтобы соревноваться и сохранять рейтинг. Текущий прогресс сохранится.
Guardá tu partida|Сохрани свой прогресс
Tocá para continuar|Нажми, чтобы продолжить
¡RECIBISTE!|ТЫ ПОЛУЧИЛ!
Genial|Отлично
¡Hay una versión nueva!|Вышла новая версия!
Actualizá Girá y Adiviná en Play Store para tener todo lo nuevo y que el juego ande mejor. Es gratis y tu partida no se pierde.|Обнови Girá y Adiviná в Play Store, чтобы получить всё новое и чтобы игра работала лучше. Это бесплатно, прогресс не пропадёт.
Actualizar ahora|Обновить сейчас
Más tarde|Позже
SALA|КОМНАТА
Pasale este código a la otra persona|Передай этот код другому игроку
Enviar invitación por WhatsApp|Отправить приглашение в WhatsApp
Copiar invitación|Скопировать приглашение
Entrar a la sala|Войти в комнату
Pedile el código a quien creó la sala.|Попроси код у того, кто создал комнату.
Volver al inicio|На главную
SALA TV|ТВ-КОМНАТА
Dejá esta pantalla abierta en la televisión. Cada persona entra desde su celular con el código.|Оставь этот экран открытым на телевизоре. Каждый входит со своего телефона по коду.
Comenzar partida|Начать игру
Chat de sala|Чат комнаты
Enviar|Отправить
Escribí un mensaje…|Напиши сообщение…
# sin leer|Непрочитанных: #
Nueva|Новое
Marcar como leída|Отметить прочитанным
Jugar ahora|Играть сейчас
Ahora no|Не сейчас
Ver el avance de los jugadores|Прогресс игроков
Instagram de Girá y Adiviná|Instagram Girá y Adiviná
¡Nuevo juego: Agárrame un huevo!|Новая игра: Лови яйцо!
Recorré los mapas, recolectá huevos y desbloqueá mejoras. Encontralo en Jugá más juegos de Girá y Adiviná.|Проходи карты, собирай яйца и открывай улучшения. Ищи в разделе «Больше игр Girá y Adiviná».
¡Nueva función: Comunidad!|Новая функция: Сообщество!
Entrá en Social → Comunidad para conocer jugadores, publicar invitaciones en el Muro y conversar en el chat general.|Зайди в «Соцсеть» → «Сообщество», чтобы знакомиться с игроками, публиковать приглашения на стене и общаться в общем чате.
Abrir Comunidad|Открыть Сообщество
¡Liga competitiva online!|Онлайн-лига!
Competí en los juegos de la liga, sumá puntos y ascendé en el ranking. Encontrala en el menú principal.|Соревнуйся в играх лиги, набирай очки и поднимайся в рейтинге. Ищи её в главном меню.
Ir a la Liga|В лигу
Sala lista. Esperando al otro jugador…|Комната готова. Ждём второго игрока…
Sala lista · esperando celulares…|Комната готова · ждём телефоны…
Conectando con la TV…|Подключаемся к телевизору…
Conectando…|Подключаемся…
El código tiene 4 caracteres.|В коде 4 символа.
Escribí el código que aparece en la televisión.|Введи код, который показан на телевизоре.
No se pudo conectar a internet para invitar. Probá con otra red (datos del celular).|Не удалось подключиться к интернету для приглашения. Попробуй другую сеть (мобильный интернет).
No se pudo conectar a internet para la sala. Probá con otra red (datos del celular).|Не удалось подключиться к интернету для комнаты. Попробуй другую сеть (мобильный интернет).
No se pudo conectar con la TV. Revisá el código o la conexión.|Не удалось подключиться к телевизору. Проверь код или подключение.
No se pudo conectar. Probá con otra red (datos del celular).|Не удалось подключиться. Попробуй другую сеть (мобильный интернет).
· Nueva|· Новое`.split("\n").forEach(l=>{const[a,b]=l.split("|");if(!map.has(a))map.set(a,b);});
/* RU online and profile coin info */
"Elegí un juego:|Выбери игру:\nBuscar juego…|Поиск игры…\nNo hay juegos con ese nombre.|Игры с таким названием не найдены.\nRival online|Соперник онлайн\nJugá 1 contra 1 a la distancia, cada uno desde su celular.|Играй один на один на расстоянии, каждый со своего телефона.\nJugá con varios celulares usando la tele como pantalla grande.|Играйте с нескольких телефонов, используя телевизор как большой экран.\nCrear sala (la pantalla es la tele)|Создать комнату (этот экран — телевизор)\nEntrar con código (jugás desde tu celular)|Войти по коду (играй с телефона)\nGirá y Adiviná · Ruleta|Крути и угадывай · Колесо\nGirá y Adiviná · Velocidad|Крути и угадывай · На скорость\nLas letras aparecen solas: resolvé antes que se acabe el tiempo|Буквы открываются сами: угадай фразу до истечения времени\nMonedas para usar en los juegos de extensiones|Монеты для мини-игр\nMonedas: se ganan jugando y sirven para comprar en la Tienda|Монеты мини-игр: для пополнения энергии\nМонеты мини-игр: для пополнения энергии|Монеты мини-игр: для пополнения энергии\nCon este código|С этим кодом\nCódigo de sala|Код комнаты\nCrear partida|Создать игру\nUnirme|Присоединиться\nUnirse|Присоединиться\nCódigo|Код\nTu nombre|Твоё имя\nCopiar código|Копировать код\nCopiar enlace|Копировать ссылку\nEsperando jugadores…|Ожидание игроков…\nEsperando al rival…|Ожидание соперника…\nJugar con un amigo|Играть с другом".split("\n").forEach(l=>{const [k,v]=l.split("|");map.set(k,v);});
const norm=s=>s.replace(/\s+/g," ").trim();
function tr(v){
  const s=String(v??""),n=norm(s);if(!n||!/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(n))return s;
  let r=map.get(n);
  if(r===undefined){const nums=n.match(/\d+/g)||[],p=map.get(n.replace(/\d+/g,"#"));if(p!==undefined){let i=0;r=p.replace(/#/g,()=>nums[i++]??"#");}}
  if(r===undefined){const m=n.match(/^[\s\p{Extended_Pictographic}️‍❓✎✦✧▶›]+\s*/u);if(m&&m[0].length<n.length){const t=n.slice(m[0].length),x=tr(t);if(x!==t)r=m[0]+x;}}
  if(r===undefined&&n.includes(" · ")){const parts=n.split(" · "),out=parts.map(tr);if(out.some((v,i)=>v!==parts[i]))r=out.join(" · ");}
  if(r===undefined&&/^Ese nombre ya lo usa otro jugador/.test(n))r="Это имя уже занято. Выбери другое.";
  if(r===undefined&&/^Elegí un nombre propio/.test(n))r="Выбери уникальное имя.";
  if(r===undefined){const nums=n.match(/\d+(?:[.,]\d+)*/g)||[],p=map.get(n.replace(/\d+(?:[.,]\d+)*/g,"#"));if(p!==undefined){let i=0;r=p.replace(/#/g,()=>nums[i++]??"#");}}
  if(r===undefined&&/^¿Comprar .+ por 🪙 \d+\?$/.test(n)){const m=n.match(/^¿Comprar (.+) por 🪙 (\d+)\?$/);r="Купить "+tr(m[1])+" за 🪙 "+m[2]+"?";}
  if(r===undefined&&/^¿Comprar .+ por US\$ .+ con PayPal\?$/.test(n)){const m=n.match(/^¿Comprar (.+) por US\$ (.+) con PayPal\?$/);r="Купить "+tr(m[1])+" за "+m[2]+" USD через PayPal?";}
  if(r===undefined&&/^\+\d+ monedas$/.test(n))r=n.replace("monedas","монет");
  if(r===undefined){let m;
    if(m=n.match(/^Buscando la sala (.+)…$/))r="Ищем комнату "+m[1]+"…";
    else if(m=n.match(/^Buscando Sala TV (.+)…$/))r="Ищем ТВ-комнату "+m[1]+"…";
    else if(m=n.match(/^Conectado como (.+)\. Esperando que la TV inicie…$/))r="Ты вошёл как "+m[1]+". Ждём, когда телевизор начнёт игру…";
    else if(m=n.match(/^Esperando que (.+) acepte…$/))r="Ждём, пока "+m[1]+" примет приглашение…";
    else if(m=n.match(/^Invitando a (.+)…$/))r="Приглашаем "+m[1]+"…";}
  return r===undefined?s:s.match(/^\s*/)[0]+r+s.match(/\s*$/)[0];
}
window.GyaRuMenu=tr;
window.GyaPlatformT=(es,en)=>on()?tr(es):window.gyaT(es,en);
const skip="script,style,canvas,#perfilNombreTxt,[contenteditable],#cmChatList .cm-message,#cmWallList .cm-wall-post > p,#cmWallList .cm-wall-post > b,#cmPlayerList b,#cmBlockedList b,.lg-standing b,.lg-history-text > b,#newsList";
function onlineTr(v){const raw=String(v??"");const t=tr(raw);return t!==raw?t:(window.gyaRu?.(raw)||raw);}
function walk(n){
  if(n.nodeType===3){if(n.parentElement&&!n.parentElement.closest(skip+",input,textarea")){const v=(n.parentElement.closest("#capaModoOnline,#capaJugarOnlineMenu,#capaSalaTVMenu")?onlineTr:tr)(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;}return;}
  if(n.nodeType!==1||n.closest?.(skip))return;
  for(const a of ["placeholder","title","aria-label","alt"]){if(n.hasAttribute(a)){const v=n.getAttribute(a),t=(n.closest("#capaModoOnline,#capaJugarOnlineMenu,#capaSalaTVMenu")?onlineTr:tr)(v);if(v!==t)n.setAttribute(a,t);}}
  for(const c of n.childNodes)walk(c);
}
function select(id){
  if(!["es","en","ru"].includes(id))return;
  const current=on()?"ru":(window.GYA_IDIOMA||"es");
  if(id===current){
    try{localStorage.setItem("gya_idioma",id==="ru"?"es":id);if(id==="ru")localStorage.setItem(KEY,"1");}catch(e){}
    return;
  }
  const url=new URL(location.href);
  try{if(id==="ru")localStorage.setItem(KEY,"1");else localStorage.removeItem(KEY);localStorage.setItem("gya_idioma",id==="ru"?"es":id);}catch(e){}
  if(id==="ru"){url.searchParams.set("lang","ru");}
  else if(url.searchParams.get("lang")==="ru"){url.searchParams.delete("lang");if(url.searchParams.get("game")==="egg"){url.searchParams.delete("game");url.searchParams.delete("ref");}}
  else if(url.searchParams.has("lang"))url.searchParams.set("lang",id);
  location.replace(url.href);
}
window.GyaRuMenuSelect=select;
window.GyaRuMenuOpenEgg=function(){
  if(window.GyaCampaign?.active&&window.GyaCampaign.lang==="ru"){void window.GyaCampaign.open();return;}
  location.assign(new URL("agarrame-un-huevo.html?lang="+(on()?"ru":"en"),location.href).href);
};
function paintPrincipal(){
  const b=document.getElementById("bBot");if(!b)return;
  const t=b.querySelector(".cta-txt");if(t&&!t.dataset.ruPrincipal){
    t.dataset.ruPrincipal="1";t.replaceChildren();
    const name=document.createElement("b");name.textContent=L("Лови яйцо!","Catch an Egg!");
    const main=document.createElement("small");main.textContent=L("Главная игра · Играть сейчас","Main game · Play now");
    const desc=document.createElement("small");desc.textContent=L("Собери миллион яиц!","Collect a million eggs!");
    t.append(name,main,desc);
    const play=b.querySelector(".cta-play");if(play){const img=document.createElement("img");img.src=L("logo-agarrame-un-huevo-ru.png","assets/logos-en/agarrame-un-huevo.webp");img.alt="";img.style.cssText="width:100%;height:100%;object-fit:contain;border-radius:8px";play.replaceChildren(img);}
  }
  const r=document.getElementById("rondas");if(r)r.style.display="none";
  /* Carteles decorativos con letras en español (imágenes): en ruso no se muestran. */
  /* «Jugar con amigos» en ruso: solo «Entrar con código», sin «Crear sala» (Gonzalo, 11/12/2026). */
  const crear=document.getElementById("bMenuCrearSala");if(crear)crear.style.display="none";
  document.querySelectorAll(".deco-mas-disfrutar,.deco-pequenos-desafios,#rkMiCiudadSetup").forEach(e=>e.style.display="none");
}
function paintVitrina(){
  const v=document.getElementById("perfilVitrina");if(!v||v.dataset.ruVitrina)return;
  v.dataset.ruVitrina="1";
  const lema=v.querySelector(".pv-lema");if(lema)lema.textContent=L("Более 20 игр: играй один, с друзьями, онлайн или на телевизоре","20+ games: play solo, with friends, online or on TV");
  const juegos=v.querySelector(".pv-juegos");
  if(juegos){const span=document.createElement("span"),img=document.createElement("img"),txt=document.createElement("small");img.src=L("logo-agarrame-un-huevo-ru.png","assets/logos-en/agarrame-un-huevo.webp");img.alt="";txt.textContent=L("Лови яйцо!","Catch an Egg!");span.append(img,txt);if(juegos.firstElementChild)juegos.firstElementChild.replaceWith(span);else juegos.append(span);}
  /* Íconos con letras en español → versión rusa; y los nombres no se cortan a la mitad de la palabra. */
  if(juegos&&on()){for(const im of juegos.querySelectorAll("img")){const src=im.getAttribute("src");if(src==="logo-tutti-frutti.svg")im.src="logo-tutti-frutti-ru.svg";else if(src==="logo-palabra-secreta.svg")im.src="logo-palabra-secreta-ru.svg";}
    for(const sm of juegos.querySelectorAll("small")){sm.style.overflowWrap="normal";sm.style.wordBreak="keep-all";sm.style.fontSize=".6rem";sm.style.letterSpacing="-.01em";if(sm.textContent.trim()==="Tutti Frutti")sm.textContent="Тутти Фрутти";}}
  if(!on())return;
  const tele=v.querySelector(".pv-tele");if(tele)tele.textContent="📺 На ТВ · 🌐 Онлайн · 👥 С друзьями";
  const em=v.querySelector(".pv-empeza");if(em)em.textContent="Создай игрока и начни играть 👇";
}
let obs=null;
function activarMonedasRu(){
 const el=document.getElementById("setupMonedas");if(!el||el.dataset.ruCoinInfo)return;
 el.dataset.ruCoinInfo="1";el.setAttribute("role","button");el.tabIndex=0;el.style.cursor="pointer";
 el.setAttribute("aria-label",L("Монеты мини-игр. Нажми, чтобы узнать, для чего они нужны.","Mini-game coins. Tap to learn what they are for."));
 const abrir=()=>{if(!egg())return;let dlg=document.getElementById("ruCoinInfoDialog");if(!dlg){dlg=document.createElement("dialog");dlg.id="ruCoinInfoDialog";dlg.style.cssText="width:min(88vw,360px);box-sizing:border-box;border:1px solid #f5b301;border-radius:20px;padding:24px;background:#2a1940;color:#f6efe2;text-align:center;font:inherit;z-index:2147483647";dlg.innerHTML='<h2 style="color:#f5b301;margin:0 0 12px">'+L("🪙 Монеты мини-игр","🪙 Mini-game coins")+'</h2><p style="line-height:1.5;margin:0 0 18px">'+L("Используй эти монеты в мини-играх из раздела «Все игры», чтобы пополнять энергию ⚡ и продолжать играть.","Use these coins in the mini-games from «More games» to refill energy ⚡ and keep playing.")+'</p><button type="button" style="width:100%;border:0;border-radius:12px;background:#f5b301;color:#160b24;padding:12px;font:700 16px system-ui">'+L("Понятно","Got it")+'</button>';dlg.querySelector("button").onclick=()=>dlg.close();dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close();});document.body.appendChild(dlg);}if(!dlg.open)dlg.showModal();};
 el.addEventListener("click",abrir);el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();abrir();}});
}
/* «Войти по коду» en ruso (Gonzalo, 11/12/2026): entrar a la sala de cualquier juego que les pasen.
   Escriben el código, eligen el juego y se abre con el mismo link de invitación de siempre. */
const RU_SALAS=[["tutti-frutti","tutti"],["ahorcado-rioplatense","ahorcado"],["palabra-secreta","palabra"],["rosco-rioplatense","rosco"],["silabario-rioplatense","silabario"],["sopa-fugaz","sopa"],["frases-en-giro","frases"],["memoria-en-giro","memoria"],["rueda-de-letras","rueda"],["linea-tiempo","linea"],["cien-rioplatenses","cien"],["batalla-naval-bano","pee"]];
function ruEntrarCodigo(){
  let dlg=document.getElementById("ruSalaDialog");
  if(!dlg){dlg=document.createElement("dialog");dlg.id="ruSalaDialog";
    dlg.style.cssText="position:fixed;inset:0;margin:auto;height:fit-content;width:min(92vw,400px);max-height:88dvh;box-sizing:border-box;border:1px solid rgba(255,255,255,.18);border-radius:20px;padding:20px;background:#2a1940;color:#f6efe2;font:inherit;z-index:2147483647";
    dlg.innerHTML='<h2 style="color:#ffc928;margin:0 0 6px;text-align:center">'+L("🎟️ Войти по коду","🎟️ Join with code")+'</h2><p style="margin:0 0 12px;text-align:center;opacity:.85;line-height:1.35">'+L("Введи код комнаты, который тебе прислали, и выбери игру.","Enter the room code you were sent and choose the game.")+'</p>'
      +'<input id="ruSalaCodigo" maxlength="4" autocomplete="off" autocapitalize="characters" placeholder="'+L("Код: ABCD","Code: ABCD")+'" style="width:100%;box-sizing:border-box;text-align:center;font:800 1.6rem system-ui;letter-spacing:.3em;text-transform:uppercase;padding:10px;border-radius:12px;border:1px solid rgba(255,255,255,.25);background:#160b24;color:#fff">'
      +'<p id="ruSalaAviso" style="min-height:1.2em;margin:6px 0;color:#ff8a8a;text-align:center;font-size:.85rem"></p><div id="ruSalaJuegos" style="display:flex;flex-direction:column;gap:8px;max-height:46dvh;overflow-y:auto"></div>'
      +'<button type="button" id="ruSalaCerrar" style="width:100%;margin-top:12px;border:1px solid rgba(255,255,255,.2);border-radius:12px;background:transparent;color:inherit;padding:12px;font:700 1rem system-ui">'+L("Закрыть","Close")+'</button>';
    document.body.appendChild(dlg);
    dlg.querySelector("#ruSalaCerrar").onclick=()=>dlg.close();dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close();});}
  const ext=window.EXTENSIONES||[],cont=dlg.querySelector("#ruSalaJuegos"),inp=dlg.querySelector("#ruSalaCodigo"),aviso=dlg.querySelector("#ruSalaAviso");
  cont.replaceChildren();aviso.textContent="";inp.value="";
  for(const [id,clave] of RU_SALAS){const x=ext.find(e=>e.id===id&&e.estado==="disponible"&&(typeof window.extensionVisible!=="function"||window.extensionVisible(e)));if(!x)continue;
    const b=document.createElement("button");b.type="button";
    b.style.cssText="display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:8px 12px;color:inherit;font:700 1rem system-ui;cursor:pointer";
    b.innerHTML='<img alt="" style="width:38px;height:38px;object-fit:contain;flex:none;border-radius:9px"><span></span>';
    b.querySelector("img").src=x.icono||"assets/logo.webp";const nom=on()?(x.nombre==="Tutti Frutti"?"Тутти Фрутти":(window.gyaRu?.(x.nombre,true)||x.nombre)):(window.gyaEsAEn?.(x.nombre)||x.nombre);b.querySelector("span").textContent=nom;
    b.onclick=()=>{const cod=inp.value.trim().toUpperCase();if(!/^[A-HJ-NP-Z2-9]{4}$/.test(cod)){aviso.textContent=L("Код — это 4 символа, как тебе прислали.","The code has 4 characters, as you were sent.");inp.focus();return;}
      const u=new URL(location.origin+location.pathname);u.searchParams.set("lang",on()?"ru":"en");
      if(clave==="tutti")u.searchParams.set("tutti",cod);else{u.searchParams.set("duelo",clave);u.searchParams.set("sala",cod);}
      location.href=u.toString();};
    cont.appendChild(b);}
  document.getElementById("capaJugarOnlineMenu")?.classList.remove("ver");
  if(!dlg.open)dlg.showModal();setTimeout(()=>inp.focus(),50);
}
document.addEventListener("click",e=>{if(egg()&&e.target.closest?.("#bMenuEntrarCodigo")){e.stopImmediatePropagation();e.preventDefault();ruEntrarCodigo();}},true);
function activar(){
  document.documentElement.lang="ru";paintPrincipal();paintVitrina();activarMonedasRu();
  const ids=["setup","capaModoOnline","capaJugarOnlineMenu","capaSalaTVMenu","lobby","tvLobby","pantPerfil","capaRecuperar","capaTraer","capaMas","logroToast","capaSocial","capaAmigos","capaComunidadSocial","capaContacto","capaInvJuego","capaInvitacion","capaRanking","capaTienda","capaSeccionTienda","capaSinVidas","confirmCompra","capaLogros","capaRecords","capaObjetivos","capaNovedades","modalPackItem","gyaLigaDialog","modalPackRecibido","capaActualizar","cuentaCapa","capaChat","capaBienvenidaTV","capaRuleta","logroToast","xGlobalCerrar","capaBienvenida"];
  const opt={subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["placeholder","title","aria-label","alt"]};
  if(!obs){obs=new MutationObserver(ms=>{for(const m of ms){if(m.type==="childList"){for(const n of m.addedNodes)walk(n);}else walk(m.target);}});
    const bind=root=>{if(root){walk(root);obs.observe(root,opt);}};
    ids.forEach(id=>bind(document.getElementById(id)));
    new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&ids.includes(n.id))bind(n);}).observe(document.body,{childList:true});
  }
  pintarChip();
}
function activarEgg(){
  if(!enEgg())return;
  document.documentElement.classList.add("gya-egg");paintPrincipal();paintVitrina();activarMonedasRu();
  const set=(id,html)=>{const e=document.getElementById(id);if(e&&e.dataset.enEgg!=="1"){e.innerHTML=html;e.dataset.enEgg="1";}};
  set("ruShopIntro","Mini-game coins · a separate balance from «Catch an Egg!».<br>⚡ 400 coins = 3 energy when it runs out in the chosen mini-game.<br>🎬 Watch an ad to get 1 energy, if an ad is available.");
  set("ruShopEnergy","⚡ Choose a mini-game and refill energy");
  const intro=document.getElementById("socialRuIntro");if(intro){const h=intro.querySelector("h2"),p=intro.querySelector("p");if(h)h.textContent="Girá y Adiviná Community";if(p)p.textContent="Find friends and play together!";}
}
window.GyaEggActivar=activarEgg;
function pintarChip(){
  const ru=on();
  document.querySelectorAll("#idiomasChip [data-idioma],#perfilIdiomas [data-perfil-idioma]").forEach(b=>{
    const id=b.dataset.idioma||b.dataset.perfilIdioma,active=ru?id==="ru":id===(window.GYA_IDIOMA||"es");
    b.classList.toggle(b.dataset.idioma?"activo":"elegido",active);b.setAttribute("aria-pressed",String(active));
  });
  if(ru){const l=document.getElementById("bIdiomaTxt");if(l&&l.textContent!=="Язык: Русский")l.textContent="Язык: Русский";}
}
function boot(){
  const chip=document.getElementById("idiomasChip"),profile=document.getElementById("perfilIdiomas");
  for(const [host,attr] of [[chip,"idioma"],[profile,"perfilIdioma"]]){
    if(host&&!Array.from(host.querySelectorAll("button")).some(b=>b.dataset[attr]==="ru")){
      const b=document.createElement("button");b.type="button";b.dataset[attr]="ru";b.setAttribute("aria-label","Русский");b.textContent="🇷🇺";if(host===profile)b.className="perfil-pais-btn";host.appendChild(b);
    }
  }
  document.addEventListener("click",ev=>{
    const b=ev.target.closest?.("#idiomasChip [data-idioma],#perfilIdiomas [data-perfil-idioma]");
    if(!b)return;
    const id=b.dataset.idioma||b.dataset.perfilIdioma;
    if(id==="ru"||on()){ev.preventDefault();ev.stopImmediatePropagation();select(id);}
  },true);
  
  if(on()){document.documentElement.classList.add("gya-egg");activar();}else{pintarChip();activarEgg();setTimeout(activarEgg,1500);}
}
let eraEgg=null;
document.addEventListener("gya-idioma",()=>{if(on())document.documentElement.lang="ru";setTimeout(pintarChip,0);
  if(on())return;
  if(enEgg()){window.gyaEnAgregar?.(EN_EGG);setTimeout(activarEgg,0);eraEgg=true;return;}
  /* De inglés a español: la plataforma vuelve a la rueda; se recarga salvo en pleno alta del perfil. */
  if(document.documentElement.classList.contains("gya-egg")){const perfilAbierto=(()=>{const pp=document.getElementById("pantPerfil");return pp&&getComputedStyle(pp).display!=="none";})();
    if(!perfilAbierto){const u=new URL(location.href);if(u.searchParams.get("lang")==="en")u.searchParams.delete("lang");location.replace(u.href);}}
});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();
