import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faArrowLeft } from '@fortawesome/free-solid-svg-icons'

export type PaginationProps = {
  min: number
  max: number
  current: number
  onChange: (value: number) => void
}

/**
 * Pagination component used to show the number of characters pages and allows to change page on application
 * @param {PaginationProps} props - Component properties
 * @param {number} props.min - Minimum page to navigate
 * @param {number} props.max - Maximum page to navigate
 * @param {number} props.current - Current selected page
 * @param {(value: number) => void} props.onChange - Function to call when user changes the selected page
 */
export default function Pagination({ min, max, current, onChange }: PaginationProps) {
  return (
    <div className="join">
      <button
        className="join-item btn btn-ghost"
        onClick={() => current > min && onChange(current - 1)}
      >
        <FontAwesomeIcon icon={faArrowLeft} />
      </button>
      <select
        value={current}
        defaultValue={current}
        className="join-item select"
        onChange={(e) => onChange(Number(e.target.value))}
      >
        {Array.from({ length: max - min }, (_, idx) => (
          <option key={idx} value={idx + 1}>
            {idx + 1}
          </option>
        ))}
      </select>
      <button
        className="join-item btn btn-ghost"
        onClick={() => current < max - 1 && onChange(current + 1)}
      >
        <FontAwesomeIcon icon={faArrowRight} />
      </button>
    </div>
  )
}
