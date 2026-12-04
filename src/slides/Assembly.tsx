import { Header } from '../deck/Header'
import { Flow, type FlowMsg, type Lane } from '../deck/Flow'
import { MatrixSlide, matrixSteps, type Cell, type MatrixSlideProps } from '../deck/MatrixSlide'
import { DetailSlide, detailSteps, Item, type DetailSlideProps } from '../deck/DetailSlide'
import { VerdictSlide, verdictSteps, type VerdictSlideProps } from '../deck/VerdictSlide'
import { ATTACKERS } from './attackers'

/* ---------- summary matrix ---------- */

const LAYERS = [
  { id: 'hash', label: 'Hash' },
  { id: 'wv', label: 'WebView' },
  { id: 'db', label: 'Device Binding' },
  { id: 'rt', label: 'Runtime' },
  { id: 'vm', label: 'VM + PoW' },
  { id: 'tl', label: 'Телеметрия' },
  { id: 'bh', label: 'Поведение' },
  { id: 'su', label: 'Step-up' },
  { id: 'all', label: 'Вместе' },
]

const row = (...c: Cell[]) => Object.fromEntries(LAYERS.map((l, i) => [l.id, c[i]]))

export const matrix: MatrixSlideProps = {
  kicker: 'Итог по слоям',
  title: <>Кто что <em>закрывает</em></>,
  tagline: 'Каждый слой по отдельности и вместе',
  rows: ATTACKERS,
  cols: LAYERS,
  cells: {
    script: row('none', 'part', 'full', 'none', 'part', 'part', 'part', 'part', 'full'),
    replay: row('none', 'none', 'full', 'none', 'part', 'none', 'part', 'na', 'full'),
    emulator: row('none', 'part', 'full', 'part', 'part', 'part', 'none', 'none', 'full'),
    repack: row('none', 'none', 'full', 'part', 'na', 'none', 'none', 'none', 'full'),
    root: row('none', 'none', 'full', 'part', 'na', 'none', 'none', 'none', 'full'),
    keybox: row('none', 'none', 'none', 'part', 'part', 'part', 'part', 'part', 'part'),
    farm: row('none', 'none', 'none', 'part', 'part', 'part', 'part', 'part', 'part'),
  },
  legend: { full: 'отсекает', part: 'мешает', none: 'не мешает' },
  highlight: 'all',
  note: 'экспертная оценка ⚠',
  conclusion: 'Device Binding отсекает пять классов, остальные слои дорожают оставшиеся два',
}

export const matrixStepsN = matrixSteps(matrix)
export const MatrixSummarySlide = ({ step }: { step: number }) => <MatrixSlide {...matrix} step={step} />

/* ---------- SDK ---------- */

const MODULES = [
  { name: 'Core', sub: 'Device Binding · подпись · токен', core: true },
  { name: 'Runtime-сигналы', sub: 'root · hooks · целостность' },
  { name: 'Телеметрия', sub: 'датчики · сеть · батарея' },
  { name: 'VM + PoW', sub: 'байткод с сервера' },
  { name: 'Step-up UI', sub: 'биометрия · челлендж' },
  { name: 'Адаптеры', sub: 'OkHttp · Ktor · URLSession · React Native' },
]

const CODE = `// Application.onCreate
QratorAntiBot.start(this, clientId = "acme")

// HTTP-клиент
val client = OkHttpClient.Builder()
    .addInterceptor(QratorAntiBot.interceptor())
    .build()`

export function SdkSlide() {
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '64px 72px 0' }}>
      <Header kicker="Сборка" title={<>Как это выглядит в <em>SDK</em></>} tagline="Подключение в три строки" />
      <div style={{ position: 'absolute', left: 72, top: 280, width: 620, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {MODULES.map((m) => (
          <div key={m.name} style={{
            gridColumn: m.core ? '1 / -1' : undefined,
            border: `1px solid ${m.core ? 'var(--teal)' : 'rgba(255,255,255,0.14)'}`,
            borderRadius: 12, padding: '14px 18px',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: 19, fontWeight: 600, color: m.core ? 'var(--teal)' : 'var(--text)' }}>{m.name}</span>
              <span className="label">{m.core ? 'обязательно' : 'опционально'}</span>
            </div>
            <div style={{ fontSize: 15.5, color: 'var(--muted)', marginTop: 4 }}>{m.sub}</div>
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 760, right: 72, top: 280 }}>
        <pre className="mono" style={{
          margin: 0, padding: '26px 30px', borderRadius: 14, border: '1px solid rgba(255,255,255,0.10)',
          background: 'rgba(8,12,22,0.85)', fontSize: 18, lineHeight: 1.65, color: 'var(--text)', whiteSpace: 'pre',
        }}>
          {CODE.split('\n').map((l, i) => (
            <div key={i} style={{ color: l.startsWith('//') ? 'var(--dim)' : undefined }}>{l || ' '}</div>
          ))}
        </pre>
        <div style={{ marginTop: 14, fontSize: 15, color: 'var(--dim)' }}>Набросок API. Остальное SDK делает сам: регистрация, refresh, подпись, step-up.</div>
      </div>
    </div>
  )
}

/* ---------- end-to-end flow ---------- */

const E2E_LANES: Lane[] = [
  { id: 'sdk', label: 'SDK', kind: 'app' },
  { id: 'tee', label: 'TEE', kind: 'tee' },
  { id: 'ver', label: 'Qrator Verifier', kind: 'verifier' },
  { id: 'edge', label: 'Qrator Edge', kind: 'edge' },
  { id: 'origin', label: 'Origin', kind: 'origin' },
]

const E2E: FlowMsg[] = [
  { from: 'ver', to: 'sdk', label: 'challenge', tone: 'accent' },
  { from: 'sdk', to: 'tee', label: 'ключ + аттестация', tone: 'secret' },
  { from: 'sdk', to: 'ver', label: 'цепочка + сигналы', tone: 'ok' },
  { from: 'ver', to: 'sdk', label: 'токен с tier', tone: 'accent' },
  { from: 'sdk', to: 'tee', label: 'подписать запрос', tone: 'secret' },
  { from: 'sdk', to: 'edge', label: 'запрос + подпись + токен', tone: 'ok' },
  { from: 'edge', to: 'origin', label: 'проверен, пропущен', tone: 'ok' },
  { from: 'edge', to: 'sdk', label: 'step-up при высоком риске', tone: 'bad' },
]

export const e2eSteps = E2E.length

export function E2ESlide({ step }: { step: number }) {
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '64px 72px 0' }}>
      <Header kicker="Сборка" title={<>Весь <em>поток</em></>} tagline="Регистрация один раз, подпись на каждый запрос" />
      <div style={{ position: 'absolute', left: 72, top: 250 }}>
        <Flow lanes={E2E_LANES} msgs={E2E} step={step} width={1456} height={590} />
      </div>
    </div>
  )
}

/* ---------- breaking everything together ---------- */

const LADDER = [
  { id: 'l1', name: 'Скрипт, повтор' },
  { id: 'l2', name: 'Эмулятор, перепаковка, root' },
  { id: 'l3', name: 'Root + утёкший keybox', hint: 'украденный ключ врёт: «загрузчик закрыт»' },
  { id: 'l4', name: 'Ферма + автоматизация' },
  { id: 'l5', name: 'Ферма + живые люди' },
  { id: 'l6', name: 'Эксплойт ОС или TEE' },
]

export const ladder: VerdictSlideProps = {
  kicker: 'Сборка',
  title: <>Как ломают <em>всё вместе</em></>,
  tagline: 'Остаются настоящие телефоны и люди',
  attackers: LADDER,
  verdicts: {
    l1: { status: 'closed', why: 'нет ключа в чипе' },
    l2: { status: 'closed', why: 'аттестация это видит' },
    l3: { status: 'partial', why: 'живёт до отзыва ключа, дни', next: 'отзыв, runtime, телеметрия' },
    l4: { status: 'partial', why: 'телефон на поток, CPU на запрос', next: 'лимиты, PoW, поведение' },
    l5: { status: 'partial', why: 'оплата человеческого времени', next: 'step-up, поведение' },
    l6: { status: 'open', why: 'редко и дорого', next: 'мониторинг, отзыв' },
  },
  conclusion: 'Обход возможен, но дороже выгоды для большинства целей',
}

export const LadderSlide = ({ step }: { step: number }) => <VerdictSlide {...ladder} step={step} />
export { verdictSteps as ladderSteps }

/* ---------- SDK options ---------- */

export const options: DetailSlideProps = {
  kicker: 'Сборка',
  title: <>Варианты <em>SDK</em></>,
  tagline: 'Профиль под задачу клиента',
  columns: [
    { label: 'Базовый', items: [
      <Item lead="Device Binding, подпись, токен" sub="Key Attestation, App Attest, WebView как запасной" />,
      <Item lead="Отсекает 5 из 7" sub="скрипт, повтор, эмулятор, перепаковка, root" />,
      <Item lead="Остаётся" sub="утёкший keybox, фермы" />,
      <Item lead="Для чего" sub="скрейпинг и массовые регистрации" />,
      <Item lead="Цена для клиента" sub="без трения: подпись в чипе на запрос" />,
    ] },
    { label: 'Сильный', color: 'var(--cyan)', items: [
      <Item lead="+ runtime, телеметрия, поведение" sub="сигналы в Verifier, аналитика на Edge" />,
      <Item lead="Сужает keybox и фермы" sub="следы root, несостыковки модели, ритм установки" />,
      <Item lead="Остаётся" sub="аккуратная ферма, люди за деньги" />,
      <Item lead="Для чего" sub="бонусы, промокоды, перепродажа" />,
      <Item lead="Цена для клиента" sub="больше SDK, фоновые сигналы; данные для моделей" />,
    ] },
    { label: 'Максимальный', color: 'var(--magenta)', items: [
      <Item lead="+ VM + PoW, step-up" sub="байткод с сервера, PoW по tier, биометрия по риску" />,
      <Item lead="Дорожает каждый запрос" sub="VM разбирать на каждую версию, человек на риске" />,
      <Item lead="Остаётся" sub="люди за деньги, эксплойты ОС и TEE" />,
      <Item lead="Для чего" sub="финансы и дорогие операции" />,
      <Item lead="Цена для клиента" sub="CPU на слабых телефонах, step-up для части честных" />,
    ] },
  ],
  conclusion: 'Предлагаю «Сильный» по умолчанию: закрывает основное без трения для пользователя',
}

export const optionsSteps = detailSteps(options)
export const OptionsSlide = ({ step }: { step: number }) => <DetailSlide {...options} step={step} />
