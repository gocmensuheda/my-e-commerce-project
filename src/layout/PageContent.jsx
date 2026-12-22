import { Switch, Route } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import ProductDetailPage from '../pages/ProductDetailPage'
import ShopPage from '../pages/ShopPage'
import Contact from '../pages/Contact'
import TeamPage from '../pages/TeamPage'

export default function PageContent() {
  return (
    <main className="flex-1 flex flex-col w-full">
      <Switch>
        <Route exact path="/" component={HomePage} />
        <Route exact path="/shop" component={ShopPage} />
        <Route exact path="/product/:id" component={ProductDetailPage} />
        <Route exact path="/contact" component={Contact} />
        <Route exact path="/team" component={TeamPage} />
      </Switch>
    </main>
  )
}