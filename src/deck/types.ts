import type { ReactNode } from 'react'

export interface SlideDef {
  id: string
  section: string
  title: string
  /** Number of extra reveal steps inside the slide (0 = static slide). */
  steps: number
  render: (step: number) => ReactNode
  /** The slide draws its own rings: the background hides its circles. */
  bare?: boolean
}
