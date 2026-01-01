// WhatsApp Memory - Comprehensive Dummy Data

// Smart Collections Data
const collectionsData = [
    {
        id: 'places',
        name: 'Places & Addresses',
        icon: '📍',
        count: 24,
        color: '#FF6B6B',
        description: 'Locations, addresses, and map links',
        items: [
            {
                id: 1,
                type: 'location',
                title: 'Trattoria Bella',
                address: '123 Smith Street, Brooklyn, NY 11201',
                from: 'John',
                chat: 'John Smith',
                date: 'March 15, 2024',
                context: '"Best carbonara I\'ve ever had! You have to try this place"',
                mapLink: '#',
                saved: true
            },
            {
                id: 2,
                type: 'address',
                title: 'Dr. Sarah Chen - Dentist',
                address: '456 Park Avenue, Suite 12B, Manhattan, NY 10022',
                from: 'Mom',
                chat: 'Mom ❤️',
                date: 'March 10, 2024',
                context: 'Here\'s the dentist I was telling you about',
                phone: '+1 (555) 123-4567'
            },
            {
                id: 3,
                type: 'location',
                title: 'Sunset View Hiking Trail',
                address: 'Bear Mountain State Park, NY',
                from: 'Fitness Group',
                chat: 'Fitness Group 💪',
                date: 'March 8, 2024',
                context: 'Saturday morning hike location',
                mapLink: '#'
            },
            {
                id: 4,
                type: 'location',
                title: 'TechHub Coworking Space',
                address: '77 Sand Street, Brooklyn, NY',
                from: 'Work Group',
                chat: 'Engineering Team',
                date: 'March 25, 2024',
                context: 'Meeting point for Q2 Review',
                mapLink: '#'
            },
            {
                id: 5,
                type: 'location',
                title: 'Joe\'s Pizza',
                address: '7 Carmine St, New York, NY 10014',
                from: 'Mike',
                chat: 'Foodies 🍕',
                date: 'March 28, 2024',
                context: 'Late night slice spot',
                mapLink: '#',
                saved: true
            },
            {
                id: 6,
                type: 'location',
                title: 'Mystery Cafe',
                // Missing address, from, date - edge case
                chat: 'Unknown Chat'
            }
        ]
    },
    {
        id: 'recipes',
        name: 'Recipes & Food',
        icon: '🍲',
        count: 42,
        color: '#FFB74D',
        description: 'Cookbook, restaurant list, and food ideas',
        items: [
            {
                id: 1,
                type: 'recipe',
                title: 'Grandma\'s Secret Cookie Recipe',
                from: 'Mom',
                chat: 'Family Group',
                date: 'Feb 15, 2024',
                context: 'Don\'t share this with anyone!',
                image: 'https://images.unsplash.com/photo-1499636138143-bd630f1cf28b?w=400',
                saved: true
            },
            {
                id: 2,
                type: 'recipe',
                title: 'Spicy Tune Poke Bowl',
                from: 'Chef Ramsey',
                chat: 'Cooking Class',
                date: 'March 1, 2024',
                context: 'Ingredients list for next week',
                link: '#'
            }
        ]
    },
    {
        id: 'documents',
        name: 'Documents & Files',
        icon: '📄',
        count: 156,
        color: '#4ECDC4',
        description: 'PDFs, receipts, bills, and files',
        items: [
            {
                id: 1,
                type: 'receipt',
                title: 'Electricity Bill',
                fileName: 'ConEd_March_2024.pdf',
                amount: '$127.45',
                from: 'ConEd Reminder',
                chat: 'Official Notifications',
                date: 'March 20, 2024',
                dueDate: 'April 5, 2024',
                status: 'unpaid',
                fileSize: '234 KB'
            },
            {
                id: 2,
                type: 'document',
                title: 'Flight Tickets - NYC to Paris',
                fileName: 'AirFrance_Confirmation_AF123.pdf',
                from: 'Sarah',
                chat: 'Europe Trip Planning',
                date: 'March 18, 2024',
                details: 'June 15, 2024 • AF 123 • JFK → CDG',
                fileSize: '512 KB'
            },
            {
                id: 3,
                type: 'receipt',
                title: 'Netflix Subscription',
                fileName: 'Netflix_Receipt_0324.pdf',
                amount: '$15.49',
                from: 'Netflix',
                chat: 'Subscriptions',
                date: 'March 15, 2024',
                recurring: true,
                fileSize: '128 KB'
            },
            {
                id: 4,
                type: 'document',
                title: 'Project Alpha Requirements',
                fileName: 'PRD_Alpha_v2.docx',
                from: 'Product Manager',
                chat: 'Product Team',
                date: 'March 29, 2024',
                details: 'Final version for review',
                fileSize: '1.2 MB'
            },
            {
                id: 5,
                type: 'receipt',
                title: 'Uber Ride',
                fileName: 'Uber_Receipt_Mar29.pdf',
                amount: '$24.50',
                from: 'Uber',
                chat: 'Travel Expenses',
                date: 'March 29, 2024',
                status: 'paid',
                fileSize: '85 KB'
            }
        ]
    },
    {
        id: 'photos',
        name: 'Photos & Videos',
        icon: '📸',
        count: 2341,
        color: '#95E1D3',
        description: 'Media organized by content and people',
        categories: ['Food', 'Selfies', 'Nature', 'Pets', 'Work'],
        items: [
            {
                id: 1,
                type: 'photo',
                category: 'food',
                from: 'Sarah',
                chat: 'Sarah Johnson',
                date: 'March 22, 2024',
                caption: 'This truffle pasta is AMAZING! 🍝✨',
                tags: ['food', 'restaurant', 'italian'],
                preview: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400'
            },
            {
                id: 2,
                type: 'photo',
                category: 'nature',
                from: 'Fitness Group',
                chat: 'Fitness Group 💪',
                date: 'March 8, 2024',
                caption: 'Sunset from the peak - worth the climb! 🌅',
                tags: ['nature', 'hiking', 'sunset'],
                preview: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400'
            },
            {
                id: 3,
                type: 'photo',
                category: 'pets',
                from: 'Mom',
                chat: 'Mom ❤️',
                date: 'March 5, 2024',
                caption: 'Look who misses you! 🐕',
                tags: ['pet', 'dog', 'family'],
                preview: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400'
            }
        ]
    },
    {
        id: 'money',
        name: 'Money Matters',
        icon: '💰',
        count: 89,
        color: '#F38181',
        description: 'Payments, bills, and transactions',
        items: [
            {
                id: 1,
                type: 'payment',
                title: 'Dinner Split Payment',
                amount: '$45.00',
                method: 'Venmo',
                from: 'Alex',
                chat: 'Alex Rivera',
                date: 'March 21, 2024',
                status: 'received',
                note: 'Thanks for dinner last night!'
            },
            {
                id: 2,
                type: 'payment',
                title: 'Concert Tickets',
                amount: '$180.00',
                method: 'PayPal',
                from: 'Music Lovers',
                chat: 'Music Lovers 🎵',
                date: 'March 19, 2024',
                status: 'paid',
                note: 'Beyoncé concert - June 20'
            },
            {
                id: 3,
                type: 'bill',
                title: 'Internet Bill',
                amount: '$79.99',
                provider: 'Verizon Fios',
                from: 'Verizon',
                chat: 'Bills Reminder',
                date: 'March 15, 2024',
                dueDate: 'April 1, 2024',
                status: 'pending'
            }
        ]
    },
    {
        id: 'events',
        name: 'Events & Plans',
        icon: '📅',
        count: 34,
        color: '#AA96DA',
        description: 'Upcoming events and past gatherings',
        items: [
            {
                id: 1,
                title: 'Sarah\'s Birthday Party',
                date: 'April 5, 2024',
                time: '7:00 PM',
                location: 'The Rooftop Bar, Manhattan',
                from: 'Sarah',
                chat: 'Sarah Johnson',
                attendees: 12,
                rsvp: 'yes',
                notes: 'Bring a dish! Theme: 90s nostalgia'
            },
            {
                id: 2,
                title: 'Team Standup Meeting',
                date: 'March 25, 2024',
                time: '10:00 AM',
                location: 'Zoom',
                from: 'Work Group',
                chat: 'Engineering Team',
                recurring: 'daily',
                meetingLink: 'zoom.us/j/123456789'
            },
            {
                id: 3,
                title: 'Dentist Appointment',
                date: 'April 12, 2024',
                time: '2:30 PM',
                location: '456 Park Avenue, Suite 12B',
                from: 'Mom',
                chat: 'Mom ❤️',
                reminder: '1 day before'
            }
        ]
    },
    {
        id: 'recommendations',
        name: 'Recommendations',
        icon: '🍴',
        count: 67,
        color: '#FCBAD3',
        description: 'Restaurants, movies, books, and more',
        items: [
            {
                id: 1,
                category: 'restaurant',
                title: 'Ramen Takumi',
                type: 'Japanese Restaurant',
                from: 'John',
                chat: 'John Smith',
                date: 'March 23, 2024',
                quote: '"Best tonkotsu ramen in the city, hands down. Get the black garlic option."',
                rating: '5/5',
                saved: true
            },
            {
                id: 2,
                category: 'movie',
                title: 'Dune: Part Two',
                type: 'Sci-Fi Movie',
                from: 'Movie Club',
                chat: 'Movie Lovers',
                date: 'March 20, 2024',
                quote: '"Mind-blowing visuals! See it in IMAX if you can."',
                rating: '4.5/5'
            },
            {
                id: 3,
                category: 'book',
                title: 'Project Hail Mary',
                type: 'Science Fiction',
                from: 'Sarah',
                chat: 'Sarah Johnson',
                date: 'March 15, 2024',
                quote: '"Couldn\'t put it down! Perfect if you liked The Martian"',
                author: 'Andy Weir'
            }
        ]
    },
    {
        id: 'learning',
        name: 'Learning Resources',
        icon: '🎓',
        count: 45,
        color: '#FFFFD2',
        description: 'Educational content and tutorials',
        items: [
            {
                id: 1,
                title: 'React Hooks Tutorial',
                type: 'Video Tutorial',
                from: 'Dev Community',
                chat: 'Web Developers',
                date: 'March 18, 2024',
                link: 'youtube.com/watch?v=xyz',
                duration: '45 min',
                topic: 'React',
                saved: true
            },
            {
                id: 2,
                title: 'Machine Learning Lecture Notes',
                type: 'PDF Document',
                from: 'Study Group',
                chat: 'ML Study Group',
                date: 'March 16, 2024',
                topic: 'Neural Networks',
                pages: 24,
                professor: 'Dr. Andrew Ng'
            },
            {
                id: 3,
                title: 'Spanish Conversation Practice',
                type: 'Audio File',
                from: 'Language Exchange',
                chat: 'Spanish Learners',
                date: 'March 14, 2024',
                duration: '30 min',
                level: 'Intermediate'
            }
        ]
    },
    {
        id: 'links',
        name: 'Saved Links',
        icon: '🔗',
        count: 128,
        color: '#A8E6CF',
        description: 'Articles, websites, and shared links',
        items: [
            {
                id: 1,
                title: 'The Future of AI in Healthcare',
                url: 'techcrunch.com/ai-healthcare-2024',
                from: 'Tech News',
                chat: 'Tech Enthusiasts',
                date: 'March 22, 2024',
                category: 'Article',
                readTime: '8 min read',
                saved: true
            },
            {
                id: 2,
                title: 'Best Coffee Shops in Brooklyn',
                url: 'timeoutny.com/brooklyn-coffee-guide',
                from: 'Sarah',
                chat: 'Sarah Johnson',
                date: 'March 19, 2024',
                category: 'Guide',
                saved: false
            },
            {
                id: 3,
                title: 'GitHub - Awesome React Resources',
                url: 'github.com/awesome-react',
                from: 'Dev Community',
                chat: 'Web Developers',
                date: 'March 17, 2024',
                category: 'Repository',
                stars: '45.2k'
            }
        ]
    },
    {
        id: 'saved',
        name: 'Saved Items',
        icon: '⭐',
        count: 12,
        color: '#FFD93D',
        description: 'Your bookmarked messages',
        items: [
            {
                id: 1,
                title: 'Mom\'s Lasagna Recipe',
                from: 'Mom',
                chat: 'Mom ❤️',
                date: 'March 12, 2024',
                note: 'Use less salt next time',
                content: 'Recipe: 1 lb ground beef, ricotta cheese, lasagna noodles...',
                tags: ['recipe', 'italian', 'family']
            },
            {
                id: 2,
                title: 'WiFi Password for Office',
                from: 'IT Support',
                chat: 'Work - IT',
                date: 'March 10, 2024',
                content: 'Network: CompanyGuest, Password: Welcome2024!',
                tags: ['work', 'important']
            },
            {
                id: 3,
                title: 'Meditation App Recommendation',
                from: 'Sarah',
                chat: 'Sarah Johnson',
                date: 'March 8, 2024',
                content: 'Try Headspace! Use code FRIEND30 for 30% off',
                tags: ['wellness', 'app']
            }
        ]
    },
    {
        id: 'work',
        name: 'Work Projects',
        icon: '💼',
        count: 18,
        color: '#607D8B',
        description: 'Meeting notes, deadlines, and project files',
        items: [
            {
                id: 1,
                title: 'Q3 Roadmap Draft',
                type: 'document',
                from: 'Product Lead',
                chat: 'Product Management',
                date: 'March 28, 2024',
                fileSize: '2.4 MB',
                saved: true
            },
            {
                id: 2,
                title: 'Design System Update',
                type: 'link',
                url: 'figma.com/file/xyz...',
                from: 'Designer',
                chat: 'Design Team',
                date: 'March 26, 2024',
                context: 'Check out the new dark mode tokens'
            }
        ]
    }
];

// Memory Assistant Suggestions
const assistantSuggestions = [
    "What was that Italian restaurant John recommended?",
    "Show me all photos from last month",
    "Find my electricity bill",
    "When is Sarah's birthday party?",
    "What was the Netflix password?",
    "Show me all class notes from ML group"
];

// Sample Assistant Conversations
const sampleConversations = [
    {
        query: "What was that Italian restaurant in Brooklyn?",
        response: {
            type: 'location',
            found: true,
            data: {
                name: 'Trattoria Bella',
                address: '123 Smith Street, Brooklyn, NY 11201',
                from: 'John Smith',
                date: 'March 15, 2024',
                quote: '"Best carbonara I\'ve ever had!"',
                actions: ['View in Chat', 'Get Directions', 'Save']
            }
        }
    },
    {
        query: "Show me all the notes from my Machine Learning group",
        response: {
            type: 'collection',
            found: true,
            data: {
                title: 'ML Study Group - Learning Resources',
                count: 23,
                categories: [
                    { name: 'Lecture slides', count: 12 },
                    { name: 'Tutorial links', count: 8 },
                    { name: 'Discussion summaries', count: 3 }
                ],
                actions: ['View All', 'Export Notes']
            }
        }
    },
    {
        query: "When did I pay for the concert tickets?",
        response: {
            type: 'payment',
            found: true,
            data: {
                title: 'Concert Tickets Payment',
                amount: '$180.00',
                date: 'March 19, 2024',
                method: 'PayPal',
                event: 'Beyoncé concert - June 20',
                chat: 'Music Lovers 🎵',
                actions: ['View Receipt', 'Add to Calendar']
            }
        }
    }
];

// Search Filters
const searchFilters = [
    { id: 'all', label: 'All', icon: '🔍' },
    { id: 'photos', label: 'Photos', icon: '📸' },
    { id: 'documents', label: 'Documents', icon: '📄' },
    { id: 'links', label: 'Links', icon: '🔗' },
    { id: 'locations', label: 'Locations', icon: '📍' },
    { id: 'payments', label: 'Payments', icon: '💰' }
];

// Time Filters
const timeFilters = [
    { id: 'today', label: 'Today' },
    { id: 'week', label: 'This Week' },
    { id: 'month', label: 'This Month' },
    { id: 'year', label: 'This Year' },
    { id: 'custom', label: 'Custom Range' }
];

// Popular Searches (for autocomplete/suggestions)
const popularSearches = [
    "bills",
    "receipts",
    "photos from",
    "restaurant recommendations",
    "meeting links",
    "flight tickets",
    "passwords",
    "recipes",
    "addresses",
    "payment confirmations"
];

// Knowledge Graph Sample Data (cross-chat connections)
const knowledgeGraph = {
    topic: 'Europe Trip Planning',
    relatedChats: [
        { name: 'Sarah Johnson', messages: 15 },
        { name: 'Europe Travel', messages: 8 },
        { name: 'Mom ❤️', messages: 3 }
    ],
    timeline: [
        { date: 'March 18', event: 'Flight tickets shared', chat: 'Sarah Johnson' },
        { date: 'March 20', event: 'Hotel recommendations', chat: 'Europe Travel' },
        { date: 'March 22', event: 'Itinerary discussion', chat: 'Sarah Johnson' }
    ],
    relatedItems: {
        documents: 4,
        photos: 12,
        links: 7,
        locations: 5
    }
};

// Export data
window.memoryData = {
    collections: collectionsData,
    suggestions: assistantSuggestions,
    sampleConversations: sampleConversations,
    searchFilters: searchFilters,
    timeFilters: timeFilters,
    popularSearches: popularSearches,
    knowledgeGraph: knowledgeGraph
};
