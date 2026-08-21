/**
 * Whiskers & Wags - Data Store
 * Comprehensive catalog for products, services, adoptable pets, blog posts, and reviews.
 */

const PET_DATA = {
  // Categories available in the store
  categories: [
    { id: 'all', name: 'All Products', icon: '🐾' },
    { id: 'food', name: 'Food & Nutrition', icon: '🥩' },
    { id: 'treats', name: 'Gourmet Treats', icon: '🦴' },
    { id: 'toys', name: 'Toys & Enrichment', icon: '🎾' },
    { id: 'beds', name: 'Beds & Furniture', icon: '🛏️' },
    { id: 'collars', name: 'Leashes & Apparel', icon: '🦮' },
    { id: 'health', name: 'Health & Grooming', icon: '🧴' },
    { id: 'accessories', name: 'Bowls & Tech', icon: '🥣' }
  ],

  // Pet Species filter tags
  species: [
    { id: 'all', name: 'All Pets', emoji: '🐾' },
    { id: 'dog', name: 'Dogs', emoji: '🐶' },
    { id: 'cat', name: 'Cats', emoji: '🐱' },
    { id: 'bird', name: 'Birds', emoji: '🦜' },
    { id: 'small', name: 'Small Pets', emoji: '🐹' },
    { id: 'aquatic', name: 'Fish & Reptiles', emoji: '🐠' }
  ],

  // Comprehensive Product Catalog
  products: [
    {
      id: 'prod-1',
      name: 'Wilderness Salmon & Sweet Potato Grain-Free Kibble',
      species: 'dog',
      category: 'food',
      price: 54.99,
      originalPrice: 64.99,
      rating: 4.9,
      reviewsCount: 142,
      badge: 'Best Seller',
      badgeColor: 'bg-amber-500',
      image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=600&q=80',
      shortDesc: 'High-protein, grain-free formula loaded with wild Alaskan salmon and real sweet potatoes for radiant coats.',
      description: 'Crafted specifically for active adult dogs and pups with sensitive skin. Whiskers & Wags Wilderness blend features freshly caught wild Alaskan salmon rich in Omega-3 & 6 fatty acids, prebiotics for gut microbiome health, and antioxidant-rich cranberries and sweet potatoes.',
      ingredients: 'Wild Salmon, Deboned Turkey, Sweet Potatoes, Peas, Salmon Oil, Cranberries, Blueberries, Probiotic Blend.',
      specifications: {
        weight: '12 lbs (5.44 kg)',
        lifeStage: 'Adult / All Life Stages',
        dietType: 'Grain-Free, Non-GMO, No Artificial Preservatives',
        origin: 'Made in USA'
      },
      inStock: true,
      stockCount: 28,
      isFeatured: true
    },
    {
      id: 'prod-2',
      name: 'Royal Heritage Freeze-Dried Raw Chicken Morsels',
      species: 'cat',
      category: 'treats',
      price: 18.50,
      originalPrice: 22.00,
      rating: 4.8,
      reviewsCount: 89,
      badge: '100% Organic',
      badgeColor: 'bg-emerald-500',
      image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=600&q=80',
      shortDesc: 'Gently freeze-dried single-ingredient free-range chicken bites for feline royalty.',
      description: 'Give your feline companion the pure taste of nature. Made from 100% USDA organic free-range chicken breast, gently freeze-dried to lock in essential vitamins, taurine, and irresistible aroma.',
      ingredients: '100% Pure Organic Cage-Free Chicken Breast & Chicken Liver.',
      specifications: {
        weight: '6.5 oz (184 g)',
        lifeStage: 'All Life Stages (Kittens to Seniors)',
        dietType: 'Single Ingredient, Grain & Gluten Free',
        origin: 'Farm-Raised in Wisconsin'
      },
      inStock: true,
      stockCount: 45,
      isFeatured: true
    },
    {
      id: 'prod-3',
      name: 'Orthopedic Memory Foam Cloud Calming Dog Bed',
      species: 'dog',
      category: 'beds',
      price: 79.99,
      originalPrice: 99.99,
      rating: 5.0,
      reviewsCount: 215,
      badge: 'Vet Recommended',
      badgeColor: 'bg-indigo-500',
      image: 'https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?auto=format&fit=crop&w=600&q=80',
      shortDesc: 'High-density orthopedic foam with faux-fur bolsters for restorative joint support and deep sleep.',
      description: 'Engineered with dual-layer medical grade memory foam to ease joint pain, hip dysplasia, and arthritis. The ultra-soft plush circular bolster creates a secure nesting haven that relieves anxiety.',
      ingredients: 'Hypoallergenic Plush Cover (Machine Washable), High-Density Memory Foam Base, Non-Skid Bottom.',
      specifications: {
        dimensions: '36" x 28" x 8" (Large)',
        color: 'Oatmeal Whisper / Slate Grey',
        care: 'Removable, machine washable zippered cover',
        warranty: '1-Year Sag-Free Guarantee'
      },
      inStock: true,
      stockCount: 16,
      isFeatured: true
    },
    {
      id: 'prod-4',
      name: 'Interactive Smart Laser & Feather Cat Toy',
      species: 'cat',
      category: 'toys',
      price: 29.99,
      originalPrice: 38.00,
      rating: 4.7,
      reviewsCount: 76,
      badge: 'Top Rated',
      badgeColor: 'bg-purple-500',
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80',
      shortDesc: 'Automated 360-degree rotating laser with unpredictable feather wand motion and auto-timer.',
      description: 'Keep your indoor cats active and mentally stimulated even when you are away. Features smart collision avoidance sensors, 3 speed settings (Slow, Fast, Random), and automatic shutoff after 15 minutes to prevent over-exhaustion.',
      ingredients: 'BPA-Free ABS Plastic, Real Natural Pheasant Feathers, USB-C Rechargeable Lithium Battery.',
      specifications: {
        battery: 'Rechargeable 1200mAh (Up to 8 hours runtime)',
        modes: '3 Speed presets + Manual Handheld Mode',
        includes: 'Toy base, 3 replaceable feather wands, USB-C charging cable'
      },
      inStock: true,
      stockCount: 32,
      isFeatured: true
    },
    {
      id: 'prod-5',
      name: 'Rainforest Blend Gourmet Fruit & Nut Bird Feast',
      species: 'bird',
      category: 'food',
      price: 21.99,
      originalPrice: 26.50,
      rating: 4.9,
      reviewsCount: 52,
      badge: 'Nutrient Rich',
      badgeColor: 'bg-emerald-600',
      image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=600&q=80',
      shortDesc: 'Wholesome medley of dried papayas, walnuts, sunflower seeds, and enriched pellets for parrots & parakeets.',
      description: 'Formulated by avian nutritionists to mimic a tropical jungle diet. Packed with essential calcium, vitamin A, and probiotics to support vibrant feather plumage and strong beak health.',
      ingredients: 'Safflower Seeds, Shelled Walnuts, Dried Papaya, Sun-Cured Bananas, Pumpkin Seeds, Enriched Pellets.',
      specifications: {
        weight: '4 lbs (1.8 kg)',
        suitableFor: 'Parrots, Cockatiels, Conures, African Greys',
        vitamins: 'Enriched with Vit A, D3, E, B12, and Calcium'
      },
      inStock: true,
      stockCount: 19,
      isFeatured: false
    },
    {
      id: 'prod-6',
      name: 'Cozy Meadow Timothy Hay & Herb Munchies',
      species: 'small',
      category: 'treats',
      price: 14.99,
      originalPrice: 17.99,
      rating: 4.8,
      reviewsCount: 64,
      badge: 'High Fiber',
      badgeColor: 'bg-lime-600',
      image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=600&q=80',
      shortDesc: '1st cut Western Timothy Hay bundled with dried marigold blossoms and rosehips for rabbits & guinea pigs.',
      description: 'Essential roughage for small herbivore digestive health and natural dental wear. Hand-sorted and double-dusted to ensure pristine freshness without fine powdery residue.',
      ingredients: '100% First-Cut Timothy Hay, Dried Marigold, Rosehips, Chamomile.',
      specifications: {
        weight: '3 lbs (1.36 kg)',
        suitableFor: 'Rabbits, Guinea Pigs, Chinchillas, Degus',
        benefits: 'Promotes healthy gut motility & dental maintenance'
      },
      inStock: true,
      stockCount: 39,
      isFeatured: false
    },
    {
      id: 'prod-7',
      name: 'AquaPure Bio-Active Natural Aquarium Care Kit',
      species: 'aquatic',
      category: 'health',
      price: 34.50,
      originalPrice: 42.00,
      rating: 4.7,
      reviewsCount: 38,
      badge: 'Complete Kit',
      badgeColor: 'bg-cyan-600',
      image: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=600&q=80',
      shortDesc: 'All-in-one water conditioner, live beneficial nitrifying bacteria, and organic plant booster.',
      description: 'Quickly stabilizes freshwater and planted tanks by neutralizing chlorine, chloramines, and heavy metals within minutes. Seeds filters with live aerobic bacteria to stop dangerous ammonia spikes.',
      ingredients: 'Dechlorinating agents, Aloe Vera extract, Nitrosomonas & Nitrobacter beneficial culture.',
      specifications: {
        volume: '3 x 250ml Bottles',
        coverage: 'Treats up to 1,200 Gallons (4,500 L)',
        tankType: 'Freshwater, Planted, Nano Tanks'
      },
      inStock: true,
      stockCount: 22,
      isFeatured: false
    },
    {
      id: 'prod-8',
      name: 'All-Weather Reflective Explorer Harness & Leash Set',
      species: 'dog',
      category: 'collars',
      price: 39.99,
      originalPrice: 48.00,
      rating: 4.9,
      reviewsCount: 184,
      badge: 'No-Pull Design',
      badgeColor: 'bg-rose-500',
      image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=600&q=80',
      shortDesc: 'Padded breathable mesh harness with front & back D-rings, sturdy rescue handle, and 5ft bungee leash.',
      description: 'Stop pulling safely with ergonomic dual-clip attachments that gently redirect forward momentum without choking or strain on delicate tracheas. Outfitted with 3M luminous reflective piping for nighttime safety.',
      ingredients: 'High-Tensile Oxford Nylon, Breathable Air Mesh, Zinc Alloy Hardware, Neoprene Padded Handle.',
      specifications: {
        sizes: 'Small (14"-20"), Medium (20"-28"), Large (28"-36"), XL (34"-44")',
        features: 'Dual D-Ring, Emergency Control Handle, ID Tag Loop',
        leashLength: '5 ft Shock-Absorbing Bungee'
      },
      inStock: true,
      stockCount: 50,
      isFeatured: true
    },
    {
      id: 'prod-9',
      name: 'Multi-Level Scandinavian Modern Cat Tree Tower',
      species: 'cat',
      category: 'beds',
      price: 129.99,
      originalPrice: 159.99,
      rating: 4.9,
      reviewsCount: 97,
      badge: 'Premium Craft',
      badgeColor: 'bg-amber-600',
      image: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=600&q=80',
      shortDesc: 'Natural solid wood & sisal scratch tower with cozy penthouse hammock and cushioned hideaway condo.',
      description: 'Say goodbye to ugly carpeted cat trees! This elegant architectural showpiece blends seamlessly into modern home decor. Built with heavy solid birch base for anti-wobble stability even during high-speed leaps.',
      ingredients: 'Natural Birch Wood, Untreated Organic Sisal Rope, Removable Machine-Washable Velvet Cushions.',
      specifications: {
        height: '56 inches (142 cm)',
        baseFootprint: '24" x 20"',
        weightCapacity: 'Supports up to 35 lbs (Multi-cat friendly)'
      },
      inStock: true,
      stockCount: 11,
      isFeatured: true
    },
    {
      id: 'prod-10',
      name: 'Organic Herbal Flea, Tick & Mosquito Defense Spray',
      species: 'dog',
      category: 'health',
      price: 22.50,
      originalPrice: 27.00,
      rating: 4.8,
      reviewsCount: 112,
      badge: '100% Plant-Based',
      badgeColor: 'bg-teal-600',
      image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80',
      shortDesc: 'Safe & effective repellent crafted from cedarwood, lemongrass, and peppermint essential oils.',
      description: 'Clinically proven botanical formula that kills and repels fleas, ticks, mosquitoes, and larvae on contact without harsh neurotoxins or synthetic pesticides. Gentle on pet coats and safe around kids.',
      ingredients: 'Cedarwood Oil (4.2%), Lemongrass Oil (1.5%), Peppermint Oil (0.8%), Purified Water, Sesame Oil.',
      specifications: {
        volume: '16 fl oz (473 ml)',
        scent: 'Fresh Crisp Herbaceous Citrus',
        safety: 'Safe for dogs & cats over 12 weeks of age'
      },
      inStock: true,
      stockCount: 34,
      isFeatured: false
    },
    {
      id: 'prod-11',
      name: 'Smart Wi-Fi Automatic Pet Feeder with HD Camera',
      species: 'cat',
      category: 'accessories',
      price: 89.99,
      originalPrice: 119.99,
      rating: 4.9,
      reviewsCount: 168,
      badge: 'Smart Pet Tech',
      badgeColor: 'bg-blue-600',
      image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=600&q=80',
      shortDesc: 'Smartphone-controlled portion dispenser with 1080p night-vision camera and two-way voice intercom.',
      description: 'Never worry about late feedings or missed meal times again. Schedule up to 8 meals per day via mobile app, customize exact portion grams, and call your pet with recorded voice prompts.',
      ingredients: 'Food-grade 304 Stainless Steel Bowl, BPA-free airtight hopper, dual power backup.',
      specifications: {
        capacity: '4 Liters (approx 16 cups dry kibble)',
        connectivity: '2.4GHz Wi-Fi / iOS & Android App',
        power: '5V USB Adapter + 3 D-Cell Battery Backup'
      },
      inStock: true,
      stockCount: 18,
      isFeatured: true
    },
    {
      id: 'prod-12',
      name: 'Ultra-Durable Natural Rubber Treat Dispensing KONG',
      species: 'dog',
      category: 'toys',
      price: 16.99,
      originalPrice: 19.99,
      rating: 4.9,
      reviewsCount: 310,
      badge: 'Indestructible',
      badgeColor: 'bg-red-600',
      image: 'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=600&q=80',
      shortDesc: 'Mental enrichment chew toy with erratic bounce and hollow core for peanut butter & frozen treats.',
      description: 'The golden standard of canine enrichment. Satisfies instincts to chew, prevents separation anxiety and boredom, and helps soothe teething puppies and high-energy working breeds.',
      ingredients: '100% All-Natural Proprietary Heavy-Duty Rubber (Dishwasher Safe).',
      specifications: {
        size: 'Medium / Large / XL',
        toughness: 'Extreme Chewer Approved',
        color: 'Classic Ruby Red'
      },
      inStock: true,
      stockCount: 65,
      isFeatured: false
    }
  ],

  // Comprehensive Services Offered
  services: [
    {
      id: 'srv-grooming',
      name: 'Luxury Spa & Master Grooming',
      tagline: 'Pampering treatments for silky coats, fresh breath, and happy smiles',
      icon: '✂️',
      category: 'Grooming',
      priceStarting: 45,
      priceUnit: 'per session',
      rating: 4.9,
      reviewsCount: 420,
      image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=600&q=80',
      description: 'Our fear-free certified pet stylists treat every guest like royalty. Using organic botanical shampoos, warm blueberry facial scrubs, and stress-free blow drying.',
      packages: [
        {
          name: 'The Refresh & Shine Bath',
          price: 45,
          duration: '45 mins',
          features: ['Organic Oat & Chamomile Bath', 'Warm Hand-Dry', 'Ear Cleansing & Sanitizing', 'Nail Trimming & Filing', 'Signature Pet Cologne & Bandana']
        },
        {
          name: 'The Full Royal Breed Styling',
          price: 75,
          duration: '75 mins',
          popular: true,
          features: ['Everything in Refresh & Shine', 'Precision Breed-Specific Haircut', 'Blueberry Tear-Stain Facial Scrub', 'Paw Pad Balm & Moisturizer', 'Teeth Brushing & Breath Spray']
        },
        {
          name: 'Ultimate De-Shedding & Spa Retreat',
          price: 95,
          duration: '90 mins',
          features: ['FURminator 3-Step De-shedding', 'Warm Dead Sea Mineral Mud Bath', 'Sanitary & Paw Pad Trim', 'Full Coat Blowout & Deep Conditioning', 'Take-Home Spa Goodie Bag']
        }
      ]
    },
    {
      id: 'srv-vet',
      name: 'Veterinary Wellness & Preventive Clinic',
      tagline: 'Compassionate medical care, routine vaccinations, and wellness diagnostics',
      icon: '🩺',
      category: 'Healthcare',
      priceStarting: 55,
      priceUnit: 'per exam',
      rating: 5.0,
      reviewsCount: 512,
      image: 'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=600&q=80',
      description: 'Our state-of-the-art on-site veterinary suite provides routine health checkups, life-saving core vaccines, microchip registration, dental prophylaxis, and expert dietary consultations.',
      packages: [
        {
          name: 'Complete Head-to-Tail Wellness Exam',
          price: 55,
          duration: '30 mins',
          features: ['Nose-to-Tail 12-Point Health Audit', 'Heart, Lungs & Pulse Assessment', 'Ophthalmic & Otic Exam', 'Weight & Nutrition Evaluation', 'Digital Pet Health Passport']
        },
        {
          name: 'Puppy & Kitten First-Year Immunity Plan',
          price: 110,
          duration: '45 mins',
          popular: true,
          features: ['Core Vaccinations (DHPP / FVRCP / Rabies)', 'Broad-Spectrum Deworming Treatment', 'Universal ISO Microchip + Lifetime Reg', 'Free First Bag of Starter Nutrition', '24/7 Vet Telehealth Chat Access']
        },
        {
          name: 'Ultrasonic Dental Scaling & Polish',
          price: 180,
          duration: '60 mins',
          features: ['Dental Tartar Ultrasonic Removal', 'Enamel Polishing & Fluoride Seal', 'Gum Pocket Health Assessment', 'Before & After Dental Photography', 'Dental Home-Care Starter Kit']
        }
      ]
    },
    {
      id: 'srv-daycare',
      name: 'Paws & Play Daycare & Luxury Hotel',
      tagline: 'Safe socialization, climate-controlled suites, and 24/7 loving care',
      icon: '🏰',
      category: 'Boarding',
      priceStarting: 35,
      priceUnit: 'per day',
      rating: 4.9,
      reviewsCount: 290,
      image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=600&q=80',
      description: 'A 5-star vacation for your pets! Enjoy spacious suites with orthopedic bedding, temperament-tested play groups, outdoor splash pads, and live HD webcams for pet parents.',
      packages: [
        {
          name: 'Half-Day Play Social Club',
          price: 25,
          duration: 'Up to 5 hours',
          features: ['Supervised Open-Play Arena', 'Agility Obstacle Course Time', 'Midday Nap in Quiet Den', 'Daily Report Card & Action Photos']
        },
        {
          name: 'Full Day Adventure Pass',
          price: 40,
          duration: 'All Day (7am-7pm)',
          popular: true,
          features: ['Full Day Supervised Group Play', 'Splash Zone & Ball Pit Access', 'Frozen Peanut Butter Kong Snack', 'Live Web-Cam Access on Phone', 'Evening Brushing & Refresh']
        },
        {
          name: 'Overnight Luxury Penthouse Suite',
          price: 65,
          duration: '24 Hours',
          features: ['Private Climate-Controlled Suite', 'Orthopedic Memory Foam Bed', 'Bedtime Cuddle & Story Time', 'Administering Custom Medication/Diets', 'Complimentary Departure Bath']
        }
      ]
    },
    {
      id: 'srv-training',
      name: 'Positive Reinforcement Training Academy',
      tagline: 'Turn unruly behaviors into joyous obedience with certified positive trainers',
      icon: '🎓',
      category: 'Training',
      priceStarting: 60,
      priceUnit: 'per session',
      rating: 4.9,
      reviewsCount: 175,
      image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=600&q=80',
      description: 'Science-backed, positive reward methods that strengthen the bond between you and your pet. From foundational puppy manners to advanced agility and behavior modification.',
      packages: [
        {
          name: 'Puppy Kindergarten Socialization',
          price: 60,
          duration: '60 mins',
          features: ['Bite Inhibition & Potty Training', 'Socialization with Novel Sounds & Dogs', 'Focus & Basic Commands (Sit, Come, Stay)', 'Crate Training Secrets Handbook']
        },
        {
          name: 'Good Canine Citizen & Leash Master',
          price: 150,
          duration: '3 Sessions',
          popular: true,
          features: ['Loose-Leash Walking & No-Pull Drills', 'Impulse Control Around Distractions', 'Polite Greetings (No Jumping Up)', 'AKC Canine Good Citizen Prep', 'Video Drill Recaps for Home']
        },
        {
          name: '1-on-1 Behavioral Therapy (Home / On-Site)',
          price: 120,
          duration: '75 mins',
          features: ['Separation Anxiety Modification', 'Resource Guarding Resolution', 'Custom Tailored Action Blueprint', 'Unlimited Trainer Email & SMS Support']
        }
      ]
    },
    {
      id: 'srv-aquatic',
      name: 'Aquatic & Exotic Habitat Architecture',
      tagline: 'Custom aquascapes, bio-active terrariums, and water quality testing',
      icon: '🐠',
      category: 'Specialty',
      priceStarting: 50,
      priceUnit: 'per service',
      rating: 4.8,
      reviewsCount: 88,
      image: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=600&q=80',
      description: 'Design breathtaking living ecosystems for your fish, amphibians, and reptiles. We handle custom aquascaping, water parameter testing, filter overhauls, and deep sanitization.',
      packages: [
        {
          name: 'Water Chemistry & Health Diagnostics',
          price: 35,
          duration: '30 mins',
          features: ['10-Point Liquid Test (pH, Ammonia, Nitrite, Nitrate)', 'Microscope Parasite Scraping Check', 'Custom Water Remineralization Plan']
        },
        {
          name: 'Complete Aquarium Overhaul & Maintenance',
          price: 95,
          duration: '90 mins',
          popular: true,
          features: ['50% Deep Vacuum Water Change', 'Algae Scrub & Filter Media Refresh', 'Live Plant Trimming & Aquascaping', 'Substrate Conditioning & Clarifier']
        }
      ]
    }
  ],

  // Adoptable Rescue Pets
  adoptables: [
    {
      id: 'adopt-1',
      name: 'Barnaby',
      species: 'Dog',
      breed: 'Golden Retriever & Beagle Mix',
      age: '1.5 Years Old',
      gender: 'Male (Neutered)',
      tags: ['Loves Kids', 'Trained', 'Playful Cuddlebug'],
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80',
      story: 'Barnaby was rescued from a rural shelter and has blossomed into the sweetest gentleman. He knows how to sit, shake paws, and loves sunny afternoon walks.',
      adoptionFee: '$120 (Includes Vaccines & Microchip)'
    },
    {
      id: 'adopt-2',
      name: 'Cleo & Mochi',
      species: 'Cat',
      breed: 'Calico & Tuxedo Bonded Pair',
      age: '10 Months Old',
      gender: 'Female & Male (Spayed/Neutered)',
      tags: ['Bonded Pair', 'Purr Machine', 'Loves Windowsills'],
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80',
      story: 'These two inseparable siblings do everything together! Cleo is curious and adventurous, while Mochi is a gentle purr monster who loves laps.',
      adoptionFee: '$150 for both (2-for-1 Bonded Pair Special)'
    },
    {
      id: 'adopt-3',
      name: 'Pip & Clover',
      species: 'Small Pet',
      breed: 'Holland Lop Bunnies',
      age: '8 Months Old',
      gender: 'Male & Female',
      tags: ['Litter Trained', 'Loves Greens', 'Gentle Companions'],
      image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=600&q=80',
      story: 'Gentle, litter-trained bunnies who love chewing applewood sticks, munching cilantro, and doing happy binkies around the living room.',
      adoptionFee: '$60 (Includes starter hay bundle & carrier)'
    }
  ],

  // Quiz Decision Tree Data
  quiz: {
    steps: [
      {
        id: 'petType',
        question: 'What kind of best friend do you have or are shopping for?',
        options: [
          { value: 'dog', label: 'Loyal Canine (Dog)', icon: '🐶' },
          { value: 'cat', label: 'Fabulous Feline (Cat)', icon: '🐱' },
          { value: 'bird', label: 'Feathered Friend (Bird)', icon: '🦜' },
          { value: 'small', label: 'Small Critter (Rabbit/Hamster)', icon: '🐹' }
        ]
      },
      {
        id: 'lifeStage',
        question: 'What is their current life stage?',
        options: [
          { value: 'young', label: 'Puppy / Kitten / Youngster (Under 1 yr)', icon: '🍼' },
          { value: 'adult', label: 'Prime Adult (1 – 7 yrs)', icon: '⭐' },
          { value: 'senior', label: 'Wise Senior (7+ yrs)', icon: '👑' }
        ]
      },
      {
        id: 'primaryGoal',
        question: 'What is your top health or care priority right now?',
        options: [
          { value: 'nutrition', label: 'Coat Health & Sensitive Digestion', icon: '✨' },
          { value: 'energy', label: 'Mental Boredom & High Energy Play', icon: '⚡' },
          { value: 'comfort', label: 'Joint Relief & Restful Comfort', icon: '🛏️' },
          { value: 'grooming', label: 'Cleanliness & Odor / Shed Control', icon: '🛁' }
        ]
      }
    ]
  },

  // Customer Testimonials & Reviews
  reviews: [
    {
      id: 'rev-1',
      author: 'Sarah Jenkins',
      pet: 'Milo (Golden Retriever)',
      rating: 5,
      date: '2 days ago',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
      petAvatar: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=150&q=80',
      content: 'Whiskers & Wags has completely changed how Milo feels about grooming! He used to shake with fear at other salons, but the team here gave him a soothing blueberry bath and he came out strutting with a tail that wouldn’t stop wagging!',
      verified: true
    },
    {
      id: 'rev-2',
      author: 'David Chen',
      pet: 'Luna & Oliver (British Shorthairs)',
      rating: 5,
      date: '1 week ago',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      petAvatar: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=150&q=80',
      content: 'Ordered the freeze-dried chicken morsels and the modern wooden cat tower. Both cats are obsessed! Fast delivery, gorgeous packaging, and the staff at the local boutique are so knowledgeable.',
      verified: true
    },
    {
      id: 'rev-3',
      author: 'Emily & Marcus Rodriguez',
      pet: 'Bella (French Bulldog)',
      rating: 5,
      date: '2 weeks ago',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      petAvatar: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=150&q=80',
      content: 'The veterinary checkup and allergy guidance saved Bella from chronic paw itching. The salmon grain-free kibble recommended by Dr. Emily has given her the glossiest coat in just 3 weeks!',
      verified: true
    }
  ],

  // Blog & Pet Wellness Knowledge Base
  blogPosts: [
    {
      id: 'blog-1',
      title: '10 Dangerous Foods Every Dog & Cat Parent Must Keep Out of Paws Reach',
      category: 'Safety & Nutrition',
      readTime: '4 min read',
      date: 'Aug 18, 2026',
      image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=600&q=80',
      snippet: 'From xylitol and grapes to macadamia nuts and alliums, discover the hidden kitchen hazards and what to do in an accidental ingestion emergency.',
      content: `
        <h3>1. The Silent Menace: Xylitol (Birch Sugar)</h3>
        <p>Found in sugar-free gum, peanut butters, baked goods, and syrups, xylitol can trigger rapid, life-threatening hypoglycemia (blood sugar crash) in dogs within 15 to 30 minutes, followed by acute hepatic failure.</p>
        
        <h3>2. Grapes, Raisins & Currants</h3>
        <p>Even a tiny quantity of grapes or raisins can cause irreversible acute kidney injury in canines. Always store fruit bowls in elevated pantries.</p>
        
        <h3>3. Onions, Garlic, Leeks & Chives (Allium Family)</h3>
        <p>These contain compounds that cause oxidative damage to red blood cells, resulting in hemolytic anemia in both cats and dogs.</p>
        
        <h3>4. Chocolate & Caffeine (Theobromine)</h3>
        <p>Dark chocolate and cocoa powder have the highest concentrations of theobromine, which speeds up heart rates and can cause seizures.</p>

        <div class="p-4 bg-amber-50 rounded-xl border border-amber-200 mt-4">
          <strong>Emergency Protocol:</strong> If you suspect toxic ingestion, contact our 24/7 Hotline at <strong>(555) 944-7537</strong> or the ASPCA Animal Poison Control immediately.
        </div>
      `
    },
    {
      id: 'blog-2',
      title: 'How to Turn Dog Grooming into a Fear-Free Spa Experience',
      category: 'Grooming & Behavior',
      readTime: '5 min read',
      date: 'Aug 12, 2026',
      image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=600&q=80',
      snippet: 'Learn how desensitization, lick mats with Greek yogurt, and positive reinforcement make bath & nail trimming sessions relaxing.',
      content: `
        <h3>Why Dogs Fear Bathrooms & Clippers</h3>
        <p>Slippery tub surfaces, loud high-velocity dryers, and sensitive paw pad nerve endings can cause sensory overload. By breaking the experience down into miniature positive steps, you can reshape their emotional response.</p>

        <h3>Step 1: The Lick Mat Magic</h3>
        <p>Spread all-natural peanut butter or wet food on a suction-cup silicone lick mat affixed to the shower wall. The repetitive licking releases endorphins and creates a calming dopamine boost.</p>

        <h3>Step 2: Warm Water & Aromatherapy Shampoos</h3>
        <p>Always test water temperature on your inner wrist. Use gentle sulfate-free oat and lavender formulas that soothe irritated skin.</p>
      `
    },
    {
      id: 'blog-3',
      title: 'Cat Enrichment 101: Preventing Indoor Feline Boredom & Anxiety',
      category: 'Cat Care',
      readTime: '6 min read',
      date: 'Aug 05, 2026',
      image: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=600&q=80',
      snippet: 'Unlock vertical territory, sensory foraging puzzles, and predatory play cycles to keep your indoor cats happy and fit.',
      content: `
        <h3>The Predatory Sequence: Hunt, Catch, Kill, Eat, Groom, Sleep</h3>
        <p>Indoor cats retain 100% of their wild ancestral hunting instincts. When these instincts have no constructive outlet, it manifests as furniture scratching, night zoomies, or stress over-grooming.</p>

        <h3>Create Vertical Superhighways</h3>
        <p>Cats feel confident when they can survey their territory from high perches. Wall shelves, window hammocks, and multi-level cat trees expand your home's usable feline square footage.</p>
      `
    }
  ]
};

// Export to window
window.PET_DATA = PET_DATA;
