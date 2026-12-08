import { TechSlide, techSteps, type TechSlideProps } from '../deck/TechSlide'
import { DetailSlide, detailSteps, Item, type DetailSlideProps } from '../deck/DetailSlide'

export const hash: TechSlideProps = {
  kicker: 'Как сейчас',
  title: <>Hash-подпись: <em>одна соль</em> на всех</>,
  tagline: 'Подделка без устройства',
  lanes: [
    { id: 'att', label: 'Атакующий', kind: 'attacker' },
    { id: 'app', label: 'Приложение', kind: 'app' },
    { id: 'edge', label: 'Qrator Edge', kind: 'edge' },
    { id: 'origin', label: 'Origin', kind: 'origin' },
  ],
  msgs: [
    { from: 'app', to: 'edge', label: 'запрос + hash', code: 'md5(соль + url + время)', tone: 'ok' },
    { from: 'edge', to: 'origin', label: 'пропущен', tone: 'ok' },
    { from: 'app', to: 'att', label: 'соль извлечена', tone: 'secret' },
    { from: 'att', to: 'edge', label: 'подделка', code: 'скрипт, без телефона', tone: 'bad' },
    { from: 'edge', to: 'origin', label: 'пропущена', tone: 'bad' },
  ],
  points: [
    { label: 'Доказывает', text: 'Только знание соли этой версии' },
    { label: 'Не доказывает', text: 'Установку, устройство, целостность приложения', tone: 'bad' },
  ],
  cost: { level: 1, word: 'часы' },
  evidence: 'мой эксперимент, 11.2026',
}

export const hashDetail: DetailSlideProps = {
  kicker: 'Как сейчас · детали',
  title: <>Hash-подпись: <em>почему ломается</em></>,
  tagline: 'Секрет в клиенте не секрет',
  columns: [
    { label: 'Слабые места', color: 'var(--red)', items: [
      <Item lead="Подпись без устройства" sub="скрипт считает hash на сервере, телефон не нужен" />,
      <Item lead="Одна соль на версию" sub="все установки подписывают одинаково" />,
      <Item lead="Метод и тело не подписаны" sub="у Ленты не подписан и query" />,
      <Item lead="Нет nonce" sub="токен повторяется в окне времени" />,
      <Item lead="Разные коды отказа" sub="подсказывают, что исправить в подделке" />,
    ] },
    { label: 'Аудит, 11.2026', color: 'var(--magenta)', items: [
      <Item lead="Лента" sub="соль восстановлена статически, без запуска" />,
      <Item lead="Спортмастер" sub="один hook на рутованном эмуляторе" />,
      <Item lead="Боевой edge" sub="обе подделки приняты 24–25.11" />,
      <Item lead="Слепое повторение" sub="подделка воспроизведена по одному APK" />,
    ] },
    { label: 'Как обходят', color: 'var(--amber)', items: [
      <Item lead="Статический разбор APK" sub="часы, бесплатные инструменты" />,
      <Item lead="Один hook в рантайме" sub="если соль спрятана или зависит от подписи" />,
      <Item lead="Серверный скрипт" sub="ни устройств, ни эмуляторов" />,
    ] },
    { label: 'Кто так делает', color: 'var(--cyan)', items: [
      <Item lead="TikTok" sub="X-Gorgon в нативной библиотеке, снята через Frida (Check Point, 2021)" />,
      <Item lead="Instagram" sub="HMAC тела ключом из APK (2016)" />,
      <Item lead="Pokémon GO" sub="подпись Unknown6: обошли за 3 дня (2016)" />,
    ] },
  ],
}

export const hashSteps = techSteps(hash)
export const hashDetailSteps = detailSteps(hashDetail)
export const HashSlide = ({ step }: { step: number }) => <TechSlide {...hash} step={step} />
export const HashDetailSlide = ({ step }: { step: number }) => <DetailSlide {...hashDetail} step={step} />
