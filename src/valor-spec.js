// Rifle recoil table lifted from the shipped valofy.win bundle
// (skirmishConstants -> export V). The full extraction, including gun specs and
// viewmodel framing, stays out of the repo: see valor/WEAPONS.md locally.
// Angles are degrees, recoveryTau is seconds.

export const RECOIL_RUNNING = 1.8
export const RECOIL_BIAS = 0.05

export const recoilSpec = {
  vandal: {
    pattern: [0.6, 0.22, 0.4, 0.65, 0.65, 0.78, 0.74, 0.45],
    tail: 0.02,
    ceiling: 4.6,
    recoveryTau: 0.1,
  },
}
