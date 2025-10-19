import { ArrowRight, Award, Leaf, Heart, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase, Product } from '../lib/supabase';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const { addToCart } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  async function loadFeaturedProducts() {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_featured', true)
        .eq('is_active', true)
        .limit(3);

      if (error) throw error;
      setFeaturedProducts(data || []);
    } catch (error) {
      console.error('Error loading featured products:', error);
    }
  }

  async function handleAddToCart(productId: string) {
    if (!user) {
      onNavigate('login');
      return;
    }
    try {
      await addToCart(productId);
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  }

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-40 h-40 bg-white rounded-full mix-blend-multiply filter blur-xl"></div>
          <div className="absolute bottom-20 right-10 w-60 h-60 bg-amber-300 rounded-full mix-blend-multiply filter blur-xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-amber-700 text-sm font-medium shadow-sm">
                🌙 Farm Fresh Dairy Since 2009
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Pure Dairy,
                <span className="block text-amber-700">Naturally Yours</span>
              </h1>
              <p className="text-xl text-gray-700 leading-relaxed">
                Experience the authentic taste of fresh, natural dairy products from our family farm to your table.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => onNavigate('products')}
                  className="px-8 py-4 bg-amber-700 text-white rounded-full hover:bg-amber-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center gap-2 font-medium"
                >
                  Shop Now
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => onNavigate('about')}
                  className="px-8 py-4 bg-white text-amber-700 rounded-full hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-medium"
                >
                  Our Story
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/6869619/pexels-photo-6869619.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Fresh dairy products"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-amber-300 rounded-3xl -z-0"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Leaf, title: '100% Natural', desc: 'No artificial additives' },
              { icon: Award, title: 'Premium Quality', desc: 'Certified products' },
              { icon: Heart, title: 'Family Owned', desc: 'Three generations' },
              { icon: Star, title: 'Fresh Daily', desc: 'Farm to table' },
            ].map((feature, idx) => (
              <div key={idx} className="text-center p-6 rounded-2xl hover:bg-amber-50 transition-colors">
                <feature.icon className="w-12 h-12 text-amber-700 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {featuredProducts.length > 0 && (
        <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Products</h2>
              <p className="text-gray-600 text-lg">Discover our most popular dairy products</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1"
                >
                  <div className="relative h-64 overflow-hidden bg-gray-100">
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-amber-700">${product.price}</span>
                        {product.weight && (
                          <span className="text-sm text-gray-500 ml-2">/ {product.weight}</span>
                        )}
                      </div>
                      <button
                        onClick={() => handleAddToCart(product.id)}
                        className="px-6 py-2 bg-amber-700 text-white rounded-full hover:bg-amber-800 transition-colors text-sm font-medium"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <button
                onClick={() => onNavigate('products')}
                className="px-8 py-3 bg-amber-700 text-white rounded-full hover:bg-amber-800 transition-colors inline-flex items-center gap-2 font-medium"
              >
                View All Products
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/1471832/pexels-photo-1471832.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Happy cows grazing"
                className="w-full h-[400px] object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">
                From Our Farm to Your Family
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                At Zayo Dairy, we believe in the power of pure, natural dairy. Our cows graze on lush pastures under the moon and stars, producing the freshest milk for your family.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Every product is crafted with care, ensuring you receive only the best quality dairy products that nature has to offer.
              </p>
              <button
                onClick={() => onNavigate('about')}
                className="px-8 py-3 bg-amber-700 text-white rounded-full hover:bg-amber-800 transition-colors inline-flex items-center gap-2 font-medium"
              >
                Learn More About Us
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
