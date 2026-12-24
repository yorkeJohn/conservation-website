import * as migration_20261224_192645_initial from './20261224_192645_initial';
import * as migration_20261224_192746_home_intro from './20261224_192746_home_intro';

export const migrations = [
  {
    up: migration_20261224_192645_initial.up,
    down: migration_20261224_192645_initial.down,
    name: '20261224_192645_initial',
  },
  {
    up: migration_20261224_192746_home_intro.up,
    down: migration_20261224_192746_home_intro.down,
    name: '20261224_192746_home_intro'
  },
];
