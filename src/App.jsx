import { BrowserRouter } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import './App.css'
import 'react-toastify/dist/ReactToastify.css'
import Header from './layout/Header'
import PageContent from './layout/PageContent'
import Footer from './layout/Footer'
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { verifyToken } from './redux/actions/thunk/clientThunk';

export default function App() {
  const dispatch = useDispatch();

    useEffect(() => {
        dispatch(verifyToken());
    }, [dispatch]);
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <PageContent />
        <Footer />
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </BrowserRouter>
  )
}