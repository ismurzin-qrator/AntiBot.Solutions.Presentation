import type { Attacker } from '../deck/VerdictSlide'

/** One attacker list for every verdict slide, so the audience sees the red shrink layer by layer. */
export const ATTACKERS: Attacker[] = [
  { id: 'script', name: 'Скрипт на сервере' },
  { id: 'replay', name: 'Повтор перехваченного' },
  { id: 'emulator', name: 'Эмулятор' },
  { id: 'repack', name: 'Перепакованное приложение' },
  { id: 'root', name: 'Root, загрузчик открыт', hint: 'чип честно отвечает: загрузчик открыт' },
  { id: 'keybox', name: 'Root + keybox или эксплойт', hint: 'украденный ключ или взломанная ОС: «загрузчик закрыт»' },
  { id: 'farm', name: 'Ферма настоящих телефонов' },
]

/** What Device Binding already cuts off; later layers are judged on the rest. */
export const DB_BASE = { label: 'Device Binding', ids: ['script', 'replay', 'emulator', 'repack', 'root'] }
