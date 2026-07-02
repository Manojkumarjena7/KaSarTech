import Link from "next/link";
import { Home, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-[80vh] flex items-center justify-center pt-20 bg-[var(--color-bg)]">
        <div className="container-base max-w-lg text-center">
          <p className="text-8xl font-black gradient-text mb-4" aria-hidden="true">404</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)] mb-4">
            Page Not Found
          </h1>
          <p className="text-[var(--color-text-secondary)] mb-8">
            The page you&apos;re looking for doesn&apos;t exist or may have been moved. Let&apos;s get you back on track.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg">
              <Link href="/">
                <Home className="h-4 w-4" aria-hidden="true" />
                Go Home
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">
                Contact Us <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
