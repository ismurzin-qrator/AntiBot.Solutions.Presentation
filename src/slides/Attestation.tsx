import { motion } from 'framer-motion'
import { Header } from '../deck/Header'
import { Notes, Reveal } from '../deck/DetailSlide'

/* ---------- what the certificate carries ---------- */

const CHAIN = [
  { name: 'Корень Google', sub: 'Verifier знает его заранее' },
  { name: 'Промежуточные', sub: 'Google или производитель' },
  { name: 'Ключ аттестации', sub: 'в чипе, выдан Google или заводом' },
  { name: 'Сертификат ключа установки', sub: 'поля справа', main: true },
]

const GROUPS: { label: string; color?: string; lines: string[]; note?: string }[] = [
  { label: 'Ключ', lines: ['TEE или StrongBox', 'не экспортируется'] },
  { label: 'Приложение', lines: ['имя пакета', 'хэш подписи APK'], note: 'заполняет ОС: верно при закрытом загрузчике ¹' },
  { label: 'Устройство', lines: ['загрузчик заблокирован', 'verified boot', 'версия ОС и патчи'] },
  { label: 'Свежесть и отзыв', lines: ['одноразовый challenge Verifier', 'серийник по списку отзыва Google'] },
]

export const certSteps = GROUPS.length + 1

export function CertSlide({ step }: { step: number }) {
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '64px 72px 0' }}>
      <Header
        kicker="Device Binding · сертификат"
        title={<>Что подписывает <em>чип</em></>}
        tagline="Подделать можно украденным ключом аттестации или эксплойтом ОС"
      />

      <div style={{ position: 'absolute', left: 72, top: 286, width: 400 }}>
        {CHAIN.map((c, i) => (
          <div key={c.name}>
            {i > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, height: 40, paddingLeft: 26 }}>
                <span style={{ width: 1, height: '100%', background: 'rgba(255,255,255,0.18)' }} />
                <span className="mono" style={{ fontSize: 12, color: 'var(--dim)' }}>подписывает ↓</span>
              </div>
            )}
            <div style={{
              border: `1px solid ${c.main ? 'var(--teal)' : 'rgba(255,255,255,0.14)'}`,
              borderRadius: 12, padding: '12px 18px',
            }}>
              <div style={{ fontSize: 18, fontWeight: 600, color: c.main ? 'var(--teal)' : 'var(--text)' }}>{c.name}</div>
              <div style={{ fontSize: 15, color: 'var(--muted)', marginTop: 2 }}>{c.sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', left: 560, right: 72, top: 286, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '34px 56px' }}>
        {GROUPS.map((g, i) => (
          <Reveal key={g.label} on={i < step} label={g.label} color={g.color}>
            <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {g.lines.map((l) => <div key={l} style={{ fontSize: 19 }}>{l}</div>)}
              {g.note && <div style={{ fontSize: 15, color: 'var(--muted)', marginTop: 2 }}>{g.note}</div>}
            </div>
          </Reveal>
        ))}
        <div style={{ gridColumn: '1 / -1' }}>
          <Reveal on={step > GROUPS.length} label="Не видит" color="var(--red)">
            <motion.div style={{ marginTop: 14, fontSize: 19, display: 'flex', gap: 34, flexWrap: 'wrap' }}>
              <span>Frida и hooks</span>
              <span>root через эксплойт</span>
              <span>автоматизацию UI на настоящем телефоне</span>
              <span style={{ color: 'var(--muted)' }}>→ RASP и поведенческая аналитика</span>
            </motion.div>
          </Reveal>
        </div>
      </div>
      <Notes notes={['Quarkslab, август 2026: пакет и подпись записывает ОС, чип их не проверяет']} />
    </div>
  )
}
