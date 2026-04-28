"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { CheckCircle, Clock, Layout } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="largeSmallSizeMediumTitles"
        background="none"
        cardStyle="glass-elevated"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Services",
          id: "#features",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="WebPros"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "plain",
      }}
      logoText="WebPros"
      description="Don't have a website yet? We build custom, high-converting sites for businesses like yours. One-time fee, premium quality."
      buttons={[
        {
          text: "Get Your Site",
          href: "#contact",
        },
        {
          text: "Learn More",
          href: "#features",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/medium-shot-colleagues-talking_23-2149006917.jpg?_wi=1"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Professional Websites Simplified",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyEight
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          id: "1",
          title: "Fast Loading",
          subtitle: "Optimized for speed",
          category: "Performance",
          value: "2x Faster",
        },
        {
          id: "2",
          title: "Mobile First",
          subtitle: "Looks great on every device",
          category: "Design",
          value: "Responsive",
        },
        {
          id: "3",
          title: "SEO Optimized",
          subtitle: "Get found on Google",
          category: "Growth",
          value: "Rank Higher",
        },
        {
          id: "4",
          title: "Security Ready",
          subtitle: "SSL included by default",
          category: "Trust",
          value: "Protected",
        },
        {
          id: "5",
          title: "Analytics Integration",
          subtitle: "Track your performance",
          category: "Growth",
          value: "Data-Driven",
        },
      ]}
      title="Why Your Business Needs Us"
      description="We don't just build sites, we build growth engines."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "starter",
          name: "Custom Business Website",
          price: "$500",
          buttons: [
            {
              text: "Get Started",
              href: "#contact",
            },
          ],
          features: [
            "Custom Design",
            "Mobile Responsive",
            "Speed Optimized",
            "SEO Setup",
            "1-Year Maintenance",
          ],
        },
      ]}
      title="Simple Pricing"
      description="Straightforward value for your business."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "100%",
          title: "Satisfaction",
          description: "Client success focus",
          icon: CheckCircle,
        },
        {
          id: "m2",
          value: "500+",
          title: "Websites Built",
          description: "Experienced team",
          icon: Layout,
        },
        {
          id: "m3",
          value: "24h",
          title: "Support",
          description: "Always there for you",
          icon: Clock,
        },
      ]}
      title="Proven Results"
      description="Numbers speak louder than promises."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "John Doe",
          date: "2024-05",
          title: "CEO, Decor",
          quote: "Fantastic service and quick turnaround.",
          tag: "Happy",
          avatarSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-correcting-grammar-mistakes_23-2150171372.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-colleagues-talking_23-2149006917.jpg?_wi=2",
          imageAlt: "business portrait professional",
        },
        {
          id: "2",
          name: "Jane Smith",
          date: "2024-06",
          title: "Owner, Bistro",
          quote: "Finally got my business online seamlessly.",
          tag: "Satisfied",
          avatarSrc: "http://img.b2bpic.net/free-photo/side-view-business-woman-portrait-outdoors_23-2148603027.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/colleagues-discussing-new-ideas-business-meeting_176420-5034.jpg",
          imageAlt: "business portrait professional",
        },
        {
          id: "3",
          name: "Mike Ross",
          date: "2024-07",
          title: "Founder, Tech",
          quote: "Highly recommended for startups.",
          tag: "Growth",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-mature-businessman-with-cup-coffee_23-2147955309.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-portrait-successful-confident-young-woman-start-career-look-determined-get-job-waiting-interview-lean-glass-wall-business-center-smiling-looking-away-satisfied_197531-30572.jpg",
          imageAlt: "business portrait professional",
        },
        {
          id: "4",
          name: "Anna Key",
          date: "2024-08",
          title: "Agent, Realty",
          quote: "Very professional and easy to work with.",
          tag: "Expert",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-attractive-woman-white-shirt-dreamily-looking-camera-with-desk-background-modern-office_574295-5167.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/white-sculptural-chair-futuristic-curved-interior_1194-640230.jpg?_wi=1",
          imageAlt: "business portrait professional",
        },
        {
          id: "5",
          name: "Tom Cook",
          date: "2024-09",
          title: "Manager, Retail",
          quote: "Best investment we made this year.",
          tag: "Value",
          avatarSrc: "http://img.b2bpic.net/free-photo/modern-office-workspace-equipped-digital-design-photo-editing_482257-126934.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/young-adult-businessperson-developing-financial-ideas-management-charts-happy-smiling-professional-office-worker-looking-financial-graphs-while-sitting-desk-using-work-computer_482257-38906.jpg",
          imageAlt: "business portrait professional",
        },
      ]}
      title="Client Success"
      description="What our partners are saying."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "What does the $500 include?",
          content: "Custom design, hosting setup, and basic SEO.",
        },
        {
          id: "q2",
          title: "How long does it take?",
          content: "Usually within 7-10 business days.",
        },
        {
          id: "q3",
          title: "Can I edit the site later?",
          content: "Yes, we provide an easy dashboard.",
        },
        {
          id: "q4",
          title: "Is hosting included?",
          content: "We handle the initial setup and provide guidance.",
        },
        {
          id: "q5",
          title: "Do I own the domain?",
          content: "Absolutely, the domain is registered under your name.",
        },
      ]}
      title="Common Questions"
      description="Clear answers to help you get started."
      faqsAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/3d-rendering-modern-luxury-hotel-office-reception-lounge-hall_105762-1978.jpg"
      imageAlt="modern luxury hotel and office reception"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Start Your Project"
      description="Send us your details and let's get you online."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email Address",
          required: true,
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/white-sculptural-chair-futuristic-curved-interior_1194-640230.jpg?_wi=2"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy",
              href: "#",
            },
          ],
        },
      ]}
      logoText="WebPros"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
