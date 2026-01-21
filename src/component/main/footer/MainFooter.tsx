import Pagination, { type PaginationProps } from '../../pagination/Pagination'

type MainFooterProps = {
  pagination: PaginationProps
}

/**
 * Footer component located at the end of application
 * @param {MainFooterProps} props - Component properties
 * @param {PaginationProps} props.pagination - Properties required to render the pagination component inside footer
 */
export default function MainFooter({ pagination }: MainFooterProps) {
  return (
    <footer className="footer shadow-neon z-9 flex flex-row justify-center">
      <Pagination {...pagination} />
    </footer>
  )
}
