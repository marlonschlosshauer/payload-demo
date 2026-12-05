import * as migration_20261205_133942_initial from './20261205_133942_initial'
import * as migration_20261205_144119_add_pages_links_and_modules from './20261205_144119_add_pages_links_and_modules'
import * as migration_20261205_144557_add_internal_names from './20261205_144557_add_internal_names'
import * as migration_20261205_144923_add_navigation_and_footer from './20261205_144923_add_navigation_and_footer'

export const migrations = [
  {
    up: migration_20261205_133942_initial.up,
    down: migration_20261205_133942_initial.down,
    name: '20261205_133942_initial',
  },
  {
    up: migration_20261205_144119_add_pages_links_and_modules.up,
    down: migration_20261205_144119_add_pages_links_and_modules.down,
    name: '20261205_144119_add_pages_links_and_modules',
  },
  {
    up: migration_20261205_144557_add_internal_names.up,
    down: migration_20261205_144557_add_internal_names.down,
    name: '20261205_144557_add_internal_names',
  },
  {
    up: migration_20261205_144923_add_navigation_and_footer.up,
    down: migration_20261205_144923_add_navigation_and_footer.down,
    name: '20261205_144923_add_navigation_and_footer',
  },
]
