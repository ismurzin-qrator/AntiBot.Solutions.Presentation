import { DetailSlide, detailSteps, Item, Ref, type DetailSlideProps } from '../../deck/DetailSlide'

export const providers: DetailSlideProps = {
  kicker: 'Device Binding · платформы',
  title: <>Play Integrity и <em>App Attest</em></>,
  tagline: 'Android: свой Verifier, Play Integrity как доп. сигнал. iOS: App Attest',
  columns: [
    { label: 'Play Integrity · Android', color: 'var(--cyan)', items: [
      <Item lead={<>BASIC · DEVICE · STRONG<Ref n={1} /></>} sub="DEVICE: загрузчик закрыт, прошивка сертифицирована. STRONG: ещё и патчи за год" />,
      <Item lead="Приложение из Google Play" sub="PLAY_RECOGNIZED: та же сборка, что в магазине" />,
      <Item lead="Активность устройства" sub="сколько токенов за час: телефон-прокси для ботов" />,
      <Item lead="Риск окружения" sub="оверлеи, захват экрана, accessibility, Play Protect" />,
    ] },
    { label: 'App Attest · iOS', items: [
      <Item lead={<>Ключ в Secure Enclave<Ref n={2} /></>} sub="Apple подтверждает приложение и устройство" />,
      <Item lead="Assertion на запрос" sub="подпись со счётчиком против повтора" />,
      <Item lead="Fraud metric" sub="сколько ключей на устройстве за 30 дней" />,
      <Item lead={<>Ключ подписи как в Android<Ref n={3} /></>} sub="хэш его открытого ключа в challenge App Attest" />,
    ] },
    { label: 'Ограничения', color: 'var(--red)', items: [
      <Item lead="Play Integrity нужен Google Play" sub="RuStore и APK на Android 13+ теряют STRONG" />,
      <Item lead="Квота и задержка" sub="10 000 вызовов в день, сотни мс: только регистрация" />,
      <Item lead="Apple не видит загрузку и jailbreak" sub="модифицированная ОС может обойти, списка отзыва нет" />,
      <Item lead="Huawei без Google" sub="свои HUKS и Safety Detect, отдельная интеграция" />,
    ] },
  ],
  notes: [
    'developer.android.com/google/play/integrity/verdicts',
    'developer.apple.com/documentation/devicecheck',
    'github.com/a-sit-plus/warden-supreme',
  ],
}

export const providersSteps = detailSteps(providers)
export const ProvidersSlide = ({ step }: { step: number }) => <DetailSlide {...providers} step={step} />
