import { i as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as RefreshCw, c as FileText, d as ArrowLeft, i as Send, l as Clock3, o as Plus, r as Sparkles, s as LoaderCircle, t as Zap, u as Check } from "../_libs/lucide-react.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "../_libs/radix-ui__react-tabs.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-VT5Fo7Xu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var INITIAL_STATS = {
	aiClosed: 21,
	resolved: 25,
	savedMin: 1092,
	avg: 4
};
function formatSaved(total) {
	return `${Math.floor(total / 60)} ч ${total % 60} мин`;
}
function formatAvg(sec) {
	const rounded = Math.round(sec * 10) / 10;
	if (Number.isInteger(rounded)) return `${rounded} сек`;
	return `${rounded.toFixed(1).replace(".", ",")} сек`;
}
function initials(name) {
	const parts = name.split(" ").filter(Boolean);
	return `${parts[0]?.[0] ?? ""}${parts[1]?.[0] ?? ""}`;
}
function avatarTone(name) {
	return [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 2 === 0 ? "bg-emerald/15 text-emerald" : "bg-violet/15 text-violet";
}
function sourcesLabel(n) {
	const m10 = n % 10;
	const m100 = n % 100;
	if (m10 === 1 && m100 !== 11) return `${n} источник`;
	if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return `${n} источника`;
	return `${n} источников`;
}
function cloneTicket(template, n) {
	return {
		...template,
		id: `${template.id}-${n}`,
		createdLabel: "только что",
		status: "processing",
		agentStep: 0,
		draftIndex: 0,
		customer: { ...template.customer },
		drafts: [...template.drafts],
		messages: template.messages.map((message) => ({
			...message,
			id: `${message.id}-${n}`
		})),
		sources: template.sources.map((source) => ({ ...source }))
	};
}
var TICKETS = [
	{
		id: "t-pay",
		subject: "Не прошла оплата картой",
		status: "ai-ready",
		readyStatus: "ai-ready",
		createdLabel: "2 мин",
		channel: "Почта",
		agentStep: 3,
		draftIndex: 0,
		customer: {
			name: "Анна Соколова",
			email: "anna@northwind.io",
			company: "Northwind",
			plan: "Pro",
			subscription: "Льготный период",
			lastPayment: "Отклонён",
			lastPaymentAt: "14 дек, 09:14",
			accountId: "acc_8f21",
			note: "Отказ банка do not honor. Льгота до 17 дек, 18:00 МСК."
		},
		messages: [{
			id: "t-pay-1",
			role: "customer",
			author: "Анна Соколова",
			time: "14:02",
			text: "Здравствуйте! Сегодня банк отклонил оплату Pro — «do not honor». Карта та же, что в октябре. Доступ пока есть, но боюсь, что workspace закроют."
		}, {
			id: "t-pay-2",
			role: "customer",
			author: "Анна Соколова",
			time: "14:06",
			text: "В биллинге висит «Платёж отклонён». Можно повторить списание или привязать другую карту, чтобы не было второго списания с первой?"
		}],
		drafts: ["Анна, здравствуйте.\n\nПлатёж за Pro от 14 декабря банк отклонил с кодом do not honor. Подписка не снята: льготный доступ действует до 17 декабря, 18:00 МСК.\n\nАвтоповтор после отказа мы не запускаем — второго списания не будет. Откройте «Оплата → Способы оплаты», привяжите карту и нажмите «Повторить платёж».\n\nЕсли кнопки нет, напишите: проверю, есть ли у вас роль биллинг-админа в Northwind.", "Анна, платёж не прошёл — подписка ещё жива.\n\nОтказ от 14 декабря (do not honor) не отменяет Pro. Льгота держит доступ до 17 декабря, 18:00 МСК, и мы не списываем второй раз сами.\n\nПривяжите карту в «Оплата → Способы оплаты» и нажмите «Повторить платёж». Напишите, если кнопки нет: у Northwind её видит только биллинг-админ."],
		sources: [
			{
				id: "kb-grace",
				title: "Льготный период после отказа",
				path: "docs.nimbus.io/billing/grace-period",
				excerpt: "После отказа банка подписка остаётся активной 72 часа. Для платежа от 14 декабря льгота заканчивается 17 декабря в 18:00 МСК.",
				body: "Если банк отклонил продление, Nimbus не отключает workspace сразу. Льготный период — 72 часа с момента отказа. В этом обращении отказ зафиксирован 14 декабря, 09:14, значит доступ сохраняется до 17 декабря, 18:00 МСК.\n\nВ льготе работают проекты, API и участники. Сменить тариф и купить места нельзя, пока платёж не станет успешным.\n\nСтатус в кабинете на это время: «Льготный период», последний платёж — «Отклонён»."
			},
			{
				id: "kb-retry",
				title: "Повторное списание",
				path: "docs.nimbus.io/billing/retry",
				excerpt: "После кода do not honor автоматический повтор не запускается. Клиент сам нажимает «Повторить платёж» — так исключается двойное списание.",
				body: "Коды do not honor, pickup card и insufficient funds не ставятся в автоповтор.\n\nПовтор делает только человек с ролью владельца или биллинг-админа: «Оплата → Способы оплаты → Повторить платёж». Кнопка создаёт новую попытку и не проводит отклонённую ещё раз.\n\nЕсли в истории один отказ, второго списания нет."
			},
			{
				id: "kb-role",
				title: "Кто меняет способ оплаты",
				path: "docs.nimbus.io/roles/billing-admin",
				excerpt: "Карту и повтор платежа видят владелец и биллинг-админ. Роль «Участник» кнопки не видит.",
				body: "Способ оплаты меняют роли «Владелец» и «Биллинг-админ». Остальные роли видят статус подписки, но не карту и не кнопку повтора.\n\nЕсли кнопки нет, поддержка проверяет роль на аккаунте и просит владельца выдать биллинг-админа — сама поддержка карту не привязывает."
			}
		]
	},
	{
		id: "t-hook",
		subject: "Как настроить вебхук?",
		status: "ai-ready",
		readyStatus: "ai-ready",
		createdLabel: "11 мин",
		channel: "Чат",
		agentStep: 3,
		draftIndex: 0,
		customer: {
			name: "Михаил Орлов",
			email: "m.orlov@pixelgrid.dev",
			company: "Pixelgrid",
			plan: "Pro",
			subscription: "Активна",
			lastPayment: "Успешно",
			lastPaymentAt: "1 дек, 10:02",
			accountId: "acc_11c4",
			note: "Подписка оплачена. Вебхуки доступны на тарифе Pro."
		},
		messages: [{
			id: "t-hook-1",
			role: "customer",
			author: "Михаил Орлов",
			time: "13:48",
			text: "Нужно слать invoice.paid и subscription.updated на https://hooks.pixelgrid.dev/lumen. В документации видел подпись HMAC, но не понял, в каком заголовке секрет и откуда его брать — из «Разработчики» или из ключа воркспейса?"
		}],
		drafts: ["Михаил, здравствуйте.\n\nОба события доступны на вашем Pro. Секрет подписи берётся не из API-ключа воркспейса, а в «Разработчики → Вебхуки → Signing secret».\n\nПодпись приходит в заголовке X-Nimbus-Signature в виде t=<unix>,v1=<hex>. Это HMAC-SHA256 от строки «timestamp.сырое тело», ключ — signing secret.\n\nЭндпоинт должен быть HTTPS и ответить 2xx за 5 секунд. Иначе будет до 8 попыток в течение 24 часов. Отклоняйте запросы, если timestamp старше 5 минут.", "Михаил, коротко по вебхуку.\n\ninvoice.paid и subscription.updated на Pro отдаются. Секрет — в «Разработчики → Вебхуки», это не API-ключ воркспейса.\n\nЗаголовок: X-Nimbus-Signature. Значение: t=время,v1=HMAC-SHA256(secret, «время.тело»). Ответ 2xx нужен за 5 секунд, дальше 8 повторов за сутки. Проверяйте, что t не старше 5 минут."],
		sources: [{
			id: "kb-sign",
			title: "Подпись вебхука",
			path: "docs.nimbus.io/developers/webhooks#signature",
			excerpt: "Заголовок X-Nimbus-Signature. Формат t=<unix>,v1=<hex>. HMAC-SHA256 от «timestamp.rawBody», ключ — Signing secret из раздела вебхуков.",
			body: "Каждый вебхук подписан. Заголовок X-Nimbus-Signature выглядит так: t=1710000000,v1=hex.\n\nСтрока для подписи: timestamp, точка, сырое тело запроса без перекодирования. Алгоритм HMAC-SHA256, ключ — Signing secret.\n\nСекрет создаётся в «Разработчики → Вебхуки». API-ключ воркспейса для проверки подписи не используется. Запросы с timestamp старше 5 минут нужно отклонять."
		}, {
			id: "kb-events",
			title: "События и повторы",
			path: "docs.nimbus.io/developers/webhooks#retries",
			excerpt: "invoice.paid и subscription.updated доступны с тарифа Pro. HTTPS, ответ 2xx за 5 секунд, иначе 8 попыток за 24 часа.",
			body: "На Free вебхуков нет. На Pro и выше можно подписаться на invoice.paid и subscription.updated.\n\nПриёмник — только HTTPS. Успех: любой код 2xx быстрее 5 секунд. Иначе Nimbus повторяет доставку 8 раз в течение 24 часов с увеличивающейся паузой.\n\nТело повтора то же, подпись новая, потому что меняется timestamp."
		}]
	},
	{
		id: "t-403",
		subject: "Ошибка 403 при экспорте отчёта",
		status: "needs-review",
		readyStatus: "needs-review",
		createdLabel: "26 мин",
		channel: "Почта",
		agentStep: 3,
		draftIndex: 0,
		customer: {
			name: "Елена Ким",
			email: "elena.kim@harbor.legal",
			company: "Harbor Legal",
			plan: "Pro",
			subscription: "Активна",
			lastPayment: "Успешно",
			lastPaymentAt: "28 ноя, 16:40",
			accountId: "acc_77ae",
			note: "Роль «Аналитик». Право reports.export выключено, DLP на выгрузку контактов включён."
		},
		messages: [{
			id: "t-403-1",
			role: "customer",
			author: "Елена Ким",
			time: "13:33",
			text: "При экспорте отчёта «Выручка по клиентам» за Q4 в CSV получаю 403 export_forbidden. У коллеги с той же ролью «Аналитик» выгрузка проходит. Аккаунт elena.kim@harbor.legal."
		}],
		drafts: ["Елена, здравствуйте.\n\nКод export_forbidden значит, что роль «Аналитик» есть, а отдельное право reports.export — нет. На аккаунте Harbor Legal оно выключено, плюс включён DLP «запрет выгрузки контактов». Отчёт «Выручка по клиентам» содержит email, поэтому CSV режется именно им.\n\nВключить право или снять DLP может только владелец воркспейса — поддержка этот тумблер не переключает. Пока можно выгрузить «Выручка без контактов»: в нём нет персональных полей, и 403 на него не действует.\n\nНастройки коллеги из этого тикета не видны, сравнивать флаги нужно владельцу в «Участники».", "Елена, 403 здесь не из-за роли целиком.\n\nexport_forbidden = снято право reports.export. У вас оно выключено, и DLP блокирует отчёты с контактами. «Выручка по клиентам» как раз с email клиентов.\n\nПопросите владельца Harbor Legal включить reports.export или временно снять DLP. Без этого поддержка выгрузку не откроет. Обходной отчёт — «Выручка без контактов»."],
		sources: [{
			id: "kb-export",
			title: "Право reports.export",
			path: "docs.nimbus.io/analytics/export-permissions",
			excerpt: "403 export_forbidden ставится, когда у роли нет права reports.export. Роль «Аналитик» может быть без этого права.",
			body: "Экспорт CSV разрешают роли владельца, админа и точечное право reports.export.\n\nРоль «Аналитик» это право включает по умолчанию, но его можно снять у конкретного человека. Тогда интерфейс роли тот же, а выгрузка отвечает 403 export_forbidden.\n\nПоддержка видит флаг на авторе тикета и не меняет его. Включает владелец: «Участники → права → Экспорт отчётов»."
		}, {
			id: "kb-dlp",
			title: "DLP и отчёт без контактов",
			path: "docs.nimbus.io/security/dlp-export",
			excerpt: "DLP «запрет выгрузки контактов» режет отчёты с email. Агрегат «Выручка без контактов» выгружается и при включённом DLP.",
			body: "Если в воркспейсе включён DLP «запрет выгрузки контактов», любой отчёт с email или телефоном клиента возвращает export_forbidden — даже при наличии reports.export.\n\nОтчёт «Выручка без контактов» (revenue_summary_agg) персональных полей не содержит и выгружается при активном DLP.\n\nСнять DLP может только владелец. Это отмечено как действие, которое агент не выполняет сам."
		}]
	},
	{
		id: "t-refund",
		subject: "Спорный возврат средств за годовой тариф",
		status: "needs-review",
		readyStatus: "needs-review",
		createdLabel: "1 ч",
		channel: "Почта",
		agentStep: 3,
		draftIndex: 0,
		customer: {
			name: "Дмитрий Волков",
			email: "d.volkov@orbitpay.com",
			company: "Orbit Pay",
			plan: "Pro",
			subscription: "Отменена",
			lastPayment: "Возврат запрошен",
			lastPaymentAt: "2 ноя, 11:20",
			accountId: "acc_90bb",
			note: "Годовой Pro 28 800 ₽ от 2 ноября. Обращение на 18-й день, 20 ноября."
		},
		messages: [{
			id: "t-refund-1",
			role: "customer",
			author: "Дмитрий Волков",
			time: "12:51",
			text: "Оплатил годовой Pro 2 ноября на 28 800 ₽. Через 18 дней, 20 ноября, попросил отмену. Мне сказали, что вернут только неиспользованные месяцы, хотя я видел 30 дней полного возврата. Прошу вернуть сумму целиком."
		}],
		drafts: ["Дмитрий, здравствуйте.\n\nОплата годового Pro 28 800 ₽ прошла 2 ноября, обращение — 20 ноября, это 18-й день. В оферте, раздел 4.2, полный возврат даётся 14 календарных дней, не 30. Окна в 30 дней в базе знаний нет.\n\nДальше возвращаются только полные неиспользованные месяцы по уплаченной цене 2 400 ₽. Текущий месяц (ноябрь) не возвращается. Остаётся 11 месяцев: 26 400 ₽.\n\nЧерновик на полную сумму отправлять нельзя — расхождение с офертой. Если подтверждаете пропорцию, напишите, и я зафиксирую 26 400 ₽.", "Дмитрий, сверил даты с офертой.\n\n2 ноября — оплата 28 800 ₽, 20 ноября — запрос. Полный возврат только до 16 ноября включительно (14 дней, раздел 4.2). Тридцати дней в условиях нет.\n\nРасчёт по базе: 11 полных месяцев × 2 400 ₽ = 26 400 ₽, ноябрь не возвращается. Итог должен подтвердить оператор: спор по сумме агент сам не закрывает."],
		sources: [{
			id: "kb-refund",
			title: "Возврат годового тарифа",
			path: "docs.nimbus.io/billing/refunds#annual",
			excerpt: "Полный возврат — 14 календарных дней с оплаты. Далее только полные неиспользованные месяцы по фактически уплаченной цене. Текущий месяц не возвращается.",
			body: "Раздел 4.2 оферты. Годовой тариф: 100% суммы в течение 14 календарных дней с даты успешной оплаты, считая день оплаты первым.\n\nС 15-го дня возвращаются неиспользованные полные месяцы. Цена месяца — уплаченная годовая сумма, делённая на 12. Текущий месяц не возвращается. Отдельного окна в 30 дней нет.\n\nДля оплаты 28 800 ₽ от 2 ноября месяц стоит 2 400 ₽. На 20 ноября ноябрь уже текущий, полных месяцев впереди 11, сумма пропорции — 26 400 ₽."
		}, {
			id: "kb-dispute",
			title: "Когда спор эскалируют",
			path: "docs.nimbus.io/support/billing-disputes",
			excerpt: "Если клиент просит сумму, которой нет в оферте, агент готовит расчёт и передаёт тикет человеку. Сам возврат не проводит.",
			body: "Агент может процитировать раздел 4.2 и показать арифметику. Он не обещает полный возврат вне 14 дней и не нажимает возврат в биллинге.\n\nЛюбое расхождение «клиент уверен, что видел другие сроки» остаётся на операторе: нужно сверить, не было ли индивидуального допсоглашения. В карточке Orbit Pay допсоглашения нет — это тоже пишет человек в ответе, если проверил договор отдельно."
		}]
	},
	{
		id: "t-2fa",
		subject: "Не приходит код подтверждения входа",
		status: "closed",
		readyStatus: "closed",
		createdLabel: "3 ч",
		channel: "Чат",
		agentStep: 3,
		draftIndex: 0,
		customer: {
			name: "София Лебедева",
			email: "sofia@ateliernorth.co",
			company: "Atelier North",
			plan: "Pro",
			subscription: "Активна",
			lastPayment: "Успешно",
			lastPaymentAt: "9 дек, 08:11",
			accountId: "acc_33d0",
			note: "Вход по паролю, не SSO. Письма с кодом уходят с no-reply@nimbus.io."
		},
		messages: [{
			id: "t-2fa-1",
			role: "customer",
			author: "София Лебедева",
			time: "10:14",
			text: "Не приходит письмо с кодом для входа. Спам уже смотрела, ящик sofia@ateliernorth.co. Без кода не пускает даже в настройки."
		}, {
			id: "t-2fa-2",
			role: "agent",
			author: "Grok Agent",
			time: "10:14",
			fromGrok: true,
			text: "София, код уходит с no-reply@nimbus.io и может идти до 3 минут — это не SSO, отдельный вход через провайдера у Atelier North не включён.\n\nПроверьте правила ящика на этот адрес. Если письма нет дольше 3 минут, войдите резервным кодом приложения: он создаётся в «Безопасность → Резервные коды» ещё до блокировки, либо попросите владельца сбросить фактор.\n\nПока фактор не сброшен, поддержка код за вас не выпустит."
		}],
		drafts: ["София, код уходит с no-reply@nimbus.io и может идти до 3 минут. SSO у Atelier North не включён, поэтому отдельного письма от провайдера не будет.\n\nЕсли за 3 минуты письма нет, используйте резервный код из «Безопасность → Резервные коды» или попросите владельца сбросить фактор. Поддержка сама код не выпускает.", "София, письмо с кодом — только с no-reply@nimbus.io, задержка до 3 минут. Спам и правила фильтра уже стоит проверить ещё раз именно по этому адресу.\n\nЗапасной путь — резервный код TOTP. Сбросить фактор может владелец воркспейса, не агент поддержки."],
		sources: [{
			id: "kb-2fa",
			title: "Коды входа по почте",
			path: "docs.nimbus.io/security/email-codes",
			excerpt: "Код отправляет no-reply@nimbus.io. Доставка до 3 минут. При включённом SSO почтовые коды не отправляются.",
			body: "Одноразовый код входа приходит только с no-reply@nimbus.io. Дольше 3 минут письмо не задерживается — если его нет, дело в фильтре или в том, что воркспейс на SSO.\n\nНа SSO Nimbus почтовый код не шлёт: вход идёт у провайдера. У Atelier North SSO выключен, значит письмо должно быть именно от no-reply."
		}, {
			id: "kb-backup",
			title: "Резервные коды",
			path: "docs.nimbus.io/security/backup-codes",
			excerpt: "Резервный код выпускается заранее в «Безопасность». Поддержка не генерирует код за клиента. Сброс фактора делает владелец.",
			body: "Резервные коды показываются один раз при включении второго фактора. Поддержка не видит их и не создаёт новые.\n\nЕсли кодов не осталось, владелец воркспейса сбрасывает фактор участника в «Участники → Безопасность». До сброса доступ в настройки у самого участника закрыт — это ожидаемо."
		}]
	}
];
var INCOMING = [
	{
		id: "t-sso",
		subject: "Пропали участники после включения SSO",
		status: "needs-review",
		readyStatus: "needs-review",
		createdLabel: "вчера",
		channel: "Почта",
		agentStep: 3,
		draftIndex: 0,
		customer: {
			name: "Илья Морозов",
			email: "ilya@northferry.com",
			company: "Northferry",
			plan: "Business",
			subscription: "Активна",
			lastPayment: "Успешно",
			lastPaymentAt: "3 дек, 12:00",
			accountId: "acc_52e1",
			note: "SSO enforced 15 минут назад. Группа IdP не замаплена на роль участника."
		},
		messages: [{
			id: "t-sso-1",
			role: "customer",
			author: "Илья Морозов",
			time: "сейчас",
			text: "Включили обязательный SSO, и через пятнадцать минут из воркспейса пропали четыре человека. Мы их не удаляли. Можно вернуть, не выключая SSO?"
		}],
		drafts: ["Илья, здравствуйте.\n\nПри обязательном SSO участники вне замапленной группы IdP не удаляются: через 15 минут статус становится «приостановлен». У Northferry группа на роль участника сейчас не замаплена, поэтому приостановка ожидаема.\n\nВернуть людей, не выключая SSO: «Безопасность → SSO → Группы» и привязать группу IdP к роли. Поддержка сама доступ не восстанавливает — это решение владельца, поэтому тикет на проверке.", "Илья, люди не удалены.\n\nОбязательный SSO за 15 минут приостанавливает тех, кого нет в замапленной группе. Группа у Northferry не привязана к роли. Привяжите её в «Безопасность → SSO → Группы» — доступ вернётся без выключения SSO.\n\nАгент приостановку сам не снимает, черновик нужно подтвердить."],
		sources: [{
			id: "kb-sso",
			title: "Обязательный SSO и доступ",
			path: "docs.nimbus.io/security/sso-enforcement",
			excerpt: "Через 15 минут после enforce участники вне замапленной группы получают статус «приостановлен». Учётные записи не удаляются.",
			body: "Enforce SSO не стирает участников. Кто не входит в группу IdP, сопоставленную с ролью Nimbus, приостанавливается через 15 минут.\n\nSCIM-депровижн — отдельный тумблер. Если выключен, записи остаются в списке со статусом «приостановлен».\n\nВернуть доступ: замапить группу, не отключая SSO. Снять приостановку вручную может только владелец."
		}, {
			id: "kb-map",
			title: "Маппинг групп",
			path: "docs.nimbus.io/security/group-mapping",
			excerpt: "Путь: «Безопасность → SSO → Группы». Без хотя бы одной группы на роль участника enforce приостановит всех, кроме владельца.",
			body: "Маппинг живёт в «Безопасность → SSO → Группы». Нужна минимум одна группа IdP на роль «Участник» или «Админ».\n\nВладелец не приостанавливается, даже если его нет в группе. Остальные — да, если маппинга нет.\n\nПоддержка группу за клиента не создаёт."
		}]
	},
	{
		id: "t-429",
		subject: "Ошибка 429 при ночном экспорте API",
		status: "ai-ready",
		readyStatus: "ai-ready",
		createdLabel: "вчера",
		channel: "Чат",
		agentStep: 3,
		draftIndex: 0,
		customer: {
			name: "Кира Белова",
			email: "kira@lumenmetrics.io",
			company: "Lumen Metrics",
			plan: "Pro",
			subscription: "Активна",
			lastPayment: "Успешно",
			lastPaymentAt: "11 дек, 19:04",
			accountId: "acc_64aa",
			note: "Лимит Pro: 100 запросов в минуту на /v1/reports."
		},
		messages: [{
			id: "t-429-1",
			role: "customer",
			author: "Кира Белова",
			time: "сейчас",
			text: "Ночной скрипт обходит /v1/reports по каждой строке и стабильно ловит 429 около 02:10. Нужно забирать весь день одним проходом. Что менять, не переходя на Business?"
		}],
		drafts: ["Кира, здравствуйте.\n\nНа Pro лимит /v1/reports — 100 запросов в минуту. Ночной обход по строке его превышает, поэтому 429 ожидаем. В ответе есть Retry-After — его и нужно ждать, а не слать сразу повтор.\n\nДля полного дня есть POST /v1/reports/bulk: один запрос вместо запроса на строку, заголовок Idempotency-Key обязателен. На Pro этого достаточно, Business (600 запросов в минуту) не требуется.", "Кира, 429 у вас из лимита Pro — 100 запросов в минуту на /v1/reports.\n\nНе ретрайте сразу: смотрите Retry-After. И замените построчный обход на POST /v1/reports/bulk с заголовком Idempotency-Key. Так день забирается одним вызовом, тариф менять не нужно."],
		sources: [{
			id: "kb-rate",
			title: "Лимиты /v1/reports",
			path: "docs.nimbus.io/api/rate-limits",
			excerpt: "Pro: 100 запросов в минуту. Business: 600. При превышении — 429 и заголовок Retry-After в секундах.",
			body: "Лимит считается на аккаунт, не на ключ. Pro — 100 запросов в минуту к /v1/reports, Business — 600.\n\nОтвет 429 всегда содержит Retry-After. Повтор раньше этого срока снова получит 429 и не сдвигает окно.\n\nНочной обход «запрос на строку» на Pro упирается в лимит, даже если днём тот же скрипт проходит."
		}, {
			id: "kb-bulk",
			title: "Пакетная выгрузка",
			path: "docs.nimbus.io/api/reports-bulk",
			excerpt: "POST /v1/reports/bulk забирает интервал одним запросом. Заголовок Idempotency-Key обязателен. Доступно на Pro.",
			body: "Вместо цикла по строкам: POST /v1/reports/bulk с телом from/to. Метод есть на Pro и выше.\n\nЗаголовок Idempotency-Key обязателен. Повтор с тем же ключом в течение 24 часов возвращает первый результат и не съедает лимит ещё раз.\n\nПереход на Business нужен только если и bulk-вызовов больше 100 в минуту."
		}]
	},
	{
		id: "t-owner",
		subject: "Как передать владение воркспейсом",
		status: "ai-ready",
		readyStatus: "ai-ready",
		createdLabel: "вчера",
		channel: "Почта",
		agentStep: 3,
		draftIndex: 0,
		customer: {
			name: "Павел Ершов",
			email: "p.ershov@fieldnote.app",
			company: "Fieldnote",
			plan: "Business",
			subscription: "Активна",
			lastPayment: "Успешно",
			lastPaymentAt: "5 дек, 09:30",
			accountId: "acc_18f0",
			note: "Текущий владелец — Павел. Получатель должен уже быть админом."
		},
		messages: [{
			id: "t-owner-1",
			role: "customer",
			author: "Павел Ершов",
			time: "сейчас",
			text: "Ухожу из Fieldnote. Нужно передать воркспейс коллеге на другой email. Она пока участник. Биллинг тоже должен переехать на неё. Подписка оплачена."
		}],
		drafts: ["Павел, здравствуйте.\n\nПередачу делает только текущий владелец, поддержка владельца не меняет. Путь: «Воркспейс → Передача владения».\n\nСначала повысьте коллегу до админа — участнику передать нельзя. Вместе с владением на новый email уезжает и биллинг-контакт. У Fieldnote подписка активна и последний платёж успешен, блокировки из-за льготного периода нет.", "Павел, перенос такой.\n\n1. «Участники» — роль коллеги с «Участник» на «Админ».\n2. «Воркспейс → Передача владения» — её email.\n\nБиллинг-контакт переедет вместе с владением. Кнопка доступна, потому что оплата в порядке: при льготном периоде или отмене передача закрыта. Сделать это за вас нельзя."],
		sources: [{
			id: "kb-transfer",
			title: "Передача владения",
			path: "docs.nimbus.io/workspace/transfer",
			excerpt: "Только текущий владелец. Получатель уже должен быть админом. Биллинг-контакт переносится вместе с владением.",
			body: "Пункт «Воркспейс → Передача владения» видит только текущий владелец.\n\nПолучатель обязан уже иметь роль «Админ». С роли «Участник» кнопка не сработает.\n\nEmail биллинга меняется на email нового владельца в той же операции. Поддержка не инициирует передачу и не откатывает её."
		}, {
			id: "kb-block",
			title: "Когда передача недоступна",
			path: "docs.nimbus.io/workspace/transfer#blocked",
			excerpt: "Передача закрыта в льготном периоде, при отменённой подписке и при отклонённом последнем платеже.",
			body: "Если подписка в льготе, отменена или последний платёж отклонён, передача владения скрыта — чтобы счёт не уехал на новый email до оплаты.\n\nУ оплаченной активной подписки запрета нет. Сначала закрывают долг, потом передают воркспейс."
		}]
	},
	{
		id: "t-blank",
		subject: "Белый экран дашборда после обновления",
		status: "ai-ready",
		readyStatus: "ai-ready",
		createdLabel: "вчера",
		channel: "Чат",
		agentStep: 3,
		draftIndex: 0,
		customer: {
			name: "Марина Чой",
			email: "marina@cedarstudio.kr",
			company: "Cedar Studio",
			plan: "Pro",
			subscription: "Активна",
			lastPayment: "Успешно",
			lastPaymentAt: "12 дек, 07:55",
			accountId: "acc_29c7",
			note: "Релиз 4.12. Исправление белого экрана — в 4.12.1, уже на проде."
		},
		messages: [{
			id: "t-blank-1",
			role: "customer",
			author: "Марина Чой",
			time: "сейчас",
			text: "После сегодняшнего обновления дашборд белый. Проекты по прямой ссылке открываются. Браузер Chrome, расширений много, в том числе блокировщик."
		}],
		drafts: ["Марина, здравствуйте.\n\nБелый дашборд на релизе 4.12 случался, если блокировщик резал скрипт /assets/app-*.js. Исправление уже в 4.12.1, оно на проде.\n\nОбновите страницу без кэша. Если экран всё ещё белый, отключите блокировщик для nimbus.io: прямые ссылки на проекты при этом как раз открываются, падает только сборка дашборда. Пришлите текст ошибки из консоли, если не пройдёт.", "Марина, это известный сбой 4.12, на 4.12.1 он закрыт.\n\nЖёстко обновите вкладку. Не помогло — блокировщик всё ещё режет /assets/app-*.js, исключите сайт. Проекты по прямой ссылке живут отдельно от оболочки дашборда, поэтому они и открываются. Нужен текст из консоли, только если после исключения экран белый."],
		sources: [{
			id: "kb-412",
			title: "Белый экран в 4.12",
			path: "docs.nimbus.io/status/4-12-1",
			excerpt: "В 4.12 дашборд оставался белым, если блокировщик не пускал /assets/app-*.js. Исправлено в 4.12.1, релиз уже на проде.",
			body: "Инцидент 4.12: оболочка дашборда не монтировалась, если не загружался бандл /assets/app-*.js. Страницы проектов по прямой ссылке этот бандл не используют, поэтому открывались.\n\nПатч 4.12.1 на проде. После него достаточно обновления без кэша.\n\nЕсли бандл по-прежнему блокируется расширением, симптом останется и на 4.12.1 — это уже не дефект релиза, а фильтр браузера."
		}, {
			id: "kb-ext",
			title: "Блокировщики и консоль",
			path: "docs.nimbus.io/help/blank-screen",
			excerpt: "Исключение nimbus.io в блокировщике снимает белый экран. Для эскалации нужен текст ошибки консоли, не скриншот пустой страницы.",
			body: "Добавьте nimbus.io в исключения блокировщика и обновите вкладку.\n\nЕсли экран белый после исключения и после 4.12.1, в тикет нужен текст ошибки из консоли браузера. Скриншот пустой страницы причину не показывает, и агент по нему дефект не заводит."
		}]
	}
];
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var press = "transition-transform duration-150 ease-out active:not-disabled:scale-[0.96]";
var STATUS = {
	processing: {
		label: "Агент работает",
		className: "border-emerald/30 bg-emerald/10 text-emerald"
	},
	"ai-ready": {
		label: "AI готов ответить",
		className: "border-emerald/30 bg-emerald/10 text-emerald"
	},
	"needs-review": {
		label: "Требует проверки человека",
		className: "border-violet/30 bg-violet/10 text-violet"
	},
	closed: {
		label: "Закрыто AI",
		className: "border-border bg-bg text-muted"
	}
};
var PIPELINE = [
	{
		title: "Поиск по базе знаний",
		tool: "kb.search"
	},
	{
		title: "Проверка статуса подписки",
		tool: "billing.getSubscription"
	},
	{
		title: "Генерация черновика",
		tool: "grok.draft"
	}
];
function LumenDesk() {
	const [tickets, setTickets] = (0, import_react.useState)(TICKETS);
	const [selectedId, setSelectedId] = (0, import_react.useState)(TICKETS[0]?.id ?? "");
	const [sideTab, setSideTab] = (0, import_react.useState)("sources");
	const [articleId, setArticleId] = (0, import_react.useState)(null);
	const [composer, setComposer] = (0, import_react.useState)("");
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [regen, setRegen] = (0, import_react.useState)(false);
	const [stats, setStats] = (0, import_react.useState)(INITIAL_STATS);
	const [bonus, setBonus] = (0, import_react.useState)(null);
	const [live, setLive] = (0, import_react.useState)("Очередь загружена");
	const seq = (0, import_react.useRef)(0);
	const timers = (0, import_react.useRef)([]);
	const regenTimer = (0, import_react.useRef)(null);
	const areaRef = (0, import_react.useRef)(null);
	const threadRef = (0, import_react.useRef)(null);
	const selected = tickets.find((ticket) => ticket.id === selectedId) ?? tickets[0];
	(0, import_react.useEffect)(() => {
		const timersRef = timers;
		const regenRef = regenTimer;
		return () => {
			timersRef.current.forEach((handle) => window.clearTimeout(handle));
			if (regenRef.current) window.clearTimeout(regenRef.current);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const node = threadRef.current;
		if (!node) return;
		node.scrollTop = node.scrollHeight;
	}, [
		selected?.id,
		selected?.messages.length,
		selected?.agentStep,
		regen,
		editing
	]);
	function remember(handle) {
		timers.current.push(handle);
	}
	function selectTicket(id) {
		setSelectedId(id);
		setComposer("");
		setEditing(false);
		setArticleId(null);
		setRegen(false);
		if (regenTimer.current) window.clearTimeout(regenTimer.current);
	}
	function armAgent(id) {
		[
			1,
			2,
			3
		].forEach((step, index) => {
			remember(window.setTimeout(() => {
				setTickets((prev) => prev.map((ticket) => ticket.id === id ? {
					...ticket,
					agentStep: step,
					status: step === 3 ? ticket.readyStatus : "processing"
				} : ticket));
				if (step === 3) setLive("Grok подготовил черновик по базе знаний");
			}, 800 * (index + 1)));
		});
	}
	function simulate() {
		seq.current += 1;
		const template = INCOMING[(seq.current - 1) % INCOMING.length];
		if (!template) return;
		const ticket = cloneTicket(template, seq.current);
		setTickets((prev) => [ticket, ...prev]);
		setSelectedId(ticket.id);
		setComposer("");
		setEditing(false);
		setArticleId(null);
		setSideTab("sources");
		setRegen(false);
		setLive(`Новый тикет: ${ticket.subject}. Агент ищет по базе.`);
		armAgent(ticket.id);
	}
	function publish(text, fromGrok, saved, fast) {
		if (!selected) return;
		const trimmed = text.trim();
		if (!trimmed || selected.status === "processing" || regen) return;
		const wasOpen = selected.status !== "closed";
		const message = {
			id: `out-${selected.id}-${selected.messages.length}`,
			role: "agent",
			author: fromGrok ? "Grok Agent" : "Вы",
			text: trimmed,
			time: "сейчас",
			fromGrok
		};
		setTickets((prev) => prev.map((ticket) => ticket.id === selected.id ? {
			...ticket,
			status: "closed",
			readyStatus: "closed",
			messages: [...ticket.messages, message]
		} : ticket));
		setComposer("");
		setEditing(false);
		if (wasOpen) {
			setStats((prev) => ({
				aiClosed: prev.aiClosed + (fromGrok ? 1 : 0),
				resolved: prev.resolved + 1,
				savedMin: prev.savedMin + saved,
				avg: fast ? (prev.avg * 9 + 2) / 10 : prev.avg
			}));
			setBonus(saved);
			remember(window.setTimeout(() => setBonus(null), 2200));
			setLive(fromGrok ? `Ответ отправлен. Тикет закрыт. Сэкономлено ${saved} мин.` : "Ответ оператора отправлен, тикет закрыт.");
		} else setLive("Дополнение отправлено в закрытый тикет.");
	}
	function sendAsIs() {
		if (!selected) return;
		publish(selected.drafts[selected.draftIndex] ?? selected.drafts[0] ?? "", true, 6, true);
	}
	function beginEdit() {
		if (!selected) return;
		const draft = selected.drafts[selected.draftIndex] ?? "";
		setComposer(draft);
		setEditing(true);
		window.requestAnimationFrame(() => areaRef.current?.focus());
	}
	function regenerate() {
		if (!selected || regen || selected.status === "processing" || selected.status === "closed") return;
		setRegen(true);
		setLive("Grok анализирует контекст...");
		if (regenTimer.current) window.clearTimeout(regenTimer.current);
		regenTimer.current = window.setTimeout(() => {
			setTickets((prev) => prev.map((ticket) => ticket.id === selected.id ? {
				...ticket,
				draftIndex: (ticket.draftIndex + 1) % ticket.drafts.length
			} : ticket));
			setRegen(false);
			setLive("Готова другая формулировка черновика");
		}, 1100);
	}
	function sendComposer() {
		if (!selected) return;
		const fromDraft = editing;
		publish(composer, fromDraft, fromDraft ? 4 : 1, false);
	}
	function openArticle(id) {
		setSideTab("sources");
		setArticleId(id);
	}
	const openCount = tickets.filter((ticket) => ticket.status !== "closed").length;
	const pct = Math.round(stats.aiClosed / stats.resolved * 100);
	const article = selected?.sources.find((source) => source.id === articleId) ?? null;
	const draft = selected ? selected.drafts[selected.draftIndex] ?? selected.drafts[0] ?? "" : "";
	const showDraft = Boolean(selected && selected.agentStep >= 3 && selected.status !== "closed" && selected.status !== "processing");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh flex-col overflow-hidden bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sr-only",
				"aria-live": "polite",
				children: live
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "shrink-0 border-b border-border bg-surface",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2 lg:px-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold tracking-tight",
								children: "Lumen Desk"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 rounded-full border border-border bg-bg px-2 py-0.5 text-xs text-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
									className: "size-3 text-emerald",
									"aria-hidden": "true"
								}), "Powered by Grok"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-faint",
							children: "Поддержка Nimbus"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex w-full flex-wrap items-center gap-2 lg:ml-auto lg:w-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Закрыто AI",
								value: `${pct}%`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Среднее время ответа",
								value: formatAvg(stats.avg)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Сэкономлено",
								value: formatSaved(stats.savedMin),
								hint: bonus ? `+${bonus} мин` : void 0
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": "simulate",
								onClick: simulate,
								className: cn(press, "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-fg px-3 text-sm font-medium text-bg sm:w-auto"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
									className: "size-4",
									"aria-hidden": "true"
								}), "Симулировать новый тикет"]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "desk-frame",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "desk-shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
							className: "flex min-h-0 min-w-0 flex-col overflow-hidden border-r border-border bg-surface",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 border-b border-border px-3 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-sm font-semibold",
									children: "Входящие"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-xs text-faint tabular-nums",
									children: openCount
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "min-h-0 flex-1 overflow-y-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: tickets.map((ticket) => {
									const active = ticket.id === selected?.id;
									const meta = STATUS[ticket.status];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": `ticket-${ticket.id}`,
										onClick: () => selectTicket(ticket.id),
										className: cn("flex w-full flex-col gap-1.5 border-b border-border px-3 py-3 text-left", active ? "bg-raised" : "hover:bg-raised/70"),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-start justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: cn("line-clamp-2 text-sm font-medium text-balance", active ? "text-fg" : "text-fg/90"),
													children: ticket.subject
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "shrink-0 text-xs text-faint tabular-nums",
													children: ticket.createdLabel
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs text-muted",
												children: [
													ticket.customer.name,
													" · ",
													ticket.channel
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: cn("inline-flex w-fit items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs", meta.className),
												children: [ticket.status === "processing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
													className: "size-3 animate-spin",
													"aria-hidden": "true"
												}) : null, meta.label]
											})
										]
									}) }, ticket.id);
								}) })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "flex min-h-0 min-w-0 flex-col overflow-hidden",
							children: selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex shrink-0 items-center gap-3 border-b border-border bg-surface px-3 py-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "min-w-0 truncate text-sm font-semibold",
											children: selected.subject
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "min-w-0 truncate text-xs text-muted",
											children: [
												selected.customer.name,
												" · ",
												selected.customer.company
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: selected.status })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									ref: threadRef,
									className: "min-h-[420px] flex-1 overflow-y-auto bg-bg px-4 py-3 lg:px-5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col gap-2.5",
										children: [
											selected.messages.map((message) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
												className: cn("rounded-lg border px-3 py-2.5", message.role === "agent" ? "border-border bg-surface" : "border-transparent bg-transparent"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
													className: "mb-1 flex items-center justify-between gap-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "flex items-center gap-1.5 text-xs font-medium text-muted",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
																name: message.role === "agent" ? "Grok" : message.author,
																small: true
															}),
															message.author,
															message.fromGrok ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-1 text-emerald",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
																	className: "size-3",
																	"aria-hidden": "true"
																}), "черновик Grok"]
															}) : null
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
														className: "text-xs text-faint tabular-nums",
														children: message.time
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm leading-relaxed whitespace-pre-wrap text-pretty text-fg",
													children: message.text
												})]
											}, message.id)),
											selected.status === "processing" || selected.agentStep < 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pipeline, { step: selected.agentStep }) : null,
											showDraft ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
												className: "relative overflow-hidden rounded-lg border border-violet/40 bg-surface",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "absolute inset-y-0 left-0 w-0.5 bg-emerald",
													"aria-hidden": "true"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "px-3 py-2 pl-3.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
															className: "mb-1 flex flex-wrap items-center gap-2",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
																	className: "size-4 text-emerald",
																	"aria-hidden": "true"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "text-sm font-medium",
																	children: "Сгенерировано Grok Agent"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "text-xs text-faint",
																	children: [
																		"вариант ",
																		selected.draftIndex + 1,
																		" из ",
																		selected.drafts.length
																	]
																})
															]
														}),
														selected.status === "needs-review" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mb-1.5 rounded-md border border-violet/30 bg-violet/10 px-2 py-1 text-xs text-violet",
															children: "Эскалация: в базе есть условие, которое агент не меняет сам. Проверьте черновик."
														}) : null,
														regen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "py-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "mb-2 text-sm text-fg",
																children: "Grok анализирует контекст..."
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "agent-bar h-1 rounded-full" })]
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-sm whitespace-pre-wrap text-pretty leading-relaxed",
															children: draft
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => openArticle(null),
															className: "mt-2 text-xs text-emerald underline-offset-2 hover:underline",
															children: [sourcesLabel(selected.sources.length), " · строго по базе знаний"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "mt-2 flex flex-wrap gap-1.5",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	"data-testid": "send-as-is",
																	disabled: regen,
																	onClick: sendAsIs,
																	className: cn(press, "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-emerald px-2.5 text-sm font-medium text-bg disabled:opacity-40 lg:min-h-9"),
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
																		className: "size-4",
																		"aria-hidden": "true"
																	}), "Отправить как есть"]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	"data-testid": "edit-draft",
																	disabled: regen,
																	onClick: beginEdit,
																	className: cn(press, "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border bg-raised px-2.5 text-sm text-fg disabled:opacity-40 lg:min-h-9"),
																	children: "Редактировать"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	"data-testid": "regenerate",
																	disabled: regen,
																	onClick: regenerate,
																	className: cn(press, "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-2.5 text-sm text-muted hover:bg-raised hover:text-fg disabled:opacity-40 lg:min-h-9"),
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
																		className: cn("size-4", regen && "animate-spin"),
																		"aria-hidden": "true"
																	}), "Перегенерировать"]
																})
															]
														})
													]
												})]
											}) : null,
											selected.status === "closed" && selected.agentStep >= 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "rounded-lg border border-border bg-surface px-3 py-2 text-xs text-muted",
												children: "Закрыто AI. Ответ уже в переписке. Новое сообщение уйдёт как дополнение и статистику не меняет."
											}) : null
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									className: "flex shrink-0 items-center gap-2 border-t border-border bg-surface px-3 py-1.5",
									onSubmit: (event) => {
										event.preventDefault();
										sendComposer();
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "sr-only",
											htmlFor: "composer",
											children: "Ответ клиенту"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											id: "composer",
											ref: areaRef,
											"data-testid": "composer",
											rows: 2,
											value: composer,
											disabled: selected.status === "processing",
											onChange: (event) => setComposer(event.target.value),
											onKeyDown: (event) => {
												if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
													event.preventDefault();
													sendComposer();
												}
											},
											placeholder: editing ? "Черновик в поле — поправьте строку" : selected.status === "processing" ? "Агент ещё собирает черновик…" : "Ответ клиенту",
											className: "h-12 max-h-15 min-h-12 w-full flex-1 resize-none rounded-lg border border-border bg-bg px-3 py-1 text-sm leading-5 text-fg outline-none placeholder:text-faint focus:border-emerald/70 disabled:opacity-50"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "submit",
											"data-testid": "send-composer",
											disabled: !composer.trim() || selected.status === "processing" || regen,
											className: cn(press, "inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg border border-border px-3 text-sm font-medium text-fg disabled:opacity-40"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
												className: "size-4",
												"aria-hidden": "true"
											}), editing ? "Отправить правку" : "Отправить"]
										})
									]
								})
							] }) : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
							className: "flex min-h-0 min-w-0 flex-col overflow-hidden border-l border-border bg-surface",
							children: selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
								value: sideTab,
								onValueChange: (value) => {
									setSideTab(value);
									setArticleId(null);
								},
								className: "flex min-h-0 flex-1 flex-col",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center border-b border-border",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
											className: "flex min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
												value: "sources",
												className: "min-h-11 flex-1 border-b-2 border-transparent text-sm text-muted data-[state=active]:border-emerald data-[state=active]:text-fg",
												children: "Источники (RAG)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
												value: "customer",
												className: "min-h-11 flex-1 border-b-2 border-transparent text-sm text-muted data-[state=active]:border-emerald data-[state=active]:text-fg",
												children: "Контекст клиента"
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
										value: "sources",
										className: "min-h-0 flex-1 overflow-y-auto outline-none",
										children: article ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Article, {
											doc: article,
											onBack: () => setArticleId(null)
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col gap-3 px-3 py-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-pretty text-faint",
												children: "Без выдуманных фактов — строго по базе знаний"
											}), selected.agentStep < 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "flex items-center gap-2 text-sm text-muted",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
													className: "size-4 animate-spin text-emerald",
													"aria-hidden": "true"
												}), "Ищем фрагменты в базе знаний…"]
											}) : selected.sources.map((source) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
												className: "rounded-lg border border-border bg-bg p-3",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
														className: "text-sm font-medium text-balance",
														children: source.title
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														"data-testid": `source-${source.id}`,
														onClick: () => openArticle(source.id),
														className: "mt-1 inline-flex items-center gap-1 text-left font-mono text-xs text-emerald underline-offset-2 hover:underline",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
															className: "size-3 shrink-0",
															"aria-hidden": "true"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "break-all",
															children: source.path
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-2 text-xs text-pretty text-muted",
														children: source.excerpt
													})
												]
											}, source.id))]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
										value: "customer",
										className: "min-h-0 flex-1 overflow-y-auto outline-none",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerPane, { ticket: selected })
									})
								]
							}) : null
						})
					]
				})
			})
		]
	});
}
function Mark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 32 32",
		className: "size-8 shrink-0",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "1",
				y: "1",
				width: "30",
				height: "30",
				rx: "8",
				className: "fill-bg stroke-border",
				strokeWidth: "1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M8 21.5 16 8.5l8 13",
				className: "stroke-emerald",
				fill: "none",
				strokeWidth: "1.75",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "16",
				cy: "21.5",
				r: "2.2",
				className: "fill-violet"
			})
		]
	});
}
function Stat({ label, value, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-w-0 rounded-lg border border-border bg-bg px-2 py-1",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-xs text-faint",
			children: [
				label,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "ml-1.5 font-medium text-fg tabular-nums",
					children: value
				}),
				hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "ml-1.5 font-medium text-emerald",
					children: hint
				}) : null
			]
		})
	});
}
function StatusPill({ status }) {
	const meta = STATUS[status];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex shrink-0 rounded-full border px-2 py-0.5 text-xs", meta.className),
		children: meta.label
	});
}
function Avatar({ name, small }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex shrink-0 items-center justify-center rounded-full font-medium", small ? "size-5 text-xs" : "size-8 text-xs", avatarTone(name)),
		"aria-hidden": "true",
		children: initials(name)
	});
}
function Pipeline({ step }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-lg border border-violet/40 bg-surface p-3",
		"aria-label": "Ход агента",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-2 flex items-center gap-2 text-sm font-medium",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
				className: "size-4 text-violet",
				"aria-hidden": "true"
			}), "Grok Agent"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "flex flex-col gap-2",
			children: PIPELINE.map((item, index) => {
				const done = step > index;
				const active = step === index;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: cn("flex items-start gap-3 rounded-lg border px-3 py-2", active ? "border-emerald/40 bg-emerald/5" : "border-border"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-0.5",
						children: done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
							className: "size-4 text-emerald",
							"aria-hidden": "true"
						}) : active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
							className: "size-4 animate-spin text-violet",
							"aria-hidden": "true"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block size-4 rounded-full border border-border" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-sm",
						children: item.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-mono text-xs text-faint",
						children: active && index === 2 ? "Grok анализирует контекст..." : item.tool
					})] })]
				}, item.tool);
			})
		})]
	});
}
function Article({ doc, onBack }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-3 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onBack,
				className: "inline-flex min-h-11 items-center gap-1 text-sm text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
					className: "size-4",
					"aria-hidden": "true"
				}), "Все источники"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-sm font-semibold text-balance",
				children: doc.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 font-mono text-xs break-all text-emerald",
				children: doc.path
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 rounded-md border border-emerald/30 bg-emerald/10 px-2 py-2 text-xs text-pretty text-fg",
				children: doc.excerpt
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm whitespace-pre-wrap text-pretty text-muted",
				children: doc.body
			})
		]
	});
}
function CustomerPane({ ticket }) {
	const customer = ticket.customer;
	const step = ticket.agentStep;
	const tools = [
		{
			name: "crm.getAccount",
			done: true,
			ms: "42 мс",
			result: `${customer.accountId} · ${customer.company}`
		},
		{
			name: "kb.search",
			done: step >= 1,
			ms: "88 мс",
			result: step >= 1 ? `${ticket.sources.length} фрагмента` : "выполняется…"
		},
		{
			name: "billing.getSubscription",
			done: step >= 2,
			ms: "61 мс",
			result: step >= 2 ? `${customer.plan} · ${customer.subscription}` : "ожидает"
		}
	];
	const facts = [
		["Тариф", customer.plan],
		["Статус подписки", customer.subscription],
		["Последний платёж", customer.lastPayment],
		["Дата платежа", customer.lastPaymentAt],
		["Аккаунт", customer.accountId]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3 px-3 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: customer.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-sm font-medium",
							children: customer.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-xs text-muted",
							children: customer.email
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-xs text-faint",
							children: customer.company
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "grid grid-cols-1 gap-2",
				children: facts.map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-border bg-bg px-2.5 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-faint",
						children: label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: cn("text-sm font-medium", value === "Успешно" || value === "Активна" ? "text-emerald" : "", value === "Отклонён" || value === "Льготный период" || value === "Возврат запрошен" ? "text-violet" : ""),
						children: step < 2 && (label === "Тариф" || label === "Статус подписки" || label === "Последний платёж" || label === "Дата платежа") ? "запрашиваем…" : value
					})]
				}, label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-pretty text-muted",
				children: step >= 2 ? customer.note : "Карточка биллинга ещё грузится."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-2 flex items-center gap-1.5 text-xs font-medium text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, {
					className: "size-3",
					"aria-hidden": "true"
				}), "Инструменты агента"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-1.5",
				children: tools.map((tool) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-lg border border-border bg-bg px-2.5 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center justify-between gap-2 font-mono text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: tool.name
						}), tool.done ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 text-emerald",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								className: "size-3",
								"aria-hidden": "true"
							}), tool.ms]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
							className: "size-3 animate-spin text-violet",
							"aria-hidden": "true"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-xs text-faint",
						children: tool.result
					})]
				}, tool.name))
			})] })
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LumenDesk, {});
}
//#endregion
export { Home as component };
