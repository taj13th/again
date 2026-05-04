import Link from 'next/link'
import { SiteLayout } from '@/components/layout/site-layout'
import { Button } from '@/components/ui/button'
import { Home, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <SiteLayout>
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 py-12 text-center">
        <div className="mb-8 text-9xl font-bold text-primary/20">404</div>
        <h1 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-4 max-w-md text-muted-foreground">
          Oops! The page you&apos;re looking for doesn&apos;t exist. It might have been moved or deleted.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button asChild>
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              Go Home
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/restaurants">
              <Search className="mr-2 h-4 w-4" />
              Browse Restaurants
            </Link>
          </Button>
        </div>
      </div>
    </SiteLayout>
  )
}
