import { useState } from 'react'
import { BrowserRouter, Switch, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { ShoppingBag } from 'lucide-react'
import './App.css'
import 'react-toastify/dist/ReactToastify.css'

function Home() {
  const [count, setCount] = useState(0)

  return (
    <div className="p-6 flex flex-col gap-4">
      <div className="flex items-center gap-2 text-lg font-semibold">
        <ShoppingBag className="w-6 h-6" />
        <span>Ana Sayfa</span>
      </div>
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        className="px-4 py-2 bg-black text-white rounded w-fit"
      >
        Sayaç: {count}
      </button>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Switch>
        <Route exact path="/" component={Home} />
      </Switch>
      <ToastContainer position="top-right" autoClose={3000} />
    </BrowserRouter>
  )
}