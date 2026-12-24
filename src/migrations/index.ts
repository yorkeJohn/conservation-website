import * as migration_20261224_190404_initial from './20261224_190404_initial';

export const migrations = [
  {
    up: migration_20261224_190404_initial.up,
    down: migration_20261224_190404_initial.down,
    name: '20261224_190404_initial'
  },
];
