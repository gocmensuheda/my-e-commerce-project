import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { legacy_createStore as createStore, applyMiddleware } from 'redux'
import { thunk } from 'redux-thunk'
import './index.css'
import App from './App.jsx'

const initialState = {}
const rootReducer = (state = initialState, action) => state

const store = createStore(rootReducer, applyMiddleware(thunk))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)