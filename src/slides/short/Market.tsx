import { motion } from 'framer-motion'
import { Header } from '../../deck/Header'
import { Conclusion, DetailSlide, detailSteps, Item, type DetailSlideProps } from '../../deck/DetailSlide'
import { Warn } from '../../deck/ui'

const EASE = [0.2, 0.7, 0.2, 1] as const

/* ---------- technologies A–H and where they sit in the SDK ---------- */

type Letter = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H'

/** One colour per pair: proof (A, B), client protection (C, D), signals (E, F), cost for the attacker (G, H). */
export const TECH: { letter: Letter; name: string; sub: string; where: string; color: string }[] = [
  { letter: 'A', name: 'Аттестация', sub: 'Key Attestation, App Attest, Play Integrity', where: 'SDK Core', color: 'var(--teal)' },
  { letter: 'B', name: 'Device Binding', sub: 'ключ в чипе · подпись запроса · токен', where: 'SDK Core', color: 'var(--teal)' },
  { letter: 'C', name: 'RASP', sub: 'root · hooks · отладчик · эмулятор', where: 'модуль SDK', color: 'var(--violet)' },
  { letter: 'D', name: 'Защита кода', sub: 'обфускация · виртуализация кода', where: 'сборка SDK', color: 'var(--violet)' },
  { letter: 'E', name: 'Сигналы устройства', sub: 'датчики · сеть · сверка с аттестацией', where: 'модуль SDK', color: 'var(--cyan)' },
  { letter: 'F', name: 'Поведенческая аналитика', sub: 'ритм · граф · лимиты → tier', where: 'Edge', color: 'var(--cyan)' },
  { letter: 'G', name: 'Proof-of-Work', sub: 'CPU на запрос по tier', where: 'модуль SDK', color: 'var(--amber)' },
  { letter: 'H', name: 'Челлендж и step-up', sub: 'Qrator WebView · CAPTCHA · биометрия', where: 'SDK + Edge', color: 'var(--amber)' },
]

const byLetter = Object.fromEntries(TECH.map((t) => [t.letter, t])) as Record<Letter, (typeof TECH)[number]>

const CODE = `// Application.onCreate
QratorAntiBot.start(this, clientId = "acme")

// HTTP-клиент
val client = OkHttpClient.Builder()
    .addInterceptor(QratorAntiBot.interceptor())
    .build()`

/** The A–H cards: two columns on the technology slide, four on the closing slide. */
export function TechGrid({ cols, width }: { cols: number; width: number }) {
  return (
    <div style={{ width, display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 12 }}>
      {TECH.map((t) => (
        <div key={t.letter} style={{
          display: 'grid', gridTemplateColumns: '44px 1fr', alignItems: 'center',
          border: '1px solid rgba(255,255,255,0.14)', borderLeft: `3px solid ${t.color}`, borderRadius: 12, padding: '12px 16px',
        }}>
          <span className="mono" style={{ fontSize: 26, fontWeight: 500, color: t.color }}>{t.letter}</span>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontSize: 19, fontWeight: 600 }}>{t.name}</span>
              {cols <= 2 && <span className="label">{t.where}</span>}
            </div>
            <div style={{ fontSize: 15, color: 'var(--muted)', marginTop: 3 }}>{t.sub}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

export const techMapSteps = 1

export function TechMapSlide({ step }: { step: number }) {
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '64px 72px 0' }}>
      <Header kicker="Рынок · технологии" title={<>Технологии и как это выглядит в <em>SDK</em></>} tagline="Восемь технологий, решения на рынке берут разные комбинации" />
      <div style={{ position: 'absolute', left: 72, top: 270 }}>
        <TechGrid cols={2} width={900} />
      </div>
      <motion.div
        initial={false}
        animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 10 }}
        transition={{ duration: 0.45, ease: EASE }}
        style={{ position: 'absolute', left: 1010, right: 72, top: 270 }}
      >
        <pre className="mono" style={{
          margin: 0, padding: '22px 24px', borderRadius: 14, border: '1px solid rgba(255,255,255,0.10)',
          background: 'rgba(8,12,22,0.85)', fontSize: 14.5, lineHeight: 1.65, color: 'var(--text)', whiteSpace: 'pre',
        }}>
          {CODE.split('\n').map((l, i) => (
            <div key={i} style={{ color: l.startsWith('//') ? 'var(--dim)' : undefined }}>{l || ' '}</div>
          ))}
        </pre>
      </motion.div>
    </div>
  )
}

/* ---------- who does which combination ---------- */

interface Vendor { name: string; sub: string; full: Letter[]; part?: Letter[]; accent?: boolean }

const VENDORS: Vendor[][] = [
  [
    { name: 'Approov', sub: 'облако выдаёт JWT, проверка на edge', full: ['A', 'B', 'C'] },
    { name: 'Warden Supreme', sub: 'открытый код', full: ['A'], part: ['B'] },
    { name: 'Firebase App Check', sub: 'токен Google', full: ['A'], part: ['B'] },
    { name: 'Guardsquare · Promon · Appdome', sub: 'защита самого приложения', full: ['C', 'D'] },
  ],
  [
    { name: 'HUMAN · Akamai · Kasada', sub: 'заголовок SDK на каждый запрос', full: ['D', 'E', 'F', 'G'], part: ['H'] },
    { name: 'DataDome · Servicepipe', sub: 'WebView-челлендж и cookie', full: ['F', 'H'], part: ['E'] },
    { name: 'Qrator сейчас', sub: 'WebView и hash', full: ['H'], part: ['E', 'F'], accent: true },
  ],
]

function Chip({ l, part }: { l: Letter; part?: boolean }) {
  const t = byLetter[l]
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 11px 5px 7px', borderRadius: 9,
      border: `1px ${part ? 'dashed' : 'solid'} ${t.color}`, opacity: part ? 0.7 : 1,
      background: part ? 'transparent' : 'rgba(255,255,255,0.03)', fontSize: 15, whiteSpace: 'nowrap',
    }}>
      <span className="mono" style={{
        width: 22, height: 22, borderRadius: 6, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        background: part ? 'transparent' : t.color, color: part ? t.color : '#04060c', fontSize: 13, fontWeight: 500,
      }}>{l}</span>
      {t.name}
    </span>
  )
}

export const vendorsSteps = 1

export function VendorsSlide({ step }: { step: number }) {
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '64px 72px 0' }}>
      <Header kicker="Рынок" title={<>Кто какую <em>комбинацию</em> делает</>} tagline="По публичной документации, пунктир: частично" />
      <div style={{ position: 'absolute', left: 72, right: 72, top: 262, display: 'flex', flexDirection: 'column', gap: 30 }}>
        {VENDORS.map((row, ri) => (
          <div key={ri} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 28 }}>
            {row.map((v) => (
              <div key={v.name} style={{ borderTop: `2px solid ${v.accent ? 'var(--teal)' : 'rgba(255,255,255,0.16)'}`, paddingTop: 16 }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: v.accent ? 'var(--teal)' : 'var(--text)' }}>{v.name}</div>
                <div style={{ fontSize: 15, color: 'var(--muted)', marginTop: 4 }}>{v.sub}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
                  {v.full.map((l) => <Chip key={l} l={l} />)}
                  {v.part?.map((l) => <Chip key={l} l={l} part />)}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <Conclusion on={step >= vendorsSteps}>Ближе всех к полному набору Approov: A + B + C</Conclusion>
    </div>
  )
}

/* ---------- attestation as a service + RuStore ---------- */

export const aaas: DetailSlideProps = {
  kicker: 'Возможность',
  title: <>Аттестация как <em>сервис</em></>,
  tagline: 'Verifier отдельно от Edge, как Approov и Firebase App Check',
  columns: [
    { label: 'Суть', items: [
      <Item lead="Qrator Verifier отдельным сервисом" sub="регистрация, аттестация Android и iOS, токен" />,
      <Item lead="Для клиентов без Edge" sub="токен проверяют в своём backend или на чужом edge" />,
      <Item lead="SDK только Core" sub="A + B без остальных модулей" />,
    ] },
    { label: 'Почему мы', color: 'var(--cyan)', items: [
      <Item lead="Verifier строим и так" sub="продукт почти без доп. разработки" />,
      <Item lead="Работает без Google Play" sub="RuStore, APK" />,
      <Item lead={<>Спрос и цены<Warn /></>} sub="нужно оценить" />,
    ] },
    { label: 'RuStore', color: 'var(--magenta)', items: [
      <Item lead="Сами" sub="Key Attestation при любом источнике установки" />,
      <Item lead="С RuStore" sub="аккаунт, активность устройства, метки после переустановки" />,
      <Item lead={<>Аналога Play Integrity нет<Warn /></>} sub="на 12.2026" />,
    ] },
  ],
  conclusion: 'Предлагаю выделить Verifier в сервис для клиентов без Edge',
}

export const aaasSteps = detailSteps(aaas)
export const AaasSlide = ({ step }: { step: number }) => <DetailSlide {...aaas} step={step} />
