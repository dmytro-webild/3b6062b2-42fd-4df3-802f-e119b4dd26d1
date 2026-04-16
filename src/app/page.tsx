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
        { name: "Home", id: "hero" },
        { name: "Shop", id: "products" },
        { name: "About", id: "about" },
        { name: "Contact", id: "contact" },
      ]}
      brandName="HeatProduct"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-animated"}}
      title="Clean, Tobacco-Free, Delivered."
      description="Experience the next generation of heat-not-burn consumables. Fast UK delivery, discreet packaging, and premium consistency for the discerning adult user."
      tag="18+ Adult Only"
      buttons={[
        {
          text: "Shop Now",          href: "#products"},
        {
          text: "Learn More",          href: "#about"},
      ]}
      carouselItems={[
        {
          id: "1",          imageSrc: "http://img.b2bpic.net/free-photo/still-life-wireless-cyberpunk-headphones_23-2151072191.jpg",          imageAlt: "modern heat-not-burn device"},
        {
          id: "2",          imageSrc: "http://img.b2bpic.net/free-photo/monochrome-beauty-product-skincare_23-2151307291.jpg",          imageAlt: "minimalist product packaging"},
        {
          id: "3",          imageSrc: "http://img.b2bpic.net/free-photo/blurred-detail-water-droplets-golden-feather-surface-against-black-background_23-2148114561.jpg",          imageAlt: "macro product detail"},
        {
          id: "4",          imageSrc: "http://img.b2bpic.net/free-photo/cigarettes-blue-background_23-2148537755.jpg",          imageAlt: "person using heated device"},
        {
          id: "5",          imageSrc: "http://img.b2bpic.net/free-photo/golden-gift-box-with-lid_187299-47742.jpg",          imageAlt: "fast shipping package"},
        {
          id: "6",          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-blonde-woman-blue-light_23-2149478981.jpg",          imageAlt: "tech abstract speed lines"},
      ]}
      tagIcon={Shield}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Company"
      title="British-Based Excellence."
      description="Based in the heart of the UK, we are dedicated to providing premium alternatives for heat-not-burn enthusiasts. We specialize in high-quality, tobacco-free consumables that meet rigorous standards."
      subdescription="Our mission is to prioritize quality, privacy, and speed. Every product we source is rigorously tested for consistency, and our UK-based operations ensure seamless, discreet logistics from our warehouse directly to you."
      icon={ShieldCheck}
      imageSrc="http://img.b2bpic.net/free-photo/minimalist-computer-desk-setup-with-hard-drive_58702-17202.jpg"
      mediaAnimation="slide-up"
      imageAlt="Our UK operations center"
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
          id: "p1",          name: "Signature Original",          price: "£15.99",          imageSrc: "http://img.b2bpic.net/free-photo/white-cell-phone-box-background_58702-4755.jpg",          imageAlt: "modern packaging design"},
        {
          id: "p2",          name: "Cool Mint Refresh",          price: "£15.99",          imageSrc: "http://img.b2bpic.net/free-photo/plain-white-pill-bottle-with-cap-white-background_9975-133694.jpg",          imageAlt: "mint flavor product branding"},
        {
          id: "p3",          name: "Forest Berry",          price: "£15.99",          imageSrc: "http://img.b2bpic.net/free-photo/view-vacuum-cleaner-robot-flat-surface-floor_23-2151736729.jpg",          imageAlt: "berry flavor product packaging"},
        {
          id: "p4",          name: "Robust Tobacco",          price: "£15.99",          imageSrc: "http://img.b2bpic.net/free-photo/still-life-tech-device_23-2150722708.jpg",          imageAlt: "dark themed product packaging"},
        {
          id: "p5",          name: "Value Multi-Pack (5)",          price: "£65.00",          imageSrc: "http://img.b2bpic.net/free-photo/minimalist-white-drawer-with-blue-handle_187299-47863.jpg",          imageAlt: "product bundle stacks"},
        {
          id: "p6",          name: "Limited Edition Gold",          price: "£19.99",          imageSrc: "http://img.b2bpic.net/free-photo/black-paper-bag-lying-many-colorful-labels-with-sale-offer_23-2147930898.jpg",          imageAlt: "limited edition product design"},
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
          title: "UK Fast Shipping",          description: "Tracked, reliable dispatch across the UK.",          bentoComponent: "reveal-icon",          icon: Truck
        },
        {
          title: "Total Privacy",          description: "Discreet, plain packaging for every order.",          bentoComponent: "reveal-icon",          icon: Lock
        },
        {
          title: "Expert Guidance",          description: "Support on device compatibility.",          bentoComponent: "reveal-icon",          icon: HelpCircle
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
          id: "single",          name: "Single Pack",          price: "£15.99",          features: [
            "Fast dispatch",            "Standard support"],
          buttons: [
            {
              text: "Buy Now",              href: "#"},
          ],
        },
        {
          id: "bundle",          name: "Monthly Bundle",          price: "£65.00",          badge: "Most Popular",          features: [
            "Save 15%",            "Free UK shipping",            "Auto-reorder ready"],
          buttons: [
            {
              text: "Subscribe",              href: "#"},
          ],
        },
        {
          id: "retail",          name: "Retail Inquiry",          price: "Custom",          features: [
            "Reliable supply",            "Dedicated account"],
          buttons: [
            {
              text: "Contact Us",              href: "#contact"},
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
          id: "1",          name: "James L.",          role: "Verified Customer",          company: "UK",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-businessman-standing-airport_107420-85035.jpg",          imageAlt: "Customer Review 1"},
        {
          id: "2",          name: "Claire T.",          role: "Verified Customer",          company: "UK",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/clear-empty-photographer-studio-background-abstract-background-texture-beauty-dark-light-clear-blue-cold-gray-snowy-white-gradient-flat-wall-floor-empty-spacious-room-winter-interior_1258-53070.jpg",          imageAlt: "Customer Review 2"},
        {
          id: "3",          name: "Robert B.",          role: "Verified Customer",          company: "UK",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/rococo-style-photography-beautiful-woman_23-2151916469.jpg",          imageAlt: "Customer Review 3"},
      ]}
      kpiItems={[
        {
          value: "10k+",          label: "UK Orders Dispatched"},
        {
          value: "4.9/5",          label: "Customer Satisfaction"},
        {
          value: "24h",          label: "Fast Support Response"},
      ]}
      title="Trusted by UK Customers"
      description="See why our customers prefer HeatProduct for their consumables."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",          title: "Are your products compatible with my device?",          content: "Our rods are engineered for universal compatibility with all standard heat-not-burn devices currently on the market."},
        {
          id: "2",          title: "Where are you based?",          content: "We are a fully UK-based business, operating out of our specialized logistics hub for fast domestic shipping."},
        {
          id: "3",          title: "Is the product tobacco-free?",          content: "Yes, all our rods use premium plant-based materials and are 100% tobacco-free."},
        {
          id: "4",          title: "How do I track my order?",          content: "Once dispatched, you will receive a tracking link via email providing full real-time updates from our UK couriers."},
      ]}
      title="Frequently Asked Questions"
      description="Everything you need to know about our products and UK service."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "rotated-rays-animated"}}
      text="Questions? Get in touch with our UK support team."
      buttons={[
        {
          text: "Email: support@heatproduct.co.uk",          href: "mailto:support@heatproduct.co.uk"},
        {
          text: "Office: Manchester, UK",          href: "#"},
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="HeatProduct"
      columns={[
        {
          title: "Our Store",          items: [
            { label: "All Products", href: "#products" },
            { label: "Bundles", href: "#" },
          ],
        },
        {
          title: "Customer Service",          items: [
            { label: "Delivery (UK Wide)", href: "#" },
            { label: "Contact Support", href: "#contact" },
          ],
        },
        {
          title: "Compliance & Legal",          items: [
            { label: "UK Age Verification", href: "#" },
            { label: "GDPR Privacy Policy", href: "#" },
            { label: "Terms of Trade", href: "#" },
          ],
        },
      ]}
      copyrightText="© 2025 HeatProduct.co.uk | UK Compliance 18+"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}