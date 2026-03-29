import { useState } from 'react'

export const useCounter = (initialValue: number = 10) => {
    const [counter, setCounter] = useState(initialValue);

    const handledAdd = () => {
        setCounter(counter + 1);
    }

    const handledSubstract = () => {
        setCounter((prevState) => prevState - 1)
    }

    const handledReset = () => {
        setCounter(initialValue)
    }


    return {
        // values
        counter,
        // methods/actions
        handledAdd,
        handledSubstract,
        handledReset,
    }
}


