import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { CTASection } from "@/components/landing/cta-section";

export default function LandingPage() {
  return (
    <main>
      <HeroSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CTASection />

      {/* Footer */}
      <footer className="py-8 px-6 bg-background border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground font-body">
          <div className="flex items-center gap-2">
            <span className="text-xl">🚀</span>
            <span className="font-display font-bold text-foreground">CodeQuest</span>
          </div>
          <p>&copy; {new Date().getFullYear()} CodeQuest. Made with ❤️ for young coders.</p>
        </div>
      </footer>
    </main>
  );
}
