import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { CharacterFilters } from '../../modules/data/model'
import { faFilter } from '@fortawesome/free-solid-svg-icons'

type CharacterFilterProps = {
  filter: CharacterFilters
  onChange: (newFilter: CharacterFilters) => void
}

type CharacterFilterInputProps = {
  title: string
  value?: string
  onChange: (value: string) => void
}

/**
 * An input element to specify a filter on application. Allows to specify the value of any filter on characters filter set.
 * @param {CharacterFilterInputProps} props - Component properties
 * @param {string} props.title - Title to specify the kind of input
 * @param {string} props.value - Current value of the filter applied on this input
 * @param {(value: string) => void} props.onChange - Function to call when the filter input changes its value
 */
function CharacterFilterInput({ title, value, onChange }: CharacterFilterInputProps) {
  return (
    <li className="flex flex-row items-center justify-between gap-5">
      <span>{title}:</span>
      <input
        name="name-filter"
        type="text"
        value={value}
        className="border"
        onChange={(e) => onChange(e.target.value)}
      />
    </li>
  )
}

/**
 * Component used to show and modify the filters applied on application to show characters
 * @param {CharacterFilterProps} props - Component properties
 * @param {CharacterFilters} props.filter - Filters applied on application to filter characters
 * @param {(newFilter: CharacterFilters) => void} props.onChange - Function to call when some filter changes
 */
export default function CharacterFilter({ filter, onChange }: CharacterFilterProps) {
  return (
    <>
      <button
        className="btn btn-ghost"
        popoverTarget="filter-popover"
        style={{ anchorName: '--anchor-1' }}
      >
        <FontAwesomeIcon icon={faFilter} />
      </button>
      <ul
        className="dropdown dropdown-end menu rounded-box bg-base-100 flex flex-col gap-2"
        popover="auto"
        id="filter-popover"
        style={{ positionAnchor: '--anchor-1' }}
      >
        <CharacterFilterInput
          title={'Name'}
          value={filter.name}
          onChange={(name) => onChange({ ...filter, name })}
        />
        <CharacterFilterInput
          title={'Specie'}
          value={filter.species}
          onChange={(species) => onChange({ ...filter, species })}
        />
        <CharacterFilterInput
          title={'Location'}
          value={filter.location}
          onChange={(location) => onChange({ ...filter, location })}
        />
      </ul>
    </>
  )
}
