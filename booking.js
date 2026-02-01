/* ============================================
   GoExplore - Booking Page JavaScript
   Complete booking flow with 4 steps
   ============================================ */

// ============================================
// Booking State
// ============================================
let bookingState = {
    currentStep: 1,
    destination: '',
    state: '',
    district: '',
    transport: {
        mode: '',
        boardingPoint: '',
        date: '',
        time: '',
        selectedTicket: null
    },
    hotel: {
        selected: null,
        checkIn: '',
        checkOut: '',
        skipped: false
    },
    payment: {
        upiId: '',
        status: 'pending'
    },
    bookingId: ''
};

// ============================================
// Mock Data Generators
// ============================================
const transportProviders = {
    train: [
        { name: "Rajdhani Express", type: "Premium", duration: "8h 30m" },
        { name: "Shatabdi Express", type: "Express", duration: "6h 15m" },
        { name: "Duronto Express", type: "Non-Stop", duration: "5h 45m" },
        { name: "Garib Rath", type: "Economy", duration: "10h" },
        { name: "Jan Shatabdi", type: "Standard", duration: "7h 30m" }
    ],
    bus: [
        { name: "VRL Travels", type: "Volvo AC", duration: "10h" },
        { name: "SRS Travels", type: "Sleeper", duration: "12h" },
        { name: "Orange Travels", type: "Semi-Sleeper", duration: "11h" },
        { name: "KSRTC Airavat", type: "Multi-Axle", duration: "9h" },
        { name: "Neeta Travels", type: "Luxury", duration: "10h 30m" }
    ],
    flight: [
        { name: "IndiGo", type: "Economy", duration: "1h 45m" },
        { name: "Air India", type: "Economy", duration: "2h" },
        { name: "SpiceJet", type: "Economy", duration: "1h 50m" },
        { name: "Vistara", type: "Premium Economy", duration: "1h 40m" },
        { name: "Go First", type: "Economy", duration: "2h 10m" }
    ],
    car: [
        { name: "Zoomcar", type: "Self-Drive SUV", duration: "Variable" },
        { name: "Savaari", type: "Chauffeur Sedan", duration: "Variable" },
        { name: "Myles", type: "Self-Drive Hatchback", duration: "Variable" },
        { name: "Ola Outstation", type: "Chauffeur SUV", duration: "Variable" },
        { name: "Revv", type: "Self-Drive Premium", duration: "Variable" }
    ]
};

const hotels = [
    { name: "The Grand Palace", stars: 5, amenities: ["Pool", "Spa", "Gym", "Restaurant"], image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800", basePrice: 8500 },
    { name: "Royal Heritage Inn", stars: 4, amenities: ["Restaurant", "Gym", "WiFi"], image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800", basePrice: 5500 },
    { name: "Comfort Stay Hotel", stars: 3, amenities: ["WiFi", "Breakfast", "Parking"], image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800", basePrice: 3200 },
    { name: "Budget Lodge", stars: 2, amenities: ["WiFi", "AC"], image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800", basePrice: 1800 },
    { name: "Luxury Suites", stars: 5, amenities: ["Pool", "Spa", "Gym", "Restaurant", "Bar"], image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800", basePrice: 12000 },
    { name: "City View Hotel", stars: 4, amenities: ["Restaurant", "Gym", "WiFi", "Bar"], image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800", basePrice: 6500 }
];

const boardingPoints = [
    "New Delhi", "Mumbai Central", "Chennai Central", "Bangalore City", "Kolkata Howrah",
    "Hyderabad", "Pune", "Ahmedabad", "Jaipur", "Lucknow", "Chandigarh", "Bhopal",
    "Indore", "Nagpur", "Patna", "Ranchi", "Guwahati", "Bhubaneswar", "Kochi", "Thiruvananthapuram"
];

// ============================================
// Initialize Page
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initBooking();
    setupEventListeners();
    setMinDate();
});

function initBooking() {
    // Get URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    bookingState.destination = urlParams.get('destination') || 'Taj Mahal';
    bookingState.state = urlParams.get('state') || 'Uttar Pradesh';
    bookingState.district = urlParams.get('district') || '';

    // Generate booking ID
    bookingState.bookingId = generateBookingId();

    // Update destination display
    document.getElementById('destinationDisplay').textContent = bookingState.destination;
    document.getElementById('destinationInput').value = bookingState.destination;

    // Populate boarding points
    populateBoardingPoints();

    // Show first step
    showStep(1);
}

function generateBookingId() {
    const prefix = 'GO';
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `${prefix}${timestamp}${random}`;
}

function setMinDate() {
    const today = new Date();
    const minDate = today.toISOString().split('T')[0];
    document.getElementById('travelDate').setAttribute('min', minDate);

    // Set default date to tomorrow
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('travelDate').value = tomorrow.toISOString().split('T')[0];
}

function populateBoardingPoints() {
    const datalist = document.getElementById('boardingPointsList');
    boardingPoints.forEach(point => {
        const option = document.createElement('option');
        option.value = point;
        datalist.appendChild(option);
    });
}

function setupEventListeners() {
    // Transport mode selection
    document.querySelectorAll('.transport-option').forEach(option => {
        option.addEventListener('click', () => selectTransportMode(option.dataset.mode));
    });

    // Search tickets button
    document.getElementById('searchTicketsBtn').addEventListener('click', searchTickets);

    // Confirm transport button
    document.getElementById('confirmTransportBtn').addEventListener('click', confirmTransport);

    // Hotel buttons
    document.getElementById('skipHotelBtn').addEventListener('click', skipHotel);
    document.getElementById('confirmHotelBtn').addEventListener('click', confirmHotel);

    // Payment button
    document.getElementById('payNowBtn').addEventListener('click', processPayment);

    // Download ticket button
    document.getElementById('downloadTicketBtn').addEventListener('click', downloadTicket);
}

// ============================================
// Step Navigation
// ============================================
function showStep(step) {
    bookingState.currentStep = step;

    // Update step indicators
    document.querySelectorAll('.step-item').forEach((item, index) => {
        item.classList.remove('active', 'completed');
        if (index + 1 < step) {
            item.classList.add('completed');
        } else if (index + 1 === step) {
            item.classList.add('active');
        }
    });

    // Update progress bar
    const progressWidth = ((step - 1) / 3) * 80; // 80% is the full width
    document.querySelector('.step-indicator-progress').style.width = `${progressWidth}%`;

    // Show/hide step content with animation
    document.querySelectorAll('.step-panel').forEach(panel => {
        panel.style.display = 'none';
        panel.classList.remove('slide-enter-active');
    });

    const activePanel = document.getElementById(`step${step}`);
    activePanel.style.display = 'block';

    // Trigger animation
    setTimeout(() => {
        activePanel.classList.add('slide-enter-active');
    }, 50);

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// Step 1: Transport
// ============================================
function selectTransportMode(mode) {
    bookingState.transport.mode = mode;

    document.querySelectorAll('.transport-option').forEach(option => {
        option.classList.remove('selected');
        if (option.dataset.mode === mode) {
            option.classList.add('selected');
        }
    });

    // Clear previous tickets
    document.getElementById('ticketResults').innerHTML = '';
    document.getElementById('ticketResults').style.display = 'none';
    document.getElementById('confirmTransportBtn').style.display = 'none';
}

function searchTickets() {
    const mode = bookingState.transport.mode;
    const boardingPoint = document.getElementById('boardingPoint').value;
    const date = document.getElementById('travelDate').value;
    const time = document.getElementById('travelTime').value;

    // Validation
    if (!mode) {
        showToast('Please select a transport mode', 'error');
        return;
    }
    if (!boardingPoint) {
        showToast('Please enter a boarding point', 'error');
        return;
    }
    if (!date) {
        showToast('Please select a travel date', 'error');
        return;
    }

    // Save to state
    bookingState.transport.boardingPoint = boardingPoint;
    bookingState.transport.date = date;
    bookingState.transport.time = time || '06:00';

    // Show loading
    const btn = document.getElementById('searchTicketsBtn');
    btn.disabled = true;
    btn.innerHTML = '<span class="loading-spinner"></span> Finding best options...';

    // Simulate AI search
    setTimeout(() => {
        generateTicketOptions(mode);
        btn.disabled = false;
        btn.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            Search Tickets
        `;
    }, 1500);
}

function generateTicketOptions(mode) {
    const providers = transportProviders[mode];
    const resultsContainer = document.getElementById('ticketResults');

    // Generate prices based on mode
    const basePrices = {
        train: { min: 800, max: 4500 },
        bus: { min: 600, max: 2500 },
        flight: { min: 3500, max: 12000 },
        car: { min: 2000, max: 8000 }
    };

    const tickets = providers.map((provider, index) => {
        const priceRange = basePrices[mode];
        const price = Math.floor(priceRange.min + Math.random() * (priceRange.max - priceRange.min));
        const departureHour = 6 + Math.floor(Math.random() * 14);
        const departureTime = `${departureHour.toString().padStart(2, '0')}:${Math.random() > 0.5 ? '00' : '30'}`;

        return {
            id: `ticket-${index}`,
            provider: provider.name,
            type: provider.type,
            duration: provider.duration,
            price: price,
            departureTime: departureTime,
            availableSeats: Math.floor(5 + Math.random() * 20)
        };
    });

    // Sort by price
    tickets.sort((a, b) => a.price - b.price);

    resultsContainer.innerHTML = `
        <h4 style="margin-bottom: 1rem; color: #0a8270;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display: inline; vertical-align: -4px; margin-right: 8px;">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
            </svg>
            AI-Recommended Options for ${bookingState.transport.date}
        </h4>
        ${tickets.map((ticket, index) => `
            <div class="ticket-card ${index === 0 ? 'recommended' : ''}" onclick="selectTicket('${ticket.id}', ${ticket.price})" data-ticket-id="${ticket.id}">
                ${index === 0 ? '<span style="position: absolute; top: -10px; right: 15px; background: #0a8270; color: white; padding: 2px 10px; border-radius: 20px; font-size: 0.75rem;">Best Value</span>' : ''}
                <div class="ticket-info">
                    <h4>${ticket.provider}</h4>
                    <p>${ticket.type} • Departs ${ticket.departureTime} • ${ticket.duration}</p>
                    <p style="color: #20c997; font-size: 0.85rem;">${ticket.availableSeats} seats available</p>
                </div>
                <div class="ticket-price">
                    ₹${ticket.price.toLocaleString('en-IN')}
                </div>
            </div>
        `).join('')}
    `;

    resultsContainer.style.display = 'block';

    // Animate cards
    resultsContainer.querySelectorAll('.ticket-card').forEach((card, index) => {
        card.style.animation = `fadeInUp 0.4s ease ${index * 0.1}s both`;
    });
}

function selectTicket(ticketId, price) {
    bookingState.transport.selectedTicket = { id: ticketId, price: price };

    document.querySelectorAll('.ticket-card').forEach(card => {
        card.classList.remove('selected');
        if (card.dataset.ticketId === ticketId) {
            card.classList.add('selected');
        }
    });

    document.getElementById('confirmTransportBtn').style.display = 'block';
    document.getElementById('confirmTransportBtn').style.animation = 'fadeInUp 0.3s ease';
}

function confirmTransport() {
    if (!bookingState.transport.selectedTicket) {
        showToast('Please select a ticket', 'error');
        return;
    }

    showStep(2);
    generateHotelOptions();
}

// ============================================
// Step 2: Hotels
// ============================================
function generateHotelOptions() {
    const container = document.getElementById('hotelResults');

    // Set check-in based on travel date
    const checkIn = new Date(bookingState.transport.date);
    const checkOut = new Date(checkIn);
    checkOut.setDate(checkOut.getDate() + 2);

    document.getElementById('hotelCheckIn').value = checkIn.toISOString().split('T')[0];
    document.getElementById('hotelCheckOut').value = checkOut.toISOString().split('T')[0];

    bookingState.hotel.checkIn = checkIn.toISOString().split('T')[0];
    bookingState.hotel.checkOut = checkOut.toISOString().split('T')[0];

    container.innerHTML = hotels.map((hotel, index) => {
        // Add some price variation
        const priceVariation = 0.8 + Math.random() * 0.4;
        const finalPrice = Math.round(hotel.basePrice * priceVariation);

        return `
            <div class="hotel-card" onclick="selectHotel(${index}, ${finalPrice})" data-hotel-id="${index}">
                <div class="hotel-image">
                    <img src="${hotel.image}" alt="${hotel.name}" loading="lazy">
                </div>
                <div class="hotel-info">
                    <h4 class="hotel-name">${hotel.name}</h4>
                    <div class="hotel-rating">${'★'.repeat(hotel.stars)}${'☆'.repeat(5 - hotel.stars)}</div>
                    <div style="display: flex; flex-wrap: wrap; gap: 4px; margin: 8px 0;">
                        ${hotel.amenities.slice(0, 3).map(a => `<span style="background: #e9ecef; padding: 2px 8px; border-radius: 20px; font-size: 0.75rem;">${a}</span>`).join('')}
                    </div>
                    <div class="hotel-price">
                        ₹${finalPrice.toLocaleString('en-IN')} <span>/night</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // Animate cards
    container.querySelectorAll('.hotel-card').forEach((card, index) => {
        card.style.animation = `fadeInUp 0.4s ease ${index * 0.1}s both`;
    });
}

function selectHotel(hotelIndex, price) {
    const hotel = hotels[hotelIndex];
    bookingState.hotel.selected = { ...hotel, finalPrice: price };
    bookingState.hotel.skipped = false;

    document.querySelectorAll('.hotel-card').forEach((card, index) => {
        card.classList.remove('selected');
        if (index === hotelIndex) {
            card.classList.add('selected');
        }
    });

    document.getElementById('confirmHotelBtn').style.display = 'block';
}

function skipHotel() {
    bookingState.hotel.skipped = true;
    bookingState.hotel.selected = null;
    showStep(3);
    generateBillSummary();
}

function confirmHotel() {
    if (!bookingState.hotel.selected && !bookingState.hotel.skipped) {
        showToast('Please select a hotel or skip', 'error');
        return;
    }

    bookingState.hotel.checkIn = document.getElementById('hotelCheckIn').value;
    bookingState.hotel.checkOut = document.getElementById('hotelCheckOut').value;

    showStep(3);
    generateBillSummary();
}

// ============================================
// Step 3: Payment
// ============================================
function generateBillSummary() {
    const container = document.getElementById('billDetails');

    let transportCost = bookingState.transport.selectedTicket.price;
    let hotelCost = 0;
    let nights = 0;

    if (bookingState.hotel.selected && !bookingState.hotel.skipped) {
        const checkIn = new Date(bookingState.hotel.checkIn);
        const checkOut = new Date(bookingState.hotel.checkOut);
        nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
        hotelCost = bookingState.hotel.selected.finalPrice * nights;
    }

    const subtotal = transportCost + hotelCost;
    const tax = Math.round(subtotal * 0.05); // 5% GST
    const convenienceFee = 99;
    const total = subtotal + tax + convenienceFee;

    // Store for confirmation
    bookingState.totalAmount = total;

    container.innerHTML = `
        <div class="bill-row">
            <span>Transport (${bookingState.transport.mode.charAt(0).toUpperCase() + bookingState.transport.mode.slice(1)})</span>
            <span>₹${transportCost.toLocaleString('en-IN')}</span>
        </div>
        ${!bookingState.hotel.skipped && bookingState.hotel.selected ? `
            <div class="bill-row">
                <span>Hotel (${nights} night${nights > 1 ? 's' : ''} - ${bookingState.hotel.selected.name})</span>
                <span>₹${hotelCost.toLocaleString('en-IN')}</span>
            </div>
        ` : ''}
        <div class="bill-row">
            <span>Subtotal</span>
            <span>₹${subtotal.toLocaleString('en-IN')}</span>
        </div>
        <div class="bill-row">
            <span>GST (5%)</span>
            <span>₹${tax.toLocaleString('en-IN')}</span>
        </div>
        <div class="bill-row">
            <span>Convenience Fee</span>
            <span>₹${convenienceFee}</span>
        </div>
        <div class="bill-row total">
            <span>Total Amount</span>
            <span class="bill-value">₹${total.toLocaleString('en-IN')}</span>
        </div>
    `;

    // Update booking summary
    document.getElementById('summaryDestination').textContent = bookingState.destination;
    document.getElementById('summaryFrom').textContent = bookingState.transport.boardingPoint;
    document.getElementById('summaryDate').textContent = formatDate(bookingState.transport.date);
    document.getElementById('summaryTransport').textContent = `${bookingState.transport.mode.charAt(0).toUpperCase() + bookingState.transport.mode.slice(1)}`;
}

function processPayment() {
    const upiId = document.getElementById('upiInput').value.trim();

    if (!upiId) {
        showToast('Please enter UPI ID', 'error');
        return;
    }

    // Simple UPI validation
    if (!upiId.includes('@')) {
        showToast('Please enter a valid UPI ID (e.g., name@upi)', 'error');
        return;
    }

    bookingState.payment.upiId = upiId;

    // Show processing
    const btn = document.getElementById('payNowBtn');
    btn.disabled = true;
    btn.innerHTML = '<span class="loading-spinner"></span> Processing Payment...';

    // Simulate payment processing
    setTimeout(() => {
        bookingState.payment.status = 'success';
        showStep(4);
        showConfirmation();
    }, 2500);
}

// ============================================
// Step 4: Confirmation
// ============================================
function showConfirmation() {
    // Animate checkmark
    const checkmark = document.querySelector('.success-checkmark');
    checkmark.style.animation = 'scaleIn 0.5s ease';

    // Update ticket details
    document.getElementById('ticketBookingId').textContent = bookingState.bookingId;
    document.getElementById('ticketDestination').textContent = bookingState.destination;
    document.getElementById('ticketFrom').textContent = bookingState.transport.boardingPoint;
    document.getElementById('ticketDate').textContent = formatDate(bookingState.transport.date);
    document.getElementById('ticketTransport').textContent = `${bookingState.transport.mode.charAt(0).toUpperCase() + bookingState.transport.mode.slice(1)}`;

    if (bookingState.hotel.selected && !bookingState.hotel.skipped) {
        document.getElementById('ticketHotel').textContent = bookingState.hotel.selected.name;
        document.getElementById('hotelRow').style.display = 'flex';
    } else {
        document.getElementById('hotelRow').style.display = 'none';
    }

    document.getElementById('ticketAmount').textContent = `₹${bookingState.totalAmount.toLocaleString('en-IN')}`;

    // Trigger confetti effect
    createConfetti();
}

function createConfetti() {
    const colors = ['#0a8270', '#ff6b6b', '#ffd700', '#20c997', '#845ef7'];
    const container = document.getElementById('confettiContainer');

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.cssText = `
                position: absolute;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}%;
                top: -10px;
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                animation: confettiFall ${2 + Math.random() * 2}s linear forwards;
            `;
            container.appendChild(confetti);

            setTimeout(() => confetti.remove(), 4000);
        }, i * 50);
    }
}

function downloadTicket() {
    // Create a simple ticket representation
    const ticketContent = `
╔════════════════════════════════════════════════════════════╗
║                        GoExplore                           ║
║                    BOOKING CONFIRMATION                    ║
╠════════════════════════════════════════════════════════════╣
║                                                            ║
║  Booking ID: ${bookingState.bookingId.padEnd(40)}║
║  Destination: ${bookingState.destination.padEnd(39)}║
║  From: ${bookingState.transport.boardingPoint.padEnd(46)}║
║  Date: ${formatDate(bookingState.transport.date).padEnd(46)}║
║  Transport: ${(bookingState.transport.mode.charAt(0).toUpperCase() + bookingState.transport.mode.slice(1)).padEnd(41)}║
${bookingState.hotel.selected && !bookingState.hotel.skipped ? `║  Hotel: ${bookingState.hotel.selected.name.padEnd(44)}║\n` : ''}║                                                            ║
║  Total Amount: ₹${bookingState.totalAmount.toLocaleString('en-IN').padEnd(35)}║
║                                                            ║
╠════════════════════════════════════════════════════════════╣
║          Thank you for booking with GoExplore!             ║
╚════════════════════════════════════════════════════════════╝
    `;

    // Create blob and download
    const blob = new Blob([ticketContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GoExplore_Ticket_${bookingState.bookingId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast('Ticket downloaded successfully!', 'success');
}

// ============================================
// Utility Functions
// ============================================
function formatDate(dateStr) {
    const options = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
    return new Date(dateStr).toLocaleDateString('en-IN', options);
}

function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#0a8270' : type === 'error' ? '#ff6b6b' : '#495057'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: fadeInUp 0.3s ease;
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'fadeInUp 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add confetti animation
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
    
    .ticket-card.recommended {
        position: relative;
        border-color: #0a8270;
    }
    
    #hotelRow {
        display: none;
    }
`;
document.head.appendChild(style);
