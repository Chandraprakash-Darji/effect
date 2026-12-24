import * as Context from "../Context.ts"
import type { Random as RandomService } from "../Random.ts"

/**
 * Safe integers need 54 random bits and `draw` has only 53, so `lowBit` adds the
 * last one. Returns `undefined` for the one combination that is out of range.
 *
 * @internal
 */
export const toSafeInteger = (draw: number, lowBit: number): number | undefined => {
  const value = draw * 2 ** 54 + Number.MIN_SAFE_INTEGER + lowBit
  return value > Number.MAX_SAFE_INTEGER ? undefined : value
}

const nextIntUnsafe = (): number => toSafeInteger(Math.random(), Math.random() < 0.5 ? 0 : 1) ?? nextIntUnsafe()

/** @internal */
export const Random: Context.Reference<RandomService> = Context.Reference<RandomService>("effect/Random", {
  defaultValue: () => ({
    nextIntUnsafe,
    nextDoubleUnsafe() {
      return Math.random()
    }
  })
})

/** @internal */
export const nextBetween = (min: number, max: number, draw: number): number => {
  const value = draw * (max - min) + min
  if (value !== max || min >= max || !Number.isFinite(max)) {
    return value
  }
  // Rounding can reach the excluded endpoint even for a draw below 1.
  // Return its immediate predecessor, which is at least min for finite min < max.
  if (max === 0) {
    return -Number.MIN_VALUE
  }
  const view = new DataView(new ArrayBuffer(8))
  view.setFloat64(0, max)
  const bits = view.getBigUint64(0)
  view.setBigUint64(0, max > 0 ? bits - BigInt(1) : bits + BigInt(1))
  return view.getFloat64(0)
}
