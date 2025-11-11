"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Calendar, Crown, Gem, Heart, Sparkles, Star } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="large"
      sizing="medium"
      background="grid"
      cardStyle="glass-flat"
      primaryButtonStyle="layered-depth"
      secondaryButtonStyle="glass"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "About", id: "about" },
            { name: "Services", id: "feature" },
            { name: "Testimonials", id: "testimonial" },
            { name: "Pricing", id: "pricing" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Beautix Laser"
          button={{
            text: "Book Appointment",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Transform Your Skin with Advanced Laser Technology"
          description="Experience the latest in laser aesthetic treatments at Beautix Laser. Our expert team provides safe, effective solutions for all your beauty needs in a luxurious, relaxing environment."
          tag="Premium Beauty Studio"
          tagIcon={Sparkles}
          buttons={[
            { text: "Book Consultation", href: "contact" },
            { text: "View Services", href: "feature" }
          ]}
          imageSrc="https://pixabay.com/get/gb2776514fd697f21e4a02d1eed31b2138c68cbb955a9469b631e54bcc7a4bcdaba836525f45da8f74a0daebf886366c0185d1bad86de862b4a8bcee63776865d_1280.jpg"
          imageAlt="Modern Beautix Laser studio interior"
          imagePosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Expert Beauty Care"
          description={[
            "At Beautix Laser, we combine cutting-edge laser technology with personalized care to deliver exceptional results. Our certified specialists have years of experience in advanced aesthetic treatments.",
            "We believe every client deserves to feel confident and beautiful. That's why we use only the safest, most effective laser systems and create customized treatment plans for your unique skin needs."
          ]}
          buttons={[
            { text: "Meet Our Team", href: "about" }
          ]}
          showBorder={true}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardOne
          title="Our Premium Services"
          description="Discover our comprehensive range of laser treatments designed to enhance your natural beauty and boost your confidence."
          tag="Beauty Services"
          tagIcon={Star}
          features={[
            {
              title: "Laser Facial Rejuvenation",
              description: "Advanced laser treatments to reduce fine lines, improve skin texture, and restore your youthful glow with minimal downtime.",
              imageSrc: "https://pixabay.com/get/g82e0b1088878e183efd122d0831b175691802b7f14d6d808fda17bd701063fe68f829d7209524ee16c22173bf2253625062e9bab8e70b92d4169a0c2ffaaaf5a_1280.jpg",
              imageAlt: "Laser facial treatment",
              button: { text: "Learn More", href: "contact" }
            },
            {
              title: "Skin Resurfacing",
              description: "Professional laser resurfacing to address acne scars, sun damage, and uneven skin tone for smoother, healthier-looking skin.",
              imageSrc: "https://pixabay.com/get/g081c48c73c0f29580697269ef70b9c7b0850dd6a9406127ce8116eb01ce5ea44ae7baef7ce0140dc43cd552f1869f9e0edbeefcc3f5509460f606fbb7f1e3108_1280.jpg",
              imageAlt: "Skin resurfacing treatment",
              button: { text: "Book Now", href: "contact" }
            },
            {
              title: "Laser Hair Removal",
              description: "Permanent hair reduction using state-of-the-art laser technology. Safe for all skin types with long-lasting results.",
              imageSrc: "https://pixabay.com/get/g39075a209c717913f3e0869c1077510f7ad91a459c458d39ff5ca54c935e8ff1e4845626888fdf232a9fbdb9f6ec3aa91a717ecbeb8c87d7f0e721aaf47b0b34_1280.jpg",
              imageAlt: "Laser hair removal",
              button: { text: "Get Started", href: "contact" }
            }
          ]
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardTwo
          title="What Our Clients Say"
          description="Real experiences from clients who have transformed their skin with our laser treatments."
          tag="Client Reviews"
          tagIcon={Heart}
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "Marketing Executive",
              testimonial: "The laser facial treatment at Beautix was incredible. My skin feels smoother and looks more radiant than it has in years. The staff was professional and made me feel comfortable throughout.",
              imageSrc: "https://pixabay.com/get/g82f9787169a11cfc09dbe66da33fe2dc0ef00c59ab7ceb152c3b58817869ec1ea3b7b99cd5e1b7fa644469b367b5d5d57b4d9e2a27df29fe0b73c1d9db0f0d00_1280.jpg",
              imageAlt: "Sarah Johnson"
            },
            {
              id: "2",
              name: "Emily Chen",
              role: "Entrepreneur",
              testimonial: "I've tried many beauty treatments, but the results from Beautix Laser are unmatched. The laser hair removal has been life-changing, and the team's expertise is evident in every session.",
              imageSrc: "https://pixabay.com/get/gebb2ea4c37c8346460441daffced2e3943b2b8c04dfc57a84f6db02114ac7fc7971a307ddea692058e39c96388e2b50d27c0e0cf72db4d1be12d2a528b5749c2_1280.jpg",
              imageAlt: "Emily Chen"
            },
            {
              id: "3",
              name: "Maria Rodriguez",
              role: "Designer",
              testimonial: "The skin resurfacing treatment exceeded my expectations. My acne scars have significantly faded, and my confidence has soared. I highly recommend Beautix Laser to everyone.",
              imageSrc: "https://pixabay.com/get/gb2c8c2d985c71f3e0eaa614079c347ed5160996f7fc8b33abf4c98b07efb79835406e8d04bc072a1d6a0b7c924359f576e8d42edcd80adecdf8c775614d88ede_1280.jpg",
              imageAlt: "Maria Rodriguez"
            },
            {
              id: "4",
              name: "Jessica Williams",
              role: "Teacher",
              testimonial: "Professional, clean, and effective - that's Beautix Laser in three words. The laser treatments have given me the smooth, glowing skin I've always wanted. Worth every penny!",
              imageSrc: "https://pixabay.com/get/g19d2b5512d51007ae26f0934eab90046ab927fb260bff2fb7524e1cceb96e9e45ba92a77fb0970b49c349ccec3b958a2746262c918a016e7a7213bd81cb2c271_1280.jpg",
              imageAlt: "Jessica Williams"
            }
          ]
          textboxLayout="default"
          animationType="opacity"
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardOne
          title="Treatment Packages"
          description="Choose the perfect package for your beauty goals. All treatments include consultation and aftercare guidance."
          tag="Pricing Plans"
          tagIcon={Gem}
          plans={[
            {
              id: "essential",
              badge: "Popular Choice",
              badgeIcon: Star,
              price: "$149",
              subtitle: "Perfect for first-time clients",
              features: [
                "Single laser facial treatment",
                "Skin consultation",
                "Aftercare products",
                "Follow-up guidance"
              ]
            },
            {
              id: "premium",
              badge: "Best Value",
              badgeIcon: Crown,
              price: "$399",
              subtitle: "Comprehensive skin transformation",
              features: [
                "3 laser treatment sessions",
                "Customized treatment plan",
                "Premium aftercare kit",
                "Progress monitoring",
                "Priority booking"
              ]
            },
            {
              id: "luxury",
              badge: "Ultimate Experience",
              badgeIcon: Sparkles,
              price: "$699",
              subtitle: "Complete beauty package",
              features: [
                "6 laser treatment sessions",
                "Multiple treatment types",
                "Luxury spa amenities",
                "Dedicated specialist",
                "Lifetime consultation access"
              ]
            }
          ]
          textboxLayout="default"
          animationType="scale-rotate"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Book Appointment"
          tagIcon={Calendar}
          title="Ready to Transform Your Skin?"
          description="Schedule your consultation today and take the first step towards radiant, beautiful skin. Our experts are here to help you achieve your beauty goals."
          inputPlaceholder="Enter your email address"
          buttonText="Book Now"
          termsText="By booking, you agree to our terms and conditions. We respect your privacy and will never share your information."
          imageSrc="https://pixabay.com/get/gdb0ac17189bb3652a9c1002eb2cf6055f572e93929343eb8f1d1fa9e50cf417213dc29e2a0edb2db93dc3a35155fad951157697c1bb4689ffc41ce3cd81359b0_1280.jpg"
          imageAlt="Beautix Laser studio consultation area"
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Beautix Laser"
          columns={[
            {
              items: [
                { label: "About Us", href: "about" },
                { label: "Our Services", href: "feature" },
                { label: "Testimonials", href: "testimonial" }
              ]
            },
            {
              items: [
                { label: "Pricing", href: "pricing" },
                { label: "Book Appointment", href: "contact" },
                { label: "Contact Info", href: "contact" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}