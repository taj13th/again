import { Metadata } from 'next'
import { SiteLayout } from '@/components/layout/site-layout'
import { AddRestaurantForm } from '@/components/restaurants/add-restaurant-form'

export const metadata: Metadata = {
  title: 'Add Restaurant | CampusBite',
  description: 'Add a new restaurant to the CampusBite directory. Help fellow students discover great dining options.',
}

export default function AddRestaurantPage() {
  return (
    <SiteLayout>
      <div className="container mx-auto flex min-h-[70vh] items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl">
          <div className="text-center">
            <h1 className="font-serif text-3xl font-bold text-foreground">
              Add a Restaurant
            </h1>
            <p className="mt-2 text-muted-foreground">
              Share a great dining spot with the campus community
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-border bg-card p-6 md:p-8">
            <AddRestaurantForm />
          </div>
        </div>
      </div>
    </SiteLayout>
  )
}