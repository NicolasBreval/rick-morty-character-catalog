import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { type Episode, type Character, type Location } from '../../modules/data/model'
import { useEffect, useRef, useState } from 'react'
import { faX } from '@fortawesome/free-solid-svg-icons'
import CharacterInfoRow from './CharacterInfoRow'
import CharacterStatusBadge from './CharacterStatusBadge'
import { CharacterSchema, EpisodeSchema, LocationSchema } from '../../modules/data/schema'
import z from 'zod'

type CharacterCardProps = {
  character: Character
}

/**
 * Shows a some character information in a card. If is clicked, shows a dialog with more information
 * @param {CharacterCardProps} props - Properties of the component
 * @param {Character} props.character - Character to be represented in the card
 */
export default function CharacterCard({ character }: CharacterCardProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [location, setLocation] = useState<Location>()
  const [residents, setResidents] = useState<Character[]>([])
  const [episodes, setEpisodes] = useState<Episode[]>([])
  const [dialogVisible, setDialogVisible] = useState(false)

  function handleOpenDialog() {
    dialogRef.current?.showModal()
    setDialogVisible(true)
  }

  function handleCloseDialog() {
    dialogRef.current?.close()
    setDialogVisible(false)
  }

  useEffect(() => {
    async function getLocation() {
      const response = await fetch(character.location.url)

      if (response.ok) {
        const content = await response.json()
        const { data, error } = LocationSchema.safeParse(content)

        if (error) {
          console.error('Error on response structure', error)
        } else if (data) {
          const residentIds = data.residents.map((r) =>
            r.replace(import.meta.env.VITE_API_URL + '/character/', ''),
          )

          let residentList: Character[] = []

          if (residentIds.length > 0) {
            const residentsResponse = await fetch(
              import.meta.env.VITE_API_URL + '/character/' + residentIds.join(','),
            )

            if (residentsResponse.ok) {
              const content = await residentsResponse.json()
              const { data, error } = z.array(CharacterSchema).safeParse(content)

              if (error) {
                const { data, error } = CharacterSchema.safeParse(content)

                if (error) {
                  console.error('Error on response structure', error)
                } else if (data) {
                  residentList = [data]
                } else {
                  return
                }
              } else if (data) {
                residentList = data
              } else {
                return
              }
            } else {
              return
            }
          }

          setLocation(data)
          setResidents(residentList.filter((resident) => resident.id !== character.id))
        }
      }
    }

    if (dialogVisible) {
      getLocation()
    }
  }, [character.id, dialogVisible])

  useEffect(() => {
    async function getEpisodes() {
      const episodeIds = character.episode.map((e) =>
        e.replace(import.meta.env.VITE_API_URL + '/episode/', ''),
      )

      if (episodeIds.length === 0) return

      const response = await fetch(
        import.meta.env.VITE_API_URL + `/episode/${episodeIds.join(',')}`,
      )

      if (response.ok) {
        const content = await response.json()
        const { data, error } = z.array(EpisodeSchema).safeParse(content)

        if (error) {
          const { data, error } = EpisodeSchema.safeParse(content)

          if (error) {
            console.error('Error on response structure', error)
          } else if (data) {
            setEpisodes([data])
          }
        } else if (data) {
          setEpisodes(data)
        }
      }
    }

    if (dialogVisible) {
      getEpisodes()
    }
  }, [character.id, dialogVisible])

  return (
    <>
      <div
        className="card bg-base-100 card-md shadow-neon cursor-pointer"
        onClick={handleOpenDialog}
      >
        <div className="card-body">
          <div className="flex w-full flex-row items-center justify-between">
            <h2 className="card-title">{character.name}</h2>
            <CharacterStatusBadge status={character.status} />
          </div>
          <div className="flex flex-row items-start justify-start gap-5">
            <img src={character.image} className="w-[30%]" />
            <div className="flex w-full flex-col items-start justify-start overflow-hidden text-base">
              <CharacterInfoRow title="Species:" value={character.species} />
              <CharacterInfoRow title="Type:" value={character.type} />
              <CharacterInfoRow title="Gender:" value={character.gender} />
              <CharacterInfoRow title="Location:" value={character.location.name} />
            </div>
          </div>
        </div>
      </div>
      <dialog ref={dialogRef} className="modal">
        <div className="card bg-base-100 card-md shadow-neon h-[80vh] w-[80vw]">
          <div className="card-body max-h-full">
            <div className="flex flex-row items-center justify-between">
              <h2 className="text-3xl">{character.name}</h2>
              <div className="flex flex-row items-center justify-end gap-2">
                <CharacterStatusBadge status={character.status} />
                <button className="btn btn-ghost" onClick={handleCloseDialog}>
                  <FontAwesomeIcon icon={faX} />
                </button>
              </div>
            </div>
            <div className="grid flex-grow grid-cols-[1fr_3fr] gap-5 overflow-hidden">
              <div className="flex flex-grow flex-col items-start justify-start gap-5">
                <img src={character.image} />
                <div className="flex flex-col items-start justify-start gap-2 text-xl">
                  <span className="text-2xl">Character info</span>
                  <CharacterInfoRow title="Species:" value={character.species} />
                  <CharacterInfoRow title="Type:" value={character.type} />
                  <CharacterInfoRow title="Gender:" value={character.gender} />
                </div>
                <div className="flex flex-col items-start justify-start gap-2 text-xl">
                  <span className="text-2xl">Location</span>
                  <span>{location?.name}</span>
                  <span>{location?.type ? ` (${location.type})` : null}</span>
                  <span>
                    {location?.dimension === 'unknown' ? 'Unknown dimension' : location?.dimension}
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-start justify-start gap-5 overflow-hidden">
                <span className="text-2xl">Same location characters</span>
                <div className="w-full flex-none overflow-visible whitespace-nowrap">
                  <div className="scrollbar-track-gray-200 scrollbar scrollbar-thumb-primary w-full overflow-x-auto pb-8 pl-8">
                    {residents.map((resident, idx) => (
                      <div
                        key={idx}
                        className="tooltip tooltip-bottom tooltip-primary mr-5"
                        data-tip={resident.name}
                      >
                        <img src={resident.image} className="h-30 cursor-pointer" />
                      </div>
                    ))}
                  </div>
                </div>
                <span className="flex-none text-2xl">Episodes</span>
                <div className="flex min-h-0 w-full flex-grow flex-col overflow-hidden">
                  <div className="scrollbar-track-gray-200 scrollbar scrollbar-thumb-primary flex max-h-full flex-grow flex-col items-start justify-start gap-2 overflow-y-auto">
                    {episodes.map((episode, idx) => (
                      <span key={idx} className="text-lg">
                        <span className="font-bold">{episode.name}</span> ({episode.episode}) -{' '}
                        {episode.air_date.toLocaleDateString()}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  )
}
