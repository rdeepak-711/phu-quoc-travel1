export interface Activity {
    time: string;
    description: string;
    icon?: "plane" | "bus" | "food" | "camera" | "ticket" | "bed";
}

export interface DayItinerary {
    id: number;
    slug: string;
    title: string;
    shortDescription: string;
    highlights: string[];
    description: string;
    extendedDescription?: string; // HTML or long text
    tips?: string[];
    dining?: {
        lunch?: string;
        dinner?: string;
    };
    logistics?: {
        transport: string;
        accommodation: string;
    };
    inclusions?: string[];
    activities: Activity[];
    images: string[]; // URLs
}

export const itinerary: DayItinerary[] = [
    {
        id: 1,
        slug: "day-1-arrival-grandworld",
        title: "Arrival & GrandWorld",
        shortDescription: "Welcome to Phu Quoc! Explore the 'Sleepless City' and Venice-style canals.",
        highlights: ["Airport Pickup", "GrandWorld", "Venice Water Taxi"],
        description: "Arrive at Phu Quoc International Airport and transfer to your hotel. In the evening, visit GrandWorld Phu Quoc, known as the 'Sleepless City', featuring Venice-style canals, shopping streets, and the Quintessence of Vietnam show.",
        extendedDescription: `
            <div class="space-y-6 text-gray-700 leading-relaxed">
                <p class="text-lg">
                    Welcome to the <strong>Pearl Island</strong>! Your 7-day adventure begins the moment you touch down at 
                    <span class="text-tropical-green font-bold">Phu Quoc International Airport</span>. After a seamless private transfer to the 5-star 
                    <strong>Wyndham Garden Grand World</strong>, take a moment to refresh and settle into the tropical rhythm.
                </p>

                <h3 class="text-2xl font-serif font-bold text-emerald-deep mt-8 mb-4">The Bamboo Legend</h3>
                <div class="float-right ml-6 mb-4 w-full md:w-1/2">
                    <img src="https://images.unsplash.com/photo-1770837657551-080359a0e6ea?q=80&amp;w=800&amp;auto=format&amp;fit=crop" 
                         alt="Bamboo Legend Architecture" 
                         class="rounded-2xl shadow-lg w-full object-cover h-64 hover:scale-105 transition-transform duration-500" />
                    <p class="text-xs text-gray-500 mt-2 text-center italic">The iconic Bamboo Legend structure</p>
                </div>
                <p>
                    Your first stop is the architectural marvel known as the <strong>Bamboo Legend</strong>. Constructed from over 
                    42,000 bamboo culms without a single nail, this massive structure at the entrance of Grand World is a testament to 
                    Vietnamese craftsmanship. It stands tall as a symbol of resilience and beauty, welcoming you to the "Sleepless City".
                </p>
                <p>
                    Take your time to admire the intricate lattice work and the way sunlight filters through the bamboo, creating a 
                    mesmerizing play of light and shadow—a perfect backdrop for your first vacation photos.
                </p>

                <div class="clear-both h-8"></div>

                <div class="float-left mr-6 mb-4 w-full md:w-1/2">
                    <img src="https://images.unsplash.com/photo-1766175830079-498947109bac?q=80&amp;w=800&amp;auto=format&amp;fit=crop" 
                         alt="Teddy Bear Museum" 
                         class="rounded-2xl shadow-lg w-full object-cover h-64 hover:scale-105 transition-transform duration-500" />
                    <p class="text-xs text-gray-500 mt-2 text-center italic">Teddy Bear Museum Entrance</p>
                </div>
                <h3 class="text-2xl font-serif font-bold text-emerald-deep mt-8 mb-4">A Journey of Childhood Dreams</h3>
                <p>
                    Next, step into a world of whimsy at the <strong>Teddy Bear Museum</strong>. Inspired by the Indiana Jones movies, 
                    this museum follows the adventures of <em>Teddy Jones</em>. It features over 500 unique teddy bears from around the world, 
                    showcasing different cultures and historical periods in the most adorable way possible.
                </p>
                <p>
                    It's not just for kids—the attention to detail in the dioramas and the sheer cuteness of the exhibits bring out 
                    the inner child in everyone.
                </p>

                <div class="clear-both h-8"></div>

                <h3 class="text-2xl font-serif font-bold text-emerald-deep mt-8 mb-4">Venice of the East & Night Market</h3>
                <p>
                    As the sun sets, Grand World truly comes alive. Board a water taxi and cruise along the 
                    <strong>Venice-inspired canals</strong>. With colorful buildings lining the water, opera singing gondoliers, and 
                    romantic bridges, you might forget you're in Vietnam!
                </p>
                <img src="https://images.unsplash.com/photo-1741004418691-e68682816528?q=80&amp;w=1200&amp;auto=format&amp;fit=crop" 
                     alt="Grand World Night Market Food" 
                     class="rounded-2xl shadow-lg w-full object-cover h-80 my-6 hover:shadow-2xl transition-shadow duration-500" />
                <p>
                    Cap off your evening at the <strong>Grand World Night Market</strong>. The air fills with the aroma of grilling seafood 
                    and local spices. Try the famous <em>Bun Quay</em> (stirring noodles) or fresh grilled urchin. It's a sensory feast 
                    that perfectly concludes your first day in paradise.
                </p>
            </div>
        `,
        tips: [
            "Download the 'VinWonders' app for maps and show schedules.",
            "Wear comfortable walking shoes for exploring GrandWorld.",
            "The Venice water taxi is best experienced at sunset (around 5:30 PM)."
        ],
        dining: {
            dinner: "Included dinner at a local restaurant in GrandWorld featuring fresh seafood.",
        },
        logistics: {
            transport: "Private AC Car/Van from Airport to Hotel.",
            accommodation: "Wyndham Garden Grand World (5-Star)",
        },
        inclusions: [
            "Airport Transfer",
            "Hotel Check-in",
            "GrandWorld Entrance (Free Zone)",
            "Dinner"
        ],
        activities: [
            { time: "Day", description: "Arrival at Phu Quoc International Airport, transfer to Wyndham Garden Grand World.", icon: "plane" },
            { time: "04:00 PM", description: "Visit GrandWorld: Bamboo Legend, Teddy Bear Museum.", icon: "camera" },
            { time: "05:30 PM", description: "Venice Water Taxi ride at sunset.", icon: "ticket" },
            { time: "Evening", description: "Dinner at GrandWorld Night Market (Included).", icon: "food" },
        ],
        images: [
            "https://images.unsplash.com/photo-1732243395944-cb3ff9311091?q=80&w=1200&auto=format&fit=crop", // Arrival/Beach
            "https://images.unsplash.com/photo-1770837657551-080359a0e6ea?q=80&w=1200&auto=format&fit=crop", // Bamboo Legend
            "https://images.unsplash.com/photo-1766175830079-498947109bac?q=80&w=1200&auto=format&fit=crop", // Teddy Bear
            "https://images.unsplash.com/photo-1741004418691-e68682816528?q=80&w=1200&auto=format&fit=crop"  // Night Market Food
        ],
    },
    {
        id: 2,
        slug: "day-2-vinwonders-theme-park",
        title: "VinWonders Phu Quoc: Attractions & Rides",
        shortDescription: "Experience Vietnam's largest theme park with fairytale castles, water parks, and a world-class aquarium.",
        highlights: ["Thrilling Rides", "Water Park", "Aquarium"],
        description: "Experience a full day at VinWonders Phu Quoc. Enjoy thrilling rides, a massive water park, and the stunning aquarium.",
        extendedDescription: `
            <div class="space-y-6 text-gray-700 leading-relaxed">
                <p class="text-lg">
                    Prepare for an adrenaline-fueled day at <strong>VinWonders Phu Quoc</strong>, the largest theme park in Vietnam. 
                    Divided into 6 subdivisions inspired by world civilizations and fairy tales, it's a realm where fantasy becomes reality.
                </p>

                <h3 class="text-2xl font-serif font-bold text-emerald-deep mt-8 mb-4">A Fairytale Beginning</h3>
                <div class="float-right ml-6 mb-4 w-full md:w-1/2">
                    <img src="https://images.unsplash.com/photo-1767024213062-ec1b72afc7f0?q=80&amp;w=800&amp;auto=format&amp;fit=crop" 
                         alt="VinWonders Castle" 
                         class="rounded-2xl shadow-lg w-full object-cover h-64 hover:scale-105 transition-transform duration-500" />
                    <p class="text-xs text-gray-500 mt-2 text-center italic">The majestic European Avenue</p>
                </div>
                <p>
                    Start your morning at the <strong>European Avenue</strong>. With its medieval architecture and bustling atmosphere, 
                    it's the perfect backdrop for your holiday photos. Don't miss the chance to pose in front of the iconic castle 
                    before the crowds arrive.
                </p>

                <div class="clear-both h-8"></div>

                <div class="float-left mr-6 mb-4 w-full md:w-1/2">
                    <img src="https://images.unsplash.com/photo-1723524993962-0234edebe0cf?q=80&amp;w=800&amp;auto=format&amp;fit=crop" 
                         alt="Typhoon World Water Park" 
                         class="rounded-2xl shadow-lg w-full object-cover h-64 hover:scale-105 transition-transform duration-500" />
                    <p class="text-xs text-gray-500 mt-2 text-center italic">Thrills at Typhoon World</p>
                </div>
                <h3 class="text-2xl font-serif font-bold text-emerald-deep mt-8 mb-4">Splash & Thrill</h3>
                <p>
                    When the tropical heat kicks in, head straight to <strong>Typhoon World</strong>. This massive water park features 
                    heart-pounding slides like the "Snake Venom" and "Oahu Waves". For a more relaxed vibe, float down the 
                    Lazy River and soak up the sun.
                </p>

                <div class="clear-both h-8"></div>

                <h3 class="text-2xl font-serif font-bold text-emerald-deep mt-8 mb-4">Ocean Mysteries & Evening Magic</h3>
                <p>
                    Cool off in the <strong>Sea Shell Aquarium</strong>, a masterpiece of design housing thousands of marine creatures within 
                    a giant turtle-shaped structure. Walk through the underwater tunnels and marvel at the sharks gliding overhead.
                </p>
                <img src="https://images.unsplash.com/photo-1766976606996-762ceffa191f?q=80&amp;w=1200&amp;auto=format&amp;fit=crop" 
                     alt="Sea Shell Aquarium Tunnel" 
                     class="rounded-2xl shadow-lg w-full object-cover h-80 my-6 hover:shadow-2xl transition-shadow duration-500" />
                <p>
                    As evening falls, find a spot for the spectacular <strong>"Once" Show</strong>. This multimedia extravaganza combines water, 
                    fire, 3D mapping, and live prowess to tell a story of good versus evil—a perfect finale to a magical day.
                </p>
            </div>
        `,
        tips: [
            "Bring swimsuits and a change of clothes for the Water Park.",
            "Sunscreen and hats are essential.",
            "Lockers are available at the park entrance."
        ],
        dining: {
            lunch: "Buffet lunch included inside VinWonders.",
            dinner: "Dinner on your own (Explore Ganh Dau night market nearby)."
        },
        logistics: {
            transport: "Hotel Shuttle Bus to VinWonders.",
            accommodation: "Wyndham Garden Grand World",
        },
        inclusions: [
            "VinWonders Full Day Pass",
            "Buffet Lunch",
            "Hotel Shuttle"
        ],
        activities: [
            { time: "Morning", description: "Breakfast at hotel.", icon: "food" },
            { time: "All Day", description: "Full-day pass to VinWonders Phu Quoc.", icon: "ticket" },
            { time: "Lunch", description: "Lunch inside the park (Included).", icon: "food" },
            { time: "Evening", description: "Dinner on your own.", icon: "food" },
        ],
        images: [
            "https://images.unsplash.com/photo-1767024213062-ec1b72afc7f0?q=80&w=1200&auto=format&fit=crop", // Castle
            "https://images.unsplash.com/photo-1723524993962-0234edebe0cf?q=80&w=1200&auto=format&fit=crop", // Water Park
            "https://images.unsplash.com/photo-1766976606996-762ceffa191f?q=80&w=1200&auto=format&fit=crop", // Aquarium
            "https://images.unsplash.com/photo-1694718256305-94c0864f90e6?q=80&w=1200&auto=format&fit=crop"  // Ferris Wheel
        ]
    },
    {
        id: 3,
        slug: "day-3-safari-starfish-beach",
        title: "Vinpearl Safari & Starfish Beach Adventure",
        shortDescription: "Encounter exotic wildlife at Vietnam's largest safari and relax on the pristine sands of Starfish Beach.",
        highlights: ["Wildlife Safari", "Starfish Beach", "Bai Sao South"],
        description: "Visit Vietnam's largest open zoo at Vinpearl Safari, then relax at the famous Starfish Beach known for its stunning red starfish and turquoise waters.",
        extendedDescription: `
            <div class="space-y-6 text-gray-700 leading-relaxed">
                <p class="text-lg">
                    Morning calls for a wild adventure at <strong>Vinpearl Safari Phu Quoc</strong>. As Vietnam's first and largest open zoo, 
                    it offers a rare glimpse into the lives of over 150 species from around the world.
                </p>

                <h3 class="text-2xl font-serif font-bold text-emerald-deep mt-8 mb-4">A Face-to-Face with Nature</h3>
                <div class="float-right ml-6 mb-4 w-full md:w-1/2">
                    <img src="https://images.unsplash.com/photo-1759483412958-7d71286b71ce?q=80&amp;w=800&amp;auto=format&amp;fit=crop" 
                         alt="Giraffe Feeding at Vinpearl Safari" 
                         class="rounded-2xl shadow-lg w-full object-cover h-64 hover:scale-105 transition-transform duration-500" />
                    <p class="text-xs text-gray-500 mt-2 text-center italic">Get up close with gentle giants</p>
                </div>
                <p>
                    Hop on a specialized safari bus to enter the semi-wild habitat where lions, tigers, and rhinos roam freely. 
                    One of the highlights is the <strong>Giraffe Restaurant</strong>, where you can hand-feed these majestic creatures 
                    and capture truly unique photos.
                </p>

                <div class="clear-both h-8"></div>

                <div class="float-left mr-6 mb-4 w-full md:w-1/2">
                    <img src="https://images.unsplash.com/photo-1499980762202-04245017d5bf?q=80&amp;w=800&amp;auto=format&amp;fit=crop" 
                         alt="Starfish on the beach" 
                         class="rounded-2xl shadow-lg w-full object-cover h-64 hover:scale-105 transition-transform duration-500" />
                    <p class="text-xs text-gray-500 mt-2 text-center italic">The famous red starfish of Bai Sao</p>
                </div>
                <h3 class="text-2xl font-serif font-bold text-emerald-deep mt-8 mb-4">Turquoise Waters & Red Starfish</h3>
                <p>
                    In the afternoon, we trade the jungle for the serene shores of <strong>Starfish Beach (Bai Sao)</strong>. 
                    Famous for its powdery white sand and crystal-clear turquoise waters, it's the postcard-perfect Phu Quoc experience. 
                </p>
                <p>
                    The shallow waters are often dotted with vibrant red starfish. It's a surreal sight, but remember to 
                    <strong>never lift them out of the water</strong> to ensure their survival and the beauty of the ecosystem.
                </p>

                <div class="clear-both h-8"></div>

                <h3 class="text-2xl font-serif font-bold text-emerald-deep mt-8 mb-4">Unwinding in Paradise</h3>
                <p>
                    Spend your time lounging under a palm tree with a fresh coconut in hand, or take a dip in the 
                    calm, warm sea. As the sun begins its descent, the colors of the sky transform Bai Sao into 
                    a magical landscape, perfect for a quiet moment of reflection.
                </p>
            </div>
        `,
        tips: [
            "Do not touch or take the starfish out of the water – it harms them.",
            "Morning is the best time for the Safari as animals are most active.",
            "Bring insect repellent for the Safari."
        ],
        dining: {
            lunch: "Lunch included at a local restaurant.",
            dinner: "Dinner on your own."
        },
        logistics: {
            transport: "Private Transfer for Safari & Beach.",
            accommodation: "Wyndham Garden Grand World",
        },
        inclusions: [
            "Vinpearl Safari Tickets",
            "Private Transport",
            "Lunch"
        ],
        activities: [
            { time: "Morning", description: "Visit Vinpearl Safari.", icon: "camera" },
            { time: "Afternoon", description: "Relax at Starfish Beach (Bai Sao).", icon: "camera" },
            { time: "Evening", description: "Return to hotel.", icon: "bus" },
        ],
        images: [
            "https://images.unsplash.com/photo-1759483412958-7d71286b71ce?q=80&w=1200&auto=format&fit=crop", // Giraffe
            "https://images.unsplash.com/photo-1499980762202-04245017d5bf?q=80&w=1200&auto=format&fit=crop"  // Starfish
        ]
    },
    {
        id: 4,
        slug: "day-4-four-island-tour",
        title: "Tropical Island Hopping & Sunset Town",
        shortDescription: "Embark on a private speedboat to explore four stunning islands and witness a magical sunset at the Italian-inspired Sunset Town.",
        highlights: ["Island Snorkeling", "Sunset Town", "Kiss Bridge", "Sunset Show"],
        description: "Explore 4 beautiful islands by boat, go snorkeling in crystal clear waters, and explore the Mediterranean-style Sunset Town and the iconic Kiss Bridge.",
        extendedDescription: `
            <div class="space-y-6 text-gray-700 leading-relaxed">
                <p class="text-lg">
                    Set sail on a private speedboat for the ultimate <strong>4-Island Tour</strong>. This excursion takes you to 
                    the most pristine corners of the An Thoi archipelago, where the water is at its clearest.
                </p>

                <h3 class="text-2xl font-serif font-bold text-emerald-deep mt-8 mb-4">Underwater Wonders</h3>
                <div class="float-right ml-6 mb-4 w-full md:w-1/2">
                    <img src="https://images.unsplash.com/photo-1545450648-d105ad7a1e65?q=80&amp;w=800&amp;auto=format&amp;fit=crop" 
                         alt="Tropical Island Aerial View" 
                         class="rounded-2xl shadow-lg w-full object-cover h-64 hover:scale-105 transition-transform duration-500" />
                    <p class="text-xs text-gray-500 mt-2 text-center italic">Aerial view of island paradise</p>
                </div>
                <p>
                    Explore <strong>Hon Mong Tay (Fingernail Island)</strong> and <strong>Hon Gam Ghi</strong>. These spots are 
                    world-renowned for their coral reefs and schools of tropical fish. Whether you're an experienced diver 
                    or a first-time snorkeler, the vibrant underwater world will leave you breathless.
                </p>

                <div class="clear-both h-8"></div>

                <div class="float-left mr-6 mb-4 w-full md:w-1/2">
                    <img src="https://images.unsplash.com/photo-1609879520099-e5f8df521385?q=80&amp;w=800&amp;auto=format&amp;fit=crop" 
                         alt="Mediterranean Sunset Town" 
                         class="rounded-2xl shadow-lg w-full object-cover h-64 hover:scale-105 transition-transform duration-500" />
                    <p class="text-xs text-gray-500 mt-2 text-center italic">Mediterranean vibes in Phu Quoc</p>
                </div>
                <h3 class="text-2xl font-serif font-bold text-emerald-deep mt-8 mb-4">Mediterranean Magic</h3>
                <p>
                    In the late afternoon, we dock at <strong>Sunset Town</strong>. Inspired by the beauty of Italian coastal villages, 
                    this colorful town features winding alleys, terracotta roofs, and stunning sea vistas. It's the most 
                    romantic spot on the island.
                </p>

                <div class="clear-both h-8"></div>

                <h3 class="text-2xl font-serif font-bold text-emerald-deep mt-8 mb-4">A Kiss at Sunset</h3>
                <p>
                    Walk hand-in-hand onto the <strong>Kiss Bridge (Cau Hon)</strong>, a modern architectural marvel. 
                    The bridge consists of two separate halves that almost touch—symbolizing a connection across the sea.
                </p>
                <img src="https://images.unsplash.com/photo-1683669446962-94846d059003?q=80&amp;w=1200&amp;auto=format&amp;fit=crop" 
                     alt="Kiss Bridge at Sunset" 
                     class="rounded-2xl shadow-lg w-full object-cover h-80 my-6 hover:shadow-2xl transition-shadow duration-500" />
                <p>
                    As the sun dips below the horizon, the sky erupts in shades of gold and purple, casting a divine light 
                    over the bridge and the town. It's a perfect finale to a day on the water.
                </p>
            </div>
        `,
        tips: [
            "Bring high SPF waterproof sunscreen.",
            "Bring a waterproof bag for your phone/camera.",
            "Seasickness pills are recommended if you are sensitive to boat rides."
        ],
        dining: {
            lunch: "Fresh Seafood Lunch on the Island.",
            dinner: "Dinner on your own in Sunset Town."
        },
        logistics: {
            transport: "Speedboat & Shuttle Bus.",
            accommodation: "Wyndham Garden Grand World",
        },
        inclusions: [
            "Speedboat Tour",
            "Snorkeling Gear",
            "Lunch",
            "Kiss Bridge Tickets"
        ],
        activities: [
            { time: "Morning", description: "Depart for 4-Island Tour.", icon: "plane" },
            { time: "Activity", description: "Snorkeling and swimming.", icon: "camera" },
            { time: "Lunch", description: "Seafood lunch on the island.", icon: "food" },
            { time: "Evening", description: "Visit Sunset Town and Kiss Bridge.", icon: "camera" },
        ],
        images: [
            "https://images.unsplash.com/photo-1545450648-d105ad7a1e65?q=80&w=1200&auto=format&fit=crop", // Island
            "https://images.unsplash.com/photo-1609879520099-e5f8df521385?q=80&w=1200&auto=format&fit=crop", // Town
            "https://images.unsplash.com/photo-1683669446962-94846d059003?q=80&w=1200&auto=format&fit=crop"  // Bridge
        ]
    },
    {
        id: 5,
        slug: "day-5-hotel-change-leisure",
        title: "Pure Relaxation & Luxury Resort Transfer",
        shortDescription: "Transition to a premium beach resort for some well-deserved rest and rejuvenation.",
        highlights: ["Resort Transfer", "5-Star Luxury", "Optional Spa"],
        description: "Check out and transfer to the luxurious Sheraton Long Beach Resort. Spend your day at leisure by the pool or indulge in a world-class spa treatment.",
        extendedDescription: `
            <div class="space-y-6 text-gray-700 leading-relaxed">
                <p class="text-lg">
                    After four days of excitement, it's time to slow down. Today is a <strong>transition day</strong> 
                    designed for pure relaxation and luxury.
                </p>

                <h3 class="text-2xl font-serif font-bold text-emerald-deep mt-8 mb-4">A New Haven of Luxury</h3>
                <div class="float-right ml-6 mb-4 w-full md:w-1/2">
                    <img src="https://images.unsplash.com/photo-1729673767371-6ab3e30489bc?q=80&amp;w=800&amp;auto=format&amp;fit=crop" 
                         alt="Luxury Resort Infinity Pool" 
                         class="rounded-2xl shadow-lg w-full object-cover h-64 hover:scale-105 transition-transform duration-500" />
                    <p class="text-xs text-gray-500 mt-2 text-center italic">Bliss at the infinity pool</p>
                </div>
                <p>
                    Check out from Grand World and take a private transfer to the <strong>Sheraton Long Beach Resort</strong>. 
                    This 5-star haven is located on one of the island's most beautiful stretches of sand. 
                    The afternoon is entirely yours—sink into a lounge chair and let the ocean breeze wash over you.
                </p>

                <div class="clear-both h-8"></div>

                <div class="float-left mr-6 mb-4 w-full md:w-1/2">
                    <img src="https://images.unsplash.com/photo-1696841212541-449ca29397cc?q=80&amp;w=800&amp;auto=format&amp;fit=crop" 
                         alt="Tropical Spa Treatment" 
                         class="rounded-2xl shadow-lg w-full object-cover h-64 hover:scale-105 transition-transform duration-500" />
                    <p class="text-xs text-gray-500 mt-2 text-center italic">Rejuvenate with a tropical spa</p>
                </div>
                <h3 class="text-2xl font-serif font-bold text-emerald-deep mt-8 mb-4">Rejuvenate Your Soul</h3>
                <p>
                    For those seeking deeper relaxation, we recommend the resort's signature <strong>spa treatments</strong>. 
                    From volcanic stone massages to mineral-rich mud baths, these therapies use local ingredients 
                    to revitalize your body and mind after your island adventures.
                </p>

                <div class="clear-both h-8"></div>

                <h3 class="text-2xl font-serif font-bold text-emerald-deep mt-8 mb-4">Golden Hour Cocktails</h3>
                <p>
                    As the sun begins to set, find a spot at the pool bar. Long Beach is famous for its 
                    uninterrupted sunset views. Sip on a tropical cocktail as the sky turns a fiery orange—a 
                    peaceful moment to appreciate the beauty of Pearl Island.
                </p>
            </div>
        `,
        tips: [
            "The Sheraton's sunset view is world-class; don't miss it.",
            "Book spa treatments in advance to secure your preferred time.",
            "Keep your swimsuit handy for the resort pool."
        ],
        dining: {
            lunch: "Lunch on your own at the resort.",
            dinner: "Dinner on your own (Resort or nearby Ganh Dau)."
        },
        logistics: {
            transport: "Private Car Transfer.",
            accommodation: "Sheraton Long Beach Resort (5-Star)",
        },
        inclusions: [
            "Hotel Transfer",
            "Resort Facilities Access"
        ],
        activities: [
            { time: "Morning", description: "Breakfast and check-out.", icon: "food" },
            { time: "Afternoon", description: "Check-in at Sheraton and leisure time.", icon: "bed" },
            { time: "Evening", description: "Enjoy sunset at the resort.", icon: "camera" },
        ],
        images: [
            "https://images.unsplash.com/photo-1729673767371-6ab3e30489bc?q=80&w=1200&auto=format&fit=crop", // Pool
            "https://images.unsplash.com/photo-1696841212541-449ca29397cc?q=80&w=1200&auto=format&fit=crop"  // Spa
        ]
    },
    {
        id: 6,
        slug: "day-6-city-culture",
        title: "Phu Quoc City Tour & Local Flavors",
        shortDescription: "Discover local culture, spiritual landmarks, and the island's famous produce.",
        highlights: ["Ho Quoc Pagoda", "Pepper Farm", "Night Market"],
        description: "Explore the cultural soul of Phu Quoc, from majestic mountainside pagodas to traditional pepper farms and bustling night markets.",
        extendedDescription: `
            <div class="space-y-6 text-gray-700 leading-relaxed">
                <p class="text-lg">
                    Dive deep into the culture and flavors of the island with our <strong>Phu Quoc City Tour</strong>. 
                    Phu Quoc is more than just beaches—it's a land of ancient secrets and vibrant traditions.
                </p>

                <h3 class="text-2xl font-serif font-bold text-emerald-deep mt-8 mb-4">Spiritual Reflection</h3>
                <div class="float-right ml-6 mb-4 w-full md:w-1/2">
                    <img src="https://images.unsplash.com/photo-1618165220283-e85246c4171c?q=80&amp;w=800&amp;auto=format&amp;fit=crop" 
                         alt="Ho Quoc Pagoda Sea View" 
                         class="rounded-2xl shadow-lg w-full object-cover h-64 hover:scale-105 transition-transform duration-500" />
                    <p class="text-xs text-gray-500 mt-2 text-center italic">Peace at Ho Quoc Pagoda</p>
                </div>
                <p>
                    Visit the majestic <strong>Ho Quoc Pagoda</strong>, perched on a mountain overlooking the Gulf of Thailand. 
                    It's the largest temple in the Mekong Delta and a perfect spot for spiritual reflection. 
                    The dragon-carved staircases and panoramic ocean views are truly unforgettable.
                </p>

                <div class="clear-both h-8"></div>

                <div class="float-left mr-6 mb-4 w-full md:w-1/2">
                    <img src="https://images.unsplash.com/photo-1706707250965-1a0455b67fec?q=80&amp;w=800&amp;auto=format&amp;fit=crop" 
                         alt="Green Peppercorn Farm" 
                         class="rounded-2xl shadow-lg w-full object-cover h-64 hover:scale-105 transition-transform duration-500" />
                    <p class="text-xs text-gray-500 mt-2 text-center italic">The black gold of Phu Quoc</p>
                </div>
                <h3 class="text-2xl font-serif font-bold text-emerald-deep mt-8 mb-4">Flavors of the Earth</h3>
                <p>
                    Discover why Phu Quoc is world-famous for its pepper at a local <strong>organic farm</strong>. 
                    Walk through the rows of black pepper plants and learn how they are harvested and dried. 
                    We'll also stop at a traditional <strong>fish sauce factory</strong> to witness the patient fermentation 
                    process that creates the island's most iconic export.
                </p>

                <div class="clear-both h-8"></div>

                <h3 class="text-2xl font-serif font-bold text-emerald-deep mt-8 mb-4">Market Magic</h3>
                <p>
                    The day ends at the vibrant <strong>Dinh Cau Temple</strong> and the <strong>Phu Quoc Night Market</strong>. 
                    It's a feast for the senses: the aroma of grilled seafood, the sparkle of souvenir pearls, and the 
                    lively chatter of locals and travelers alike.
                </p>
            </div>
        `,
        tips: [
            "Dress modestly (cover shoulders/knees) for the pagoda.",
            "Try the 'Chou Chou' peanuts at the night market.",
            "Phu Quoc pepper makes a perfect lightweight souvenir."
        ],
        dining: {
            lunch: "Vietnamese lunch at a local restaurant.",
            dinner: "Street food exploration at the Night Market (on your own)."
        },
        logistics: {
            transport: "Private Car/Van for City Tour.",
            accommodation: "Sheraton Long Beach Resort",
        },
        inclusions: [
            "City Tour Guide",
            "Transport",
            "Lunch"
        ],
        activities: [
            { time: "Morning", description: "Ho Quoc Pagoda & Pepper Farm visit.", icon: "camera" },
            { time: "Afternoon", description: "Pearl Farm & Fish Sauce Factory.", icon: "camera" },
            { time: "Evening", description: "Dinh Cau Temple & Night Market.", icon: "food" },
        ],
        images: [
            "https://images.unsplash.com/photo-1618165220283-e85246c4171c?q=80&w=1200&auto=format&fit=crop", // Pagoda
            "https://images.unsplash.com/photo-1706707250965-1a0455b67fec?q=80&w=1200&auto=format&fit=crop"  // Pepper
        ]
    },
    {
        id: 7,
        slug: "day-7-departure",
        title: "Farewell to Pearl Island",
        shortDescription: "Final souvenir shopping and transfer to the airport.",
        highlights: ["Souvenir Shopping", "Airport Transfer", "Tropical Sunset"],
        description: "Spend your last few hours in Phu Quoc shopping for local treasures before heading to the airport for your flight home.",
        extendedDescription: `
            <div class="space-y-6 text-gray-700 leading-relaxed">
                <p class="text-lg">
                    As your journey on the Pearl Island comes to an end, take a few moments to soak in the final 
                    vibrations of this tropical paradise.
                </p>

                <h3 class="text-2xl font-serif font-bold text-emerald-deep mt-8 mb-4">Last-Minute Treasures</h3>
                <div class="float-right ml-6 mb-4 w-full md:w-1/2">
                    <img src="https://images.unsplash.com/photo-1758669246636-17a5f6d972ec?q=80&amp;w=800&amp;auto=format&amp;fit=crop" 
                         alt="Airport Terminal Interior" 
                         class="rounded-2xl shadow-lg w-full object-cover h-64 hover:scale-105 transition-transform duration-500" />
                    <p class="text-xs text-gray-500 mt-2 text-center italic">Smooth departure from Phu Quoc</p>
                </div>
                <p>
                    After a final tropical breakfast, spend your morning doing some <strong>last-minute shopping</strong>. 
                    Whether it's a bag of premium peppercorns, a bottle of traditional fish sauce, or a piece of handcrafted 
                    pearl jewelry, these treasures will serve as beautiful reminders of your time here.
                </p>

                <div class="clear-both h-8"></div>

                <div class="float-left mr-6 mb-4 w-full md:w-1/2">
                    <img src="https://images.unsplash.com/photo-1712514772161-58776417a99a?q=80&amp;w=800&amp;auto=format&amp;fit=crop" 
                         alt="Tropical Sunset Horizon" 
                         class="rounded-2xl shadow-lg w-full object-cover h-64 hover:scale-105 transition-transform duration-500" />
                    <p class="text-xs text-gray-500 mt-2 text-center italic">Until next time, Pearl Island</p>
                </div>
                <h3 class="text-2xl font-serif font-bold text-emerald-deep mt-8 mb-4">Safe Journeys</h3>
                <p>
                    Enjoy a final lunch at a local cafe and take one last look at the turquoise horizon. 
                    Your private car will whisk you back to <strong>Phu Quoc International Airport</strong> in time 
                     for your departure flight.
                </p>
                <p>
                    We hope you leave with a heart full of memories, a camera full of photos, and a soul 
                    rejuvenated by the spirit of the island. <strong>Safe travels!</strong>
                </p>
            </div>
        `,
        tips: [
            "Arrive at the airport at least 2 hours before your domestic flight.",
            "Check liquid restrictions if you are carrying fish sauce (usually must be checked).",
            "Keep your airport transfer details handy."
        ],
        dining: {
            lunch: "Lunch on your own near the airport.",
            dinner: "Dinner at the airport (if needed)."
        },
        logistics: {
            transport: "Private Airport Transfer.",
            accommodation: "None (Departure)",
        },
        inclusions: [
            "Airport Drop-off"
        ],
        activities: [
            { time: "Morning", description: "Breakfast and souvenir shopping.", icon: "food" },
            { time: "Afternoon", description: "Transfer to Phu Quoc Airport.", icon: "plane" },
            { time: "Departure", description: "Fly home.", icon: "plane" },
        ],
        images: [
            "https://images.unsplash.com/photo-1758669246636-17a5f6d972ec?q=80&w=1200&auto=format&fit=crop", // Airport
            "https://images.unsplash.com/photo-1712514772161-58776417a99a?q=80&w=1200&auto=format&fit=crop"  // Sunset
        ]
    }
];
