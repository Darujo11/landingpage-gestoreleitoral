import "./components/landing/landing.css";
import LandingNav from "./components/landing/LandingNav";
import LandingHero from "./components/landing/LandingHero";
import LandingStats from "./components/landing/LandingStats";
import LandingFeatures from "./components/landing/LandingFeatures";
import LandingDashboard from "./components/landing/LandingDashboard";
import LandingTestimonials from "./components/landing/LandingTestimonials";
import LandingPricing from "./components/landing/LandingPricing";
import LandingFaq from "./components/landing/LandingFaq";
import LandingCta from "./components/landing/LandingCta";
import LandingFooter from "./components/landing/LandingFooter";

export default function App() {
  return (
    <div style={{ background: "#060b18", color: "#e2e8f0", fontFamily: "DM Sans, sans-serif", overflowX: "hidden" }}>
      <LandingNav />
      <LandingHero />
      <LandingStats />
      <LandingFeatures />
      <LandingDashboard />
      <LandingTestimonials />
      <LandingPricing />
      <LandingFaq />
      <LandingCta />
      <LandingFooter />
    </div>
  );
}
