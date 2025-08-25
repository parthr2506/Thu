import { useReducer } from 'react'
import './App.css'
import './index.css'
const initialValue = { count: 0 }
function reduce(state: any, action: any) {

  switch (action.type) {
    case "increase":
      return {
        count: state.count + 1,
      };
    default:
      return state;
  }

}

const App = () => {
  const [state, dispatch] = useReducer(reduce, initialValue);

  return (
    <div>
      <h1>Testing useReducer</h1>
      <h2>{state.count}</h2>
      <button onClick={() =>
        dispatch({
          type: "increase",
        })
      }>Click</button>

    </div>
  )
}

export default App
