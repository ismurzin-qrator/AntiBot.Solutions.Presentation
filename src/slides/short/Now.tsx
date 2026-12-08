import { DetailSlide, detailSteps, Item, type DetailSlideProps } from '../../deck/DetailSlide'
import { VerdictSlide, type VerdictSlideProps } from '../../deck/VerdictSlide'
import { Warn } from '../../deck/ui'
import { ATTACKERS } from '../attackers'

/* ---------- hash: why it breaks ---------- */

export const hashDetail: DetailSlideProps = {
  kicker: 'Как сейчас · детали',
  title: <>Hash-подпись: <em>почему ломается</em></>,
  tagline: 'Секрет в клиенте не секрет',
  columns: [
    { label: 'Слабые места', color: 'var(--red)', items: [
      <Item lead="Подпись без устройства" sub="скрипт считает hash на сервере, телефон не нужен" />,
      <Item lead="Одна соль на версию" sub="все установки подписывают одинаково" />,
      <Item lead="Метод и тело не подписаны" sub="нет nonce: повтор в окне времени" />,
    ] },
    { label: 'Аудит, 11.2026', color: 'var(--magenta)', items: [
      <Item lead="Лента" sub="соль восстановлена из APK без запуска" />,
      <Item lead="Спортмастер" sub="один hook на рутованном эмуляторе" />,
      <Item lead="Боевой edge" sub="обе подделки приняты 24–25.11" />,
    ] },
    { label: 'Кто так делает', color: 'var(--cyan)', items: [
      <Item lead="TikTok" sub="X-Gorgon снята через Frida (Check Point, 2021)" />,
      <Item lead="Pokémon GO" sub="подпись Unknown6 обошли за 3 дня (2016)" />,
    ] },
  ],
}

export const hashDetailSteps = detailSteps(hashDetail)
export const HashDetailSlide = ({ step }: { step: number }) => <DetailSlide {...hashDetail} step={step} />

/* ---------- WebView: details ---------- */

export const webviewDetail: DetailSlideProps = {
  kicker: 'WebView · детали',
  title: <>WebView: <em>сильные и слабые стороны</em></>,
  tagline: 'Хорош как запасной путь и канал step-up',
  columns: [
    { label: 'Слабые места', color: 'var(--red)', items: [
      <Item lead="Данные собираются у атакующего" sub="JS в его процессе, значения подменяются" />,
      <Item lead="Нет привязки к приложению" sub="/validate/ доступен любому клиенту" />,
      <Item lead="Токен переносится" sub={<>сверка данных из токена с устройством не подтверждена<Warn /></>} />,
    ] },
    { label: 'Где полезен', items: [
      <Item lead="Устройства без аттестации" sub="запасной путь" />,
      <Item lead="Step-up" sub="JS-проверка и CAPTCHA уже есть" />,
      <Item lead="Так же делают" sub="DataDome, Servicepipe, Yandex SWS" />,
    ] },
  ],
  notes: ['docs.qrator.net/technologies/tracking-cookie.html'],
}

export const webviewDetailSteps = detailSteps(webviewDetail)
export const WebViewDetailSlide = ({ step }: { step: number }) => <DetailSlide {...webviewDetail} step={step} />

/* ---------- both schemes: who passes ---------- */

export const nowVerdict: VerdictSlideProps = {
  kicker: 'Как сейчас · итог',
  title: <>WebView: <em>кто проходит</em></>,
  tagline: 'Hash не отсекает никого, WebView ставит частичные барьеры',
  attackers: ATTACKERS,
  verdicts: {
    script: { status: 'partial', why: 'нужно выполнить JS, потом токен переносится', next: 'Device Binding' },
    replay: { status: 'partial', why: 'токен выдаётся на время, потом нужна новая проверка', next: 'подпись запроса' },
    emulator: { status: 'partial', why: 'JS видит часть признаков, но только из WebView', next: 'аттестация' },
    repack: { status: 'open', why: 'приложение не проверяется', next: 'аттестация' },
    root: { status: 'open', why: 'данные окружения подменяются в процессе', next: 'аттестация' },
    keybox: { status: 'open', why: 'проходит и без этого', next: 'RASP, аналитика' },
    farm: { status: 'open', why: 'проходит и без этого', next: 'лимиты, аналитика' },
  },
  conclusion: 'Барьеры частичные, устройство и приложение не проверяются',
}

export const NowVerdictSlide = ({ step }: { step: number }) => <VerdictSlide {...nowVerdict} step={step} />
