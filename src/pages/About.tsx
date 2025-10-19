import { Heart, Award, Users, Leaf } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">Our Story</h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              Three generations of dairy farming excellence, bringing you the purest and freshest dairy products since 2009.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/416023/pexels-photo-416023.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Dairy farm landscape"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">Heritage & Tradition</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Zayo Dairy was founded in 2009 with a simple mission: to provide families with the highest quality, most natural dairy products available. What started as a small family farm has grown into a trusted source of premium dairy products.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our name is inspired by the peaceful moonlit nights when our cows graze contentedly on lush pastures. This connection to nature is at the heart of everything we do.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Today, we combine traditional farming methods with modern sustainable practices to ensure every product meets our exacting standards for quality, taste, and nutritional value.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 order-2 md:order-1">
              <h2 className="text-4xl font-bold text-gray-900">Our Values</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                At Zayo Dairy, we believe in doing things the right way. Our cows are treated with the utmost care and respect, grazing on open pastures and living in comfortable, stress-free environments.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We never use artificial hormones, antibiotics, or harmful chemicals. Every product is tested and certified to ensure it meets the highest standards of quality and safety.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our commitment to sustainability means we're constantly working to reduce our environmental impact while producing the best dairy products for your family.
              </p>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl order-1 md:order-2">
              <img
                src="https://images.pexels.com/photos/1471832/pexels-photo-1471832.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Happy cows"
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">What Sets Us Apart</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Leaf,
                title: 'Natural & Pure',
                description: 'No artificial additives, hormones, or chemicals. Just pure dairy goodness.',
              },
              {
                icon: Heart,
                title: 'Animal Welfare',
                description: 'Our cows live happy, healthy lives in open pastures with plenty of care.',
              },
              {
                icon: Award,
                title: 'Quality Certified',
                description: 'Every product is rigorously tested and certified for safety and quality.',
              },
              {
                icon: Users,
                title: 'Family Owned',
                description: 'Three generations of expertise and passion for exceptional dairy products.',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <item.icon className="w-12 h-12 text-amber-700 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-amber-700 to-orange-700 rounded-3xl p-12 md:p-16 text-center text-white shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Experience the Zayo Difference
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Join thousands of families who trust Zayo Dairy for their daily nutrition needs.
            </p>
            <div className="flex flex-wrap gap-8 justify-center text-left">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 min-w-[200px]">
                <div className="text-4xl font-bold mb-2">15+</div>
                <div className="text-sm opacity-90">Years of Excellence</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 min-w-[200px]">
                <div className="text-4xl font-bold mb-2">500+</div>
                <div className="text-sm opacity-90">Happy Cows</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 min-w-[200px]">
                <div className="text-4xl font-bold mb-2">10k+</div>
                <div className="text-sm opacity-90">Satisfied Customers</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
