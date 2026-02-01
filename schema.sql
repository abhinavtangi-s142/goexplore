-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create places table
CREATE TABLE IF NOT EXISTS places (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    location TEXT,
    state TEXT,
    district TEXT,
    description TEXT,
    image TEXT,
    rating NUMERIC DEFAULT 0,
    category TEXT, -- 'popular', 'nature', 'beach', etc.
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_ref TEXT NOT NULL, -- The GOxxx ID
    destination TEXT,
    boarding_point TEXT,
    travel_date DATE,
    transport_mode TEXT,
    hotel_name TEXT,
    total_amount NUMERIC,
    payment_status TEXT DEFAULT 'pending', -- 'success', 'pending'
    contact_details JSONB, -- Optional: store user contact info if we add it later
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Seed Data for Places
-- Extracted from popularPlacesIndia (app.js) and placesDatabase (places.js)

INSERT INTO places (name, location, state, district, description, image, rating, category) VALUES
-- Popular Places (from app.js)
('Taj Mahal', 'Agra, Uttar Pradesh', 'Uttar Pradesh', 'Agra', 'A magnificent ivory-white marble mausoleum, one of the Seven Wonders of the World.', 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800', 4.9, 'UNESCO Heritage'),
('Jaipur', 'Rajasthan', 'Rajasthan', 'Jaipur', 'The Pink City, known for its stunning palaces, forts, and vibrant culture.', 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800', 4.8, 'Popular'),
('Kerala Backwaters', 'Kerala', 'Kerala', 'Alleppey', 'Serene network of lagoons, lakes, and canals parallel to the Arabian Sea coast.', 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800', 4.7, 'Nature'),
('Goa Beaches', 'Goa', 'Goa', 'North Goa', 'Beautiful golden beaches, Portuguese heritage, and vibrant nightlife.', 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800', 4.6, 'Beach'),
('Varanasi Ghats', 'Uttar Pradesh', 'Uttar Pradesh', 'Varanasi', 'One of the oldest living cities, spiritual capital of India on the Ganges.', 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800', 4.8, 'Spiritual'),
('Ladakh', 'Ladakh', 'Ladakh', 'Leh', 'Land of high passes with breathtaking landscapes and Buddhist monasteries.', 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800', 4.9, 'Adventure'),
('Udaipur', 'Rajasthan', 'Rajasthan', 'Udaipur', 'The City of Lakes, known for its royal palaces and romantic ambiance.', 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=800', 4.7, 'Romantic'),
('Hampi', 'Karnataka', 'Karnataka', 'Bellary', 'Ancient ruins of Vijayanagara Empire, a UNESCO World Heritage Site.', 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcR84cRS4SKYMlaMUq-zC2UCFQlMfpFJisYzQI5l2t8IZMti6aLd5AHk23qfPWhMTW0GmYKRmrJUDxVPwkFIacuBvds&s=19', 4.6, 'Heritage');

-- Detailed Places (from places.js)
INSERT INTO places (name, location, state, district, description, image, rating, category) VALUES
-- Andhra Pradesh
('Tirupati Balaji Temple', 'Tirupati, Andhra Pradesh', 'Andhra Pradesh', 'Tirupati', 'One of the most visited religious sites in the world, dedicated to Lord Venkateswara.', 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800', 4.9, 'Religious'),
('Araku Valley', 'Visakhapatnam, Andhra Pradesh', 'Andhra Pradesh', 'Visakhapatnam', 'A picturesque hill station known for coffee plantations and tribal culture.', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', 4.5, 'Hill Station'),
('RK Beach', 'Visakhapatnam, Andhra Pradesh', 'Andhra Pradesh', 'Visakhapatnam', 'Popular beach with a scenic promenade, submarine museum, and Kali Temple.', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', 4.4, 'Beach'),
('Kailasagiri', 'Visakhapatnam, Andhra Pradesh', 'Andhra Pradesh', 'Visakhapatnam', 'Hilltop park offering panoramic views and a giant Shiva-Parvati statue.', 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800', 4.3, 'Nature'),

-- Rajasthan Details
('Jaipur City Palace', 'Jaipur, Rajasthan', 'Rajasthan', 'Jaipur', 'A stunning blend of Rajasthani and Mughal architecture in the Pink City.', 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800', 4.8, 'Heritage'),
('Mehrangarh Fort', 'Jodhpur, Rajasthan', 'Rajasthan', 'Jodhpur', 'One of the largest forts in India, offering breathtaking views of Jodhpur.', 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800', 4.9, 'Fort'),
('Lake Pichola', 'Udaipur, Rajasthan', 'Rajasthan', 'Udaipur', 'An artificial lake offering boat rides with views of palatial buildings.', 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=800', 4.7, 'Lake'),
('Hawa Mahal', 'Jaipur, Rajasthan', 'Rajasthan', 'Jaipur', 'The iconic "Palace of Winds" with 953 small windows designed like a honeycomb.', 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800', 4.8, 'Heritage'),
('Amber Fort', 'Jaipur, Rajasthan', 'Rajasthan', 'Jaipur', 'A majestic fort known for its artistic style and Sheesh Mahal (Mirror Palace).', 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800', 4.9, 'Fort'),
('Nahargarh Fort', 'Jaipur, Rajasthan', 'Rajasthan', 'Jaipur', 'Offers stunning views of Jaipur and is perfect for sunset photography.', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', 4.5, 'Fort'),
('City Palace Udaipur', 'Udaipur, Rajasthan', 'Rajasthan', 'Udaipur', 'A magnificent palace complex on the banks of Lake Pichola.', 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=800', 4.8, 'Palace'),
('Jag Mandir', 'Udaipur, Rajasthan', 'Rajasthan', 'Udaipur', 'A palace built on an island in Lake Pichola, offering beautiful architecture.', 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800', 4.6, 'Palace'),
('Jaswant Thada', 'Jodhpur, Rajasthan', 'Rajasthan', 'Jodhpur', 'A white marble memorial known as the "Taj Mahal of Marwar".', 'https://images.unsplash.com/photo-1506038634487-60a69ae4b7b1?w=800', 4.5, 'Monument'),

-- Kerala Details
('Alleppey Backwaters', 'Alappuzha, Kerala', 'Kerala', 'Alappuzha', 'A network of serene lagoons and lakes, perfect for houseboat cruises.', 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800', 4.8, 'Backwaters'),
('Munnar Tea Gardens', 'Munnar, Kerala', 'Kerala', 'Idukki', 'Rolling hills covered with tea plantations and misty mountains.', 'https://images.unsplash.com/photo-1566837945700-30057527ade0?w=800', 4.7, 'Hill Station'),
('Fort Kochi', 'Kochi, Kerala', 'Kerala', 'Kochi', 'Historic area with Portuguese, Dutch, and British colonial architecture.', 'https://images.unsplash.com/photo-1590076082097-5f96ad143b3c?w=800', 4.5, 'Heritage'),
('Chinese Fishing Nets', 'Kochi, Kerala', 'Kerala', 'Kochi', 'Iconic fishing nets along Fort Kochi beach, a photographer''s delight.', 'https://images.unsplash.com/photo-1590076082097-5f96ad143b3c?w=800', 4.4, 'Beach'),
('Mattancherry Palace', 'Kochi, Kerala', 'Kerala', 'Kochi', 'Portuguese palace with Kerala murals depicting Hindu temple art.', 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800', 4.3, 'Palace'),
('Alappuzha Beach', 'Alappuzha, Kerala', 'Kerala', 'Alappuzha', 'A serene beach with an old lighthouse and beautiful sunset views.', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', 4.5, 'Beach'),
('Vembanad Lake', 'Alappuzha, Kerala', 'Kerala', 'Alappuzha', 'The longest lake in India, famous for Nehru Trophy Boat Race.', 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800', 4.7, 'Lake'),

-- Goa Details
('Baga Beach', 'Goa', 'Goa', 'North Goa', 'Famous for water sports, nightlife, and vibrant beach shacks.', 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800', 4.6, 'Beach'),
('Basilica of Bom Jesus', 'Goa', 'Goa', 'North Goa', 'A UNESCO World Heritage Site containing remains of St. Francis Xavier.', 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800', 4.7, 'Heritage'),
('Dudhsagar Falls', 'Goa', 'Goa', 'South Goa', 'A four-tiered waterfall, one of the tallest in India.', 'https://images.unsplash.com/photo-1482685945432-29f7ec59e5be?w=800', 4.8, 'Waterfall'),
('Fontainhas', 'Panaji, Goa', 'Goa', 'Panaji', 'Latin Quarter with colorful Portuguese-era houses and narrow streets.', 'https://images.unsplash.com/photo-1506038634487-60a69ae4b7b1?w=800', 4.5, 'Heritage'),
('Church of Our Lady', 'Panaji, Goa', 'Goa', 'Panaji', 'A beautiful baroque-style church overlooking the Mandovi River.', 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800', 4.4, 'Church'),

-- Uttar Pradesh Details
('Agra Fort', 'Agra, Uttar Pradesh', 'Uttar Pradesh', 'Agra', 'A UNESCO World Heritage Site with stunning Mughal architecture.', 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800', 4.7, 'Fort'),
('Fatehpur Sikri', 'Agra, Uttar Pradesh', 'Uttar Pradesh', 'Agra', 'An abandoned Mughal city with well-preserved architecture.', 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800', 4.6, 'Heritage'),
('Dashashwamedh Ghat', 'Varanasi, Uttar Pradesh', 'Uttar Pradesh', 'Varanasi', 'The main ghat in Varanasi, famous for its spectacular Ganga Aarti.', 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800', 4.8, 'Ghat'),
('Kashi Vishwanath Temple', 'Varanasi, Uttar Pradesh', 'Uttar Pradesh', 'Varanasi', 'One of the most famous Hindu temples dedicated to Lord Shiva.', 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800', 4.9, 'Temple'),

-- Maharashtra Details
('Gateway of India', 'Mumbai, Maharashtra', 'Maharashtra', 'Mumbai', 'An iconic arch monument built during the British Raj in Mumbai.', 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800', 4.7, 'Monument'),
('Ajanta Caves', 'Aurangabad, Maharashtra', 'Maharashtra', 'Aurangabad', 'Rock-cut Buddhist cave monuments with ancient paintings and sculptures.', 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800', 4.8, 'Caves'),
('Marine Drive', 'Mumbai, Maharashtra', 'Maharashtra', 'Mumbai', 'A 3.6 km arc-shaped boulevard along the coast, known as the Queen''s Necklace.', 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=800', 4.6, 'Beach'),
('Elephanta Caves', 'Mumbai, Maharashtra', 'Maharashtra', 'Mumbai', 'Ancient cave temples dedicated to Lord Shiva on Elephanta Island.', 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800', 4.5, 'Caves'),
('Shaniwar Wada', 'Pune, Maharashtra', 'Maharashtra', 'Pune', 'A historic fortification that was the seat of the Peshwas.', 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800', 4.4, 'Fort'),
('Aga Khan Palace', 'Pune, Maharashtra', 'Maharashtra', 'Pune', 'A monument of historical importance, where Mahatma Gandhi was imprisoned.', 'https://images.unsplash.com/photo-1506038634487-60a69ae4b7b1?w=800', 4.5, 'Palace'),

-- Karnataka Details
('Mysore Palace', 'Mysuru, Karnataka', 'Karnataka', 'Mysuru', 'A historical palace known for its Indo-Saracenic architecture.', 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800', 4.8, 'Palace'),
('Bangalore Palace', 'Bengaluru, Karnataka', 'Karnataka', 'Bengaluru', 'Tudor-style palace inspired by England''s Windsor Castle.', 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800', 4.4, 'Palace'),
('Lalbagh Botanical Garden', 'Bengaluru, Karnataka', 'Karnataka', 'Bengaluru', 'A botanical garden with rare plants and a famous glass house.', 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800', 4.5, 'Garden'),
('Chamundi Hills', 'Mysuru, Karnataka', 'Karnataka', 'Mysuru', 'A hill with the famous Chamundeshwari Temple at its peak.', 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800', 4.5, 'Hill'),

-- Tamil Nadu Details
('Meenakshi Temple', 'Madurai, Tamil Nadu', 'Tamil Nadu', 'Madurai', 'A historic Hindu temple with stunning Dravidian architecture.', 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800', 4.9, 'Temple'),
('Marina Beach', 'Chennai, Tamil Nadu', 'Tamil Nadu', 'Chennai', 'One of the longest urban beaches in the world.', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', 4.5, 'Beach'),
('Kapaleeshwarar Temple', 'Chennai, Tamil Nadu', 'Tamil Nadu', 'Chennai', 'An ancient Dravidian-style temple dedicated to Lord Shiva.', 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800', 4.6, 'Temple'),

-- West Bengal Details
('Victoria Memorial', 'Kolkata, West Bengal', 'West Bengal', 'Kolkata', 'A magnificent memorial built in memory of Queen Victoria.', 'https://images.unsplash.com/photo-1558431382-27f41e176f5c?w=800', 4.7, 'Monument'),
('Darjeeling', 'Darjeeling, West Bengal', 'West Bengal', 'Darjeeling', 'Queen of the Hills, famous for tea gardens and Himalayan views.', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800', 4.8, 'Hill Station'),
('Howrah Bridge', 'Kolkata, West Bengal', 'West Bengal', 'Kolkata', 'An iconic cantilever bridge over the Hooghly River.', 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=800', 4.5, 'Bridge'),
('Tiger Hill', 'Darjeeling, West Bengal', 'West Bengal', 'Darjeeling', 'Famous for sunrise views over Mt. Kanchenjunga.', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800', 4.8, 'Hill'),
('Darjeeling Himalayan Railway', 'Darjeeling, West Bengal', 'West Bengal', 'Darjeeling', 'A UNESCO World Heritage Site, the famous "Toy Train".', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', 4.7, 'Heritage'),

-- Ladakh Details
('Pangong Lake', 'Ladakh', 'Ladakh', 'Leh', 'A stunning high-altitude lake known for its changing blue shades.', 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800', 4.9, 'Lake'),
('Thiksey Monastery', 'Ladakh', 'Ladakh', 'Leh', 'A twelve-storey complex resembling the Potala Palace in Lhasa.', 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800', 4.7, 'Monastery'),
('Magnetic Hill', 'Ladakh', 'Ladakh', 'Leh', 'A gravity hill where vehicles appear to roll uphill.', 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800', 4.3, 'Nature'),
('Leh Palace', 'Leh, Ladakh', 'Ladakh', 'Leh', 'A former royal palace offering panoramic views of Leh town.', 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800', 4.6, 'Palace'),
('Shanti Stupa', 'Leh, Ladakh', 'Ladakh', 'Leh', 'A white-domed Buddhist stupa on a hilltop with stunning views.', 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800', 4.7, 'Stupa'),

-- Uttarakhand Details
('Rishikesh', 'Rishikesh, Uttarakhand', 'Uttarakhand', 'Rishikesh', 'The Yoga Capital of the World, on the banks of the Ganges.', 'https://images.unsplash.com/photo-1482192505345-5655af888cc4?w=800', 4.7, 'Spiritual'),
('Nainital Lake', 'Nainital, Uttarakhand', 'Uttarakhand', 'Nainital', 'A beautiful pear-shaped lake surrounded by mountains.', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', 4.6, 'Lake'),
('Lakshman Jhula', 'Rishikesh, Uttarakhand', 'Uttarakhand', 'Rishikesh', 'An iconic iron suspension bridge across the Ganges.', 'https://images.unsplash.com/photo-1482192505345-5655af888cc4?w=800', 4.5, 'Bridge'),
('Triveni Ghat', 'Rishikesh, Uttarakhand', 'Uttarakhand', 'Rishikesh', 'A sacred bathing spot where the Ganges, Yamuna, and Saraswati meet.', 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800', 4.6, 'Ghat'),
('Har Ki Pauri', 'Haridwar, Uttarakhand', 'Uttarakhand', 'Haridwar', 'A famous ghat on the banks of the Ganges, known for evening Ganga Aarti.', 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800', 4.8, 'Ghat')
ON CONFLICT DO NOTHING;
