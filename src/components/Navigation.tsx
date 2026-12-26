import { Calculator } from "lucide-react"

export function Navigation() {
    return (
        <header className="flex items-center justify-between px-6 py-4 bg-white">
        <div className="text-2xl font-bold text-blue-600">CambiosPay</div>
        <nav className="hidden md:flex items-center space-x-6">
          <a href="/" className="text-gray-600 hover:text-blue-600">Home</a>
          <a href="#" className="text-gray-600 hover:text-blue-600">About</a>
          <a href="#" className="text-gray-600 hover:text-blue-600">Services</a>
          <a href="#" className="text-gray-600 hover:text-blue-600">Contact</a>
          <a href="/paypal-calculator" className="text-gray-600 hover:text-blue-600 flex items-center">
            <Calculator className="w-4 h-4 mr-2" />
            PayPal Calculator
          </a>
        </nav>
        <button>Get Started</button>
      </header>
    )
}