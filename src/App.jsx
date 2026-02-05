// Import du CSS pour l'App
import './App.css'

// Import du composant Redux Counter
import Counter from './components/Counter';

function App() {
  return (
    <div className='App'>
     {/* Rendre le composant Counter */}
     <Counter />
    </div>
  )
}

export default App
