import { INCREMENT, DECREMENT } from "../ActionType/counterActionType";

// State initial du reducer
const initialState ={
    counter:0
}

// Fonction pure (Reducer) qui prend le state, une action
// Retourne le nouveau state basé sur le type de l'action
const counterReducer=(state=initialState,action)=>{
    switch(action.type){
        // Cas pour incrémenter le counter
        case INCREMENT:
            return{
                ...state,
                counter:state.counter + action.payload
            }
        // Cas pour décrémenter le counter
        case DECREMENT:
            return{
                ...state,
                // S'assurer que le counter ne descend pas en dessous de 0
                counter: state.counter - action.payload < 0 ? 0 : state.counter - action.payload
            }
        // Cas par défaut retourne le state actuel inchangé
        default:
            return state
    }
}   
// Exporter le reducer pour être combiné dans le store
export default counterReducer;