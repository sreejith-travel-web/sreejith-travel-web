<!-- ~/app/pages/network.vue -->
<script setup lang="ts">
import { computed } from 'vue'
import PageHero from '~/components/PageHero.vue'
import PartnerDesigners, { type PartnerDesignersConfig } from '~/components/PartnerDesigners.vue'
import PartnerInner, { type PartnerInnerConfig } from '~/components/PartnerInner.vue'
import PartnerCommunity, {
  type CommunityMemberItem,
  type PartnerCommunityConfig
} from '~/components/PartnerCommunity.vue'

// Live WordPress Custodians Feed (community-data)
const { data: liveCommunityMembers } = await useAsyncData(
  'network-live-community',
  () => $fetch<CommunityMemberItem[]>('/api/cms/community'),
  {
    default: () => []
  }
)

const communityData = computed<PartnerCommunityConfig>(() => ({
  eyebrow: 'People and Community',
  title: 'The Living Heart of Every Place',
  description:
    'Behind every meaningful journey is a trusted circle of artisans, storytellers, home cooks, performers, and local custodians — alongside global partners who share our devotion to place and culture; who welcome travellers into their everyday worlds.',
  ledgerNoun: 'Grassroots Custodians',
  interactionHint: 'Tap any person for their story · Drag stream',
  fallbackImage: '/images/fallbacks/culture.webp',
  fallbackCoverImage: '/images/impact/impact4.webp',
  members: liveCommunityMembers.value || []
}))

const pageData: {
  hero: {
    eyebrow: string
    titleMain: string
    titleItalic: string
    intro: string
    imageDesktop: string
    imageMobile: string
    alt: string
  }
  designers: PartnerDesignersConfig
  content: PartnerInnerConfig
} = {
  hero: {
    eyebrow: 'Bespoke Concierge',
    titleMain: 'Seamless Luxury & Access',
    titleItalic: 'Tailored To Your Rhythm',
    intro:
      'From private heritage access and scholar-led walks to boutique hideaways, every detail is orchestrated with quiet precision.',
    imageDesktop: '/images/home/journey-pc1.webp',
    imageMobile: '/images/home/journey-mob1.webp',
    alt: 'Luxury travel design collaborations across South India'
  },
  designers: {
    eyebrow: 'The Specialists',
    title: 'Collaborated Travel Designers',
    description:
      'Regional scholars, naturalists, and cultural specialists who co-create deeply researched journeys alongside us.',
    infinite: true,
    designers: [
      {
        id: 'ananya-roy',
        name: 'Ananya Roy',
        role: 'Heritage Specialist',
        location: 'Kolkata, India',
        intro:
          'Conservation architect curating intimate restoration walks and living courtyard histories.',
        avatar: '/images/itineraries/dummy1.webp',
        coverImage: '/images/itineraries/category/culture.webp',
        tint: 'gold'
      },
      {
        id: 'marcus-vance',
        name: 'Marcus Vance',
        role: 'Wilderness Guide',
        location: 'Melbourne, Australia',
        intro:
          'Expeditionist designing low-impact highland treks and quiet estuarine birding corridors.',
        avatar: '/images/itineraries/dummy3.webp',
        coverImage: '/images/itineraries/category/nature.webp',
        tint: 'sage'
      },
      {
        id: 'kavita-nair',
        name: 'Kavita Nair',
        role: 'Textile Historian',
        location: 'Kochi, India',
        intro:
          'Connecting discerning travellers directly with master weavers and ancestral handloom guilds.',
        avatar: '/images/testimonials/avatar.webp',
        coverImage: '/images/itineraries/category/bespoke.webp',
        tint: 'peach'
      },
      {
        id: 'priya-sharma',
        name: 'Priya Sharma',
        role: 'Wellness Curator',
        location: 'Rishikesh, India',
        intro:
          'Practitioner shaping unhurried Ayurvedic and contemplative retreats grounded in classical lineage.',
        avatar: '/images/home/solo-portrait.webp',
        coverImage: '/images/itineraries/category/wellness.webp',
        tint: 'sky'
      },
      {
        id: 'liam-davies',
        name: 'Liam Davies',
        role: 'Culinary Anthropologist',
        location: 'London, UK',
        intro:
          'Documenting heirloom spice routes, coastal harvests, and matriarchal kitchen traditions.',
        avatar: '/images/itineraries/dummy6.webp',
        coverImage: '/images/itineraries/category/offbeat.webp',
        tint: 'copper'
      },
      {
        id: 'devika-menon',
        name: 'Devika Menon',
        role: 'Vernacular Stays Curator',
        location: 'Palakkad, India',
        intro:
          'Stewarding restored timber homesteads and quiet estate hideaways across rural Malabar.',
        avatar: '/images/itineraries/dummy9.webp',
        coverImage: '/images/itineraries/category/stay.webp',
        tint: 'gold'
      }
    ]
  },
  content: {
    partnerships: {
      eyebrow: 'Partnerships',
      title: 'Creating meaningful journeys Together.',
      description:
        'I work with travel agents, tour operators, event planners, brands and like-minded organisations to co-create authentic, culturally immersive and sustainable travel experiences across South India.',
      image: '/images/impact/impact1.webp',
      imageAlt: 'Meaningful travel partnerships across South India',
      cards: [
        {
          icon: 'users',
          theme: 'cream',
          title: 'B2B Travel Trade Partnerships',
          description:
            'Collaborate on tailor-made itineraries, special interest tours and unique stays for your clients.'
        },
        {
          icon: 'building',
          theme: 'sky',
          title: 'Corporate Experiences',
          description:
            'Design impactful offsites, leadership journeys and team experiences rooted in place and culture.'
        },
        {
          icon: 'chat',
          theme: 'peach',
          title: 'Consulting & Speaking',
          description:
            'Share insights through consulting, keynote talks and panel discussions on responsible and meaningful tourism.'
        },
        {
          icon: 'book',
          theme: 'sage',
          title: 'Education & Research',
          description:
            'Partner on educational journeys, study tours and research projects that support local communities and heritage.'
        }
      ]
    },
    network: {
      eyebrow: 'The Network',
      title: 'Join the Network',
      paragraphs: [
        'We’re always looking for unique stays providers, passionate travel creators, storytellers, artisans, performers and experience providers who share a commitment to meaningful and responsible tourism.',
        'Become part of a trusted network that celebrates local communities, supports sustainable livelihoods and creates enriching travel experiences for discerning travellers.'
      ],
      image: '/images/impact/impact3.webp',
      imageAlt: 'Join the trusted network of local creators and stays',
      cta: {
        label: 'JOIN THE NETWORK',
        to: '/contact'
      }
    }
  }
}

useTravelSeo({
  pageTitle: 'Our Network & Cultural Custodians',
  pageDesc:
    'Meet the local custodians, master artisans, naturalists, regional route designers, and global travel partners co-creating journeys across South India.',
  canonicalPath: '/network',
  ogImage: '/images/og/network.jpg',
  ogImageAlt: 'Our Network of Cultural Custodians, Specialists, and Travel Partners',
  pageType: 'network',
  breadcrumbName: 'Our Network'
})
</script>

<template>
  <div class="overflow-x-clip">
    <PageHero :data="pageData.hero" />

    <!-- 1. Live WordPress Community Moving Capsule Streams & Dossier -->
    <PartnerCommunity :data="communityData" />

    <!-- 2. Collaborated Travel Designers Centered Slider -->
    <PartnerDesigners :data="pageData.designers" />

    <!-- 3. Partnerships Soft-Gradient Bento & Join the Network -->
    <PartnerInner :data="pageData.content" />
  </div>
</template>