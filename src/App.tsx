import MainMenu from './component/main/menu/MainMenu'
import { useApiStore } from './modules/data/hooks'
import { useEffect } from 'react'
import logo from './assets/img/logo.png'
import MainFooter from './component/main/footer/MainFooter'
import CharacterCardContainer from './component/character/CharacterContainer'

function App() {
  const { firstLoading, fetchData, data, pages, current, setPage, lastFilter } = useApiStore()

  useEffect(() => {
    if (firstLoading) {
      fetchData({})
    }
  }, [firstLoading])

  return (
    <>
      <MainMenu
        logo={logo}
        title={'Rick & Morty Character Catalog'}
        filter={lastFilter || {}}
        onChangeFilter={(filter) => fetchData(filter)}
      />
      <CharacterCardContainer characters={data} />
      <MainFooter
        pagination={{
          max: pages,
          min: pages > 0 ? 1 : 0,
          current: current || 0,
          onChange: (value) => setPage(value),
        }}
      />
    </>
  )
}

export default App
