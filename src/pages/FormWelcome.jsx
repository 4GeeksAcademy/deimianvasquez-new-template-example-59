import { useState } from "react"
import useGlobalReducer from "../hooks/useGlobalReducer"
import useHead from "../hooks/useHead";

export const FormWelcome = () => {
    useHead({
        title:"Welcome",
        metaDescripcion:"m"
    })

    const { store, dispatch } = useGlobalReducer()
    
    const [newUser, setNewUser] = useState({
        name: "",
        email: ""
    })


    const handleChage = ({ target }) => {
        setNewUser({
            ...newUser,
            [target.name]: target.value
        })
    }

    const saveUser = (newUser = {}) => {
        console.log(newUser)
        dispatch({
            type: "UPDATE_USER",
            payload: newUser
        })
    }

    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-12 col-md-6 mt-3">
                    <form className="border p-3">
                        <div className="form-group mt-3">
                            <input
                                type="text"
                                placeholder="Nombre"
                                className="form-control"
                                name="name"
                                value={newUser.name}
                                onChange={handleChage}
                            />
                        </div>
                        <div className="form-group mt-3">
                            <input
                                type="text"
                                placeholder="Correo"
                                className="form-control"
                                name="email"
                                value={newUser.email}
                                onChange={handleChage}
                            />
                        </div>
                        <div className="form-group mt-3">
                            <button
                                type="button"
                                className="btn btn-secondary w-100"
                                onClick={() => saveUser(newUser)}

                            >Enviar</button>
                        </div>
                    </form>

                </div>
            </div>
        </div>
    )
}