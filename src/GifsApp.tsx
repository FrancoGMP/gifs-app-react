import { CustomHeader } from './shared/components/CustomHeader'
import { SearchBar } from './shared/components/SearchBar'
import { PreviousSearches } from './gifs/PreviousSearches'
import { GifsList } from './gifs/GifsList'


import { useGifs } from './gifs/hooks/useGifs'

export const GifsApp = () => {

    const {
        handleSearch,
        searches,
        handleTermClicked,
        gifs,
    } = useGifs();



    return (

        <>
            {/* {Header}  */}
            <CustomHeader title='Buscador de Gifs' description='Descubre los mejores gifs' />

            {/* {search} */}

            <SearchBar
                placeholder='busque'
                onQuery={handleSearch}
            />

            {/* {busquedas previas} */}

            <PreviousSearches
                searches={searches}
                onLabelClick={handleTermClicked} />

            {/* {gifs} */}
            <GifsList gifs={gifs} />


        </>
    )
}
