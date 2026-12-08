import type { SlideDef } from '../../deck/types'
import { TitleSlide } from '../Title'
import { AttackersSlide } from '../Intro'
import { HashSlide, hashSteps } from '../Hash'
import { WebViewSlide, webviewSteps } from '../WebView'
import { BindingSlide, bindingSteps } from '../DeviceBinding'
import { SigningSlide, signingSteps, TokenSlide, tokenSteps, PoisonedSlide, poisonedSteps, backend } from '../Token'
import { BindingVerdictSlide, verdictSteps } from '../Verdicts'
import { MatrixSummarySlide, matrixStepsN } from '../Assembly'
import { DetailSlide, detailSteps } from '../../deck/DetailSlide'
import { HashDetailSlide, hashDetailSteps, WebViewDetailSlide, webviewDetailSteps, NowVerdictSlide } from './Now'
import { TeeSlide, teeSteps, ChipSlide, chipSteps, CertSlide, certSteps, BindingDetailSlide, bindingDetailSteps } from './Chip'
import { ProvidersSlide, providersSteps } from './Platforms'
import { raspSlide, vmSlide, devSlide, behaviorSlide, stepupSlide, stepupDetailSlide } from './Layers'
import { TechMapSlide, techMapSteps, VendorsSlide, vendorsSteps, AaasSlide, aaasSteps } from './Market'
import { DividerSlide, EndSlide, type Divider } from './Section'

const DB = 'Device Binding'
const backendDB = { ...backend, kicker: 'Device Binding · сервер' }

const divider = (id: string, section: string, d: Divider): SlideDef => ({
  id, section, title: section, steps: 0, bare: true, render: () => <DividerSlide {...d} />,
})

/** The short version: schemas first, one slide per extra layer, market as technologies A–H. */
export const shortSlides: SlideDef[] = [
  { id: 'title', section: 'Вступление', title: 'Защита мобильного API', steps: 0, render: () => <TitleSlide /> },
  { id: 'attackers', section: 'Вступление', title: 'От кого защищаться', steps: 0, render: () => <AttackersSlide /> },

  divider('part-now', 'Как сейчас', { n: '01', title: 'Как сейчас', items: 'Hash-подпись и WebView', icon: 'app', color: 'var(--teal)' }),
  { id: 'hash', section: 'Как сейчас', title: 'Hash-подпись', steps: hashSteps, render: (s) => <HashSlide step={s} /> },
  { id: 'hash-detail', section: 'Как сейчас', title: 'Hash: почему ломается', steps: hashDetailSteps, render: (s) => <HashDetailSlide step={s} /> },
  { id: 'webview', section: 'Как сейчас', title: 'WebView + cookie', steps: webviewSteps, render: (s) => <WebViewSlide step={s} /> },
  { id: 'webview-detail', section: 'Как сейчас', title: 'WebView: детали', steps: webviewDetailSteps, render: (s) => <WebViewDetailSlide step={s} /> },
  { id: 'now-verdict', section: 'Как сейчас', title: 'WebView: итог', steps: verdictSteps, render: (s) => <NowVerdictSlide step={s} /> },

  divider('part-db', DB, { n: '02', title: 'Device Binding', items: 'TEE · регистрация · подпись запроса · токен · платформы', icon: 'tee', color: 'var(--violet)' }),
  { id: 'tee', section: DB, title: 'Что такое TEE', steps: teeSteps, render: (s) => <TeeSlide step={s} /> },
  { id: 'chip', section: DB, title: 'TEE: когда доверяем', steps: chipSteps, render: (s) => <ChipSlide step={s} /> },
  { id: 'binding', section: DB, title: 'Регистрация', steps: bindingSteps, render: (s) => <BindingSlide step={s} /> },
  { id: 'signing', section: DB, title: 'Подпись запроса', steps: signingSteps, render: (s) => <SigningSlide step={s} /> },
  { id: 'token', section: DB, title: 'Токен Qrator', steps: tokenSteps, render: (s) => <TokenSlide step={s} /> },
  { id: 'poisoned', section: DB, title: 'Отравленный токен', steps: poisonedSteps, render: (s) => <PoisonedSlide step={s} /> },
  { id: 'certificate', section: DB, title: 'Что подписывает чип', steps: certSteps, render: (s) => <CertSlide step={s} /> },
  { id: 'binding-detail', section: DB, title: 'Кто использует и как обходят', steps: bindingDetailSteps, render: (s) => <BindingDetailSlide step={s} /> },
  { id: 'providers', section: DB, title: 'Play Integrity и App Attest', steps: providersSteps, render: (s) => <ProvidersSlide step={s} /> },
  { id: 'backend', section: DB, title: 'Что делает сервер', steps: detailSteps(backendDB), render: (s) => <DetailSlide {...backendDB} step={s} /> },
  { id: 'binding-verdict', section: DB, title: 'Итог', steps: verdictSteps, render: (s) => <BindingVerdictSlide step={s} /> },

  divider('part-layers', 'Дополнительные слои', { n: '03', title: 'Дополнительные слои защиты', items: 'RASP · виртуализация кода и PoW · сигналы устройства · поведенческая аналитика · step-up', icon: 'verifier', color: 'var(--cyan)' }),
  raspSlide,
  vmSlide,
  devSlide,
  behaviorSlide,
  stepupSlide,
  stepupDetailSlide,
  { id: 'matrix', section: 'Дополнительные слои', title: 'Кто что закрывает', steps: matrixStepsN, render: (s) => <MatrixSummarySlide step={s} /> },

  divider('part-market', 'Рынок', { n: '04', title: 'Рынок', items: 'технологии A–H · кто что делает · аттестация как сервис', icon: 'edge', color: 'var(--magenta)' }),
  { id: 'tech', section: 'Рынок', title: 'Технологии A–H и SDK', steps: techMapSteps, render: (s) => <TechMapSlide step={s} /> },
  { id: 'vendors', section: 'Рынок', title: 'Кто какую комбинацию делает', steps: vendorsSteps, render: (s) => <VendorsSlide step={s} /> },
  { id: 'aaas', section: 'Рынок', title: 'Аттестация как сервис', steps: aaasSteps, render: (s) => <AaasSlide step={s} /> },
  { id: 'end', section: 'Рынок', title: 'Спасибо', steps: 0, bare: true, render: () => <EndSlide /> },
]
