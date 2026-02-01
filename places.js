/* ============================================
   GoExplore - Places Page JavaScript
   State/District filtering and places display
   ============================================ */

// ============================================
// States and Districts Data (All Indian States)
// ============================================
const statesData = {
    "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool", "Tirupati", "Kakinada", "Rajahmundry", "Anantapur", "Kadapa"],
    "Arunachal Pradesh": ["Itanagar", "Naharlagun", "Pasighat", "Tawang", "Ziro", "Bomdila", "Along", "Tezu", "Roing", "Changlang"],
    "Assam": ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Nagaon", "Tinsukia", "Tezpur", "Bongaigaon", "Karimganj", "Goalpara"],
    "Bihar": ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Darbhanga", "Purnia", "Ara", "Begusarai", "Katihar", "Munger"],
    "Chhattisgarh": ["Raipur", "Bhilai", "Bilaspur", "Korba", "Durg", "Rajnandgaon", "Raigarh", "Jagdalpur", "Ambikapur", "Dhamtari"],
    "Goa": ["Panaji", "Margao", "Vasco da Gama", "Mapusa", "Ponda", "Bicholim", "Curchorem", "Sanquelim", "Cuncolim", "Quepem"],
    "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Junagadh", "Gandhinagar", "Anand", "Nadiad"],
    "Haryana": ["Chandigarh", "Faridabad", "Gurgaon", "Panipat", "Ambala", "Yamunanagar", "Rohtak", "Hisar", "Karnal", "Sonipat"],
    "Himachal Pradesh": ["Shimla", "Dharamshala", "Manali", "Kullu", "Solan", "Mandi", "Hamirpur", "Una", "Chamba", "Kangra"],
    "Jharkhand": ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Hazaribagh", "Deoghar", "Giridih", "Ramgarh", "Dumka", "Phusro"],
    "Karnataka": ["Bengaluru", "Mysuru", "Hubli", "Mangaluru", "Belgaum", "Gulbarga", "Davanagere", "Bellary", "Shimoga", "Tumkur"],
    "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur", "Kollam", "Alappuzha", "Palakkad", "Malappuram", "Kannur", "Kasaragod"],
    "Madhya Pradesh": ["Bhopal", "Indore", "Jabalpur", "Gwalior", "Ujjain", "Sagar", "Dewas", "Satna", "Ratlam", "Rewa"],
    "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad", "Solapur", "Amravati", "Kolhapur", "Thane", "Navi Mumbai"],
    "Manipur": ["Imphal", "Thoubal", "Kakching", "Bishnupur", "Churachandpur", "Ukhrul", "Senapati", "Tamenglong", "Chandel", "Jiribam"],
    "Meghalaya": ["Shillong", "Tura", "Jowai", "Nongstoin", "Williamnagar", "Baghmara", "Resubelpara", "Ampati", "Mairang", "Nongpoh"],
    "Mizoram": ["Aizawl", "Lunglei", "Champhai", "Serchhip", "Kolasib", "Lawngtlai", "Mamit", "Saiha", "Saitual", "Hnahthial"],
    "Nagaland": ["Kohima", "Dimapur", "Mokokchung", "Tuensang", "Wokha", "Mon", "Zunheboto", "Phek", "Kiphire", "Longleng"],
    "Odisha": ["Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur", "Puri", "Balasore", "Baripada", "Bhadrak", "Jharsuguda"],
    "Punjab": ["Chandigarh", "Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda", "Mohali", "Pathankot", "Hoshiarpur", "Moga"],
    "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer", "Bikaner", "Alwar", "Bharatpur", "Sikar", "Bhilwara"],
    "Sikkim": ["Gangtok", "Namchi", "Gyalshing", "Mangan", "Rangpo", "Singtam", "Jorethang", "Nayabazar", "Ravangla", "Pelling"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Tirunelveli", "Tiruppur", "Vellore", "Erode", "Thoothukudi"],
    "Telangana": ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar", "Khammam", "Ramagundam", "Mahbubnagar", "Nalgonda", "Adilabad", "Suryapet"],
    "Tripura": ["Agartala", "Udaipur", "Dharmanagar", "Kailasahar", "Ambassa", "Belonia", "Khowai", "Sabroom", "Sonamura", "Amarpur"],
    "Uttar Pradesh": ["Lucknow", "Kanpur", "Agra", "Varanasi", "Prayagraj", "Meerut", "Ghaziabad", "Noida", "Mathura", "Aligarh"],
    "Uttarakhand": ["Dehradun", "Haridwar", "Rishikesh", "Nainital", "Haldwani", "Roorkee", "Rudrapur", "Kashipur", "Mussoorie", "Almora"],
    "West Bengal": ["Kolkata", "Howrah", "Darjeeling", "Siliguri", "Asansol", "Durgapur", "Kharagpur", "Haldia", "Bardhaman", "Malda"],
    "Andaman and Nicobar Islands": ["Port Blair", "Diglipur", "Rangat", "Mayabunder", "Car Nicobar", "Havelock Island", "Neil Island", "Long Island", "Little Andaman", "Campbell Bay"],
    "Chandigarh": ["Chandigarh"],
    "Dadra and Nagar Haveli and Daman and Diu": ["Silvassa", "Daman", "Diu"],
    "Delhi": ["New Delhi", "Central Delhi", "North Delhi", "South Delhi", "East Delhi", "West Delhi", "North West Delhi", "South West Delhi", "North East Delhi", "Shahdara"],
    "Jammu and Kashmir": ["Srinagar", "Jammu", "Anantnag", "Baramulla", "Leh", "Sopore", "Pulwama", "Kupwara", "Udhampur", "Kathua"],
    "Ladakh": ["Leh", "Kargil", "Nubra Valley", "Pangong", "Zanskar", "Drass", "Turtuk", "Hanle", "Nyoma", "Diskit"],
    "Lakshadweep": ["Kavaratti", "Agatti", "Minicoy", "Amini", "Andrott", "Kalpeni", "Kadmat", "Kiltan", "Chetlat", "Bangaram"],
    "Puducherry": ["Puducherry", "Karaikal", "Mahe", "Yanam"]
};

// ============================================
// Popular Places Database
// ============================================
const placesDatabase = {
    "Andhra Pradesh": {
        "default": [
            { name: "Tirupati Balaji Temple", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", description: "One of the most visited religious sites in the world, dedicated to Lord Venkateswara.", rating: 4.9 },
            { name: "Araku Valley", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800", description: "A picturesque hill station known for coffee plantations and tribal culture.", rating: 4.5 }
        ],
        "Visakhapatnam": [
            { name: "RK Beach", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", description: "Popular beach with a scenic promenade, submarine museum, and Kali Temple.", rating: 4.4 },
            { name: "Kailasagiri", image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800", description: "Hilltop park offering panoramic views and a giant Shiva-Parvati statue.", rating: 4.3 }
        ]
    },
    "Rajasthan": {
        "default": [
            { name: "Jaipur City Palace", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800", description: "A stunning blend of Rajasthani and Mughal architecture in the Pink City.", rating: 4.8 },
            { name: "Mehrangarh Fort", image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800", description: "One of the largest forts in India, offering breathtaking views of Jodhpur.", rating: 4.9 },
            { name: "Lake Pichola", image: "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=800", description: "An artificial lake offering boat rides with views of palatial buildings.", rating: 4.7 }
        ],
        "Jaipur": [
            { name: "Hawa Mahal", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800", description: "The iconic 'Palace of Winds' with 953 small windows designed like a honeycomb.", rating: 4.8 },
            { name: "Amber Fort", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800", description: "A majestic fort known for its artistic style and Sheesh Mahal (Mirror Palace).", rating: 4.9 },
            { name: "Nahargarh Fort", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800", description: "Offers stunning views of Jaipur and is perfect for sunset photography.", rating: 4.5 }
        ],
        "Udaipur": [
            { name: "City Palace Udaipur", image: "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=800", description: "A magnificent palace complex on the banks of Lake Pichola.", rating: 4.8 },
            { name: "Jag Mandir", image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800", description: "A palace built on an island in Lake Pichola, offering beautiful architecture.", rating: 4.6 }
        ],
        "Jodhpur": [
            { name: "Mehrangarh Fort", image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800", description: "An imposing fort with intricate carvings and museum displaying royal artifacts.", rating: 4.9 },
            { name: "Jaswant Thada", image: "https://images.unsplash.com/photo-1506038634487-60a69ae4b7b1?w=800", description: "A white marble memorial known as the 'Taj Mahal of Marwar'.", rating: 4.5 }
        ]
    },
    "Kerala": {
        "default": [
            { name: "Alleppey Backwaters", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800", description: "A network of serene lagoons and lakes, perfect for houseboat cruises.", rating: 4.8 },
            { name: "Munnar Tea Gardens", image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=800", description: "Rolling hills covered with tea plantations and misty mountains.", rating: 4.7 },
            { name: "Fort Kochi", image: "https://images.unsplash.com/photo-1590076082097-5f96ad143b3c?w=800", description: "Historic area with Portuguese, Dutch, and British colonial architecture.", rating: 4.5 }
        ],
        "Kochi": [
            { name: "Chinese Fishing Nets", image: "https://images.unsplash.com/photo-1590076082097-5f96ad143b3c?w=800", description: "Iconic fishing nets along Fort Kochi beach, a photographer's delight.", rating: 4.4 },
            { name: "Mattancherry Palace", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", description: "Portuguese palace with Kerala murals depicting Hindu temple art.", rating: 4.3 }
        ],
        "Alappuzha": [
            { name: "Alappuzha Beach", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", description: "A serene beach with an old lighthouse and beautiful sunset views.", rating: 4.5 },
            { name: "Vembanad Lake", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800", description: "The longest lake in India, famous for Nehru Trophy Boat Race.", rating: 4.7 }
        ]
    },
    "Goa": {
        "default": [
            { name: "Baga Beach", image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800", description: "Famous for water sports, nightlife, and vibrant beach shacks.", rating: 4.6 },
            { name: "Basilica of Bom Jesus", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", description: "A UNESCO World Heritage Site containing remains of St. Francis Xavier.", rating: 4.7 },
            { name: "Dudhsagar Falls", image: "https://images.unsplash.com/photo-1482685945432-29f7ec59e5be?w=800", description: "A four-tiered waterfall, one of the tallest in India.", rating: 4.8 }
        ],
        "Panaji": [
            { name: "Fontainhas", image: "https://images.unsplash.com/photo-1506038634487-60a69ae4b7b1?w=800", description: "Latin Quarter with colorful Portuguese-era houses and narrow streets.", rating: 4.5 },
            { name: "Church of Our Lady", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", description: "A beautiful baroque-style church overlooking the Mandovi River.", rating: 4.4 }
        ]
    },
    "Uttar Pradesh": {
        "default": [
            { name: "Taj Mahal", image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800", description: "The iconic white marble mausoleum, a UNESCO World Heritage Site and wonder of the world.", rating: 4.9 },
            { name: "Varanasi Ghats", image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800", description: "Sacred ghats along the Ganges, witnessing ancient rituals and spirituality.", rating: 4.8 }
        ],
        "Agra": [
            { name: "Taj Mahal", image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800", description: "A monument to eternal love, built by Mughal Emperor Shah Jahan.", rating: 4.9 },
            { name: "Agra Fort", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800", description: "A UNESCO World Heritage Site with stunning Mughal architecture.", rating: 4.7 },
            { name: "Fatehpur Sikri", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", description: "An abandoned Mughal city with well-preserved architecture.", rating: 4.6 }
        ],
        "Varanasi": [
            { name: "Dashashwamedh Ghat", image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800", description: "The main ghat in Varanasi, famous for its spectacular Ganga Aarti.", rating: 4.8 },
            { name: "Kashi Vishwanath Temple", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", description: "One of the most famous Hindu temples dedicated to Lord Shiva.", rating: 4.9 }
        ]
    },
    "Maharashtra": {
        "default": [
            { name: "Gateway of India", image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800", description: "An iconic arch monument built during the British Raj in Mumbai.", rating: 4.7 },
            { name: "Ajanta Caves", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", description: "Rock-cut Buddhist cave monuments with ancient paintings and sculptures.", rating: 4.8 }
        ],
        "Mumbai": [
            { name: "Gateway of India", image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800", description: "The most iconic landmark of Mumbai, built to commemorate King George V's visit.", rating: 4.7 },
            { name: "Marine Drive", image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=800", description: "A 3.6 km arc-shaped boulevard along the coast, known as the Queen's Necklace.", rating: 4.6 },
            { name: "Elephanta Caves", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", description: "Ancient cave temples dedicated to Lord Shiva on Elephanta Island.", rating: 4.5 }
        ],
        "Pune": [
            { name: "Shaniwar Wada", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800", description: "A historic fortification that was the seat of the Peshwas.", rating: 4.4 },
            { name: "Aga Khan Palace", image: "https://images.unsplash.com/photo-1506038634487-60a69ae4b7b1?w=800", description: "A monument of historical importance, where Mahatma Gandhi was imprisoned.", rating: 4.5 }
        ]
    },
    "Karnataka": {
        "default": [
            { name: "Mysore Palace", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", description: "A historical palace known for its Indo-Saracenic architecture.", rating: 4.8 },
            { name: "Hampi", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800", description: "UNESCO World Heritage Site with ruins of the Vijayanagara Empire.", rating: 4.9 }
        ],
        "Bengaluru": [
            { name: "Bangalore Palace", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800", description: "Tudor-style palace inspired by England's Windsor Castle.", rating: 4.4 },
            { name: "Lalbagh Botanical Garden", image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800", description: "A botanical garden with rare plants and a famous glass house.", rating: 4.5 }
        ],
        "Mysuru": [
            { name: "Mysore Palace", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", description: "The second most visited tourist attraction in India after the Taj Mahal.", rating: 4.8 },
            { name: "Chamundi Hills", image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800", description: "A hill with the famous Chamundeshwari Temple at its peak.", rating: 4.5 }
        ]
    },
    "Tamil Nadu": {
        "default": [
            { name: "Meenakshi Temple", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", description: "A historic Hindu temple with stunning Dravidian architecture.", rating: 4.9 },
            { name: "Marina Beach", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", description: "One of the longest urban beaches in the world.", rating: 4.5 }
        ],
        "Chennai": [
            { name: "Marina Beach", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", description: "India's longest beach, stretching for about 13 km.", rating: 4.5 },
            { name: "Kapaleeshwarar Temple", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", description: "An ancient Dravidian-style temple dedicated to Lord Shiva.", rating: 4.6 }
        ]
    },
    "West Bengal": {
        "default": [
            { name: "Victoria Memorial", image: "https://images.unsplash.com/photo-1558431382-27f41e176f5c?w=800", description: "A magnificent memorial built in memory of Queen Victoria.", rating: 4.7 },
            { name: "Darjeeling", image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800", description: "Queen of the Hills, famous for tea gardens and Himalayan views.", rating: 4.8 }
        ],
        "Kolkata": [
            { name: "Victoria Memorial", image: "https://images.unsplash.com/photo-1558431382-27f41e176f5c?w=800", description: "Built with white Makrana marble, it's a museum and tourist destination.", rating: 4.7 },
            { name: "Howrah Bridge", image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=800", description: "An iconic cantilever bridge over the Hooghly River.", rating: 4.5 }
        ],
        "Darjeeling": [
            { name: "Tiger Hill", image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800", description: "Famous for sunrise views over Mt. Kanchenjunga.", rating: 4.8 },
            { name: "Darjeeling Himalayan Railway", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800", description: "A UNESCO World Heritage Site, the famous 'Toy Train'.", rating: 4.7 }
        ]
    },
    "Ladakh": {
        "default": [
            { name: "Pangong Lake", image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800", description: "A stunning high-altitude lake known for its changing blue shades.", rating: 4.9 },
            { name: "Thiksey Monastery", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", description: "A twelve-storey complex resembling the Potala Palace in Lhasa.", rating: 4.7 },
            { name: "Magnetic Hill", image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800", description: "A gravity hill where vehicles appear to roll uphill.", rating: 4.3 }
        ],
        "Leh": [
            { name: "Leh Palace", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800", description: "A former royal palace offering panoramic views of Leh town.", rating: 4.6 },
            { name: "Shanti Stupa", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", description: "A white-domed Buddhist stupa on a hilltop with stunning views.", rating: 4.7 }
        ]
    },
    "Uttarakhand": {
        "default": [
            { name: "Rishikesh", image: "https://images.unsplash.com/photo-1482192505345-5655af888cc4?w=800", description: "The Yoga Capital of the World, on the banks of the Ganges.", rating: 4.7 },
            { name: "Nainital Lake", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800", description: "A beautiful pear-shaped lake surrounded by mountains.", rating: 4.6 }
        ],
        "Rishikesh": [
            { name: "Lakshman Jhula", image: "https://images.unsplash.com/photo-1482192505345-5655af888cc4?w=800", description: "An iconic iron suspension bridge across the Ganges.", rating: 4.5 },
            { name: "Triveni Ghat", image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800", description: "A sacred bathing spot where the Ganges, Yamuna, and Saraswati meet.", rating: 4.6 }
        ],
        "Haridwar": [
            { name: "Har Ki Pauri", image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800", description: "A famous ghat on the banks of the Ganges, known for evening Ganga Aarti.", rating: 4.8 }
        ]
    }
};

// Default places for states without specific entries
const defaultPlaces = [
    { name: "Local Heritage Site", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", description: "Discover the rich cultural heritage and architectural marvels of this region.", rating: 4.5 },
    { name: "Nature Reserve", image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800", description: "Explore the natural beauty and wildlife of this scenic destination.", rating: 4.4 },
    { name: "Historic Temple", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", description: "Visit ancient temples and experience the spiritual essence of India.", rating: 4.6 }
];

// ============================================
// DOM Elements
// ============================================
let stateSelect, districtSelect, searchBtn, resultsGrid, resultsSection;

// ============================================
// Initialize Page
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    stateSelect = document.getElementById('stateSelect');
    districtSelect = document.getElementById('districtSelect');
    searchBtn = document.getElementById('searchBtn');
    resultsGrid = document.getElementById('resultsGrid');
    resultsSection = document.getElementById('resultsSection');

    // Populate states dropdown
    populateStates();

    // Event listeners
    stateSelect.addEventListener('change', handleStateChange);
    searchBtn.addEventListener('click', handleSearch);

    // Check for URL parameters
    checkUrlParams();
});

// ============================================
// Functions
// ============================================

function populateStates() {
    // Clear existing options except the first one
    stateSelect.innerHTML = '<option value="">Select a State</option>';

    // Sort states alphabetically
    const sortedStates = Object.keys(statesData).sort();

    sortedStates.forEach(state => {
        const option = document.createElement('option');
        option.value = state;
        option.textContent = state;
        stateSelect.appendChild(option);
    });
}

function handleStateChange() {
    const selectedState = stateSelect.value;

    // Reset district dropdown
    districtSelect.innerHTML = '<option value="">Select a District</option>';
    districtSelect.disabled = !selectedState;

    if (selectedState && statesData[selectedState]) {
        statesData[selectedState].forEach(district => {
            const option = document.createElement('option');
            option.value = district;
            option.textContent = district;
            districtSelect.appendChild(option);
        });

        // Animate the dropdown
        districtSelect.style.animation = 'fadeInUp 0.3s ease';
    }
}

function handleSearch() {
    const state = stateSelect.value;
    const district = districtSelect.value;

    if (!state) {
        showToast('Please select a state', 'error');
        return;
    }

    // Show loading
    searchBtn.disabled = true;
    searchBtn.innerHTML = '<span class="loading-spinner"></span> Searching...';

    // Simulate API delay for animation effect
    setTimeout(() => {
        const places = getPlaces(state, district);
        displayResults(places, state, district);

        // Reset button
        searchBtn.disabled = false;
        searchBtn.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            Search
        `;
    }, 800);
}

function getPlaces(state, district) {
    let places = [];

    if (placesDatabase[state]) {
        if (district && placesDatabase[state][district]) {
            places = placesDatabase[state][district];
        } else if (placesDatabase[state]["default"]) {
            places = placesDatabase[state]["default"];
        }
    }

    // If no places found, use default
    if (places.length === 0) {
        places = defaultPlaces.map(place => ({
            ...place,
            name: `${place.name} - ${district || state}`
        }));
    }

    return places;
}

function displayResults(places, state, district) {
    resultsSection.style.display = 'block';

    // Update header
    const locationText = district ? `${district}, ${state}` : state;
    document.getElementById('resultsTitle').textContent = `Places in ${locationText}`;
    document.getElementById('resultsCount').textContent = `${places.length} destinations found`;

    // Generate cards
    resultsGrid.innerHTML = places.map((place, index) => `
        <div class="result-card glass-card" style="animation: fadeInUp 0.5s ease ${index * 0.1}s both;">
            <div class="result-card-image">
                <img src="${place.image}" alt="${place.name}" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800'; console.warn('Image failed to load for:', this.alt)">
            </div>
            <div class="result-card-content">
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                    <span style="color: #ffd700;">★</span>
                    <span style="font-weight: 600;">${place.rating}</span>
                </div>
                <h3 class="result-card-title">${place.name}</h3>
                <p class="result-card-description">${place.description}</p>
                <a href="booking.html?destination=${encodeURIComponent(place.name)}&state=${encodeURIComponent(state)}&district=${encodeURIComponent(district || '')}" class="btn btn-primary" style="width: 100%;">
                    Book Now
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                </a>
            </div>
        </div>
    `).join('');

    // Scroll to results
    setTimeout(() => {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
}

function checkUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const state = urlParams.get('state');
    const search = urlParams.get('search');

    if (state) {
        stateSelect.value = state;
        handleStateChange();
        setTimeout(() => handleSearch(), 300);
    } else if (search) {
        // Search across all states
        const searchLower = search.toLowerCase();
        let foundPlaces = [];

        Object.entries(placesDatabase).forEach(([stateName, districts]) => {
            Object.entries(districts).forEach(([districtName, places]) => {
                places.forEach(place => {
                    if (place.name.toLowerCase().includes(searchLower) ||
                        place.description.toLowerCase().includes(searchLower)) {
                        foundPlaces.push({
                            ...place,
                            state: stateName
                        });
                    }
                });
            });
        });

        if (foundPlaces.length > 0) {
            resultsSection.style.display = 'block';
            document.getElementById('resultsTitle').textContent = `Search Results for "${search}"`;
            document.getElementById('resultsCount').textContent = `${foundPlaces.length} destinations found`;

            resultsGrid.innerHTML = foundPlaces.map((place, index) => `
                <div class="result-card glass-card${place.name.toLowerCase().includes('taj') ? ' highlight' : ''}" style="animation: fadeInUp 0.5s ease ${index * 0.1}s both;">
                    <div class="result-card-image">
                        <img src="${place.image}" alt="${place.name}" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800'; console.warn('Image failed to load for:', this.alt)">
                    </div>
                    <div class="result-card-content">
                        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                            <span style="color: #ffd700;">★</span>
                            <span style="font-weight: 600;">${place.rating}</span>
                            <span style="color: #868e96; font-size: 0.875rem; margin-left: auto;">${place.state}</span>
                        </div>
                        <h3 class="result-card-title">${place.name}</h3>
                        <p class="result-card-description">${place.description}</p>
                        <a href="booking.html?destination=${encodeURIComponent(place.name)}&state=${encodeURIComponent(place.state)}" class="btn btn-primary" style="width: 100%;">
                            Book Now
                        </a>
                    </div>
                </div>
            `).join('');
        }
    }
}
