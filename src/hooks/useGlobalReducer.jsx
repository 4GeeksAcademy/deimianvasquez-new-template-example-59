// Import necessary hooks and functions from React.
import { useContext, useReducer, createContext, useEffect } from "react";
import storeReducer, { initialStore } from "../store"  // Import the reducer and the initial state.
import { getAllTask } from "../services/apiTodos";

// Create a context to hold the global state of the application
// We will call this global state the "store" to avoid confusion while using local states
const StoreContext = createContext()

const URL_BASE = "https://rickandmortyapi.com/api/character"
const URL_BASE_TODO = "https://playground.4geeks.com/todo"


// Define a provider component that encapsulates the store and warps it in a context provider to 
// broadcast the information throught all the app pages and components.
export function StoreProvider({ children }) {
    // Initialize reducer with the initial state.
    const [store, dispatch] = useReducer(storeReducer, initialStore())
    // Provide the store and dispatch method to all child components.



    // Solo una vez cuando carga la app
    const getCharacter = async () => {
        try {
            const response = await fetch(URL_BASE)
            const data = await response.json()

            dispatch({ type: "GET_CHARACTER", payload: data.results })


        } catch (error) {
            console.log(error)
        }
    }

  
    const loadPage = async () => {
        const response = await getAllTask()
        dispatch({ type: "SET_ALL_TASK", payload: response })
    }

    // useEffect global 
    useEffect(() => {
        loadPage()
    }, [])


    return <StoreContext.Provider value={{ store, dispatch }}>
        {children}
    </StoreContext.Provider>
}



// Custom hook to access the global state and dispatch function.
export default function useGlobalReducer() {
    const { dispatch, store } = useContext(StoreContext)
    return { dispatch, store };
}