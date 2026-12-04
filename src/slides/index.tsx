import type { SlideDef } from '../deck/types'
import { TitleSlide } from './Title'
import { AttackersSlide, EvaluateSlide, evaluateSteps } from './Intro'
import { HashSlide, hashSteps, HashDetailSlide, hashDetailSteps } from './Hash'
import { WebViewSlide, webviewSteps, WebViewDetailSlide, webviewDetailSteps, WebViewVerdictSlide } from './WebView'
import { BindingSlide, bindingSteps, BindingDetailSlide, bindingDetailSteps } from './DeviceBinding'
import { CertSlide, certSteps } from './Attestation'
import { SigningSlide, signingSteps, TokenSlide, tokenSteps, PoisonedSlide, poisonedSteps, BackendSlide, backendSteps } from './Token'
import { HashVerdictSlide, BindingVerdictSlide, verdictSteps } from './Verdicts'
import { ProvidersSlide, providersSteps } from './Providers'
import { layerDefs } from './Layers'
import { MatrixSummarySlide, matrixStepsN, SdkSlide, E2ESlide, e2eSteps, LadderSlide, ladderSteps, OptionsSlide, optionsSteps } from './Assembly'
import { MarketSlide, marketSteps, CompareSlide, compareSteps, ServicepipeSlide, servicepipeSteps, AaasSlide, aaasSteps, RustoreSlide, rustoreSteps, QuestionsSlide, SourcesSlide } from './Market'

const DB = 'Device Binding'

export const slides: SlideDef[] = [
  { id: 'title', section: 'Вступление', title: 'Защита мобильного API', steps: 0, render: () => <TitleSlide /> },
  { id: 'attackers', section: 'Вступление', title: 'От кого защищаться', steps: 0, render: () => <AttackersSlide /> },
  { id: 'evaluate', section: 'Вступление', title: 'Как оцениваем', steps: evaluateSteps, render: (s) => <EvaluateSlide step={s} /> },

  { id: 'hash', section: 'Как сейчас', title: 'Hash-подпись', steps: hashSteps, render: (s) => <HashSlide step={s} /> },
  { id: 'hash-detail', section: 'Как сейчас', title: 'Hash: почему ломается', steps: hashDetailSteps, render: (s) => <HashDetailSlide step={s} /> },
  { id: 'hash-verdict', section: 'Как сейчас', title: 'Hash: итог', steps: verdictSteps, render: (s) => <HashVerdictSlide step={s} /> },
  { id: 'webview', section: 'Как сейчас', title: 'WebView + cookie', steps: webviewSteps, render: (s) => <WebViewSlide step={s} /> },
  { id: 'webview-detail', section: 'Как сейчас', title: 'WebView: детали', steps: webviewDetailSteps, render: (s) => <WebViewDetailSlide step={s} /> },
  { id: 'webview-verdict', section: 'Как сейчас', title: 'WebView: итог', steps: verdictSteps, render: (s) => <WebViewVerdictSlide step={s} /> },

  { id: 'binding', section: DB, title: 'Регистрация', steps: bindingSteps, render: (s) => <BindingSlide step={s} /> },
  { id: 'certificate', section: DB, title: 'Что подписывает чип', steps: certSteps, render: (s) => <CertSlide step={s} /> },
  { id: 'signing', section: DB, title: 'Подпись запроса', steps: signingSteps, render: (s) => <SigningSlide step={s} /> },
  { id: 'binding-detail', section: DB, title: 'Кто использует и как обходят', steps: bindingDetailSteps, render: (s) => <BindingDetailSlide step={s} /> },
  { id: 'binding-verdict', section: DB, title: 'Итог', steps: verdictSteps, render: (s) => <BindingVerdictSlide step={s} /> },
  { id: 'token', section: DB, title: 'Токен Qrator', steps: tokenSteps, render: (s) => <TokenSlide step={s} /> },
  { id: 'poisoned', section: DB, title: 'Отравленный токен', steps: poisonedSteps, render: (s) => <PoisonedSlide step={s} /> },
  { id: 'providers', section: DB, title: 'Платформенные провайдеры', steps: providersSteps, render: (s) => <ProvidersSlide step={s} /> },

  ...layerDefs,

  { id: 'matrix', section: 'Сборка', title: 'Кто что закрывает', steps: matrixStepsN, render: (s) => <MatrixSummarySlide step={s} /> },
  { id: 'sdk', section: 'Сборка', title: 'SDK', steps: 0, render: () => <SdkSlide /> },
  { id: 'e2e', section: 'Сборка', title: 'Весь поток', steps: e2eSteps, render: (s) => <E2ESlide step={s} /> },
  { id: 'backend', section: 'Сборка', title: 'Что делает сервер', steps: backendSteps, render: (s) => <BackendSlide step={s} /> },
  { id: 'ladder', section: 'Сборка', title: 'Как ломают всё вместе', steps: ladderSteps, render: (s) => <LadderSlide step={s} /> },
  { id: 'options', section: 'Сборка', title: 'Варианты SDK', steps: optionsSteps, render: (s) => <OptionsSlide step={s} /> },

  { id: 'market', section: 'Рынок', title: 'Шесть подходов', steps: marketSteps, render: (s) => <MarketSlide step={s} /> },
  { id: 'compare', section: 'Рынок', title: 'Сравнение с референсами', steps: compareSteps, render: (s) => <CompareSlide step={s} /> },
  { id: 'servicepipe', section: 'Рынок', title: 'Servicepipe и Qrator', steps: servicepipeSteps, render: (s) => <ServicepipeSlide step={s} /> },
  { id: 'aaas', section: 'Рынок', title: 'Аттестация как сервис', steps: aaasSteps, render: (s) => <AaasSlide step={s} /> },
  { id: 'rustore', section: 'Рынок', title: 'Аттестация как сервис: RuStore', steps: rustoreSteps, render: (s) => <RustoreSlide step={s} /> },
  { id: 'questions', section: 'Обсуждение', title: 'Вопросы', steps: 0, render: () => <QuestionsSlide /> },
  { id: 'sources', section: 'Обсуждение', title: 'Источники', steps: 0, render: () => <SourcesSlide /> },
]
