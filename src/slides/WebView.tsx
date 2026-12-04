import { TechSlide, techSteps, type TechSlideProps } from '../deck/TechSlide'
import { DetailSlide, detailSteps, Item, type DetailSlideProps } from '../deck/DetailSlide'
import { VerdictSlide, type VerdictSlideProps } from '../deck/VerdictSlide'
import { Warn } from '../deck/ui'
import { ATTACKERS } from './attackers'

export const webview: TechSlideProps = {
  kicker: 'Как сейчас',
  title: <>WebView + <em>cookie</em></>,
  tagline: 'Браузерная проверка внутри приложения',
  lanes: [
    { id: 'app', label: 'Приложение', kind: 'app' },
    { id: 'wv', label: 'WebView', kind: 'app' },
    { id: 'edge', label: 'Qrator Edge', kind: 'edge' },
  ],
  msgs: [
    { from: 'app', to: 'edge', label: 'API-запрос', tone: 'neutral' },
    { from: 'edge', to: 'app', label: '403: нужна проверка', tone: 'bad' },
    { from: 'app', to: 'wv', label: 'открыть /validate/', tone: 'neutral' },
    { from: 'wv', to: 'edge', label: 'JS + отпечаток', tone: 'accent' },
    { from: 'edge', to: 'wv', label: 'cookie', tone: 'secret' },
    { from: 'app', to: 'edge', label: 'повтор запроса с cookie', tone: 'ok' },
  ],
  points: [
    { label: 'Доказывает', text: 'В этом процессе выполнился JS Qrator' },
    { label: 'Не доказывает', text: 'Что это оригинальное приложение на настоящем устройстве', tone: 'bad' },
  ],
  cost: { level: 2, word: 'дни' },
  evidence: 'мой разбор Android SDK, аудит Ленты',
}

export const webviewDetail: DetailSlideProps = {
  kicker: 'WebView · детали',
  title: <>WebView: <em>почему слабый основной путь</em></>,
  tagline: 'Хорош как запасной путь',
  columns: [
    { label: 'Слабые места', color: 'var(--red)', items: [
      <Item lead="Отпечаток собирается у атакующего" sub="JS работает в его процессе" />,
      <Item lead="Нет привязки к приложению" sub="/validate/ доступен любому клиенту" />,
      <Item lead="Cookie переносится" sub={<>привязка к устройству не подтверждена<Warn /></>} />,
      <Item lead="Аудит Ленты" sub="подпись проходила без челленджа" />,
    ] },
    { label: 'Интеграция', color: 'var(--amber)', items: [
      <Item lead="Мост cookie" sub="между WebView и HTTP-клиентом" />,
      <Item lead="Параллельные запросы" sub="и повтор POST после проверки" />,
      <Item lead="Две разные 403" sub="SDK должен их различать" />,
      <Item lead="Разный Chromium" sub={<>у Huawei свой и старее<Warn /></>} />,
    ] },
    { label: 'Где полезен', items: [
      <Item lead="Устройства без аттестации" sub="запасной путь" />,
      <Item lead="Step-up" sub="челлендж при высоком риске" />,
      <Item lead="Общая логика с вебом" sub="одна проверка на Edge" />,
    ] },
    { label: 'Кто делает', color: 'var(--cyan)', items: [
      <Item lead="DataDome" sub="мобильный SDK" ex="AllTrails" />,
      <Item lead="Yandex SWS" sub="cookie и JS-челлендж" ex="сервисы Яндекса" />,
      <Item lead="Qrator сейчас" ex="Лента, Спортмастер" />,
    ] },
  ],
  conclusion: 'Предлагаю оставить как запасной путь',
}

export const webviewVerdict: VerdictSlideProps = {
  kicker: 'WebView · итог',
  title: <>Кто <em>проходит</em></>,
  tagline: 'Порог только для простых скриптов',
  attackers: ATTACKERS,
  verdicts: {
    script: { status: 'partial', why: 'нужно выполнить JS, потом cookie переносится', next: 'Device Binding' },
    replay: { status: 'open', why: 'cookie живёт и переносится', next: 'подпись запроса' },
    emulator: { status: 'open', why: 'WebView работает и на эмуляторе', next: 'аттестация' },
    repack: { status: 'open', why: 'приложение не проверяется', next: 'аттестация' },
    root: { status: 'open', why: 'отпечаток подменяется в процессе', next: 'аттестация' },
    keybox: { status: 'open', why: 'проходит и без этого', next: 'runtime, поведение' },
    farm: { status: 'open', why: 'проходит и без этого', next: 'лимиты, поведение' },
  },
  conclusion: 'Отсекает только самые простые скрипты',
}

export const webviewSteps = techSteps(webview)
export const webviewDetailSteps = detailSteps(webviewDetail)
export const WebViewSlide = ({ step }: { step: number }) => <TechSlide {...webview} step={step} />
export const WebViewDetailSlide = ({ step }: { step: number }) => <DetailSlide {...webviewDetail} step={step} />
export const WebViewVerdictSlide = ({ step }: { step: number }) => <VerdictSlide {...webviewVerdict} step={step} />
