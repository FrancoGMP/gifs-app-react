import { useRef, useState } from 'react'
import { getGifsByQuery } from '../actions/get-gifs-by-query.action';
import type { Gif } from '../interfaces/gif.interfaces';

/* const gifsCache: Record<string, Gif[]> = {} */

export const useGifs = () => {
    const [gifs, setGifs] = useState<Gif[]>([])

    const [searches, setSearches] = useState<string[]>([]);

    const gifsCache = useRef<Record<string, Gif[]>>({});



    const handleTermClicked = async (term: string) => {
        if (gifsCache.current[term]) {
            setGifs(gifsCache.current[term]);
            return;
        }

        const gifs = await getGifsByQuery(term);
        setGifs(gifs);
    };

    const handleSearch = async (query: string = '') => {
        query = query.trim().toLowerCase();

        if (query.length === 0) return;

        if (searches.includes(query)) return;

        /* const currentSearch = searches.slice(0, 8);
        currentSearch.unshift(query); */
        setSearches([query, ...searches].splice(0, 8));

        const gifs = await getGifsByQuery(query);
        setGifs(gifs);
        gifsCache.current[query] = gifs;
        console.log(gifsCache)
    };

    return {
        //values
        gifs,

        //actions
        searches,
        handleTermClicked,
        handleSearch,

    }
}
