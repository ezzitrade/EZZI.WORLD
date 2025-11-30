import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/landing/Hero'
import { Features } from '@/components/landing/Features'
import { Roadmap } from '@/components/landing/Roadmap'
import { Vesting } from '@/components/landing/Vesting'
import { Testimonials } from '@/components/landing/Testimonials'

export default function Home() {
    return (
        <main className="min-h-screen bg-background text-text">
            <Navbar />
            <Hero />
            <Features />
            <Roadmap />
            <Vesting />
            <Testimonials />
            <Footer />
        </main>
    )
}
