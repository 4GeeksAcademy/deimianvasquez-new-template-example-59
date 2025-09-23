

export const initialStore = () => {
  return {
    message: null,
    todos: [],
    user: {
      name: "Deimian Vásquez",
      email: "dvasquez"
    },
    rickCharacter:[]
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case 'SET_ALL_TASK':
      return {
        ...store,
        todos: action.payload
      };
    
    case 'ADD_TASK':
      return {
        ...store,
        todos: [...store.todos, action.payload]
      }

    case "UPDATE_USER":
      console.log(action.payload)
      return {
        ...store,
        user: action.payload
      }
    case "GET_CHARACTER":
      return{
        ...store,
        rickCharacter: action.payload
      }

    default:
      throw Error('Unknown action.');
  }
}
