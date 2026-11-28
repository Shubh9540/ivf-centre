export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLinkItem {
  id: string;
  platform: 'facebook' | 'instagram' | 'linkedin' | 'youtube' | 'tiktok';
  label: string;
  href: string;
}

export interface FooterData {
  logo: string;
  logoAlt: string;
  description: string;
  quickLinksTitle: string;
  quickLinks: NavLinkItem[];
  moreLinksTitle: string;
  moreLinks: NavLinkItem[];
  contactInfoTitle: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  address: string;
  socialLinks: SocialLinkItem[];
  followLabel: string;
  copyright: string;
  poweredByPrefix: string;
  poweredByLabel: string;
  poweredByHref: string;
}

export interface IvfCentreHeaderData {
  logo: string;
  logoAlt: string;
  navLinks: NavLinkItem[];
  ctaLabel: string;
  ctaHref: string;
  mobileMenuLabel: string;
  closeMenuLabel: string;
}

export interface HeroHighlightItem {
  id: string;
  icon: 'team' | 'lab' | 'heart';
  label: string;
}

export interface HeroThumbnailItem {
  id: string;
  image: string;
  alt: string;
}

export interface IvfCentreHeroData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  thumbnails: HeroThumbnailItem[];
  highlights: HeroHighlightItem[];
}

export interface AboutBulletItem {
  id: string;
  label: string;
}

export interface IvfCentreAboutUsData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  mainImage: string;
  mainImageAlt: string;
  insetImage: string;
  insetImageAlt: string;
  experienceValue: string;
  experienceLabel: string;
  bullets: AboutBulletItem[];
}

export interface WhyChooseUsBentoCard {
  id: string;
  type: 'image' | 'stat';
  src?: string;
  alt?: string;
  tone?: 'blush' | 'mint';
  icon?: 'doctors' | 'centers' | 'awards';
  target?: number;
  suffix?: string;
  title?: string;
  description?: string;
}

export interface IvfCentreWhyChooseUsData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  cards: WhyChooseUsBentoCard[];
}

export interface ServiceCardItem {
  id: string;
  icon: 'ivf' | 'egg' | 'embryo' | 'preservation' | 'surrogacy' | 'male' | 'ovulation' | 'pgt';
  title: string;
  description: string;
  hoverImage: string;
  hoverImageAlt: string;
  href: string;
}

export interface IvfCentreServicesData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  items: ServiceCardItem[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorSubtitle: string;
}

export interface IvfCentreTestimonialsData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  image: string;
  imageAlt: string;
  prevLabel: string;
  nextLabel: string;
  reviewLabel: string;
  statValue: string;
  statLabel: string;
  items: TestimonialItem[];
}

export interface IvfCentreContactData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  image: string;
  imageAlt: string;
  addressLabel: string;
  address: string;
  callLabel: string;
  phone: string;
  phoneHref: string;
  emailLabel: string;
  email: string;
  emailHref: string;
  formTitle: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  phonePlaceholder: string;
  datePlaceholder: string;
  messagePlaceholder: string;
  submitLabel: string;
  successTitle: string;
  successMessage: string;
  resetLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface IvfCentreFaqData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  image: string;
  imageAlt: string;
  items: FaqItem[];
}

export interface HomeComponentEntry {
  key: 'Hero' | 'AboutUs' | 'Services' | 'WhyChooseUs' | 'Testimonials' | 'Faq' | 'Contact';
  component: string;
}

export interface IvfCentreTemplateData {
  common: {
    theme: {
      fontFamily: string;
      displayFontFamily: string;
    };
    Footer: FooterData;
  };
  categories: {
    IvfCentre: {
      sections: {
        Header: {
          variants: {
            IvfCentreHeader2: IvfCentreHeaderData;
          };
        };
        Hero: {
          variants: {
            IvfCentreHero2: IvfCentreHeroData;
          };
        };
        AboutUs: {
          variants: {
            IvfCentreAboutUs2: IvfCentreAboutUsData;
          };
        };
        WhyChooseUs: {
          variants: {
            IvfCentreWhyChooseUs2: IvfCentreWhyChooseUsData;
          };
        };
        Services: {
          variants: {
            IvfCentreServices2: IvfCentreServicesData;
          };
        };
        Testimonials: {
          variants: {
            IvfCentreTestimonials2: IvfCentreTestimonialsData;
          };
        };
        Faq: {
          variants: {
            IvfCentreFaq2: IvfCentreFaqData;
          };
        };
        Contact: {
          variants: {
            IvfCentreContact2: IvfCentreContactData;
          };
        };
      };
    };
  };
  pages: {
    home: {
      components: HomeComponentEntry[];
    };
  };
}
