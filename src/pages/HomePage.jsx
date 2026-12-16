import { Link } from 'react-router-dom'
import filterImage from '../assets/images/filter.png'
import shopHeroImage from '../assets/images/shop-hero-1-product-slide-1.jpg'

export default function HomePage() {
    return (
        <>
            <section>
                <img
                    src={shopHeroImage}
                    alt="Woman carrying shopping bags in a summer outfit"
                    className="w-full"
                />
            </section>
            <section>
                <div>
                    <h2>EDITOR'S PICK</h2>
                    <p>Problems trying to resolve the conflict between</p>
                </div>
                <div>
                    <ul>
                        <li>
                            <Link to="/">
                                <img src={filterImage} alt="" />
                                <span>MEN</span>
                            </Link>
                        </li>
                        <li>
                            <Link to="/"></Link>
                        </li>
                        <li>
                            <Link to="/"></Link>
                        </li>
                        <li>
                            <Link to="/"></Link>
                        </li>
                    </ul>

                </div>
            </section>
            <section>

            </section>
            <section>

            </section>
            <section>

            </section>
            <section>

            </section>
        </>
    )
}