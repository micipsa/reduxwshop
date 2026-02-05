import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "../JS/Actions/action.counter";

const Counter = () => {
    // Accéder au state 'counter' depuis le store Redux
  const { counter } = useSelector((state) => state);
  // State local pour gérer la quantité d'incrément personnalisée
  const [amount, setAmount] = useState(1);
  // Hook dispatch pour envoyer des actions au store Redux
  const dispatch = useDispatch();

  return (
    <div className="border-2 p-4 rounded-3xl flex flex-col items-center gap-4">
      <h1>Counter</h1>

      <div className="flex gap-4 items-center">
        {/* Bouton pour dispatcher l'action d'incrément avec la quantité personnalisée */}
        <button
          className="bg-amber-500 text-white px-4 py-2 rounded"
          onClick={() => dispatch(increment(Number(amount)))}
        >
          Increment
        </button>
        {/* Afficher la valeur actuelle du counter */}
        <p className="text-2xl font-bold">Count: {counter}</p>
        {/* Bouton pour dispatcher l'action de décrément avec la quantité personnalisée */}
        <button
          className="bg-amber-500 text-white px-4 py-2 rounded"
          onClick={() => dispatch(decrement(Number(amount)))}
        >
          Decrement
        </button>
      </div>
      <div className="flex gap-2 items-center">
        <label>quantité:</label>
        {/* Champ de saisie pour définir la quantité personnalisée */}
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border p-2 rounded"
        />
      </div>
    </div>
  );
};

export default Counter;
