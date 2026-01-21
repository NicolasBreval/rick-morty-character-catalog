import type { Character } from '../../modules/data/model'
import CharacterCard from './CharacterCard'

type CharacterCardContainerProps = {
  characters: Character[]
}

/**
 * Container used to accommodate multiple CharacterCard components
 * @param {CharacterCardContainerProps} props - Properties of the component
 * @param {Character[]} props.characters - List of characters to be shown inside container as cards
 * @returns
 */
export default function CharacterCardContainer({ characters }: CharacterCardContainerProps) {
  return (
    <div className="scrollbar-track-gray-200 scrollbar scrollbar-thumb-primary grid w-full grid-cols-1 gap-10 overflow-y-auto p-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {characters.map((character, idx) => (
        <CharacterCard key={idx} character={character} />
      ))}
    </div>
  )
}
