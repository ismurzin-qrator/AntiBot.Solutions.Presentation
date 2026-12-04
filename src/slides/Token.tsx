import { TechSlide, techSteps, type TechSlideProps } from '../deck/TechSlide'
import { DetailSlide, detailSteps, Item, type DetailSlideProps } from '../deck/DetailSlide'
import { Warn } from '../deck/ui'

/* ---------- request signing ---------- */

export const signing: TechSlideProps = {
  kicker: 'Device Binding · подпись запроса',
  title: <>Подпись <em>запроса</em></>,
  tagline: 'Без телефона запрос не подписать, кроме keybox',
  lanes: [
    { id: 'sdk', label: 'SDK', kind: 'app' },
    { id: 'tee', label: 'TEE', kind: 'tee' },
    { id: 'edge', label: 'Qrator Edge', kind: 'edge' },
    { id: 'origin', label: 'Origin', kind: 'origin' },
  ],
  msgs: [
    { from: 'sdk', to: 'tee', label: 'подписать', code: 'метод · путь · тело · время · nonce', tone: 'neutral' },
    { from: 'tee', to: 'sdk', label: 'подпись', tone: 'secret' },
    { from: 'sdk', to: 'edge', label: 'запрос + подпись + токен', tone: 'ok' },
    { from: 'edge', to: 'origin', label: 'проверен', tone: 'ok' },
  ],
  points: [
    { label: 'Доказывает', text: 'Запрос отправила зарегистрированная установка, его не меняли', tone: 'ok' },
    { label: 'Закрывает', text: 'Повтор, подмену тела, подпись на сервере без keybox' },
    { label: 'Не доказывает', text: 'Что за телефоном человек' },
  ],
  cost: { level: 4, word: 'нужен телефон' },
  evidence: 'RFC 9421, RFC 9530',
}

export const signingSteps = techSteps(signing)
export const SigningSlide = ({ step }: { step: number }) => <TechSlide {...signing} step={step} />

/* ---------- token ---------- */

export const token: TechSlideProps = {
  kicker: 'Токен Qrator',
  title: <>Токен: <em>Edge проверяет сам</em></>,
  tagline: 'Без похода в базу на каждый запрос',
  lanes: [
    { id: 'sdk', label: 'SDK', kind: 'app' },
    { id: 'ver', label: 'Qrator Verifier', kind: 'verifier' },
    { id: 'edge', label: 'Qrator Edge', kind: 'edge' },
  ],
  msgs: [
    { from: 'ver', to: 'sdk', label: 'токен', code: 'установка · ключ · tier · минуты', tone: 'accent' },
    { from: 'sdk', to: 'edge', label: 'запрос + токен + подпись', tone: 'ok' },
    { from: 'sdk', to: 'ver', label: 'refresh', code: 'свежие сигналы', tone: 'neutral' },
    { from: 'ver', to: 'sdk', label: 'новый токен или отказ', tone: 'accent' },
  ],
  points: [
    { label: 'Внутри', text: 'id установки, отпечаток ключа, tier, срок в минутах' },
    { label: 'Edge проверяет', text: 'Подпись токена и подпись запроса ключом из токена' },
    { label: 'Refresh нужен для', text: 'Отзыва, свежих сигналов, смены tier, ротации ключа' },
    { label: 'Вывод', text: 'Плохая установка выключается за минуты, без нагрузки на базу', tone: 'ok' },
  ],
  evidence: 'RFC 7800 (cnf), RFC 9449 (DPoP)',
}

export const tokenSteps = techSteps(token)
export const TokenSlide = ({ step }: { step: number }) => <TechSlide {...token} step={step} />

/* ---------- poisoned token ---------- */

export const poisoned: TechSlideProps = {
  kicker: 'Токен Qrator',
  title: <>Отравленный <em>токен</em></>,
  tagline: 'Атакующий не знает, что пойман',
  lanes: [
    { id: 'att', label: 'Атакующий', kind: 'attacker' },
    { id: 'ver', label: 'Qrator Verifier', kind: 'verifier' },
    { id: 'edge', label: 'Qrator Edge', kind: 'edge' },
  ],
  msgs: [
    { from: 'att', to: 'ver', label: 'регистрация', code: 'подделка обнаружена', tone: 'neutral' },
    { from: 'ver', to: 'att', label: 'токен', code: 'выглядит как обычный', tone: 'secret' },
    { from: 'att', to: 'edge', label: 'запросы', tone: 'bad' },
    { from: 'edge', to: 'att', label: 'лимит, заглушка или step-up', tone: 'bad' },
  ],
  points: [
    { label: 'Как', text: <>Tier лежит в зашифрованном токене, его видит только Edge<Warn>мой вариант</Warn></> },
    { label: 'Зачем', text: 'Атакующий не видит, какая проверка сработала, и отлаживает вслепую' },
    { label: 'Похоже делает', text: 'Approov: токен подписан неверным секретом' },
    { label: 'Вывод', text: 'Не отсекает новых атакующих, но растягивает каждую попытку обхода', tone: 'ok' },
  ],
  evidence: 'документация Approov; шифрованный tier — рассуждение',
}

export const poisonedSteps = techSteps(poisoned)
export const PoisonedSlide = ({ step }: { step: number }) => <TechSlide {...poisoned} step={step} />

/* ---------- backend ---------- */

export const backend: DetailSlideProps = {
  kicker: 'Сборка',
  title: <>Что делает <em>сервер</em></>,
  tagline: 'Verifier решает, Edge исполняет',
  columns: [
    { label: 'Verifier', color: 'var(--magenta)', items: [
      <Item lead="Challenge" sub="одноразовый, живёт минуты" />,
      <Item lead="Цепочка" sub="до корня Google, список отзыва" />,
      <Item lead="Поля → tier" sub="загрузчик, пакет, уровень чипа" />,
      <Item lead="Токены" sub="выпуск, refresh, отравление" />,
    ] },
    { label: 'Edge', color: 'var(--cyan)', items: [
      <Item lead="Токен" sub="проверка без базы" />,
      <Item lead="Подпись запроса" sub="ключом из токена" />,
      <Item lead="Повтор" sub="nonce и окно времени" />,
      <Item lead="Политика" sub="действие по tier" />,
    ] },
    { label: 'Эксплуатация', color: 'var(--amber)', items: [
      <Item lead="Корни и отзыв" sub="обновлять: Google сменил корень в 2026" />,
      <Item lead="Ключи токенов" sub="хранение и ротация" />,
      <Item lead="Лимиты" sub="регистрации на устройство и сеть" />,
      <Item lead="Метрики" sub="доли tier, отказы, аномалии" />,
    ] },
  ],
}

export const backendSteps = detailSteps(backend)
export const BackendSlide = ({ step }: { step: number }) => <DetailSlide {...backend} step={step} />
