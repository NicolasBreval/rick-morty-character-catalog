type CharacterInfoRowProps = {
  title: string
  value?: string
}

/**
 * Component used multiple times inside CharacterCard, it shows some information in a line
 * @param {CharacterInfoRowProps} props - Component properties
 * @param {string} props.title - Title of the information to show
 * @param {string} props.value - Value of the information to show
 */
export default function CharacterInfoRow({ title, value }: CharacterInfoRowProps) {
  return (
    <div className="flex w-full flex-row items-center justify-start gap-5">
      <span className="font-bold">{title}</span>
      <span className="truncate" title={value}>
        {value}
      </span>
    </div>
  )
}
