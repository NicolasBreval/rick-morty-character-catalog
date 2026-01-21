import type { CharacterFilters } from '../../../modules/data/model'
import CharacterFilter from '../../filter/CharacterFilter'

type MainMenuProps = {
  logo: string
  title: string
  filter: CharacterFilters
  onChangeFilter: (newFilter: CharacterFilters) => void
}

/**
 * Menu located at the top of application, with the logo and filter button
 * @param {MainMenuProps} props - Component properties
 * @param {string} props.logo - Logo url to be shown inside main menu
 * @param {string} props.title - Title to show when user puts mouse over logo
 * @param {CharacterFilters} props.filter - Filter applied on characters to show on application
 * @param {(newFilter: CharacterFilters) => void} props.onChangeFilter - Function to call when any filter is modified
 */
export default function MainMenu({ logo, title, filter, onChangeFilter }: MainMenuProps) {
  return (
    <div className="navbar bg-base-100 shadow-neon z-9 w-full">
      <div className="h-full flex-1">
        <img src={logo} title={title} className="h-full p-1" />
      </div>
      <div className="flex h-full flex-none flex-col items-end justify-end pb-5">
        <CharacterFilter filter={filter} onChange={onChangeFilter} />
      </div>
    </div>
  )
}
