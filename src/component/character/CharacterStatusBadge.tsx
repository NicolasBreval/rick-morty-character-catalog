import type { CharacterStatus } from '../../modules/data/model'

type CharacterStatusBadgeProps = {
  status: CharacterStatus
}

/**
 * Shows a badge element with the status of a character
 * @param {CharacterStatusBadgeProps} props - Component properties
 * @param {CharacterStatus} props.status - Status to be shown
 */
export default function CharacterStatusBadge({ status }: CharacterStatusBadgeProps) {
  return (
    <div
      className={`badge ${status === 'Alive' ? 'badge-success' : status === 'Dead' ? 'badge-error' : 'badge-secondary'}`}
    >
      {status.toLowerCase()}
    </div>
  )
}
