import { useState } from "react"
import useGlobalReducer from "../hooks/useGlobalReducer"


/* 
  Pasos para usar el store
  1.- Importamos el useGlobalReducer 
  2.- Destructuramos el store
  3.- Usamos el store

 */

export const Welcome = () => {

    const { store, dispatch } = useGlobalReducer()
    const { user } = store



    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-12 border border-danger">
                    <h3>Hola ¿qué tal {user.name}?</h3>
                </div>


            </div>
        </div>
    )
}