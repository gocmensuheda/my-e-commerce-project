import { Switch, Route } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import ProductDetailPage from '../pages/ProductDetailPage'
import ShopPage from '../pages/ShopPage'
import Contact from '../pages/Contact'
import TeamPage from '../pages/TeamPage'
import AboutPage from '../pages/AboutPage'
import SignupPage from '../pages/SignupPage'
import LoginPage from '../pages/LoginPage'

export default function PageContent() {
  return (
    <main className="flex-1 flex flex-col w-full">
      <Switch>
        <Route exact path="/" component={HomePage} />
        <Route exact path="/shop" component={ShopPage} />
        <Route exact path="/product/:id" component={ProductDetailPage} />
        <Route exact path="/contact" component={Contact} />
        <Route exact path="/team" component={TeamPage} />
        <Route exact path="/about" component={AboutPage} />
        <Route exact path="/signup" component={SignupPage} />
        <Route exact path="/login" component={LoginPage} />
      </Switch>
    </main>
  )
}