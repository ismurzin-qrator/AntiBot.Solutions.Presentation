import { VerdictSlide, verdictSteps, type VerdictSlideProps } from '../deck/VerdictSlide'
import { ATTACKERS } from './attackers'

export const hashVerdict: VerdictSlideProps = {
  kicker: 'Hash · итог',
  title: <>Кто <em>проходит</em></>,
  tagline: 'Проходят все',
  attackers: ATTACKERS,
  verdicts: {
    script: { status: 'open', why: 'соль из APK, подпись без телефона', next: 'Device Binding' },
    replay: { status: 'open', why: 'нет nonce, окно времени', next: 'подпись запроса' },
    emulator: { status: 'open', why: 'устройство не проверяется', next: 'аттестация' },
    repack: { status: 'open', why: 'подпись APK не проверяется', next: 'аттестация' },
    root: { status: 'open', why: 'состояние устройства неизвестно', next: 'аттестация' },
    keybox: { status: 'open', why: 'проходит и без этого', next: 'runtime, поведение' },
    farm: { status: 'open', why: 'проходит и без этого', next: 'лимиты, поведение' },
  },
  conclusion: 'Hash не отсекает ни один класс атакующих',
}

export const bindingVerdict: VerdictSlideProps = {
  kicker: 'Device Binding · итог',
  title: <>Что даёт <em>Device Binding</em></>,
  tagline: 'Масштаб теперь стоит телефонов',
  attackers: ATTACKERS,
  verdicts: {
    script: { status: 'closed', why: 'без чипа не зарегистрироваться и не подписать запрос' },
    replay: { status: 'closed', why: 'nonce и время в подписи' },
    emulator: { status: 'closed', why: 'нет аппаратного ключа и цепочки Google' },
    repack: { status: 'closed', why: 'в сертификате чужая подпись APK' },
    root: { status: 'closed', why: 'загрузчик открыт, а разблокировка стирает ключи' },
    keybox: { status: 'open', why: 'аттестация подделана или ОС взломана после загрузки', next: 'отзыв, патчи, лимиты, runtime' },
    farm: { status: 'open', why: 'настоящие чипы, телефон подписывает по команде', next: 'лимиты, поведение, step-up' },
  },
  conclusion: 'Остаются обманутая аттестация и настоящие телефоны',
}

export const HashVerdictSlide = ({ step }: { step: number }) => <VerdictSlide {...hashVerdict} step={step} />
export const BindingVerdictSlide = ({ step }: { step: number }) => <VerdictSlide {...bindingVerdict} step={step} />
export { verdictSteps }
