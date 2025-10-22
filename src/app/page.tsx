import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Camera, Frame, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');
  const galleryPreviews = PlaceHolderImages.filter(p => ['gallery-1', 'gallery-2', 'gallery-3', 'gallery-4'].includes(p.id));

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section className="relative w-full h-[60vh] md:h-[80vh]">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover object-center"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="relative container mx-auto px-4 md:px-6 h-full flex flex-col items-center justify-end text-center text-white pb-16">
          <h1 className="text-4xl font-headline font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Pixel Perfect Prints
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl font-body">
            Transforming your memories into timeless art. High-quality enlargements and professional photography.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/gallery">
              Explore The Gallery <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Our Services</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                From stunning prints to professional photoshoots, we offer everything you need to capture and preserve your most precious moments.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-sm items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3 mt-12">
            <Card className="hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline"><Sparkles />Photo Enlargement</CardTitle>
                <CardDescription>Bring your favorite photos to life with our premium quality enlargements. Perfect for your home or as a gift.</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Choose from a variety of sizes and professional-grade paper to create a stunning visual piece.</p>
              </CardContent>
              <CardFooter>
                <Button asChild variant="link" className="p-0 h-auto">
                  <Link href="/order">Order a Print <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardFooter>
            </Card>
            <Card className="hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline"><Frame />Custom Framing</CardTitle>
                <CardDescription>Complete your artwork with our selection of high-quality, custom-made frames.</CardDescription>
              </CardHeader>
              <CardContent>
                <p>From classic wood to modern metal, find the perfect frame to match your style and decor.</p>
              </CardContent>
              <CardFooter>
                 <Button asChild variant="link" className="p-0 h-auto">
                  <Link href="/order#framing">Choose a Frame <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardFooter>
            </Card>
            <Card className="hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline"><Camera />Event Photography</CardTitle>
                <CardDescription>Book a professional photographer for your special event. Weddings, birthdays, and more.</CardDescription>
              </CardHeader>
              <CardContent>
                <p>We capture the moments that matter, so you can relax and enjoy your day. Let's tell your story.</p>
              </CardContent>
              <CardFooter>
                 <Button asChild variant="link" className="p-0 h-auto">
                  <Link href="/booking">Book a Session <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      <section id="featured-gallery" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">From the Portfolio</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                A glimpse into the stories we've had the honor of capturing.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-12">
            {galleryPreviews.map((image) => (
              <div key={image.id} className="relative group overflow-hidden rounded-lg">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  width={400}
                  height={500}
                  className="object-cover w-full h-full aspect-[4/5] group-hover:scale-105 transition-transform duration-500"
                  data-ai-hint={image.imageHint}
                />
                 <div className="absolute inset-0 bg-black/20" />
              </div>
            ))}
          </div>
           <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link href="/gallery">
                View Full Gallery <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
