import { DetailSlide, detailSteps, Item, type DetailSlideProps } from '../deck/DetailSlide'
import { Warn } from '../deck/ui'

export const providers: DetailSlideProps = {
  kicker: 'Device Binding · платформы',
  title: <>Платформенные <em>провайдеры</em></>,
  tagline: 'Свой Verifier закрывает основное',
  columns: [
    { label: 'Play Integrity · опционально', color: 'var(--cyan)', items: [
      <Item lead="Сигналы Google" sub="Play Protect, лицензия, активность устройства" />,
      <Item lead="Нужен Google Play" sub="RuStore и APK на Android 13+ получают UNLICENSED" />,
      <Item lead="Квота и задержка" sub="сотни мс на запрос, лимит вызовов" />,
    ] },
    { label: 'HMS · опционально', color: 'var(--violet)', items: [
      <Item lead="Huawei без Google" sub="Safety Detect, аттестация HarmonyOS" />,
      <Item lead={<>Покрытие и качество<Warn /></>} sub="не проверены" />,
    ] },
    { label: 'App Attest · iOS', items: [
      <Item lead="Обязателен на iOS" sub="ключ в Secure Enclave, аттестация Apple" />,
      <Item lead="Assertion на запрос" sub="счётчик против повтора" />,
      <Item lead="Предел" sub="Apple: модифицированная ОС может обойти" />,
    ] },
  ],
  conclusion: 'Android: свой Verifier и опциональные сигналы. iOS: App Attest',
}

export const providersSteps = detailSteps(providers)
export const ProvidersSlide = ({ step }: { step: number }) => <DetailSlide {...providers} step={step} />
