import { Navbar } from '@/components/public/navbar'
import { Footer } from '@/components/public/footer'
import { ProfileCard } from '@/components/public/profile-card'
import { Button } from '@/components/ui/button'
import { ShoppingCart, Star } from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'Web Development Course',
    price: 4999,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500',
    rating: 4.8,
    reviews: 120
  },
  {
    id: 2,
    name: 'UI/UX Design Bundle',
    price: 3999,
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500',
    rating: 4.9,
    reviews: 85
  },
  {
    id: 3,
    name: 'React Mastery',
    price: 5999,
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500',
    rating: 4.7,
    reviews: 150
  },
]

export default function ShopPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left: Profile Card */}
            <div className="lg:col-span-1">
              <ProfileCard />
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-2">
              <h1 className="text-4xl font-bold mb-8">Shop</h1>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-card border rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">{product.rating} ({product.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">₹{product.price}</span>
                    <Button size="sm">
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
              </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
