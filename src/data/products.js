import productCoverImage from '../assets/images/product-cover-5.png'

const productColors = ['#23A6F0', '#23856D', '#E77C40', '#252B42']
const productDescription =
    'Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.'

const products = [
    { id: 1, name: 'Graphic Design', department: 'English Department', originalPrice: 16.48, price: 6.48 },
    { id: 2, name: 'Classic Denim Jacket', department: 'Women Collection', originalPrice: 42.00, price: 29.99 },
    { id: 3, name: 'Casual Summer Set', department: 'New Arrivals', originalPrice: 35.50, price: 24.50 },
    { id: 4, name: 'Everyday Jacket', department: 'Men Collection', originalPrice: 58.00, price: 44.00 },
    { id: 5, name: 'Soft Knit Cardigan', department: 'Women Collection', originalPrice: 39.99, price: 27.99 },
    { id: 6, name: 'Lightweight Sweater', department: 'New Arrivals', originalPrice: 32.00, price: 22.00 },
    { id: 7, name: 'Urban Hoodie', department: 'Men Collection', originalPrice: 48.00, price: 34.00 },
    { id: 8, name: 'Printed Cotton Tee', department: 'Casual Wear', originalPrice: 24.00, price: 16.00 },
    { id: 9, name: 'Linen Button-Up Shirt', department: 'Men Collection', originalPrice: 36.00, price: 25.00 },
    { id: 10, name: 'Floral Midi Dress', department: 'Women Collection', originalPrice: 52.00, price: 39.00 },
    { id: 11, name: 'Classic Trench Coat', department: 'New Arrivals', originalPrice: 78.00, price: 59.00 },
    { id: 12, name: 'Relaxed Fit Trousers', department: 'Casual Wear', originalPrice: 44.00, price: 32.00 },
].map((product) => ({
    ...product,
    image: productCoverImage,
    colors: productColors,
    description: productDescription,
    rating: 4,
    reviewCount: 10,
    inStock: true,
}))

export default products
