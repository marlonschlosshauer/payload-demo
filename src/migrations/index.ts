import * as migration_20261205_133942_initial from './20261205_133942_initial'

export const migrations = [
  {
    up: migration_20261205_133942_initial.up,
    down: migration_20261205_133942_initial.down,
    name: '20261205_133942_initial',
  },
]
