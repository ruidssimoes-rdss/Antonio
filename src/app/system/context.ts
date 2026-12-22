import { createContext, useContext } from "react"

// Opens Search from anywhere in a page (the not found page's button).
const SearchContext = createContext<(() => void) | null>(null)
const useOpenSearch = () => useContext(SearchContext)

export { SearchContext, useOpenSearch }
