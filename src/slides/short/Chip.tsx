import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Header } from '../../deck/Header'
import { DetailSlide, detailSteps, Item, Notes, Ref, Reveal, type DetailSlideProps } from '../../deck/DetailSlide'
import { LaneIcon } from '../../deck/ui'

const EASE = [0.2, 0.7, 0.2, 1] as const

/* ---------- what a TEE is: a picture for non-mobile engineers ---------- */

function KeyIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7.5" cy="12" r="4" /><path d="M11.5 12H21M18 12v3.5M15 12v2.5" />
    </svg>
  )
}

function Box({ x, y, w, h, color, dashed, children }: { x: number; y: number; w: number; h: number; color: string; dashed?: boolean; children: ReactNode }) {
  return (
    <div style={{
      position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 14,
      border: `1px ${dashed ? 'dashed' : 'solid'} ${color}`, background: 'rgba(10,14,26,0.7)',
      display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px',
    }}>
      {children}
    </div>
  )
}

const Title2 = ({ lead, sub, color }: { lead: string; sub: string; color?: string }) => (
  <div>
    <div style={{ fontSize: 19, fontWeight: 600, color }}>{lead}</div>
    <div style={{ fontSize: 15, color: 'var(--muted)', marginTop: 3 }}>{sub}</div>
  </div>
)

function Arrow({ on, x1, x2, y, color, label, below, blocked }: { on: boolean; x1: number; x2: number; y: number; color: string; label: string; below?: boolean; blocked?: boolean }) {
  const d = Math.sign(x2 - x1)
  return (
    <motion.div initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 0.35 }} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <svg width={1600} height={900} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        <motion.line x1={x1} y1={y} x2={x2 - 2 * d} y2={y} stroke={color} strokeWidth={2}
          initial={false} animate={{ pathLength: on ? 1 : 0 }} transition={{ duration: 0.5, ease: EASE }} />
        {blocked
          ? <path d={`M${x2 - 9},${y - 9} L${x2 + 9},${y + 9} M${x2 + 9},${y - 9} L${x2 - 9},${y + 9}`} stroke={color} strokeWidth={2.5} />
          : <polygon points={`${x2},${y} ${x2 - 10 * d},${y - 6} ${x2 - 10 * d},${y + 6}`} fill={color} />}
      </svg>
      <div style={{
        position: 'absolute', left: Math.min(x1, x2), width: Math.abs(x2 - x1), top: below ? y + 8 : y - 30,
        textAlign: 'center', fontSize: 16, fontWeight: 600, color, whiteSpace: 'nowrap',
      }}>
        {label}
      </div>
    </motion.div>
  )
}

export const teeSteps = 3

export function TeeSlide({ step }: { step: number }) {
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '64px 72px 0' }}>
      <Header kicker="Device Binding · основа" title={<>Что такое <em>TEE</em></>} tagline="Сейф внутри телефона: подписывает сам, ключ не отдаёт" />

      {/* phone */}
      <div style={{ position: 'absolute', left: 72, top: 270, width: 900, height: 322, borderRadius: 30, border: '1px solid rgba(255,255,255,0.16)' }} />
      <div className="label" style={{ position: 'absolute', left: 104, top: 290 }}>Операционная система · Android или iOS</div>
      <div className="label" style={{ position: 'absolute', left: 620, top: 290, color: 'var(--violet)' }}>Защищённая зона · TEE</div>

      {/* hardware wall */}
      <div style={{ position: 'absolute', left: 582, top: 286, height: 290, borderLeft: '2px dashed rgba(124,92,255,0.7)' }} />
      <div className="mono" style={{ position: 'absolute', left: 594, top: 560, fontSize: 12, color: 'var(--violet)' }}>аппаратная граница</div>

      <Box x={104} y={336} w={260} h={80} color="var(--teal)">
        <span style={{ color: 'var(--teal)', display: 'flex' }}><LaneIcon kind="app" size={26} /></span>
        <Title2 lead="Приложение" sub="наш SDK" />
      </Box>
      <Box x={104} y={452} w={300} h={80} color="var(--red)">
        <span style={{ color: 'var(--red)', display: 'flex' }}><LaneIcon kind="attacker" size={26} /></span>
        <Title2 lead="root или jailbreak, Frida" sub="управляют всей ОС" color="var(--red)" />
      </Box>

      <Box x={620} y={336} w={320} h={80} color="var(--violet)">
        <span style={{ color: 'var(--amber)', display: 'flex' }}><KeyIcon size={30} /></span>
        <Title2 lead="Закрытый ключ" sub="создан здесь, наружу не выходит" />
      </Box>
      <Box x={620} y={452} w={320} h={80} color="rgba(124,92,255,0.6)" dashed>
        <Title2 lead="Что умеет" sub="создать ключ · подписать · аттестовать · сверить биометрию" />
      </Box>

      <Arrow on={step >= 1} x1={364} x2={620} y={362} color="#2fd8c9" label="подпиши запрос" />
      <Arrow on={step >= 2} x1={620} x2={364} y={394} color="#f4b74a" label="подпись" below />
      <Arrow on={step >= 3} x1={404} x2={582} y={492} color="#ff5f7e" label="ключ не достать" blocked />

      {/* biometrics caption */}
      <div style={{ position: 'absolute', left: 72, top: 630, width: 900, borderLeft: '2px solid var(--teal)', paddingLeft: 20 }}>
        <div className="label">Биометрическая подпись</div>
        <div style={{ fontSize: 19, lineHeight: 1.45, marginTop: 8 }}>
          Работает так же: отпечаток или лицо сверяет защищённая зона, и только после совпадения ключ подписывает
        </div>
      </div>

      {/* right column */}
      <div style={{ position: 'absolute', left: 1040, right: 72, top: 286, display: 'flex', flexDirection: 'column', gap: 30 }}>
        {[
          ['Android', 'TEE: защищённый режим основного процессора (ARM TrustZone). StrongBox: отдельный чип на части телефонов, Android 9+'],
          ['iOS', 'Secure Enclave: отдельный чип в каждом iPhone, ключи только P-256'],
        ].map(([a, b]) => (
          <div key={a} style={{ borderLeft: '2px solid var(--violet)', paddingLeft: 20 }}>
            <div style={{ fontSize: 21, fontWeight: 600 }}>{a}</div>
            <div style={{ fontSize: 17, color: 'var(--muted)', marginTop: 4, lineHeight: 1.45 }}>{b}</div>
          </div>
        ))}
        <div style={{ borderLeft: '2px solid var(--teal)', paddingLeft: 20 }}>
          <div className="label">Похоже на</div>
          <div style={{ fontSize: 19, lineHeight: 1.45, marginTop: 8 }}>Чип банковской карты: терминал получает подпись, ключ остаётся в карте</div>
        </div>
      </div>
    </div>
  )
}

/* ---------- when we trust it ---------- */

export const chip: DetailSlideProps = {
  kicker: 'Device Binding · основа',
  title: <>TEE: <em>когда доверяем</em></>,
  tagline: 'Аттестация говорит, где ключ и в каком состоянии телефон',
  columns: [
    { label: 'Где есть', items: [
      <Item lead="TEE" sub="аттестация обязательна с Android 8.0" />,
      <Item lead="StrongBox" sub="Android 9+, есть не на всех телефонах" />,
      <Item lead="Secure Enclave" sub="App Attest с iOS 14" />,
    ] },
    { label: 'Доверяем, когда', color: 'var(--teal)', items: [
      <Item lead={<>Цепочка ведёт к корню Google<Ref n={1} /></>} sub="и ни один сертификат не отозван" />,
      <Item lead="Ключ в TEE или StrongBox" sub="уровень Software отвергаем" />,
      <Item lead="Загрузчик закрыт" sub="прошивка оригинальная, challenge наш" />,
    ] },
    { label: 'Ограничения', color: 'var(--red)', items: [
      <Item lead={<>Пакет и подпись APK пишет ОС<Ref n={2} /></>} sub="верно, пока ОС не взломана" />,
      <Item lead="Утёкший заводской ключ (keybox)" sub="подделывает аттестацию до отзыва" />,
      <Item lead={<>iOS не сообщает о загрузке<Ref n={3} /></>} sub="и о jailbreak, известна только версия iOS" />,
    ] },
  ],
  notes: [
    'developer.android.com/privacy-and-security/security-key-attestation',
    'Quarkslab, 08.2026, Bypassing Android Hardware Attestation',
    'developer.apple.com/documentation/devicecheck',
  ],
}

export const chipSteps = detailSteps(chip)
export const ChipSlide = ({ step }: { step: number }) => <DetailSlide {...chip} step={step} />

/* ---------- what the certificate carries, as approximate JSON ---------- */

const CHAIN = [
  { name: 'Корень Google', sub: 'его ключ Verifier знает заранее', main: false },
  { name: 'Ключ аттестации чипа', sub: 'записан на заводе или выдан Google', main: false },
  { name: 'Сертификат нашего ключа', sub: 'поля справа', main: true },
]

const JSON_LINES: [string, string?, boolean?][] = [
  ['{'],
  ['  "attestationSecurityLevel": "StrongBox",', 'TEE, StrongBox или Software'],
  ['  "attestationChallenge": "9f3a…c1",', 'наш одноразовый challenge'],
  ['  "origin": "GENERATED",', 'ключ создан в чипе'],
  ['  "rootOfTrust": {'],
  ['    "deviceLocked": true,', 'загрузчик закрыт'],
  ['    "verifiedBootState": "Verified"', 'прошивка оригинальная'],
  ['  },'],
  ['  "osPatchLevel": 202611,', 'месяц последних патчей'],
  ['  "attestationApplicationId": {', 'это поле пишет ОС, не чип', true],
  ['    "packageName": "com.example.shop",'],
  ['    "signatureDigest": "4be1…07"', 'хэш подписи APK'],
  ['  }'],
  ['}'],
]

export const certSteps = 1

export function CertSlide({ step }: { step: number }) {
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '64px 72px 0' }}>
      <Header kicker="Device Binding · сертификат" title={<>Что подписывает <em>чип</em></>} tagline="Сертификат ключа установки, упрощённо" />

      <div style={{ position: 'absolute', left: 72, top: 280, width: 400 }}>
        {CHAIN.map((c, i) => (
          <div key={c.name}>
            {i > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, height: 40, paddingLeft: 26 }}>
                <span style={{ width: 1, height: '100%', background: 'rgba(255,255,255,0.18)' }} />
                <span className="mono" style={{ fontSize: 12, color: 'var(--dim)' }}>подписывает ↓</span>
              </div>
            )}
            <div style={{ border: `1px solid ${c.main ? 'var(--teal)' : 'rgba(255,255,255,0.14)'}`, borderRadius: 12, padding: '12px 18px' }}>
              <div style={{ fontSize: 18, fontWeight: 600, color: c.main ? 'var(--teal)' : 'var(--text)' }}>{c.name}</div>
              <div style={{ fontSize: 15, color: 'var(--muted)', marginTop: 2 }}>{c.sub}</div>
            </div>
          </div>
        ))}
        <div style={{ fontSize: 15, color: 'var(--muted)', marginTop: 22, lineHeight: 1.45 }}>
          Подделать цепочку без ключа Google нельзя. В 2026 Google сменил корень, Verifier знает оба.
        </div>
      </div>

      <div style={{ position: 'absolute', left: 540, right: 72, top: 280 }}>
        <div className="label" style={{ marginBottom: 10 }}>примерно, в сертификате это ASN.1</div>
        <pre className="mono" style={{
          margin: 0, padding: '20px 24px', borderRadius: 14, border: '1px solid rgba(255,255,255,0.10)',
          background: 'rgba(8,12,22,0.85)', fontSize: 16, lineHeight: 1.62, whiteSpace: 'pre',
        }}>
          {JSON_LINES.map(([code, comment, warn], i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '470px 1fr' }}>
              <span style={{ color: 'var(--text)' }}>{code}</span>
              {comment && <span style={{ color: warn ? 'var(--amber)' : 'var(--dim)' }}>// {comment}</span>}
            </div>
          ))}
        </pre>
        <div style={{ marginTop: 22 }}>
          <Reveal on={step >= 1} label="Не видит" color="var(--red)">
            <div style={{ marginTop: 12, fontSize: 19, display: 'flex', gap: 30, flexWrap: 'wrap' }}>
              <span>Frida и hooks</span>
              <span>root через эксплойт</span>
              <span>автоматизацию UI на настоящем телефоне</span>
            </div>
          </Reveal>
        </div>
      </div>
      <Notes notes={['android.googleapis.com/attestation/root']} />
    </div>
  )
}

/* ---------- who uses it and how it is bypassed ---------- */

export const bindingDetail: DetailSlideProps = {
  kicker: 'Device Binding · детали',
  title: <>Device Binding: <em>кто использует и как обходят</em></>,
  tagline: 'Ломают украденными ключами, эксплойтами и фермами',
  columns: [
    { label: 'Кто использует', items: [
      <Item lead="Approov" sub="ключ установки в TEE и подпись запросов, по выбору Play Integrity и App Attest" />,
      <Item lead={<>Warden Supreme<Ref n={1} /></>} sub="открытый Verifier для Android и iOS" />,
      <Item lead="Play Integrity, App Attest" ex="Uber, TikTok, Stripe" />,
    ] },
    { label: 'Как обходят', color: 'var(--red)', items: [
      <Item lead={<>Утёкший keybox + TrickyStore<Ref n={2} /></>} sub="поддельная аттестация до отзыва ключа" />,
      <Item lead="Ферма устройств" sub="живой телефон подписывает, ключ не отдаёт" />,
      <Item lead="Эксплойт ОС или TEE" sub="root без разблокировки, редко и дорого" />,
    ] },
    { label: 'Чем закрывается', color: 'var(--violet)', items: [
      <Item lead="Список отзыва Google" sub="keybox отзывают от дней до месяцев" />,
      <Item lead="Лимиты на ключ установки" sub="ферма упирается в число телефонов" />,
      <Item lead="RASP-сигналы и refresh" sub="видят изменения после регистрации" />,
    ] },
  ],
  notes: ['github.com/a-sit-plus/warden-supreme', 'Guardsquare, 01.2026'],
}

export const bindingDetailSteps = detailSteps(bindingDetail)
export const BindingDetailSlide = ({ step }: { step: number }) => <DetailSlide {...bindingDetail} step={step} />
