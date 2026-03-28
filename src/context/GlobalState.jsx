import React, {createContext, useReductor, useEffect, Children, useReducer} from 'react'
import AppReducer from './AppReducer'

//Estado inicial
const initialState = {
    gastos : [],
    loading: true,
    error: null
}


//URL de nuestra APPI
const API_URL = 'https://calculadora-bv00.onrender.com/api/gastos'

// Creamos el Contexto
export const GlobalContext = createContext(initialState)

//Creamos el Provider
export const GlobalProvider = ({children}) => {
    const [state, dispatch] = useReducer (AppReducer, initialState)

    //cargar los datos al iniciar la app
    useEffect(()=> {
        getGastos()
    },[])

    //Actions
    async function getGastos() {
        try  {
            const response = await fetch(`${API_URL}`, {
                method : 'GET'
            })
            const data = await response.json()

            dispatch({
                type : 'GET_GASTOS',
                payload: data
            })
        } catch (error) {

            dispatch ({
                type: 'GASTOS_ERROR',
                payload : error.message
            })    
        }
    }

    async function deleteGasto (id) {
        try { 

            await fetch (`${API_URL}/${id}`, {
                method : 'DELETE'
            })

            dispatch({
                    type: 'DELETE_GASTO',
                    payload : id
            })   

        }  catch (error) {
                dispatch ({
                    type: 'GASTOS_ERROR',
                    payload : error.message
                })    
            }
        }

        async function addGasto (gasto) {
            try {
                const response = await fetch (`${API_URL}`,{
                    method: 'POST',
                    headers: {
                        'Content-Type' : 'application/json'
                    },
                    body: JSON.stringify(gasto)
                })

                dispatch({
                    type: "ADD_GASTO",
                    payload: data 
                })

            } catch (error) {
                dispatch ({
                    type: 'GASTOS_ERROR',
                    payload : error.message
                })   
            }
        }

    //Se vuelven globales el contenido de Return para poder utilizarlo despues
    return (<GlobalContext.Provider value ={{
        gastos: state.gastos,
        loading: state.loading,
        error: state.error,
        deleteGasto,
        addGasto 
    }}>
        {children}
    </GlobalContext.Provider>)
    }
