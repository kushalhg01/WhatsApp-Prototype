// Mock Data
const mockChats = [
    {
        id: 'john',
        name: "John Smith",
        avatar: "https://i.pravatar.cc/150?img=11",
        lastMessage: "Best tonkotsu ramen in the city, hands down. Get the black garlic option.",
        time: "10:30 AM",
        unread: 2,
        online: true,
        messages: [
            { text: "Hey! Want to grab dinner?", time: "Mar 15, 10:15 AM", sent: false },
            { text: "Sure, where were you thinking?", time: "Mar 15, 10:18 AM", sent: true },
            {
                text: "Best carbonara I've ever had! You have to try this place",
                time: "Mar 15, 10:25 AM",
                sent: false,
                attachment: { type: 'location', title: 'Trattoria Bella', subtitle: '123 Smith Street, Brooklyn' }
            },
            { text: "Also found this amazing ramen spot for next time", time: "Mar 23, 9:20 PM", sent: false },
            {
                text: "Best tonkotsu ramen in the city, hands down. Get the black garlic option.",
                time: "Mar 23, 9:21 PM",
                sent: false,
                attachment: { type: 'link', title: 'Ramen Takumi', subtitle: 'Japanese Restaurant' }
            }
        ]
    },
    {
        id: 'mom',
        name: "Mom ❤️",
        avatar: "https://i.pravatar.cc/150?img=20",
        lastMessage: "Look who misses you! 🐕",
        time: "Yesterday",
        unread: 1,
        online: true,
        messages: [
            { text: "Hi sweetie! How's everything going?", time: "Mar 10, 9:15 AM", sent: false },
            { text: "Here's the dentist I was telling you about", time: "Mar 10, 9:16 AM", sent: false, attachment: { type: 'contact', title: 'Dr. Sarah Chen', subtitle: 'Dentist - 456 Park Ave' } },
            { text: "Don't forget to make an appointment!", time: "Mar 10, 9:17 AM", sent: false },
            { text: "Look who misses you! 🐕", time: "Mar 5, 2:30 PM", sent: false, attachment: { type: 'image', url: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400', title: 'Dog.jpg' } }
        ]
    },
    {
        id: 'family',
        name: "Family Group",
        avatar: "https://i.pravatar.cc/150?img=7",
        lastMessage: "Mom: Don't share this with anyone! 🤫",
        time: "Feb 15",
        unread: 0,
        online: false,
        messages: [
            { text: "Does anyone have grandma's cookie recipe?", time: "Feb 15, 4:00 PM", sent: true },
            {
                text: "Don't share this with anyone!",
                time: "Feb 15, 4:05 PM",
                sent: false,
                sender: "Mom",
                attachment: { type: 'image', url: 'https://images.unsplash.com/photo-1499636138143-bd630f1cf28b?w=400', title: "Grandma's Secret Cookie Recipe" }
            }
        ]
    },
    {
        id: 'fitness',
        name: "Fitness Group 💪",
        avatar: "https://i.pravatar.cc/150?img=15",
        lastMessage: "See you all there!",
        time: "2 days ago",
        unread: 5,
        online: false,
        messages: [
            { text: "Who's up for a run tomorrow?", time: "Mar 8, 8:00 PM", sent: false, sender: "Mike" },
            {
                text: "Saturday morning hike location",
                time: "Mar 8, 8:05 PM",
                sent: false,
                sender: "Coach",
                attachment: { type: 'location', title: 'Sunset View Hiking Trail', subtitle: 'Bear Mountain State Park' }
            },
            {
                text: "Sunset from the peak - worth the climb! 🌅",
                time: "Mar 8, 11:30 AM",
                sent: false,
                sender: "Sarah",
                attachment: { type: 'image', url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400', title: 'Hiking.jpg' }
            }
        ]
    },
    {
        id: 'engineering',
        name: "Engineering Team",
        avatar: "https://i.pravatar.cc/150?img=60",
        lastMessage: "Meeting link for standup",
        time: "10:00 AM",
        unread: 0,
        online: true,
        messages: [
            {
                text: "Meeting point for Q2 Review",
                time: "Mar 25, 9:00 AM",
                sent: false,
                sender: "Lead",
                attachment: { type: 'location', title: 'TechHub Coworking Space', subtitle: '77 Sand Street, Brooklyn' }
            },
            {
                text: "Team Standup Meeting",
                time: "Mar 25, 9:55 AM",
                sent: false,
                sender: "Scrum Master",
                attachment: { type: 'event', title: 'Team Standup', subtitle: 'Zoom • 10:00 AM' }
            }
        ]
    },
    {
        id: 'foodies',
        name: "Foodies 🍕",
        avatar: "https://i.pravatar.cc/150?img=40",
        lastMessage: "Mike: Late night slice spot",
        time: "Mar 28",
        unread: 0,
        online: false,
        messages: [
            { text: "Anyone hungry?", time: "Mar 28, 11:00 PM", sent: true },
            {
                text: "Late night slice spot",
                time: "Mar 28, 11:15 PM",
                sent: false,
                sender: "Mike",
                attachment: { type: 'location', title: "Joe's Pizza", subtitle: '7 Carmine St, NY' }
            }
        ]
    },
    {
        id: 'cooking',
        name: "Cooking Class",
        avatar: "https://i.pravatar.cc/150?img=42",
        lastMessage: "Chef: Ingredients list for next week",
        time: "Mar 1",
        unread: 0,
        online: false,
        messages: [
            {
                text: "Ingredients list for next week",
                time: "Mar 1, 10:00 AM",
                sent: false,
                sender: "Chef Ramsey",
                attachment: { type: 'link', title: "Spicy Tuna Poke Bowl", subtitle: 'Recipe Link' }
            }
        ]
    },
    {
        id: 'official',
        name: "Official Notifications",
        avatar: "https://ui-avatars.com/api/?name=ON&background=0D8ABC&color=fff",
        lastMessage: "Electricity Bill Due Soon",
        time: "Mar 20",
        unread: 1,
        online: false,
        messages: [
            {
                text: "Bill Reminder",
                time: "Mar 20, 9:00 AM",
                sent: false,
                sender: "ConEd",
                attachment: { type: 'document', title: "Electricity Bill", subtitle: "ConEd_March_2024.pdf • $127.45", icon: "📄" }
            }
        ]
    },
    {
        id: 'europe',
        name: "Europe Trip Planning",
        avatar: "https://ui-avatars.com/api/?name=EU&background=FF5722&color=fff",
        lastMessage: "Flight Tickets Confirmed!",
        time: "Mar 18",
        unread: 0,
        online: false,
        messages: [
            {
                text: "Booked the flights!",
                time: "Mar 18, 2:00 PM",
                sent: false,
                sender: "Sarah",
                attachment: { type: 'document', title: "Flight Tickets - NYC to Paris", subtitle: "AirFrance_Confirmation_AF123.pdf", icon: "✈️" }
            }
        ]
    },
    {
        id: 'subs',
        name: "Subscriptions",
        avatar: "https://ui-avatars.com/api/?name=Sub&background=607D8B&color=fff",
        lastMessage: "Netflix Receipt",
        time: "Mar 15",
        unread: 0,
        messages: [
            {
                text: "Payment Processed",
                time: "Mar 15, 3:00 AM",
                sent: false,
                sender: "Netflix",
                attachment: { type: 'document', title: "Netflix Subscription", subtitle: "Netflix_Receipt_0324.pdf • $15.49", icon: "🧾" }
            }
        ]
    },
    {
        id: 'product',
        name: "Product Team",
        avatar: "https://i.pravatar.cc/150?img=60",
        lastMessage: "PM: Final version for review",
        time: "Mar 29",
        unread: 0,
        messages: [
            {
                text: "Final version for review",
                time: "Mar 29, 4:00 PM",
                sent: false,
                sender: "Product Manager",
                attachment: { type: 'document', title: "Project Alpha Requirements", subtitle: "PRD_Alpha_v2.docx • 1.2 MB", icon: "📝" }
            }
        ]
    },
    {
        id: 'expenses',
        name: "Travel Expenses",
        avatar: "https://ui-avatars.com/api/?name=Exp&background=4CAF50&color=fff",
        lastMessage: "Uber Receipt",
        time: "Mar 29",
        unread: 0,
        messages: [
            {
                text: "Ride with Uber",
                time: "Mar 29, 11:00 PM",
                sent: false,
                sender: "Uber",
                attachment: { type: 'document', title: "Uber Ride", subtitle: "Uber_Receipt_Mar29.pdf • $24.50", icon: "🚗" }
            }
        ]
    },
    {
        id: 'alex',
        name: "Alex Rivera",
        avatar: "https://i.pravatar.cc/150?img=8",
        lastMessage: "Thanks for dinner last night!",
        time: "Mar 21",
        unread: 0,
        online: true,
        messages: [
            {
                text: "Thanks for dinner last night! Sent my share.",
                time: "Mar 21, 10:00 AM",
                sent: false,
                attachment: { type: 'payment', title: "Dinner Split Payment", subtitle: "$45.00 • Received via Venmo", icon: "💸" }
            }
        ]
    },
    {
        id: 'doctor',
        name: "Dr. Williams",
        avatar: "https://i.pravatar.cc/150?img=33",
        lastMessage: "Your blood test results are ready",
        time: "Yesterday",
        unread: 1,
        online: false,
        messages: [
            { text: "Good morning! Your appointment is confirmed for tomorrow at 2 PM", time: "Mar 22, 9:00 AM", sent: false },
            { text: "Thanks, I'll be there", time: "Mar 22, 9:15 AM", sent: true },
            { text: "Your blood test results are ready. Everything looks normal!", time: "Mar 23, 4:30 PM", sent: false },
            {
                text: "Lab Results",
                time: "Mar 23, 4:31 PM",
                sent: false,
                attachment: { type: 'document', title: "Blood Test Report - March 2024", subtitle: "LabCorp_Results.pdf • 450 KB", icon: "🏥" }
            }
        ]
    },
    {
        id: 'bookclub',
        name: "Book Club 📚",
        avatar: "https://i.pravatar.cc/150?img=25",
        lastMessage: "Emma: Loved this month's pick!",
        time: "2 days ago",
        unread: 3,
        online: false,
        messages: [
            { text: "What did everyone think of 'The Midnight Library'?", time: "Mar 26, 7:00 PM", sent: true },
            { text: "Absolutely loved it! The concept was brilliant", time: "Mar 26, 7:15 PM", sent: false, sender: "Emma" },
            { text: "Anyone have suggestions for next month?", time: "Mar 26, 7:30 PM", sent: false, sender: "James" },
            {
                text: "How about this one?",
                time: "Mar 26, 7:45 PM",
                sent: false,
                sender: "Sarah",
                attachment: { type: 'link', title: "Project Hail Mary by Andy Weir", subtitle: "Science Fiction • Amazon" }
            }
        ]
    },
    {
        id: 'landlord',
        name: "Landlord - Mr. Thompson",
        avatar: "https://i.pravatar.cc/150?img=52",
        lastMessage: "Rent receipt for March",
        time: "Mar 1",
        unread: 0,
        online: false,
        messages: [
            { text: "Hi, just a reminder that rent is due on the 1st", time: "Feb 28, 10:00 AM", sent: false },
            { text: "Payment sent!", time: "Mar 1, 9:00 AM", sent: true },
            {
                text: "Rent receipt for March",
                time: "Mar 1, 10:30 AM",
                sent: false,
                attachment: { type: 'document', title: "Rent Receipt - March 2024", subtitle: "Rent_Receipt_March.pdf • $2,400", icon: "🏠" }
            },
            { text: "The heating issue will be fixed this Friday between 2-4 PM", time: "Mar 15, 11:00 AM", sent: false }
        ]
    },
    {
        id: 'gym',
        name: "PowerFit Gym",
        avatar: "https://ui-avatars.com/api/?name=PF&background=F44336&color=fff",
        lastMessage: "Your membership renewal",
        time: "Mar 10",
        unread: 0,
        online: false,
        messages: [
            { text: "Hi! New yoga class starting next week - Mondays at 6 PM", time: "Mar 5, 2:00 PM", sent: false },
            {
                text: "Your membership renewal",
                time: "Mar 10, 9:00 AM",
                sent: false,
                attachment: { type: 'document', title: "Gym Membership - April Renewal", subtitle: "PowerFit_Invoice.pdf • $79.99/month", icon: "💪" }
            }
        ]
    },
    {
        id: 'cardealer',
        name: "Mike's Auto Sales",
        avatar: "https://ui-avatars.com/api/?name=MA&background=FF9800&color=fff",
        lastMessage: "2020 Honda Civic - Test drive scheduled",
        time: "Mar 12",
        unread: 0,
        online: false,
        messages: [
            { text: "Hi! Interested in the 2020 Honda Civic you have listed", time: "Mar 11, 3:00 PM", sent: true },
            { text: "Great choice! It's in excellent condition. 45,000 miles, single owner", time: "Mar 11, 3:30 PM", sent: false },
            { text: "Can I schedule a test drive?", time: "Mar 11, 4:00 PM", sent: true },
            {
                text: "2020 Honda Civic - Test drive scheduled for Saturday 10 AM",
                time: "Mar 12, 9:00 AM",
                sent: false,
                attachment: { type: 'location', title: "Mike's Auto Sales", subtitle: "789 Auto Row, Brooklyn" }
            },
            {
                text: "Vehicle inspection report",
                time: "Mar 12, 9:05 AM",
                sent: false,
                attachment: { type: 'document', title: "Honda Civic 2020 - Inspection Report", subtitle: "CarFax_Report.pdf • Clean title", icon: "🚙" }
            }
        ]
    },
    {
        id: 'tutor',
        name: "Sarah - Math Tutor",
        avatar: "https://i.pravatar.cc/150?img=45",
        lastMessage: "Homework solutions attached",
        time: "Yesterday",
        unread: 2,
        online: true,
        messages: [
            { text: "Hi Sarah, I'm struggling with the calculus homework", time: "Mar 27, 5:00 PM", sent: true },
            { text: "No problem! Let's go through it step by step", time: "Mar 27, 5:30 PM", sent: false },
            {
                text: "Homework solutions attached",
                time: "Mar 28, 2:00 PM",
                sent: false,
                attachment: { type: 'document', title: "Calculus Chapter 5 - Solutions", subtitle: "Math_Homework_Solutions.pdf • 2.1 MB", icon: "📐" }
            },
            { text: "Our next session is Friday at 4 PM. Don't forget to bring your textbook!", time: "Mar 28, 2:05 PM", sent: false }
        ]
    },
    {
        id: 'tech',
        name: "Tech Enthusiasts 💻",
        avatar: "https://i.pravatar.cc/150?img=70",
        lastMessage: "David: New iPhone 15 Pro review",
        time: "3 days ago",
        unread: 8,
        online: false,
        messages: [
            { text: "Anyone excited about the new M3 MacBook Pro?", time: "Mar 24, 11:00 AM", sent: true },
            { text: "Already pre-ordered! Can't wait", time: "Mar 24, 11:15 AM", sent: false, sender: "David" },
            {
                text: "New iPhone 15 Pro review - best camera yet!",
                time: "Mar 25, 3:00 PM",
                sent: false,
                sender: "David",
                attachment: { type: 'link', title: "iPhone 15 Pro Complete Review", subtitle: "TechCrunch Article" }
            },
            { text: "The battery life is insane on this thing", time: "Mar 25, 3:15 PM", sent: false, sender: "Mike" },
            { text: "Has anyone tried the Vision Pro yet?", time: "Mar 25, 8:00 PM", sent: false, sender: "Emma" }
        ]
    },
    {
        id: 'coffee',
        name: "Coffee Lovers ☕",
        avatar: "https://i.pravatar.cc/150?img=35",
        lastMessage: "Found an amazing Ethiopian blend",
        time: "Mar 20",
        unread: 0,
        online: false,
        messages: [
            { text: "Anyone know a good coffee shop in Manhattan?", time: "Mar 18, 9:00 AM", sent: true },
            {
                text: "You HAVE to try this place!",
                time: "Mar 18, 9:30 AM",
                sent: false,
                sender: "Jessica",
                attachment: { type: 'location', title: "Blue Bottle Coffee", subtitle: "450 W 15th St, New York" }
            },
            { text: "Found an amazing Ethiopian blend - fruity and complex", time: "Mar 20, 11:00 AM", sent: false, sender: "Tom" },
            {
                text: "Roastery tour this Sunday!",
                time: "Mar 20, 11:15 AM",
                sent: false,
                sender: "Tom",
                attachment: { type: 'event', title: "Coffee Roastery Tour", subtitle: "Sunday 2 PM • $20/person" }
            }
        ]
    },
    {
        id: 'photography',
        name: "Photography Club 📷",
        avatar: "https://i.pravatar.cc/150?img=28",
        lastMessage: "Sunset shots from yesterday",
        time: "Yesterday",
        unread: 4,
        online: false,
        messages: [
            { text: "Golden hour photo walk this Saturday?", time: "Mar 26, 6:00 PM", sent: false, sender: "Alex" },
            { text: "I'm in! Where are we meeting?", time: "Mar 26, 6:15 PM", sent: true },
            {
                text: "Brooklyn Bridge Park - best views",
                time: "Mar 26, 6:30 PM",
                sent: false,
                sender: "Alex",
                attachment: { type: 'location', title: "Brooklyn Bridge Park", subtitle: "334 Furman St, Brooklyn" }
            },
            {
                text: "Sunset shots from yesterday",
                time: "Mar 28, 8:00 PM",
                sent: false,
                sender: "Maria",
                attachment: { type: 'image', url: 'https://images.unsplash.com/photo-1495954484750-af469f2f9be5?w=400', title: 'Brooklyn_Sunset.jpg' }
            }
        ]
    },
    {
        id: 'insurance',
        name: "State Farm Insurance",
        avatar: "https://ui-avatars.com/api/?name=SF&background=E53935&color=fff",
        lastMessage: "Auto insurance policy renewal",
        time: "Mar 5",
        unread: 0,
        online: false,
        messages: [
            { text: "Your auto insurance policy is up for renewal next month", time: "Mar 5, 10:00 AM", sent: false },
            {
                text: "Auto insurance policy renewal",
                time: "Mar 5, 10:05 AM",
                sent: false,
                attachment: { type: 'document', title: "Auto Insurance Policy - 2024", subtitle: "StateFarm_Policy_2024.pdf • $1,250/year", icon: "🚗" }
            },
            { text: "Good news - we found you a better rate! $1,100/year for the same coverage", time: "Mar 5, 2:00 PM", sent: false }
        ]
    },
    {
        id: 'gardening',
        name: "Urban Gardening 🌱",
        avatar: "https://i.pravatar.cc/150?img=22",
        lastMessage: "Linda: Spring planting tips",
        time: "Mar 15",
        unread: 2,
        online: false,
        messages: [
            { text: "When should I start my tomato seeds?", time: "Mar 12, 7:00 AM", sent: true },
            { text: "Mid-March is perfect! 6-8 weeks before last frost", time: "Mar 12, 8:00 AM", sent: false, sender: "Linda" },
            {
                text: "Spring planting tips - comprehensive guide",
                time: "Mar 15, 9:00 AM",
                sent: false,
                sender: "Linda",
                attachment: { type: 'link', title: "Urban Gardening Guide - Spring 2024", subtitle: "Complete planting calendar" }
            },
            {
                text: "My balcony garden setup!",
                time: "Mar 15, 10:00 AM",
                sent: false,
                sender: "Tom",
                attachment: { type: 'image', url: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=400', title: 'Garden_Setup.jpg' }
            }
        ]
    },
    {
        id: 'yoga',
        name: "Yoga & Mindfulness 🧘",
        avatar: "https://i.pravatar.cc/150?img=47",
        lastMessage: "Meditation class tomorrow 7 AM",
        time: "Today",
        unread: 1,
        online: true,
        messages: [
            { text: "Who's joining the sunrise yoga session?", time: "Mar 28, 8:00 PM", sent: false, sender: "Instructor Maya" },
            { text: "I'll be there!", time: "Mar 28, 8:15 PM", sent: true },
            {
                text: "Meditation class tomorrow 7 AM at Central Park",
                time: "Mar 29, 6:00 AM",
                sent: false,
                sender: "Instructor Maya",
                attachment: { type: 'location', title: "Sheep Meadow, Central Park", subtitle: "Central Park West & W 69th St" }
            }
        ]
    },
    {
        id: 'veterinary',
        name: "Dr. Paws Veterinary",
        avatar: "https://ui-avatars.com/api/?name=VP&background=4CAF50&color=fff",
        lastMessage: "Vaccination reminder for Max",
        time: "Mar 14",
        unread: 0,
        online: false,
        messages: [
            { text: "Hi! Max's annual checkup went great. He's healthy!", time: "Mar 10, 3:00 PM", sent: false },
            {
                text: "Vaccination reminder for Max - rabies booster due next month",
                time: "Mar 14, 10:00 AM",
                sent: false,
                attachment: { type: 'event', title: "Max - Vaccination Appointment", subtitle: "April 15 • 2:00 PM" }
            },
            {
                text: "Here are his medical records from today's visit", time: "Mar 14, 10:05 AM", sent: false,
                attachment: { type: 'document', title: "Max Veterinary Records - March 2024", subtitle: "Checkup_Report.pdf", icon: "🐕" }
            }
        ]
    },
    {
        id: 'music',
        name: "Music Lovers 🎵",
        avatar: "https://i.pravatar.cc/150?img=50",
        lastMessage: "Tickets secured!!",
        time: "Mar 19",
        unread: 0,
        messages: [
            {
                text: "Beyoncé concert tickets secured!",
                time: "Mar 19, 1:00 PM",
                sent: false,
                sender: "Admin",
                attachment: { type: 'payment', title: "Concert Tickets", subtitle: "$180.00 • Paid via PayPal", icon: "🎟️" }
            }
        ]
    },
    {
        id: 'bills',
        name: "Bills Reminder",
        avatar: "https://ui-avatars.com/api/?name=Bill&background=F44336&color=fff",
        lastMessage: "Internet Bill Due",
        time: "Mar 15",
        unread: 0,
        messages: [
            {
                text: "New Bill Available",
                time: "Mar 15, 8:00 AM",
                sent: false,
                sender: "Verizon",
                attachment: { type: 'payment', title: "Internet Bill", subtitle: "$79.99 • Verizon Fios", icon: "📡" }
            }
        ]
    },
    {
        id: 'movie',
        name: "Movie Lovers",
        avatar: "https://i.pravatar.cc/150?img=55",
        lastMessage: "Anyone watching Dune?",
        time: "Mar 20",
        unread: 0,
        messages: [
            {
                text: "Mind-blowing visuals! See it in IMAX if you can.",
                time: "Mar 20, 9:00 PM",
                sent: false,
                sender: "Cinephile",
                attachment: { type: 'link', title: "Dune: Part Two", subtitle: "Sci-Fi Movie" }
            }
        ]
    },
    {
        id: 'sarah',
        name: "Sarah Johnson",
        avatar: "https://i.pravatar.cc/150?img=1",
        lastMessage: "This truffle pasta is AMAZING! 🍝✨",
        time: "Mar 22",
        unread: 0,
        online: true,
        messages: [
            {
                text: "Couldn't put it down! Perfect if you liked The Martian",
                time: "Mar 15, 4:00 PM",
                sent: false,
                attachment: { type: 'link', title: "Project Hail Mary", subtitle: "Book by Andy Weir" }
            },
            {
                text: "This truffle pasta is AMAZING! 🍝✨",
                time: "Mar 22, 8:00 PM",
                sent: false,
                attachment: { type: 'image', url: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400', title: 'Food.jpg' }
            }
        ]
    },
    {
        id: 'dev',
        name: "Web Developers",
        avatar: "https://ui-avatars.com/api/?name=Dev&background=2196F3&color=fff",
        lastMessage: "New React tutorial",
        time: "Mar 18",
        unread: 0,
        messages: [
            {
                text: "Check out this React Hooks Tutorial",
                time: "Mar 18, 10:00 AM",
                sent: false,
                sender: "Dan",
                attachment: { type: 'link', title: "React Hooks Tutorial", subtitle: "Video • 45 min" }
            }
        ]
    },
    {
        id: 'spanish',
        name: "Spanish Learners",
        avatar: "https://ui-avatars.com/api/?name=ES&background=FFC107&color=fff",
        lastMessage: "Practice file attached",
        time: "Mar 14",
        unread: 0,
        messages: [
            {
                text: "Conversation practice for this week",
                time: "Mar 14, 5:00 PM",
                sent: false,
                attachment: { type: 'document', title: "Spanish Conversation Practice", subtitle: "Audio File • 30 min", icon: "🎵" }
            }
        ]
    }
];

// State Management
let currentChat = null;
let emojiPickerVisible = false;

// DOM Elements
const chatList = document.getElementById('chatList');
const welcomeScreen = document.getElementById('welcomeScreen');
const activeChat = document.getElementById('activeChat');
const activeChatAvatar = document.getElementById('activeChatAvatar');
const activeChatName = document.getElementById('activeChatName');
const activeChatStatus = document.getElementById('activeChatStatus');
const messagesContainer = document.getElementById('messagesContainer');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const emojiBtn = document.getElementById('emojiBtn');
const emojiPicker = document.getElementById('emojiPicker');
const searchInput = document.getElementById('searchInput');

// Initialize App
function init() {
    renderChatList(mockChats);
    setupEventListeners();
}

// Render Chat List
function renderChatList(chats) {
    chatList.innerHTML = '';
    chats.forEach(chat => {
        const chatItem = createChatItem(chat);
        chatList.appendChild(chatItem);
    });
}

// Create Chat Item
function createChatItem(chat) {
    const div = document.createElement('div');
    div.className = `chat-item ${chat.unread > 0 ? 'unread' : ''}`;
    div.dataset.id = chat.id;

    div.innerHTML = `
        <img src="${chat.avatar}" alt="${chat.name}" class="avatar">
        <div class="chat-info">
            <div class="chat-header-row">
                <h3 class="chat-name">${chat.name}</h3>
                <span class="chat-time">${chat.time}</span>
            </div>
            <div class="chat-preview">
                ${chat.typing ?
            '<span class="typing-indicator">typing</span>' :
            `<p class="chat-last-message">${chat.lastMessage}</p>`
        }
                ${chat.unread > 0 ? `<span class="unread-badge">${chat.unread}</span>` : ''}
            </div>
        </div>
    `;

    div.addEventListener('click', () => openChat(chat));
    return div;
}

// Open Chat
function openChat(chat) {
    currentChat = chat;

    // Update UI
    document.querySelectorAll('.chat-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-id="${chat.id}"]`).classList.add('active');

    // Show chat area, Hide Memory
    welcomeScreen.style.display = 'none';
    activeChat.style.display = 'flex';

    // Mobile responsiveness: Show chat area and hide sidebar
    document.querySelector('.app-container').classList.add('mobile-chat-active');

    // Ensure Memory views are hidden
    if (typeof memoryTab !== 'undefined') memoryTab.style.display = 'none';
    if (typeof collectionDetail !== 'undefined') collectionDetail.style.display = 'none';
    if (typeof assistantChat !== 'undefined') assistantChat.style.display = 'none';
    if (typeof memoryState !== 'undefined') memoryState.currentView = 'chats';

    // Update Sidebar Nav - Commented out to preserve tab context
    // When opening a chat from Memory tab, we don't want to switch the active tab indicator
    // document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    // document.querySelector('[data-tab="chats"]')?.classList.add('active');

    // Update header
    activeChatAvatar.src = chat.avatar;
    activeChatName.textContent = chat.name;
    activeChatStatus.textContent = chat.online ? 'online' : 'last seen recently';
    activeChatStatus.classList.toggle('online', chat.online);

    // Render messages
    renderMessages(chat.messages);

    // Clear unread badge
    const chatItem = document.querySelector(`[data-id="${chat.id}"]`);
    const badge = chatItem.querySelector('.unread-badge');
    if (badge) badge.remove();
    chatItem.classList.remove('unread');

    // Focus input
    messageInput.focus();
}

// Render Messages
function renderMessages(messages) {
    messagesContainer.innerHTML = '';

    // Add date divider
    const dateDivider = document.createElement('div');
    dateDivider.className = 'date-divider';
    dateDivider.innerHTML = '<span class="date-badge">Today</span>';
    messagesContainer.appendChild(dateDivider);

    // Add messages
    messages.forEach(msg => {
        const messageDiv = createMessage(msg);
        messagesContainer.appendChild(messageDiv);
    });

    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Create Message
function createMessage(msg) {
    const div = document.createElement('div');
    div.className = `message ${msg.sent ? 'message-out' : 'message-in'}`;

    let attachmentHTML = '';
    if (msg.attachment) {
        attachmentHTML = renderAttachment(msg.attachment);
    }

    div.innerHTML = `
        ${attachmentHTML}
        ${msg.text ? `<p class="message-text">${msg.text}</p>` : ''}
        <div class="message-time">
            ${msg.time}
            ${msg.sent ? `
                <svg class="message-status" viewBox="0 0 16 15">
                    <path fill="currentColor" d="M15.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L8.666 9.879a.32.32 0 0 1-.484.033l-.358-.325a.319.319 0 0 0-.484.032l-.378.483a.418.418 0 0 0 .036.541l1.32 1.266c.143.14.361.125.484-.033l6.272-8.048a.366.366 0 0 0-.064-.512zm-4.1 0l-.478-.372a.365.365 0 0 0-.51.063L4.566 9.879a.32.32 0 0 1-.484.033L1.891 7.769a.366.366 0 0 0-.515.006l-.423.433a.364.364 0 0 0 .006.514l3.258 3.185c.143.14.361.125.484-.033l6.272-8.048a.365.365 0 0 0-.063-.51z"></path>
                </svg>
            ` : ''}
        </div>
    `;

    return div;
}

// Render Attachment Helper
function renderAttachment(att) {
    if (att.type === 'image') {
        return `<div class="message-attachment image-attachment">
            <img src="${att.url}" alt="${att.title || 'Image'}" loading="lazy">
        </div>`;
    }

    let icon = att.icon;
    if (!icon) {
        switch (att.type) {
            case 'location': icon = '📍'; break;
            case 'document': icon = '📄'; break;
            case 'payment': icon = '💰'; break;
            case 'link': icon = '🔗'; break;
            case 'event': icon = '📅'; break;
            case 'contact': icon = '👤'; break;
            default: icon = '📎';
        }
    }

    return `<div class="message-attachment generic-attachment">
        <div class="attachment-icon">${icon}</div>
        <div class="attachment-info">
            <span class="attachment-title">${att.title}</span>
            <span class="attachment-subtitle">${att.subtitle || ''}</span>
        </div>
    </div>`;
}

// Send Message
function sendMessage() {
    const text = messageInput.value.trim();
    if (!text || !currentChat) return;

    const newMessage = {
        text: text,
        time: new Date().toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        }),
        sent: true
    };

    // Add to current chat
    currentChat.messages.push(newMessage);

    // Update UI
    const messageDiv = createMessage(newMessage);
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Update chat list preview
    const chatInList = mockChats.find(c => c.id === currentChat.id);
    chatInList.lastMessage = `You: ${text}`;
    chatInList.time = 'Just now';

    // Re-render chat list
    renderChatList(mockChats);
    document.querySelector(`[data-id="${currentChat.id}"]`).classList.add('active');

    // Clear input
    messageInput.value = '';

    // Simulate reply (optional)
    setTimeout(() => simulateReply(), 2000 + Math.random() * 2000);
}

// Simulate Reply
function simulateReply() {
    if (!currentChat) return;

    const replies = [
        "That's interesting! Tell me more 🤔",
        "Absolutely agree with you!",
        "Sounds good to me 👍",
        "Let me think about that...",
        "Great idea! Let's do it!",
        "I'm not sure about that 😅",
        "Perfect timing! I was just thinking about that"
    ];

    const replyMessage = {
        text: replies[Math.floor(Math.random() * replies.length)],
        time: new Date().toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        }),
        sent: false
    };

    currentChat.messages.push(replyMessage);

    const messageDiv = createMessage(replyMessage);
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Toggle Emoji Picker
function toggleEmojiPicker() {
    emojiPickerVisible = !emojiPickerVisible;
    emojiPicker.style.display = emojiPickerVisible ? 'block' : 'none';
}

// Search Chats
function searchChats(query) {
    const filtered = mockChats.filter(chat =>
        chat.name.toLowerCase().includes(query.toLowerCase()) ||
        chat.lastMessage.toLowerCase().includes(query.toLowerCase())
    );
    renderChatList(filtered);

    // Restore active state
    if (currentChat) {
        const activeChatItem = document.querySelector(`[data-id="${currentChat.id}"]`);
        if (activeChatItem) {
            activeChatItem.classList.add('active');
        }
    }
}

// Event Listeners
function setupEventListeners() {
    // Send message
    sendBtn.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Emoji picker
    emojiBtn.addEventListener('click', toggleEmojiPicker);

    // Insert emoji
    document.querySelectorAll('.emoji').forEach(emoji => {
        emoji.addEventListener('click', () => {
            messageInput.value += emoji.textContent;
            messageInput.focus();
            toggleEmojiPicker();
        });
    });

    // Close emoji picker when clicking outside
    document.addEventListener('click', (e) => {
        if (!emojiPicker.contains(e.target) && e.target !== emojiBtn) {
            emojiPickerVisible = false;
            emojiPicker.style.display = 'none';
        }
    });

    // Search
    searchInput.addEventListener('input', (e) => {
        searchChats(e.target.value);
    });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);

// ==========================================
// WHATSAPP MEMORY - INTEGRATED FUNCTIONALITY
// ==========================================

// Load Memory Data
const memoryData = {
    collections: [
        {
            id: 'places',
            name: 'Places & Addresses',
            icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>',
            count: 23,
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
                }
            ]
        },
        {
            id: 'recipes',
            name: 'Recipes & Food',
            icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/></svg>',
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
            icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>',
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
            icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M22 16V4c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2zm-11-4l2.03 2.71L16 11l4 5H8l3-4zM2 6v14c0 1.1.9 2 2 2h14v-2H4V6H2z"/></svg>',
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
            icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/></svg>',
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
            icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/></svg>',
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
            icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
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
            icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/></svg>',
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
            icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>',
            count: 128,
            color: '#A8E6CF',
            description: 'Articles, websites, and shared links',
            items: [
                {
                    id: 1,
                    title: 'The Future of AI in Healthcare',
                    url: 'techcrunch.com/ai-healthcare-2024',
                    from: 'Tech News',
                    chat: 'Tech Enthusiasts 💻',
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
                    chat: 'Coffee Lovers ☕',
                    date: 'March 19, 2024',
                    category: 'Guide',
                    saved: false
                },
                {
                    id: 3,
                    title: 'GitHub - Awesome React Resources',
                    url: 'github.com/awesome-react',
                    from: 'Dev Community',
                    chat: 'Tech Enthusiasts 💻',
                    date: 'March 17, 2024',
                    category: 'Repository',
                    stars: '45.2k'
                },
                {
                    id: 4,
                    title: 'Urban Gardening Guide - Spring 2024',
                    url: 'gardeningknow how.com/spring-planting',
                    from: 'Linda',
                    chat: 'Urban Gardening 🌱',
                    date: 'March 15, 2024',
                    category: 'Guide',
                    readTime: '12 min read'
                },
                {
                    id: 5,
                    title: 'Project Hail Mary by Andy Weir',
                    url: 'amazon.com/project-hail-mary',
                    from: 'Sarah',
                    chat: 'Book Club 📚',
                    date: 'March 26, 2024',
                    category: 'Book',
                    rating: '4.8/5'
                },
                {
                    id: 6,
                    title: 'iPhone 15 Pro Complete Review',
                    url: 'techcrunch.com/iphone-15-pro-review',
                    from: 'David',
                    chat: 'Tech Enthusiasts 💻',
                    date: 'March 25, 2024',
                    category: 'Review',
                    readTime: '15 min read',
                    saved: true
                },
                {
                    id: 7,
                    title: 'Blue Bottle Coffee Locations',
                    url: 'bluebottlecoffee.com/locations',
                    from: 'Jessica',
                    chat: 'Coffee Lovers ☕',
                    date: 'March 18, 2024',
                    category: 'Website'
                },
                {
                    id: 8,
                    title: 'Spicy Tuna Poke Bowl Recipe',
                    url: 'foodnetwork.com/poke-bowl',
                    from: 'Chef Ramsey',
                    chat: 'Cooking Class',
                    date: 'March 1, 2024',
                    category: 'Recipe',
                    difficulty: 'Easy'
                },
                {
                    id: 9,
                    title: 'Honda Civic 2020 - Consumer Reports',
                    url: 'consumerreports.org/honda-civic-2020',
                    from: 'Mike',
                    chat: "Mike's Auto Sales",
                    date: 'March 12, 2024',
                    category: 'Review',
                    rating: '4.5/5'
                },
                {
                    id: 10,
                    title: 'Central Park Meditation Spots',
                    url: 'nycparks.org/meditation-spots',
                    from: 'Instructor Maya',
                    chat: 'Yoga & Mindfulness 🧘',
                    date: 'March 28, 2024',
                    category: 'Guide'
                },
                {
                    id: 11,
                    title: 'Photography Tips for Golden Hour',
                    url: 'photographylife.com/golden-hour',
                    from: 'Alex',
                    chat: 'Photography Club 📷',
                    date: 'March 26, 2024',
                    category: 'Tutorial',
                    readTime: '10 min read'
                },
                {
                    id: 12,
                    title: 'The Midnight Library - Book Discussion',
                    url: 'goodreads.com/midnight-library',
                    from: 'Emma',
                    chat: 'Book Club 📚',
                    date: 'March 26, 2024',
                    category: 'Discussion',
                    rating: '4.7/5'
                },
                {
                    id: 13,
                    title: 'Coffee Roastery Tour NYC',
                    url: 'eventbrite.com/coffee-roastery-tour',
                    from: 'Tom',
                    chat: 'Coffee Lovers ☕',
                    date: 'March 20, 2024',
                    category: 'Event',
                    price: '$20/person'
                },
                {
                    id: 14,
                    title: 'Calculus Study Resources',
                    url: 'khanacademy.org/calculus',
                    from: 'Sarah',
                    chat: 'Sarah - Math Tutor',
                    date: 'March 27, 2024',
                    category: 'Educational'
                },
                {
                    id: 15,
                    title: 'Best Workout Apps 2024',
                    url: 'healthline.com/workout-apps',
                    from: 'Coach',
                    chat: 'Fitness Group 💪',
                    date: 'March 8, 2024',
                    category: 'Article',
                    readTime: '6 min read'
                },
                {
                    id: 16,
                    title: 'Ethiopian Coffee Guide',
                    url: 'perfectdailygrind.com/ethiopian-coffee',
                    from: 'Tom',
                    chat: 'Coffee Lovers ☕',
                    date: 'March 20, 2024',
                    category: 'Guide',
                    readTime: '8 min read'
                },
                {
                    id: 17,
                    title: 'MacBook Pro M3 Benchmark Results',
                    url: 'anandtech.com/m3-benchmarks',
                    from: 'David',
                    chat: 'Tech Enthusiasts 💻',
                    date: 'March 24, 2024',
                    category: 'Analysis'
                },
                {
                    id: 18,
                    title: 'Brooklyn Bridge Photography Spots',
                    url: 'flytographer.com/brooklyn-bridge',
                    from: 'Maria',
                    chat: 'Photography Club 📷',
                    date: 'March 26, 2024',
                    category: 'Guide'
                }
            ]
        },
        {
            id: 'saved',
            name: 'Saved Items',
            icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>',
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
            icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"/></svg>',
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
    ],
    suggestions: [
        "Show me the receipt for Netflix Subscription",
        "What is the wifi password for office?",
        "Details for Ramen Takumi restaurant",
        "Show photos from Sarah",
        "Find my electricity bill",
        "Show machine learning lecture notes"
    ]
};

// Memory State
const memoryState = {
    currentView: 'chats',
    currentCollection: null
};

// Memory DOM Elements (declared after DOM load)
let memoryTab, collectionsGrid, collectionDetail, collectionContent, collectionTitle, collectionCount;
let assistantChat, assistantMessages, assistantInput, assistantSend, assistantSuggestions;
let filterChips;

// Initialize Memory (call after DOM ready)
function initializeMemory() {
    // Get DOM elements
    memoryTab = document.getElementById('memoryTab');
    collectionsGrid = document.getElementById('collectionsGrid');
    collectionDetail = document.getElementById('collectionDetail');
    collectionContent = document.getElementById('collectionContent');
    collectionTitle = document.getElementById('collectionTitle');
    collectionCount = document.getElementById('collectionCount');
    assistantChat = document.getElementById('assistantChat');
    assistantMessages = document.getElementById('assistantMessages');
    assistantInput = document.getElementById('assistantInput');
    assistantSend = document.getElementById('assistantSend');
    assistantSuggestions = document.getElementById('assistantSuggestions');
    filterChips = document.getElementById('filterChips');

    renderCollections();
    renderAssistantSuggestions();
    renderFilterChips(); // Add this line
    setupMemoryEventListeners();
}

// Render Collections
function renderCollections() {
    if (!collectionsGrid) return;

    collectionsGrid.innerHTML = memoryData.collections.map(collection => `
        <div class="collection-item" data-collection-id="${collection.id}">
            <div class="collection-icon-wrapper" style="background-color: ${collection.color}20; color: ${collection.color}">
                <span class="collection-icon">${collection.icon}</span>
            </div>
            <div class="collection-info">
                <h3 class="collection-title">${collection.name}</h3>
                <p class="collection-description">${collection.description}</p>
            </div>
            <div class="collection-meta">
                <span class="collection-count">${collection.count}</span>
            </div>
        </div>
    `).join('');
}

// Render Assistant Suggestions
function renderAssistantSuggestions() {
    if (!assistantSuggestions) return;

    assistantSuggestions.innerHTML = memoryData.suggestions.map(suggestion => `
        <button class="suggestion-btn" data-suggestion="${suggestion}">
            ${suggestion}
        </button>
    `).join('');
}

// Open Collection Detail
function openCollection(collectionId) {
    const collection = memoryData.collections.find(c => c.id === collectionId);
    if (!collection) return;

    memoryState.currentCollection = collection;
    collectionTitle.textContent = collection.name;
    collectionCount.textContent = `${collection.count} items`;

    // Render items (simplified - just showing titles)
    collectionContent.innerHTML = collection.items.map(item => renderCollectionItem(item, collection.id)).join('');

    // Show detail view
    memoryTab.style.display = 'none';
    collectionDetail.style.display = 'flex';
}

// View in Source Chat - Navigate to chat from memory item
function viewInSourceChat(chatName) {
    // Find the chat by name
    const chat = mockChats.find(c => c.name === chatName);
    if (!chat) {
        console.warn('Chat not found:', chatName);
        return;
    }

    // Close memory views
    collectionDetail.style.display = 'none';
    memoryTab.style.display = 'none';
    assistantChat.style.display = 'none';

    // Hide Memory in mobile view (show Chats)
    document.querySelector('.app-container').classList.remove('mobile-chat-active');

    // Switch to Chats tab
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    document.querySelector('[data-tab="chats"]')?.classList.add('active');

    // Open the chat
    openChat(chat);

    // On mobile, show the chat view
    document.querySelector('.app-container').classList.add('mobile-chat-active');
}

// Render Collection Item
function renderCollectionItem(item, collectionType) {
    const baseHTML = `
        <div class="item-card">
            <div class="item-header">
                <div>
                    <h4 class="item-title">${item.title || item.category || 'Item'}</h4>
                    <p class="item-meta">From ${item.from} • ${item.date}</p>
                </div>
            </div>
            <div class="item-content">
                ${item.address ? `<p><strong>${item.address}</strong></p>` : ''}
                ${item.context ? `<p style="font-style: italic; margin-top: 8px;">"${item.context}"</p>` : ''}
                ${item.amount ? `<p style="font-size: 18px; font-weight: 600; color: #25D366; margin-top: 8px;">${item.amount}</p>` : ''}
                ${item.caption ? `<p style="font-style: italic;">"${item.caption}"</p>` : ''}
                ${item.preview ? `<img src="${item.preview}" alt="${item.caption || 'Photo'}" style="width: 100%; border-radius: 8px; margin: 12px 0;">` : ''}
                ${item.url ? `<p><a href="${item.url}" target="_blank" style="color: #0088cc;">${item.url}</a></p>` : ''}
            </div>
            <div class="item-actions">
                <button class="action-btn action-btn-primary view-in-chat-btn" data-chat="${item.chat || item.from}" onclick="viewInSourceChat('${item.chat || item.from}')">View in Chat</button>
                <button class="action-btn">Save</button>
            </div>
        </div>
    `;
    return baseHTML;
}

// Send Assistant Message
function sendAssistantMessage(message) {
    if (!message.trim()) return;

    // Add user message
    addMessageBubble(message, 'user');
    assistantInput.value = '';

    // Simulate AI response
    setTimeout(() => {
        const response = generateAssistantResponse(message);
        addMessageBubble(response, 'assistant');
    }, 1000);
}

// Add Message Bubble
function addMessageBubble(content, type) {
    const bubble = document.createElement('div');
    bubble.className = `message-bubble ${type}`;

    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';

    // Always use innerHTML for assistant responses since they may contain formatted HTML
    if (type === 'assistant') {
        messageContent.innerHTML = content;
    } else if (typeof content === 'string') {
        messageContent.textContent = content;
    } else {
        messageContent.innerHTML = content;
    }

    bubble.appendChild(messageContent);
    assistantMessages.appendChild(bubble);
    assistantMessages.scrollTop = assistantMessages.scrollHeight;
}

// Generate Assistant Response (Eva's AI)
function generateAssistantResponse(query) {
    const lowerQuery = query.toLowerCase();

    // 1. Search Last Message from Person (Chat History) - PRIORITY for "say/last"
    if (lowerQuery.includes('last') && (lowerQuery.includes('say') || lowerQuery.includes('said') || lowerQuery.includes('message') || lowerQuery.includes('text'))) {
        const commonNames = ['mom', 'dad', 'john', 'sarah', 'mike', 'alex', 'emma', 'david', 'linda', 'tom'];
        const person = commonNames.find(name => lowerQuery.includes(name));

        if (person) {
            let targetChat = mockChats.find(c => c.name.toLowerCase().includes(person));
            let targetMsg = null;

            if (targetChat && targetChat.messages.length > 0) {
                targetMsg = targetChat.messages[targetChat.messages.length - 1];
            } else {
                // Search for message from sender across all chats
                for (const c of mockChats) {
                    // Search messages in reverse for latest
                    for (let i = c.messages.length - 1; i >= 0; i--) {
                        if (c.messages[i].sender && c.messages[i].sender.toLowerCase().includes(person)) {
                            targetChat = c;
                            targetMsg = c.messages[i];
                            break;
                        }
                    }
                    if (targetMsg) break;
                }
            }

            if (targetChat && targetMsg) {
                return `<strong>Last message from ${targetMsg.sender || targetChat.name}:</strong><br>
💬 "${targetMsg.text}"<br>
<span style="font-size: 13px; color: #54656f;">${targetMsg.time}</span><br><br>
<div style="margin-top: 12px;">
    <button class="action-btn action-btn-primary" style="font-size: 12px;" onclick="viewInSourceChat('${targetChat.name}')">View in Chat</button>
</div>`;
            }
        }
    }

    // 2. Search Specific Items in Memory Data
    const memoryMatches = [];
    const contextCollection = memoryState.searchContext ? memoryState.searchContext.collection : null;
    const collectionsToSearch = contextCollection ? [contextCollection] : memoryData.collections;

    collectionsToSearch.forEach(collection => {
        collection.items.forEach(item => {
            let score = 0;
            const title = (item.title || item.type || '').toLowerCase();
            const from = (item.from || '').toLowerCase();
            const note = (item.note || item.content || item.caption || '').toLowerCase();
            const rawItem = JSON.stringify(item).toLowerCase();

            // Exact phrase matching
            if (title.includes(lowerQuery)) score += 50;
            if (rawItem.includes(lowerQuery)) score += 20;

            // Semantic/Keyword matching
            const words = lowerQuery.split(/\s+/).filter(w => w.length > 2 && !['show', 'me', 'the', 'find', 'get', 'details', 'for'].includes(w));
            words.forEach(word => {
                if (title.includes(word)) score += 15;
                if (from.includes(word)) score += 10;
                if (note.includes(word)) score += 5;
            });

            if (score > 15) { // Threshold
                memoryMatches.push({ item, collection, score });
            }
        });
    });

    // Sort by relevance score
    memoryMatches.sort((a, b) => b.score - a.score);

    // If we have a good match, show it immediately
    if (memoryMatches.length > 0) {
        const topMatch = memoryMatches[0];
        const itemHTML = renderCollectionItem(topMatch.item, topMatch.collection.id);

        // Custom wrapper for chat display
        let response = `<strong>Found: "${topMatch.item.title || topMatch.item.category}"</strong><br>`;
        response += `<span style="font-size: 13px; color: #54656f;">From ${topMatch.item.from} in ${topMatch.collection.name}</span><br><br>`;

        // Adjust class for chat layout compatibility
        const chatCardHTML = itemHTML.replace('item-card', 'item-card chat-result-card');
        response += `<div style="background: rgba(0,0,0,0.02); border-radius: 8px; border: 1px solid rgba(0,0,0,0.06); margin-top: 4px;">${chatCardHTML}</div>`;

        if (memoryMatches.length > 1) {
            response += `<br><div style="font-size: 12px; color: #54656f; margin-top: 4px;">Found ${memoryMatches.length - 1} more result(s). <a href="#" style="color: #0088cc; text-decoration: none;" onclick="openCollection('${topMatch.collection.id}')">View all in ${topMatch.collection.name}</a></div>`;
        }
        return response;
    }

    // Contextual pattern matching - understand intent
    const patterns = {
        // "Where was that X [person] recommended/mentioned/sent"
        personRecommendation: /(?:where|what).*(?:that|the).*(?:place|restaurant|spot|cafe|shop).*(?:from|by|recommended|mentioned|sent|shared).*(john|mom|sarah|mike|alex|emma|david|maria|linda|tom|jessica|coach|instructor)/i,

        // "When is my X appointment/meeting"
        appointment: /(?:when|what time).*(?:my|the).*(?:appointment|meeting|checkup|session|class)/i,

        // "Show me the X [person] sent"
        personSent: /(?:show|find|get).*(?:the|that).*(?:recipe|document|file|link|photo).*(?:from|by|sent|shared).*(mom|john|sarah|mike|alex|emma)/i,

        // "What's that X [person] liked/mentioned"
        personLiked: /(?:what|which).*(?:that|the).*(?:place|spot|shop|restaurant).*(?:liked|mentioned|recommended).*(sarah|john|mike|emma|alex)/i,
    };

    // Check for contextual patterns first
    if (patterns.personRecommendation.test(query)) {
        const personMatch = query.match(patterns.personRecommendation);
        const person = personMatch ? personMatch[personMatch.length - 1] : '';

        // Search for location recommendations from that person
        for (const chat of mockChats) {
            if (chat.name.toLowerCase().includes(person.toLowerCase())) {
                for (const msg of chat.messages) {
                    if (msg.attachment && msg.attachment.type === 'location') {
                        return `<strong>Found: "${msg.attachment.title}"</strong><br>
📍 ${msg.attachment.subtitle}<br>
From ${person.charAt(0).toUpperCase() + person.slice(1)} in ${chat.name}<br>
💬 "${msg.text}"<br><br>
<div style="margin-top: 12px;">
    <button class="action-btn action-btn-primary" style="font-size: 12px;" onclick="viewInSourceChat('${chat.name}')">View in Chat</button>
</div>`;
                    }
                }
            }
        }
    }

    if (patterns.appointment.test(query)) {
        // Search for appointments, meetings, events
        for (const chat of mockChats) {
            for (const msg of chat.messages) {
                if (msg.attachment && (msg.attachment.type === 'event' || msg.text.toLowerCase().includes('appointment'))) {
                    return `<strong>Found: Appointment in ${chat.name}</strong><br>
📅 ${msg.attachment ? msg.attachment.title : msg.text}<br>
${msg.attachment ? msg.attachment.subtitle : ''}<br><br>
<div style="margin-top: 12px;">
    <button class="action-btn action-btn-primary" style="font-size: 12px;" onclick="viewInSourceChat('${chat.name}')">View in Chat</button>
</div>`;
                }
            }
        }
    }

    if (patterns.personSent.test(query)) {
        const personMatch = query.match(patterns.personSent);
        const person = personMatch ? personMatch[personMatch.length - 1] : '';

        // Search for content from that person
        for (const chat of mockChats) {
            if (chat.name.toLowerCase().includes(person.toLowerCase())) {
                for (const msg of chat.messages) {
                    if (msg.attachment && (msg.attachment.type === 'document' || msg.attachment.type === 'image' || msg.attachment.type === 'link')) {
                        return `<strong>Found: "${msg.attachment.title}"</strong><br>
From ${person.charAt(0).toUpperCase() + person.slice(1)} in ${chat.name}<br>
📎 ${msg.attachment.subtitle || msg.text}<br><br>
<div style="margin-top: 12px;">
    <button class="action-btn action-btn-primary" style="font-size: 12px;" onclick="viewInSourceChat('${chat.name}')">View in Chat</button>
</div>`;
                    }
                }
            }
        }
    }

    // Fallback to keyword search
    let foundItems = [];

    // Search messages
    mockChats.forEach(chat => {
        chat.messages.forEach(msg => {
            if (msg.text && msg.text.toLowerCase().includes(lowerQuery)) {
                foundItems.push({
                    type: 'message',
                    chat: chat.name,
                    text: msg.text,
                    from: msg.sender || chat.name,
                    time: msg.time
                });
            }
            // Search attachments
            if (msg.attachment) {
                const att = msg.attachment;
                if (att.title && att.title.toLowerCase().includes(lowerQuery)) {
                    foundItems.push({
                        type: att.type,
                        chat: chat.name,
                        title: att.title,
                        subtitle: att.subtitle,
                        from: msg.sender || chat.name
                    });
                }
            }
        });
    });

    // If found specific results, show them
    if (foundItems.length > 0) {
        const firstItem = foundItems[0];

        if (firstItem.type === 'location') {
            return `<strong>Found: "${firstItem.title}"</strong><br>
📍 ${firstItem.subtitle}<br>
From ${firstItem.from} in ${firstItem.chat}<br><br>
<div style="margin-top: 12px;">
    <button class="action-btn action-btn-primary" style="font-size: 12px;" onclick="viewInSourceChat('${firstItem.chat}')">View in Chat</button>
</div>`;
        }

        if (firstItem.type === 'document') {
            return `<strong>Found: "${firstItem.title}"</strong><br>
📄 ${firstItem.subtitle}<br>
From ${firstItem.from} in ${firstItem.chat}<br><br>
<div style="margin-top: 12px;">
    <button class="action-btn action-btn-primary" style="font-size: 12px;" onclick="viewInSourceChat('${firstItem.chat}')">View in Chat</button>
</div>`;
        }

        if (firstItem.type === 'link') {
            return `<strong>Found: "${firstItem.title}"</strong><br>
🔗 ${firstItem.subtitle}<br>
From ${firstItem.from} in ${firstItem.chat}<br><br>
<div style="margin-top: 12px;">
    <button class="action-btn action-btn-primary" style="font-size: 12px;" onclick="viewInSourceChat('${firstItem.chat}')">View in Chat</button>
</div>`;
        }

        if (firstItem.type === 'message') {
            return `<strong>Found in ${firstItem.chat}:</strong><br>
💬 "${firstItem.text}"<br>
From ${firstItem.from} • ${firstItem.time}<br><br>
<div style="margin-top: 12px;">
   <button class="action-btn action-btn-primary" style="font-size: 12px;" onclick="viewInSourceChat('${firstItem.chat}')">View in Chat</button>
</div>`;
        }
    }

    // Fallback responses for common terms
    if (lowerQuery.includes('restaurant') || lowerQuery.includes('food') || lowerQuery.includes('eat')) {
        return `🍝 I found ${foundItems.length || 'several'} food-related items! Try searching in the "Recipes & Food" collection for more specific results.`;
    }

    if (lowerQuery.includes('bill') || lowerQuery.includes('payment') || lowerQuery.includes('receipt')) {
        return `💰 I found ${foundItems.length || 'some'} bills and receipts! Check the "Documents & Files" collection for all your financial documents.`;
    }

    if (lowerQuery.includes('photo') || lowerQuery.includes('picture') || lowerQuery.includes('image')) {
        return `📸 I found ${foundItems.length || 'many'} photos! Browse the "Photos & Videos" collection to see them all.`;
    }

    // Generic helpful response
    return `I searched for "${query}" but didn't find exact matches. Try:\n• Naming the person who sent it (like "from John")\n• Describing what it is (restaurant, bill, recipe)\n• Browsing collections manually`;
}

// Search Chats (Deep Search)
function searchChats(query) {
    const lowerQuery = query.toLowerCase();
    const filtered = mockChats.filter(chat => {
        // Search in Name
        if (chat.name.toLowerCase().includes(lowerQuery)) return true;

        // Search in Messages (Text and Attachments)
        return chat.messages.some(msg =>
            (msg.text && msg.text.toLowerCase().includes(lowerQuery)) ||
            (msg.attachment && msg.attachment.title && msg.attachment.title.toLowerCase().includes(lowerQuery))
        );
    });

    renderChatList(filtered);

    // Restore active state
    if (currentChat) {
        const activeChatItem = document.querySelector(`[data-id="${currentChat.id}"]`);
        if (activeChatItem) {
            activeChatItem.classList.add('active');
        }
    }
}

// Setup Memory Event Listeners
function setupMemoryEventListeners() {
    // Bottom nav click
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const tab = item.dataset.tab;

            // Update active state
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Show/hide appropriate views
            if (tab === 'chats') {
                memoryTab.style.display = 'none';
                collectionDetail.style.display = 'none';
                assistantChat.style.display = 'none';

                // Sidebar visibility handled by CSS
                // document.querySelector('.sidebar').style.display = 'flex';

                if (currentChat) {
                    activeChat.style.display = 'flex';
                    welcomeScreen.style.display = 'none';
                } else {
                    activeChat.style.display = 'none';
                    welcomeScreen.style.display = 'flex';
                }
                memoryState.currentView = 'chats';

                // Mobile: Sidebars are always shown when switching tabs
                document.querySelector('.app-container').classList.remove('mobile-chat-active');
            } else if (tab === 'memory') {
                // Sidebar visibility handled by CSS
                // document.querySelector('.sidebar').style.display = 'flex';

                welcomeScreen.style.display = 'none';
                activeChat.style.display = 'none';
                collectionDetail.style.display = 'none';
                assistantChat.style.display = 'none';
                memoryTab.style.display = 'block';
                memoryState.currentView = 'memory';

                // Mobile: Show chat area (which contains Memory) and hide sidebar
                document.querySelector('.app-container').classList.add('mobile-chat-active');
            } else {
                // For Status/Calls - just show placeholders
                memoryTab.style.display = 'none';
                welcomeScreen.style.display = 'flex';
                // Sidebar visibility handled by CSS
                // document.querySelector('.sidebar').style.display = 'flex'; // Ensure visible

                // Mobile: Sidebars are always shown when switching tabs
                document.querySelector('.app-container').classList.remove('mobile-chat-active');

                document.querySelector('.welcome-title').textContent = `${tab.charAt(0).toUpperCase() + tab.slice(1)} Coming Soon`;
            }
        });
    });

    // Collection card clicks
    if (collectionsGrid) {
        collectionsGrid.addEventListener('click', (e) => {
            const card = e.target.closest('.collection-item');
            if (card) {
                const collectionId = card.dataset.collectionId;
                openCollection(collectionId);
            }
        });
    }

    // Mobile Back Button (Chat to Sidebar)
    document.getElementById('chatBackBtn')?.addEventListener('click', () => {
        document.querySelector('.app-container').classList.remove('mobile-chat-active');
    });

    // Mobile Back Button (Memory to Sidebar)
    document.getElementById('memoryBackBtn')?.addEventListener('click', () => {
        // Trigger click on Chats tab to handle all view switching logic
        document.querySelector('[data-tab="chats"]')?.click();
    });

    // Back button (Memory Detail to Memory List)
    document.getElementById('backBtn')?.addEventListener('click', () => {
        collectionDetail.style.display = 'none';
        memoryTab.style.display = 'block';
    });

    // Assistant trigger
    document.getElementById('assistantTrigger')?.addEventListener('click', () => {
        memoryState.searchContext = null; // Clear any collection context
        memoryTab.style.display = 'none';
        assistantChat.style.display = 'flex';

        // Add Eva's greeting if this is the first time opening
        if (!assistantMessages.querySelector('.message-bubble')) {
            const greeting = `👋 Hi! I'm Eva, your personal chat assistant.\n\nI understand natural language, so just ask me like you'd ask a friend:\n\n💬 "Where was that restaurant John recommended?"\n🏥 "When is my doctor's appointment?"\n👩‍🍳 "Show me the recipe Mom sent"\n☕ "What's that coffee place Sarah mentioned?"\n📄 "Find my electricity bill"\n\nAll searches happen on your device—your privacy is protected.`;
            addMessageBubble(greeting, 'assistant');
        }
    });

    // Ask Eva from Collection - Context-aware
    document.getElementById('askEvaFromCollection')?.addEventListener('click', () => {
        const currentCollection = memoryState.currentCollection;
        if (!currentCollection) return;

        // Store collection context for Eva
        memoryState.searchContext = {
            collection: currentCollection,
            searchAll: false
        };

        // Hide collection, show Eva
        collectionDetail.style.display = 'none';
        assistantChat.style.display = 'flex';

        // Add context-aware greeting
        if (!assistantMessages.querySelector('.message-bubble') || assistantMessages.querySelectorAll('.message-bubble').length === 1) {
            const contextGreeting = `🔍 I'm ready to search in **${currentCollection.name}** (${currentCollection.count} items).\n\nAsk me anything, or I can search all of Vault if needed!\n\nExamples:\n• "Find the electricity bill"\n• "Show me links from March"\n• "Coffee recommendations"`;
            addMessageBubble(contextGreeting, 'assistant');
        }
    });

    // Floating Eva Button - Main Vault FAB
    document.getElementById('floatingEvaBtn')?.addEventListener('click', () => {
        memoryState.searchContext = null; // Clear any collection context
        memoryTab.style.display = 'none';
        assistantChat.style.display = 'flex';

        // Add Eva's greeting if this is the first time opening
        if (!assistantMessages.querySelector('.message-bubble')) {
            const greeting = `👋 Hi! I'm Eva, your personal chat assistant.\n\nI understand natural language, so just ask me like you'd ask a friend:\n\n💬 "Show me the receipt for Netflix Subscription"\n🔐 "What is the wifi password for office?"\n🍜 "Details for Ramen Takumi restaurant"\n📸 "Show photos from Sarah"\n📄 "Find my electricity bill"\n\nAll searches happen on your device—your privacy is protected.`;
            addMessageBubble(greeting, 'assistant');
        }
    });

    // Assistant back button
    document.getElementById('assistantBackBtn')?.addEventListener('click', () => {
        assistantChat.style.display = 'none';
        memoryTab.style.display = 'block';
    });

    // Assistant send
    assistantSend?.addEventListener('click', () => {
        sendAssistantMessage(assistantInput.value);
    });

    assistantInput?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendAssistantMessage(assistantInput.value);
        }
    });

    // Assistant suggestions
    assistantSuggestions?.addEventListener('click', (e) => {
        const btn = e.target.closest('.suggestion-btn');
        if (btn) {
            const suggestion = btn.dataset.suggestion;
            assistantInput.value = suggestion;
            sendAssistantMessage(suggestion);
        }
    });

    // Setup Search and Filters
    setupMemorySearch();
}

// Render Filter Chips
function renderFilterChips() {
    if (!filterChips) return;

    const chips = ['All', 'Photos', 'Documents', 'Links', 'Recipes', 'Places', 'Money'];

    filterChips.innerHTML = chips.map(chip => `
        <button class="filter-chip ${chip === 'All' ? 'active' : ''}" data-filter="${chip}">
            ${chip}
        </button>
    `).join('');

    // Add Click Listeners
    filterChips.querySelectorAll('.filter-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            // Toggle Active
            filterChips.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');

            // Filter Grid
            const filter = chip.dataset.filter.toLowerCase();
            filterCollections(filter);
        });
    });
}

// Setup Memory Search
function setupMemorySearch() {
    const memorySearchInput = document.getElementById('memorySearch');
    if (!memorySearchInput) return;

    memorySearchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();

        // Filter Collections
        const cards = document.querySelectorAll('.collection-card');
        cards.forEach(card => {
            const title = card.querySelector('.collection-title').textContent.toLowerCase();
            const desc = card.querySelector('.collection-description').textContent.toLowerCase();

            if (title.includes(query) || desc.includes(query)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// Filter Collections Helper
function filterCollections(filter) {
    const cards = document.querySelectorAll('.collection-card');

    cards.forEach(card => {
        if (filter === 'all') {
            card.style.display = 'flex';
            return;
        }

        // Check if collection name matches filter
        const title = card.querySelector('.collection-title').textContent.toLowerCase();

        // Comprehensive Mapping
        let match = false;
        if (filter === 'photos' && title.includes('photos')) match = true;
        else if (filter === 'documents' && title.includes('documents')) match = true;
        else if (filter === 'links' && title.includes('links')) match = true;
        else if (filter === 'recipes' && title.includes('recipes')) match = true;
        else if (filter === 'places' && title.includes('places')) match = true;
        else if (filter === 'money' && title.includes('money')) match = true;

        card.style.display = match ? 'flex' : 'none';
    });
}

// Add Memory initialization to the existing DOMContentLoaded
const originalInit = init;
window.addEventListener('DOMContentLoaded', () => {
    originalInit();
    // Delay Memory initialization slightly to ensure DOM is ready
    setTimeout(initializeMemory, 100);
});
