import { Header } from '../deck/Header'
import { Conclusion, DetailSlide, detailSteps, Item, Reveal, type DetailSlideProps } from '../deck/DetailSlide'
import { MatrixSlide, matrixSteps, type Cell, type MatrixSlideProps } from '../deck/MatrixSlide'
import { Warn } from '../deck/ui'

/* ---------- market map ---------- */

const FAMILIES = [
  { label: 'A · Платформы', lead: 'Аттестация от ОС', who: 'Play Integrity, Key Attestation, App Attest, HMS', apps: 'Google Wallet, Revolut, Uber, TikTok', color: 'var(--teal)' },
  { label: 'B · Брокеры аттестации', lead: 'Аттестация → свой токен', who: 'Firebase App Check, Approov, Radware', color: 'var(--teal)' },
  { label: 'C · Сигналы устройства в заголовках', lead: 'Сенсор на каждый запрос', who: 'HUMAN, F5, Akamai, Kasada', apps: 'клиенты анонимны: ритейл, переводы', color: 'var(--cyan)' },
  { label: 'D · Cookie + WebView', lead: 'Браузерная проверка в приложении', who: 'Servicepipe, DataDome, AWS WAF, Qrator сейчас', apps: 'AllTrails, Яндекс, Лента, Спортмастер', color: 'var(--amber)' },
  { label: 'E · Челленджи', lead: 'Доказать, что это человек', who: 'Arkose, reCAPTCHA, Turnstile, SmartCaptcha, GeeTest, hCaptcha', apps: 'Outlook, Roblox, Discord, Binance', color: 'var(--magenta)' },
  { label: 'F · RASP', lead: 'Защита самого приложения', who: 'Guardsquare, Promon, Appdome, freeRASP', apps: 'Raiffeisenbank CZ, MONETA, Banco Galicia', color: 'var(--violet)' },
]

export const marketSteps = FAMILIES.length + 1

export function MarketSlide({ step }: { step: number }) {
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '64px 72px 0' }}>
      <Header kicker="Рынок" title={<>Шесть <em>подходов</em></>} tagline="Лидеры сочетают несколько" />
      <div style={{ position: 'absolute', left: 72, right: 72, top: 280, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px 56px' }}>
        {FAMILIES.map((f, i) => (
          <Reveal key={f.label} on={i < step} label={f.label} color={f.color}>
            <div style={{ marginTop: 14, fontSize: 20, fontWeight: 600 }}>{f.lead}</div>
            <div style={{ marginTop: 6, fontSize: 16.5, color: 'var(--muted)', lineHeight: 1.4 }}>{f.who}</div>
            {f.apps && <div style={{ marginTop: 4, fontSize: 16.5, color: 'var(--text)', lineHeight: 1.4, opacity: 0.85 }}>{f.apps}</div>}
          </Reveal>
        ))}
      </div>
      <Conclusion on={step > FAMILIES.length}>Предлагаю A + B + C + F на одном Edge</Conclusion>
    </div>
  )
}

/* ---------- comparison with references ---------- */

const COLS = [
  { id: 'att', label: 'Аттестация' },
  { id: 'sign', label: 'Подпись запроса' },
  { id: 'sig', label: 'Сигналы устройства' },
  { id: 'rasp', label: 'RASP' },
  { id: 'vm', label: 'Виртуализация / PoW' },
  { id: 'edge', label: 'Решение на edge' },
]

const r = (...c: Cell[]) => Object.fromEntries(COLS.map((col, i) => [col.id, c[i]]))

export const compare: MatrixSlideProps = {
  kicker: 'Рынок',
  title: <>Сравнение с <em>референсами</em></>,
  tagline: 'По публичной документации',
  rows: [
    { id: 'approov', name: 'Approov' },
    { id: 'human', name: 'HUMAN' },
    { id: 'kasada', name: 'Kasada' },
    { id: 'akamai', name: 'Akamai' },
    { id: 'f5', name: 'F5' },
    { id: 'firebase', name: 'Firebase App Check' },
    { id: 'sp', name: 'Servicepipe' },
    { id: 'qrator', name: 'Qrator, цель', accent: true },
  ],
  cols: COLS,
  cells: {
    approov: r('full', 'full', 'part', 'full', 'unk', 'part'),
    human: r('unk', 'unk', 'full', 'unk', 'part', 'full'),
    kasada: r('unk', 'unk', 'full', 'unk', 'full', 'full'),
    akamai: r('unk', 'unk', 'full', 'unk', 'part', 'full'),
    f5: r('unk', 'unk', 'full', 'unk', 'unk', 'full'),
    firebase: r('full', 'part', 'na', 'na', 'na', 'na'),
    sp: r('none', 'none', 'part', 'unk', 'unk', 'full'),
    qrator: r('full', 'full', 'full', 'full', 'part', 'full'),
  },
  legend: { full: 'есть', part: 'частично', none: 'не опубликовано' },
  note: '? нет публичных данных · прочерк: не про это',
  conclusion: 'Аттестацию, подпись и решение на edge вместе публично документирует только Approov',
}

export const compareSteps = matrixSteps(compare)
export const CompareSlide = ({ step }: { step: number }) => <MatrixSlide {...compare} step={step} />

/* ---------- Servicepipe ---------- */

export const servicepipe: DetailSlideProps = {
  kicker: 'Рынок · Россия',
  title: <>Servicepipe и <em>Qrator</em></>,
  tagline: 'Ближайший конкурент в России',
  columns: [
    { label: 'Servicepipe SDK 1.1.0', color: 'var(--amber)', items: [
      <Item lead="Анонс 12.03.2026" sub="Android, iOS, React Native" />,
      <Item lead="Проверка" sub="WebView-челлендж и cookie" />,
      <Item lead="Сигналы" sub="страна и признаки VPN в заголовках" />,
      <Item lead="Аттестация и подпись запроса" sub="не опубликованы" />,
      <Item lead="Июнь 2026" sub="Digital Fraud Protection с отпечатком" />,
    ] },
    { label: 'Qrator SDK · цель', items: [
      <Item lead="Платформы" sub="Android, iOS, React Native" />,
      <Item lead="Проверка" sub="Device Binding с аттестацией" />,
      <Item lead="Сигналы" sub="RASP, сигналы устройства, поведенческая аналитика" />,
      <Item lead="Подпись" sub="каждого запроса ключом из чипа" />,
      <Item lead="Дополнительно" sub="аттестация как отдельный сервис" />,
    ] },
  ],
  conclusion: 'Отличие Qrator: аппаратное доказательство на каждом запросе',
}

export const servicepipeSteps = detailSteps(servicepipe)
export const ServicepipeSlide = ({ step }: { step: number }) => <DetailSlide {...servicepipe} step={step} />

/* ---------- attestation as a service ---------- */

export const aaas: DetailSlideProps = {
  kicker: 'Возможность',
  title: <>Аттестация как <em>сервис</em></>,
  tagline: 'Свой брокер, как Approov или Firebase App Check',
  columns: [
    { label: 'Что продаём', items: [
      <Item lead="Qrator Verifier" sub="регистрация, аттестация Android и iOS, токен" />,
      <Item lead="SDK" sub="только Core, без остальных слоёв" />,
    ] },
    { label: 'Кому', color: 'var(--cyan)', items: [
      <Item lead="Клиенты без Edge Qrator" sub="токен проверяют в своём backend" />,
      <Item lead="Приложения вне Google Play" sub="Play Integrity им недоступна" />,
      <Item lead="Команды на Firebase" sub="custom provider для App Check" />,
    ] },
    { label: 'Почему мы', color: 'var(--magenta)', items: [
      <Item lead="Verifier строю и так" sub="продукт почти без доп. разработки" />,
      <Item lead="Работает без Google Play" sub="RuStore, APK, Huawei" />,
      <Item lead={<>Спрос и цены<Warn /></>} sub="нужно оценить" />,
    ] },
  ],
  conclusion: 'Предлагаю обсудить как отдельную линию',
}

export const aaasSteps = detailSteps(aaas)
export const AaasSlide = ({ step }: { step: number }) => <DetailSlide {...aaas} step={step} />

/* ---------- attestation as a service: RuStore ---------- */

export const rustore: DetailSlideProps = {
  kicker: 'Возможность',
  title: <>Аттестация как сервис: <em>RuStore</em></>,
  tagline: 'Аналог Play Integrity для установок вне Google Play',
  columns: [
    { label: 'Почему RuStore', items: [
      <Item lead="Предустановлен" sub="обязателен на смартфонах, продаваемых в РФ" />,
      <Item lead={<>73 млн в месяц<Warn /></>} sub="аудитория, сентябрь 2026" />,
      <Item lead="Play Integrity урезана" sub="без лицензии Play: нет STRONG и доп. сигналов" />,
    ] },
    { label: 'Интегрируемся сами', color: 'var(--cyan)', items: [
      <Item lead="Key Attestation" sub="работает при любом источнике установки" />,
      <Item lead="Подпись APK" sub="RuStore не переподписывает: digest наш" />,
      <Item lead="Источник установки" sub="tier и аналитика по магазину" />,
    ] },
    { label: 'Коллаборация с RuStore', color: 'var(--magenta)', items: [
      <Item lead="Приложение распознано" sub="пакет, подпись, версия как в магазине" />,
      <Item lead="Аккаунт RuStore" sub="возраст аккаунта, покупки" />,
      <Item lead="Активность устройства" sub="проверки от всех приложений на телефоне" />,
      <Item lead="Метки устройства" sub="переживают переустановку приложения" />,
      <Item lead="Риск окружения" sub="overlay, accessibility, захват экрана" />,
    ] },
  ],
  conclusion: 'Интеграцию делаем сами, коллаборация добавляет сигналы магазина',
}

export const rustoreSteps = detailSteps(rustore)
export const RustoreSlide = ({ step }: { step: number }) => <DetailSlide {...rustore} step={step} />

/* ---------- questions ---------- */

const QUESTIONS = [
  'Какой профиль SDK по умолчанию?',
  'Play Integrity: включать как опциональный сигнал?',
  'Виртуализация кода + PoW: в первой версии или позже?',
  'Реакция на отравленный токен: блок, лимит или step-up?',
  'Поведенческая аналитика: на Edge или отдельным сервисом?',
  'Аттестация как сервис: отдельный продукт?',
]

export function QuestionsSlide() {
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '64px 72px 0' }}>
      <Header kicker="Обсуждение" title={<>Вопросы</>} tagline="Что решить" />
      <div style={{ position: 'absolute', left: 72, right: 72, top: 280, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '34px 72px' }}>
        {QUESTIONS.map((q, i) => (
          <div key={q} style={{ display: 'flex', gap: 22, alignItems: 'baseline' }}>
            <span className="mono" style={{ fontSize: 22, color: 'var(--teal)' }}>{String(i + 1).padStart(2, '0')}</span>
            <span style={{ fontSize: 24, fontWeight: 600, lineHeight: 1.35 }}>{q}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- sources ---------- */

const SOURCES = [
  ['Android Key Attestation', 'developer.android.com'],
  ['Apple App Attest', 'developer.apple.com'],
  ['HTTP Message Signatures, Content-Digest', 'RFC 9421, RFC 9530'],
  ['Proof-of-possession: cnf, DPoP', 'RFC 7800, RFC 9449'],
  ['OWASP MASVS-RESILIENCE', 'mas.owasp.org'],
  ['Proof-of-Work Proves Not to Work', 'Laurie, Clayton, 2004'],
  ['Документация вендоров', 'Approov, HUMAN, Akamai, F5, Firebase, Servicepipe'],
  ['Кто чем пользуется', 'Google, Check Point, SSTIC 2022, кейсы вендоров, Ведомости'],
  ['Мои аудиты', 'Лента, Спортмастер, 11.2026'],
]

export function SourcesSlide() {
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '64px 72px 0' }}>
      <Header kicker="Источники" title={<>Источники</>} tagline="Основные" />
      <div style={{ position: 'absolute', left: 72, right: 72, top: 280, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '22px 72px' }}>
        {SOURCES.map(([a, b]) => (
          <div key={a} style={{ borderBottom: '1px solid rgba(255,255,255,0.07)', paddingBottom: 14 }}>
            <div style={{ fontSize: 19, fontWeight: 600 }}>{a}</div>
            <div className="mono" style={{ fontSize: 14, color: 'var(--muted)', marginTop: 4 }}>{b}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
