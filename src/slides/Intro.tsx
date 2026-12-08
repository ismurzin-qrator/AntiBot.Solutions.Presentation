import { Header } from '../deck/Header'
import { DetailSlide, detailSteps, Item, type DetailSlideProps } from '../deck/DetailSlide'
import { ATTACKERS } from './attackers'

const WHO: Record<string, { what: string; cost: number }> = {
  script: { what: 'подпись или токен вычислены вне телефона', cost: 1 },
  replay: { what: 'перехваченный запрос отправлен ещё раз', cost: 1 },
  emulator: { what: 'приложение массово запущено на эмуляторах', cost: 2 },
  repack: { what: 'оригинальное приложение с вырезанными проверками', cost: 2 },
  root: { what: 'свой телефон с root, чип честно сообщает об открытом загрузчике', cost: 2 },
  keybox: { what: 'root, но аттестация чистая: утёкший ключ другого телефона или эксплойт ОС', cost: 3 },
  farm: { what: 'сотни настоящих телефонов с автоматизацией', cost: 4 },
}

const costColor = (v: number) => (v <= 2 ? 'var(--red)' : v === 3 ? 'var(--amber)' : 'var(--teal)')

export function AttackersSlide() {
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '64px 72px 0' }}>
      <Header kicker="Вступление" title={<>От кого <em>защищаться</em></>} tagline="Семь классов, по ним оцениваем каждый слой" />
      <div style={{ position: 'absolute', left: 72, right: 72, top: 268 }}>
        {ATTACKERS.map((a) => (
          <div key={a.id} style={{ display: 'grid', gridTemplateColumns: '360px 1fr 220px', alignItems: 'center', height: 62, borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <div style={{ fontSize: 20, fontWeight: 600 }}>{a.name}</div>
            <div style={{ fontSize: 17, color: 'var(--muted)' }}>{WHO[a.id].what}</div>
            <div style={{ display: 'flex', gap: 5, justifyContent: 'flex-end' }}>
              {[1, 2, 3, 4, 5].map((d) => (
                <span key={d} style={{ width: 30, height: 6, borderRadius: 3, background: d <= WHO[a.id].cost ? costColor(WHO[a.id].cost) : 'rgba(255,255,255,0.10)' }} />
              ))}
            </div>
          </div>
        ))}
        <div className="label" style={{ textAlign: 'right', marginTop: 14 }}>затраты атакующего</div>
      </div>
    </div>
  )
}

export const evaluate: DetailSlideProps = {
  kicker: 'Вступление',
  title: <>Как <em>оцениваем</em></>,
  tagline: 'Доказать, удорожить, оценить',
  columns: [
    { label: 'Доказать', items: [
      <Item lead="Криптография и железо" sub="аттестация, подпись запроса" />,
      <Item lead="Ответ: да или нет" sub="подделать можно, только украв ключ" />,
    ] },
    { label: 'Удорожить', color: 'var(--cyan)', items: [
      <Item lead="Помешать разбирать и подменять" sub="RASP, виртуализация кода, PoW" />,
      <Item lead="Ответ: сколько стоит обход" sub="от часов до недель на версию" />,
    ] },
    { label: 'Оценить', color: 'var(--magenta)', items: [
      <Item lead="Сигналы и поведение" sub="сигналы устройства, аналитика, step-up" />,
      <Item lead="Ответ: вероятность" sub="нужны данные и пороги" />,
    ] },
  ],
  conclusion: 'Цель: обход дороже выгоды от него',
}

export const evaluateSteps = detailSteps(evaluate)
export const EvaluateSlide = ({ step }: { step: number }) => <DetailSlide {...evaluate} step={step} />
