import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50 px-4">
      <div className="text-center max-w-md">
        <div className="font-heading text-8xl text-forest-100 mb-4 leading-none">404</div>
        <h1 className="font-heading text-3xl text-forest-900 mb-4">Page Not Found</h1>
        <p className="font-body text-base text-stone-500 mb-8 leading-relaxed">
          This trail does not appear on our map. The page you are looking for may have moved or no longer exists.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button variant="primary" size="lg" className="gap-2 w-full sm:w-auto">
              <Home className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
          <Link to="/experiences">
            <Button variant="outline" size="lg" className="gap-2 w-full sm:w-auto">
              <ArrowLeft className="w-4 h-4" />
              Browse Experiences
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
