import { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar'
import CharacterList from './components/CharacterList'

function App() {
  const [characters, setCharacters] = useState([])
  const [filteredCharacters, setFilteredCharacters] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [hasSearched, setHasSearched] = useState(false)

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        setLoading(true)
        const response = await fetch('https://rickandmortyapi.com/api/character')
        const data = await response.json()
        setCharacters(data.results)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchCharacters()
  }, [])

  const performSearch = () => {
    if (searchQuery.trim() === '') {
      setFilteredCharacters(characters)
    } else {
      const filtered = characters.filter((character) =>
        character.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
      setFilteredCharacters(filtered)
    }
    setHasSearched(true)
  }

  const handleSearch = (query) => {
    setSearchQuery(query)
  }

  const handleSearchSubmit = () => {
    performSearch()
  }

  return (
    <div className="flex flex-col gap-5 items-center bg-[#242424] w-screen h-full">
      <h1 className='text-4xl font-bold text-gray-200'>Rick and Morty Characters</h1>
      
      <SearchBar 
        searchQuery={searchQuery} 
        onSearch={handleSearch}
        onSearchSubmit={handleSearchSubmit}
      />

      {loading && <p className="text-gray-200">Loading characters...</p>}
      {error && <p className="text-red-600">Error: {error}</p>}
      
      {!loading && !error && hasSearched && (
        <div className='flex flex-col gap-5 items-center'>
          <p className="text-white/60">
            Found {filteredCharacters.length} character(s)
          </p>
          <CharacterList characters={filteredCharacters} />
        </div>
      )}
    </div>
  )
}

export default App
