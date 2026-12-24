import * as migration_20261224_192645_initial from './20261224_192645_initial';

export const migrations = [
  {
    up: migration_20261224_192645_initial.up,
    down: migration_20261224_192645_initial.down,
    name: '20261224_192645_initial'
  },
];
