import { TechSlide, techSteps, type TechSlideProps } from '../deck/TechSlide'
import { DetailSlide, detailSteps, Item, type DetailSlideProps } from '../deck/DetailSlide'

export const binding: TechSlideProps = {
  kicker: 'Device Binding · регистрация',
  title: <>Device <em>Binding</em></>,
  tagline: 'Ключ установки живёт в чипе',
  lanes: [
    { id: 'sdk', label: 'SDK', kind: 'app' },
    { id: 'tee', label: 'TEE', kind: 'tee' },
    { id: 'ver', label: 'Qrator Verifier', kind: 'verifier' },
  ],
  msgs: [
    { from: 'ver', to: 'sdk', label: 'challenge', tone: 'accent' },
    { from: 'sdk', to: 'tee', label: 'создать ключ', tone: 'neutral' },
    { from: 'tee', to: 'sdk', label: 'сертификат ключа', code: 'закрытый ключ остаётся в чипе', tone: 'secret' },
    { from: 'sdk', to: 'ver', label: 'цепочка до корня Google', tone: 'ok' },
    { from: 'ver', to: 'sdk', label: 'токен Qrator', tone: 'accent' },
  ],
  points: [
    { label: 'Доказывает', text: 'Ключ в чипе, оригинальное приложение, загрузчик заблокирован', tone: 'ok' },
    { label: 'Не доказывает', text: 'Что стало с устройством после регистрации' },
  ],
  cost: { level: 4, word: 'высокая' },
  evidence: 'спецификация Android, исследования',
}

export const bindingDetail: DetailSlideProps = {
  kicker: 'Device Binding · детали',
  title: <>Device Binding: <em>кто использует и как обходят</em></>,
  tagline: 'Ломают только железом',
  columns: [
    { label: 'Кто использует', items: [
      <Item lead="Play Integrity" sub="STRONG опирается на аттестацию чипа" ex="Uber, TikTok, Stripe, Google Wallet" />,
      <Item lead="Passkeys" sub="ключ в чипе телефона" ex="WhatsApp, Amazon" />,
      <Item lead="Apple App Attest" sub="тот же принцип на iOS" />,
      <Item lead="Approov" sub="аттестация в своём брокере" />,
    ] },
    { label: 'Как обходят', color: 'var(--red)', items: [
      <Item lead="Утёкший keybox + TrickyStore" sub="поддельная аттестация до отзыва ключа" />,
      <Item lead="Ферма устройств" sub="живой телефон подписывает, ключ не отдаёт" />,
      <Item lead="Эксплойт ОС или TEE" sub="root без разблокировки: редко и дорого" />,
    ] },
    { label: 'Чем закрывается', color: 'var(--violet)', items: [
      <Item lead="Список отзыва Google" sub="утёкший keybox отзывают за дни" />,
      <Item lead="Лимиты на установку" sub="ферма упирается в число телефонов" />,
      <Item lead="Runtime-сигналы и refresh" sub="видят изменения после регистрации" />,
      <Item lead="Нет аттестации" sub="низкий tier и step-up" />,
    ] },
  ],
}

export const bindingSteps = techSteps(binding)
export const bindingDetailSteps = detailSteps(bindingDetail)
export const BindingSlide = ({ step }: { step: number }) => <TechSlide {...binding} step={step} />
export const BindingDetailSlide = ({ step }: { step: number }) => <DetailSlide {...bindingDetail} step={step} />
