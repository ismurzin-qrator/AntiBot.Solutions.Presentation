import { TechSlide, techSteps, type TechSlideProps } from '../deck/TechSlide'
import { DetailSlide, detailSteps, Item, Ref, type DetailSlideProps } from '../deck/DetailSlide'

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
  tagline: 'Ломают украденными ключами, эксплойтами и фермами',
  columns: [
    { label: 'Кто использует', items: [
      <Item lead="Play Integrity" sub="STRONG опирается на аттестацию чипа" ex="Uber, TikTok, Stripe, Google Wallet" />,
      <Item lead="Apple App Attest" sub="тот же принцип на iOS" />,
      <Item lead="Approov" sub="аттестация в своём брокере" />,
      <Item lead="LINE" sub="свой сервис аттестации, с декабря 2023" />,
    ] },
    { label: 'Как обходят', color: 'var(--red)', items: [
      <Item lead={<>Утёкший keybox + TrickyStore<Ref n={1} /></>} sub="поддельная аттестация до отзыва ключа" />,
      <Item lead="Ферма устройств" sub="живой телефон подписывает, ключ не отдаёт" />,
      <Item lead={<>Эксплойт ОС или TEE<Ref n={2} /></>} sub="root без разблокировки: редко и дорого" />,
    ] },
    { label: 'Чем закрывается', color: 'var(--violet)', items: [
      <Item lead={<>Список отзыва Google<Ref n={3} /></>} sub="утёкший keybox отзывают от дней до месяцев" />,
      <Item lead="Лимиты на ключ установки" sub="ферма упирается в число телефонов" />,
      <Item lead="Сверка цепочки с моделью" sub="и строгая проверка загрузки" />,
      <Item lead="Runtime-сигналы и refresh" sub="видят изменения после регистрации" />,
      <Item lead={<>Нет аттестации<Ref n={4} /></>} sub="низкий tier и step-up" />,
    ] },
  ],
  notes: [
    'Guardsquare, январь 2026: keybox расходятся через Magisk-модули и форумы; Remote Key Attestation держит keybox на хост-телефоне и обслуживает им многих клиентов',
    'По словам автора snapcap, публичных извлечений не было с CVE-2022-20233 (2022)',
    'Warden Supreme: дни или пара недель после массовой огласки; Licel, август 2026: злоупотребляемые ключи видят в среднем на 2 месяца раньше',
    'Android Developers: аттестация обязательна с Android 8.0; на старых устройствах и без GMS её может не быть',
  ],
}

export const bindingSteps = techSteps(binding)
export const bindingDetailSteps = detailSteps(bindingDetail)
export const BindingSlide = ({ step }: { step: number }) => <TechSlide {...binding} step={step} />
export const BindingDetailSlide = ({ step }: { step: number }) => <DetailSlide {...bindingDetail} step={step} />
