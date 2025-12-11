"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroChatPrompt from '@/components/sections/hero/HeroChatPrompt';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import ParallaxAbout from '@/components/sections/about/ParallaxAbout';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import ContactText from '@/components/sections/contact/ContactText';
import FooterSocial from '@/components/sections/footer/FooterSocial';
import { Award, ChefHat, Facebook, Instagram, Leaf, MapPin, Star, Twitter, Utensils } from "lucide-react";

export default function RestaurantPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="large"
      sizing="smallSizeLargeTitles"
      background="dotGrid"
      cardStyle="floating"
      primaryButtonStyle="neon-glow-border"
      secondaryButtonStyle="glass"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Nyam-Yam"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Menu", id: "menu" },
            { name: "About", id: "about" },
            { name: "Reviews", id: "testimonials" },
            { name: "Reserve", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroChatPrompt
          title="Welcome to Nyam-Yam"
          description="Experience extraordinary culinary excellence where every dish tells a story of passion, flavor, and craftsmanship. Discover a world of authentic tastes."
          tag="Fine Dining"
          tagIcon={Utensils}
          promptText="Reserve your table now"
          featureTags={[
            { id: "1", label: "Farm Fresh", icon: Leaf },
            { id: "2", label: "Chef Curated", icon: ChefHat },
            { id: "3", label: "Locally Sourced", icon: MapPin }
          ]}
          ariaLabel="Nyam-Yam restaurant hero section"
        />
      </div>

      <div id="menu" data-section="menu">
        <ProductCardFour
          title="Signature Dishes"
          description="Handpicked selections that showcase our culinary mastery and commitment to quality ingredients."
          tag="Featured"
          tagIcon={Star}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          containerStyle="default"
          useInvertedBackground="noInvert"
          products={[
            {
              id: "1",
              name: "Pan-Seared Duck Breast",
              price: "$38",
              variant: "Orange Gastrique & Wild Mushrooms",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765466370944-37cnevov.jpg",
              imageAlt: "Pan-Seared Duck Breast with elegant plating",
              isFavorited: false
            },
            {
              id: "2",
              name: "Grilled Wagyu Ribeye",
              price: "$52",
              variant: "Truffle Butter & Seasonal Vegetables",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765466371807-k1304us8.jpg",
              imageAlt: "Grilled Wagyu Ribeye with premium accompaniments",
              isFavorited: false
            },
            {
              id: "3",
              name: "Chocolate Soufflé",
              price: "$16",
              variant: "Dark Chocolate & Vanilla Bean Ice Cream",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765466372868-l4l7ziqc.jpg",
              imageAlt: "Decadent Chocolate Soufflé dessert",
              isFavorited: false
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <ParallaxAbout
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765463655717-00qgi7v7.jpg"
          imageAlt="Nyam-Yam professional kitchen and chef team"
          buttons={[
            { text: "Explore Our Story", href: "#" }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentyOne
          title="Why Choose Nyam-Yam"
          description="Every detail matters. From ingredient selection to plate presentation, we maintain the highest standards."
          tag="Our Promise"
          tagIcon={Award}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765463381967-rbazm5ug.jpg"
          imageAlt="Executive Chef at Nyam-Yam"
          mediaPosition="left"
          useInvertedBackground="noInvert"
          accordionItems={[
            {
              id: "1",
              title: "Sourced with Care",
              content: "We partner exclusively with local farmers and sustainable suppliers. Every ingredient is selected for quality, freshness, and ethical sourcing."
            },
            {
              id: "2",
              title: "Expert Craftsmanship",
              content: "Our culinary team brings decades of combined experience from Michelin-starred kitchens around the world, refined through years of dedication to the craft."
            },
            {
              id: "3",
              title: "Unforgettable Experience",
              content: "Beyond food, we create memories. Every visit is an opportunity to experience exceptional service in an elegant, welcoming atmosphere."
            }
          ]}
          buttons={[
            { text: "Reserve Now", href: "#contact" }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSix
          title="What Our Guests Say"
          description="Real experiences from real diners who've discovered the Nyam-Yam difference."
          textboxLayout="default"
          useInvertedBackground="noInvert"
          animationType="slide-up"
          speed={30}
          testimonials={[
            {
              id: "1",
              name: "Sarah Mitchell",
              handle: "@sarahdines",
              testimonial: "The most incredible dining experience of my life. Every course was a masterpiece. The attention to detail is simply unmatched.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765463656907-cyjjbt6r.jpg",
              imageAlt: "Sarah Mitchell"
            },
            {
              id: "2",
              name: "James Chen",
              handle: "@jameslovestofood",
              testimonial: "Nyam-Yam has set a new standard for fine dining in our city. The chef's creativity knows no bounds.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765463658635-mpd74dzw.jpg",
              imageAlt: "James Chen"
            },
            {
              id: "3",
              name: "Victoria Rodriguez",
              handle: "@victoria.eats",
              testimonial: "A hidden gem. The ambiance is perfect, the service is impeccable, and the food is simply divine. We'll be back again and again.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765463657720-7x6yjxfw.jpg",
              imageAlt: "Victoria Rodriguez"
            },
            {
              id: "4",
              name: "David Park",
              handle: "@davidcuisine",
              testimonial: "Finally found a restaurant that understands true craftsmanship. Every bite reflects passion and expertise. Absolutely phenomenal.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765463659775-wpgxmpga.jpg",
              imageAlt: "David Park"
            },
            {
              id: "5",
              name: "Emma Thompson",
              handle: "@emmadineout",
              testimonial: "Celebrated our anniversary here and it was unforgettable. The chef's tasting menu was perfection. Worth every penny.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765463656907-cyjjbt6r.jpg",
              imageAlt: "Emma Thompson"
            },
            {
              id: "6",
              name: "Michael Santos",
              handle: "@michaelkitchen",
              testimonial: "As a food critic, I've dined at countless restaurants. Nyam-Yam stands in a league of its own. Extraordinary.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765463658635-mpd74dzw.jpg",
              imageAlt: "Michael Santos"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready for an unforgettable culinary journey? Reserve your table today and let us create a dining experience you'll never forget."
          animationType="entrance-slide"
          useInvertedBackground="noInvert"
          buttons={[
            { text: "Reserve Table", href: "tel:+1234567890" },
            { text: "View Hours", href: "#" }
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSocial
          logoText="Nyam-Yam"
          copyrightText="© Nyam-Yam Restaurant, 2025. All rights reserved."
          columns={[
            {
              title: "Restaurant",
              items: [
                { label: "About Us", href: "about" },
                { label: "Menu", href: "menu" },
                { label: "Private Events", href: "#" }
              ]
            },
            {
              title: "Dining",
              items: [
                { label: "Reserve Table", href: "#contact" },
                { label: "Hours", href: "#" },
                { label: "Location", href: "#" }
              ]
            },
            {
              title: "Connect",
              items: [
                { label: "Contact", href: "#" },
                { label: "Email", href: "mailto:reservations@nyamyam.com" },
                { label: "Phone", href: "tel:+1234567890" }
              ]
            }
          ]}
          socialLinks={[
            { icon: Instagram, href: "https://instagram.com", ariaLabel: "Instagram" },
            { icon: Facebook, href: "https://facebook.com", ariaLabel: "Facebook" },
            { icon: Twitter, href: "https://twitter.com", ariaLabel: "Twitter" }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}