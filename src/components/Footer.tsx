import { Moon, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-gradient-to-br from-amber-50 to-orange-50 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Moon className="w-8 h-8 text-amber-700" />
              <div>
                <h3 className="text-lg font-bold text-gray-900">Zayo Dairy</h3>
                <p className="text-xs text-amber-700">Pure & Natural</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              Bringing fresh, natural dairy products from our farm to your family.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="text-sm text-gray-600 hover:text-amber-700 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('products')}
                  className="text-sm text-gray-600 hover:text-amber-700 transition-colors"
                >
                  Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="text-sm text-gray-600 hover:text-amber-700 transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="text-sm text-gray-600 hover:text-amber-700 transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Products</h4>
            <ul className="space-y-2">
              <li className="text-sm text-gray-600">Milk Powder</li>
              <li className="text-sm text-gray-600">Fresh Milk</li>
              <li className="text-sm text-gray-600">Butter & Ghee</li>
              <li className="text-sm text-gray-600">Dairy Supplements</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="w-4 h-4 text-amber-700" />
                info@zayodairy.com
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="w-4 h-4 text-amber-700" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4 text-amber-700" />
                Farm Fresh Acres
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-amber-200 text-center">
          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} Zayo Dairy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
