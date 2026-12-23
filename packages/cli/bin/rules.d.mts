type Step = [size: number, line: number]

export const spacingSteps: string[]
export const spacingPx: number[]
export const weights: number[]
export const typeSteps: { app: Record<string, Step>; site: Record<string, Step>; reading: Record<string, Step>; focused: Record<string, Step> }
export const typeSpecial: Record<string, Step>
export const rhythm: { app: Record<string, number>; site: Record<string, number>; reading: Record<string, number>; focused: Record<string, number> }
export const readingPieces: Record<string, string[] | null>
export const sitePage: { section: number; joined: number; column: number; breakout: number; gutter: number; grow: number; growFrom: number }
