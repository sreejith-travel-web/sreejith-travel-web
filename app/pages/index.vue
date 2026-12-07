<!-- ~/app/pages/index.vue -->
<script setup lang="ts">
import { computed } from 'vue'
import HomeHero from '~/components/HomeHero.vue'
import HomeAbout from '~/components/HomeAbout.vue'
import type { HomeTestimonialsConfig, TestimonialItem } from '~/components/HomeTestimonials.vue'

// Preload the responsive LCP poster image at 0ms so it doesn't wait for CSS parsing
useHead({
  link: [
    {
      rel: 'preload',
      as: 'image',
      href: '/images/video-posters/sreejith-hero-portrait.webp',
      type: 'image/webp',
      media: '(max-width: 767px)',
      fetchpriority: 'high'
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/images/video-posters/sreejith-hero-landscape.webp',
      type: 'image/webp',
      media: '(min-width: 768px)',
      fetchpriority: 'high'
    }
  ]
})

// Parallel SSR Fetch: Featured Itineraries + Live WordPress Testimonials (Zero Waterfall)
const [{ data: homeItineraries }, { data: liveTestimonials }] = await Promise.all([
  useAsyncData(
    'home-featured-itineraries',
    () => $fetch('/api/itineraries/home'),
    {
      default: () => ({ signature: [], collaborated: [] })
    }
  ),
  useAsyncData(
    'home-live-testimonials',
    () => $fetch<TestimonialItem[]>('/api/cms/testimonials'),
    {
      default: () => []
    }
  )
])

const staticSections = {
  hero: {
    mode: 'slideshow' as const,
    autoplay: true,
    autoplayIntervalMs: 8500,
    subtitleText: 'Regenerative Travel Experiences',
    headingLine1: 'Cultural Immersive Travel in India',
    headingLine2Cursive: 'Inspired by People, Places & Stories',
    description:
      'Designing luxury bespoke journeys bringing together meaningful encounters, rare access, and authentic stories that conventional tourism simply cannot offer.',
    awardImage: '/images/home/award.webp',
    slides: [
      {
        type: 'video' as const,
        videoWebm: '/videos/sreejith-hero.webm',
        videoMp4: '/videos/sreejith-hero.mp4',
        imageDesktop: '/images/video-posters/sreejith-hero-landscape.webp',
        imageMobile: '/images/video-posters/sreejith-hero-portrait.webp',
        alt: 'Scenic river boating & Kerala backwaters signature tour'
      },
      {
        type: 'image' as const,
        imageDesktop: '/images/home/forest-landscape.webp',
        imageMobile: '/images/home/forest-portrait.webp',
        alt: 'Forests, nature and mountain expeditions and trekking'
      },
      {
        type: 'image' as const,
        imageDesktop: '/images/home/solo-landscape.webp',
        imageMobile: '/images/home/solo-portrait.webp',
        alt: 'Lush natural hill regions and bespoke local experiences'
      }
    ]
  },

  about: {
    eyebrow: 'ABOUT ME',
    greeting: 'Hello,',
    name: 'I’m Sree Jith',
    designations: [
      'Travel Experience Designer',
      'Founder, Moksha Stories',
      'Sustainable Travel Expert',
      'Art & Cultural Curator'
    ],
    paragraph:
      'I design bespoke journeys across India, shaped by the people, places, and living cultures that make each destination distinctive. Drawing on years of exploration and trusted local connections, I bring travellers closer to stories and experiences they might otherwise miss.',
    portraitImageDesktop: '/images/home/about-sreejith-pc.webp',
    portraitImageMobile: '/images/home/about-sreejith-mob.webp',
    portraitAlt: 'Sreejith - Travel Experiences Designer & Cultural Collage',
    stats: [
      {
        value: '17+',
        subtitle: 'YEARS',
        description: 'Research & travel design'
      },
      {
        value: '400+',
        subtitle: 'CONNECTIONS',
        description: 'Cultural & local experts'
      },
      {
        value: '120+',
        subtitle: 'EXPERIENCES',
        description: 'Journeys & encounters designed'
      },
      {
        value: '2025',
        subtitle: 'AWARD',
        description: 'Responsible tourism recognition'
      }
    ],
    bottomQuote: 'Places tell you where you are. Stories tell you how it was. People tell you why it matters.',
    ctaLabel: 'Explore My Story',
    ctaTo: '/about'
  },

  categories: {
    eyebrow: 'CATEGORIZED EXPERIENCES',
    titleLine1: 'TRAVEL YOUR WAY.',
    titleLine2Cursive: 'Discover Your Style.',
    subtitle: 'Explore by what moves you. Select a path below to begin crafting your bespoke journey.',
    bottomQuote: 'The true luxury of travel lies in the freedom to choose your own pace, path, and purpose.',
    ctaLabel: 'Explore All Experiences',
    ctaTo: '/itineraries/categories',
    items: [
      {
        id: '01',
        title: 'Nature & Wilderness',
        description: 'Reconnect with wild landscapes, forests and coastlines.',
        image: '/images/itineraries/category/nature.webp',
        alt: 'Moonlit mountain lake through tropical foliage',
        to: '/itineraries/nature'
      },
      {
        id: '02',
        title: 'Culture & Heritage',
        description: 'Discover living traditions, timeless art and heritage.',
        image: '/images/itineraries/category/culture.webp',
        alt: 'Terracotta Temple Portico at Sunset',
        to: '/itineraries/culture'
      },
      {
        id: '03',
        title: 'Places to Stay',
        description: 'Find thoughtful stays rooted in comfort and local charm.',
        image: '/images/itineraries/category/stay.webp',
        alt: 'Kerala Courtyard with Golden Arches',
        to: '/itineraries/stays'
      },
      {
        id: '04',
        title: 'Offbeat Explorations',
        description: 'Follow lesser-known paths to unexpected discoveries.',
        image: '/images/itineraries/category/offbeat.webp',
        alt: 'Engraved River Trail and Compass',
        to: '/itineraries/offbeat'
      },
      {
        id: '05',
        title: 'Wellness & Spirit',
        description: 'Restore your balance through mindful, soulful journeys.',
        image: '/images/itineraries/category/wellness.webp',
        alt: 'Ochre Lotus Over Rippling Hills',
        to: '/itineraries/wellness'
      },
      {
        id: '06',
        title: 'Bespoke Luxury',
        description: 'Enjoy exceptional comfort with a deeply personal touch.',
        image: '/images/itineraries/category/bespoke.webp',
        alt: 'Teal coastal terrace under palm fronds',
        to: '/itineraries/bespoke'
      }
    ]
  },

  journeyFramework: {
    eyebrow: 'THE ART OF TRAVEL DESIGN',
    titleLine1: 'YOUR JOURNEY.',
    titleLine2Cursive: 'Thoughtfully Designed.',
    image: '/images/home/journey-mob.webp',
    alt: 'South Indian Tourism',
    description:
      'Every meaningful journey deserves a thoughtful design. Through our proven Journey Design Framework, we transform your ideas, interests, and travel style into a bespoke experience that is uniquely yours.',
    steps: [
      {
        title: 'Dream',
        subtitle: 'BEGIN WITH YOUR TRAVEL VISION.',
        description:
          'Share your interests, travel style, and the experiences you dream of, so we can begin shaping a journey that feels uniquely yours.'
      },
      {
        title: 'Define',
        subtitle: 'DISCOVER THE RIGHT POSSIBILITIES.',
        description:
          'Explore destinations, stays, seasons, and cultural experiences with us to discover the possibilities that best reflect your vision.'
      },
      {
        title: 'Design',
        subtitle: 'CRAFTING EVERY DETAIL OF YOUR JOURNEY.',
        description:
          'We weave thoughtful stays, seamless logistics, hidden experiences, and local connections into a journey designed around your interests.'
      },
      {
        title: 'Deliver',
        subtitle: 'TRAVEL WITH CONFIDENCE.',
        description:
          'Travel with confidence as we coordinate every detail and provide support throughout, giving you the freedom to enjoy each moment.'
      },
      {
        title: 'Difference',
        subtitle: 'TRAVEL THAT LEAVES A POSITIVE IMPACT.',
        description:
          'Support local communities, celebrate living heritage, and embrace regenerative travel that enriches you and the places you visit.'
      }
    ],
    bottomQuote: 'Let’s design a journey that’s uniquely yours.',
    cta: {
      label: 'PLAN YOUR JOURNEY',
      to: '/planyourjourney'
    }
  },

  waysToWork: {
    eyebrow: 'WAYS TO WORK TOGETHER',
    titleLine1: 'Building Meaningful Travel',
    titleLine2Cursive: 'Together.',
    description:
      'I collaborate with travel professionals, brands, organisations, and global partners to co-create immersive, responsible experiences across South India and beyond.',
    bentoCards: [
      {
        icon: 'users',
        theme: 'trade-brass',
        title: 'B2B Travel Trade Partnerships',
        description:
          'Collaborate on tailor-made itineraries, special interest tours, and unique regional stays crafted seamlessly for your clients.'
      },
      {
        icon: 'building',
        theme: 'corporate-slate',
        title: 'Corporate & Leadership Journeys',
        description:
          'Design impactful offsites, executive retreats, and team experiences deeply rooted in local place, craft, and culture.'
      },
      {
        icon: 'chat',
        theme: 'speaking-laterite',
        title: 'Consulting & Keynote Speaking',
        description:
          'Share ground insights through destination advisory, keynote talks, and panel discussions on regenerative tourism.'
      },
      {
        icon: 'book',
        theme: 'academic-moss',
        title: 'Academic & Research Programs',
        description:
          'Partner on faculty-led study tours, field documentation, and research initiatives that support living heritage.'
      }
    ],
    partnersHeading: 'WHO WE PARTNER WITH',
    partners: [
      { icon: 'globe', theme: 'partner-amber', label: 'Travel Advisors & Tour Operators' },
      { icon: 'stay', theme: 'partner-rosewood', label: 'Boutique & Heritage Stays' },
      { icon: 'academic', theme: 'partner-olive', label: 'Universities & Study Programs' },
      { icon: 'corporate', theme: 'partner-indigo', label: 'Purpose-Led Brands & Teams' },
      { icon: 'trust', theme: 'partner-verdigris', label: 'NGOs, CSR & Heritage Trusts' }
    ],
    bottomCta: {
      label: "LET'S WORK TOGETHER",
      to: '/network'
    }
  },

  impact: {
    eyebrow: 'Making a Difference',
    titleLine1: 'Travel That Leaves A Place',
    titleLine2Cursive: 'Better Than Before.',
    description:
      'We travel slowly, support local communities and protect the beauty that makes each place unforgettable. Every journey is mindful and made to give back.',
    items: [
      {
        id: 'slow-travel',
        shortTitle: 'Slow Travel',
        longTitle: 'Slow travel,\nlasting impact',
        intro:
          'We travel slowly, supporting local communities and protecting the beauty that makes each place unforgettable.',
        img: '/images/impact/impact1.webp',
        alt: 'Lush green tea estates overlooking misty mountains in Kerala, representing slow travel',
        url: '/impact/slow-travel'
      },
      {
        id: 'authentic-connection',
        shortTitle: 'Authentic Over Curated',
        longTitle: 'Authentic\nover curated',
        intro:
          'Stripping away the artificial to reveal the raw, unpolished, and breathtaking reality of living cultures.',
        img: '/images/impact/impact2.webp',
        alt: 'Local artisan performing a traditional dance in vibrant cultural attire',
        url: '/impact/authentic-connection'
      },
      {
        id: 'local-first',
        shortTitle: 'Local First, Always',
        longTitle: 'Local first,\nalways',
        intro:
          'Directly empowering regional artisans, guides, and family-owned stays to keep the economic ecosystem thriving.',
        img: '/images/impact/impact3.webp',
        alt: 'Close-up of a potter spinning clay with bare hands, highlighting local artisans',
        url: '/impact/local-first'
      },
      {
        id: 'protecting-beauty',
        shortTitle: 'Protecting Beauty',
        longTitle: 'Protecting\nnatural beauty',
        intro:
          'Implementing zero-trace practices to ensure pristine landscapes remain untouched for generations to come.',
        img: '/images/impact/impact4.webp',
        alt: 'A tranquil river reflecting dense untouched mangrove forests in South India',
        url: '/impact/protecting-beauty'
      },
      {
        id: 'conscious-choices',
        shortTitle: 'Conscious Choices',
        longTitle: 'Conscious choices,\nlighter footprint',
        intro:
          'Every logistical decision is weighed against its environmental impact, prioritizing sustainable alternatives.',
        img: '/images/impact/impact5.webp',
        alt: 'Eco-friendly heritage stay nestled organically into a forested hillside',
        url: '/impact/conscious-choices'
      },
      {
        id: 'giving-back',
        shortTitle: 'Giving Back',
        longTitle: 'Giving back,\nwhere we go',
        intro:
          'A percentage of every journey directly funds grassroots conservation and community education initiatives.',
        img: '/images/impact/impact6.webp',
        alt: 'Children from a local community smiling and learning outside a heritage village',
        url: '/impact/giving-back'
      }
    ],
    bottomQuote:
      'Meaningful journeys are about making a difference that reaches far beyond the paths we travel.',
    bottomCta: {
      label: 'DISCOVER OUR VALUES',
      to: '/impact'
    }
  },

  journal: {
    eyebrow: 'FROM THE JOURNAL',
    titleLine1: 'STORIES THAT TRAVEL',
    titleLine2Cursive: 'Beyond the journey',
    description:
      'Observations, perspectives, and field notes from years of research and on-the-ground experience. Exploring People, Culture, Heritage, Travel Trends, and Sustainability shaping meaningful journeys.',
    bottomQuote: 'Every journey leaves a story worth carrying forward.',
    bottomCta: {
      label: 'EXPLORE THE JOURNAL',
      to: '/journal/insights'
    }
  },

  networkWeave: {
    eyebrow: 'THE NETWORK',
    title: 'Weaving Stories, Together',
    description:
      'Communities, travel designers and shared ideas—woven into meaningful journeys.',
    cta: {
      label: 'EXPLORE THE NETWORK',
      to: '/network'
    },
    portraits: [
      {
        id: 'weave-1',
        image: '/images/journal/journal1.webp',
        alt: 'Master handloom weaver crafting heirloom textiles in Kerala',
        label: 'Chendamangalam Handloom'
      },
      {
        id: 'weave-2',
        image: '/images/home/journey-pc1.webp',
        alt: 'Local homestead host welcoming travellers across South India',
        label: 'Heritage Homesteads'
      },
      {
        id: 'weave-3',
        image: '/images/journal/journal2.webp',
        alt: 'Oral historian sharing centuries of Malabar maritime stories',
        label: 'Oral Storytellers'
      },
      {
        id: 'weave-4',
        image: '/images/impact/impact6.webp',
        alt: 'Travel designers collaborating on bespoke regional routes',
        label: 'Collaborative Route Design'
      },
      {
        id: 'weave-5',
        image: '/images/home/forest-portrait.webp',
        alt: 'Highland naturalist tracking flora in the Western Ghats',
        label: 'Shola Naturalists'
      },
      {
        id: 'weave-6',
        image: '/images/impact/impact3.webp',
        alt: 'Artisans and cultural partners co-creating mindful experiences',
        label: 'Craft Guilds'
      },
      {
        id: 'weave-7',
        image: '/images/home/journey-mob.webp',
        alt: 'Quiet country boat gliding through palm-fringed Kerala backwaters',
        label: 'Backwater Custodians'
      }
    ]
  }
}

const signatureData = computed(() => ({
  eyebrow: 'SIGNATURE EXPERIENCES',
  titleLine1: 'HANDCRAFTED. IMMERSIVE.',
  titleLine2Cursive: 'Unforgettable.',
  subtitle: 'BESPOKE LUXURY TRAVEL EXPERIENCES IN SOUTH INDIA',
  description:
    'Thoughtfully crafted – influenced by its people, culture, landscapes, and stories. Each experience listed here is an idea and a source of inspiration designed to be personalised, refined, and tailored around you.',
  bottomQuote:
    'Whether you choose one as it is or use it as a starting point, every journey can be reimagined to match your interests, pace, and travel style.',
  ctaLabel: 'EXPLORE EXPERIENCES',
  ctaTo: '/itineraries/signature',
  slider: {
    initialIndex: 0,
    autoplay: false,
    autoplayIntervalMs: 5500,
    infinite: true,
    slides: homeItineraries.value?.signature || []
  }
}))

const collaboratedData = computed(() => ({
  eyebrow: 'COLLABORATED ITINERARIES',
  titleLine1: 'CURATED. AUTHENTIC.',
  titleLine2Cursive: 'Exceptional.',
  subtitle: 'EXCLUSIVE PARTNERSHIP JOURNEYS ACROSS INDIA',
  description:
    'Designed in harmony with local experts, master artisans, and renowned historians. These exclusive journeys grant you unprecedented access to protected heritage sites, private estates, and intimate cultural dialogues.',
  bottomQuote:
    'Experience India through the eyes of its most passionate custodians, with journeys forged through decades of deep-rooted local relationships.',
  ctaLabel: 'DISCOVER COLLABORATIONS',
  ctaTo: '/itineraries/collaborated',
  slider: {
    initialIndex: 0,
    autoplay: true,
    autoplayIntervalMs: 3500,
    infinite: true,
    slides: homeItineraries.value?.collaborated || []
  }
}))

const testimonialsData = computed<HomeTestimonialsConfig>(() => ({
  eyebrow: 'TESTIMONIALS',
  titleLine1: 'Moments Captured',
  titleLine2Cursive: 'Along The Way.',
  description:
    'Glimpses of memorable moments, breathtaking landscapes, and meaningful connections. See the world through the eyes of those who travel with us.',
  items: liveTestimonials.value || [],
  bottomQuote: 'Travel is not merely a destination, but a new way of seeing things.',
  bottomCta: {
    label: 'READ TRAVELER STORIES',
    to: '/journal/stories'
  }
}))

const route = useRoute()

useTravelSeo(() => ({
  enabled: route.path.replace(/\/+$/, '').toLowerCase() !== '/consult',
  pageTitle: 'Sree Jith Travel | Bespoke Luxury Travel Experience Designer',
  pageDesc:
    'Designing luxury bespoke journeys bringing together meaningful experiences and authentic stories across Kerala and South India.',
  canonicalPath: '/',
  ogImage: '/images/og/home.jpg',
  ogImageAlt: 'Sree Jith Travel — Bespoke Luxury Journeys Across Kerala and South India',
  pageType: 'home'
}))
</script>

<template>
  <div class="2xs:overflow-x-hidden">
    <!-- Hero Section -->
    <HomeHero :data="staticSections.hero" />

    <!-- About Section -->
    <HomeAbout :data="staticSections.about" class="bg-surface-light" />

    <!-- Signature Experiences -->
    <LazyHomeSignatureItineraries hydrate-on-visible :data="signatureData" class="bg-bg-light" />

    <!-- Collaborated Itineraries -->
    <LazyHomeCollaboratedItineraries hydrate-on-visible :data="collaboratedData" class="bg-surface-light" />

    <!-- Categorized Itineraries -->
    <LazyHomeCategories hydrate-on-visible :data="staticSections.categories" class="bg-bg-light" />

    <!-- How It Works -->
    <LazyHomeJourneyFramework hydrate-on-visible :data="staticSections.journeyFramework" />

    <!-- Ways To Work Together -->
    <LazyHomeWaysToWork hydrate-on-visible :data="staticSections.waysToWork" class="bg-surface-light" />

    <!-- Making a Difference -->
    <LazyHomeImpact hydrate-on-visible :data="staticSections.impact" class="bg-bg-light" />

    <!-- Live WordPress Testimonials -->
    <LazyHomeTestimonials hydrate-on-visible :data="testimonialsData" class="bg-surface-light" />

    <!-- Journal -->
    <LazyHomeJournal hydrate-on-visible :data="staticSections.journal" class="bg-bg-light" />

    <!-- Network -->
    <LazyHomeNetworkWeave hydrate-on-visible :data="staticSections.networkWeave" />
  </div>
</template>