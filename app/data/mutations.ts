import type { Mutation, CategoryInfo, MutationCategory } from '~/types/catalog';

export const CATEGORIES: Record<MutationCategory, CategoryInfo> = {
  'neural-enhancement': {
    id: 'neural-enhancement',
    name: 'Neural Enhancement',
    description: 'Cognitive augmentations and brain-computer interfaces',
    iconUrl: '/icons/neural.svg',
    color: '#00ff9f',
    restrictionLevel: 'licensed'
  },
  'physical-augmentation': {
    id: 'physical-augmentation',
    name: 'Physical Augmentation', 
    description: 'Strength, endurance, and motor function improvements',
    iconUrl: '/icons/physical.svg',
    color: '#ff6b35',
    restrictionLevel: 'public'
  },
  'sensory-modification': {
    id: 'sensory-modification',
    name: 'Sensory Modification',
    description: 'Enhanced sight, hearing, and new sensory capabilities',
    iconUrl: '/icons/sensory.svg',
    color: '#4ecdc4',
    restrictionLevel: 'licensed'
  },
  'metabolic-alteration': {
    id: 'metabolic-alteration',
    name: 'Metabolic Alteration',
    description: 'Biological process optimization and life extension',
    iconUrl: '/icons/metabolic.svg',
    color: '#45b7d1',
    restrictionLevel: 'classified'
  },
  'genetic-rewrite': {
    id: 'genetic-rewrite',
    name: 'Genetic Rewrite',
    description: 'Fundamental DNA modifications and species transcendence',
    iconUrl: '/icons/genetic.svg',
    color: '#f093fb',
    restrictionLevel: 'experimental'
  },
  'cybernetic-integration': {
    id: 'cybernetic-integration',
    name: 'Cybernetic Integration',
    description: 'Hardware-biology fusion and digital consciousness',
    iconUrl: '/icons/cybernetic.svg',
    color: '#c471ed',
    restrictionLevel: 'classified'
  },
  'bio-weaponry': {
    id: 'bio-weaponry',
    name: 'Bio-Weaponry',
    description: 'Combat enhancements and defensive modifications',
    iconUrl: '/icons/weapon.svg',
    color: '#ff4757',
    restrictionLevel: 'classified'
  },
  'aesthetic-modification': {
    id: 'aesthetic-modification',
    name: 'Aesthetic Modification',
    description: 'Appearance alterations and identity reconstruction',
    iconUrl: '/icons/aesthetic.svg',
    color: '#ffa726',
    restrictionLevel: 'public'
  }
};

export const SAMPLE_MUTATIONS: Mutation[] = [
  {
    id: 'adoptive-chromatic-skin-acs9',
    name: 'Adoptive Chromatic Skin (ACS-9)',
    description: 'Nano-pigment cells woven into dermis layer, controlled by neural signals',
    longDescription: 'Revolutionary nano-pigment integration technology allows real-time skin color manipulation through direct neural control. Beneficial for camouflage, personal expression, and mood-based color changes. The ACS-9 system features millions of microscopic chromatic cells embedded in the dermis, responding instantly to conscious thought and subconscious emotional states.',
    category: 'aesthetic-modification',
    price: 28500,
    currency: 'credits',
    rarity: 'rare',
    effects: [
      {
        id: 'neural-pigment-control',
        name: 'Neural Chromatic Control',
        description: 'Conscious control over skin pigmentation and color patterns',
        modifier: 6,
        duration: 'permanent'
      },
      {
        id: 'mood-responsive-coloring',
        name: 'Emotional Color Display',
        description: 'Automatic color changes based on emotional state',
        modifier: 4,
        duration: 'permanent'
      },
      {
        id: 'adaptive-camouflage',
        name: 'Environmental Camouflage',
        description: 'Blend with surroundings for stealth applications',
        modifier: 5,
        duration: 'permanent'
      }
    ],
    risks: [
      {
        id: 'emotional-broadcasting',
        name: 'Uncontrolled Emotional Display',
        description: 'Risk of involuntary color changes revealing private emotions',
        probability: 32,
        severity: 'moderate'
      },
      {
        id: 'pigment-instability',
        name: 'Chromatic Degradation',
        description: 'Gradual loss of color range and intensity over time',
        probability: 15,
        severity: 'minimal'
      },
      {
        id: 'neural-fatigue',
        name: 'Control System Fatigue',
        description: 'Mental exhaustion from prolonged conscious color control',
        probability: 22,
        severity: 'minimal'
      }
    ],
    manufacturer: 'ChromaTech Industries',
    model: 'ACS-9-2024',
    version: '9.1.2',
    approvalCode: 'CTI-PIGM-2024-958',
    glitchIntensity: 5,
    tags: ['camouflage', 'expression', 'neural-control', 'mood', 'stealth', 'artistic'],
    inStock: true,
    stockCount: 89,
    isNewRelease: true,
    isFeatured: false,
    isRestricted: false,
    popularity: 84,
    successRate: 91,
    createdAt: new Date('2024-09-15'),
    updatedAt: new Date('2024-09-28')
  },
  {
    id: 'hypero2-lung-filtration-hlf12',
    name: 'HyperO2 Lung Filtration System (HLF-12)',
    description: 'Lungs lined with bio-adaptive alveolar mesh, increasing surface area by 300%',
    longDescription: 'Revolutionary respiratory enhancement system featuring bio-adaptive alveolar mesh technology that triples lung surface area for maximum oxygen absorption. Integrated hemoglobin-boosting enzymes ensure ultra-efficient oxygen transport throughout the body, while intelligent respiratory regulators automatically adjust breathing rate and pressure in real-time for optimal performance in extreme environments.',
    category: 'physical-augmentation',
    price: 52000,
    currency: 'credits',
    rarity: 'epic',
    effects: [
      {
        id: 'enhanced-oxygen-absorption',
        name: 'Triple Oxygen Capacity',
        description: '300% increase in lung surface area and oxygen processing',
        modifier: 3,
        duration: 'permanent'
      },
      {
        id: 'hemoglobin-boost',
        name: 'Enhanced Oxygen Transport',
        description: 'Enzyme-boosted hemoglobin for maximum oxygen delivery',
        modifier: 4,
        duration: 'permanent'
      },
      {
        id: 'adaptive-regulation',
        name: 'Intelligent Respiratory Control',
        description: 'Real-time breathing optimization for any environment',
        modifier: 5,
        duration: 'permanent'
      },
      {
        id: 'extreme-environment-adaptation',
        name: 'Environmental Adaptation',
        description: 'Optimal performance in high-altitude and toxic environments',
        modifier: 6,
        duration: 'permanent'
      }
    ],
    risks: [
      {
        id: 'oxygen-toxicity',
        name: 'Hyperoxia Risk',
        description: 'Potential oxygen toxicity from excessive absorption at sea level',
        probability: 18,
        severity: 'moderate'
      },
      {
        id: 'pressure-sensitivity',
        name: 'Barometric Sensitivity',
        description: 'Extreme sensitivity to rapid pressure changes',
        probability: 25,
        severity: 'moderate'
      },
      {
        id: 'system-overload',
        name: 'Respiratory System Overload',
        description: 'Risk of system failure under extreme stress conditions',
        probability: 8,
        severity: 'high'
      },
      {
        id: 'dependency-syndrome',
        name: 'Enhanced Performance Dependency',
        description: 'Psychological reliance on enhanced respiratory capabilities',
        probability: 35,
        severity: 'minimal'
      }
    ],
    prerequisites: ['lung-capacity-assessment', 'cardiovascular-evaluation'],
    manufacturer: 'AeroTech Biologics',
    model: 'HLF-12-2024',
    version: '12.3.1',
    approvalCode: 'ATB-RESP-2024-471',
    glitchIntensity: 4,
    tags: ['respiratory', 'endurance', 'extreme-environments', 'athletic', 'military', 'performance'],
    inStock: true,
    stockCount: 31,
    isNewRelease: true,
    isFeatured: true,
    isRestricted: false,
    popularity: 88,
    successRate: 93,
    createdAt: new Date('2024-09-20'),
    updatedAt: new Date('2024-09-28')
  },
  {
    id: 'titan-myosin-protein-tmp88',
    name: 'Titan-Myosin Protein Infusion (TMP-88)',
    description: 'Lab-grown supermyosin inspired by insect and cephalopod muscle efficiency',
    longDescription: 'Revolutionary muscle enhancement utilizing bio-engineered supermyosin proteins derived from the most efficient muscle systems in nature. Combining the explosive power of insect flight muscles with the adaptive strength of cephalopod tentacles, TMP-88 fundamentally restructures human muscle fibers for unprecedented strength, density, and explosive power output.',
    category: 'physical-augmentation',
    price: 125000,
    currency: 'bio-tokens',
    rarity: 'legendary',
    effects: [
      {
        id: 'supermyosin-strength',
        name: 'Exponential Strength Amplification',
        description: '500-1000% increase in baseline human strength capacity',
        modifier: 8,
        duration: 'permanent'
      },
      {
        id: 'explosive-power',
        name: 'Insect-Grade Explosive Power',
        description: 'Lightning-fast muscle contractions with devastating force',
        modifier: 9,
        duration: 'permanent'
      },
      {
        id: 'adaptive-density',
        name: 'Cephalopod Muscle Density',
        description: 'Muscle fibers adapt density based on load requirements',
        modifier: 7,
        duration: 'permanent'
      },
      {
        id: 'enhanced-endurance',
        name: 'Optimized Energy Efficiency',
        description: 'Dramatically reduced energy consumption during exertion',
        modifier: 6,
        duration: 'permanent'
      }
    ],
    risks: [
      {
        id: 'bone-stress-fractures',
        name: 'Skeletal System Overload',
        description: 'Bones may fracture under extreme muscle force',
        probability: 28,
        severity: 'high'
      },
      {
        id: 'protein-cascade-failure',
        name: 'Myosin System Collapse',
        description: 'Complete muscle system failure if protein synthesis disrupted',
        probability: 5,
        severity: 'extreme'
      },
      {
        id: 'cardiovascular-strain',
        name: 'Circulatory System Stress',
        description: 'Heart may struggle to supply enhanced muscle tissue',
        probability: 22,
        severity: 'high'
      },
      {
        id: 'metabolic-hyperdrive',
        name: 'Extreme Caloric Demand',
        description: 'Requires 400-800% increased nutritional intake',
        probability: 100,
        severity: 'moderate'
      },
      {
        id: 'strength-dysphoria',
        name: 'Power Control Syndrome',
        description: 'Difficulty controlling enhanced strength in daily activities',
        probability: 45,
        severity: 'moderate'
      }
    ],
    prerequisites: ['titanium-skeleton-base', 'cardiovascular-evaluation', 'metabolic-assessment'],
    incompatibleWith: ['basic-muscle-enhancers'],
    manufacturer: 'Titan Biologics Consortium',
    model: 'TMP-88-2024',
    version: '88.2.7',
    approvalCode: 'TBC-MUSC-EXP-2024-189',
    glitchIntensity: 8,
    tags: ['strength', 'explosive-power', 'bio-engineering', 'legendary', 'extreme', 'military'],
    inStock: true,
    stockCount: 3,
    isNewRelease: true,
    isFeatured: true,
    isRestricted: true,
    popularity: 97,
    successRate: 76,
    createdAt: new Date('2024-09-25'),
    updatedAt: new Date('2024-09-28')
  }
];

// Utility functions for data management
export const getMutationById = (id: string): Mutation | undefined => {
  return SAMPLE_MUTATIONS.find(mutation => mutation.id === id);
};

export const getMutationsByCategory = (category: MutationCategory): Mutation[] => {
  return SAMPLE_MUTATIONS.filter(mutation => mutation.category === category);
};

export const getFeaturedMutations = (): Mutation[] => {
  return SAMPLE_MUTATIONS.filter(mutation => mutation.isFeatured);
};

export const getAvailableMutations = (): Mutation[] => {
  return SAMPLE_MUTATIONS.filter(mutation => mutation.inStock);
};

export const searchMutations = (query: string): Mutation[] => {
  const searchTerm = query.toLowerCase();
  return SAMPLE_MUTATIONS.filter(mutation => 
    mutation.name.toLowerCase().includes(searchTerm) ||
    mutation.description.toLowerCase().includes(searchTerm) ||
    mutation.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
    mutation.manufacturer.toLowerCase().includes(searchTerm)
  );
};