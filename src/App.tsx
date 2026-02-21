
import './App.css'
import {useState} from 'react';

export default function App() {
  const[count,SetCount] = useState<number>(0);
  const increment = () :void => {
    SetCount(count+1);
  };
  return (
    <div>
<h1>  React+typescript example-2500090105</h1>
<h2>Count:{count}</h2>
<button onClick={increment}>Increment</button>
    </div>
  )
};
