import counterReducer from "../Reducers/counterReducer";
import {createStore} from "redux";

// Créer le store Redux en utilisant le counterReducer
// Le store contient l'arbre de state complet de l'application
const store =createStore(counterReducer )

export default store;