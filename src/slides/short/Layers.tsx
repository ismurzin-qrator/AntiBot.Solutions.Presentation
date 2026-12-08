import { TechSlide, techSteps, type Point, type TechSlideProps } from '../../deck/TechSlide'
import { DetailSlide, detailSteps, Item, type DetailSlideProps } from '../../deck/DetailSlide'
import type { SlideDef } from '../../deck/types'
import { behavior, runtime, stepup, telemetry, vm, type Layer } from '../Layers'

const SECTION = 'Дополнительные слои'

/** One schema slide per layer: the full deck's main slide with "who does it" in place of the detail slide. */
function schema(l: Layer, points: Point[]): SlideDef {
  const main: TechSlideProps = { ...l.main, points }
  return { id: l.id, section: SECTION, title: l.name, steps: techSteps(main), render: (s) => <TechSlide {...main} step={s} /> }
}

const who = (text: string): Point => ({ label: 'Кто делает', text })

export const raspSlide = schema(runtime, [
  { label: 'Доказывает', text: 'В момент проверки нет видимых следов root, hooks, отладчика' },
  { label: 'Не доказывает', text: 'Что следы не спрятали: Shamiko, скрытый Frida', tone: 'bad' },
  { label: 'Принцип', text: 'Решает сервер: локальную проверку убирают одним патчем', tone: 'ok' },
  who('Approov, Guardsquare, Promon, Appdome, freeRASP'),
])

export const vmSlide = schema(vm, [
  { label: 'Виртуализация', text: 'Логику сбора сигналов не прочитать статически, и она меняется' },
  { label: 'PoW', text: 'Каждый запрос стоит CPU: дорого для массового трафика' },
  { label: 'Не даёт', text: 'Защиты редких дорогих операций: PoW для них дёшев', tone: 'bad' },
  who('Kasada, Akamai, HUMAN, DroidGuard у Google'),
])

export const devSlide = schema(telemetry, [
  { label: 'Даёт', text: 'Отличает живой телефон от стенда и фермы' },
  { label: 'Сверка', text: 'Модель и патч из аттестации против данных ОС', tone: 'ok' },
  { label: 'Не даёт', text: 'Ответа по одному признаку: работает статистика', tone: 'bad' },
  who('HUMAN, Akamai, F5, Fingerprint, SEON'),
])

export const behaviorSlide = schema(behavior, [
  { label: 'Видит', text: 'Ритм, порядок шагов, граф установок, сетей и аккаунтов' },
  { label: 'Управляет', text: 'Tier установки: лимит, задержка, step-up', tone: 'ok' },
  { label: 'Не видит', text: 'Медленную аккуратную атаку', tone: 'bad' },
  who('Akamai, DataDome, HUMAN, BioCatch в антифроде'),
])

export const stepupSlide: SlideDef = {
  id: stepup.id, section: SECTION, title: stepup.name, steps: techSteps(stepup.main),
  render: (s) => <TechSlide {...stepup.main} step={s} />,
}

export const stepupDetail: DetailSlideProps = {
  kicker: 'Step-up · детали',
  title: <>Step-up: <em>когда и чем</em></>,
  tagline: 'Канал для челленджа у Qrator уже есть',
  columns: [
    { label: 'Когда включается', items: [
      <Item lead="Высокий риск установки" sub="по оценке поведенческой аналитики" />,
      <Item lead="Низкий tier" sub="нет аттестации, старые патчи" />,
      <Item lead="Дорогие операции" sub="вход, перевод, промокод" />,
    ] },
    { label: 'Чем подтверждаем', color: 'var(--cyan)', items: [
      <Item lead="Биометрия через ключ" sub="BIOMETRIC_STRONG: ключ работает только после касания" />,
      <Item lead="Qrator WebView" sub="готовая JS-проверка и CAPTCHA, работает и без аттестации" />,
      <Item lead="PoW" sub="невидимо, стоит CPU" />,
    ] },
    { label: 'Как обходят', color: 'var(--red)', items: [
      <Item lead="Решатели капчи" sub="люди и ML за деньги" />,
      <Item lead="Люди на ферме" sub="подтверждают за плату" />,
      <Item lead="Биометрия на ферме" sub="владелец телефона подтверждает сам" />,
    ] },
  ],
  conclusion: 'Атака упирается в оплату людей',
}

export const stepupDetailSlide: SlideDef = {
  id: 'stepup-detail', section: SECTION, title: 'Step-up: когда и чем', steps: detailSteps(stepupDetail),
  render: (s) => <DetailSlide {...stepupDetail} step={s} />,
}
