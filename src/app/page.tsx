"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { HelpCircle, Lock, Shield, ShieldCheck, Truck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="compact"
        sizing="largeSmall"
        background="grid"
        cardStyle="gradient-radial"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Shop",
          id: "products",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="HeatProduct"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-animated",
      }}
      title="Clean, Tobacco-Free, Delivered."
      description="Experience the next generation of heat-not-burn consumables. Fast UK delivery, discreet packaging, and premium consistency for the discerning adult user."
      tag="18+ Adult Only"
      buttons={[
        {
          text: "Shop Now",
          href: "#products",
        },
        {
          text: "Learn More",
          href: "#about",
        },
      ]}
      carouselItems={[
        {
          id: "1",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-wireless-cyberpunk-headphones_23-2151072191.jpg?_wi=1",
          imageAlt: "modern heat-not-burn device",
        },
        {
          id: "2",
          imageSrc: "http://img.b2bpic.net/free-photo/monochrome-beauty-product-skincare_23-2151307291.jpg?_wi=1",
          imageAlt: "minimalist product packaging",
        },
        {
          id: "3",
          imageSrc: "http://img.b2bpic.net/free-photo/blurred-detail-water-droplets-golden-feather-surface-against-black-background_23-2148114561.jpg",
          imageAlt: "macro product detail",
        },
        {
          id: "4",
          imageSrc: "http://img.b2bpic.net/free-photo/cigarettes-blue-background_23-2148537755.jpg",
          imageAlt: "person using heated device",
        },
        {
          id: "5",
          imageSrc: "http://img.b2bpic.net/free-photo/golden-gift-box-with-lid_187299-47742.jpg",
          imageAlt: "fast shipping package",
        },
        {
          id: "6",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-blonde-woman-blue-light_23-2149478981.jpg",
          imageAlt: "tech abstract speed lines",
        },
      ]}
      tagIcon={Shield}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Promise"
      title="Discreet Quality, UK-Wide."
      description="We understand the need for convenience and quality. That's why we focus on tobacco-free rods that deliver a consistent, clean experience."
      subdescription="Our team ensures every order is dispatched with care, ensuring discreet packaging and fast tracked delivery to your door across the UK."
      icon={ShieldCheck}
      imageSrc="http://img.b2bpic.net/free-photo/minimalist-computer-desk-setup-with-hard-drive_58702-17202.jpg"
      mediaAnimation="slide-up"
      imageAlt="modern minimalist workspace"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Signature Original",
          price: "£15.99",
          imageSrc: "http://img.b2bpic.net/free-photo/white-cell-phone-box-background_58702-4755.jpg",
          imageAlt: "modern packaging design",
        },
        {
          id: "p2",
          name: "Cool Mint Refresh",
          price: "£15.99",
          imageSrc: "http://img.b2bpic.net/free-photo/plain-white-pill-bottle-with-cap-white-background_9975-133694.jpg",
          imageAlt: "mint flavor product branding",
        },
        {
          id: "p3",
          name: "Forest Berry",
          price: "£15.99",
          imageSrc: "http://img.b2bpic.net/free-photo/view-vacuum-cleaner-robot-flat-surface-floor_23-2151736729.jpg",
          imageAlt: "berry flavor product packaging",
        },
        {
          id: "p4",
          name: "Robust Tobacco",
          price: "£15.99",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-tech-device_23-2150722708.jpg",
          imageAlt: "dark themed product packaging",
        },
        {
          id: "p5",
          name: "Value Multi-Pack (5)",
          price: "£65.00",
          imageSrc: "http://img.b2bpic.net/free-photo/minimalist-white-drawer-with-blue-handle_187299-47863.jpg",
          imageAlt: "product bundle stacks",
        },
        {
          id: "p6",
          name: "Limited Edition Gold",
          price: "£19.99",
          imageSrc: "http://img.b2bpic.net/free-photo/black-paper-bag-lying-many-colorful-labels-with-sale-offer_23-2147930898.jpg",
          imageAlt: "limited edition product design",
        },
      ]}
      title="Shop Our Range"
      description="Premium tobacco-free rods tailored for heat-not-burn devices. Explore our selection of strengths and flavours."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBento
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "UK Fast Shipping",
          description: "Tracked, reliable dispatch across the UK.",
          bentoComponent: "reveal-icon",
          icon: Truck,
          imageSrc: "http://img.b2bpic.net/free-photo/macro-shot-spray-can-nozzle_23-2147839376.jpg",
          imageAlt: "Macro shot of spray can nozzle",
        },
        {
          title: "Total Privacy",
          description: "Discreet, plain packaging for every order.",
          bentoComponent: "reveal-icon",
          icon: Lock,
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-wireless-cyberpunk-headphones_23-2151072191.jpg?_wi=2",
          imageAlt: "Macro shot of spray can nozzle",
        },
        {
          title: "Expert Guidance",
          description: "Support on device compatibility.",
          bentoComponent: "reveal-icon",
          icon: HelpCircle,
          imageSrc: "http://img.b2bpic.net/free-photo/monochrome-beauty-product-skincare_23-2151307291.jpg?_wi=2",
          imageAlt: "Macro shot of spray can nozzle",
        },
      ]}
      title="Why Choose HeatProduct?"
      description="Better experience, seamless delivery, total privacy."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "single",
          name: "Single Pack",
          price: "£15.99",
          features: [
            "Fast dispatch",
            "Standard support",
          ],
          buttons: [
            {
              text: "Buy Now",
              href: "#",
            },
          ],
        },
        {
          id: "bundle",
          name: "Monthly Bundle",
          price: "£65.00",
          badge: "Most Popular",
          features: [
            "Save 15%",
            "Free UK shipping",
            "Auto-reorder ready",
          ],
          buttons: [
            {
              text: "Subscribe",
              href: "#",
            },
          ],
        },
        {
          id: "retail",
          name: "Retail Inquiry",
          price: "Custom",
          features: [
            "Reliable supply",
            "Dedicated account",
          ],
          buttons: [
            {
              text: "Contact Us",
              href: "#contact",
            },
          ],
        },
      ]}
      title="Bundle and Save"
      description="Stock up and save more with our monthly bundles."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          role: "User",
          company: "UK",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-businessman-standing-airport_107420-85035.jpg",
          imageAlt: "professional adult portrait",
        },
        {
          id: "2",
          name: "Mark D.",
          role: "User",
          company: "UK",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/clear-empty-photographer-studio-background-abstract-background-texture-beauty-dark-light-clear-blue-cold-gray-snowy-white-gradient-flat-wall-floor-empty-spacious-room-winter-interior_1258-53070.jpg",
          imageAlt: "diverse professional portrait",
        },
        {
          id: "3",
          name: "Emily R.",
          role: "User",
          company: "UK",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/rococo-style-photography-beautiful-woman_23-2151916469.jpg",
          imageAlt: "confident adult headshot",
        },
        {
          id: "4",
          name: "David K.",
          role: "User",
          company: "UK",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-portrait-teenager-woman_23-2149453488.jpg",
          imageAlt: "stylish person headshot",
        },
        {
          id: "5",
          name: "Laura S.",
          role: "User",
          company: "UK",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-blond-business-woman-white-shirt-eyeglasses-crossed-arms-grey-background_613910-11786.jpg",
          imageAlt: "mature professional headshot",
        },
      ]}
      kpiItems={[
        {
          value: "10k+",
          label: "Orders Dispatched",
        },
        {
          value: "4.9/5",
          label: "Customer Rating",
        },
        {
          value: "24h",
          label: "Avg Response Time",
        },
      ]}
      title="Trusted by Adults"
      description="Join our community of satisfied users across the UK."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Are these tobacco-free?",
          content: "Yes, our rods are completely tobacco-free.",
        },
        {
          id: "2",
          title: "How long does shipping take?",
          content: "We dispatch fast with UK tracked options.",
        },
        {
          id: "3",
          title: "Do you offer wholesale?",
          content: "Yes, please contact us via our contact form.",
        },
        {
          id: "4",
          title: "Is age verification required?",
          content: "Yes, all products are 18+ and verified.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Have questions about our rods or delivery?"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "rotated-rays-animated",
      }}
      text="Ready to switch to a cleaner experience? We are here to help."
      buttons={[
        {
          text: "Contact Support",
          href: "mailto:hello@heatproduct.co.uk",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="HeatProduct"
      columns={[
        {
          title: "Shop",
          items: [
            {
              label: "All Products",
              href: "#products",
            },
            {
              label: "Bundles",
              href: "#",
            },
            {
              label: "New Arrivals",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Delivery Info",
              href: "#",
            },
            {
              label: "Returns",
              href: "#",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Age Verification",
              href: "#",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2025 HeatProduct.co.uk | 18+ Only"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
