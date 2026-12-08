import type { ReactNode } from 'react'
import { TechSlide, techSteps, type TechSlideProps } from '../deck/TechSlide'
import { DetailSlide, detailSteps, Item, type DetailSlideProps } from '../deck/DetailSlide'
import { VerdictSlide, verdictSteps, type VerdictSlideProps } from '../deck/VerdictSlide'
import type { SlideDef } from '../deck/types'
import { Warn } from '../deck/ui'
import { ATTACKERS, DB_BASE } from './attackers'

export interface Layer {
  id: string
  name: string
  main: TechSlideProps
  detail: DetailSlideProps
  verdict: { tagline: string; keybox: [string, string]; farm: [string, string]; conclusion: ReactNode }
}

/** Main slide, detail slide and verdict slide of one additive layer, judged on top of Device Binding. */
function layerSlides(l: Layer, section: string): SlideDef[] {
  const v: VerdictSlideProps = {
    kicker: `${l.name} · итог`,
    title: <>Что добавляет <em>{l.name}</em></>,
    tagline: l.verdict.tagline,
    attackers: ATTACKERS,
    base: DB_BASE,
    verdicts: {
      ...Object.fromEntries(DB_BASE.ids.map((id) => [id, { status: 'closed' as const, why: '' }])),
      keybox: { status: 'partial', why: l.verdict.keybox[0], next: l.verdict.keybox[1] },
      farm: { status: 'partial', why: l.verdict.farm[0], next: l.verdict.farm[1] },
    },
    conclusion: l.verdict.conclusion,
  }
  return [
    { id: l.id, section, title: l.name, steps: techSteps(l.main), render: (s) => <TechSlide {...l.main} step={s} /> },
    { id: `${l.id}-detail`, section, title: `${l.name}: детали`, steps: detailSteps(l.detail), render: (s) => <DetailSlide {...l.detail} step={s} /> },
    { id: `${l.id}-verdict`, section, title: `${l.name}: итог`, steps: verdictSteps, render: (s) => <VerdictSlide {...v} step={s} /> },
  ]
}

export const runtime: Layer = {
  id: 'runtime',
  name: 'RASP',
  main: {
    kicker: 'RASP · Runtime Application Self-Protection',
    title: <>RASP: <em>самозащита в рантайме</em></>,
    tagline: 'Видит то, чего не видит аттестация',
    lanes: [
      { id: 'sdk', label: 'SDK', kind: 'app' },
      { id: 'ver', label: 'Qrator Verifier', kind: 'verifier' },
      { id: 'edge', label: 'Qrator Edge', kind: 'edge' },
    ],
    msgs: [
      { from: 'sdk', to: 'ver', label: 'RASP-сигналы', code: 'root · hooks · отладчик · эмулятор · целостность', tone: 'neutral' },
      { from: 'ver', to: 'sdk', label: 'токен с tier', tone: 'accent' },
      { from: 'sdk', to: 'edge', label: 'запрос + токен', tone: 'ok' },
      { from: 'edge', to: 'sdk', label: 'ответ по tier', tone: 'neutral' },
    ],
    points: [
      { label: 'Доказывает', text: 'В момент проверки нет видимых следов вмешательства' },
      { label: 'Не доказывает', text: 'Что следы не спрятали', tone: 'bad' },
      { label: 'Принцип', text: 'Решает сервер: локальную проверку убирают одним патчем', tone: 'ok' },
    ],
    cost: { level: 3, word: 'недели' },
    evidence: 'OWASP MASVS-RESILIENCE, каталоги RASP',
  },
  detail: {
    kicker: 'RASP · детали',
    title: <>RASP: <em>кто делает и как обходят</em></>,
    tagline: 'Гонка вооружений, ценна вместе с аттестацией',
    columns: [
      { label: 'Кто делает', items: [
        <Item lead="Guardsquare" sub="DexGuard, iXGuard, клиентов не называет" />,
        <Item lead="Promon" sub="SHIELD" ex="Raiffeisenbank CZ, MONETA Money Bank" />,
        <Item lead="Appdome" sub="без кода, в CI" ex="Banco Galicia" />,
        <Item lead="Talsec freeRASP" sub="открытый каталог проверок" />,
        <Item lead="Approov" sub="RASP-сигналы уходят в облако, решение в токене" />,
      ] },
      { label: 'Как обходят', color: 'var(--red)', items: [
        <Item lead="Скрытие root" sub="Shamiko, KernelSU, APatch" />,
        <Item lead="Скрытый Frida" sub="форки без артефактов, Zygisk-инъекция" />,
        <Item lead="Патч проверок в APK" sub="меняет подпись: ловит аттестация" />,
      ] },
      { label: 'Подход', color: 'var(--violet)', items: [
        <Item lead="Сигналы уходят на сервер" sub="решение принимает Verifier" />,
        <Item lead="Проверки меняются" sub="от сборки к сборке" />,
        <Item lead="Свежесть" sub="сигналы при каждом refresh" />,
        <Item lead={<>Замеров нет<Warn /></>} sub="эффективность RASP публично не измерена" />,
      ] },
    ],
    conclusion: 'Root-сценарий дорожает и остаётся открытым',
  },
  verdict: {
    tagline: 'Root-сценарий дорожает',
    keybox: ['часть средств скрытия root видна', 'сигналы устройства, аналитика'],
    farm: ['видит отладку и режим разработчика', 'аналитика, лимиты'],
    conclusion: 'Сужает root-сценарий, ферме почти не мешает',
  },
}

export const vm: Layer = {
  id: 'vm',
  name: 'Виртуализация кода + PoW',
  main: {
    kicker: 'Виртуализация кода + Proof-of-Work',
    title: <>Виртуализация кода + <em>Proof-of-Work</em></>,
    tagline: 'Разбор дороже атаки',
    lanes: [
      { id: 'sdk', label: 'SDK', kind: 'app' },
      { id: 'vm', label: 'VM в SDK', kind: 'tee' },
      { id: 'edge', label: 'Qrator Edge', kind: 'edge' },
    ],
    msgs: [
      { from: 'edge', to: 'sdk', label: 'байткод + задача', code: 'меняется с сервера', tone: 'accent' },
      { from: 'sdk', to: 'vm', label: 'выполнить', tone: 'neutral' },
      { from: 'vm', to: 'sdk', label: 'сигналы + решение PoW', tone: 'secret' },
      { from: 'sdk', to: 'edge', label: 'запрос + результат', tone: 'ok' },
    ],
    points: [
      { label: 'Виртуализация', text: 'Логику сбора сигналов не прочитать статически, и она меняется' },
      { label: 'PoW', text: 'Каждый запрос стоит CPU: дорого для массового трафика' },
      { label: 'Не даёт', text: 'Защиты редких дорогих операций: PoW для них дёшев', tone: 'bad' },
    ],
    cost: { level: 3, word: 'недели на версию' },
    evidence: 'Kasada, исследование VM 2025, Laurie & Clayton 2004',
  },
  detail: {
    kicker: 'Виртуализация + PoW · детали',
    title: <>Виртуализация + PoW: <em>кто делает и как обходят</em></>,
    tagline: 'Подход Kasada в мобильном SDK',
    columns: [
      { label: 'Кто делает', items: [
        <Item lead="Kasada" sub="своя JS-VM, частая смена байткода, одноразовый PoW" />,
        <Item lead="Akamai" sub="Proof-of-Work в mobile SDK" />,
        <Item lead="HUMAN" sub="press-and-hold и PoW" ex="ритейлер из топ-5, имя не раскрыто" />,
        <Item lead="Свои реализации" sub="VM с байткодом с сервера" ex="Google DroidGuard внутри Play Integrity" />,
      ] },
      { label: 'Как обходят', color: 'var(--red)', items: [
        <Item lead="Декомпилятор VM" sub="для Kasada опубликован в 2025" />,
        <Item lead="Сервисы-решатели" sub="платный API за токен" />,
        <Item lead="VM как оракул" sub="запускать, не разбирая" />,
        <Item lead="PoW на мощном железе" sub="дешевле, чем на телефоне" />,
      ] },
      { label: 'Подход', color: 'var(--violet)', items: [
        <Item lead="VM только для ключевых сигналов" sub="остальной SDK обычный" />,
        <Item lead="Байткод с сервера" sub="Google Play допускает код в интерпретаторе" />,
        <Item lead="Сложность PoW по tier" sub="честным почти ноль" />,
      ] },
    ],
    conclusion: 'Удорожает и разбор, и масштаб',
  },
  verdict: {
    tagline: 'Цена растёт, классы остаются',
    keybox: ['разбирать VM заново на каждую версию', 'сигналы устройства, аналитика'],
    farm: ['PoW тратит CPU на каждый запрос', 'аналитика, лимиты'],
    conclusion: 'Повышает цену обеих оставшихся атак',
  },
}

export const telemetry: Layer = {
  id: 'telemetry',
  name: 'Сигналы устройства',
  main: {
    kicker: 'Сигналы устройства · device intelligence',
    title: <>Сигналы устройства и <em>согласованность</em></>,
    tagline: 'Ищем несостыковки',
    lanes: [
      { id: 'sdk', label: 'SDK', kind: 'app' },
      { id: 'ver', label: 'Qrator Verifier', kind: 'verifier' },
      { id: 'edge', label: 'Qrator Edge', kind: 'edge' },
    ],
    msgs: [
      { from: 'sdk', to: 'ver', label: 'сигналы устройства', code: 'датчики · батарея · сеть · экран · аптайм', tone: 'neutral' },
      { from: 'ver', to: 'sdk', label: 'tier', code: 'сверено с аттестацией и историей', tone: 'accent' },
      { from: 'sdk', to: 'edge', label: 'запрос + токен', tone: 'ok' },
    ],
    points: [
      { label: 'Даёт', text: 'Отличает живой телефон от стенда и фермы' },
      { label: 'Сверка', text: 'Модель и патч из аттестации против данных ОС', tone: 'ok' },
      { label: 'Не даёт', text: 'Ответа по одному признаку: работает статистика', tone: 'bad' },
    ],
    cost: { level: 3, word: 'недели' },
    evidence: 'HUMAN, Akamai, Fingerprint',
  },
  detail: {
    kicker: 'Сигналы устройства · детали',
    title: <>Сигналы устройства: <em>что ищем</em></>,
    tagline: 'Каждый признак слабый, вместе сильные',
    columns: [
      { label: 'Кто делает', items: [
        <Item lead="HUMAN" sub="зашифрованный заголовок на запрос" ex="ритейлер из топ-5" />,
        <Item lead="Akamai" sub="X-acf-sensor-data" />,
        <Item lead="F5 Shape" sub="заголовки SDK и обновляемая политика" ex="сервис переводов: 50 приложений" />,
        <Item lead="Fingerprint" sub="Smart Signals: эмулятор, Frida, root" />,
      ] },
      { label: 'Что ищем', color: 'var(--cyan)', items: [
        <Item lead="Несостыковки" sub="аттестация говорит одно, ОС другое" />,
        <Item lead="Признаки фермы" sub="всегда на зарядке, без движения, без SIM" />,
        <Item lead="Кластеры" sub="тысячи установок с одних сетей" />,
        <Item lead="Стенды" sub="эмулятор, виртуальные датчики" />,
      ] },
      { label: 'Как обходят', color: 'var(--red)', items: [
        <Item lead="Подмена значений" sub="нужен root: ловит аттестация, кроме keybox и эксплойта" />,
        <Item lead="Реплей сигналов" sub="записанных с живых устройств" />,
        <Item lead="Разнообразная ферма" sub="дорого: разные модели и сети" />,
      ] },
    ],
    conclusion: 'Делает ферму заметной',
  },
  verdict: {
    tagline: 'Ферма становится заметной',
    keybox: ['ключ от другой модели даёт несостыковки', 'аналитика'],
    farm: ['одинаковые телефоны на зарядке, без движения', 'аналитика, step-up'],
    conclusion: 'Ферма становится заметной и дорогой',
  },
}

export const behavior: Layer = {
  id: 'behavior',
  name: 'Поведенческая аналитика',
  main: {
    kicker: 'Поведенческая аналитика · риск-скоринг',
    title: <>Поведенческая <em>аналитика</em></>,
    tagline: 'Риск установки по её истории управляет tier',
    lanes: [
      { id: 'sdk', label: 'SDK', kind: 'app' },
      { id: 'edge', label: 'Qrator Edge', kind: 'edge' },
      { id: 'ana', label: 'Риск-скоринг', kind: 'verifier' },
      { id: 'origin', label: 'Origin', kind: 'origin' },
    ],
    msgs: [
      { from: 'sdk', to: 'edge', label: 'запросы', code: 'installation_id из токена', tone: 'ok' },
      { from: 'edge', to: 'ana', label: 'события', code: 'ритм · порядок · граф', tone: 'neutral' },
      { from: 'ana', to: 'edge', label: 'риск → tier установки', tone: 'accent' },
      { from: 'edge', to: 'origin', label: 'пропустить или лимит', tone: 'ok' },
    ],
    points: [
      { label: 'Видит', text: 'Что делает установка: ритм, порядок шагов, связи' },
      { label: 'Сильная сторона', text: 'Лимиты и история на каждую установку', tone: 'ok' },
      { label: 'Не видит', text: 'Медленную аккуратную атаку', tone: 'bad' },
    ],
    cost: { level: 4, word: 'дорого масштабировать' },
    evidence: 'практика Edge: Akamai, Cloudflare, Qrator',
  },
  detail: {
    kicker: 'Поведенческая аналитика · детали',
    title: <>Поведенческая аналитика: <em>сигналы и обход</em></>,
    tagline: 'Аналитика на стороне Qrator',
    columns: [
      { label: 'Сигналы', color: 'var(--cyan)', items: [
        <Item lead="Ритм" sub="скорость и паузы на установку" />,
        <Item lead="Порядок" sub="пропуск экранов и шагов" />,
        <Item lead="Граф" sub="много установок на одни сети и аккаунты" />,
        <Item lead="История" sub="отказы, смены tier, refresh" />,
      ] },
      { label: 'Как обходят', color: 'var(--red)', items: [
        <Item lead="Имитация ритма" sub="паузы и случайность" />,
        <Item lead="Размазать по установкам" sub="переустановки и телефоны" />,
        <Item lead="Живые люди" sub="кликфермы" />,
      ] },
      { label: 'Подход', color: 'var(--violet)', items: [
        <Item lead="Лимиты на регистрацию" sub="переустановка тоже стоит попытки" />,
        <Item lead="Модели на трафике клиента" sub="нужны данные и разметка" />,
        <Item lead="Мягкие действия" sub="лимит, задержка, step-up" />,
      ] },
      { label: 'Кто делает', items: [
        <Item lead="BioCatch" sub="поведенческая биометрия" ex="NatWest" />,
        <Item lead="Group-IB" sub="SDK для антифрода" ex="Почта Банк" />,
      ] },
    ],
    conclusion: 'Ограничивает доход с каждого телефона',
  },
  verdict: {
    tagline: 'Каждый телефон приносит меньше',
    keybox: ['скрипт на keybox ведёт себя как скрипт', 'step-up'],
    farm: ['ритм и граф установок', 'step-up'],
    conclusion: 'Каждый телефон приносит атакующему меньше',
  },
}

export const stepup: Layer = {
  id: 'stepup',
  name: 'Step-up',
  main: {
    kicker: 'Step-up',
    title: <>Step-up по <em>риску</em></>,
    tagline: 'Человек нужен, только когда риск высок',
    lanes: [
      { id: 'user', label: 'Пользователь', kind: 'user' },
      { id: 'sdk', label: 'SDK', kind: 'app' },
      { id: 'edge', label: 'Qrator Edge', kind: 'edge' },
    ],
    msgs: [
      { from: 'edge', to: 'sdk', label: 'нужно подтверждение', code: 'по tier или риску', tone: 'accent' },
      { from: 'sdk', to: 'user', label: 'биометрия, челлендж или PoW', tone: 'neutral' },
      { from: 'user', to: 'sdk', label: 'подтвердил', tone: 'ok' },
      { from: 'sdk', to: 'edge', label: 'подпись ключом с биометрией', tone: 'ok' },
    ],
    points: [
      { label: 'Даёт', text: 'На рискованных операциях нужен человек' },
      { label: 'Биометрия', text: 'Ключ работает только после BiometricPrompt класса STRONG, это видно в аттестации', tone: 'ok' },
      { label: 'Цена', text: 'Трение для честных: включается по риску', tone: 'bad' },
    ],
    cost: { level: 4, word: 'человек на операцию' },
    evidence: 'Android BiometricPrompt, Key Attestation',
  },
  detail: {
    kicker: 'Step-up · детали',
    title: <>Step-up: <em>варианты и обход</em></>,
    tagline: 'Три вида проверки',
    columns: [
      { label: 'Варианты', items: [
        <Item lead="Биометрия через ключ" sub="BIOMETRIC_STRONG, CryptoObject" />,
        <Item lead="Визуальный челлендж" sub="нативный или в WebView" />,
        <Item lead="PoW" sub="невидимо, стоит CPU" />,
      ] },
      { label: 'Кто делает', color: 'var(--cyan)', items: [
        <Item lead="Arkose" sub="интерактивные челленджи" ex="Outlook, Roblox" />,
        <Item lead="hCaptcha, GeeTest, SmartCaptcha" sub="через WebView" ex="Discord, Binance, сервисы Яндекса" />,
        <Item lead="reCAPTCHA" sub="в мобильном SDK только оценка" />,
        <Item lead="Свои реализации" sub="биометрия при риске" ex="ВТБ Онлайн: селфи по ЕБС на подозрительный перевод" />,
      ] },
      { label: 'Как обходят', color: 'var(--red)', items: [
        <Item lead="Решатели капчи" sub="люди и ML за деньги" />,
        <Item lead="Люди на ферме" sub="подтверждают за плату" />,
        <Item lead="Биометрия на ферме" sub="владелец телефона подтверждает сам" />,
      ] },
    ],
    conclusion: 'Переводит атаку в оплату человеческого времени',
  },
  verdict: {
    tagline: 'Атака упирается в людей',
    keybox: ['нужен человек на каждую операцию', 'остаются люди'],
    farm: ['нужен человек на каждую операцию', 'остаются люди'],
    conclusion: 'Остаётся платить людям',
  },
}

export const layerDefs: SlideDef[] = [
  ...layerSlides(runtime, 'RASP'),
  ...layerSlides(vm, 'Виртуализация + PoW'),
  ...layerSlides(telemetry, 'Сигналы устройства'),
  ...layerSlides(behavior, 'Поведенческая аналитика'),
  ...layerSlides(stepup, 'Step-up'),
]
