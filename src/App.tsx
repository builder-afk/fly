import { useState, useEffect } from 'react';
import { Menu, X, PlaneTakeoff, PlaneLanding, ArrowLeftRight, Calendar, Search, ChevronDown, Armchair, MapPin, Building2, Car, Train, Users, Sparkles, CheckCircle2, Plus, Minus, Mail, Lock, Eye, EyeOff, LogOut, User, LayoutDashboard, Phone, Globe, ShieldCheck, Clock, Save, ArrowLeft, Bot, Send, RefreshCw, Maximize2, Minimize2, MessageSquare, FileText, Bus, Ship, Compass, Palmtree, Home, BadgeCheck, Ticket, Anchor, Filter, Check } from 'lucide-react';

export type CategoryType =
  | 'Flights'
  | 'Hotels'
  | 'Homestays & Villas'
  | 'Holiday Packages'
  | 'Tours & Attractions'
  | 'Buses'
  | 'Trains'
  | 'Cruise'
  | 'Visa'
  | 'Cars';

const VIDEOS = [
  { url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081127_0992a171-d3c6-4978-8213-0ec5df8b6d63.mp4', label: 'Golden Hour', mode: 'Flights' },
  { url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_092026_dd05b805-ea0f-40b2-8c52-332b88502592.mp4', label: 'Still Water', mode: 'Hotels' },
  { url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_092026_dd05b805-ea0f-40b2-8c52-332b88502592.mp4', label: 'Luxe Stays', mode: 'Homestays & Villas' },
  { url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081127_0992a171-d3c6-4978-8213-0ec5df8b6d63.mp4', label: 'Tropical Haven', mode: 'Holiday Packages' },
  { url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_080959_4cac5234-3573-464e-a5b7-76b94b8a7d61.mp4', label: 'Excursions', mode: 'Tours & Attractions' },
  { url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081042_df7202bf-bd80-4b2b-bbc6-1f09ba2870e9.mp4', label: 'Express Coach', mode: 'Buses' },
  { url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_080959_4cac5234-3573-464e-a5b7-76b94b8a7d61.mp4', label: 'Quiet Dawn', mode: 'Trains' },
  { url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_092026_dd05b805-ea0f-40b2-8c52-332b88502592.mp4', label: 'Ocean Voyage', mode: 'Cruise' },
  { url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081127_0992a171-d3c6-4978-8213-0ec5df8b6d63.mp4', label: 'Global Entry', mode: 'Visa' },
  { url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081042_df7202bf-bd80-4b2b-bbc6-1f09ba2870e9.mp4', label: 'Deep Woods', mode: 'Cars' },
];

const OVERLAY_IMAGE = 'https://soft-zoom-63098134.figma.site/_assets/v11/0b4a435b2df2747593c43d7a1c9b4578f7d8d90c.png';

const HEADLINES = [
  "Tell us where. We'll get you there.",
  "Stop searching. Start traveling.",
  'From "I need to go" to "You\'re booked."',
  "Think destination. We'll handle the journey.",
  "Travel by intention.",
  "From thought to ticket.",
  "The end of travel search.",
  "A destination, not a decision.",
  "Travel starts with a sentence."
];

// TOP 100 TOURIST COUNTRIES WITH MULTIPLE TOP CITIES PER COUNTRY
const TOP_100_COUNTRIES_WITH_CITIES = [
  { country: 'Japan', flag: '🇯🇵', cities: ['Kyoto', 'Tokyo', 'Osaka', 'Sapporo', 'Nara', 'Hiroshima', 'Fukuoka', 'Takayama', 'Hakone', 'Kobe', 'Kamakura', 'Kanazawa', 'Niseko', 'Okinawa'] },
  { country: 'India', flag: '🇮🇳', cities: ['New Delhi', 'Mumbai', 'Bengaluru', 'Goa', 'Jaipur', 'Udaipur', 'Agra', 'Varanasi', 'Kochi', 'Hyderabad', 'Kolkata', 'Chennai', 'Srinagar', 'Shimla', 'Rishikesh', 'Amritsar', 'Mysore', 'Darjeeling', 'Ladakh', 'Ayodhya', 'Pune', 'Ahmedabad', 'Lucknow', 'Indore', 'Dehradun'] },
  { country: 'United States', flag: '🇺🇸', cities: ['New York City', 'Los Angeles', 'Las Vegas', 'San Francisco', 'Miami', 'Orlando', 'Chicago', 'Honolulu', 'Seattle', 'Boston', 'Washington D.C.', 'Austin', 'New Orleans', 'San Diego', 'Denver'] },
  { country: 'France', flag: '🇫🇷', cities: ['Paris', 'Nice', 'Lyon', 'Marseille', 'Bordeaux', 'Strasbourg', 'Cannes', 'Toulouse', 'Chamonix', 'Biarritz', 'Avignon', 'Saint-Tropez'] },
  { country: 'Italy', flag: '🇮🇹', cities: ['Rome', 'Florence', 'Venice', 'Milan', 'Naples', 'Amalfi', 'Sorrento', 'Turin', 'Bologna', 'Verona', 'Capri', 'Palermo', 'Pisa', 'Lake Como'] },
  { country: 'Spain', flag: '🇪🇸', cities: ['Madrid', 'Barcelona', 'Seville', 'Valencia', 'Granada', 'Malaga', 'Ibiza', 'Palma de Mallorca', 'San Sebastian', 'Alicante', 'Cordoba', 'Tenerife'] },
  { country: 'United Kingdom', flag: '🇬🇧', cities: ['London', 'Edinburgh', 'Manchester', 'Oxford', 'Cambridge', 'Bath', 'Liverpool', 'York', 'Glasgow', 'Belfast'] },
  { country: 'Thailand', flag: '🇹🇭', cities: ['Bangkok', 'Phuket', 'Chiang Mai', 'Pattaya', 'Koh Samui', 'Krabi', 'Hua Hin', 'Ayutthaya', 'Koh Phangan', 'Pai'] },
  { country: 'Indonesia', flag: '🇮🇩', cities: ['Bali (Ubud)', 'Seminyak', 'Canggu', 'Jakarta', 'Yogyakarta', 'Lombok', 'Bandung', 'Surabaya', 'Komodo Island'] },
  { country: 'United Arab Emirates', flag: '🇦🇪', cities: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ras Al Khaimah', 'Al Ain'] },
  { country: 'Switzerland', flag: '🇨🇭', cities: ['Zurich', 'Geneva', 'Lucerne', 'Zermatt', 'Interlaken', 'Basel', 'Lausanne', 'St. Moritz', 'Lugano'] },
  { country: 'Australia', flag: '🇦🇺', cities: ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Cairns', 'Gold Coast', 'Adelaide', 'Hobart', 'Byron Bay'] },
  { country: 'Greece', flag: '🇬🇷', cities: ['Athens', 'Santorini', 'Mykonos', 'Crete', 'Rhodes', 'Corfu', 'Thessaloniki', 'Zakynthos'] },
  { country: 'Turkey', flag: '🇹🇷', cities: ['Istanbul', 'Antalya', 'Cappadocia', 'Bodrum', 'Izmir', 'Fethiye', 'Ankara', 'Bursa'] },
  { country: 'Germany', flag: '🇩🇪', cities: ['Berlin', 'Munich', 'Frankfurt', 'Hamburg', 'Cologne', 'Dresden', 'Heidelberg', 'Stuttgart', 'Nuremberg'] },
  { country: 'Mexico', flag: '🇲🇽', cities: ['Mexico City', 'Cancún', 'Playa del Carmen', 'Cabo San Lucas', 'Puerto Vallarta', 'Oaxaca', 'Guadalajara', 'San Miguel de Allende', 'Tulum'] },
  { country: 'Canada', flag: '🇨🇦', cities: ['Toronto', 'Vancouver', 'Montreal', 'Quebec City', 'Banff', 'Calgary', 'Victoria', 'Niagara Falls', 'Whistler'] },
  { country: 'Brazil', flag: '🇧🇷', cities: ['Rio de Janeiro', 'São Paulo', 'Salvador', 'Florianópolis', 'Foz do Iguaçu', 'Fortaleza', 'Recife', 'Manaus'] },
  { country: 'Egypt', flag: '🇪🇬', cities: ['Cairo', 'Luxor', 'Aswan', 'Sharm El Sheikh', 'Hurghada', 'Alexandria', 'Dahab'] },
  { country: 'South Africa', flag: '🇿🇦', cities: ['Cape Town', 'Johannesburg', 'Durban', 'Kruger National Park', 'Stellenbosch', 'Port Elizabeth', 'Pretoria'] },
  { country: 'Singapore', flag: '🇸🇬', cities: ['Singapore', 'Sentosa Island', 'Marina Bay'] },
  { country: 'South Korea', flag: '🇰🇷', cities: ['Seoul', 'Busan', 'Jeju Island', 'Incheon', 'Gyeongju', 'Gangneung'] },
  { country: 'Vietnam', flag: '🇻🇳', cities: ['Hanoi', 'Ho Chi Minh City', 'Da Nang', 'Hoi An', 'Ha Long Bay', 'Nha Trang', 'Phu Quoc', 'Sapa', 'Hue'] },
  { country: 'Malaysia', flag: '🇲🇾', cities: ['Kuala Lumpur', 'Penang', 'Langkawi', 'Malacca', 'Kota Kinabalu', 'Ipoh', 'Johor Bahru'] },
  { country: 'Morocco', flag: '🇲🇦', cities: ['Marrakech', 'Casablanca', 'Fes', 'Chefchaouen', 'Tangier', 'Agadir', 'Rabat', 'Essaouira'] },
  { country: 'Peru', flag: '🇵🇪', cities: ['Lima', 'Cusco', 'Machu Picchu', 'Arequipa', 'Puno', 'Iquitos'] },
  { country: 'Argentina', flag: '🇦🇷', cities: ['Buenos Aires', 'Bariloche', 'Mendoza', 'Ushuaia', 'El Calafate', 'Córdoba', 'Iguazú', 'Salta'] },
  { country: 'Austria', flag: '🇦🇹', cities: ['Vienna', 'Salzburg', 'Innsbruck', 'Graz', 'Linz', 'Hallstatt', 'Zell am See'] },
  { country: 'Portugal', flag: '🇵🇹', cities: ['Lisbon', 'Porto', 'Faro (Algarve)', 'Sintra', 'Funchal (Madeira)', 'Coimbra', 'Lagos'] },
  { country: 'Netherlands', flag: '🇳🇱', cities: ['Amsterdam', 'Rotterdam', 'The Hague', 'Utrecht', 'Eindhoven', 'Maastricht'] },
  { country: 'Saudi Arabia', flag: '🇸🇦', cities: ['Riyadh', 'Jeddah', 'Mecca', 'Medina', 'AlUla', 'Dammam'] },
  { country: 'Maldives', flag: '🇲🇻', cities: ['Malé', 'South Ari Atoll', 'Baa Atoll', 'Maafushi', 'Hulhumalé'] },
  { country: 'Czech Republic', flag: '🇨🇿', cities: ['Prague', 'Cesky Krumlov', 'Brno', 'Karlovy Vary', 'Pilsen'] },
  { country: 'Hungary', flag: '🇭🇺', cities: ['Budapest', 'Debrecen', 'Szeged', 'Eger', 'Lake Balaton'] },
  { country: 'Croatia', flag: '🇭🇷', cities: ['Dubrovnik', 'Split', 'Zagreb', 'Hvar', 'Zadar', 'Rovinj', 'Pula', 'Plitvice Lakes'] },
  { country: 'Norway', flag: '🇳🇴', cities: ['Oslo', 'Bergen', 'Tromsø', 'Stavanger', 'Trondheim', 'Lofoten Islands', 'Ålesund'] },
  { country: 'Sweden', flag: '🇸🇪', cities: ['Stockholm', 'Gothenburg', 'Malmö', 'Kiruna', 'Uppsala'] },
  { country: 'Denmark', flag: '🇩🇰', cities: ['Copenhagen', 'Aarhus', 'Odense', 'Aalborg', 'Elsinore'] },
  { country: 'Finland', flag: '🇫🇮', cities: ['Helsinki', 'Rovaniemi (Lapland)', 'Tampere', 'Turku', 'Porvoo'] },
  { country: 'Iceland', flag: '🇮🇸', cities: ['Reykjavik', 'Akureyri', 'Vik', 'Keflavik', 'Höfn'] },
  { country: 'Ireland', flag: '🇮🇪', cities: ['Dublin', 'Galway', 'Cork', 'Killarney', 'Limerick', 'Kilkenny', 'Belfast'] },
  { country: 'New Zealand', flag: '🇳🇿', cities: ['Auckland', 'Queenstown', 'Wellington', 'Christchurch', 'Rotorua', 'Dunedin', 'Taupo'] },
  { country: 'Sri Lanka', flag: '🇱🇰', cities: ['Colombo', 'Kandy', 'Galle', 'Ella', 'Nuwara Eliya', 'Sigiriya', 'Bentota'] },
  { country: 'Nepal', flag: '🇳🇵', cities: ['Kathmandu', 'Pokhara', 'Chitwan', 'Lumbini', 'Nagarkot'] },
  { country: 'Oman', flag: '🇴🇲', cities: ['Muscat', 'Salalah', 'Nizwa', 'Sohar', 'Sur'] },
  { country: 'Qatar', flag: '🇶🇦', cities: ['Doha', 'Al Wakrah', 'Al Khor'] },
  { country: 'Jordan', flag: '🇯🇴', cities: ['Amman', 'Petra', 'Wadi Rum', 'Aqaba', 'Dead Sea'] },
  { country: 'Israel', flag: '🇮🇱', cities: ['Tel Aviv', 'Jerusalem', 'Haifa', 'Eilat', 'Tiberias'] },
  { country: 'Philippines', flag: '🇵🇭', cities: ['Manila', 'Boracay', 'Cebu', 'El Nido (Palawan)', 'Coron', 'Siargao', 'Bohol'] },
  { country: 'Cambodia', flag: '🇰🇭', cities: ['Siem Reap (Angkor Wat)', 'Phnom Penh', 'Sihanoukville', 'Kampot'] },
  { country: 'Laos', flag: '🇱🇦', cities: ['Luang Prabang', 'Vientiane', 'Vang Vieng', 'Pakse'] },
  { country: 'Colombia', flag: '🇨🇴', cities: ['Bogotá', 'Medellín', 'Cartagena', 'Cali', 'Santa Marta', 'San Andrés'] },
  { country: 'Chile', flag: '🇨🇱', cities: ['Santiago', 'Valparaíso', 'San Pedro de Atacama', 'Puerto Natales', 'Viña del Mar'] },
  { country: 'Ecuador', flag: '🇪🇨', cities: ['Quito', 'Guayaquil', 'Galápagos Islands', 'Cuenca', 'Baños'] },
  { country: 'Costa Rica', flag: '🇨🇷', cities: ['San José', 'Tamarindo', 'La Fortuna (Arenal)', 'Manuel Antonio', 'Monteverde'] },
  { country: 'Panama', flag: '🇵🇦', cities: ['Panama City', 'Bocas del Toro', 'Boquete', 'San Blas Islands'] },
  { country: 'Jamaica', flag: '🇯🇲', cities: ['Montego Bay', 'Kingston', 'Negril', 'Ocho Rios'] },
  { country: 'Dominican Republic', flag: '🇩🇴', cities: ['Punta Cana', 'Santo Domingo', 'Puerto Plata', 'Las Terrenas'] },
  { country: 'Bahamas', flag: '🇧🇸', cities: ['Nassau', 'Paradise Island', 'Exuma', 'Freeport'] },
  { country: 'Fiji', flag: '🇫🇯', cities: ['Nadi', 'Suva', 'Mamanuca Islands', 'Coral Coast'] },
  { country: 'French Polynesia', flag: '🇵🇫', cities: ['Tahiti', 'Bora Bora', 'Moorea', 'Rangiroa'] },
  { country: 'Belgium', flag: '🇧🇪', cities: ['Brussels', 'Bruges', 'Ghent', 'Antwerp', 'Leuven'] },
  { country: 'Poland', flag: '🇵🇱', cities: ['Warsaw', 'Krakow', 'Gdansk', 'Wroclaw', 'Poznan'] },
  { country: 'Romania', flag: '🇷🇴', cities: ['Bucharest', 'Brasov', 'Cluj-Napoca', 'Sibiu', 'Timisoara'] },
  { country: 'Bulgaria', flag: '🇧🇬', cities: ['Sofia', 'Plovdiv', 'Varna', 'Burgas', 'Bansko'] },
  { country: 'Georgia', flag: '🇬🇪', cities: ['Tbilisi', 'Batumi', 'Kutaisi', 'Kazbegi', 'Signagi'] },
  { country: 'Armenia', flag: '🇦🇲', cities: ['Yerevan', 'Dilijan', 'Gyumri', 'Lake Sevan'] },
  { country: 'Uzbekistan', flag: '🇺🇿', cities: ['Tashkent', 'Samarkand', 'Bukhara', 'Khiva'] },
  { country: 'Kazakhstan', flag: '🇰🇿', cities: ['Almaty', 'Astana', 'Shymkent', 'Aktau'] },
  { country: 'Azerbaijan', flag: '🇦🇿', cities: ['Baku', 'Ganja', 'Gabala', 'Sheki'] },
  { country: 'Tunisia', flag: '🇹🇳', cities: ['Tunis', 'Hammamet', 'Sousse', 'Djerba', 'Sidi Bou Said'] },
  { country: 'Kenya', flag: '🇰🇪', cities: ['Nairobi', 'Mombasa', 'Maasai Mara', 'Diani Beach', 'Nakuru'] },
  { country: 'Tanzania', flag: '🇹🇿', cities: ['Zanzibar', 'Dar es Salaam', 'Kilimanjaro (Arusha)', 'Serengeti'] },
  { country: 'Mauritius', flag: '🇲🇺', cities: ['Port Louis', 'Grand Baie', 'Flic en Flac', 'Le Morne'] },
  { country: 'Seychelles', flag: '🇸🇨', cities: ['Mahé', 'Praslin', 'La Digue'] },
  { country: 'Madagascar', flag: '🇲🇬', cities: ['Antananarivo', 'Nosy Be', 'Morondava'] },
  { country: 'Zimbabwe', flag: '🇿🇼', cities: ['Victoria Falls', 'Harare', 'Bulawayo'] },
  { country: 'Namibia', flag: '🇳🇦', cities: ['Windhoek', 'Swakopmund', 'Sossusvlei', 'Etosha'] },
  { country: 'Botswana', flag: '🇧🇼', cities: ['Gaborone', 'Kasane', 'Chobe', 'Okavango Delta'] },
  { country: 'Rwanda', flag: '🇷🇼', cities: ['Kigali', 'Musanze (Volcanoes NP)', 'Lake Kivu'] },
  { country: 'Uganda', flag: '🇺🇬', cities: ['Kampala', 'Entebbe', 'Jinja', 'Bwindi Forest'] },
  { country: 'Luxembourg', flag: '🇱🇺', cities: ['Luxembourg City', 'Vianden', 'Echternach'] },
  { country: 'Monaco', flag: '🇲🇨', cities: ['Monte Carlo', 'Monaco-Ville'] },
  { country: 'Slovenia', flag: '🇸🇮', cities: ['Ljubljana', 'Lake Bled', 'Piran', 'Maribor'] },
  { country: 'Slovakia', flag: '🇸🇰', cities: ['Bratislava', 'High Tatras', 'Kosice'] },
  { country: 'Estonia', flag: '🇪🇪', cities: ['Tallinn', 'Tartu', 'Pärnu'] },
  { country: 'Latvia', flag: '🇱🇻', cities: ['Riga', 'Jūrmala', 'Sigulda'] },
  { country: 'Lithuania', flag: '🇱🇹', cities: ['Vilnius', 'Kaunas', 'Klaipėda'] },
  { country: 'Cyprus', flag: '🇨🇾', cities: ['Larnaca', 'Limassol', 'Paphos', 'Ayia Napa', 'Nicosia'] },
  { country: 'Malta', flag: '🇲🇹', cities: ['Valletta', 'Sliema', 'St. Julian\'s', 'Mdina', 'Gozo'] },
  { country: 'Albania', flag: '🇦🇱', cities: ['Tirana', 'Sarandë', 'Ksamil', 'Vlorë', 'Shkodër'] },
  { country: 'Montenegro', flag: '🇲🇪', cities: ['Kotor', 'Budva', 'Podgorica', 'Tivat', 'Herceg Novi'] },
  { country: 'Bosnia and Herzegovina', flag: '🇧🇦', cities: ['Sarajevo', 'Mostar', 'Banja Luka'] },
  { country: 'Serbia', flag: '🇷🇸', cities: ['Belgrade', 'Novi Sad', 'Niš'] },
  { country: 'North Macedonia', flag: '🇲🇰', cities: ['Skopje', 'Ohrid'] },
  { country: 'Guatemala', flag: '🇬🇹', cities: ['Antigua', 'Guatemala City', 'Lake Atitlán', 'Tikal'] },
  { country: 'Belize', flag: '🇧🇿', cities: ['Belize City', 'San Pedro (Ambergris Caye)', 'Caye Caulker'] },
  { country: 'Uruguay', flag: '🇺🇾', cities: ['Montevideo', 'Punta del Este', 'Colonia del Sacramento'] },
  { country: 'Bolivia', flag: '🇧🇴', cities: ['La Paz', 'Uyuni (Salt Flats)', 'Santa Cruz', 'Sucre'] },
  { country: 'Puerto Rico', flag: '🇵🇷', cities: ['San Juan', 'Ponce', 'Culebra', 'Rincon'] }
];

// TOP 35 BUSIEST AIRPORTS IN INDIA
const INDIA_AIRPORTS = [
  { rank: '#1 India', name: 'Indira Gandhi International Airport', code: 'DEL', city: 'New Delhi', country: 'India', flag: '🇮🇳' },
  { rank: '#2 India', name: 'Chhatrapati Shivaji Maharaj International Airport', code: 'BOM', city: 'Mumbai', country: 'India', flag: '🇮🇳' },
  { rank: '#3 India', name: 'Kempegowda International Airport', code: 'BLR', city: 'Bengaluru', country: 'India', flag: '🇮🇳' },
  { rank: '#4 India', name: 'Rajiv Gandhi International Airport', code: 'HYD', city: 'Hyderabad', country: 'India', flag: '🇮🇳' },
  { rank: '#5 India', name: 'Netaji Subhash Chandra Bose International Airport', code: 'CCU', city: 'Kolkata', country: 'India', flag: '🇮🇳' },
  { rank: '#6 India', name: 'Chennai International Airport', code: 'MAA', city: 'Chennai', country: 'India', flag: '🇮🇳' },
  { rank: '#7 India', name: 'Cochin International Airport', code: 'COK', city: 'Kochi', country: 'India', flag: '🇮🇳' },
  { rank: '#8 India', name: 'Sardar Vallabhbhai Patel International Airport', code: 'AMD', city: 'Ahmedabad', country: 'India', flag: '🇮🇳' },
  { rank: '#9 India', name: 'Dabolim Airport / Goa International', code: 'GOI', city: 'Goa', country: 'India', flag: '🇮🇳' },
  { rank: '#10 India', name: 'Manohar International Airport (Mopa)', code: 'GOX', city: 'Goa (Mopa)', country: 'India', flag: '🇮🇳' },
  { rank: '#11 India', name: 'Pune International Airport', code: 'PNQ', city: 'Pune', country: 'India', flag: '🇮🇳' },
  { rank: '#12 India', name: 'Chaudhary Charan Singh International Airport', code: 'LKO', city: 'Lucknow', country: 'India', flag: '🇮🇳' },
  { rank: '#13 India', name: 'Jaipur International Airport', code: 'JAI', city: 'Jaipur', country: 'India', flag: '🇮🇳' },
  { rank: '#14 India', name: 'Trivandrum International Airport', code: 'TRV', city: 'Thiruvananthapuram', country: 'India', flag: '🇮🇳' },
  { rank: '#15 India', name: 'Sri Guru Ram Dass Jee International Airport', code: 'ATQ', city: 'Amritsar', country: 'India', flag: '🇮🇳' },
  { rank: '#16 India', name: 'Lok Nayak Jayaprakash Airport', code: 'PAT', city: 'Patna', country: 'India', flag: '🇮🇳' },
  { rank: '#17 India', name: 'Shaheed Bhagat Singh International Airport', code: 'IXC', city: 'Chandigarh', country: 'India', flag: '🇮🇳' },
  { rank: '#18 India', name: 'Biju Patnaik International Airport', code: 'BBI', city: 'Bhubaneswar', country: 'India', flag: '🇮🇳' },
  { rank: '#19 India', name: 'Lokpriya Gopinath Bordoloi International Airport', code: 'GAU', city: 'Guwahati', country: 'India', flag: '🇮🇳' },
  { rank: '#20 India', name: 'Visakhapatnam International Airport', code: 'VTZ', city: 'Visakhapatnam', country: 'India', flag: '🇮🇳' },
  { rank: '#21 India', name: 'Devi Ahilya Bai Holkar Airport', code: 'IDR', city: 'Indore', country: 'India', flag: '🇮🇳' },
  { rank: '#22 India', name: 'Dr. Babasaheb Ambedkar International Airport', code: 'NAG', city: 'Nagpur', country: 'India', flag: '🇮🇳' },
  { rank: '#23 India', name: 'Sheikh ul-Alam International Airport', code: 'SXR', city: 'Srinagar', country: 'India', flag: '🇮🇳' },
  { rank: '#24 India', name: 'Bagdogra International Airport', code: 'IXB', city: 'Siliguri / Darjeeling', country: 'India', flag: '🇮🇳' },
  { rank: '#25 India', name: 'Swami Vivekananda Airport', code: 'RPR', city: 'Raipur', country: 'India', flag: '🇮🇳' },
  { rank: '#26 India', name: 'Coimbatore International Airport', code: 'CJB', city: 'Coimbatore', country: 'India', flag: '🇮🇳' },
  { rank: '#27 India', name: 'Tiruchirappalli International Airport', code: 'TRZ', city: 'Tiruchirappalli', country: 'India', flag: '🇮🇳' },
  { rank: '#28 India', name: 'Madurai Airport', code: 'IXM', city: 'Madurai', country: 'India', flag: '🇮🇳' },
  { rank: '#29 India', name: 'Lal Bahadur Shastri International Airport', code: 'VNS', city: 'Varanasi', country: 'India', flag: '🇮🇳' },
  { rank: '#30 India', name: 'Calicut International Airport', code: 'CCJ', city: 'Kozhikode', country: 'India', flag: '🇮🇳' },
  { rank: '#31 India', name: 'Raja Bhoj Airport', code: 'BHO', city: 'Bhopal', country: 'India', flag: '🇮🇳' },
  { rank: '#32 India', name: 'Jammu Airport (Satwari)', code: 'IXJ', city: 'Jammu', country: 'India', flag: '🇮🇳' },
  { rank: '#33 India', name: 'Maharishi Valmiki International Airport', code: 'AYJ', city: 'Ayodhya', country: 'India', flag: '🇮🇳' },
  { rank: '#34 India', name: 'Birsa Munda Airport', code: 'IXR', city: 'Ranchi', country: 'India', flag: '🇮🇳' },
  { rank: '#35 India', name: 'Jolly Grant Airport', code: 'DED', city: 'Dehradun', country: 'India', flag: '🇮🇳' }
];

// TOP 100 BUSIEST AIRPORTS WORLDWIDE
const WORLD_AIRPORTS = [
  { rank: '#1 World', name: 'Hartsfield–Jackson Atlanta International Airport', code: 'ATL', city: 'Atlanta', country: 'United States', flag: '🇺🇸' },
  { rank: '#2 World', name: 'Dubai International Airport', code: 'DXB', city: 'Dubai', country: 'UAE', flag: '🇦🇪' },
  { rank: '#3 World', name: 'Tokyo Haneda Airport', code: 'HND', city: 'Tokyo', country: 'Japan', flag: '🇯🇵' },
  { rank: '#4 World', name: 'London Heathrow Airport', code: 'LHR', city: 'London', country: 'United Kingdom', flag: '🇬🇧' },
  { rank: '#5 World', name: 'Dallas/Fort Worth International Airport', code: 'DFW', city: 'Dallas', country: 'United States', flag: '🇺🇸' },
  { rank: '#6 World', name: 'Denver International Airport', code: 'DEN', city: 'Denver', country: 'United States', flag: '🇺🇸' },
  { rank: '#7 World', name: 'Istanbul Airport', code: 'IST', city: 'Istanbul', country: 'Turkey', flag: '🇹🇷' },
  { rank: '#8 World', name: 'Los Angeles International Airport', code: 'LAX', city: 'Los Angeles', country: 'United States', flag: '🇺🇸' },
  { rank: '#9 World', name: 'Chicago O\'Hare International Airport', code: 'ORD', city: 'Chicago', country: 'United States', flag: '🇺🇸' },
  { rank: '#10 World', name: 'Indira Gandhi International Airport', code: 'DEL', city: 'New Delhi', country: 'India', flag: '🇮🇳' },
  { rank: '#11 World', name: 'Paris Charles de Gaulle Airport', code: 'CDG', city: 'Paris', country: 'France', flag: '🇫🇷' },
  { rank: '#12 World', name: 'Guangzhou Baiyun International Airport', code: 'CAN', city: 'Guangzhou', country: 'China', flag: '🇨🇳' },
  { rank: '#13 World', name: 'John F. Kennedy International Airport', code: 'JFK', city: 'New York', country: 'United States', flag: '🇺🇸' },
  { rank: '#14 World', name: 'Amsterdam Airport Schiphol', code: 'AMS', city: 'Amsterdam', country: 'Netherlands', flag: '🇳🇱' },
  { rank: '#15 World', name: 'Madrid–Barajas Airport', code: 'MAD', city: 'Madrid', country: 'Spain', flag: '🇪🇸' },
  { rank: '#16 World', name: 'Frankfurt Airport', code: 'FRA', city: 'Frankfurt', country: 'Germany', flag: '🇩🇪' },
  { rank: '#17 World', name: 'Singapore Changi Airport', code: 'SIN', city: 'Singapore', country: 'Singapore', flag: '🇸🇬' },
  { rank: '#18 World', name: 'Incheon International Airport', code: 'ICN', city: 'Seoul', country: 'South Korea', flag: '🇰🇷' },
  { rank: '#19 World', name: 'Shanghai Pudong International Airport', code: 'PVG', city: 'Shanghai', country: 'China', flag: '🇨🇳' },
  { rank: '#20 World', name: 'Charlotte Douglas International Airport', code: 'CLT', city: 'Charlotte', country: 'United States', flag: '🇺🇸' },
  { rank: '#21 World', name: 'Beijing Capital International Airport', code: 'PEK', city: 'Beijing', country: 'China', flag: '🇨🇳' },
  { rank: '#22 World', name: 'Shenzhen Bao\'an International Airport', code: 'SZX', city: 'Shenzhen', country: 'China', flag: '🇨🇳' },
  { rank: '#23 World', name: 'Miami International Airport', code: 'MIA', city: 'Miami', country: 'United States', flag: '🇺🇸' },
  { rank: '#24 World', name: 'Suvarnabhumi Airport', code: 'BKK', city: 'Bangkok', country: 'Thailand', flag: '🇹🇭' },
  { rank: '#25 World', name: 'San Francisco International Airport', code: 'SFO', city: 'San Francisco', country: 'United States', flag: '🇺🇸' },
  { rank: '#26 World', name: 'Seattle–Tacoma International Airport', code: 'SEA', city: 'Seattle', country: 'United States', flag: '🇺🇸' },
  { rank: '#27 World', name: 'Orlando International Airport', code: 'MCO', city: 'Orlando', country: 'United States', flag: '🇺🇸' },
  { rank: '#28 World', name: 'Chengdu Tianfu International Airport', code: 'TFU', city: 'Chengdu', country: 'China', flag: '🇨🇳' },
  { rank: '#29 World', name: 'Harry Reid International Airport', code: 'LAS', city: 'Las Vegas', country: 'United States', flag: '🇺🇸' },
  { rank: '#30 World', name: 'Josep Tarradellas Barcelona–El Prat Airport', code: 'BCN', city: 'Barcelona', country: 'Spain', flag: '🇪🇸' },
  { rank: '#31 World', name: 'Hamad International Airport', code: 'DOH', city: 'Doha', country: 'Qatar', flag: '🇶🇦' },
  { rank: '#32 World', name: 'Chhatrapati Shivaji Maharaj International Airport', code: 'BOM', city: 'Mumbai', country: 'India', flag: '🇮🇳' },
  { rank: '#33 World', name: 'Kuala Lumpur International Airport', code: 'KUL', city: 'Kuala Lumpur', country: 'Malaysia', flag: '🇲🇾' },
  { rank: '#34 World', name: 'Toronto Pearson International Airport', code: 'YYZ', city: 'Toronto', country: 'Canada', flag: '🇨🇦' },
  { rank: '#35 World', name: 'Soekarno–Hatta International Airport', code: 'CGK', city: 'Jakarta', country: 'Indonesia', flag: '🇮🇩' },
  { rank: '#36 World', name: 'Rome–Fiumicino Leonardo da Vinci Airport', code: 'FCO', city: 'Rome', country: 'Italy', flag: '🇮🇹' },
  { rank: '#37 World', name: 'Sydney Kingsford Smith Airport', code: 'SYD', city: 'Sydney', country: 'Australia', flag: '🇦🇺' },
  { rank: '#38 World', name: 'Melbourne Airport', code: 'MEL', city: 'Melbourne', country: 'Australia', flag: '🇦🇺' },
  { rank: '#39 World', name: 'London Gatwick Airport', code: 'LGW', city: 'London', country: 'United Kingdom', flag: '🇬🇧' },
  { rank: '#40 World', name: 'Munich Airport', code: 'MUC', city: 'Munich', country: 'Germany', flag: '🇩🇪' },
  { rank: '#41 World', name: 'São Paulo/Guarulhos International Airport', code: 'GRU', city: 'São Paulo', country: 'Brazil', flag: '🇧🇷' },
  { rank: '#42 World', name: 'Mexico City International Airport', code: 'MEX', city: 'Mexico City', country: 'Mexico', flag: '🇲🇽' },
  { rank: '#43 World', name: 'Taiwan Taoyuan International Airport', code: 'TPE', city: 'Taipei', country: 'Taiwan', flag: '🇹🇼' },
  { rank: '#44 World', name: 'Hong Kong International Airport', code: 'HKG', city: 'Hong Kong', country: 'Hong Kong SAR', flag: '🇭🇰' },
  { rank: '#45 World', name: 'Narita International Airport', code: 'NRT', city: 'Tokyo', country: 'Japan', flag: '🇯🇵' },
  { rank: '#46 World', name: 'Zurich Airport', code: 'ZRH', city: 'Zurich', country: 'Switzerland', flag: '🇨🇭' },
  { rank: '#47 World', name: 'Vienna International Airport', code: 'VIE', city: 'Vienna', country: 'Austria', flag: '🇦🇹' },
  { rank: '#48 World', name: 'Copenhagen Airport', code: 'CPH', city: 'Copenhagen', country: 'Denmark', flag: '🇩🇰' },
  { rank: '#49 World', name: 'Dublin Airport', code: 'DUB', city: 'Dublin', country: 'Ireland', flag: '🇮🇪' },
  { rank: '#50 World', name: 'Manchester Airport', code: 'MAN', city: 'Manchester', country: 'United Kingdom', flag: '🇬🇧' },
  { rank: '#51 World', name: 'Humberto Delgado Airport', code: 'LIS', city: 'Lisbon', country: 'Portugal', flag: '🇵🇹' },
  { rank: '#52 World', name: 'Brussels Airport', code: 'BRU', city: 'Brussels', country: 'Belgium', flag: '🇧🇪' },
  { rank: '#53 World', name: 'Athens International Airport', code: 'ATH', city: 'Athens', country: 'Greece', flag: '🇬🇷' },
  { rank: '#54 World', name: 'Oslo Airport, Gardermoen', code: 'OSL', city: 'Oslo', country: 'Norway', flag: '🇳🇴' },
  { rank: '#55 World', name: 'Stockholm Arlanda Airport', code: 'ARN', city: 'Stockholm', country: 'Sweden', flag: '🇸🇪' },
  { rank: '#56 World', name: 'Helsinki Airport', code: 'HEL', city: 'Helsinki', country: 'Finland', flag: '🇫🇮' },
  { rank: '#57 World', name: 'Kempegowda International Airport', code: 'BLR', city: 'Bengaluru', country: 'India', flag: '🇮🇳' },
  { rank: '#58 World', name: 'Cairo International Airport', code: 'CAI', city: 'Cairo', country: 'Egypt', flag: '🇪🇬' },
  { rank: '#59 World', name: 'King Abdulaziz International Airport', code: 'JED', city: 'Jeddah', country: 'Saudi Arabia', flag: '🇸🇦' },
  { rank: '#60 World', name: 'King Khalid International Airport', code: 'RUH', city: 'Riyadh', country: 'Saudi Arabia', flag: '🇸🇦' },
  { rank: '#61 World', name: 'Muscat International Airport', code: 'MCT', city: 'Muscat', country: 'Oman', flag: '🇴🇲' },
  { rank: '#62 World', name: 'Zayed International Airport', code: 'AUH', city: 'Abu Dhabi', country: 'UAE', flag: '🇦🇪' },
  { rank: '#63 World', name: 'Vancouver International Airport', code: 'YVR', city: 'Vancouver', country: 'Canada', flag: '🇨🇦' },
  { rank: '#64 World', name: 'Montréal–Trudeau International Airport', code: 'YUL', city: 'Montreal', country: 'Canada', flag: '🇨🇦' },
  { rank: '#65 World', name: 'Boston Logan International Airport', code: 'BOS', city: 'Boston', country: 'United States', flag: '🇺🇸' },
  { rank: '#66 World', name: 'Minneapolis–Saint Paul International Airport', code: 'MSP', city: 'Minneapolis', country: 'United States', flag: '🇺🇸' },
  { rank: '#67 World', name: 'Detroit Metropolitan Wayne County Airport', code: 'DTW', city: 'Detroit', country: 'United States', flag: '🇺🇸' },
  { rank: '#68 World', name: 'Philadelphia International Airport', code: 'PHL', city: 'Philadelphia', country: 'United States', flag: '🇺🇸' },
  { rank: '#69 World', name: 'LaGuardia Airport', code: 'LGA', city: 'New York', country: 'United States', flag: '🇺🇸' },
  { rank: '#70 World', name: 'Newark Liberty International Airport', code: 'EWR', city: 'Newark', country: 'United States', flag: '🇺🇸' },
  { rank: '#71 World', name: 'Washington Dulles International Airport', code: 'IAD', city: 'Washington D.C.', country: 'United States', flag: '🇺🇸' },
  { rank: '#72 World', name: 'Ronald Reagan Washington National Airport', code: 'DCA', city: 'Washington D.C.', country: 'United States', flag: '🇺🇸' },
  { rank: '#73 World', name: 'Fort Lauderdale–Hollywood International Airport', code: 'FLL', city: 'Fort Lauderdale', country: 'United States', flag: '🇺🇸' },
  { rank: '#74 World', name: 'Baltimore/Washington International Thurgood Marshall Airport', code: 'BWI', city: 'Baltimore', country: 'United States', flag: '🇺🇸' },
  { rank: '#75 World', name: 'Salt Lake City International Airport', code: 'SLC', city: 'Salt Lake City', country: 'United States', flag: '🇺🇸' },
  { rank: '#76 World', name: 'San Diego International Airport', code: 'SAN', city: 'San Diego', country: 'United States', flag: '🇺🇸' },
  { rank: '#77 World', name: 'Daniel K. Inouye International Airport', code: 'HNL', city: 'Honolulu', country: 'United States', flag: '🇺🇸' },
  { rank: '#78 World', name: 'Cancún International Airport', code: 'CUN', city: 'Cancún', country: 'Mexico', flag: '🇲🇽' },
  { rank: '#79 World', name: 'El Dorado International Airport', code: 'BOG', city: 'Bogotá', country: 'Colombia', flag: '🇨🇴' },
  { rank: '#80 World', name: 'Arturo Merino Benítez International Airport', code: 'SCL', city: 'Santiago', country: 'Chile', flag: '🇨🇱' },
  { rank: '#81 World', name: 'Jorge Chávez International Airport', code: 'LIM', city: 'Lima', country: 'Peru', flag: '🇵🇪' },
  { rank: '#82 World', name: 'Ministro Pistarini International Airport', code: 'EZE', city: 'Buenos Aires', country: 'Argentina', flag: '🇦🇷' },
  { rank: '#83 World', name: 'Rio de Janeiro/Galeão International Airport', code: 'GIG', city: 'Rio de Janeiro', country: 'Brazil', flag: '🇧🇷' },
  { rank: '#84 World', name: 'O. R. Tambo International Airport', code: 'JNB', city: 'Johannesburg', country: 'South Africa', flag: '🇿🇦' },
  { rank: '#85 World', name: 'Cape Town International Airport', code: 'CPT', city: 'Cape Town', country: 'South Africa', flag: '🇿🇦' },
  { rank: '#86 World', name: 'Mohammed V International Airport', code: 'CMN', city: 'Casablanca', country: 'Morocco', flag: '🇲🇦' },
  { rank: '#87 World', name: 'Jinnah International Airport', code: 'KHI', city: 'Karachi', country: 'Pakistan', flag: '🇵🇰' },
  { rank: '#88 World', name: 'Hazrat Shahjalal International Airport', code: 'DAC', city: 'Dhaka', country: 'Bangladesh', flag: '🇧🇩' },
  { rank: '#89 World', name: 'Tribhuvan International Airport', code: 'KTM', city: 'Kathmandu', country: 'Nepal', flag: '🇳🇵' },
  { rank: '#90 World', name: 'Bandaranaike International Airport', code: 'CMB', city: 'Colombo', country: 'Sri Lanka', flag: '🇱🇰' },
  { rank: '#91 World', name: 'Don Mueang International Airport', code: 'DMK', city: 'Bangkok', country: 'Thailand', flag: '🇹🇭' },
  { rank: '#92 World', name: 'Ngurah Rai International Airport', code: 'DPS', city: 'Bali', country: 'Indonesia', flag: '🇮🇩' },
  { rank: '#93 World', name: 'Kansai International Airport', code: 'KIX', city: 'Osaka', country: 'Japan', flag: '🇯🇵' },
  { rank: '#94 World', name: 'Fukuoka Airport', code: 'FUK', city: 'Fukuoka', country: 'Japan', flag: '🇯🇵' },
  { rank: '#95 World', name: 'Auckland Airport', code: 'AKL', city: 'Auckland', country: 'New Zealand', flag: '🇳🇿' },
  { rank: '#96 World', name: 'Ninoy Aquino International Airport', code: 'MNL', city: 'Manila', country: 'Philippines', flag: '🇵🇭' },
  { rank: '#97 World', name: 'Chongqing Jiangbei International Airport', code: 'CKG', city: 'Chongqing', country: 'China', flag: '🇨🇳' },
  { rank: '#98 World', name: 'Wuhan Tianhe International Airport', code: 'WUH', city: 'Wuhan', country: 'China', flag: '🇨🇳' },
  { rank: '#99 World', name: 'Kunming Changshui International Airport', code: 'KMG', city: 'Kunming', country: 'China', flag: '🇨🇳' },
  { rank: '#100 World', name: 'Xi\'an Xianyang International Airport', code: 'XIY', city: 'Xi\'an', country: 'China', flag: '🇨🇳' }
];

// INTERLEAVED SHUFFLED AIRPORT LIST (COMBINED 135 AIRPORTS)
const SHUFFLED_AIRPORTS = (() => {
  const india = INDIA_AIRPORTS.map(a => ({ name: a.city, code: a.code, country: a.country, airportName: a.name, rank: a.rank }));
  const world = WORLD_AIRPORTS.map(a => ({ name: a.city, code: a.code, country: a.country, airportName: a.name, rank: a.rank }));

  const combined: { name: string; code: string; country: string; airportName: string; rank: string }[] = [];
  const map = new Set<string>();

  let i = 0, j = 0;
  while (i < india.length || j < world.length) {
    if (i < india.length && !map.has(india[i].code)) {
      map.add(india[i].code);
      combined.push(india[i]);
    }
    i++;

    if (j < world.length && !map.has(world[j].code)) {
      map.add(world[j].code);
      combined.push(world[j]);
    }
    j++;

    if (j < world.length && !map.has(world[j].code)) {
      map.add(world[j].code);
      combined.push(world[j]);
    }
    j++;
  }
  return combined;
})();

const POPULAR_CITIES = SHUFFLED_AIRPORTS;

export const PACKAGE_THEMES = [
  { name: 'Last Minute Deals', icon: '⚡', desc: 'Urgent departure offers with up to 60% price drops' },
  { name: 'Offer Zone', icon: '🔥', desc: 'Special discounts & flash deals up to 50% off' },
  { name: 'Budget Friendly', icon: '🏷️', desc: 'Pocket-friendly packages with top value' },
  { name: 'Pilgrimage', icon: '🕉️', desc: 'Spiritual tours, holy shrines & sacred darshans' },
  { name: 'Fully Loaded', icon: '🌟', desc: 'All-inclusive flights, 5★ stays, transfers & meals' },
  { name: 'Curated Meals', icon: '🍽️', desc: 'Gourmet dining, chef specials & all meals included' },
  { name: 'Luxury Honeymoon', icon: '💍', desc: 'Romantic candlelight dinners & private villas' },
  { name: 'Family Vacation', icon: '👨‍👩‍👧‍👦', desc: 'Kid-friendly resorts, theme parks & fun activities' },
  { name: 'Adventure & Trekking', icon: '🏔️', desc: 'Mountain hiking, camping & thrill sports' },
  { name: 'Beach & Island', icon: '🏖️', desc: 'Crystal blue waters, snorkeling & overwater bungalows' },
  { name: 'Wildlife & Safari', icon: '🦁', desc: 'National parks, tiger reserves & safari drives' },
  { name: 'Cultural & Heritage', icon: '🏰', desc: 'Historical monuments, palaces & guided heritage walks' },
  { name: 'Wellness & Spa', icon: '🧘', desc: 'Ayurvedic healing, yoga retreats & relaxation' },
  { name: 'Solo Explorer', icon: '🎒', desc: 'Hostels, social meetups & self-guided routes' },
  { name: 'Cruise & Waterways', icon: '🚢', desc: 'Luxury ocean liners & scenic river cruises' }
];

export const HOMESTAY_PROPERTY_TYPES = [
  { name: 'Private Luxury Villa', icon: '🏡', desc: 'Infinity pool, private lawn & exclusive butler service' },
  { name: 'Beachfront Cottage', icon: '🏖️', desc: 'Direct sea view & private beach access' },
  { name: 'Heritage Haveli & Estate', icon: '🏰', desc: 'Royal courtyard, antique decor & cultural hospitality' },
  { name: 'Mountain Chalet & Cabin', icon: '🏔️', desc: 'Wooden interiors, cozy fireplace & alpine views' },
  { name: 'Eco Treehouse Retreat', icon: '🌲', desc: 'High canopy living surrounded by lush nature' },
  { name: 'Glamping & Luxury Tents', icon: '⛺', desc: 'Air-conditioned safari tents & bonfire nights' },
  { name: 'Pool Villa & Resort', icon: '🏊', desc: 'Private plunge pool & luxury resort amenities' },
  { name: 'Budget Homestay', icon: '🏷️', desc: 'Pocket-friendly local stays with home-cooked meals' },
  { name: 'Pet-Friendly Farmhouse', icon: '🐕', desc: 'Spacious gardens welcoming pets & families' },
  { name: 'Houseboat & Floating Stay', icon: '🚤', desc: 'Serene backwater cruising & waterfront dining' },
  { name: 'Serviced Apartment & Studio', icon: '🏙️', desc: 'Fully equipped kitchen, workspace & city center' },
  { name: 'Offer Zone / Flash Stay', icon: '🔥', desc: 'Exclusive villa deals with up to 50% discount' },
  { name: 'Last Minute Villa Deal', icon: '⚡', desc: 'Urgent weekend getaways with instant savings' }
];

export const TOUR_CATEGORIES = [
  { name: 'Guided Sightseeing', icon: '🎟️', desc: 'Skip-the-line monument entries & expert local guides' },
  { name: 'Theme Parks & Waterparks', icon: '🎢', desc: 'Disneyland, Universal Studios & thrill rides' },
  { name: 'Adventure & Extreme Sports', icon: '🪂', desc: 'Skydiving, scuba diving, ziplining & rafting' },
  { name: 'Day Trips & Excursions', icon: '🚌', desc: 'Full-day escorted coach & private vehicle tours' },
  { name: 'Cultural & Food Walks', icon: '🍜', desc: 'Street food tastings, night markets & walking tours' },
  { name: 'Water Sports & Boat Cruises', icon: '🚤', desc: 'Jet ski, catamaran sunset cruise & snorkeling' },
  { name: 'Museums & Art Galleries', icon: '🖼️', desc: 'Louvre, Vatican Museums & digital immersive art' },
  { name: 'Shows, Concerts & Nightlife', icon: '🎭', desc: 'Broadway, cabaret, theatre & VIP club access' },
  { name: 'Spa & Wellness Experiences', icon: '🧘', desc: 'Japanese Onsen hot springs & traditional therapy' },
  { name: 'Pilgrimage & Sacred Shrines', icon: '🕉️', desc: 'Ancient temples, holy shrines & spiritual walks' },
  { name: 'Nature & Wildlife Safaris', icon: '🦁', desc: 'Whale watching, sanctuary entries & wildlife safaris' },
  { name: 'Offer Zone / City Pass', icon: '🔥', desc: 'Multi-attraction combo passes up to 50% off' },
  { name: 'Last Minute Tour Deals', icon: '⚡', desc: 'Same-day instant booking & flash entry passes' }
];

export const TOP_150_CRUISE_PORTS = [
  // North America & Caribbean (35 ports)
  { name: 'Miami (PortMiami), United States', region: 'Florida & Caribbean', icon: '🌴' },
  { name: 'Port Everglades (Fort Lauderdale), United States', region: 'Florida & Bahamas', icon: '🚢' },
  { name: 'Port Canaveral (Orlando), United States', region: 'Florida & Bahamas', icon: '🚀' },
  { name: 'Nassau, Bahamas', region: 'Bahamas & Caribbean', icon: '🏝️' },
  { name: 'PerfectDay at CocoCay, Bahamas', region: 'Private Island Thrill', icon: '🌊' },
  { name: 'Castaway Cay, Bahamas', region: 'Disney Private Island', icon: '✨' },
  { name: 'Cozumel, Mexico', region: 'Western Caribbean', icon: '🍹' },
  { name: 'Costa Maya, Mexico', region: 'Mayan Riviera & Reefs', icon: '🗿' },
  { name: 'San Juan, Puerto Rico', region: 'Eastern Caribbean', icon: '🏰' },
  { name: 'St. Thomas (Charlotte Amalie), US Virgin Islands', region: 'Virgin Islands', icon: '⛵' },
  { name: 'St. Maarten (Philipsburg), Caribbean', region: 'Dutch & French St. Martin', icon: '✈️' },
  { name: 'Roatán (Mahogany Bay / Coxen Hole), Honduras', region: 'Bay Islands', icon: '🤿' },
  { name: 'Grand Cayman (George Town), Cayman Islands', region: 'Stingray City', icon: '🐢' },
  { name: 'Ocho Rios, Jamaica', region: 'Dunn’s River Falls', icon: '💧' },
  { name: 'Falmouth, Jamaica', region: 'Historic Georgian Port', icon: '🥥' },
  { name: 'Montego Bay, Jamaica', region: 'Resort Beach Haven', icon: '🏖️' },
  { name: 'Key West, Florida (USA)', region: 'Florida Keys', icon: '🐓' },
  { name: 'Tampa, Florida (USA)', region: 'Gulf Coast Cruising', icon: '🌅' },
  { name: 'Galveston, Texas (USA)', region: 'Texas Gulf Gateway', icon: '🤠' },
  { name: 'New Orleans, Louisiana (USA)', region: 'Mississippi River & Gulf', icon: '🎷' },
  { name: 'Baltimore, Maryland (USA)', region: 'Chesapeake Bay Gateway', icon: '🦀' },
  { name: 'Boston, Massachusetts (USA)', region: 'New England & Canada', icon: '🦞' },
  { name: 'New York City (Manhattan & Brooklyn), United States', region: 'Statue of Liberty Gateway', icon: '🗽' },
  { name: 'Seattle, Washington (USA)', region: 'Pacific Northwest Gateway', icon: '🏔️' },
  { name: 'Vancouver, British Columbia (Canada)', region: 'Inside Passage Gateway', icon: '🍁' },
  { name: 'Victoria, British Columbia (Canada)', region: 'Vancouver Island', icon: '🌷' },
  { name: 'Bridgetown, Barbados', region: 'Southern Caribbean', icon: '🌴' },
  { name: 'Castries, St. Lucia', region: 'The Pitons & Volcanoes', icon: '🌋' },
  { name: 'St. John’s, Antigua', region: '365 Coral Beaches', icon: '🏖️' },
  { name: 'Oranjestad, Aruba', region: 'ABC Islands', icon: '🦩' },
  { name: 'Willemstad, Curaçao', region: 'Dutch Colonial Port', icon: '🎨' },
  { name: 'Kralendijk, Bonaire', region: 'Marine National Park', icon: '🐠' },
  { name: 'Basseterre, St. Kitts', region: 'Brimstone Hill Fortress', icon: '🚂' },
  { name: 'Amber Cove (Puerto Plata), Dominican Republic', region: 'Amber Coast', icon: '🇩🇴' },
  { name: 'Labadee, Haiti', region: 'Private Beach Resort', icon: '🏖️' },

  // Mediterranean & Southern Europe (30 ports)
  { name: 'Barcelona, Spain', region: 'Western Mediterranean', icon: '🇪🇸' },
  { name: 'Civitavecchia (Rome), Italy', region: 'Eternal City Gateway', icon: '🏛️' },
  { name: 'Venice (Marghera), Italy', region: 'Adriatic & Gondolas', icon: '🛶' },
  { name: 'Naples (Pompeii & Capri), Italy', region: 'Amalfi Coast Gateway', icon: '🍕' },
  { name: 'Genoa, Italy', region: 'Italian Riviera Hub', icon: '⚓' },
  { name: 'Livorno (Florence / Pisa), Italy', region: 'Tuscan Countryside', icon: '🍷' },
  { name: 'Santorini (Fira), Greece', region: 'Cyclades Blue Domes', icon: '🇬🇷' },
  { name: 'Mykonos, Greece', region: 'Windmills & Aegean Beach', icon: '💨' },
  { name: 'Piraeus (Athens), Greece', region: 'Parthenon & Ancient History', icon: '🏺' },
  { name: 'Corfu, Greece', region: 'Ionian Islands', icon: '🌿' },
  { name: 'Rhodes, Greece', region: 'Medieval Knight City', icon: '⚔️' },
  { name: 'Heraklion (Crete), Greece', region: 'Knossos Palace', icon: '☀️' },
  { name: 'Dubrovnik, Croatia', region: 'Pearl of the Adriatic', icon: '🏰' },
  { name: 'Split, Croatia', region: 'Diocletian Palace', icon: '⛵' },
  { name: 'Kotor, Montenegro', region: 'Boka Fjord Fortress', icon: '🏔️' },
  { name: 'Valletta, Malta', region: 'Grand Harbour Fortress', icon: '🇲🇹' },
  { name: 'Palma de Mallorca, Spain', region: 'Balearic Islands', icon: '🇪🇸' },
  { name: 'Ibiza, Spain', region: 'Old Town & Sunsets', icon: '🎶' },
  { name: 'Málaga, Spain', region: 'Costa del Sol & Alhambra', icon: '☀️' },
  { name: 'Valencia, Spain', region: 'City of Arts & Paella', icon: '🖼️' },
  { name: 'Marseille (Provence), France', region: 'French Riviera Gateway', icon: '🇫🇷' },
  { name: 'Nice (Villefranche / Cannes), France', region: 'Côte d’Azur', icon: '🛥️' },
  { name: 'Monaco (Port Hercule), Riviera', region: 'Monte Carlo Luxury', icon: '👑' },
  { name: 'Lisbon, Portugal', region: 'Tagus River & Seven Hills', icon: '🇵🇹' },
  { name: 'Funchal, Madeira (Portugal)', region: 'Atlantic Flower Island', icon: '🌺' },
  { name: 'Santa Cruz de Tenerife, Canary Islands', region: 'Canaries & Mt Teide', icon: '🌋' },
  { name: 'Las Palmas, Gran Canaria', region: 'Canary Islands', icon: '🏝️' },
  { name: 'Haifa (Jerusalem & Nazareth), Israel', region: 'Holy Land Gateway', icon: '🕊️' },
  { name: 'Limassol, Cyprus', region: 'Aphrodite Island', icon: '🇨🇾' },
  { name: 'Istanbul, Turkey', region: 'Bosphorus Strait Gateway', icon: '🕌' },

  // Northern Europe, Baltics & Fjords (20 ports)
  { name: 'Southampton (London), United Kingdom', region: 'British Transatlantic Hub', icon: '🇬🇧' },
  { name: 'Dover, United Kingdom', region: 'White Cliffs Gateway', icon: '🏰' },
  { name: 'Copenhagen, Denmark', region: 'Little Mermaid & Tivoli', icon: '🇩🇰' },
  { name: 'Stockholm, Sweden', region: 'Vasa Museum Archipelago', icon: '🇸🇪' },
  { name: 'Helsinki, Finland', region: 'Baltic Daughter City', icon: '🇫🇮' },
  { name: 'Tallinn, Estonia', region: 'Medieval Old Town', icon: '🇪🇪' },
  { name: 'Bergen, Norway', region: 'Fjord Gateway & Bryggen', icon: '🇳🇴' },
  { name: 'Geiranger, Norway', region: 'UNESCO Seven Sisters Fjord', icon: '🏔️' },
  { name: 'Flam, Norway', region: 'Naeroyfjord & Scenic Railway', icon: '🚂' },
  { name: 'Stavanger, Norway', region: 'Pulpit Rock Fjord', icon: '🇳🇴' },
  { name: 'Alesund, Norway', region: 'Art Nouveau Fjord Town', icon: '🏔️' },
  { name: 'Reykjavik, Iceland', region: 'Land of Fire & Ice', icon: '🧊' },
  { name: 'Akureyri, Iceland', region: 'Northern Fjords & Geysers', icon: '♨️' },
  { name: 'Amsterdam (IJmuiden), Netherlands', region: 'Canals & Tulips', icon: '🇳🇱' },
  { name: 'Rotterdam, Netherlands', region: 'Modern Port Architecture', icon: '🏗️' },
  { name: 'Zeebrugge (Bruges), Belgium', region: 'Chocolates & Canals', icon: '🍫' },
  { name: 'Le Havre (Paris), France', region: 'Normandy & Seine River', icon: '🇫🇷' },
  { name: 'Hamburg, Germany', region: 'Elbe River & HafenCity', icon: '🇩🇪' },
  { name: 'Warnemünde (Berlin), Germany', region: 'Baltic Sea Gateway', icon: '⚓' },
  { name: 'Kiel, Germany', region: 'Kiel Canal & Nordic Hub', icon: '🇩🇪' },

  // Alaska & West Coast Americas (15 ports)
  { name: 'Juneau, Alaska (USA)', region: 'Mendenhall Glacier Capital', icon: '🧊' },
  { name: 'Ketchikan, Alaska (USA)', region: 'Totem Capital of Alaska', icon: '🪵' },
  { name: 'Skagway, Alaska (USA)', region: 'Gold Rush Railway Town', icon: '⛏️' },
  { name: 'Glacier Bay National Park, Alaska (USA)', region: 'UNESCO Tidewater Glaciers', icon: '🐋' },
  { name: 'Seward / Whittier (Anchorage), Alaska (USA)', region: 'Kenai Fjords Gateway', icon: '🐻' },
  { name: 'Sitka, Alaska (USA)', region: 'Russian Heritage Alaska', icon: '🦅' },
  { name: 'Icy Strait Point (Hoonah), Alaska (USA)', region: 'Native Tlingit & Whales', icon: '🐳' },
  { name: 'Los Angeles (San Pedro), California (USA)', region: 'Mexican Riviera Gateway', icon: '🎬' },
  { name: 'San Diego, California (USA)', region: 'Southern California Port', icon: '☀️' },
  { name: 'San Francisco, California (USA)', region: 'Golden Gate & Alcatraz', icon: '🌁' },
  { name: 'Cabo San Lucas, Mexico', region: 'Baja California Arch', icon: '🌵' },
  { name: 'Puerto Vallarta, Mexico', region: 'Banderas Bay & Malecon', icon: '🇲🇽' },
  { name: 'Mazatlán, Mexico', region: 'Pacific Pearl & Old Town', icon: '🇲🇽' },
  { name: 'Ensenada, Mexico', region: 'Baja Wine Country', icon: '🍷' },
  { name: 'Puntarenas (Puerto Caldera), Costa Rica', region: 'Rainforest & Wildlife', icon: '🦥' },

  // Asia-Pacific & Oceania (25 ports)
  { name: 'Singapore (Marina Bay Cruise Centre)', region: 'Southeast Asia Hub', icon: '🇸🇬' },
  { name: 'Phuket (Patong / Deep Sea Port), Thailand', region: 'Andaman Sea Paradise', icon: '🇹🇭' },
  { name: 'Bangkok (Laem Chabang), Thailand', region: 'Gulf of Thailand & Temples', icon: '🕌' },
  { name: 'Hong Kong (Victoria Harbour / Kai Tak)', region: 'Skyline & Harbor Cruising', icon: '🇭🇰' },
  { name: 'Tokyo (Yokohama / Harumi), Japan', region: 'Mount Fuji & Metropole', icon: '🇯🇵' },
  { name: 'Kobe (Osaka / Kyoto), Japan', region: 'Kansai Cultural Gateway', icon: '🍱' },
  { name: 'Nagasaki, Japan', region: 'Kyushu Historic Harbor', icon: '⛩️' },
  { name: 'Okinawa (Naha), Japan', region: 'Subtropical Japanese Isles', icon: '🌺' },
  { name: 'Busan, South Korea', region: 'Haeundae Beach Port', icon: '🇰🇷' },
  { name: 'Jeju Island, South Korea', region: 'Volcanic Island of Gods', icon: '🌋' },
  { name: 'Ha Long Bay (Tuan Chau), Vietnam', region: 'UNESCO Limestone Karsts', icon: '🐲' },
  { name: 'Da Nang (Chan May / Hue), Vietnam', region: 'Imperial City & Golden Bridge', icon: '🌉' },
  { name: 'Ho Chi Minh City (Phu My), Vietnam', region: 'Mekong & French Quarter', icon: '🇻🇳' },
  { name: 'Bali (Benoa / Celukan Bawang), Indonesia', region: 'Island of Palms & Temples', icon: '🇮🇩' },
  { name: 'Komodo Island, Indonesia', region: 'Dragon National Park', icon: '🦎' },
  { name: 'Manila, Philippines', region: 'Intramuros & Manila Bay', icon: '🇵🇭' },
  { name: 'Sydney (Overseas Passenger Terminal), Australia', region: 'Opera House & Harbour', icon: '🇦🇺' },
  { name: 'Melbourne (Station Pier), Australia', region: 'Port Phillip Bay', icon: '🦘' },
  { name: 'Brisbane, Australia', region: 'Moreton Bay Gateway', icon: '🐨' },
  { name: 'Cairns (Great Barrier Reef), Australia', region: 'Reef & Daintree Rainforest', icon: '🐠' },
  { name: 'Auckland, New Zealand', region: 'City of Sails Gateway', icon: '🇳🇿' },
  { name: 'Milford Sound (Fiordland), New Zealand', region: 'Mitre Peak Scenic Cruising', icon: '🐬' },
  { name: 'Papeete, Tahiti (French Polynesia)', region: 'South Pacific Paradise', icon: '🏝️' },
  { name: 'Bora Bora, French Polynesia', region: 'Lagoon Overwater Bungalows', icon: '🌺' },
  { name: 'Honolulu (Oahu), Hawaii (USA)', region: 'Diamond Head & Waikiki', icon: '🤙' },

  // Middle East & Arabian Gulf (10 ports)
  { name: 'Dubai (Mina Rashid / Harbour), UAE', region: 'Burj Khalifa & Gulf Hub', icon: '🇦🇪' },
  { name: 'Abu Dhabi (Port Zayed), UAE', region: 'Sheikh Zayed Mosque Gateway', icon: '🕌' },
  { name: 'Sir Bani Yas Island, UAE', region: 'Beach & Safari Island', icon: '🏖️' },
  { name: 'Muscat, Oman', region: 'Sultanate Coast & Souqs', icon: '🇴🇲' },
  { name: 'Khasab (Fjords of Musandam), Oman', region: 'Norway of Arabia', icon: '🐬' },
  { name: 'Doha, Qatar', region: 'Souq Waqif & Pearl Island', icon: '🇶🇦' },
  { name: 'Manama, Bahrain', region: 'Persian Gulf Kingdom', icon: '🇧🇭' },
  { name: 'Dammam, Saudi Arabia', region: 'Arabian Gulf Coast', icon: '🇸🇦' },
  { name: 'Jeddah (Red Sea Port), Saudi Arabia', region: 'Red Sea Gateway to Mecca', icon: '🕌' },
  { name: 'Aqaba (Petra), Jordan', region: 'Red Sea & Rose City', icon: '🐪' },

  // India & Indian Ocean (15 ports)
  { name: 'Mumbai (Green Gate / Offshore Terminal), India', region: 'Gateway of India Hub', icon: '🇮🇳' },
  { name: 'Kochi (Willingdon Island / Vallarpadam), India', region: 'Kerala Backwaters & Fort Kochi', icon: '⛵' },
  { name: 'Goa (Mormugao Port), India', region: 'Sun, Beaches & Latin Quarter', icon: '🏖️' },
  { name: 'Mangaluru (New Mangalore Port), India', region: 'Karanataka Coast & Temples', icon: '🥥' },
  { name: 'Chennai (Port Trust), India', region: 'Coromandel Coast Gateway', icon: '🏛️' },
  { name: 'Port Blair, Andaman Islands (India)', region: 'Cellular Jail & Radhanagar Beach', icon: '🏝️' },
  { name: 'Agatti / Kavaratti, Lakshadweep (India)', region: 'Coral Atoll Paradise', icon: '🐠' },
  { name: 'Malé, Maldives', region: 'Crystal Turquoise Atolls', icon: '🇲🇻' },
  { name: 'Colombo, Sri Lanka', region: 'Fort District & Tea Trails', icon: '🇱🇰' },
  { name: 'Galle, Sri Lanka', region: 'Dutch Fort UNESCO Port', icon: '🏰' },
  { name: 'Victoria, Mahé (Seychelles)', region: 'La Digue & Anse Source d’Argent', icon: '🇸🇨' },
  { name: 'Port Louis, Mauritius', region: 'Le Morne & Chamarel', icon: '🇲🇺' },
  { name: 'Le Port, Réunion Island', region: 'Piton de la Fournaise Volcano', icon: '🌋' },
  { name: 'Nosy Be, Madagascar', region: 'Ylang Ylang Scented Isle', icon: '🐒' },
  { name: 'Zanzibar City, Tanzania', region: 'Stone Town & Spice Coast', icon: '🇹🇿' }
];

const CABIN_CLASSES = [
  'Economy',
  'Premium Economy',
  'Business Class',
  'First Class'
];

const CAR_TYPES = [
  'Economy Sedan',
  'Compact SUV',
  'Full-size SUV',
  'Luxury / Premium',
  'Electric (EV)'
];

const TRAIN_CLASSES = [
  'Standard Class',
  'First Class',
  'Quiet Carriage',
  'Sleeper Cabin'
];

const DATE_PRESETS = [
  { label: 'Next Weekend', value: '2026-08-14' },
  { label: 'Next Month', value: '2026-09-01' },
  { label: 'Autumn Getaway', value: '2026-10-15' },
];




interface AgentMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
  type?: 'text' | 'recommendation' | 'approval_request' | 'auto_booked' | 'checkin_card' | 'refund_card';
  data?: any;
}

function App() {
  const [headlineIndex] = useState(() => {
    const saved = localStorage.getItem('reflect_headline_index');
    const index = saved ? parseInt(saved, 10) : 0;
    const current = isNaN(index) ? 0 : index % HEADLINES.length;
    localStorage.setItem('reflect_headline_index', ((current + 1) % HEADLINES.length).toString());
    return current;
  });

  const [activeVideo, setActiveVideo] = useState(() => {
    const saved = localStorage.getItem('reflect_active_video');
    const index = saved ? parseInt(saved, 10) : 0;
    return isNaN(index) || index < 0 || index >= VIDEOS.length ? 0 : index;
  });
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Authentication state
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(() => {
    const saved = localStorage.getItem('reflect_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'signup' | 'signin'>('signup');
  const [authForm, setAuthForm] = useState({
    fullName: '',
    email: '',
    password: '',
    homeAirport: 'SFO',
    preferredCurrency: 'USD'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  const [isSubmittingAuth, setIsSubmittingAuth] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  // View mode routing state ('home' | 'dashboard' | 'results') with URL hash & localStorage persistence
  const [viewMode, setViewMode] = useState<'home' | 'dashboard' | 'results'>(() => {
    const hash = typeof window !== 'undefined' ? window.location.hash.toLowerCase() : '';
    if (hash.includes('results')) return 'results';
    if (hash.includes('dashboard')) return 'dashboard';
    const saved = localStorage.getItem('reflect_view_mode');
    return (saved as 'home' | 'dashboard' | 'results') || 'home';
  });

  // Search Results & Comparison Page states with URL hash & localStorage persistence
  const [searchResultsCategory, setSearchResultsCategory] = useState<CategoryType>(() => {
    const hash = typeof window !== 'undefined' ? window.location.hash.toLowerCase() : '';
    if (hash.includes('villas') || hash.includes('homestays')) return 'Homestays & Villas';
    if (hash.includes('packages') || hash.includes('holiday')) return 'Holiday Packages';
    if (hash.includes('tours') || hash.includes('attractions')) return 'Tours & Attractions';
    if (hash.includes('buses')) return 'Buses';
    if (hash.includes('cruise')) return 'Cruise';
    if (hash.includes('visa')) return 'Visa';
    if (hash.includes('hotels')) return 'Hotels';
    if (hash.includes('cars')) return 'Cars';
    if (hash.includes('trains')) return 'Trains';
    if (hash.includes('flights')) return 'Flights';
    const saved = localStorage.getItem('reflect_search_category');
    return (saved as CategoryType) || 'Flights';
  });

  // Automatically save and sync viewMode and active category to localStorage & URL hash
  useEffect(() => {
    localStorage.setItem('reflect_view_mode', viewMode);
    localStorage.setItem('reflect_search_category', searchResultsCategory);
    if (viewMode === 'results') {
      const cleanSlug = searchResultsCategory.toLowerCase().replace(/[^a-z0-9]/g, '');
      window.location.hash = `results-${cleanSlug}`;
    } else if (viewMode === 'dashboard') {
      window.location.hash = 'dashboard';
    } else {
      window.location.hash = 'home';
    }
  }, [viewMode, searchResultsCategory]);

  const [selectedHotelIds, setSelectedHotelIds] = useState<string[]>([]);
  const [preferredHotelServices, setPreferredHotelServices] = useState<string[]>(['Breakfast', 'Pool']);
  const [hotelMaxPrice, setHotelMaxPrice] = useState<number>(800);
  const [activeHotelImageIndex, setActiveHotelImageIndex] = useState<Record<string, number>>({});
  const [hotelDisplayLayout] = useState<'bento-grid' | 'side-by-side' | 'square-grid' | 'vertical-stack'>('bento-grid');
  const [tourDisplayLayout] = useState<'bento-grid' | 'side-by-side' | 'square-grid' | 'vertical-stack'>('bento-grid');

  // Extended Hotels Sidebar Filter states
  const [selectedForYou, setSelectedForYou] = useState<string[]>([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);
  const [selectedRatings, setSelectedRatings] = useState<string[]>([]);
  const [selectedBedrooms, setSelectedBedrooms] = useState<string[]>([]);
  const [selectedPropertyTypes, setSelectedPropertyTypes] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [selectedViews, setSelectedViews] = useState<string[]>([]);
  const [selectedRoomAmenities, setSelectedRoomAmenities] = useState<string[]>([]);
  const [selectedChains, setSelectedChains] = useState<string[]>([]);
  const [selectedGeneralAmenities, setSelectedGeneralAmenities] = useState<string[]>([]);
  const [selectedTransfers, setSelectedTransfers] = useState<string[]>([]);
  const [selectedBookingPref, setSelectedBookingPref] = useState<string[]>([]);
  const [selectedHouseRules, setSelectedHouseRules] = useState<string[]>([]);
  const [selectedDeals, setSelectedDeals] = useState<string[]>([]);
  const [amenitiesSearch, setAmenitiesSearch] = useState('');

  // Extended Flights Sidebar Filter states
  const [flightMaxPrice, setFlightMaxPrice] = useState<number>(1500);
  const [selectedFlightTimes, setSelectedFlightTimes] = useState<string[]>([]);
  const [selectedStops, setSelectedStops] = useState<string[]>([]);
  const [selectedLayoverAirports, setSelectedLayoverAirports] = useState<string[]>([]);
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const [selectedBaggage, setSelectedBaggage] = useState<string[]>([]);
  const [selectedAircraftTypes, setSelectedAircraftTypes] = useState<string[]>([]);
  const [airlineSearch, setAirlineSearch] = useState('');

  // Extended Cars Sidebar Filter states
  const [selectedCarTypes, setSelectedCarTypes] = useState<string[]>([]);
  const [selectedCarModels, setSelectedCarModels] = useState<string[]>([]);
  const [selectedFuelTypes, setSelectedFuelTypes] = useState<string[]>([]);
  const [carMaxPrice, setCarMaxPrice] = useState<number>(400);
  const [carModelSearch, setCarModelSearch] = useState('');

  // Extended Train Sidebar Filter states
  const [selectedTrainTicketTypes, setSelectedTrainTicketTypes] = useState<string[]>([]);
  const [selectedTrainClasses, setSelectedTrainClasses] = useState<string[]>([]);
  const [selectedTrainQuotas, setSelectedTrainQuotas] = useState<string[]>([]);
  const [selectedTrainDepTimes, setSelectedTrainDepTimes] = useState<string[]>([]);
  const [selectedTrainArrTimes, setSelectedTrainArrTimes] = useState<string[]>([]);
  const [selectedTrainTypes, setSelectedTrainTypes] = useState<string[]>([]);
  const [trainMaxPrice, setTrainMaxPrice] = useState<number>(250);

  // Homestays & Villas states
  const [homestayLocation, setHomestayLocation] = useState('');
  const [homestayType, setHomestayType] = useState('Private Luxury Villa');
  const [homestayDates, setHomestayDates] = useState('Oct 15 - Oct 20, 2026');
  const [selectedHomestayTypes, setSelectedHomestayTypes] = useState<string[]>([]);

  const [selectedHomestayAmenities, setSelectedHomestayAmenities] = useState<string[]>([]);
  const [selectedHomestayLocations, setSelectedHomestayLocations] = useState<string[]>([]);
  const [selectedHomestayBookingPrefs, setSelectedHomestayBookingPrefs] = useState<string[]>([]);
  const [selectedHomestayHouseRules, setSelectedHomestayHouseRules] = useState<string[]>([]);
  const [homestayMinPrice, setHomestayMinPrice] = useState<number>(80);
  const [homestayMaxPrice, setHomestayMaxPrice] = useState<number>(2000);

  // Holiday Packages states
  const [packageDestination, setPackageDestination] = useState('');
  const [packageTheme, setPackageTheme] = useState('Luxury Honeymoon');
  const [packageMonth, setPackageMonth] = useState('October 2026');
  const [selectedPackageThemes, setSelectedPackageThemes] = useState<string[]>([]);
  const [selectedPackageDurations, setSelectedPackageDurations] = useState<string[]>([]);
  const [selectedPackageInclusions, setSelectedPackageInclusions] = useState<string[]>([]);
  const [packageMaxPrice, setPackageMaxPrice] = useState<number>(4500);
  const [packageFlightOption, setPackageFlightOption] = useState<'all' | 'with-flights' | 'land-only'>('all');
  const [selectedPackageHotelCategories, setSelectedPackageHotelCategories] = useState<string[]>([]);
  const [packageCustomizableOption, setPackageCustomizableOption] = useState<'all' | 'customizable' | 'fixed'>('all');

  // Tours & Attractions states
  const [tourDestination, setTourDestination] = useState('');
  const [tourCategory, setTourCategory] = useState('Guided Sightseeing');
  const [tourDate, setTourDate] = useState('Oct 16, 2026');
  const [tourMinPrice, setTourMinPrice] = useState<number>(117);
  const [tourMaxPrice, setTourMaxPrice] = useState<number>(1547210);
  const [selectedTourCategories, setSelectedTourCategories] = useState<string[]>([]);
  const [selectedTourDurations, setSelectedTourDurations] = useState<string[]>([]);
  const [selectedTourTimes, setSelectedTourTimes] = useState<string[]>([]);

  // Buses states
  const [busFrom, setBusFrom] = useState('Tokyo Station');
  const [busTo, setBusTo] = useState('Kyoto Station');
  const [busDate, setBusDate] = useState('Oct 15, 2026');
  const [busClass, setBusClass] = useState('AC Sleeper (2+1)');
  const [selectedBusAC, setSelectedBusAC] = useState<string[]>([]);
  const [selectedBusSeatTypes, setSelectedBusSeatTypes] = useState<string[]>([]);
  const [selectedBusPickupTimes, setSelectedBusPickupTimes] = useState<string[]>([]);
  const [selectedBusPickupPoints, setSelectedBusPickupPoints] = useState<string[]>([]);
  const [selectedBusDropPoints, setSelectedBusDropPoints] = useState<string[]>([]);
  const [selectedBusDropTimes, setSelectedBusDropTimes] = useState<string[]>([]);
  const [selectedBusOperators, setSelectedBusOperators] = useState<string[]>([]);
  const [busMinPrice, setBusMinPrice] = useState<number>(15);
  const [busMaxPrice, setBusMaxPrice] = useState<number>(200);

  // Cruise states
  const [cruiseDestination, setCruiseDestination] = useState('Miami (PortMiami), United States');
  const [cruiseArrivalPort, setCruiseArrivalPort] = useState('Nassau, Bahamas');
  const [cruiseLine, setCruiseLine] = useState('Royal Caribbean');
  const [cruiseMonth, setCruiseMonth] = useState('November 2026');
  const [selectedCruiseSailingDates, setSelectedCruiseSailingDates] = useState<string[]>([]);
  const [cruiseMinPrice, setCruiseMinPrice] = useState<number>(350);
  const [cruiseMaxPrice, setCruiseMaxPrice] = useState<number>(6000);
  const [selectedCruiseLines, setSelectedCruiseLines] = useState<string[]>([]);
  const [selectedCruiseShips, setSelectedCruiseShips] = useState<string[]>([]);
  const [selectedCruiseDurations, setSelectedCruiseDurations] = useState<string[]>([]);
  const [selectedCruiseDestinations, setSelectedCruiseDestinations] = useState<string[]>([]);
  const [selectedCruiseDeparturePorts, setSelectedCruiseDeparturePorts] = useState<string[]>([]);
  const [selectedCruiseArrivalPorts, setSelectedCruiseArrivalPorts] = useState<string[]>([]);
  const [selectedCruiseCabins, setSelectedCruiseCabins] = useState<string[]>([]);
  const [selectedCruiseOccupancy, setSelectedCruiseOccupancy] = useState<string[]>([]);

  // Visa states
  const [visaCountry, setVisaCountry] = useState('Japan');
  const [visaType, setVisaType] = useState('Tourist EVisa');
  const [applicantNationality, setApplicantNationality] = useState('United States');
  const [selectedVisaTypes, setSelectedVisaTypes] = useState<string[]>([]);
  const [selectedVisaSpeeds, setSelectedVisaSpeeds] = useState<string[]>([]);
  const [selectedVisaEntries, setSelectedVisaEntries] = useState<string[]>([]);
  const [visaMaxPrice, setVisaMaxPrice] = useState<number>(250);

  // AI Overview preferred choice toggle state
  const [enabledAiOverview, setEnabledAiOverview] = useState<Record<string, boolean>>({});
  const [loadingAiOverview, setLoadingAiOverview] = useState<string | null>(null);

  // AI Agent Autonomous Chat states
  const [showAgentModal, setShowAgentModal] = useState(false);
  const [isMaximizedChat, setIsMaximizedChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [isAgentThinking, setIsAgentThinking] = useState(false);
  const [thinkingStep, setThinkingStep] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<AgentMessage[]>([
    {
      id: '1',
      sender: 'agent',
      text: "Hello! I am Reflect, your autonomous AI travel agent. Tell me your trip idea or command (e.g., 'Plan a 7-day Tokyo trip under $2500', 'Check in for flight JL005', or 'Cancel hotel and refund').",
      timestamp: 'Just now',
      type: 'text'
    }
  ]);

  const handleSendAgentMessage = async (queryText?: string) => {
    const textToSend = queryText || chatInput;
    if (!textToSend.trim()) return;

    const userMsg: AgentMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages((prev) => [...prev, userMsg]);
    if (!queryText) setChatInput('');
    setIsAgentThinking(true);

    const q = textToSend.toLowerCase();

    // Step 1: Understand Travel Requirements
    setThinkingStep('🧠 Step 1/6: Understanding travel requirements & intent...');
    await new Promise((r) => setTimeout(r, 600));

    // Step 2: Search Available Flights
    setThinkingStep('✈️ Step 2/6: Searching live flight inventory (JAL, ANA, United, Emirates)...');
    await new Promise((r) => setTimeout(r, 600));

    // Step 3: Evaluate Options
    setThinkingStep('📊 Step 3/6: Evaluating flight options, duration, pricing & layovers...');
    await new Promise((r) => setTimeout(r, 600));

    // Step 4: Make Recommendations
    setThinkingStep('💡 Step 4/6: Formulating curated flight & hotel recommendations...');
    await new Promise((r) => setTimeout(r, 500));

    // Step 5: Learn User Preferences
    setThinkingStep('🎓 Step 5/6: Learning & updating user seat (Window) & airport (SFO) preferences...');
    await new Promise((r) => setTimeout(r, 500));

    // Step 6: Execute Booking Policy
    setThinkingStep('⚡ Step 6/6: Preparing execution & checking auto-book threshold ($1,500)...');
    await new Promise((r) => setTimeout(r, 500));

    setIsAgentThinking(false);
    setThinkingStep(null);

    if (q.includes('check in') || q.includes('checkin') || q.includes('jl005') || q.includes('boarding pass')) {
      const agentMsg: AgentMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'agent',
        text: "I have completed automated web check-in for your flight! Boarding pass & seat assignment generated below:",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'checkin_card',
        data: {
          airline: 'Japan Airlines (JL005)',
          route: 'SFO → HND (Tokyo)',
          seat: '14A (Window Seat - Learned Preference)',
          gate: 'G92',
          boardingTime: '11:40 AM',
          status: 'Check-In Complete'
        }
      };
      setChatMessages((prev) => [...prev, agentMsg]);
    } else if (q.includes('refund') || q.includes('cancel') || q.includes('cancel hotel')) {
      const agentMsg: AgentMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'agent',
        text: "I have processed the cancellation and instant refund request with Park Hyatt Tokyo according to flexible booking terms.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'refund_card',
        data: {
          provider: 'Park Hyatt Tokyo',
          originalAmount: '$890 USD',
          refundAmount: '$890 USD (100% Refund)',
          cardEnding: '•••• 4892',
          status: 'Refund Authorized & Processed'
        }
      };
      setChatMessages((prev) => [...prev, agentMsg]);
    } else if (q.includes('auto') || q.includes('under 1500') || q.includes('cheap') || q.includes('short trip')) {
      const agentMsg: AgentMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'agent',
        text: "Evaluated 14 flight options and found an optimal match for $1,150. Since the total is within your $1,500 auto-book threshold policy, I have automatically executed the booking, issued PNR #JL9402, and learned your preferred return time.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'auto_booked',
        data: {
          title: 'Roundtrip SFO ✈️ Tokyo Haneda',
          airline: 'ANA Express (NH107) • PNR #NH9402',
          dates: 'Oct 15 - Oct 22',
          totalPrice: '$1,150 USD',
          matchScore: '99% Match',
          learnedPref: 'Learned: Prefers morning departure & window seat'
        }
      };
      setChatMessages((prev) => [...prev, agentMsg]);
    } else {
      const agentMsg: AgentMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'agent',
        text: "I have searched live carrier databases across all available options and evaluated 24 global routes. Here is the full comparison of available options followed by my #1 AI Top Recommendation:",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'approval_request',
        data: {
          availableOptions: [
            { name: 'Japan Airlines (JL005)', detail: 'Nonstop • 9h 30m • $1,150', tag: 'AI Top Choice (98% Match)', highlight: true },
            { name: 'ANA Express (NH107)', detail: 'Nonstop • 9h 45m • $1,280', tag: 'Best Service (94% Match)', highlight: false },
            { name: 'United Airlines (UA837)', detail: '1 Layover • 12h 15m • $890', tag: 'Cheapest (87% Match)', highlight: false },
            { name: 'Singapore Airlines (SQ011)', detail: '1 Layover • 13h 05m • $1,410', tag: 'Luxury Choice (92% Match)', highlight: false }
          ],
          flight: 'Japan Airlines JL005 • Nonstop SFO → HND ($1,150)',
          hotel: 'Park Hyatt Tokyo • Deluxe Room 3 Nights ($890)',
          car: 'Hertz SUV • Unlimited Miles ($210)',
          total: '$2,250 USD',
          reasoning: 'Why Recommended: JL005 is direct with 0 layovers, includes 2x 23kg baggage, matches your SFO departure habit, and automatically reserves your preferred Window Seat 14A.',
          learnedPref: 'Learned & Applied: SFO origin, Window Seat 14A, Vegetarian Meal',
          status: 'Awaiting One-Click Execution Approval'
        }
      };
      setChatMessages((prev) => [...prev, agentMsg]);
    }
  };

  // User Profile Dashboard states
  const [dashboardTab, setDashboardTab] = useState<'profile' | 'bookings' | 'ai_prefs'>('profile');
  const [profileSaveNotice, setProfileSaveNotice] = useState('');
  const [profileData, setProfileData] = useState(() => {
    const saved = localStorage.getItem('reflect_user_profile');
    if (saved) return JSON.parse(saved);
    return {
      name: currentUser?.name || 'Kunal Verma',
      email: currentUser?.email || 'kv853772@gmail.com',
      contactNo: '+1 (555) 234-5678',
      alternateNo: '+1 (555) 987-6543',
      country: 'United States',
      state: 'California',
      city: 'San Francisco',
      homeAirport: 'SFO',
      preferredCurrency: 'USD',
      passportNo: 'US98240182',
      seatPreference: 'Window Seat',
      mealPreference: 'Standard Vegetarian'
    };
  });

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('reflect_user_profile', JSON.stringify(profileData));
    if (currentUser) {
      const updatedUser = { ...currentUser, name: profileData.name, email: profileData.email };
      setCurrentUser(updatedUser);
      localStorage.setItem('reflect_user', JSON.stringify(updatedUser));
    }
    setProfileSaveNotice('Profile details updated successfully!');
    setTimeout(() => setProfileSaveNotice(''), 4000);
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');
    setIsSubmittingAuth(true);

    try {
      if (authMode === 'signup') {
        if (!authForm.fullName || !authForm.email || !authForm.password) {
          setAuthError('Please fill in all required fields');
          setIsSubmittingAuth(false);
          return;
        }

        try {
          const res = await fetch('/api/v1/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              full_name: authForm.fullName,
              email: authForm.email,
              password: authForm.password,
              home_airport: authForm.homeAirport,
              preferred_currency: authForm.preferredCurrency
            })
          });
          if (res.ok) {
            const data = await res.json();
            const userObj = { name: data.full_name || authForm.fullName, email: data.email || authForm.email };
            setCurrentUser(userObj);
            localStorage.setItem('reflect_user', JSON.stringify(userObj));
            setAuthSuccess('Account created successfully!');
            setTimeout(() => {
              setShowAuthModal(false);
              setAuthSuccess('');
            }, 1200);
            setIsSubmittingAuth(false);
            return;
          }
        } catch {
          // Fallback if backend API is offline during local UI development
        }

        const userObj = { name: authForm.fullName, email: authForm.email };
        setCurrentUser(userObj);
        localStorage.setItem('reflect_user', JSON.stringify(userObj));
        setAuthSuccess('Account created! Welcome to Reflect.');
        setTimeout(() => {
          setShowAuthModal(false);
          setAuthSuccess('');
        }, 1200);
      } else {
        if (!authForm.email || !authForm.password) {
          setAuthError('Please enter your email and password');
          setIsSubmittingAuth(false);
          return;
        }

        try {
          const res = await fetch('/api/v1/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: authForm.email,
              password: authForm.password
            })
          });
          if (res.ok) {
            const data = await res.json();
            const userObj = { name: data.user?.full_name || authForm.email.split('@')[0], email: authForm.email };
            setCurrentUser(userObj);
            localStorage.setItem('reflect_user', JSON.stringify(userObj));
            if (data.access_token) {
              localStorage.setItem('reflect_token', data.access_token);
            }
            setAuthSuccess('Signed in successfully!');
            setTimeout(() => {
              setShowAuthModal(false);
              setAuthSuccess('');
            }, 1200);
            setIsSubmittingAuth(false);
            return;
          }
        } catch {
          // Fallback
        }

        const userObj = { name: authForm.email.split('@')[0], email: authForm.email };
        setCurrentUser(userObj);
        localStorage.setItem('reflect_user', JSON.stringify(userObj));
        setAuthSuccess('Signed in! Welcome back.');
        setTimeout(() => {
          setShowAuthModal(false);
          setAuthSuccess('');
        }, 1200);
      }
    } finally {
      setIsSubmittingAuth(false);
    }
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    localStorage.removeItem('reflect_user');
    localStorage.removeItem('reflect_token');
    setShowUserDropdown(false);
  };

  // Flight search states
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [tripType, setTripType] = useState<'roundtrip' | 'oneway'>('roundtrip');
  const [departDate, setDepartDate] = useState('');
  const [cabinClass, setCabinClass] = useState('Economy');

  const getFilteredAirports = (currentInputValue: string) => {
    const query = currentInputValue.toLowerCase().trim();
    if (!query) return POPULAR_CITIES;
    return POPULAR_CITIES.filter(c =>
      c.name.toLowerCase().includes(query) ||
      c.code.toLowerCase().includes(query) ||
      c.country.toLowerCase().includes(query) ||
      (c.airportName && c.airportName.toLowerCase().includes(query))
    );
  };

  // INTERLEAVED ALL CITIES & COUNTRIES LIST
  const ALL_CITY_COUNTRY_ITEMS = (() => {
    const list: { city: string; country: string; full: string }[] = [];
    const maxCities = Math.max(...TOP_100_COUNTRIES_WITH_CITIES.map(c => c.cities.length));

    for (let i = 0; i < maxCities; i++) {
      for (const cObj of TOP_100_COUNTRIES_WITH_CITIES) {
        if (i < cObj.cities.length) {
          list.push({
            city: cObj.cities[i],
            country: cObj.country,
            full: `${cObj.cities[i]}, ${cObj.country}`
          });
        }
      }
    }
    return list;
  })();

  type ColorTheme = 'indigo' | 'amber' | 'rose' | 'emerald' | 'violet' | 'cyan' | 'blue' | 'teal' | 'slate';

  const COLOR_THEMES: Record<ColorTheme, {
    btnDark: string;
    btnLight: string;
    pinDark: string;
    pinLight: string;
    popoverBorder: string;
    titleColor: string;
    badgeBg: string;
    activeItemBg: string;
    activeItemBorder: string;
    activeItemText: string;
    activeDot: string;
    searchFocus: string;
    pinItem: string;
  }> = {
    indigo: {
      btnDark: 'border-indigo-400/40 bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-200 hover:text-white shadow-indigo-950/30',
      btnLight: 'border-indigo-300 bg-indigo-50/90 hover:bg-indigo-100 text-indigo-950',
      pinDark: 'text-indigo-400',
      pinLight: 'text-indigo-600',
      popoverBorder: 'border-indigo-500/40 shadow-indigo-950/60',
      titleColor: 'text-indigo-300',
      badgeBg: 'text-indigo-400',
      activeItemBg: 'bg-indigo-500/25',
      activeItemBorder: 'border-indigo-500/50',
      activeItemText: 'text-white font-bold',
      activeDot: 'bg-indigo-400',
      searchFocus: 'focus:border-indigo-400',
      pinItem: 'text-indigo-400',
    },
    amber: {
      btnDark: 'border-amber-400/40 bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 hover:text-white shadow-amber-950/30',
      btnLight: 'border-amber-300 bg-amber-50/90 hover:bg-amber-100 text-amber-950',
      pinDark: 'text-amber-400',
      pinLight: 'text-amber-600',
      popoverBorder: 'border-amber-500/40 shadow-amber-950/60',
      titleColor: 'text-amber-300',
      badgeBg: 'text-amber-400',
      activeItemBg: 'bg-amber-500/25',
      activeItemBorder: 'border-amber-500/50',
      activeItemText: 'text-white font-bold',
      activeDot: 'bg-amber-400',
      searchFocus: 'focus:border-amber-400',
      pinItem: 'text-amber-400',
    },
    rose: {
      btnDark: 'border-rose-400/40 bg-rose-500/15 hover:bg-rose-500/25 text-rose-200 hover:text-white shadow-rose-950/30',
      btnLight: 'border-rose-300 bg-rose-50/90 hover:bg-rose-100 text-rose-950',
      pinDark: 'text-rose-400',
      pinLight: 'text-rose-600',
      popoverBorder: 'border-rose-500/40 shadow-rose-950/60',
      titleColor: 'text-rose-300',
      badgeBg: 'text-rose-400',
      activeItemBg: 'bg-rose-500/25',
      activeItemBorder: 'border-rose-500/50',
      activeItemText: 'text-white font-bold',
      activeDot: 'bg-rose-400',
      searchFocus: 'focus:border-rose-400',
      pinItem: 'text-rose-400',
    },
    emerald: {
      btnDark: 'border-emerald-400/40 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 hover:text-white shadow-emerald-950/30',
      btnLight: 'border-emerald-300 bg-emerald-50/90 hover:bg-emerald-100 text-emerald-950',
      pinDark: 'text-emerald-400',
      pinLight: 'text-emerald-600',
      popoverBorder: 'border-emerald-500/40 shadow-emerald-950/60',
      titleColor: 'text-emerald-300',
      badgeBg: 'text-emerald-400',
      activeItemBg: 'bg-emerald-500/25',
      activeItemBorder: 'border-emerald-500/50',
      activeItemText: 'text-white font-bold',
      activeDot: 'bg-emerald-400',
      searchFocus: 'focus:border-emerald-400',
      pinItem: 'text-emerald-400',
    },
    violet: {
      btnDark: 'border-violet-400/40 bg-violet-500/15 hover:bg-violet-500/25 text-violet-200 hover:text-white shadow-violet-950/30',
      btnLight: 'border-violet-300 bg-violet-50/90 hover:bg-violet-100 text-violet-950',
      pinDark: 'text-violet-400',
      pinLight: 'text-violet-600',
      popoverBorder: 'border-violet-500/40 shadow-violet-950/60',
      titleColor: 'text-violet-300',
      badgeBg: 'text-violet-400',
      activeItemBg: 'bg-violet-500/25',
      activeItemBorder: 'border-violet-500/50',
      activeItemText: 'text-white font-bold',
      activeDot: 'bg-violet-400',
      searchFocus: 'focus:border-violet-400',
      pinItem: 'text-violet-400',
    },
    cyan: {
      btnDark: 'border-cyan-400/40 bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200 hover:text-white shadow-cyan-950/30',
      btnLight: 'border-cyan-300 bg-cyan-50/90 hover:bg-cyan-100 text-cyan-950',
      pinDark: 'text-cyan-400',
      pinLight: 'text-cyan-600',
      popoverBorder: 'border-cyan-500/40 shadow-cyan-950/60',
      titleColor: 'text-cyan-300',
      badgeBg: 'text-cyan-400',
      activeItemBg: 'bg-cyan-500/25',
      activeItemBorder: 'border-cyan-500/50',
      activeItemText: 'text-white font-bold',
      activeDot: 'bg-cyan-400',
      searchFocus: 'focus:border-cyan-400',
      pinItem: 'text-cyan-400',
    },
    blue: {
      btnDark: 'border-blue-400/40 bg-blue-500/15 hover:bg-blue-500/25 text-blue-200 hover:text-white shadow-blue-950/30',
      btnLight: 'border-blue-300 bg-blue-50/90 hover:bg-blue-100 text-blue-950',
      pinDark: 'text-blue-400',
      pinLight: 'text-blue-600',
      popoverBorder: 'border-blue-500/40 shadow-blue-950/60',
      titleColor: 'text-blue-300',
      badgeBg: 'text-blue-400',
      activeItemBg: 'bg-blue-500/25',
      activeItemBorder: 'border-blue-500/50',
      activeItemText: 'text-white font-bold',
      activeDot: 'bg-blue-400',
      searchFocus: 'focus:border-blue-400',
      pinItem: 'text-blue-400',
    },
    teal: {
      btnDark: 'border-teal-400/40 bg-teal-500/15 hover:bg-teal-500/25 text-teal-200 hover:text-white shadow-teal-950/30',
      btnLight: 'border-teal-300 bg-teal-50/90 hover:bg-teal-100 text-teal-950',
      pinDark: 'text-teal-400',
      pinLight: 'text-teal-600',
      popoverBorder: 'border-teal-500/40 shadow-teal-950/60',
      titleColor: 'text-teal-300',
      badgeBg: 'text-teal-400',
      activeItemBg: 'bg-teal-500/25',
      activeItemBorder: 'border-teal-500/50',
      activeItemText: 'text-white font-bold',
      activeDot: 'bg-teal-400',
      searchFocus: 'focus:border-teal-400',
      pinItem: 'text-teal-400',
    },
    slate: {
      btnDark: 'border-slate-400/40 bg-slate-800/60 hover:bg-slate-700/60 text-slate-200 hover:text-white',
      btnLight: 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800 hover:text-slate-950',
      pinDark: 'text-slate-300',
      pinLight: 'text-slate-600',
      popoverBorder: 'border-slate-700 shadow-2xl',
      titleColor: 'text-slate-300',
      badgeBg: 'text-slate-400',
      activeItemBg: 'bg-slate-800',
      activeItemBorder: 'border-slate-600',
      activeItemText: 'text-white font-bold',
      activeDot: 'bg-slate-400',
      searchFocus: 'focus:border-slate-400',
      pinItem: 'text-slate-400',
    },
  };

  // Location picker dropdown states
  const [activeLocationTarget, setActiveLocationTarget] = useState<string | null>(null);
  const [popoverSearchQuery, setPopoverSearchQuery] = useState('');

  const renderLocationPickerPopover = (currentInputValue: string, onSelect: (val: string) => void, title = "Select Destination", theme: ColorTheme = 'rose') => {
    const t = COLOR_THEMES[theme] || COLOR_THEMES.rose;
    const query = popoverSearchQuery.toLowerCase().trim() || currentInputValue.toLowerCase().trim();
    const list = query
      ? ALL_CITY_COUNTRY_ITEMS.filter(item =>
        item.city.toLowerCase().includes(query) ||
        item.country.toLowerCase().includes(query) ||
        item.full.toLowerCase().includes(query)
      )
      : ALL_CITY_COUNTRY_ITEMS;

    return (
      <div 
        onClick={(e) => e.stopPropagation()}
        className={`absolute left-0 top-full mt-2 w-80 sm:w-96 rounded-2xl bg-slate-900/98 backdrop-blur-2xl border ${t.popoverBorder} shadow-2xl p-3 z-[100] text-left text-white animate-fade-in-up font-sans`}
      >
        <div className="flex items-center justify-between px-1 pb-2 border-b border-slate-800 mb-2">
          <span className={`text-[11px] font-bold tracking-wider uppercase ${t.titleColor}`}>{title}</span>
          <span className={`font-mono text-[10px] ${t.badgeBg}`}>{list.length} Locations</span>
        </div>

        <div className="relative mb-2">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={popoverSearchQuery}
            onChange={(e) => setPopoverSearchQuery(e.target.value)}
            placeholder="Type city or country..."
            className={`w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-400 outline-none ${t.searchFocus} transition-colors`}
            autoFocus
          />
        </div>

        <div className="max-h-60 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
          {list.map((item, idx) => (
            <button
              key={`${item.full}-${idx}`}
              type="button"
              onClick={() => {
                onSelect(item.full);
                setActiveLocationTarget(null);
                setPopoverSearchQuery('');
              }}
              className={`w-full text-left px-3 py-2 rounded-xl hover:bg-slate-800 transition-colors flex items-center space-x-3 text-xs group cursor-pointer ${
                currentInputValue === item.full
                  ? `${t.activeItemBg} ${t.activeItemBorder} border ${t.activeItemText}`
                  : 'text-slate-200'
              }`}
            >
              <MapPin className={`w-3.5 h-3.5 ${t.pinItem} group-hover:text-white shrink-0`} />
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-white truncate flex items-center justify-between">
                  <span>{item.city}, <span className="text-slate-400 font-normal">{item.country}</span></span>
                  {currentInputValue === item.full && (
                    <span className={`w-1.5 h-1.5 rounded-full ${t.activeDot}`} />
                  )}
                </div>
              </div>
            </button>
          ))}
          {list.length === 0 && (
            <div className="py-4 text-center text-xs text-slate-400">
              No matching locations found.
            </div>
          )}
        </div>
      </div>
    );
  };
  const [hotelLocation, setHotelLocation] = useState('');
  const [hotelCheckIn, setHotelCheckIn] = useState('');

  // Car search states
  const [carLocation, setCarLocation] = useState('');
  const [carDates, setCarDates] = useState('');
  const [carType, setCarType] = useState('Compact SUV');

  // Train search states
  const [trainFrom, setTrainFrom] = useState('');
  const [trainTo, setTrainTo] = useState('');
  const [trainDate, setTrainDate] = useState('');
  const [trainClass, setTrainClass] = useState('Standard Class');

  // Booking notification state
  const [bookedNotice, setBookedNotice] = useState<string | null>(null);

  // Headcount / Passenger counter states (Adults, Children, Infants)
  const [adults, setAdults] = useState(1);
  const [childrenCount, setChildrenCount] = useState(0);
  const [infants, setInfants] = useState(0);
  const [showPassengerDropdown, setShowPassengerDropdown] = useState(false);

  const totalPassengers = adults + childrenCount + infants;
  const getPassengerLabel = () => {
    if (totalPassengers === 1) return '1 Adult';
    const parts = [];
    if (adults > 0) parts.push(`${adults} ${adults === 1 ? 'Adult' : 'Adults'}`);
    if (childrenCount > 0) parts.push(`${childrenCount} ${childrenCount === 1 ? 'Child' : 'Children'}`);
    if (infants > 0) parts.push(`${infants} ${infants === 1 ? 'Infant' : 'Infants'}`);
    return parts.join(', ');
  };

  const renderPackageThemePopover = () => {
    const isExactMatch = PACKAGE_THEMES.some(t => t.name.toLowerCase() === packageTheme.toLowerCase().trim());
    const query = isExactMatch ? '' : packageTheme.toLowerCase().trim();
    const filteredThemes = query
      ? PACKAGE_THEMES.filter(t => t.name.toLowerCase().includes(query) || t.desc.toLowerCase().includes(query))
      : PACKAGE_THEMES;

    return (
      <div className="absolute left-0 top-full mt-2 w-80 sm:w-96 rounded-2xl liquid-glass bg-black/90 backdrop-blur-2xl border border-white/20 shadow-2xl p-2 z-50 text-left text-white animate-fade-in-up font-sans">
        <div className="text-[11px] font-bold tracking-wider text-white/50 uppercase px-3 py-1.5 border-b border-white/10 mb-1 flex items-center justify-between">
          <span>Select Vacation Theme</span>
          <span className="text-emerald-400 font-mono text-[10px]">{PACKAGE_THEMES.length} Categories</span>
        </div>
        <div className="max-h-64 overflow-y-auto space-y-1 pr-1 scrollbar-thin">
          {filteredThemes.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => {
                setPackageTheme(item.name);
                setShowPackageThemeDropdown(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-xl hover:bg-white/15 transition-colors flex items-center space-x-3 text-xs group cursor-pointer ${packageTheme === item.name ? 'bg-white/20 font-bold' : ''}`}
            >
              <span className="text-base shrink-0">{item.icon}</span>
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-white truncate flex items-center justify-between">
                  <span>{item.name}</span>
                  {packageTheme === item.name && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
                </div>
                <div className="text-[10px] text-white/60 truncate">{item.desc}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderHomestayTypePopover = () => {
    const isExactMatch = HOMESTAY_PROPERTY_TYPES.some(t => t.name.toLowerCase() === homestayType.toLowerCase().trim());
    const query = isExactMatch ? '' : homestayType.toLowerCase().trim();
    const filteredTypes = query
      ? HOMESTAY_PROPERTY_TYPES.filter(t => t.name.toLowerCase().includes(query) || t.desc.toLowerCase().includes(query))
      : HOMESTAY_PROPERTY_TYPES;

    return (
      <div className="absolute left-0 top-full mt-2 w-80 sm:w-96 rounded-2xl liquid-glass bg-black/90 backdrop-blur-2xl border border-white/20 shadow-2xl p-2 z-50 text-left text-white animate-fade-in-up font-sans">
        <div className="text-[11px] font-bold tracking-wider text-white/50 uppercase px-3 py-1.5 border-b border-white/10 mb-1 flex items-center justify-between">
          <span>Select Property Type</span>
          <span className="text-rose-400 font-mono text-[10px]">{HOMESTAY_PROPERTY_TYPES.length} Options</span>
        </div>
        <div className="max-h-64 overflow-y-auto space-y-1 pr-1 scrollbar-thin">
          {filteredTypes.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => {
                setHomestayType(item.name);
                setShowHomestayTypeDropdown(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-xl hover:bg-white/15 transition-colors flex items-center space-x-3 text-xs group cursor-pointer ${homestayType === item.name ? 'bg-white/20 font-bold' : ''}`}
            >
              <span className="text-base shrink-0">{item.icon}</span>
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-white truncate flex items-center justify-between">
                  <span>{item.name}</span>
                  {homestayType === item.name && <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />}
                </div>
                <div className="text-[10px] text-white/60 truncate">{item.desc}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderTourCategoryPopover = () => {
    const isExactMatch = TOUR_CATEGORIES.some(t => t.name.toLowerCase() === tourCategory.toLowerCase().trim());
    const query = isExactMatch ? '' : tourCategory.toLowerCase().trim();
    const filteredCategories = query
      ? TOUR_CATEGORIES.filter(t => t.name.toLowerCase().includes(query) || t.desc.toLowerCase().includes(query))
      : TOUR_CATEGORIES;

    return (
      <div className="absolute left-0 top-full mt-2 w-80 sm:w-96 rounded-2xl liquid-glass bg-black/90 backdrop-blur-2xl border border-white/20 shadow-2xl p-2 z-50 text-left text-white animate-fade-in-up font-sans">
        <div className="text-[11px] font-bold tracking-wider text-white/50 uppercase px-3 py-1.5 border-b border-white/10 mb-1 flex items-center justify-between">
          <span>Select Tour Category</span>
          <span className="text-amber-400 font-mono text-[10px]">{TOUR_CATEGORIES.length} Categories</span>
        </div>
        <div className="max-h-64 overflow-y-auto space-y-1 pr-1 scrollbar-thin">
          {filteredCategories.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => {
                setTourCategory(item.name);
                setShowTourCategoryDropdown(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-xl hover:bg-white/15 transition-colors flex items-center space-x-3 text-xs group cursor-pointer ${tourCategory === item.name ? 'bg-white/20 font-bold' : ''}`}
            >
              <span className="text-base shrink-0">{item.icon}</span>
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-white truncate flex items-center justify-between">
                  <span>{item.name}</span>
                  {tourCategory === item.name && <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
                </div>
                <div className="text-[10px] text-white/60 truncate">{item.desc}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderCruisePortPopover = (
    currentValue: string,
    onSelect: (val: string) => void,
    title = "Select Cruise Departure Port"
  ) => {
    const isExactMatch = TOP_150_CRUISE_PORTS.some(p => p.name.toLowerCase() === currentValue.toLowerCase().trim());
    const query = isExactMatch ? '' : currentValue.toLowerCase().trim();
    const filteredPorts = query
      ? TOP_150_CRUISE_PORTS.filter(p => p.name.toLowerCase().includes(query) || p.region.toLowerCase().includes(query))
      : TOP_150_CRUISE_PORTS;

    return (
      <div className="absolute left-0 top-full mt-2 w-80 sm:w-96 rounded-2xl liquid-glass bg-black/90 backdrop-blur-2xl border border-white/20 shadow-2xl p-2 z-50 text-left text-white animate-fade-in-up font-sans">
        <div className="text-[11px] font-bold tracking-wider text-white/50 uppercase px-3 py-1.5 border-b border-white/10 mb-1 flex items-center justify-between">
          <span>{title}</span>
          <span className="text-cyan-400 font-mono text-[10px]">{TOP_150_CRUISE_PORTS.length} Ports</span>
        </div>
        <div className="max-h-64 overflow-y-auto space-y-1 pr-1 scrollbar-thin">
          {filteredPorts.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => {
                onSelect(item.name);
                closeAllDropdowns();
              }}
              className={`w-full text-left px-3 py-2 rounded-xl hover:bg-white/15 transition-colors flex items-center space-x-3 text-xs group cursor-pointer ${currentValue === item.name ? 'bg-white/20 font-bold' : ''}`}
            >
              <span className="text-base shrink-0">{item.icon || '⚓'}</span>
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-white truncate flex items-center justify-between">
                  <span>{item.name}</span>
                  {currentValue === item.name && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
                </div>
                <div className="text-[10px] text-white/60 truncate">{item.region}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  };

  // Country Intelligence Helper based on user selected destination
  const getActiveCountryInfo = () => {
    const query = (toCity || hotelLocation || carLocation || trainTo || 'Tokyo, Japan').toLowerCase();

    if (query.includes('india') || query.includes('delhi') || query.includes('mumbai') || query.includes('mukteshwar') || query.includes('bengaluru') || query.includes('goa') || query.includes('inr')) {
      return {
        country: 'India',
        flagIcon: '🇮🇳',
        currency: 'INR (₹)',
        symbol: '₹',
        rateMultiplier: 83,
        primaryAirports: 'DEL (Indira Gandhi Int’l) • BOM (Chhatrapati Shivaji)',
        nationalCarrier: 'Air India / Vistara',
        trainNetwork: 'Vande Bharat Express & Maharajas’ Express',
        rentalCarType: 'Mahindra XUV700 & Toyota Fortuner',
        perks: 'Royal Thali Dining, Station Shuttle, Heritage Courtyard'
      };
    }

    if (query.includes('uk') || query.includes('united kingdom') || query.includes('london') || query.includes('edinburgh') || query.includes('manchester') || query.includes('gbp')) {
      return {
        country: 'United Kingdom',
        flagIcon: '🇬🇧',
        currency: 'GBP (£)',
        symbol: '£',
        rateMultiplier: 0.79,
        primaryAirports: 'LHR (London Heathrow) • LGW (London Gatwick)',
        nationalCarrier: 'British Airways (BA)',
        trainNetwork: 'Eurostar & LNER Azuma High-Speed',
        rentalCarType: 'Aston Martin DB12 & Range Rover Executive',
        perks: 'Afternoon High Tea, West End Theater Concierge'
      };
    }

    if (query.includes('france') || query.includes('paris') || query.includes('nice') || query.includes('eur') || query.includes('europe') || query.includes('switzerland') || query.includes('zurich')) {
      return {
        country: 'France & Western Europe',
        flagIcon: '🇫🇷',
        currency: 'EUR (€)',
        symbol: '€',
        rateMultiplier: 0.92,
        primaryAirports: 'CDG (Paris Charles de Gaulle) • ZRH (Zurich)',
        nationalCarrier: 'Air France / Swiss Int’l',
        trainNetwork: 'TGV Inoui & Glacier Express',
        rentalCarType: 'Porsche Taycan EV & BMW 7-Series',
        perks: 'Michelin Star Dining, Eiffel / Alpine View'
      };
    }

    if (query.includes('uae') || query.includes('dubai') || query.includes('abu dhabi') || query.includes('aed')) {
      return {
        country: 'United Arab Emirates',
        flagIcon: '🇦🇪',
        currency: 'AED (د.إ)',
        symbol: 'AED',
        rateMultiplier: 3.67,
        primaryAirports: 'DXB (Dubai International) • AUH (Zayed Int’l)',
        nationalCarrier: 'Emirates Airline (A380 First Suites)',
        trainNetwork: 'Dubai Metro Red Line VIP & Etihad Rail',
        rentalCarType: 'Lamborghini Urus & Rolls-Royce Cullinan',
        perks: 'Helicopter Airport Escort, Private Desert Safari'
      };
    }

    if (query.includes('usa') || query.includes('united states') || query.includes('new york') || query.includes('los angeles') || query.includes('san francisco') || query.includes('jfk') || query.includes('lax')) {
      return {
        country: 'United States',
        flagIcon: '🇺🇸',
        currency: 'USD ($)',
        symbol: '$',
        rateMultiplier: 1.0,
        primaryAirports: 'JFK (New York JFK) • LAX (Los Angeles Int’l)',
        nationalCarrier: 'Delta Air Lines / United Polaris',
        trainNetwork: 'Acela Express High-Speed Rail',
        rentalCarType: 'Tesla Model S Plaid & Cadillac Escalade ESV',
        perks: 'Central Park Skyline View, Private Executive Chauffeur'
      };
    }

    // Default to Japan 🇯🇵
    return {
      country: 'Japan',
      flagIcon: '🇯🇵',
      currency: 'USD ($) / JPY (¥)',
      symbol: '$',
      rateMultiplier: 1.0,
      primaryAirports: 'HND (Tokyo Haneda) • NRT (Tokyo Narita)',
      nationalCarrier: 'Japan Airlines (JAL) / ANA',
      trainNetwork: 'Shinkansen Nozomi Bullet Train',
      rentalCarType: 'Toyota Crown Hybrid & Nissan Skyline GT',
      perks: 'Natural Onsen Hot Springs, Kaiseki Dining'
    };
  };

  // Dropdown states
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);
  const [showCabinDropdown, setShowCabinDropdown] = useState(false);
  const [showDateDropdown, setShowDateDropdown] = useState(false);
  const [showCarTypeDropdown, setShowCarTypeDropdown] = useState(false);
  const [showTrainClassDropdown, setShowTrainClassDropdown] = useState(false);
  const [showPackageThemeDropdown, setShowPackageThemeDropdown] = useState(false);
  const [showHomestayTypeDropdown, setShowHomestayTypeDropdown] = useState(false);
  const [showTourCategoryDropdown, setShowTourCategoryDropdown] = useState(false);
  const [showCruiseDepartureDropdown, setShowCruiseDepartureDropdown] = useState(false);
  const [showCruiseArrivalDropdown, setShowCruiseArrivalDropdown] = useState(false);

  const closeAllDropdowns = () => {
    setShowFromDropdown(false);
    setShowToDropdown(false);
    setShowCabinDropdown(false);
    setShowDateDropdown(false);
    setShowCarTypeDropdown(false);
    setShowTrainClassDropdown(false);
    setShowPassengerDropdown(false);
    setShowPackageThemeDropdown(false);
    setShowHomestayTypeDropdown(false);
    setShowTourCategoryDropdown(false);
    setShowCruiseDepartureDropdown(false);
    setShowCruiseArrivalDropdown(false);
    setActiveOpenDropdown(null);
    setActiveLocationTarget(null);
  };

  const [selectedCountryLocation, setSelectedCountryLocation] = useState('Kyoto, Japan');
  const [activeOpenDropdown, setActiveOpenDropdown] = useState<string | null>(null);
  const [locationSearchQuery, setLocationSearchQuery] = useState('');

  const handleSelectGlobalCountry = (val: string) => {
    setSelectedCountryLocation(val);
    setToCity(val);
    setHotelLocation(val);
    setHomestayLocation(val);
    setPackageDestination(val);
    setTourDestination(val);
    setCarLocation(val);
    setVisaCountry(val.split(',')[1]?.trim() || val);
    setTrainTo(val);
    setBusTo(val);
    closeAllDropdowns();
    setActiveOpenDropdown(null);
    setLocationSearchQuery('');
  };

  const getCategoryTheme = (cat: CategoryType): ColorTheme => {
    switch (cat) {
      case 'Flights': return 'indigo';
      case 'Hotels': return 'amber';
      case 'Homestays & Villas': return 'rose';
      case 'Holiday Packages': return 'emerald';
      case 'Tours & Attractions': return 'amber';
      case 'Buses': return 'violet';
      case 'Trains': return 'rose';
      case 'Cruise': return 'cyan';
      case 'Visa': return 'blue';
      case 'Cars': return 'teal';
      default: return 'amber';
    }
  };

  const renderCountryLocationDropdownButton = (
    customClass = '',
    isDarkTheme = false,
    alignRight = false,
    dropdownId = 'navbar',
    theme: ColorTheme = 'rose'
  ) => {
    const isOpen = activeOpenDropdown === dropdownId;
    const t = COLOR_THEMES[theme] || COLOR_THEMES.rose;
    const q = locationSearchQuery.toLowerCase().trim();
    const filteredLocations = q
      ? ALL_CITY_COUNTRY_ITEMS.filter(
          (item) =>
            item.city.toLowerCase().includes(q) ||
            item.country.toLowerCase().includes(q) ||
            item.full.toLowerCase().includes(q)
        )
      : ALL_CITY_COUNTRY_ITEMS;

    return (
      <div className={`relative ${customClass}`}>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            const next = isOpen ? null : dropdownId;
            closeAllDropdowns();
            setActiveOpenDropdown(next);
          }}
          className={`px-3.5 py-1.5 rounded-full border transition-all cursor-pointer text-xs font-semibold flex items-center space-x-1.5 shadow-sm active:scale-95 whitespace-nowrap ${
            isDarkTheme ? t.btnDark : t.btnLight
          }`}
        >
          <MapPin className={`w-3.5 h-3.5 ${isDarkTheme ? t.pinDark : t.pinLight} shrink-0`} />
          <span className="truncate max-w-[130px] sm:max-w-[180px]">{selectedCountryLocation || 'Select Location'}</span>
          <ChevronDown className="w-3 h-3 opacity-60 ml-0.5 shrink-0" />
        </button>

        {isOpen && (
          <div
            onClick={(e) => e.stopPropagation()}
            className={`absolute ${alignRight ? 'right-0' : 'left-0'} top-full mt-2 w-80 sm:w-96 rounded-2xl bg-slate-900/98 backdrop-blur-2xl border ${t.popoverBorder} shadow-2xl p-3 z-[100] text-left text-white animate-fade-in-up font-sans`}
          >
            <div className="flex items-center justify-between px-1 pb-2 border-b border-slate-800 mb-2">
              <span className={`text-[11px] font-bold tracking-wider uppercase ${t.titleColor}`}>Select Location / Country</span>
              <span className={`font-mono text-[10px] ${t.badgeBg}`}>{filteredLocations.length} Locations</span>
            </div>

            {/* Quick Search Box */}
            <div className="relative mb-2">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={locationSearchQuery}
                onChange={(e) => setLocationSearchQuery(e.target.value)}
                placeholder="Type to filter Kyoto, Paris, London..."
                className={`w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-400 outline-none ${t.searchFocus} transition-colors`}
                autoFocus
              />
            </div>

            <div className="max-h-60 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
              {filteredLocations.map((item, idx) => (
                <button
                  key={`${item.full}-${idx}`}
                  type="button"
                  onClick={() => handleSelectGlobalCountry(item.full)}
                  className={`w-full text-left px-3 py-2 rounded-xl transition-colors flex items-center space-x-3 text-xs group cursor-pointer ${
                    selectedCountryLocation === item.full
                      ? `${t.activeItemBg} ${t.activeItemBorder} border ${t.activeItemText}`
                      : 'hover:bg-slate-800 text-slate-200'
                  }`}
                >
                  <MapPin className={`w-3.5 h-3.5 ${t.pinItem} group-hover:text-white shrink-0`} />
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-white truncate flex items-center justify-between">
                      <span>
                        {item.city}, <span className="text-slate-400 font-normal">{item.country}</span>
                      </span>
                      {selectedCountryLocation === item.full && (
                        <span className={`w-1.5 h-1.5 rounded-full ${t.activeDot}`} />
                      )}
                    </div>
                  </div>
                </button>
              ))}
              {filteredLocations.length === 0 && (
                <div className="py-4 text-center text-xs text-slate-400">
                  No matching cities or countries found.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  const handleSwapCities = () => {
    setFromCity(toCity);
    setToCity(fromCity);
  };

  const handleVideoSwitch = (index: number) => {
    if (index === activeVideo || isTransitioning) return;
    setIsTransitioning(true);
    setActiveVideo(index);
    localStorage.setItem('reflect_active_video', index.toString());

    // Automatically sync active search results category to match selected home tab
    const catMap: Record<number, CategoryType> = {
      0: 'Flights',
      1: 'Hotels',
      2: 'Homestays & Villas',
      3: 'Holiday Packages',
      4: 'Tours & Attractions',
      5: 'Buses',
      6: 'Trains',
      7: 'Cruise',
      8: 'Visa',
      9: 'Cars'
    };
    if (catMap[index]) {
      setSearchResultsCategory(catMap[index]);
    }

    setTimeout(() => {
      setIsTransitioning(false);
    }, 1000);
  };

  const renderPassengerPopover = () => (
    <div className="absolute left-0 mt-2 w-72 rounded-2xl liquid-glass bg-black/90 backdrop-blur-2xl border border-white/20 shadow-2xl p-4 z-50 animate-fade-in-up text-left text-white font-sans">
      {/* Adults */}
      <div className="flex items-center justify-between py-2.5 border-b border-white/10">
        <div>
          <div className="font-semibold text-sm text-white">Adults</div>
          <div className="text-xs text-white/50">Aged 12+</div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            type="button"
            disabled={adults <= 1}
            onClick={() => setAdults(prev => Math.max(1, prev - 1))}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/25 active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all flex items-center justify-center text-sm font-semibold cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-5 text-center font-semibold text-sm">{adults}</span>
          <button
            type="button"
            disabled={adults >= 9}
            onClick={() => setAdults(prev => Math.min(9, prev + 1))}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/25 active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all flex items-center justify-center text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Children */}
      <div className="flex items-center justify-between py-2.5 border-b border-white/10">
        <div>
          <div className="font-semibold text-sm text-white">Children</div>
          <div className="text-xs text-white/50">Aged 2-11</div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            type="button"
            disabled={childrenCount <= 0}
            onClick={() => setChildrenCount(prev => Math.max(0, prev - 1))}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/25 active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all flex items-center justify-center text-sm font-semibold cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-5 text-center font-semibold text-sm">{childrenCount}</span>
          <button
            type="button"
            disabled={childrenCount >= 8}
            onClick={() => setChildrenCount(prev => Math.min(8, prev + 1))}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/25 active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all flex items-center justify-center text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Infants */}
      <div className="flex items-center justify-between py-2.5">
        <div>
          <div className="font-semibold text-sm text-white">Infants</div>
          <div className="text-xs text-white/50">Under 2, on lap</div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            type="button"
            disabled={infants <= 0}
            onClick={() => setInfants(prev => Math.max(0, prev - 1))}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/25 active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all flex items-center justify-center text-sm font-semibold cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-5 text-center font-semibold text-sm">{infants}</span>
          <button
            type="button"
            disabled={infants >= 4}
            onClick={() => setInfants(prev => Math.min(4, prev + 1))}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/25 active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all flex items-center justify-center text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-2 pt-2 border-t border-white/10 flex justify-end">
        <button
          type="button"
          onClick={() => setShowPassengerDropdown(false)}
          className="px-4 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-xs font-semibold text-white transition-all cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );

  const renderDashboardPage = () => (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-amber-400 selection:text-black">
      {/* Dashboard Top Navbar */}
      <nav className="w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-2xl sticky top-0 z-40 px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-6">
          <button
            onClick={() => setViewMode('home')}
            className="flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200/80 transition-all text-xs font-semibold text-slate-700 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Search</span>
          </button>

          <div
            onClick={() => setViewMode('home')}
            className="flex items-center space-x-2 text-slate-900 select-none cursor-pointer"
          >
            <svg viewBox="0 0 100 50" className="h-6 w-auto fill-current text-slate-900">
              <path d="M 15,12 L 62,12 L 67,16 L 76,19 L 45,30 L 17,40 L 42,28 Z" />
            </svg>
            <span className="font-serif italic text-2xl tracking-wide font-bold">Reflect.</span>
          </div>
        </div>

        {/* Right User Controls */}
        <div className="flex items-center space-x-3">
          {renderCountryLocationDropdownButton('', false, false, 'dashboard-navbar', 'emerald')}
          <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>AI Agent Online</span>
          </div>

          <button
            onClick={handleSignOut}
            className="flex items-center space-x-2 px-4 py-1.5 rounded-full bg-slate-100 hover:bg-red-50 border border-slate-200/80 text-xs font-semibold text-red-600 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </nav>

      {/* Main Dashboard Layout Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* User Hero Greeting Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl mb-8 relative overflow-hidden bg-gradient-to-r from-slate-50 via-white to-amber-50/30">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center space-x-5">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-amber-500 via-amber-400 to-amber-200 text-slate-950 flex items-center justify-center font-bold text-2xl sm:text-3xl shadow-xl shrink-0">
                {profileData.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="flex items-center space-x-3 flex-wrap gap-y-1">
                  <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">{profileData.name}</h1>
                  <span className="text-xs px-3 py-1 rounded-full bg-amber-100/80 border border-amber-300 text-amber-900 font-semibold flex items-center space-x-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>VIP AI Agent Member</span>
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">{profileData.email} • Member since 2026</p>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-3 text-center sm:text-right font-sans">
              <div className="p-3 rounded-2xl bg-slate-100/70 border border-slate-200/80">
                <div className="text-lg font-bold text-slate-900">3</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Active Trips</div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-100/70 border border-slate-200/80">
                <div className="text-lg font-bold text-amber-600">$1,500</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Auto-Limit</div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-100/70 border border-slate-200/80">
                <div className="text-lg font-bold text-emerald-600">98%</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">AI Match</div>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex items-center space-x-2 border-b border-slate-200 pb-4 mb-8 overflow-x-auto custom-scrollbar">
          <button
            type="button"
            onClick={() => setDashboardTab('profile')}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer flex items-center space-x-2 ${dashboardTab === 'profile'
              ? 'bg-slate-900 text-white shadow-lg font-bold'
              : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
              }`}
          >
            <User className="w-4 h-4" />
            <span>Personal Profile & Contact</span>
          </button>

          <button
            type="button"
            onClick={() => setDashboardTab('bookings')}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer flex items-center space-x-2 ${dashboardTab === 'bookings'
              ? 'bg-slate-900 text-white shadow-lg font-bold'
              : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
              }`}
          >
            <Clock className="w-4 h-4" />
            <span>My Bookings & Itineraries</span>
          </button>

          <button
            type="button"
            onClick={() => setDashboardTab('ai_prefs')}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer flex items-center space-x-2 ${dashboardTab === 'ai_prefs'
              ? 'bg-slate-900 text-white shadow-lg font-bold'
              : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
              }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>AI Agent Settings</span>
          </button>
        </div>

        {/* Save Confirmation Banner */}
        {profileSaveNotice && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center space-x-2.5 animate-fade-in-up font-sans shadow-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span className="font-semibold text-sm">{profileSaveNotice}</span>
          </div>
        )}

        {/* TAB 1: Profile & Contact Details */}
        {dashboardTab === 'profile' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Personal Contact & Location Details</h2>
                <p className="text-xs text-slate-500 mt-0.5">Used by Reflect AI agent for automated flight, hotel, and transport bookings</p>
              </div>
              <span className="text-[10px] px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 font-mono font-semibold">
                AES-256 Encrypted
              </span>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Full Legal Name</label>
                  <div className="flex items-center px-4 py-3 rounded-2xl bg-slate-100/80 border border-slate-200/80 focus-within:border-slate-400 focus-within:bg-white transition-colors">
                    <User className="w-4 h-4 text-slate-400 mr-3 shrink-0" />
                    <input
                      type="text"
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      className="bg-transparent border-none outline-none text-xs sm:text-sm w-full text-slate-900 placeholder:text-slate-400"
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Primary Email Address</label>
                  <div className="flex items-center px-4 py-3 rounded-2xl bg-slate-100/80 border border-slate-200/80 focus-within:border-slate-400 focus-within:bg-white transition-colors">
                    <Mail className="w-4 h-4 text-slate-400 mr-3 shrink-0" />
                    <input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      className="bg-transparent border-none outline-none text-xs sm:text-sm w-full text-slate-900 placeholder:text-slate-400"
                    />
                  </div>
                </div>

                {/* Contact Number */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Primary Contact Number</label>
                  <div className="flex items-center px-4 py-3 rounded-2xl bg-slate-100/80 border border-slate-200/80 focus-within:border-slate-900 focus-within:bg-white focus-within:ring-2 focus-within:ring-slate-900/10 transition-all hover:border-slate-300">
                    <Phone className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
                    <div className="flex items-center border-r border-slate-300/80 pr-2 mr-2.5 shrink-0">
                      <select
                        value={profileData.contactNo.split(' ')[0] || '+1'}
                        onChange={(e) => {
                          const code = e.target.value;
                          const rest = profileData.contactNo.replace(/^\+\d+\s*/, '');
                          setProfileData({ ...profileData, contactNo: `${code} ${rest}`.trim() });
                        }}
                        className="bg-transparent border-none outline-none text-xs font-semibold text-slate-800 appearance-none cursor-pointer pr-1"
                      >
                        <option value="+1">🇺🇸 +1 (US/CA)</option>
                        <option value="+91">🇮🇳 +91 (IN)</option>
                        <option value="+44">🇬🇧 +44 (UK)</option>
                        <option value="+61">🇦🇺 +61 (AU)</option>
                        <option value="+49">🇩🇪 +49 (DE)</option>
                        <option value="+33">🇫🇷 +33 (FR)</option>
                        <option value="+81">🇯🇵 +81 (JP)</option>
                        <option value="+971">🇦🇪 +971 (AE)</option>
                        <option value="+65">🇸🇬 +65 (SG)</option>
                        <option value="+82">🇰🇷 +82 (KR)</option>
                        <option value="+39">🇮🇹 +39 (IT)</option>
                        <option value="+34">🇪🇸 +34 (ES)</option>
                        <option value="+31">🇳🇱 +31 (NL)</option>
                        <option value="+41">🇨🇭 +41 (CH)</option>
                        <option value="+55">🇧🇷 +55 (BR)</option>
                        <option value="+52">🇲🇽 +52 (MX)</option>
                        <option value="+66">🇹🇭 +66 (TH)</option>
                        <option value="+60">🇲🇾 +60 (MY)</option>
                        <option value="+62">🇮🇩 +62 (ID)</option>
                        <option value="+966">🇸🇦 +966 (SA)</option>
                        <option value="+86">🇨🇳 +86 (CN)</option>
                        <option value="+64">🇳🇿 +64 (NZ)</option>
                        <option value="+27">🇿🇦 +27 (ZA)</option>
                        <option value="+90">🇹🇷 +90 (TR)</option>
                      </select>
                      <ChevronDown className="w-3 h-3 text-slate-500 shrink-0 pointer-events-none" />
                    </div>
                    <input
                      type="text"
                      placeholder="(555) 234-5678"
                      value={profileData.contactNo.replace(/^\+\d+\s*/, '')}
                      onChange={(e) => {
                        const code = profileData.contactNo.split(' ')[0] || '+1';
                        setProfileData({ ...profileData, contactNo: `${code} ${e.target.value}` });
                      }}
                      className="bg-transparent border-none outline-none text-xs sm:text-sm w-full text-slate-900 placeholder:text-slate-400 font-medium"
                    />
                  </div>
                </div>

                {/* Alternate Phone Number */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Alternate Contact Number</label>
                  <div className="flex items-center px-4 py-3 rounded-2xl bg-slate-100/80 border border-slate-200/80 focus-within:border-slate-900 focus-within:bg-white focus-within:ring-2 focus-within:ring-slate-900/10 transition-all hover:border-slate-300">
                    <Phone className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
                    <div className="flex items-center border-r border-slate-300/80 pr-2 mr-2.5 shrink-0">
                      <select
                        value={profileData.alternateNo.split(' ')[0] || '+1'}
                        onChange={(e) => {
                          const code = e.target.value;
                          const rest = profileData.alternateNo.replace(/^\+\d+\s*/, '');
                          setProfileData({ ...profileData, alternateNo: `${code} ${rest}`.trim() });
                        }}
                        className="bg-transparent border-none outline-none text-xs font-semibold text-slate-800 appearance-none cursor-pointer pr-1"
                      >
                        <option value="+1">🇺🇸 +1 (US/CA)</option>
                        <option value="+91">🇮🇳 +91 (IN)</option>
                        <option value="+44">🇬🇧 +44 (UK)</option>
                        <option value="+61">🇦🇺 +61 (AU)</option>
                        <option value="+49">🇩🇪 +49 (DE)</option>
                        <option value="+33">🇫🇷 +33 (FR)</option>
                        <option value="+81">🇯🇵 +81 (JP)</option>
                        <option value="+971">🇦🇪 +971 (AE)</option>
                        <option value="+65">🇸🇬 +65 (SG)</option>
                        <option value="+82">🇰🇷 +82 (KR)</option>
                        <option value="+39">🇮🇹 +39 (IT)</option>
                        <option value="+34">🇪🇸 +34 (ES)</option>
                        <option value="+31">🇳🇱 +31 (NL)</option>
                        <option value="+41">🇨🇭 +41 (CH)</option>
                        <option value="+55">🇧🇷 +55 (BR)</option>
                        <option value="+52">🇲🇽 +52 (MX)</option>
                        <option value="+66">🇹🇭 +66 (TH)</option>
                        <option value="+60">🇲🇾 +60 (MY)</option>
                        <option value="+62">🇮🇩 +62 (ID)</option>
                        <option value="+966">🇸🇦 +966 (SA)</option>
                        <option value="+86">🇨🇳 +86 (CN)</option>
                        <option value="+64">🇳🇿 +64 (NZ)</option>
                        <option value="+27">🇿🇦 +27 (ZA)</option>
                        <option value="+90">🇹🇷 +90 (TR)</option>
                      </select>
                      <ChevronDown className="w-3 h-3 text-slate-500 shrink-0 pointer-events-none" />
                    </div>
                    <input
                      type="text"
                      placeholder="(555) 987-6543"
                      value={profileData.alternateNo.replace(/^\+\d+\s*/, '')}
                      onChange={(e) => {
                        const code = profileData.alternateNo.split(' ')[0] || '+1';
                        setProfileData({ ...profileData, alternateNo: `${code} ${e.target.value}` });
                      }}
                      className="bg-transparent border-none outline-none text-xs sm:text-sm w-full text-slate-900 placeholder:text-slate-400 font-medium"
                    />
                  </div>
                </div>

                {/* Country */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Country</label>
                  <div className="flex items-center px-4 py-3 rounded-2xl bg-slate-100/80 border border-slate-200/80 focus-within:border-slate-900 focus-within:bg-white focus-within:ring-2 focus-within:ring-slate-900/10 transition-all hover:border-slate-300">
                    <Globe className="w-4 h-4 text-slate-400 mr-3 shrink-0" />
                    <select
                      value={profileData.country}
                      onChange={(e) => setProfileData({ ...profileData, country: e.target.value, state: '' })}
                      className="bg-transparent border-none outline-none text-xs sm:text-sm w-full text-slate-900 font-medium appearance-none cursor-pointer pr-2"
                    >
                      <option value="">Select Country</option>
                      <option value="United States">🇺🇸 United States</option>
                      <option value="India">🇮🇳 India</option>
                      <option value="United Kingdom">🇬🇧 United Kingdom</option>
                      <option value="Canada">🇨🇦 Canada</option>
                      <option value="Australia">🇦🇺 Australia</option>
                      <option value="Germany">🇩🇪 Germany</option>
                      <option value="France">🇫🇷 France</option>
                      <option value="Japan">🇯🇵 Japan</option>
                      <option value="UAE">🇦🇪 United Arab Emirates</option>
                      <option value="Singapore">🇸🇬 Singapore</option>
                      <option value="South Korea">🇰🇷 South Korea</option>
                      <option value="Italy">🇮🇹 Italy</option>
                      <option value="Spain">🇪🇸 Spain</option>
                      <option value="Netherlands">🇳🇱 Netherlands</option>
                      <option value="Switzerland">🇨🇭 Switzerland</option>
                      <option value="Brazil">🇧🇷 Brazil</option>
                      <option value="Mexico">🇲🇽 Mexico</option>
                      <option value="Thailand">🇹🇭 Thailand</option>
                      <option value="Malaysia">🇲🇾 Malaysia</option>
                      <option value="Indonesia">🇮🇩 Indonesia</option>
                      <option value="Saudi Arabia">🇸🇦 Saudi Arabia</option>
                      <option value="China">🇨🇳 China</option>
                      <option value="New Zealand">🇳🇿 New Zealand</option>
                      <option value="South Africa">🇿🇦 South Africa</option>
                      <option value="Turkey">🇹🇷 Turkey</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 ml-1" />
                  </div>
                </div>

                {/* State / Province */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">State / Province</label>
                  <div className="flex items-center px-4 py-3 rounded-2xl bg-slate-100/80 border border-slate-200/80 focus-within:border-slate-900 focus-within:bg-white focus-within:ring-2 focus-within:ring-slate-900/10 transition-all hover:border-slate-300">
                    <MapPin className="w-4 h-4 text-slate-400 mr-3 shrink-0" />
                    <select
                      value={profileData.state}
                      onChange={(e) => setProfileData({ ...profileData, state: e.target.value })}
                      className="bg-transparent border-none outline-none text-xs sm:text-sm w-full text-slate-900 font-medium appearance-none cursor-pointer pr-2"
                    >
                      <option value="">Select State / Province</option>
                      {profileData.country === 'United States' && (
                        <>
                          <option value="Alabama">Alabama</option>
                          <option value="Alaska">Alaska</option>
                          <option value="Arizona">Arizona</option>
                          <option value="Arkansas">Arkansas</option>
                          <option value="California">California</option>
                          <option value="Colorado">Colorado</option>
                          <option value="Connecticut">Connecticut</option>
                          <option value="Delaware">Delaware</option>
                          <option value="Florida">Florida</option>
                          <option value="Georgia">Georgia</option>
                          <option value="Hawaii">Hawaii</option>
                          <option value="Idaho">Idaho</option>
                          <option value="Illinois">Illinois</option>
                          <option value="Indiana">Indiana</option>
                          <option value="Iowa">Iowa</option>
                          <option value="Kansas">Kansas</option>
                          <option value="Kentucky">Kentucky</option>
                          <option value="Louisiana">Louisiana</option>
                          <option value="Maine">Maine</option>
                          <option value="Maryland">Maryland</option>
                          <option value="Massachusetts">Massachusetts</option>
                          <option value="Michigan">Michigan</option>
                          <option value="Minnesota">Minnesota</option>
                          <option value="Mississippi">Mississippi</option>
                          <option value="Missouri">Missouri</option>
                          <option value="Montana">Montana</option>
                          <option value="Nebraska">Nebraska</option>
                          <option value="Nevada">Nevada</option>
                          <option value="New Hampshire">New Hampshire</option>
                          <option value="New Jersey">New Jersey</option>
                          <option value="New Mexico">New Mexico</option>
                          <option value="New York">New York</option>
                          <option value="North Carolina">North Carolina</option>
                          <option value="North Dakota">North Dakota</option>
                          <option value="Ohio">Ohio</option>
                          <option value="Oklahoma">Oklahoma</option>
                          <option value="Oregon">Oregon</option>
                          <option value="Pennsylvania">Pennsylvania</option>
                          <option value="Rhode Island">Rhode Island</option>
                          <option value="South Carolina">South Carolina</option>
                          <option value="South Dakota">South Dakota</option>
                          <option value="Tennessee">Tennessee</option>
                          <option value="Texas">Texas</option>
                          <option value="Utah">Utah</option>
                          <option value="Vermont">Vermont</option>
                          <option value="Virginia">Virginia</option>
                          <option value="Washington">Washington</option>
                          <option value="West Virginia">West Virginia</option>
                          <option value="Wisconsin">Wisconsin</option>
                          <option value="Wyoming">Wyoming</option>
                        </>
                      )}
                      {profileData.country === 'India' && (
                        <>
                          <option value="Andhra Pradesh">Andhra Pradesh</option>
                          <option value="Bihar">Bihar</option>
                          <option value="Delhi">Delhi</option>
                          <option value="Goa">Goa</option>
                          <option value="Gujarat">Gujarat</option>
                          <option value="Haryana">Haryana</option>
                          <option value="Himachal Pradesh">Himachal Pradesh</option>
                          <option value="Jharkhand">Jharkhand</option>
                          <option value="Karnataka">Karnataka</option>
                          <option value="Kerala">Kerala</option>
                          <option value="Madhya Pradesh">Madhya Pradesh</option>
                          <option value="Maharashtra">Maharashtra</option>
                          <option value="Punjab">Punjab</option>
                          <option value="Rajasthan">Rajasthan</option>
                          <option value="Tamil Nadu">Tamil Nadu</option>
                          <option value="Telangana">Telangana</option>
                          <option value="Uttar Pradesh">Uttar Pradesh</option>
                          <option value="West Bengal">West Bengal</option>
                        </>
                      )}
                      {profileData.country === 'United Kingdom' && (
                        <>
                          <option value="England">England</option>
                          <option value="Scotland">Scotland</option>
                          <option value="Wales">Wales</option>
                          <option value="Northern Ireland">Northern Ireland</option>
                        </>
                      )}
                      {profileData.country === 'Canada' && (
                        <>
                          <option value="Alberta">Alberta</option>
                          <option value="British Columbia">British Columbia</option>
                          <option value="Manitoba">Manitoba</option>
                          <option value="Ontario">Ontario</option>
                          <option value="Quebec">Quebec</option>
                          <option value="Saskatchewan">Saskatchewan</option>
                        </>
                      )}
                      {profileData.country === 'Australia' && (
                        <>
                          <option value="New South Wales">New South Wales</option>
                          <option value="Victoria">Victoria</option>
                          <option value="Queensland">Queensland</option>
                          <option value="Western Australia">Western Australia</option>
                          <option value="South Australia">South Australia</option>
                          <option value="Tasmania">Tasmania</option>
                        </>
                      )}
                      {profileData.country === 'Japan' && (
                        <>
                          <option value="Tokyo">Tokyo</option>
                          <option value="Osaka">Osaka</option>
                          <option value="Kyoto">Kyoto</option>
                          <option value="Hokkaido">Hokkaido</option>
                          <option value="Okinawa">Okinawa</option>
                          <option value="Aichi">Aichi</option>
                        </>
                      )}
                      {profileData.country === 'UAE' && (
                        <>
                          <option value="Abu Dhabi">Abu Dhabi</option>
                          <option value="Dubai">Dubai</option>
                          <option value="Sharjah">Sharjah</option>
                          <option value="Ajman">Ajman</option>
                          <option value="Ras Al Khaimah">Ras Al Khaimah</option>
                        </>
                      )}
                      {profileData.country === 'Germany' && (
                        <>
                          <option value="Bavaria">Bavaria</option>
                          <option value="Berlin">Berlin</option>
                          <option value="Hamburg">Hamburg</option>
                          <option value="Hesse">Hesse</option>
                          <option value="North Rhine-Westphalia">North Rhine-Westphalia</option>
                          <option value="Saxony">Saxony</option>
                        </>
                      )}
                      {profileData.country === 'France' && (
                        <>
                          <option value="Île-de-France">Île-de-France</option>
                          <option value="Provence-Alpes-Côte d'Azur">Provence-Alpes-Côte d&apos;Azur</option>
                          <option value="Occitanie">Occitanie</option>
                          <option value="Auvergne-Rhône-Alpes">Auvergne-Rhône-Alpes</option>
                          <option value="Normandy">Normandy</option>
                          <option value="Brittany">Brittany</option>
                        </>
                      )}
                      {!['United States', 'India', 'United Kingdom', 'Canada', 'Australia', 'Japan', 'UAE', 'Germany', 'France'].includes(profileData.country) && profileData.country && (
                        <option value="Other">Other</option>
                      )}
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 ml-1" />
                  </div>
                </div>

                {/* City */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">City</label>
                  <div className="flex items-center px-4 py-3 rounded-2xl bg-slate-100/80 border border-slate-200/80 focus-within:border-slate-900 focus-within:bg-white focus-within:ring-2 focus-within:ring-slate-900/10 transition-all hover:border-slate-300">
                    <MapPin className="w-4 h-4 text-slate-400 mr-3 shrink-0" />
                    <select
                      value={profileData.city}
                      onChange={(e) => setProfileData({ ...profileData, city: e.target.value })}
                      className="bg-transparent border-none outline-none text-xs sm:text-sm w-full text-slate-900 font-medium appearance-none cursor-pointer pr-2"
                    >
                      <option value="">Select City</option>

                      {/* State/Region specific cities */}
                      {profileData.state === 'California' && (
                        <>
                          <option value="San Francisco">San Francisco</option>
                          <option value="Los Angeles">Los Angeles</option>
                          <option value="San Jose">San Jose</option>
                          <option value="San Diego">San Diego</option>
                          <option value="Sacramento">Sacramento</option>
                        </>
                      )}
                      {profileData.state === 'New York' && (
                        <>
                          <option value="New York City">New York City</option>
                          <option value="Buffalo">Buffalo</option>
                          <option value="Albany">Albany</option>
                          <option value="Rochester">Rochester</option>
                        </>
                      )}
                      {profileData.state === 'Texas' && (
                        <>
                          <option value="Austin">Austin</option>
                          <option value="Houston">Houston</option>
                          <option value="Dallas">Dallas</option>
                          <option value="San Antonio">San Antonio</option>
                        </>
                      )}
                      {profileData.state === 'Florida' && (
                        <>
                          <option value="Miami">Miami</option>
                          <option value="Orlando">Orlando</option>
                          <option value="Tampa">Tampa</option>
                          <option value="Jacksonville">Jacksonville</option>
                        </>
                      )}

                      {profileData.country === 'India' && (
                        <>
                          <option value="New Delhi">New Delhi</option>
                          <option value="Mumbai">Mumbai</option>
                          <option value="Bengaluru">Bengaluru</option>
                          <option value="Hyderabad">Hyderabad</option>
                          <option value="Chennai">Chennai</option>
                          <option value="Kolkata">Kolkata</option>
                          <option value="Pune">Pune</option>
                          <option value="Ahmedabad">Ahmedabad</option>
                          <option value="Jaipur">Jaipur</option>
                        </>
                      )}

                      {profileData.country === 'United Kingdom' && (
                        <>
                          <option value="London">London</option>
                          <option value="Manchester">Manchester</option>
                          <option value="Edinburgh">Edinburgh</option>
                          <option value="Birmingham">Birmingham</option>
                          <option value="Glasgow">Glasgow</option>
                        </>
                      )}

                      {profileData.country === 'Japan' && (
                        <>
                          <option value="Tokyo">Tokyo</option>
                          <option value="Osaka">Osaka</option>
                          <option value="Kyoto">Kyoto</option>
                          <option value="Yokohama">Yokohama</option>
                          <option value="Sapporo">Sapporo</option>
                        </>
                      )}

                      {profileData.country === 'Canada' && (
                        <>
                          <option value="Toronto">Toronto</option>
                          <option value="Vancouver">Vancouver</option>
                          <option value="Montreal">Montreal</option>
                          <option value="Calgary">Calgary</option>
                          <option value="Ottawa">Ottawa</option>
                        </>
                      )}

                      {profileData.country === 'Australia' && (
                        <>
                          <option value="Sydney">Sydney</option>
                          <option value="Melbourne">Melbourne</option>
                          <option value="Brisbane">Brisbane</option>
                          <option value="Perth">Perth</option>
                        </>
                      )}

                      {profileData.country === 'UAE' && (
                        <>
                          <option value="Dubai">Dubai</option>
                          <option value="Abu Dhabi">Abu Dhabi</option>
                          <option value="Sharjah">Sharjah</option>
                        </>
                      )}

                      {profileData.country === 'France' && (
                        <>
                          <option value="Paris">Paris</option>
                          <option value="Lyon">Lyon</option>
                          <option value="Marseille">Marseille</option>
                          <option value="Nice">Nice</option>
                        </>
                      )}

                      {profileData.country === 'Germany' && (
                        <>
                          <option value="Berlin">Berlin</option>
                          <option value="Munich">Munich</option>
                          <option value="Frankfurt">Frankfurt</option>
                          <option value="Hamburg">Hamburg</option>
                        </>
                      )}

                      {/* Global Major Hubs */}
                      <optgroup label="Major World Hubs">
                        <option value="San Francisco">San Francisco</option>
                        <option value="New York">New York</option>
                        <option value="London">London</option>
                        <option value="Tokyo">Tokyo</option>
                        <option value="Paris">Paris</option>
                        <option value="Singapore">Singapore</option>
                        <option value="Dubai">Dubai</option>
                        <option value="Sydney">Sydney</option>
                        <option value="Toronto">Toronto</option>
                        <option value="Hong Kong">Hong Kong</option>
                        <option value="Seoul">Seoul</option>
                        <option value="Other">Other</option>
                      </optgroup>
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 ml-1" />
                  </div>
                </div>

                {/* Home Airport */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Default Home Airport</label>
                  <div className="flex items-center px-4 py-3 rounded-2xl bg-slate-100/80 border border-slate-200/80 focus-within:border-slate-900 focus-within:bg-white focus-within:ring-2 focus-within:ring-slate-900/10 transition-all hover:border-slate-300">
                    <PlaneTakeoff className="w-4 h-4 text-slate-400 mr-3 shrink-0" />
                    <select
                      value={profileData.homeAirport}
                      onChange={(e) => setProfileData({ ...profileData, homeAirport: e.target.value })}
                      className="bg-transparent border-none outline-none text-xs sm:text-sm w-full text-slate-900 font-medium appearance-none cursor-pointer pr-2"
                    >
                      <option value="SFO">SFO - San Francisco International (USA)</option>
                      <option value="JFK">JFK - New York John F. Kennedy (USA)</option>
                      <option value="LAX">LAX - Los Angeles International (USA)</option>
                      <option value="LHR">LHR - London Heathrow (UK)</option>
                      <option value="HND">HND - Tokyo Haneda (Japan)</option>
                      <option value="NRT">NRT - Tokyo Narita (Japan)</option>
                      <option value="DEL">DEL - Indira Gandhi International (India)</option>
                      <option value="BOM">BOM - Chhatrapati Shivaji Maharaj (India)</option>
                      <option value="DXB">DXB - Dubai International (UAE)</option>
                      <option value="CDG">CDG - Paris Charles de Gaulle (France)</option>
                      <option value="FRA">FRA - Frankfurt Airport (Germany)</option>
                      <option value="SYD">SYD - Sydney Kingsford Smith (Australia)</option>
                      <option value="YYZ">YYZ - Toronto Pearson (Canada)</option>
                      <option value="SIN">SIN - Singapore Changi (Singapore)</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 ml-1 pointer-events-none" />
                  </div>
                </div>

                {/* Passport Reference */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Passport / National ID</label>
                  <div className="flex items-center px-4 py-3 rounded-2xl bg-slate-100/80 border border-slate-200/80 focus-within:border-slate-400 focus-within:bg-white transition-colors">
                    <ShieldCheck className="w-4 h-4 text-slate-400 mr-3 shrink-0" />
                    <input
                      type="text"
                      placeholder="US98240182"
                      value={profileData.passportNo}
                      onChange={(e) => setProfileData({ ...profileData, passportNo: e.target.value })}
                      className="bg-transparent border-none outline-none text-xs sm:text-sm w-full text-slate-900 font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="px-8 py-3 rounded-2xl bg-slate-900 text-white font-semibold text-xs sm:text-sm hover:bg-slate-800 active:scale-95 transition-all flex items-center space-x-2 cursor-pointer shadow-xl"
                >
                  <Save className="w-4 h-4" />
                  <span>Save All Profile Changes</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 2: Bookings */}
        {dashboardTab === 'bookings' && (
          <div className="space-y-4">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-md hover:shadow-lg transition-all flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center space-x-4">
                <div className="p-3.5 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200">
                  <PlaneTakeoff className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-base font-bold text-slate-900">Japan Airlines — SFO to Tokyo Haneda (JL005)</div>
                  <div className="text-xs text-slate-500 mt-0.5">Oct 15, 2026 • Nonstop 9h 30m • Seat 14A (Window)</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-xs px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold border border-emerald-200">
                  Confirmed & Ticketed
                </span>
                <button className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 border border-slate-200 transition-colors cursor-pointer">
                  Download E-Ticket
                </button>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-md hover:shadow-lg transition-all flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center space-x-4">
                <div className="p-3.5 rounded-2xl bg-blue-50 text-blue-600 border border-blue-200">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-base font-bold text-slate-900">Park Hyatt Tokyo</div>
                  <div className="text-xs text-slate-500 mt-0.5">3 Nights • Deluxe Skyline Room • Free Breakfast & Spa Access</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-xs px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold border border-emerald-200">
                  Reserved
                </span>
                <button className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 border border-slate-200 transition-colors cursor-pointer">
                  View Voucher
                </button>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-md hover:shadow-lg transition-all flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center space-x-4">
                <div className="p-3.5 rounded-2xl bg-purple-50 text-purple-600 border border-purple-200">
                  <Car className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-base font-bold text-slate-900">Hertz Rent-a-Car — Toyota RAV4 SUV</div>
                  <div className="text-xs text-slate-500 mt-0.5">Oct 15 - Oct 22 • Unlimited Mileage • Express Terminal Pick-up</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-800 font-semibold border border-blue-200">
                  Ready for Pick-up
                </span>
                <button className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 border border-slate-200 transition-colors cursor-pointer">
                  Details
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: AI Preferences */}
        {dashboardTab === 'ai_prefs' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Autonomous Agent Settings</h2>
              <p className="text-xs text-slate-500 mt-0.5">Control how the Reflect AI agent plans and books trips on your behalf</p>
            </div>

            <div className="space-y-4 text-xs font-sans">
              {/* Price Threshold Dropdown */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 flex items-center justify-between flex-wrap gap-3 hover:border-slate-300 transition-all">
                <div>
                  <div className="font-bold text-slate-900 text-sm">Automatic Booking Price Threshold</div>
                  <div className="text-xs text-slate-500 mt-0.5">Reflect AI will auto-book trips under this limit without extra confirmation</div>
                </div>
                <div className="flex items-center px-3.5 py-2 rounded-xl bg-white border border-slate-300 shadow-sm focus-within:ring-2 focus-within:ring-amber-500/30">
                  <select
                    value={profileData.autoLimit || '$1,500 USD'}
                    onChange={(e) => setProfileData({ ...profileData, autoLimit: e.target.value })}
                    className="bg-transparent border-none outline-none text-xs font-bold text-amber-700 appearance-none cursor-pointer pr-2"
                  >
                    <option value="$500 USD">$500 USD</option>
                    <option value="$1,000 USD">$1,000 USD</option>
                    <option value="$1,500 USD">$1,500 USD (Recommended)</option>
                    <option value="$2,500 USD">$2,500 USD</option>
                    <option value="$5,000 USD">$5,000 USD (VIP Unlocked)</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-amber-600 shrink-0 pointer-events-none" />
                </div>
              </div>

              {/* Seat Allocation Dropdown */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 flex items-center justify-between flex-wrap gap-3 hover:border-slate-300 transition-all">
                <div>
                  <div className="font-bold text-slate-900 text-sm">Seat Allocation Preference</div>
                  <div className="text-xs text-slate-500 mt-0.5">Automatically requested for flight & train reservations</div>
                </div>
                <div className="flex items-center px-3.5 py-2 rounded-xl bg-white border border-slate-300 shadow-sm focus-within:ring-2 focus-within:ring-slate-900/10">
                  <select
                    value={profileData.seatPreference || 'Window Seat'}
                    onChange={(e) => setProfileData({ ...profileData, seatPreference: e.target.value })}
                    className="bg-transparent border-none outline-none text-xs font-semibold text-slate-800 appearance-none cursor-pointer pr-2"
                  >
                    <option value="Window Seat">🪟 Window Seat</option>
                    <option value="Aisle Seat">🚶 Aisle Seat</option>
                    <option value="Extra Legroom">🦵 Extra Legroom Exit Row</option>
                    <option value="Upper Deck / First Class">👑 Upper Deck / Gran Class</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500 shrink-0 pointer-events-none" />
                </div>
              </div>

              {/* Meal Preference Dropdown */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 flex items-center justify-between flex-wrap gap-3 hover:border-slate-300 transition-all">
                <div>
                  <div className="font-bold text-slate-900 text-sm">Dietary & Meal Options</div>
                  <div className="text-xs text-slate-500 mt-0.5">Passed automatically to airline and hotel dining systems</div>
                </div>
                <div className="flex items-center px-3.5 py-2 rounded-xl bg-white border border-slate-300 shadow-sm focus-within:ring-2 focus-within:ring-slate-900/10">
                  <select
                    value={profileData.mealPreference || 'Standard Vegetarian'}
                    onChange={(e) => setProfileData({ ...profileData, mealPreference: e.target.value })}
                    className="bg-transparent border-none outline-none text-xs font-semibold text-slate-800 appearance-none cursor-pointer pr-2"
                  >
                    <option value="Standard Vegetarian">🥗 Asian Vegetarian (AVML)</option>
                    <option value="Vegan Meal">🌱 Vegan Meal (VGML)</option>
                    <option value="Jain Meal">🪷 Strict Jain Meal (VJML)</option>
                    <option value="Kosher Meal">📜 Certified Kosher (KSML)</option>
                    <option value="Halal Meal">🌙 Certified Halal (MOML)</option>
                    <option value="Gluten Free">🌾 Gluten Tolerant / Free (GFML)</option>
                    <option value="Chef Gourmet Standard">🍱 Chef Gourmet Standard</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500 shrink-0 pointer-events-none" />
                </div>
              </div>

              {/* Preferred Currency Dropdown */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 flex items-center justify-between flex-wrap gap-3 hover:border-slate-300 transition-all">
                <div>
                  <div className="font-bold text-slate-900 text-sm">Preferred Display Currency</div>
                  <div className="text-xs text-slate-500 mt-0.5">Primary currency displayed across search results and itineraries</div>
                </div>
                <div className="flex items-center px-3.5 py-2 rounded-xl bg-white border border-slate-300 shadow-sm focus-within:ring-2 focus-within:ring-slate-900/10">
                  <select
                    value={profileData.preferredCurrency || 'USD'}
                    onChange={(e) => setProfileData({ ...profileData, preferredCurrency: e.target.value })}
                    className="bg-transparent border-none outline-none text-xs font-semibold text-slate-800 appearance-none cursor-pointer pr-2"
                  >
                    <option value="USD">💵 USD ($ United States Dollar)</option>
                    <option value="INR">🇮🇳 INR (₹ Indian Rupee)</option>
                    <option value="GBP">🇬🇧 GBP (£ British Pound)</option>
                    <option value="EUR">🇪🇺 EUR (€ Euro)</option>
                    <option value="JPY">🇯🇵 JPY (¥ Japanese Yen)</option>
                    <option value="AED">🇦🇪 AED (AED Dirham)</option>
                    <option value="CAD">🇨🇦 CAD (C$ Canadian Dollar)</option>
                    <option value="AUD">🇦🇺 AUD (A$ Australian Dollar)</option>
                    <option value="SGD">🇸🇬 SGD (S$ Singapore Dollar)</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500 shrink-0 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );

  const renderAgentChatModal = () => {
    if (!showAgentModal) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md animate-fade-in-up font-sans">
        <div className={`relative w-full ${isMaximizedChat ? 'h-[95vh] max-w-6xl' : 'max-w-2xl h-[680px] max-h-[90vh]'} rounded-3xl liquid-glass bg-black/95 border border-white/20 shadow-2xl flex flex-col overflow-hidden text-white transition-all duration-300`}>
          {/* Agent Header */}
          <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-white/[0.03]">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 to-amber-200 text-black flex items-center justify-center font-bold shadow-lg">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-bold text-sm text-white">Reflect AI Autonomous Agent</h3>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-medium flex items-center space-x-1 border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Autonomous Mode</span>
                  </span>
                </div>
                <div className="text-[11px] text-white/50">Search • Compare • Recommend • Auto-Book • Manage • Refund</div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsMaximizedChat(!isMaximizedChat)}
                className="p-2 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors cursor-pointer"
                title={isMaximizedChat ? "Restore size" : "Maximize"}
              >
                {isMaximizedChat ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setShowAgentModal(false)}
                className="p-2 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Action Suggestion Chips */}
          <div className="px-6 py-2.5 bg-white/[0.01] border-b border-white/10 flex items-center space-x-2 overflow-x-auto custom-scrollbar text-xs">
            <span className="text-[11px] text-white/40 font-medium shrink-0">Try:</span>
            <button
              onClick={() => handleSendAgentMessage("Plan a 7 day Tokyo trip under $2500")}
              className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors whitespace-nowrap cursor-pointer shrink-0"
            >
              ✈️ Plan 7d Tokyo trip under $2500
            </button>
            <button
              onClick={() => handleSendAgentMessage("Search flights from SFO to Tokyo for next month under 1500")}
              className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors whitespace-nowrap cursor-pointer shrink-0"
            >
              ⚡ Auto-Book Flight to Tokyo
            </button>
            <button
              onClick={() => handleSendAgentMessage("Check in for flight JL005")}
              className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors whitespace-nowrap cursor-pointer shrink-0"
            >
              🎟️ Web Check-in (JL005)
            </button>
            <button
              onClick={() => handleSendAgentMessage("Cancel hotel booking and refund")}
              className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors whitespace-nowrap cursor-pointer shrink-0"
            >
              💳 Refund & Cancel Hotel
            </button>
          </div>

          {/* Chat Messages List */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4 custom-scrollbar text-xs">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} animate-fade-in-up`}
              >
                <div
                  className={`max-w-[85%] sm:max-w-[75%] p-4 rounded-2xl ${msg.sender === 'user'
                    ? 'bg-amber-400 text-black font-medium rounded-tr-none shadow-lg'
                    : 'bg-white/10 text-white border border-white/10 rounded-tl-none backdrop-blur-xl'
                    }`}
                >
                  <p className="leading-relaxed">{msg.text}</p>

                  {/* Structured Recommendation & Approval Request Card */}
                  {msg.type === 'approval_request' && msg.data && (
                    <div className="mt-3.5 p-4 rounded-xl bg-black/50 border border-white/20 text-white space-y-3 font-sans">
                      <div className="flex items-center justify-between border-b border-white/15 pb-2">
                        <span className="text-xs font-bold text-amber-300 flex items-center space-x-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>AI Agent Recommendation</span>
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 font-semibold">
                          {msg.data.status}
                        </span>
                      </div>

                      {msg.data.availableOptions && (
                        <div className="space-y-1.5 pb-2 border-b border-white/15">
                          <div className="text-[11px] font-bold text-amber-200">All Evaluated Available Options:</div>
                          <div className="space-y-1">
                            {msg.data.availableOptions.map((opt: any, i: number) => (
                              <div
                                key={i}
                                className={`p-2 rounded-lg text-[11px] flex items-center justify-between ${opt.highlight ? 'bg-amber-400/20 border border-amber-400/40 text-amber-200 font-semibold' : 'bg-white/5 border border-white/10 text-white/70'
                                  }`}
                              >
                                <div>
                                  <span className="font-bold text-white mr-2">{opt.name}</span>
                                  <span className="text-white/60">{opt.detail}</span>
                                </div>
                                <span className={`text-[9px] px-2 py-0.5 rounded-full ${opt.highlight ? 'bg-amber-400 text-black font-bold' : 'bg-white/10 text-white/60'}`}>
                                  {opt.tag}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="space-y-1.5 text-xs text-white/90">
                        <div><strong className="text-white">Selected Flight:</strong> {msg.data.flight}</div>
                        <div><strong className="text-white">Selected Hotel:</strong> {msg.data.hotel}</div>
                        <div><strong className="text-white">Selected Car Rental:</strong> {msg.data.car}</div>
                      </div>

                      <div className="p-2.5 rounded-lg bg-white/10 text-[11px] text-white/70 italic">
                        "{msg.data.reasoning}"
                      </div>

                      {msg.data.learnedPref && (
                        <div className="text-[10px] px-2.5 py-1 rounded-lg bg-amber-400/10 border border-amber-400/20 text-amber-300 font-semibold flex items-center space-x-1">
                          <Sparkles className="w-3 h-3" />
                          <span>{msg.data.learnedPref}</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-2 border-t border-white/15">
                        <span className="text-sm font-bold text-white">Total Cost: {msg.data.total}</span>
                        <button
                          onClick={() => {
                            setBookedNotice(`Approved! Reflect AI agent confirmed and ticketed trip (${msg.data.total})`);
                            setTimeout(() => setBookedNotice(null), 5000);
                          }}
                          className="px-4 py-2 rounded-xl bg-white text-black font-bold text-xs hover:bg-white/90 active:scale-95 transition-all shadow-lg cursor-pointer"
                        >
                          Approve & Book Now
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Auto-Booked Confirmation Card */}
                  {msg.type === 'auto_booked' && msg.data && (
                    <div className="mt-3.5 p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-100 space-y-2 font-sans">
                      <div className="flex items-center space-x-2 font-bold text-xs text-emerald-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span>Autonomous Booking Confirmed</span>
                      </div>
                      <div className="text-xs"><strong>Trip:</strong> {msg.data.title}</div>
                      <div className="text-xs"><strong>Airline:</strong> {msg.data.airline} ({msg.data.dates})</div>
                      <div className="text-xs font-mono"><strong>Total Paid:</strong> {msg.data.totalPrice}</div>
                      {msg.data.learnedPref && (
                        <div className="text-[10px] pt-1 text-emerald-300 font-medium">
                          🎓 {msg.data.learnedPref}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Web Check-In Boarding Pass Card */}
                  {msg.type === 'checkin_card' && msg.data && (
                    <div className="mt-3.5 p-4 rounded-xl bg-blue-500/20 border border-blue-500/40 text-blue-100 space-y-2 font-sans">
                      <div className="flex items-center justify-between font-bold text-xs text-blue-300">
                        <span className="flex items-center space-x-1.5">
                          <PlaneTakeoff className="w-4 h-4" />
                          <span>Digital Boarding Pass</span>
                        </span>
                        <span className="px-2 py-0.5 rounded bg-blue-400/30 text-blue-200 text-[10px]">{msg.data.status}</span>
                      </div>
                      <div className="text-xs"><strong>Flight:</strong> {msg.data.airline}</div>
                      <div className="text-xs"><strong>Route:</strong> {msg.data.route}</div>
                      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-blue-400/30 text-[11px]">
                        <div>Seat: <strong>{msg.data.seat}</strong></div>
                        <div>Gate: <strong>{msg.data.gate}</strong></div>
                        <div>Boarding: <strong>{msg.data.boardingTime}</strong></div>
                      </div>
                    </div>
                  )}

                  {/* Refund & Cancellation Card */}
                  {msg.type === 'refund_card' && msg.data && (
                    <div className="mt-3.5 p-4 rounded-xl bg-red-500/20 border border-red-500/40 text-red-100 space-y-2 font-sans">
                      <div className="flex items-center space-x-2 font-bold text-xs text-red-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span>Instant Refund Authorized</span>
                      </div>
                      <div className="text-xs"><strong>Provider:</strong> {msg.data.provider}</div>
                      <div className="text-xs"><strong>Refund Amount:</strong> {msg.data.refundAmount}</div>
                      <div className="text-xs text-white/60">Credited to Card {msg.data.cardEnding}</div>
                    </div>
                  )}

                  <div className="text-[9px] opacity-50 mt-1 text-right">{msg.timestamp}</div>
                </div>
              </div>
            ))}

            {/* Live Autonomous Step Indicator */}
            {isAgentThinking && (
              <div className="flex items-center space-x-3 text-amber-300 p-3 rounded-2xl bg-white/10 border border-white/10 animate-pulse font-mono text-xs">
                <RefreshCw className="w-4 h-4 animate-spin shrink-0" />
                <span>{thinkingStep || 'Reflect AI Agent reasoning...'}</span>
              </div>
            )}
          </div>

          {/* Chat Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendAgentMessage();
            }}
            className="p-4 border-t border-white/10 bg-black/60 flex items-center space-x-3"
          >
            <input
              type="text"
              placeholder="Ask Reflect AI agent to search, compare, book, check-in, or refund..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="flex-1 bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-xs sm:text-sm text-white placeholder:text-white/40 outline-none focus:border-white/40 transition-colors"
            />
            <button
              type="submit"
              disabled={isAgentThinking || !chatInput.trim()}
              className="p-3 rounded-2xl bg-white text-black font-semibold hover:bg-white/90 active:scale-95 transition-all shadow-lg cursor-pointer disabled:opacity-40"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    );
  };

  const renderSearchResultsPage = () => {
    const category = searchResultsCategory;

    // 1. FLIGHTS NICHE DATA & UI UX
    const flightItems = [
      {
        id: 'fl-1',
        title: 'Japan Airlines (JL005)',
        carrier: 'Japan Airlines',
        code: 'JL005',
        originCode: fromCity ? fromCity.split('(')[1]?.replace(')', '') || 'JFK' : 'JFK',
        originCity: fromCity ? fromCity.split('(')[0]?.trim() || 'New York' : 'New York',
        departTime: '08:30 AM',
        destCode: toCity ? toCity.split('(')[1]?.replace(')', '') || 'LHR' : 'LHR',
        destCity: toCity ? toCity.split('(')[0]?.trim() || 'London' : 'London',
        arrivalTime: '08:45 PM',
        duration: '7h 15m',
        stops: 'Nonstop',
        price: '$850',
        priceNum: 850,
        score: '98%',
        scoreNum: 98,
        tag: 'AI Top Pick',
        badgeBg: 'bg-indigo-100 text-indigo-900 border-indigo-300 font-bold',
        aircraft: 'Boeing 777-300ER',
        inclusions: ['🧳 2x 23kg Checked Bags', '📶 Free High-Speed Wi-Fi', '🍱 Chef Gourmet Dining', '🪑 Window Seat 14A Reserved'],
        rationale: 'Evaluated against 24 routes: Highest 4.9★ rating, direct flight, includes 2 bags, and reserves your preferred Window Seat 14A.',
        isNonstop: true,
        isRecommended: true
      },
      {
        id: 'fl-2',
        title: 'ANA (All Nippon Airways NH107)',
        carrier: 'ANA',
        code: 'NH107',
        originCode: 'JFK',
        originCity: 'New York',
        departTime: '10:15 AM',
        destCode: 'LHR',
        destCity: 'London',
        arrivalTime: '10:45 PM',
        duration: '7h 30m',
        stops: 'Nonstop',
        price: '$780',
        priceNum: 780,
        score: '94%',
        scoreNum: 94,
        tag: 'Best Value',
        badgeBg: 'bg-emerald-100 text-emerald-900 border-emerald-300 font-bold',
        aircraft: 'Boeing 787-9 Dreamliner',
        inclusions: ['🧳 2x 23kg Checked Bags', '📶 Onboard Wi-Fi', '🍱 Japanese Cuisine', '4.8★ Service'],
        rationale: 'Best value nonstop flight with premium Japanese hospitality and generous baggage allowance.',
        isNonstop: true
      },
      {
        id: 'fl-3',
        title: 'United Airlines (UA837)',
        carrier: 'United Airlines',
        code: 'UA837',
        originCode: 'JFK',
        originCity: 'New York',
        departTime: '06:00 AM',
        destCode: 'LHR',
        destCity: 'London',
        arrivalTime: '08:45 PM',
        duration: '9h 45m',
        stops: '1 Layover (1h 15m IAD)',
        price: '$640',
        priceNum: 640,
        score: '87%',
        scoreNum: 87,
        tag: 'Cheapest Option',
        badgeBg: 'bg-purple-100 text-purple-900 border-purple-300 font-bold',
        aircraft: 'Boeing 767-300',
        inclusions: ['🧳 1x 23kg Bag', '🔄 Flexible Changes', '🥤 Snacks & Drinks'],
        rationale: 'Lowest cost option with a quick 1h 15m layover in Washington Dulles.',
        isNonstop: false
      },
      {
        id: 'fl-4',
        title: 'British Airways (BA178)',
        carrier: 'British Airways',
        code: 'BA178',
        originCode: 'JFK',
        originCity: 'New York',
        departTime: '07:30 PM',
        destCode: 'LHR',
        destCity: 'London',
        arrivalTime: '07:25 AM',
        duration: '6h 55m',
        stops: 'Nonstop',
        price: '$920',
        priceNum: 920,
        score: '91%',
        scoreNum: 91,
        tag: 'Fastest Route',
        badgeBg: 'bg-sky-100 text-sky-900 border-sky-300 font-bold',
        aircraft: 'Airbus A350-1000',
        inclusions: ['🧳 2x 23kg Bags', '🛋️ Club World Lounge Access', '🍷 Full Dinner Service'],
        rationale: 'Fastest overnight flight landing early morning at London Heathrow Terminal 5.',
        isNonstop: true
      }
    ];

    // 2. HOTELS NICHE DATA & UI UX
    interface HotelFacilityGroup {
      wellness: string[];
      dining: string[];
      services: string[];
      roomFeatures: string[];
    }

    interface HotelItem {
      id: string;
      title: string;
      location: string;
      rating: string;
      roomType: string;
      price: string;
      priceNum: number;
      score: string;
      scoreNum: number;
      tag: string;
      badgeBg: string;
      images: string[];
      facilities: HotelFacilityGroup;
      rationale: string;
      aiOpinion: string;
      hasList: string[];
      lacksList: string[];
      isRecommended?: boolean;

      // 26 Comprehensive Parameters
      venueName: string;
      coverImage: string;
      startingPrice: string;
      estimatedFinalCost: string;
      capacity: string;
      vegPrice: string;
      nonVegPrice: string;
      indoorHall: boolean;
      outdoorLawn: boolean;
      rooms: string;
      parking: string;
      powerBackup: boolean;
      wheelchairAccess: boolean;
      decorationIncluded: boolean;
      djIncluded: boolean;
      outsideCateringAllowed: boolean;
      googleRating: string;
      venueScore: string;
      distance: string;
      availability: string;
      nearestHotel: string;
      nearestMetro: string;
      cancellationPolicy: string;
      hiddenCharges: string;
      pros: string[];
      cons: string[];
      highlightBadge: 'Lowest Price' | 'Best Value' | 'Highest Rated' | 'Luxury Pick' | 'Best for Large Weddings' | 'Best Budget Option';
    }

    const hotelItems: HotelItem[] = [
      {
        id: 'ht-1',
        title: 'Park Hyatt Executive Suites',
        location: 'Central Shibuya District (0.3 km to center)',
        rating: '5.0 ★ Luxury Hotel',
        roomType: 'King Deluxe Executive Suite (65 m²)',
        price: '$320 / night',
        priceNum: 320,
        score: '98%',
        scoreNum: 98,
        tag: 'AI Top Pick',
        badgeBg: 'bg-amber-100 text-amber-900 border-amber-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['🏊 Indoor Heated Pool', '🛁 Hydrotherapy Spa', '🏋️ 24/7 Fitness Center', '🧖 Finnish Sauna'],
          dining: ['🍳 Free Gourmet Breakfast', '🍷 Rooftop Cocktail Bar', '🍽️ 24h Fine Dining Room Service'],
          services: ['🛎️ Executive Lounge Access', '🚗 Valet Parking', '🧹 Daily Housekeeping', '📶 High-Speed Fiber Wi-Fi'],
          roomFeatures: ['🛏️ King Pillowtop Bed', '🏙️ Skyline Floor-to-Ceiling Windows', '☕ Nespresso Coffee Bar', '🛁 Deep Soaking Tub']
        },
        rationale: 'Top-rated 5★ stay located 3 minutes from Shibuya Crossing with complimentary breakfast and indoor spa pool.',
        aiOpinion: 'Top overall AI recommendation for couples and luxury travelers. Unbeatable 0.3 km proximity to Shibuya Crossing, complete with hydrotherapy spa pool and free gourmet breakfast.',
        hasList: [
          '✓ Free Gourmet Breakfast Included',
          '✓ Indoor Heated Pool & Sauna Spa',
          '✓ Spacious 65 m² Executive Suite',
          '✓ Executive Lounge Access & Wi-Fi',
          '✓ Prime 0.3 km Walk to Shibuya Crossing'
        ],
        lacksList: [
          '✗ No Michelin 3-star dining on site',
          '✗ Higher nightly price ($320/night)',
          '✗ Airport shuttle requires surcharge'
        ],
        isRecommended: true,

        // 26 Parameters
        venueName: 'Park Hyatt Executive Suites',
        coverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$320 / night',
        estimatedFinalCost: '$380 (Taxes & Fees included)',
        capacity: '150 - 450 Guests',
        vegPrice: '$45 / plate',
        nonVegPrice: '$60 / plate',
        indoorHall: true,
        outdoorLawn: true,
        rooms: '65 Luxury Executive Suites',
        parking: '150 Vehicles + Valet Attendants',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: false,
        outsideCateringAllowed: false,
        googleRating: '4.9 ★ (1,420 reviews)',
        venueScore: '98/100',
        distance: '0.3 km to Shibuya Station',
        availability: 'Available Oct 15–20, 2026',
        nearestHotel: 'On-site 5★ Park Hyatt Stay',
        nearestMetro: 'Shibuya Metro Exit 3 (2 min walk)',
        cancellationPolicy: 'Free cancellation up to 48h before check-in',
        hiddenCharges: 'Zero Hidden Fees (All Inclusive)',
        pros: ['Prime 0.3km Shibuya location', 'Hydrotherapy spa & heated pool', 'Free gourmet hot breakfast', '100% Power backup & valet'],
        cons: ['No outside catering permitted', 'DJ service charged separately', 'Surcharge for airport shuttle'],
        highlightBadge: 'Highest Rated'
      },
      {
        id: 'ht-2',
        title: 'The Ritz-Carlton Reserve',
        location: 'Financial District (0.8 km center)',
        rating: '5.0 ★ Ultra Luxury',
        roomType: 'Club Level King Suite with Lounge Access (78 m²)',
        price: '$410 / night',
        priceNum: 410,
        score: '93%',
        scoreNum: 93,
        tag: 'Luxury Choice',
        badgeBg: 'bg-amber-100 text-amber-900 border-amber-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['💆 Full Body Wellness Spa', '🏊 Heated Infinity Pool', '🧘 Yoga Studio'],
          dining: ['🍷 3 Michelin Star Restaurant', '🍸 Private Wine Cellar', '🥐 Continental Breakfast'],
          services: ['🛋️ Private Executive Lounge', '🚗 Limousine Transfer', '🛎️ 24h Personal Butler'],
          roomFeatures: ['🛋️ Separate Living Area', '🛁 Marble Bathroom', '📺 65" OLED Smart TV']
        },
        rationale: 'Exclusive 5★ luxury hotel featuring 3 Michelin-starred dining and private club lounge.',
        aiOpinion: 'Ultra-luxury choice geared towards culinary connoisseurs and VIP travelers. Offers 3 Michelin-starred dining and 24h butler service, but comes at a premium rate.',
        hasList: [
          '✓ 3 Michelin Star Fine Dining',
          '✓ 24h Dedicated Personal Butler',
          '✓ Complimentary Limousine Airport Transfer',
          '✓ Extra Large 78 m² Luxury Suite',
          '✓ Private Wine Cellar & Tasting Lounge'
        ],
        lacksList: [
          '✗ Highest nightly price ($410/night)',
          '✗ Daily breakfast is charged extra ($45/day)',
          '✗ 0.8 km distance to train station'
        ],
        isRecommended: false,

        // 26 Parameters
        venueName: 'The Ritz-Carlton Reserve',
        coverImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$410 / night',
        estimatedFinalCost: '$490 (Service charge & tax included)',
        capacity: '200 - 600 Guests',
        vegPrice: '$65 / plate',
        nonVegPrice: '$85 / plate',
        indoorHall: true,
        outdoorLawn: true,
        rooms: '78 Club Level Suites',
        parking: '200 Vehicles + Premium Valet',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: true,
        outsideCateringAllowed: false,
        googleRating: '5.0 ★ (980 reviews)',
        venueScore: '93/100',
        distance: '0.8 km to Financial Hub',
        availability: 'Limited Availability Oct 15–18',
        nearestHotel: 'On-site Ritz-Carlton Reserve',
        nearestMetro: 'Financial Hub Metro (5 min walk)',
        cancellationPolicy: 'Non-refundable within 7 days',
        hiddenCharges: '10% Service Charge added at checkout',
        pros: ['3 Michelin-star dining', '24h Personal butler service', 'Limousine airport transfer included', 'DJ & Audio system included'],
        cons: ['Highest price per night', '10% service charge added', 'Strict cancellation terms'],
        highlightBadge: 'Luxury Pick'
      },
      {
        id: 'ht-3',
        title: 'Shinjuku Prince Boutique Hotel',
        location: 'City Center (0.1 km station)',
        rating: '4.0 ★ Comfort Stay',
        roomType: 'Superior Double Room (28 m²)',
        price: '$140 / night',
        priceNum: 140,
        score: '89%',
        scoreNum: 89,
        tag: 'Best Budget',
        badgeBg: 'bg-blue-100 text-blue-900 border-blue-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['🏋️ Compact Gym'],
          dining: ['🍳 Daily Breakfast Buffet', '☕ Coffee Shop'],
          services: ['🚉 Direct Station Access', '📶 Free High-Speed Wi-Fi', '🧳 Luggage Storage'],
          roomFeatures: ['🛏️ Queen Bed', '💻 Ergonomic Desk', '🚿 Rain Shower']
        },
        rationale: 'Best budget-friendly hotel directly connected to the train station.',
        aiOpinion: 'Best value for budget-conscious travelers and transit tourists. Unbeatable 0.1 km direct station connectivity and low rate, though rooms are compact.',
        hasList: [
          '✓ Lowest nightly price ($140/night)',
          '✓ Direct station access (0.1 km walk)',
          '✓ Free High-Speed Wi-Fi & Breakfast',
          '✓ Luggage storage & daily housekeeping'
        ],
        lacksList: [
          '✗ Compact room footprint (28 m²)',
          '✗ No swimming pool or wellness spa',
          '✗ No executive lounge or room service',
          '✗ Basic fitness facility'
        ],
        isRecommended: false,

        // 26 Parameters
        venueName: 'Shinjuku Prince Boutique Hotel',
        coverImage: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$140 / night',
        estimatedFinalCost: '$155 (Taxes included)',
        capacity: '50 - 150 Guests',
        vegPrice: '$25 / plate',
        nonVegPrice: '$35 / plate',
        indoorHall: true,
        outdoorLawn: false,
        rooms: '28 Superior Double Rooms',
        parking: '30 Vehicles (Self-Park)',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: false,
        djIncluded: false,
        outsideCateringAllowed: true,
        googleRating: '4.0 ★ (2,100 reviews)',
        venueScore: '89/100',
        distance: '0.1 km to Train Station',
        availability: 'High Availability Oct 15–25',
        nearestHotel: 'Shinjuku Station Express Stay',
        nearestMetro: 'Shinjuku Station Direct Concourse',
        cancellationPolicy: 'Free cancellation up to 24h before check-in',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['Lowest nightly rate ($140)', 'Direct 0.1km station concourse access', 'Outside catering permitted', '24h Free cancellation'],
        cons: ['No outdoor lawn area', 'Smaller room size (28 m²)', 'No swimming pool or spa'],
        highlightBadge: 'Lowest Price'
      },
      {
        id: 'ht-4',
        title: 'Marriott Executive Business Hotel',
        location: 'Downtown Tech District (0.5 km center)',
        rating: '4.5 ★ Executive Stay',
        roomType: 'Corner Business Suite (50 m²)',
        price: '$230 / night',
        priceNum: 230,
        score: '91%',
        scoreNum: 91,
        tag: 'Business Preferred',
        badgeBg: 'bg-purple-100 text-purple-900 border-purple-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1568495248636-6432b97bd949?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['🏊 Lap Pool', '🏋️ Fitness Center'],
          dining: ['🍳 Free Hot Breakfast', '🍔 All-Day Bistro'],
          services: ['🛋️ Executive Work Lounge', '🖨️ Business Center', '📶 Fiber Wi-Fi'],
          roomFeatures: ['🖥️ Dual Monitor Workstation', '🛏️ King Bed', '☕ Espresso Machine']
        },
        rationale: 'Ideal for remote work and business with dedicated lounge and high-speed fiber connectivity.',
        aiOpinion: 'Engineered specifically for business travelers and digital nomads. Features dual monitor desk setup, gigabit fiber Wi-Fi, and executive work lounge.',
        hasList: [
          '✓ Dual Monitor Workstation in Suite',
          '✓ Gigabit Fiber Wi-Fi & Business Center',
          '✓ Free Hot Breakfast & Espresso Bar',
          '✓ Executive Work Lounge & Lap Pool'
        ],
        lacksList: [
          '✗ Located in tech district (0.5 km)',
          '✗ No hydrotherapy spa or sauna',
          '✗ Standard bath setup (no deep tub)'
        ],
        isRecommended: false,

        // 26 Parameters
        venueName: 'Marriott Executive Business Hotel',
        coverImage: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$230 / night',
        estimatedFinalCost: '$260 (All fees included)',
        capacity: '300 - 800 Guests',
        vegPrice: '$38 / plate',
        nonVegPrice: '$50 / plate',
        indoorHall: true,
        outdoorLawn: true,
        rooms: '50 Corner Business Suites',
        parking: '120 Vehicles',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: true,
        outsideCateringAllowed: true,
        googleRating: '4.5 ★ (1,650 reviews)',
        venueScore: '91/100',
        distance: '0.5 km to Tech District',
        availability: 'Available Oct 15–22',
        nearestHotel: 'Marriott Executive Suites',
        nearestMetro: 'Tech Hub Metro (3 min walk)',
        cancellationPolicy: 'Free cancellation up to 48h',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['Largest capacity (up to 800 guests)', 'Dual monitor workstation in room', 'DJ & AV stage included', 'Outside catering allowed'],
        cons: ['Located in tech district (0.5 km)', 'No spa facilities', 'Standard bath setup'],
        highlightBadge: 'Best for Large Weddings'
      },
      {
        id: 'ht-5',
        title: 'Four Seasons Hotel Tokyo at Otemachi',
        location: 'Otemachi District (0.4 km to Imperial Palace)',
        rating: '5.0 ★ Ultra Luxury',
        roomType: 'Imperial Garden Suite (72 m²)',
        price: '$480 / night',
        priceNum: 480,
        score: '96%',
        scoreNum: 96,
        tag: 'Skyline Haven',
        badgeBg: 'bg-amber-100 text-amber-900 border-amber-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['🏊 25m Heated Sky Pool', '🧘 Zen Meditation Deck', '🧖 Hydrotherapy Sauna'],
          dining: ['🇫🇷 Michelin Star French Dining', '🍸 Italian Terrace Bar'],
          services: ['🛎️ 24h Personal Concierge', '🚗 Valet Attendants'],
          roomFeatures: ['🏙️ Floor-to-Ceiling Imperial Views', '🛁 Deep Soaking Tub']
        },
        rationale: 'Panoramic Imperial Palace views with 25m sky pool and Michelin-starred French cuisine.',
        aiOpinion: 'Breathtaking high-rise luxury stay overlooking the Imperial Gardens, ideal for romantic and high-profile stays.',
        hasList: ['✓ 25m Heated Sky Pool', '✓ Michelin Star French Dining', '✓ 72 m² Imperial Garden Suite'],
        lacksList: ['✗ Premium nightly rate ($480/night)', '✗ Non-refundable within 48h'],
        isRecommended: false,
        venueName: 'Four Seasons Hotel Tokyo at Otemachi',
        coverImage: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$480 / night',
        estimatedFinalCost: '$540 (Taxes included)',
        capacity: '200 - 500 Guests',
        vegPrice: '$70 / plate',
        nonVegPrice: '$95 / plate',
        indoorHall: true,
        outdoorLawn: true,
        rooms: '190 Luxury Suites',
        parking: '180 Vehicles + Valet',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: true,
        outsideCateringAllowed: false,
        googleRating: '4.9 ★ (890 reviews)',
        venueScore: '96/100',
        distance: '0.4 km to Imperial Palace',
        availability: 'Available Oct 15–22',
        nearestHotel: 'On-site Four Seasons',
        nearestMetro: 'Otemachi Metro Exit C14 (1 min)',
        cancellationPolicy: 'Free cancellation up to 72h',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['Panoramic Imperial views', '25m heated sky pool', 'Michelin star French dining'],
        cons: ['Higher nightly price ($480)', 'Strict cancellation terms'],
        highlightBadge: 'Luxury Pick'
      },
      {
        id: 'ht-6',
        title: 'Aman Tokyo Sky Sanctuary',
        location: 'Otemachi Financial Tower (0.6 km to center)',
        rating: '5.0 ★ Serene Sanctuary',
        roomType: 'Deluxe Premier Suite (80 m²)',
        price: '$590 / night',
        priceNum: 590,
        score: '97%',
        scoreNum: 97,
        tag: 'Architectural Icon',
        badgeBg: 'bg-amber-100 text-amber-900 border-amber-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['🏊 30m Black Basalt Pool', '💆 Traditional Onsen Spa'],
          dining: ['🍣 Master Edomae Omakase', '🍷 Wine Cellar Lounge'],
          services: ['🛎️ Private Butler Service', '🚗 Limousine Escort'],
          roomFeatures: ['🛏️ Traditional Washi Paper Walls', '🛁 Furo Soaking Tub']
        },
        rationale: 'Architectural masterpiece fusing Japanese minimalism with 30m basalt sky pool.',
        aiOpinion: 'Ultimate sanctuary of calm amidst Tokyo skylines with Edomae omakase and authentic Furo baths.',
        hasList: ['✓ 30m Black Basalt Sky Pool', '✓ Traditional Japanese Furo Bath', '✓ Master Edomae Omakase'],
        lacksList: ['✗ Ultra-premium rate ($590/night)', '✗ Limited weekend availability'],
        isRecommended: false,
        venueName: 'Aman Tokyo Sky Sanctuary',
        coverImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$590 / night',
        estimatedFinalCost: '$680 (Includes service)',
        capacity: '100 - 300 Guests',
        vegPrice: '$80 / plate',
        nonVegPrice: '$110 / plate',
        indoorHall: true,
        outdoorLawn: false,
        rooms: '84 Sanctuary Suites',
        parking: '100 Vehicles + Valet',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: false,
        outsideCateringAllowed: false,
        googleRating: '5.0 ★ (1,150 reviews)',
        venueScore: '97/100',
        distance: '0.6 km to Center',
        availability: 'Limited Oct 16–19',
        nearestHotel: 'Aman Sanctuary',
        nearestMetro: 'Tokyo Station Concourse (4 min)',
        cancellationPolicy: 'Non-refundable within 14 days',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['Architectural design icon', 'Authentic Japanese Furo tub', '30m Basalt pool'],
        cons: ['Highest nightly price ($590)', 'Strict cancellation terms'],
        highlightBadge: 'Luxury Pick'
      },
      {
        id: 'ht-7',
        title: 'Grand Hyatt Tokyo Roppongi',
        location: 'Roppongi Hills Complex (0.5 km to center)',
        rating: '5.0 ★ Lifestyle Resort',
        roomType: 'Grand Executive King (55 m²)',
        price: '$350 / night',
        priceNum: 350,
        score: '94%',
        scoreNum: 94,
        tag: 'Nightlife & Art',
        badgeBg: 'bg-purple-100 text-purple-900 border-purple-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['🏊 Red Cedar Wood Pool', '🏋️ Nagomi Spa & Fitness'],
          dining: ['🥩 Oak Door Steakhouse', '🍣 Shun Sushi Bar'],
          services: ['🛎️ Grand Club Lounge Access', '🚗 Direct Mall Access'],
          roomFeatures: ['🖥️ Work Desk', '🛁 Limestone Bath']
        },
        rationale: 'Located directly inside Roppongi Hills with 10 restaurants, Nagomi spa, and red cedar pool.',
        aiOpinion: 'Vibrant lifestyle hotel seamless connected to Roppongi Hills dining, art museums, and nightlife.',
        hasList: ['✓ Direct Roppongi Hills Access', '✓ Red Cedar Wood Pool & Spa', '✓ 10 Gourmet Restaurants'],
        lacksList: ['✗ Roppongi area can be lively at night', '✗ Parking charged separately'],
        isRecommended: false,
        venueName: 'Grand Hyatt Tokyo Roppongi',
        coverImage: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$350 / night',
        estimatedFinalCost: '$395 (Taxes included)',
        capacity: '250 - 700 Guests',
        vegPrice: '$50 / plate',
        nonVegPrice: '$70 / plate',
        indoorHall: true,
        outdoorLawn: true,
        rooms: '387 Rooms & Suites',
        parking: '250 Vehicles',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: true,
        outsideCateringAllowed: false,
        googleRating: '4.8 ★ (2,400 reviews)',
        venueScore: '94/100',
        distance: '0.5 km to Roppongi Hills',
        availability: 'Available Oct 15–24',
        nearestHotel: 'Grand Hyatt Stay',
        nearestMetro: 'Roppongi Station Exit 1C (3 min)',
        cancellationPolicy: 'Free cancellation up to 48h',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['Direct Roppongi Hills access', 'Red cedar wood pool', '10 On-site restaurants'],
        cons: ['Roppongi night noise possible', 'Parking surcharge'],
        highlightBadge: 'Highest Rated'
      },
      {
        id: 'ht-8',
        title: 'Mandarin Oriental Tokyo',
        location: 'Nihonbashi Historic District (0.7 km center)',
        rating: '5.0 ★ Gourmet Luxury',
        roomType: 'Corner City View King (60 m²)',
        price: '$430 / night',
        priceNum: 430,
        score: '95%',
        scoreNum: 95,
        tag: 'Gourmet Haven',
        badgeBg: 'bg-amber-100 text-amber-900 border-amber-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['💆 38th Floor Sky Spa', '🧘 Water Pilates'],
          dining: ['🍕 Tapas Molecular Bar', '🥐 Gourmet Bakery'],
          services: ['🛎️ Mandarin Pillow Menu', '🚗 Valet Service'],
          roomFeatures: ['🏙️ 360 Sky Views', '🛁 Deep Soaking Tub']
        },
        rationale: 'Famed 38th-floor sky lobby with Michelin-starred molecular gastronomy and panoramic city views.',
        aiOpinion: 'An epicurean paradise in historic Nihonbashi offering unmatched molecular dining and sky views.',
        hasList: ['✓ 38th Floor Panoramic Sky Lobby', '✓ Molecular Gastronomy Bar', '✓ Spa above the clouds'],
        lacksList: ['✗ Premium pricing ($430/night)', '✗ Breakfast excluded in basic rate'],
        isRecommended: false,
        venueName: 'Mandarin Oriental Tokyo',
        coverImage: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$430 / night',
        estimatedFinalCost: '$490 (Taxes included)',
        capacity: '180 - 450 Guests',
        vegPrice: '$60 / plate',
        nonVegPrice: '$80 / plate',
        indoorHall: true,
        outdoorLawn: false,
        rooms: '179 Luxury Rooms',
        parking: '140 Vehicles + Valet',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: true,
        outsideCateringAllowed: false,
        googleRating: '4.9 ★ (1,800 reviews)',
        venueScore: '95/100',
        distance: '0.7 km to Nihonbashi',
        availability: 'Available Oct 15–21',
        nearestHotel: 'Mandarin Oriental',
        nearestMetro: 'Mitsukoshimae Metro Direct',
        cancellationPolicy: 'Free cancellation up to 48h',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['38th Floor sky lobby', 'Tapas molecular gastronomy', 'Nihonbashi central location'],
        cons: ['Breakfast charged extra', 'High nightly price'],
        highlightBadge: 'Highest Rated'
      },
      {
        id: 'ht-9',
        title: 'Conrad Tokyo Bay & Ocean View',
        location: 'Shiodome Waterfront (0.9 km to center)',
        rating: '5.0 ★ Bayfront Elegance',
        roomType: 'Bay View Deluxe Suite (48 m²)',
        price: '$290 / night',
        priceNum: 290,
        score: '92%',
        scoreNum: 92,
        tag: 'Waterfront Views',
        badgeBg: 'bg-blue-100 text-blue-900 border-blue-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['🏊 25m Indoor Bay Pool', '🏋️ Mizuki Spa & Fitness'],
          dining: ['🇫🇷 Collage French Dining', '🇨🇳 China Blue Bay View'],
          services: ['🛎️ Executive Bay Lounge', '🚗 Valet Parking'],
          roomFeatures: ['🌊 Tokyo Bay & Rainbow Bridge Views', '🛁 Freestanding Tub']
        },
        rationale: 'Stunning floor-to-ceiling Tokyo Bay and Rainbow Bridge views with Mizuki Spa and 25m pool.',
        aiOpinion: 'Unbeatable value for 5★ waterfront luxury featuring sweeping Tokyo Bay vistas and free lounge breakfasts.',
        hasList: ['✓ Unobstructed Tokyo Bay Views', '✓ 25m Indoor Heated Bay Pool', '✓ Free Executive Lounge Access'],
        lacksList: ['✗ 0.9 km walk to main Shibuya line', '✗ Evening lounge fills quickly'],
        isRecommended: false,
        venueName: 'Conrad Tokyo Bay & Ocean View',
        coverImage: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$290 / night',
        estimatedFinalCost: '$330 (All included)',
        capacity: '200 - 550 Guests',
        vegPrice: '$42 / plate',
        nonVegPrice: '$58 / plate',
        indoorHall: true,
        outdoorLawn: true,
        rooms: '290 Bay Suites',
        parking: '180 Vehicles',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: true,
        outsideCateringAllowed: true,
        googleRating: '4.7 ★ (2,100 reviews)',
        venueScore: '92/100',
        distance: '0.9 km to Shiodome',
        availability: 'Available Oct 15–25',
        nearestHotel: 'Conrad Tokyo Stay',
        nearestMetro: 'Shiodome Metro Station (2 min)',
        cancellationPolicy: 'Free cancellation up to 24h',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['Rainbow Bridge ocean views', '25m Bay pool', 'Competitive 5★ pricing ($290)'],
        cons: ['0.9 km from Yamanote center', 'Lounge can get busy'],
        highlightBadge: 'Best Value'
      },
      {
        id: 'ht-10',
        title: 'Hotel Gracery Shinjuku Godzilla Tower',
        location: 'Shinjuku Kabukicho (0.2 km station)',
        rating: '4.0 ★ Theme Boutique',
        roomType: 'Godzilla View Double Room (24 m²)',
        price: '$165 / night',
        priceNum: 165,
        score: '88%',
        scoreNum: 88,
        tag: 'Pop Culture Icon',
        badgeBg: 'bg-teal-100 text-teal-900 border-teal-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['🏋️ Compact Fitness Studio'],
          dining: ['☕ Cafe Terrace Bonjour', '🍿 Toho Cinema Complex'],
          services: ['🚉 24h Front Desk', '📶 High-Speed Wi-Fi'],
          roomFeatures: ['🦖 Godzilla Head Terrace Access', '📺 43" Smart TV']
        },
        rationale: 'Famous Godzilla head landmark tower located in heart of Shinjuku Kabukicho nightlife.',
        aiOpinion: 'Fun, central, and budget-friendly choice for pop-culture fans and nightlife explorers.',
        hasList: ['✓ Famous Godzilla Head Terrace', '✓ Heart of Shinjuku Nightlife', '✓ Direct Toho Cinema Access'],
        lacksList: ['✗ Compact room size (24 m²)', '✗ No swimming pool or spa'],
        isRecommended: false,
        venueName: 'Hotel Gracery Shinjuku Godzilla Tower',
        coverImage: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$165 / night',
        estimatedFinalCost: '$180 (Taxes included)',
        capacity: '50 - 200 Guests',
        vegPrice: '$28 / plate',
        nonVegPrice: '$38 / plate',
        indoorHall: true,
        outdoorLawn: false,
        rooms: '970 Theme Rooms',
        parking: '50 Vehicles',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: false,
        djIncluded: false,
        outsideCateringAllowed: true,
        googleRating: '4.3 ★ (4,100 reviews)',
        venueScore: '88/100',
        distance: '0.2 km to Shinjuku East',
        availability: 'High Availability Oct 15–30',
        nearestHotel: 'Gracery Godzilla Tower',
        nearestMetro: 'JR Shinjuku East Exit (4 min)',
        cancellationPolicy: 'Free cancellation up to 24h',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['Godzilla Head terrace view', 'Ultra central Shinjuku', 'Budget pricing ($165)'],
        cons: ['Busy nightlife district', 'Compact 24 m² rooms'],
        highlightBadge: 'Best Budget Option'
      },
      {
        id: 'ht-11',
        title: 'The Capitol Hotel Tokyu Akasaka',
        location: 'Nagatacho / Akasaka (0.4 km center)',
        rating: '5.0 ★ Tranquil Luxury',
        roomType: 'Deluxe King Garden View (63 m²)',
        price: '$310 / night',
        priceNum: 310,
        score: '93%',
        scoreNum: 93,
        tag: 'Peaceful Oasis',
        badgeBg: 'bg-emerald-100 text-emerald-900 border-emerald-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['🏊 20m Indoor Heated Pool', '💆 Carita Beauty Salon'],
          dining: ['🍣 Suimei Japanese Dining', '🥐 Origami All Day Dining'],
          services: ['🛎️ Direct Metro Station Access', '🚗 Valet Parking'],
          roomFeatures: ['🌿 Shoji Screen Sliding Doors', '🛁 Separate Shower & Tub']
        },
        rationale: 'Kengo Kuma-designed serene sanctuary directly connected to Tameike-Sanno subway lines.',
        aiOpinion: 'Serene 5★ Japanese aesthetic stay offering tranquility, spacious 63 m² rooms, and direct subway integration.',
        hasList: ['✓ Kengo Kuma Design Architecture', '✓ 20m Heated Indoor Pool', '✓ Direct Subway Station Concourse'],
        lacksList: ['✗ Slightly quieter nightlife around Akasaka', '✗ Spa requires advance reservation'],
        isRecommended: false,
        venueName: 'The Capitol Hotel Tokyu Akasaka',
        coverImage: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$310 / night',
        estimatedFinalCost: '$350 (All taxes in)',
        capacity: '150 - 400 Guests',
        vegPrice: '$45 / plate',
        nonVegPrice: '$62 / plate',
        indoorHall: true,
        outdoorLawn: true,
        rooms: '251 Suites',
        parking: '160 Vehicles',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: false,
        outsideCateringAllowed: false,
        googleRating: '4.8 ★ (1,550 reviews)',
        venueScore: '93/100',
        distance: '0.4 km to Akasaka',
        availability: 'Available Oct 15–23',
        nearestHotel: 'Capitol Tokyu',
        nearestMetro: 'Tameike-Sanno Metro Direct',
        cancellationPolicy: 'Free cancellation up to 48h',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['Kengo Kuma design', 'Direct subway station concourse', 'Quiet peaceful environment'],
        cons: ['Quieter evening area', 'Advance spa booking needed'],
        highlightBadge: 'Best Value'
      },
      {
        id: 'ht-12',
        title: 'Cerulean Tower Tokyu Hotel',
        location: 'Shibuya South (0.2 km Shibuya Station)',
        rating: '4.5 ★ High-Rise Classic',
        roomType: 'Tower View Superior King (40 m²)',
        price: '$270 / night',
        priceNum: 270,
        score: '91%',
        scoreNum: 91,
        tag: 'Shibuya High-Rise',
        badgeBg: 'bg-blue-100 text-blue-900 border-blue-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['🏊 Indoor Heated Pool', '🏋️ Fitness Center & Sauna'],
          dining: ['🥐 Caramelo Cafe', '🍸 Tower Bar Bellovisto'],
          services: ['🛎️ Airport Limousine Bus Stop', '🚗 Valet Parking'],
          roomFeatures: ['🏙️ Shibuya Crossing & Mount Fuji View', '🛁 Marble Bathroom']
        },
        rationale: 'Iconic Shibuya skyscraper hotel offering Mount Fuji views and direct airport limousine bus connection.',
        aiOpinion: 'Excellent 4.5★ high-rise choice right at Shibuya Station with direct Narita/Haneda limousine buses.',
        hasList: ['✓ Direct Airport Limousine Bus Stop', '✓ Mount Fuji & Shibuya Views', '✓ Indoor Pool & Fitness Center'],
        lacksList: ['✗ Classic decor style', '✗ Breakfast crowded at peak 8:30 AM'],
        isRecommended: false,
        venueName: 'Cerulean Tower Tokyu Hotel',
        coverImage: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$270 / night',
        estimatedFinalCost: '$305 (Taxes in)',
        capacity: '200 - 600 Guests',
        vegPrice: '$40 / plate',
        nonVegPrice: '$55 / plate',
        indoorHall: true,
        outdoorLawn: false,
        rooms: '411 Rooms',
        parking: '220 Vehicles',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: true,
        outsideCateringAllowed: true,
        googleRating: '4.6 ★ (3,100 reviews)',
        venueScore: '91/100',
        distance: '0.2 km to Shibuya Station',
        availability: 'Available Oct 15–26',
        nearestHotel: 'Cerulean Tower',
        nearestMetro: 'Shibuya Station South Exit (3 min)',
        cancellationPolicy: 'Free cancellation up to 24h',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['Direct Airport Limousine bus stop', '0.2 km walk to Shibuya Station', 'Mount Fuji views on clear days'],
        cons: ['Classic decor aesthetic', 'Busy breakfast buffet'],
        highlightBadge: 'Best Value'
      },
      {
        id: 'ht-13',
        title: 'Hoshinoya Tokyo Ryokan Resort',
        location: 'Otemachi Ryokan District (0.3 km center)',
        rating: '5.0 ★ Luxury Ryokan',
        roomType: 'Kiku Executive Ryokan Room (83 m²)',
        price: '$520 / night',
        priceNum: 520,
        score: '96%',
        scoreNum: 96,
        tag: 'Authentic Ryokan',
        badgeBg: 'bg-amber-100 text-amber-900 border-amber-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['♨️ Natural Hot Spring Onsen (1500m Deep)', '🍵 Tea Ceremony Lounge'],
          dining: ['🍱 Nippon-Cuisine Tasting Menu', '🍶 Sake Tasting Bar'],
          services: ['🛎️ Floor Kimono Hostess', '🧹 Traditional Footwear Entry'],
          roomFeatures: ['🌾 Tatami Mat Flooring', '🛁 Cypress Hiba Wood Tub']
        },
        rationale: '17-story vertical luxury Ryokan featuring natural hot spring ocean water pumped from 1,500m underground.',
        aiOpinion: 'Exclusive, immersive traditional Japanese hospitality (Omotenashi) complete with real hot spring onsen in central Tokyo.',
        hasList: ['✓ Real Natural Underground Hot Spring Onsen', '✓ Tatami Mat Rooms & Cypress Wood Tub', '✓ Daily Tea & Sake Ceremony'],
        lacksList: ['✗ Premium nightly rate ($520)', '✗ Shoes removed at hotel front entrance'],
        isRecommended: false,
        venueName: 'Hoshinoya Tokyo Ryokan Resort',
        coverImage: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$520 / night',
        estimatedFinalCost: '$610 (Includes onsen tax)',
        capacity: '50 - 150 Guests',
        vegPrice: '$75 / plate',
        nonVegPrice: '$105 / plate',
        indoorHall: true,
        outdoorLawn: false,
        rooms: '84 Ryokan Rooms',
        parking: '60 Vehicles',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: false,
        outsideCateringAllowed: false,
        googleRating: '4.9 ★ (720 reviews)',
        venueScore: '96/100',
        distance: '0.3 km to Otemachi',
        availability: 'Limited Oct 17–20',
        nearestHotel: 'Hoshinoya Ryokan',
        nearestMetro: 'Otemachi Station Exit A1 (2 min)',
        cancellationPolicy: 'Non-refundable within 7 days',
        hiddenCharges: 'Onsen bath tax ($1.50/day)',
        pros: ['Real underground hot spring onsen', 'Cypress wood tubs & tatami mats', 'Immersive Japanese Omotenashi'],
        cons: ['High nightly rate ($520)', 'Strict shoes-off policy'],
        highlightBadge: 'Luxury Pick'
      },
      {
        id: 'ht-14',
        title: 'Tokyo Station Hotel Heritage',
        location: 'Marunouchi Station Building (0.0 km Direct)',
        rating: '5.0 ★ National Heritage',
        roomType: 'Dome View Deluxe King (44 m²)',
        price: '$340 / night',
        priceNum: 340,
        score: '94%',
        scoreNum: 94,
        tag: 'Heritage Landmark',
        badgeBg: 'bg-amber-100 text-amber-900 border-amber-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['🏋️ Artificial Hot Spring & Fitness Spa'],
          dining: ['🇫🇷 Restaurant Blanc Rouge', '☕ Camellia Cafe'],
          services: ['🚉 Inside Tokyo Station Red Brick Building', '🧳 Bullet Train Luggage Transfer'],
          roomFeatures: ['🏛️ High Vaulted Ceiling Dome Views', '🛁 Deep Soaking Tub']
        },
        rationale: 'Located inside the 100-year-old Tokyo Station Red Brick building with direct Shinkansen bullet train access.',
        aiOpinion: 'Unbeatable transport convenience for Shinkansen travelers, housed inside a registered Important Cultural Property.',
        hasList: ['✓ Housed inside Historic Tokyo Station Building', '✓ Direct Bullet Train Platform Access', '✓ High Vaulted Dome Ceiling Views'],
        lacksList: ['✗ No outdoor swimming pool', '✗ Rooms facing station dome can see concourse'],
        isRecommended: false,
        venueName: 'Tokyo Station Hotel Heritage',
        coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$340 / night',
        estimatedFinalCost: '$385 (Taxes included)',
        capacity: '120 - 350 Guests',
        vegPrice: '$48 / plate',
        nonVegPrice: '$65 / plate',
        indoorHall: true,
        outdoorLawn: false,
        rooms: '150 Heritage Rooms',
        parking: '100 Vehicles',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: false,
        outsideCateringAllowed: false,
        googleRating: '4.8 ★ (1,950 reviews)',
        venueScore: '94/100',
        distance: '0.0 km to Tokyo Station',
        availability: 'Available Oct 15–24',
        nearestHotel: 'Tokyo Station Hotel',
        nearestMetro: 'Tokyo Station Direct Concourse (0 min)',
        cancellationPolicy: 'Free cancellation up to 48h',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['0.0 km to Bullet Train platforms', 'Historic 100-year red brick building', 'High vaulted ceilings'],
        cons: ['No outdoor pool', 'Station concourse view rooms'],
        highlightBadge: 'Highest Rated'
      },
      {
        id: 'ht-15',
        title: 'Hilton Tokyo Bay Resort',
        location: 'Tokyo Bay Coastal Boulevard (1.2 km to Center)',
        rating: '4.5 ★ Family Ocean Resort',
        roomType: 'Ocean Family Suite (52 m²)',
        price: '$210 / night',
        priceNum: 210,
        score: '90%',
        scoreNum: 90,
        tag: 'Family Resort',
        badgeBg: 'bg-pink-100 text-pink-900 border-pink-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1549294413-26f195200c16?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['🏊 Garden Pool & Indoor Pool', '🏋️ 24h Fitness Center'],
          dining: ['🍔 Lounge O Buffet', '🍣 Dynasty Chinese Restaurant'],
          services: ['🚌 Free Monorail Shuttle Bus', '🎈 Kids Play Area'],
          roomFeatures: ['🌊 Ocean Bay & Park Views', '🛏️ 4 Bunk Beds for Families']
        },
        rationale: 'Spacious oceanfront family resort featuring garden pools and free monorail shuttle bus service.',
        aiOpinion: 'Top choice for families, large groups, and grand celebrations offering twin pools and spacious suites.',
        hasList: ['✓ Twin Garden & Indoor Heated Pools', '✓ Free Monorail Station Shuttle', '✓ Large 52 m² Family Suites'],
        lacksList: ['✗ 1.2 km distance from Shibuya center', '✗ Busy during school holidays'],
        isRecommended: false,
        venueName: 'Hilton Tokyo Bay Resort',
        coverImage: 'https://images.unsplash.com/photo-1549294413-26f195200c16?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$210 / night',
        estimatedFinalCost: '$240 (All included)',
        capacity: '400 - 1000 Guests',
        vegPrice: '$35 / plate',
        nonVegPrice: '$48 / plate',
        indoorHall: true,
        outdoorLawn: true,
        rooms: '828 Family Suites',
        parking: '400 Vehicles',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: true,
        outsideCateringAllowed: true,
        googleRating: '4.5 ★ (3,800 reviews)',
        venueScore: '90/100',
        distance: '1.2 km to Coastal Bay',
        availability: 'Available Oct 15–28',
        nearestHotel: 'Hilton Tokyo Bay',
        nearestMetro: 'Bayside Monorail Station (2 min shuttle)',
        cancellationPolicy: 'Free cancellation up to 24h',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['Largest wedding capacity (up to 1000 guests)', 'Twin garden & indoor pools', 'Free monorail shuttle'],
        cons: ['Further from Shibuya center', 'Popular with families'],
        highlightBadge: 'Best for Large Weddings'
      },
      {
        id: 'ht-16',
        title: 'The Okura Tokyo Prestige Tower',
        location: 'Toranomon Diplomatic District (0.6 km center)',
        rating: '5.0 ★ Diplomatic Grandeur',
        roomType: 'Prestige Tower Executive King (50 m²)',
        price: '$390 / night',
        priceNum: 390,
        score: '95%',
        scoreNum: 95,
        tag: 'Diplomatic Elite',
        badgeBg: 'bg-amber-100 text-amber-900 border-amber-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['🏊 25m Heated Lap Pool', '💆 Okura Fitness & Spa'],
          dining: ['🇫🇷 La Belle Epoque French Dining', '🍡 Yamazato Japanese Dining'],
          services: ['🛎️ Diplomatic Escort Service', '🚗 Valet Parking'],
          roomFeatures: ['🏙️ Tokyo Tower View', '🛁 Marble Bathroom']
        },
        rationale: 'Legendary hotel re-imagined with 25m pool, Tokyo Tower views, and authentic Japanese garden.',
        aiOpinion: 'Prestige luxury stay favored by diplomats and executive travelers seeking refined elegance and quiet surroundings.',
        hasList: ['✓ Unrivaled Tokyo Tower Views', '✓ Private Japanese Garden Grounds', '✓ 25m Heated Lap Pool'],
        lacksList: ['✗ Premium nightly pricing ($390)', '✗ Metro station is 5 min walk'],
        isRecommended: false,
        venueName: 'The Okura Tokyo Prestige Tower',
        coverImage: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$390 / night',
        estimatedFinalCost: '$440 (Taxes included)',
        capacity: '300 - 850 Guests',
        vegPrice: '$58 / plate',
        nonVegPrice: '$78 / plate',
        indoorHall: true,
        outdoorLawn: true,
        rooms: '508 Executive Rooms',
        parking: '300 Vehicles + Valet',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: true,
        outsideCateringAllowed: false,
        googleRating: '4.9 ★ (1,600 reviews)',
        venueScore: '95/100',
        distance: '0.6 km to Toranomon',
        availability: 'Available Oct 15–22',
        nearestHotel: 'The Okura Tokyo',
        nearestMetro: 'Toranomon Hills Metro (5 min walk)',
        cancellationPolicy: 'Free cancellation up to 48h',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['Direct Tokyo Tower view', 'Japanese garden grounds', '25m heated lap pool'],
        cons: ['5 min walk to subway', 'Premium nightly price'],
        highlightBadge: 'Highest Rated'
      },
      {
        id: 'ht-17',
        title: 'Keio Plaza Hotel Shinjuku',
        location: 'Nishi-Shinjuku Skyscraper District (0.4 km station)',
        rating: '4.5 ★ Urban Skyscraper',
        roomType: 'Plaza Superior Double Room (33 m²)',
        price: '$195 / night',
        priceNum: 195,
        score: '90%',
        scoreNum: 90,
        tag: 'Skyscraper Hub',
        badgeBg: 'bg-teal-100 text-teal-900 border-teal-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['🏊 Sky Outdoor Pool (Summer)', '🏋️ Fitness Center'],
          dining: ['🍳 Glass Court Buffet', '🍶 Kyubei Sushi Bar'],
          services: ['🚌 Direct Airport Limousine Bus', '🧳 Luggage Storage'],
          roomFeatures: ['🏙️ Skyscraper Skyline View', '☕ Coffee & Tea Bar']
        },
        rationale: 'Shinjuku skyscraper landmark offering 20 restaurants, outdoor pool, and airport limousine connection.',
        aiOpinion: 'Fantastic budget-friendly 4.5★ hotel offering 20 dining options and easy Shinjuku station walking access.',
        hasList: ['✓ 20 On-site Restaurants & Bars', '✓ Direct Airport Bus Service', '✓ 0.4 km Walk to Shinjuku Station'],
        lacksList: ['✗ Sky pool open summer only', '✗ Hotel is large with 1,400 rooms'],
        isRecommended: false,
        venueName: 'Keio Plaza Hotel Shinjuku',
        coverImage: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$195 / night',
        estimatedFinalCost: '$215 (All taxes in)',
        capacity: '200 - 600 Guests',
        vegPrice: '$32 / plate',
        nonVegPrice: '$44 / plate',
        indoorHall: true,
        outdoorLawn: false,
        rooms: '1430 Skyscraper Rooms',
        parking: '250 Vehicles',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: true,
        outsideCateringAllowed: true,
        googleRating: '4.5 ★ (4,200 reviews)',
        venueScore: '90/100',
        distance: '0.4 km to Shinjuku Station',
        availability: 'High Availability Oct 15–28',
        nearestHotel: 'Keio Plaza Hotel',
        nearestMetro: 'Tochomae Metro Station (1 min)',
        cancellationPolicy: 'Free cancellation up to 24h',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['Great rate ($195)', '20 On-site restaurants', 'Direct airport bus stop'],
        cons: ['Large hotel with 1400 rooms', 'Outdoor pool summer only'],
        highlightBadge: 'Best Budget Option'
      },
      {
        id: 'ht-18',
        title: 'Palace Hotel Tokyo Marunouchi',
        location: 'Imperial Moat Waterfront (0.3 km center)',
        rating: '5.0 ★ Grand Waterfront',
        roomType: 'Club Deluxe Balcony King (70 m²)',
        price: '$460 / night',
        priceNum: 460,
        score: '96%',
        scoreNum: 96,
        tag: 'Private Balcony',
        badgeBg: 'bg-pink-100 text-pink-900 border-pink-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['🏊 20m Imperial Moat Pool', '💆 Evian Spa Tokyo'],
          dining: ['🇫🇷 Esterre by Alain Ducasse', '🍣 Sushi Kanesaka'],
          services: ['🛎️ Private Balcony Lounge', '🚗 Valet Escort'],
          roomFeatures: ['🌿 Open-Air Private Balcony', '🛁 Marble Soak Tub']
        },
        rationale: 'Only luxury Tokyo hotel featuring rare open-air private balconies overlooking the Imperial Palace moat.',
        aiOpinion: 'Unrivaled romantic luxury with rare private open-air balconies and Alain Ducasse French dining.',
        hasList: ['✓ Rare Open-Air Private Balconies', '✓ Evian Spa & Imperial Moat Pool', '✓ Alain Ducasse Fine Dining'],
        lacksList: ['✗ Premium rate ($460/night)', '✗ High demand for balcony rooms'],
        isRecommended: false,
        venueName: 'Palace Hotel Tokyo Marunouchi',
        coverImage: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$460 / night',
        estimatedFinalCost: '$520 (Taxes included)',
        capacity: '250 - 750 Guests',
        vegPrice: '$65 / plate',
        nonVegPrice: '$88 / plate',
        indoorHall: true,
        outdoorLawn: true,
        rooms: '290 Balcony Suites',
        parking: '200 Vehicles + Valet',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: true,
        outsideCateringAllowed: false,
        googleRating: '4.9 ★ (2,100 reviews)',
        venueScore: '96/100',
        distance: '0.3 km to Imperial Moat',
        availability: 'Available Oct 15–21',
        nearestHotel: 'Palace Hotel Tokyo',
        nearestMetro: 'Otemachi Metro Exit C13 (Direct)',
        cancellationPolicy: 'Free cancellation up to 48h',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['Rare open-air private balcony', 'Alain Ducasse fine dining', 'Evian Spa Tokyo'],
        cons: ['High nightly price ($460)', 'Balcony rooms sell out fast'],
        highlightBadge: 'Best for Large Weddings'
      },
      {
        id: 'ht-19',
        title: 'Kyoto Mountain Sanctuary & Spa',
        location: 'Arashiyama Bamboo Forest (0.5 km river)',
        rating: '5.0 ★ Mountain Ryokan',
        roomType: 'Onsen Villa Suite (65 m²)',
        price: '$420 / night',
        priceNum: 420,
        score: '97%',
        scoreNum: 97,
        tag: 'Private Hot Springs',
        badgeBg: 'bg-emerald-100 text-emerald-900 border-emerald-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['♨️ Natural Mineral Hot Spring Bath', '💆 Zen Spa'],
          dining: ['🍱 Kaiseki 10-Course Dinner', '🍵 Matcha Tea Garden'],
          services: ['🚗 Private Station Shuttle', '🤵 Dedicated Okami Service'],
          roomFeatures: ['🎍 Bamboo Forest River View', '🛁 Cypress Wood Bath']
        },
        rationale: 'Traditional Japanese luxury ryokan with natural hot spring baths overlooking Arashiyama mountain.',
        aiOpinion: 'Serene mountain sanctuary perfect for high-end relaxation and authentic Kaiseki gastronomy.',
        hasList: ['✓ Natural Onsen Hot Springs Bath', '✓ 10-Course Kaiseki Dining Included', '✓ Private Arashiyama River View'],
        lacksList: ['✗ Located in Kyoto (requires transit from Tokyo)', '✗ High demand for peak seasons'],
        isRecommended: false,
        venueName: 'Kyoto Mountain Sanctuary & Spa',
        coverImage: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$420 / night',
        estimatedFinalCost: '$475 (All inclusive)',
        capacity: '80 - 200 Guests',
        vegPrice: '$55 / plate',
        nonVegPrice: '$75 / plate',
        indoorHall: true,
        outdoorLawn: true,
        rooms: '45 Villa Suites',
        parking: '60 Vehicles',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: false,
        outsideCateringAllowed: false,
        googleRating: '4.9 ★ (1,400 reviews)',
        venueScore: '97/100',
        distance: '0.5 km to Arashiyama Station',
        availability: 'Available Oct 15–26',
        nearestHotel: 'Kyoto Sanctuary',
        nearestMetro: 'Arashiyama Tram Station (3 min)',
        cancellationPolicy: 'Free cancellation up to 7 days',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['Private open-air thermal bath', 'Kaiseki meals included', 'Stunning bamboo forest scenery'],
        cons: ['Requires Kyoto transit', 'Strict 7-day cancellation'],
        highlightBadge: 'Luxury Pick'
      },
      {
        id: 'ht-20',
        title: 'The Westin Tokyo Ebisu',
        location: 'Yebisu Garden Place (0.3 km center)',
        rating: '4.8 ★ European Elegance',
        roomType: 'Heavenly Bed Deluxe Room (42 m²)',
        price: '$285 / night',
        priceNum: 285,
        score: '91%',
        scoreNum: 91,
        tag: 'Heavenly Bed Perks',
        badgeBg: 'bg-indigo-100 text-indigo-900 border-indigo-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['💆 Le Spa Parisien', '🏋️ WestinWORKOUT Fitness'],
          dining: ['🥩 Victor’s French Bistro', '🏮 Mai Cantonese Restaurant'],
          services: ['🍸 Executive Club Lounge', '🚗 Valet Parking'],
          roomFeatures: ['🛏️ Signature Heavenly Bed', '🏙️ Ebisu Garden Promenade View']
        },
        rationale: 'European neoclassical style hotel featuring Westin Heavenly Beds and Ebisu Garden Place dining promenade.',
        aiOpinion: 'Consistently top-ranked for sleep quality with signature Heavenly Beds and direct covered access to Ebisu station.',
        hasList: ['✓ Signature Westin Heavenly Bed', '✓ Le Spa Parisien Hydrotherapy', '✓ Covered Access to Ebisu Station'],
        lacksList: ['✗ No indoor swimming pool', '✗ Neoclassical decor may feel formal'],
        isRecommended: false,
        venueName: 'The Westin Tokyo Ebisu',
        coverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$285 / night',
        estimatedFinalCost: '$320 (Taxes included)',
        capacity: '150 - 500 Guests',
        vegPrice: '$42 / plate',
        nonVegPrice: '$58 / plate',
        indoorHall: true,
        outdoorLawn: false,
        rooms: '438 Executive Rooms',
        parking: '180 Vehicles',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: true,
        outsideCateringAllowed: false,
        googleRating: '4.6 ★ (2,800 reviews)',
        venueScore: '91/100',
        distance: '0.3 km to Ebisu Station',
        availability: 'Available Oct 15–29',
        nearestHotel: 'Westin Ebisu',
        nearestMetro: 'Ebisu Station Skywalk (4 min)',
        cancellationPolicy: 'Free cancellation up to 24h',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['Heavenly Bed comfort', 'Direct covered skywalk', 'Ebisu nightlife access'],
        cons: ['No indoor pool', 'Neoclassical theme'],
        highlightBadge: 'Best Value'
      },
      {
        id: 'ht-21',
        title: 'Hyatt Regency Kyoto Heritage',
        location: 'Higashiyama Cultural District (0.2 km temple)',
        rating: '4.9 ★ Cultural Luxury',
        roomType: 'Kyoto Garden View Suite (54 m²)',
        price: '$330 / night',
        priceNum: 330,
        score: '93%',
        scoreNum: 93,
        tag: 'Temple District',
        badgeBg: 'bg-purple-100 text-purple-900 border-purple-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['💆 RIRAKU Spa & Fitness', '♨️ Private Bath Suites'],
          dining: ['🥩 The Grill Steakhouse', '🍣 Touzan Japanese Restaurant'],
          services: ['🚲 Bicycles for Historic District Tour', '🚗 Valet'],
          roomFeatures: ['🌸 Kimono Tapestry Decor', '🛁 Deep Hinoki Bath']
        },
        rationale: 'Set near Sanjusangendo Temple with traditional Kimono interior design and tranquil Zen gardens.',
        aiOpinion: 'Ideal cultural retreat within walking distance of Kyoto National Museum and famous Higashiyama temples.',
        hasList: ['✓ Next to Sanjusangendo Temple', '✓ Authentic Hinoki Bath Tubs', '✓ Free Bicycle Rental Service'],
        lacksList: ['✗ 15 min taxi from Kyoto Main Station', '✗ Quiet area with early shop closing'],
        isRecommended: false,
        venueName: 'Hyatt Regency Kyoto Heritage',
        coverImage: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$330 / night',
        estimatedFinalCost: '$370 (Taxes in)',
        capacity: '100 - 300 Guests',
        vegPrice: '$46 / plate',
        nonVegPrice: '$62 / plate',
        indoorHall: true,
        outdoorLawn: true,
        rooms: '187 Heritage Suites',
        parking: '90 Vehicles',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: false,
        outsideCateringAllowed: false,
        googleRating: '4.7 ★ (1,850 reviews)',
        venueScore: '93/100',
        distance: '0.2 km to Sanjusangendo',
        availability: 'Available Oct 15–25',
        nearestHotel: 'Hyatt Regency',
        nearestMetro: 'Shichijo Station (4 min)',
        cancellationPolicy: 'Free cancellation up to 48h',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['Walk to temples', 'Hinoki wood bathtubs', 'Kimono interior art'],
        cons: ['Quieter night district', '15 min taxi to main hub'],
        highlightBadge: 'Highest Rated'
      },
      {
        id: 'ht-22',
        title: 'Hotel New Otani Executive Zen',
        location: 'Akasaka 400-Yr Japanese Garden (0.4 km center)',
        rating: '5.0 ★ Imperial Haven',
        roomType: 'Zen Executive Deluxe (45 m²)',
        price: '$470 / night',
        priceNum: 470,
        score: '96%',
        scoreNum: 96,
        tag: '400-Yr Garden',
        badgeBg: 'bg-emerald-100 text-emerald-900 border-emerald-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['🏊 Golden Sky Heated Pool', '💆 ZEN Executive Lounge Spa'],
          dining: ['🥩 Tour d’Argent Paris Dining', '🍶 Kyubei Sushi Main Branch'],
          services: ['🍵 Complimentary Tea Ceremony', '🚗 VIP Valet Service'],
          roomFeatures: ['🌿 View over 400-Yr Japanese Garden', '🛁 Premium Marble Spa Bath']
        },
        rationale: 'Exclusive hotel-within-a-hotel centered around a historic 400-year-old Japanese garden and waterfall.',
        aiOpinion: 'Ultra-exclusive 5★ boutique experience with access to a legendary 10-acre private Japanese garden.',
        hasList: ['✓ 10-Acre 400-Yr-Old Private Japanese Garden', '✓ Tour d’Argent Paris Restaurant On-site', '✓ Golden Sky Pool & ZEN Lounge'],
        lacksList: ['✗ Premium nightly rate ($470)', '✗ Property is large to navigate'],
        isRecommended: false,
        venueName: 'Hotel New Otani Executive Zen',
        coverImage: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$470 / night',
        estimatedFinalCost: '$530 (Taxes in)',
        capacity: '200 - 800 Guests',
        vegPrice: '$64 / plate',
        nonVegPrice: '$85 / plate',
        indoorHall: true,
        outdoorLawn: true,
        rooms: '87 Zen Suites',
        parking: '400 Vehicles',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: true,
        outsideCateringAllowed: false,
        googleRating: '4.8 ★ (3,100 reviews)',
        venueScore: '96/100',
        distance: '0.4 km to Akasaka Station',
        availability: 'Available Oct 15–22',
        nearestHotel: 'New Otani Zen',
        nearestMetro: 'Akasaka-mitsuke Station (3 min)',
        cancellationPolicy: 'Free cancellation up to 48h',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['400-year private garden', 'Exclusive Zen Lounge', '37 on-site restaurants'],
        cons: ['High nightly rate', 'Large complex layout'],
        highlightBadge: 'Luxury Pick'
      },
      {
        id: 'ht-23',
        title: 'InterContinental Tokyo Bay Harbor',
        location: 'Takeshiba Pier Waterfront (0.8 km station)',
        rating: '4.6 ★ Harbor Waterfront',
        roomType: 'Rainbow Bridge Bay View King (40 m²)',
        price: '$250 / night',
        priceNum: 250,
        score: '90%',
        scoreNum: 90,
        tag: 'Harbor Sunset View',
        badgeBg: 'bg-cyan-100 text-cyan-900 border-cyan-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['💆 Bay View Massage Center', '🏋️ Harbor Fitness Club'],
          dining: ['🇫🇷 La Provence Dining', '🍣 Ocean View Teppanyaki'],
          services: ['⛴️ Ferry Terminal Direct Entrance', '🚗 Shuttle to Hamamatsucho'],
          roomFeatures: ['🌉 Rainbow Bridge Night View', '🛁 Deep Harbor Soaking Tub']
        },
        rationale: 'Waterfront hotel located directly on Takeshiba Pier with dramatic views of Rainbow Bridge.',
        aiOpinion: 'Stunning harbor sunsets and ocean breezes with direct ferry access to Tokyo islands.',
        hasList: ['✓ Direct Rainbow Bridge & Bay Views', '✓ Takeshiba Ferry Terminal Entrance', '✓ Shuttle to Yamanote Train Line'],
        lacksList: ['✗ 10 min walk to Yamanote main line', '✗ Windier pier location'],
        isRecommended: false,
        venueName: 'InterContinental Tokyo Bay Harbor',
        coverImage: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$250 / night',
        estimatedFinalCost: '$280 (Taxes included)',
        capacity: '120 - 450 Guests',
        vegPrice: '$36 / plate',
        nonVegPrice: '$52 / plate',
        indoorHall: true,
        outdoorLawn: true,
        rooms: '330 Bay View Rooms',
        parking: '140 Vehicles',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: true,
        djIncluded: true,
        outsideCateringAllowed: false,
        googleRating: '4.5 ★ (2,400 reviews)',
        venueScore: '90/100',
        distance: '0.8 km to Hamamatsucho Station',
        availability: 'Available Oct 15–28',
        nearestHotel: 'InterContinental Bay',
        nearestMetro: 'Takeshiba Yurikamome Station (1 min)',
        cancellationPolicy: 'Free cancellation up to 24h',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['Panoramic bay & bridge view', 'Takeshiba pier connection', 'Competitive 5★ pricing'],
        cons: ['10 min walk to Yamanote line', 'Ocean winds'],
        highlightBadge: 'Best Value'
      },
      {
        id: 'ht-24',
        title: 'Cross Hotel Kyoto Downtown',
        location: 'Sanjo Kawaramachi Downtown (0.1 km center)',
        rating: '4.4 ★ Modern Lifestyle',
        roomType: 'Superior King Room (30 m²)',
        price: '$150 / night',
        priceNum: 150,
        score: '88%',
        scoreNum: 88,
        tag: 'Downtown Hub',
        badgeBg: 'bg-rose-100 text-rose-900 border-rose-300 font-bold',
        images: [
          'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
        ],
        facilities: {
          wellness: ['🏋️ Modern Fitness Room'],
          dining: ['🍳 KIHARU Brasserie & Bar', '☕ Artisanal Coffee Lounge'],
          services: ['🚲 City Bicycle Rentals', '🧳 Self Service Lockers'],
          roomFeatures: ['🏙️ Downtown Kyoto City View', '🛁 Separate Rain Shower & Tub']
        },
        rationale: 'Stylish modern boutique hotel steps away from Pontocho Alley and Kamo River.',
        aiOpinion: 'Ultra-convenient downtown location for exploring Pontocho nightlife, Gion geisha district, and shopping.',
        hasList: ['✓ 2 Min Walk to Pontocho Dining Alley', '✓ Modern Separate Wet-Room Bathrooms', '✓ 1 Min Walk to Sanjo Station'],
        lacksList: ['✗ No swimming pool', '✗ Rooms are compact urban size'],
        isRecommended: false,
        venueName: 'Cross Hotel Kyoto Downtown',
        coverImage: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80',
        startingPrice: '$150 / night',
        estimatedFinalCost: '$165 (All taxes in)',
        capacity: '50 - 150 Guests',
        vegPrice: '$28 / plate',
        nonVegPrice: '$38 / plate',
        indoorHall: true,
        outdoorLawn: false,
        rooms: '303 Modern Rooms',
        parking: '40 Vehicles',
        powerBackup: true,
        wheelchairAccess: true,
        decorationIncluded: false,
        djIncluded: false,
        outsideCateringAllowed: true,
        googleRating: '4.6 ★ (2,900 reviews)',
        venueScore: '88/100',
        distance: '0.1 km to Sanjo Station',
        availability: 'High Availability Oct 15–30',
        nearestHotel: 'Cross Hotel Kyoto',
        nearestMetro: 'Sanjo Keihan Station (1 min)',
        cancellationPolicy: 'Free cancellation up to 24h',
        hiddenCharges: 'Zero Hidden Fees',
        pros: ['Steps to Pontocho alley', 'Affordable rate ($150)', 'Modern rain shower bathroom'],
        cons: ['No swimming pool', 'Urban room size'],
        highlightBadge: 'Best Budget Option'
      }
    ];

    // 3. CAR RENTAL NICHE DATA & UI UX (23 VEHICLE OPTIONS)
    const carItems = [
      {
        id: 'cr-1',
        title: 'Hertz All-Wheel Drive SUV',
        model: 'Toyota RAV4 AWD Hybrid',
        type: 'Full-Size SUV',
        transmission: 'Automatic AWD',
        engine: '2.5L Hybrid AWD',
        passengers: '5 Seats',
        specs: '🕹️ Automatic • 👥 5 Seats • 🧳 3 Large Luggage Bags',
        counter: '📍 Airport Terminal 4 Express Counter • Free Express Shuttle',
        price: '$65 / day',
        priceNum: 65,
        score: '96%',
        scoreNum: 96,
        tag: 'AI Top Pick',
        badgeBg: 'bg-teal-100 text-teal-900 border-teal-300 font-bold',
        image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80',
        perks: ['✓ Unlimited Miles Included', '✓ Free Cancellation up to 24h', '✓ Zero Deductible Insurance', '✓ Apple CarPlay & Nav'],
        features: ['✓ Unlimited Miles Included', '✓ Free Cancellation up to 24h', '✓ Zero Deductible Insurance', '✓ Apple CarPlay & Nav'],
        rationale: 'Spacious 5-seater AWD SUV with unlimited mileage and Express Counter pickup.',
        isNonstop: true,
        isRecommended: true
      },
      {
        id: 'cr-2',
        title: 'Enterprise EV Autopilot',
        model: 'Tesla Model Y Long Range EV',
        type: 'Electric SUV',
        transmission: 'Direct Drive EV',
        engine: 'Dual Motor Electric EV',
        passengers: '5 Seats',
        specs: '⚡ Electric EV • 🤖 Autopilot • 👥 5 Seats • 530 km Range',
        counter: '📍 Terminal Car Rental Hub Counter 12',
        price: '$82 / day',
        priceNum: 82,
        score: '94%',
        scoreNum: 94,
        tag: 'EV Choice',
        badgeBg: 'bg-cyan-100 text-cyan-900 border-cyan-300 font-bold',
        image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80',
        perks: ['⚡ Free Tesla Supercharging', '✓ Zero Carbon Emissions', '✓ Autopilot Feature'],
        features: ['⚡ Free Tesla Supercharging', '✓ Zero Carbon Emissions', '✓ Autopilot Feature'],
        rationale: 'Top EV rental with free Supercharging network access and long range battery.',
        isNonstop: true
      },
      {
        id: 'cr-3',
        title: 'Avis Executive Sedan',
        model: 'BMW 5 Series M-Sport Sedan',
        type: 'Luxury Sedan',
        transmission: '8-Speed Sport Auto',
        engine: '2.0L Turbo Benz',
        passengers: '5 Seats',
        specs: '🕹️ Automatic • 🛋️ Leather Seats • 👥 5 Seats',
        counter: '📍 VIP Express Preferred Counter',
        price: '$110 / day',
        priceNum: 110,
        score: '88%',
        scoreNum: 88,
        tag: 'Luxury Car',
        badgeBg: 'bg-amber-100 text-amber-900 border-amber-300 font-bold',
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80',
        perks: ['✓ Leather Upholstery', '✓ Harman Kardon Audio System', '✓ Full Insurance Coverage'],
        features: ['✓ Leather Upholstery', '✓ Harman Kardon Audio System', '✓ Full Insurance Coverage'],
        rationale: 'Premium luxury sedan for business or high-comfort travel.',
        isNonstop: true
      },
      {
        id: 'cr-4',
        title: 'Sixt Performance Supercar',
        model: 'Porsche Taycan Turbo S EV',
        type: 'Electric Supercar',
        transmission: '2-Speed Automatic EV',
        engine: '750 hp Dual Motor EV',
        passengers: '4 Seats',
        specs: '⚡ 750hp EV • 🚀 0-60 in 2.6s • 👥 4 Seats',
        counter: '📍 Premium Lounge Desk Counter 1',
        price: '$240 / day',
        priceNum: 240,
        score: '97%',
        scoreNum: 97,
        tag: 'Supercar VIP',
        badgeBg: 'bg-purple-100 text-purple-950 border-purple-300 font-bold',
        image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80',
        perks: ['⚡ Fast Charging Pass', '✓ Track Pack Suspension', '✓ Bose Surround Sound'],
        features: ['⚡ Fast Charging Pass', '✓ Track Pack Suspension', '✓ Bose Surround Sound'],
        rationale: 'Ultra performance electric supercar experience.',
        isNonstop: true
      },
      {
        id: 'cr-5',
        title: 'Budget Economy Saver',
        model: 'Honda Civic Sport Sedan',
        type: 'Compact Economy',
        transmission: 'CVT Automatic',
        engine: '2.0L 4-Cylinder',
        passengers: '5 Seats',
        specs: '🕹️ Automatic • 👥 5 Seats • ⛽ 40 MPG Highway',
        counter: '📍 Terminal 2 Budget Rental Desk',
        price: '$42 / day',
        priceNum: 42,
        score: '91%',
        scoreNum: 91,
        tag: 'Economy Saver',
        badgeBg: 'bg-emerald-100 text-emerald-900 border-emerald-300 font-bold',
        image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=800&q=80',
        perks: ['✓ Great Fuel Economy', '✓ Bluetooth & USB-C', '✓ Free Cancellation'],
        features: ['✓ Great Fuel Economy', '✓ Bluetooth & USB-C', '✓ Free Cancellation'],
        rationale: 'High efficiency city cruiser at an affordable rate.',
        isNonstop: true
      },
      {
        id: 'cr-6',
        title: 'Europcar Sunset Convertible',
        model: 'Ford Mustang GT V8 Convertible',
        type: 'Convertible Sports Car',
        transmission: '10-Speed SelectShift Auto',
        engine: '5.0L V8 450hp',
        passengers: '4 Seats',
        specs: '🏎️ V8 Power • ☀️ Power Drop-Top • 👥 4 Seats',
        counter: '📍 Coastal Highway Rental Hub',
        price: '$125 / day',
        priceNum: 125,
        score: '93%',
        scoreNum: 93,
        tag: 'Convertible VIP',
        badgeBg: 'bg-rose-100 text-rose-900 border-rose-300 font-bold',
        image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80',
        perks: ['☀️ Retractable Soft Top', '✓ Active Exhaust Sound', '✓ B&O Audio System'],
        features: ['☀️ Retractable Soft Top', '✓ Active Exhaust Sound', '✓ B&O Audio System'],
        rationale: 'Iconic open-top sports car for scenic road trips.',
        isNonstop: true
      },
      {
        id: 'cr-7',
        title: 'National Off-Road Expedition',
        model: 'Jeep Wrangler Rubicon 4x4',
        type: 'Off-Road 4x4 SUV',
        transmission: '8-Speed Automatic 4WD',
        engine: '3.6L V6 4x4',
        passengers: '5 Seats',
        specs: '🏔️ 4x4 Lockers • 🏞️ Removable Hard Top • 👥 5 Seats',
        counter: '📍 Adventure Terminal Counter 5',
        price: '$98 / day',
        priceNum: 98,
        score: '95%',
        scoreNum: 95,
        tag: 'Off-Road 4x4',
        badgeBg: 'bg-orange-100 text-orange-950 border-orange-300 font-bold',
        image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
        perks: ['🏔️ Heavy-Duty All-Terrain Tires', '✓ Winch & Tow Hooks', '✓ All-Weather Mats'],
        features: ['🏔️ Heavy-Duty All-Terrain Tires', '✓ Winch & Tow Hooks', '✓ All-Weather Mats'],
        rationale: 'Unstoppable off-road capability for mountain trails.',
        isNonstop: true
      },
      {
        id: 'cr-8',
        title: 'Alamo Family Passenger Van',
        model: 'Kia Carnival VIP Lounge 8-Passenger',
        type: 'Minivan & MPV',
        transmission: '8-Speed Automatic',
        engine: '3.5L V6 Gas',
        passengers: '8 Seats',
        specs: '👥 8 Seats • 🧳 6 Large Luggage • 📺 Rear Entertainment Screen',
        counter: '📍 Family Terminal Shuttle Desk',
        price: '$88 / day',
        priceNum: 88,
        score: '92%',
        scoreNum: 92,
        tag: 'Family Van',
        badgeBg: 'bg-blue-100 text-blue-900 border-blue-300 font-bold',
        image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
        perks: ['🚪 Power Sliding Doors', '✓ Tri-Zone Climate Control', '✓ Dual Sunroofs'],
        features: ['🚪 Power Sliding Doors', '✓ Tri-Zone Climate Control', '✓ Dual Sunroofs'],
        rationale: 'Maximum comfort and space for group family travel.',
        isNonstop: true
      },
      {
        id: 'cr-9',
        title: 'Thrifty Compact Crossover',
        model: 'Hyundai Tucson AWD Limited',
        type: 'Compact SUV',
        transmission: '8-Speed Automatic',
        engine: '2.5L 4-Cylinder',
        passengers: '5 Seats',
        specs: '🕹️ Automatic • 👥 5 Seats • ⛽ 32 MPG',
        counter: '📍 Terminal 1 Thrifty Counter',
        price: '$52 / day',
        priceNum: 52,
        score: '90%',
        scoreNum: 90,
        tag: 'Value Crossover',
        badgeBg: 'bg-teal-100 text-teal-950 border-teal-300 font-bold',
        image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
        perks: ['✓ Smart Cruise Control', '✓ Heated Front Seats', '✓ Blind Spot Monitor'],
        features: ['✓ Smart Cruise Control', '✓ Heated Front Seats', '✓ Blind Spot Monitor'],
        rationale: 'Versatile compact SUV with modern safety tech.',
        isNonstop: true
      },
      {
        id: 'cr-10',
        title: 'Dollar City Hot Hatch',
        model: 'Volkswagen Golf R AWD',
        type: 'Sport Hatchback',
        transmission: '7-Speed DSG Dual-Clutch',
        engine: '2.0L Turbo 315hp',
        passengers: '5 Seats',
        specs: '🏎️ 315hp DSG • 🏁 Drift Mode • 👥 5 Seats',
        counter: '📍 Main Concourse Rental Desk',
        price: '$68 / day',
        priceNum: 68,
        score: '91%',
        scoreNum: 91,
        tag: 'Hot Hatch',
        badgeBg: 'bg-indigo-100 text-indigo-950 border-indigo-300 font-bold',
        image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80',
        perks: ['⚡ Torque Vectoring AWD', '✓ Digital Cockpit Pro', '✓ Nappa Leather Seats'],
        features: ['⚡ Torque Vectoring AWD', '✓ Digital Cockpit Pro', '✓ Nappa Leather Seats'],
        rationale: 'Thrilling agility and performance for city & mountain roads.',
        isNonstop: true
      },
      {
        id: 'cr-11',
        title: 'Tesla Rentals Hyper Sedan',
        model: 'Tesla Model S Plaid Tri-Motor',
        type: 'Electric Hyper Sedan',
        transmission: 'Tri-Motor Direct Drive EV',
        engine: '1020 hp Electric Plaid',
        passengers: '5 Seats',
        specs: '⚡ 1020hp Plaid • 🚀 0-60 in 1.99s • 👥 5 Seats',
        counter: '📍 VIP EV Executive Desk',
        price: '$185 / day',
        priceNum: 185,
        score: '98%',
        scoreNum: 98,
        tag: 'Hyper EV',
        badgeBg: 'bg-cyan-100 text-cyan-950 border-cyan-300 font-bold',
        image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80',
        perks: ['⚡ Yoke Steering Wheel', '✓ 22-Speaker 960W Audio', '✓ Full Self-Driving Beta'],
        features: ['⚡ Yoke Steering Wheel', '✓ 22-Speaker 960W Audio', '✓ Full Self-Driving Beta'],
        rationale: 'World fastest accelerating production saloon car.',
        isNonstop: true
      },
      {
        id: 'cr-12',
        title: 'Prestige VIP Ultra SUV',
        model: 'Range Rover Autobiography Long-Wheelbase',
        type: 'Ultra-Luxury SUV',
        transmission: '8-Speed ZF Automatic',
        engine: '4.4L Twin-Turbo V8 523hp',
        passengers: '5 Seats',
        specs: '🛋️ Executive Class Seats • 👑 VIP Valet • 👥 5 Seats',
        counter: '📍 Chauffeur & VIP Terminal Desk',
        price: '$275 / day',
        priceNum: 275,
        score: '96%',
        scoreNum: 96,
        tag: 'Prestige VIP',
        badgeBg: 'bg-amber-100 text-amber-950 border-amber-300 font-bold',
        image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80',
        perks: ['🛋️ Hot Stone Massage Seats', '✓ Meridian Signature Sound', '✓ Air Suspension'],
        features: ['🛋️ Hot Stone Massage Seats', '✓ Meridian Signature Sound', '✓ Air Suspension'],
        rationale: 'Unrivaled luxury refinement for discerning travelers.',
        isNonstop: true
      },
      {
        id: 'cr-13',
        title: 'Audi Silver Shuttle',
        model: 'Audi Q8 e-tron Quattro',
        type: 'Luxury Electric SUV',
        transmission: 'Dual Motor Quattro EV',
        engine: '402 hp Electric',
        passengers: '5 Seats',
        specs: '⚡ Quattro Electric • 🎧 Bang & Olufsen 3D Sound',
        counter: '📍 Audi Express Preferred Counter',
        price: '$145 / day',
        priceNum: 145,
        score: '94%',
        scoreNum: 94,
        tag: 'Luxury EV',
        badgeBg: 'bg-sky-100 text-sky-950 border-sky-300 font-bold',
        image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=800&q=80',
        perks: ['⚡ Virtual Mirrors', '✓ Panoramic Glass Roof', '✓ Adaptive Air Suspension'],
        features: ['⚡ Virtual Mirrors', '✓ Panoramic Glass Roof', '✓ Adaptive Air Suspension'],
        rationale: 'Sophisticated German engineering with whisper-quiet electric drive.',
        isNonstop: true
      },
      {
        id: 'cr-14',
        title: 'Mercedes First-Class Flagship',
        model: 'Mercedes-Benz S-Class S580 4MATIC',
        type: 'First-Class Sedan',
        transmission: '9G-TRONIC Automatic',
        engine: '4.0L V8 Biturbo Hybrid',
        passengers: '5 Seats',
        specs: '👑 First Class Cabin • 🌌 Burmester 4D Audio',
        counter: '📍 Mercedes VIP Lounge Counter',
        price: '$220 / day',
        priceNum: 220,
        score: '97%',
        scoreNum: 97,
        tag: 'First-Class Luxury',
        badgeBg: 'bg-purple-100 text-purple-950 border-purple-300 font-bold',
        image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80',
        perks: ['🌌 Active Ambient Lighting', '✓ Augmented Reality HUD', '✓ Rear Seat Entertainment'],
        features: ['🌌 Active Ambient Lighting', '✓ Augmented Reality HUD', '✓ Rear Seat Entertainment'],
        rationale: 'The absolute benchmark in automotive comfort and executive prestige.',
        isNonstop: true
      },
      {
        id: 'cr-15',
        title: 'Japan Toyota Imperial 4x4',
        model: 'Toyota Fortuner Legender 4x4',
        type: '7-Seater 4x4 SUV',
        transmission: '6-Speed Sequential Auto',
        engine: '2.8L Turbo Diesel 4x4',
        passengers: '7 Seats',
        specs: '🏔️ 4WD High/Low Range • 👥 7 Seats • 🧳 Large Luggage Space',
        counter: '📍 Regional Overland Terminal Counter',
        price: '$75 / day',
        priceNum: 75,
        score: '93%',
        scoreNum: 93,
        tag: 'Rugged 7-Seater',
        badgeBg: 'bg-emerald-100 text-emerald-950 border-emerald-300 font-bold',
        image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
        perks: ['🔊 JBL 11-Speaker Audio', '✓ Dual-Zone AC', '✓ Differential Lock'],
        features: ['🔊 JBL 11-Speaker Audio', '✓ Dual-Zone AC', '✓ Differential Lock'],
        rationale: 'Tough, reliable 7-seater body-on-frame 4x4 for all terrains.',
        isNonstop: true
      },
      {
        id: 'cr-16',
        title: 'Porsche Drive Club',
        model: 'Porsche 911 Carrera S Coupe',
        type: 'Luxury Supercar',
        transmission: '8-Speed PDK Dual-Clutch',
        engine: '3.0L Twin-Turbo Flat-6 443hp',
        passengers: '4 Seats',
        specs: '🏎️ 443hp Twin-Turbo • 🚀 0-60 in 3.3s',
        counter: '📍 Porsche Passport VIP Counter',
        price: '$310 / day',
        priceNum: 310,
        score: '99%',
        scoreNum: 99,
        tag: 'Iconic Supercar',
        badgeBg: 'bg-rose-100 text-rose-950 border-rose-300 font-bold',
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
        perks: ['🏎️ Sport Chrono Package', '✓ PASM Sport Suspension', '✓ Sport Exhaust System'],
        features: ['🏎️ Sport Chrono Package', '✓ PASM Sport Suspension', '✓ Sport Exhaust System'],
        rationale: 'The quintessential sports car driving experience.',
        isNonstop: true
      },
      {
        id: 'cr-17',
        title: 'Volvo Safety Hybrid',
        model: 'Volvo XC90 Recharge T8 AWD',
        type: '7-Seater Luxury SUV',
        transmission: '8-Speed Geartronic Auto',
        engine: '455 hp Plug-in Hybrid',
        passengers: '7 Seats',
        specs: '🛡️ 5-Star Safety Rating • 🔌 70 km Electric Range • 👥 7 Seats',
        counter: '📍 Nordic Rental Desk Terminal 3',
        price: '$115 / day',
        priceNum: 115,
        score: '92%',
        scoreNum: 92,
        tag: 'Safety Leader',
        badgeBg: 'bg-blue-100 text-blue-950 border-blue-300 font-bold',
        image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
        perks: ['🛡️ Bowers & Wilkins Sound', '✓ Pilot Assist Semi-Autonomous', '✓ Wool Blend Interior'],
        features: ['🛡️ Bowers & Wilkins Sound', '✓ Pilot Assist Semi-Autonomous', '✓ Wool Blend Interior'],
        rationale: 'Top-tier family safety and eco-friendly plug-in hybrid performance.',
        isNonstop: true
      },
      {
        id: 'cr-18',
        title: 'Subaru Wilderness Explorer',
        model: 'Subaru Outback Wilderness AWD',
        type: 'Adventure Wagon AWD',
        transmission: 'Lineartronic CVT AWD',
        engine: '2.4L Turbo Boxer 260hp',
        passengers: '5 Seats',
        specs: '🏞️ 9.5" Ground Clearance • 🌲 X-MODE Dual Function AWD',
        counter: '📍 Outdoor Trail Express Counter',
        price: '$68 / day',
        priceNum: 68,
        score: '90%',
        scoreNum: 90,
        tag: 'Adventure Wagon',
        badgeBg: 'bg-emerald-100 text-emerald-950 border-emerald-300 font-bold',
        image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=80',
        perks: ['🌲 Heavy-Duty Roof Rack', '✓ Water-Resistant StarTex Seats', '✓ EyeSight Driver Assist'],
        features: ['🌲 Heavy-Duty Roof Rack', '✓ Water-Resistant StarTex Seats', '✓ EyeSight Driver Assist'],
        rationale: 'Rugged wagon built for camping, snow, and off-grid exploration.',
        isNonstop: true
      },
      {
        id: 'cr-19',
        title: 'Lexus Luxury Crossover',
        model: 'Lexus RX 500h F Sport Performance',
        type: 'Premium Hybrid Crossover',
        transmission: '6-Speed Automatic DIRECT4',
        engine: '2.4L Turbo Hybrid 366hp',
        passengers: '5 Seats',
        specs: '🛋️ Ultra-Quiet Cabin • ⚡ DIRECT4 All-Wheel Drive',
        counter: '📍 Lexus Express Preferred Desk',
        price: '$130 / day',
        priceNum: 130,
        score: '93%',
        scoreNum: 93,
        tag: 'Luxury Hybrid',
        badgeBg: 'bg-indigo-100 text-indigo-950 border-indigo-300 font-bold',
        image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80',
        perks: ['🔊 Mark Levinson 21-Speaker Audio', '✓ Panoramic View Monitor', '✓ F Sport Tuned Suspension'],
        features: ['🔊 Mark Levinson 21-Speaker Audio', '✓ Panoramic View Monitor', '✓ F Sport Tuned Suspension'],
        rationale: 'Takumi craftsmanship combined with dynamic hybrid performance.',
        isNonstop: true
      },
      {
        id: 'cr-20',
        title: 'Ferrari VIP Exotics',
        model: 'Ferrari F8 Tributo V8 Turbo',
        type: 'Exotic Supercar',
        transmission: '7-Speed F1 Dual-Clutch',
        engine: '3.9L Twin-Turbo V8 710hp',
        passengers: '2 Seats',
        specs: '🔥 710hp V8 • 🚀 0-60 in 2.9s • 🏎️ Top Speed 211 mph',
        counter: '📍 VIP Private Jet Hangar Delivery',
        price: '$490 / day',
        priceNum: 490,
        score: '99%',
        scoreNum: 99,
        tag: 'Exotic Hypercar',
        badgeBg: 'bg-red-100 text-red-950 border-red-300 font-bold',
        image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=800&q=80',
        perks: ['🔥 Carbon Fiber Racing Seats', '✓ Ferrari Side Slip Control', '✓ Carbon Ceramic Brakes'],
        features: ['🔥 Carbon Fiber Racing Seats', '✓ Ferrari Side Slip Control', '✓ Carbon Ceramic Brakes'],
        rationale: 'Unfiltered Italian V8 supercar passion and performance.',
        isNonstop: true
      },
      {
        id: 'cr-21',
        title: 'Chevrolet Heavy Duty',
        model: 'Chevrolet Tahoe Z71 4WD',
        type: 'Full-Size 7-Passenger SUV',
        transmission: '10-Speed Automatic',
        engine: '5.3L V8 EcoTec3',
        passengers: '7 Seats',
        specs: '👥 7 Seats • 🧳 5 Large Bags • 🏔️ Z71 Off-Road Package',
        counter: '📍 SUV & Truck Terminal Desk',
        price: '$105 / day',
        priceNum: 105,
        score: '91%',
        scoreNum: 91,
        tag: 'Full-Size SUV',
        badgeBg: 'bg-amber-100 text-amber-950 border-amber-300 font-bold',
        image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=800&q=80',
        perks: ['📺 Dual 12.6" Rear Screens', '✓ Bose Surround Sound', '✓ Air Ride Adaptive Suspension'],
        features: ['📺 Dual 12.6" Rear Screens', '✓ Bose Surround Sound', '✓ Air Ride Adaptive Suspension'],
        rationale: 'Massive interior room and towing capability for big group trips.',
        isNonstop: true
      },
      {
        id: 'cr-22',
        title: 'Cadillac Prestige Cruiser',
        model: 'Cadillac Escalade ESV Platinum',
        type: 'Extended Luxury SUV',
        transmission: '10-Speed Automatic',
        engine: '6.2L V8 420hp',
        passengers: '7 Seats',
        specs: '📺 38" Curved OLED Screen • 🔊 36-Speaker AKG Audio • 👥 7 Seats',
        counter: '📍 Black Car Executive Terminal Desk',
        price: '$250 / day',
        priceNum: 250,
        score: '96%',
        scoreNum: 96,
        tag: 'Extended VIP',
        badgeBg: 'bg-purple-100 text-purple-950 border-purple-300 font-bold',
        image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80',
        perks: ['📺 38" Curved OLED Display', '✓ Super Cruise Hands-Free Driving', '✓ Night Vision Camera'],
        features: ['📺 38" Curved OLED Display', '✓ Super Cruise Hands-Free Driving', '✓ Night Vision Camera'],
        rationale: 'Commanding luxury presence with state-of-the-art OLED tech.',
        isNonstop: true
      },
      {
        id: 'cr-23',
        title: 'Ford Electric Truck',
        model: 'Ford F-150 Lightning Lariat EV 4x4',
        type: 'Electric Pickup 4x4',
        transmission: 'Dual Motor 4WD EV',
        engine: '580 hp Electric 4x4',
        passengers: '5 Seats',
        specs: '⚡ 580hp Electric • 🔋 Mega Power Frunk • 👥 5 Seats',
        counter: '📍 Truck & Adventure Counter 9',
        price: '$95 / day',
        priceNum: 95,
        score: '94%',
        scoreNum: 94,
        tag: 'Electric Truck',
        badgeBg: 'bg-cyan-100 text-cyan-950 border-cyan-300 font-bold',
        image: 'https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=800&q=80',
        perks: ['⚡ Pro Power Onboard Outlets', '✓ Mega Power Front Trunk', '✓ Towing Technology Package'],
        features: ['⚡ Pro Power Onboard Outlets', '✓ Mega Power Front Trunk', '✓ Towing Technology Package'],
        rationale: 'All-electric pickup truck combining massive utility with smooth EV power.',
        isNonstop: true
      }
    ];


    // 4. TRAINS NICHE DATA & UI UX
    const trainItems = [
      {
        id: 'tr-1',
        title: 'Shinkansen Nozomi Bullet Train',
        operator: 'JR Central Rail',
        route: 'Tokyo Station (Platform 14) → Kyoto Station',
        speed: '⚡ 300 km/h High-Speed Bullet',
        departTime: '09:00 AM',
        arrivalTime: '11:15 AM (2h 15m)',
        carClass: '🚄 Green Car (First Class Reserved)',
        price: '$145',
        priceNum: 145,
        score: '97%',
        scoreNum: 97,
        tag: 'AI Top Pick',
        badgeBg: 'bg-rose-100 text-rose-900 border-rose-300 font-bold',
        highlights: ['🗻 Mount Fuji Side Seat (Seat 12E)', '📶 Free High-Speed Rail Wi-Fi', '🍱 Bento Meal Service', '⚡ Power Outlets at Every Seat'],
        rationale: 'Fastest 300 km/h bullet train with Green Car first class reserved seating on the Mount Fuji view side.',
        isNonstop: true,
        isRecommended: true
      },
      {
        id: 'tr-2',
        title: 'Shinkansen Hikari Express',
        operator: 'JR West Rail',
        route: 'Tokyo Station → Kyoto Station',
        speed: '⚡ 270 km/h Express Rail',
        departTime: '09:33 AM',
        arrivalTime: '12:13 PM (2h 40m)',
        carClass: '🚄 Ordinary Reserved Seat',
        price: '$110',
        priceNum: 110,
        score: '92%',
        scoreNum: 92,
        tag: 'JR Pass Eligible',
        badgeBg: 'bg-blue-100 text-blue-900 border-blue-300 font-bold',
        highlights: ['🎟️ 100% Covered by JR Pass', '📶 Free Wi-Fi', '🛄 Large Luggage Area'],
        rationale: 'Fully covered by the Japan Rail Pass with frequent 30-minute departure intervals.',
        isNonstop: true
      },
      {
        id: 'tr-3',
        title: 'Sunrise Express Overnight Rail',
        operator: 'JR West Rail',
        route: 'Tokyo Station → Kyoto Station',
        speed: '🌙 Overnight Sleeper Express',
        departTime: '10:00 PM',
        arrivalTime: '05:30 AM (7h 30m)',
        carClass: '🛌 Single Private Sleeping Cabin',
        price: '$180',
        priceNum: 180,
        score: '86%',
        scoreNum: 86,
        tag: 'Unique Sleeper',
        badgeBg: 'bg-purple-100 text-purple-900 border-purple-300 font-bold',
        highlights: ['🛌 Private Locking Bedroom', '🚿 Onboard Shower Facility', '🌌 Scenic Night Journey'],
        rationale: 'Unique overnight Japanese sleeper train with private bedroom and shower facilities.',
        isNonstop: true
      }
    ];

    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans overflow-x-hidden pb-20 origin-top" style={{ zoom: 0.8 }}>
        {/* Sticky Top Navbar */}
        <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-200 px-4 md:px-8 py-3.5 flex items-center justify-between shadow-sm">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setViewMode('home')}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border border-slate-300 transition-all cursor-pointer flex items-center space-x-2 text-xs font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Search</span>
            </button>

            <div
              onClick={() => setViewMode('home')}
              className="flex items-center space-x-2 cursor-pointer select-none"
            >
              <svg viewBox="0 0 100 50" className="h-5 w-auto fill-current text-slate-900">
                <path d="M 15,12 L 62,12 L 67,16 L 76,19 L 45,30 L 17,40 L 42,28 Z" />
              </svg>
              <span className="font-serif italic text-xl tracking-wide text-slate-900">Reflect.</span>
            </div>
          </div>

          {/* Category Switcher Tabs - All 10 visible without scrolling */}
          <div className="hidden md:flex items-center space-x-0.5 lg:space-x-1 bg-slate-100 p-1 rounded-full border border-slate-300 text-[11px] lg:text-xs">
            {([
              { key: 'Flights' as CategoryType, label: '✈️ Flights' },
              { key: 'Hotels' as CategoryType, label: '🏨 Hotels' },
              { key: 'Homestays & Villas' as CategoryType, label: '🏡 Stays' },
              { key: 'Holiday Packages' as CategoryType, label: '🌴 Packages' },
              { key: 'Tours & Attractions' as CategoryType, label: '🎟️ Tours' },
              { key: 'Buses' as CategoryType, label: '🚌 Buses' },
              { key: 'Trains' as CategoryType, label: '🚆 Trains' },
              { key: 'Cruise' as CategoryType, label: '🚢 Cruise' },
              { key: 'Visa' as CategoryType, label: '🛂 Visa' },
              { key: 'Cars' as CategoryType, label: '🚗 Cars' },
            ]).map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSearchResultsCategory(cat.key)}
                className={`px-2.5 lg:px-3 py-1 rounded-full font-semibold transition-all cursor-pointer whitespace-nowrap ${searchResultsCategory === cat.key
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-2.5">
            {renderCountryLocationDropdownButton('', false, true, 'top-navbar', getCategoryTheme(searchResultsCategory))}
            <button
              onClick={() => setViewMode('dashboard')}
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 transition-all cursor-pointer text-xs font-semibold flex items-center space-x-2"
            >
              <LayoutDashboard className="w-4 h-4 text-amber-600" />
              <span className="hidden sm:inline">Dashboard</span>
            </button>
          </div>
        </header>

        {/* Dynamic Booking Alert */}
        {bookedNotice && (
          <div className="max-w-7xl mx-auto mt-6 px-4 md:px-12">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs flex items-center space-x-3 shadow-md animate-fade-in-up">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span className="font-semibold">{bookedNotice}</span>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* ✈️ CATEGORY 1: FLIGHTS NICHE UI UX                            */}
        {/* ------------------------------------------------------------- */}
        {category === 'Flights' && (
          <div className="space-y-8">
            {/* Header Banner */}
            <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border-b border-indigo-900/50 px-4 md:px-8 py-8">
              <div className="max-w-[1920px] mx-auto space-y-3">
                <div className="flex items-center space-x-2 text-xs font-semibold text-indigo-300">
                  <PlaneTakeoff className="w-4 h-4 text-indigo-400" />
                  <span>Aviation Search & Live Route Comparison</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-serif italic text-white">
                  Flight Options & AI Recommendations
                </h1>
                <p className="text-xs md:text-sm text-slate-300 max-w-3xl">
                  Route: <strong>{fromCity || 'New York (JFK)'} → {toCity || 'London (LHR)'}</strong> • {tripType === 'roundtrip' ? 'Round trip' : 'One way'} • {cabinClass} • {getPassengerLabel()}
                </p>

                {/* Country Intelligence & Currency Strip */}
                {(() => {
                  const info = getActiveCountryInfo();
                  return (
                    <div className="pt-2 flex items-center flex-wrap gap-2 text-xs border-t border-indigo-900/60 mt-3">
                      {renderCountryLocationDropdownButton('', true, false, 'flights-subbar', 'indigo')}
                      <span className="px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/40 text-indigo-200 font-bold flex items-center space-x-1.5 shadow-sm">
                        <span>{info.flagIcon}</span>
                        <span>Selected Country: {info.country}</span>
                      </span>

                      <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 font-semibold">
                        Currency: <strong>{info.currency}</strong>
                      </span>

                      <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300">
                        Airports: <strong>{info.primaryAirports}</strong>
                      </span>

                      <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300">
                        National Carrier: <strong>{info.nationalCarrier}</strong>
                      </span>

                      {/* Quick Country Switcher Chips */}
                      <div className="flex items-center space-x-1 ml-auto pt-1 sm:pt-0">
                        <span className="text-[10px] text-slate-400 font-semibold mr-1">Switch Country:</span>
                        {[
                          { name: 'Japan', flag: '🇯🇵', city: 'Tokyo, Japan' },
                          { name: 'India', flag: '🇮🇳', city: 'New Delhi, India' },
                          { name: 'UK', flag: '🇬🇧', city: 'London, UK' },
                          { name: 'France', flag: '🇫🇷', city: 'Paris, France' },
                          { name: 'UAE', flag: '🇦🇪', city: 'Dubai, UAE' },
                          { name: 'USA', flag: '🇺🇸', city: 'New York, USA' }
                        ].map(c => (
                          <button
                            key={c.name}
                            onClick={() => {
                              setToCity(c.city);
                              setHotelLocation(c.city);
                              setCarLocation(c.city);
                              setTrainTo(c.city);
                            }}
                            className={`px-2 py-0.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${info.country.toLowerCase().includes(c.name.toLowerCase())
                                ? 'bg-indigo-500 text-white border-indigo-400 shadow-sm'
                                : 'bg-slate-900/80 text-slate-300 border-slate-700 hover:bg-slate-800'
                              }`}
                          >
                            {c.flag} {c.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>

            <main className="w-full max-w-[1920px] mx-auto px-4 md:px-6 space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-5 xl:grid-cols-6 gap-6">

                {/* COMPREHENSIVE FLIGHTS LEFT SIDEBAR FILTERS */}
                <div className="lg:col-span-1 space-y-6 bg-white p-5 rounded-3xl border border-slate-200 shadow-sm h-fit text-slate-900 sticky top-24 max-h-[85vh] overflow-y-auto custom-scrollbar">

                  {/* Sidebar Title & Clear All */}
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div>
                      <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-1.5">
                        <PlaneTakeoff className="w-4 h-4 text-indigo-600" />
                        <span>Filter Flights</span>
                      </h3>
                      <p className="text-[10px] text-slate-500">Refine by timing, price & carrier</p>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedFlightTimes([]);
                        setSelectedStops([]);
                        setSelectedLayoverAirports([]);
                        setSelectedAirlines([]);
                        setSelectedBaggage([]);
                        setSelectedAircraftTypes([]);
                        setFlightMaxPrice(1500);
                        setAirlineSearch('');
                      }}
                      className="text-[11px] font-bold text-indigo-600 hover:text-indigo-700 underline cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>

                  {/* SECTION 1: PRICE PER TICKET */}
                  <div className="space-y-3 border-b border-slate-200 pb-4">
                    <div className="flex justify-between items-center text-xs font-bold text-slate-900">
                      <span>Max Price / Passenger</span>
                      <span className="font-mono text-indigo-700 text-[11px]">${flightMaxPrice}</span>
                    </div>

                    <input
                      type="range"
                      min="200"
                      max="1500"
                      step="50"
                      value={flightMaxPrice}
                      onChange={(e) => setFlightMaxPrice(Number(e.target.value))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />

                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>$200</span>
                      <span>$850</span>
                      <span>$1,500</span>
                    </div>
                  </div>

                  {/* SECTION 2: DEPARTURE TIME WINDOW */}
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Departure Time</div>
                    <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                      {[
                        { id: 'Early', label: '🌅 Early (00-06h)' },
                        { id: 'Morning', label: '☀️ Morning (06-12h)' },
                        { id: 'Afternoon', label: '🌤️ Afternoon (12-18h)' },
                        { id: 'Evening', label: '🌙 Evening (18-24h)' }
                      ].map(t => (
                        <label key={t.id} className="flex items-center space-x-1.5 cursor-pointer p-1.5 rounded-lg border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/60 transition-colors">
                          <input
                            type="checkbox"
                            checked={selectedFlightTimes.includes(t.id)}
                            onChange={(e) => {
                              if (e.target.checked) setSelectedFlightTimes([...selectedFlightTimes, t.id]);
                              else setSelectedFlightTimes(selectedFlightTimes.filter(item => item !== t.id));
                            }}
                            className="w-3 h-3 accent-indigo-600 rounded cursor-pointer shrink-0"
                          />
                          <span className="text-slate-800 text-[10px] font-semibold">{t.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* SECTION 3: STOPS & LAYOVER AIRPORTS */}
                  <div className="space-y-3 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Stops & Layovers</div>

                    {/* Stops Checkboxes */}
                    <div className="space-y-1.5">
                      {['Non-Stop / Direct', '1 Stop', '2+ Stops'].map(st => (
                        <label key={st} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1 rounded-lg hover:bg-slate-100">
                          <input
                            type="checkbox"
                            checked={selectedStops.includes(st)}
                            onChange={(e) => {
                              if (e.target.checked) setSelectedStops([...selectedStops, st]);
                              else setSelectedStops(selectedStops.filter(s => s !== st));
                            }}
                            className="w-3.5 h-3.5 accent-indigo-600 rounded cursor-pointer"
                          />
                          <span className="text-slate-800 font-medium">{st}</span>
                        </label>
                      ))}
                    </div>

                    {/* Layover Airports */}
                    <div className="pt-2 border-t border-slate-100 space-y-1.5">
                      <div className="text-[10px] text-slate-500 font-semibold uppercase">Connecting Layover Airports</div>
                      <div className="space-y-1 max-h-32 overflow-y-auto custom-scrollbar">
                        {[
                          { code: 'HND', name: 'Tokyo Haneda' },
                          { code: 'NRT', name: 'Tokyo Narita' },
                          { code: 'FRA', name: 'Frankfurt Int’l' },
                          { code: 'DXB', name: 'Dubai Int’l' },
                          { code: 'SIN', name: 'Singapore Changi' },
                          { code: 'DOH', name: 'Doha Hamad' }
                        ].map(ap => (
                          <label key={ap.code} className="flex items-center justify-between cursor-pointer text-[11px] p-1 rounded hover:bg-indigo-50">
                            <div className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                checked={selectedLayoverAirports.includes(ap.code)}
                                onChange={(e) => {
                                  if (e.target.checked) setSelectedLayoverAirports([...selectedLayoverAirports, ap.code]);
                                  else setSelectedLayoverAirports(selectedLayoverAirports.filter(a => a !== ap.code));
                                }}
                                className="w-3.5 h-3.5 accent-indigo-600 rounded cursor-pointer"
                              />
                              <span className="text-slate-800">{ap.name}</span>
                            </div>
                            <span className="text-indigo-600 font-mono text-[10px] font-bold">({ap.code})</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* SECTION 4: AIRLINES & ALLIANCES */}
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Airlines & Alliances</div>

                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
                      <input
                        type="text"
                        placeholder="Search airline..."
                        value={airlineSearch}
                        onChange={(e) => setAirlineSearch(e.target.value)}
                        className="w-full pl-8 pr-2 py-1 rounded-xl bg-slate-100 border border-slate-200 text-xs focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="space-y-1 max-h-36 overflow-y-auto custom-scrollbar pt-1">
                      {[
                        'Japan Airlines (JAL)',
                        'All Nippon Airways (ANA)',
                        'British Airways (BA)',
                        'Singapore Airlines (SQ)',
                        'Emirates (EK)',
                        'Lufthansa (LH)',
                        'Delta Air Lines (DL)'
                      ].filter(a => a.toLowerCase().includes(airlineSearch.toLowerCase())).map(al => (
                        <label key={al} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1 rounded hover:bg-slate-100">
                          <input
                            type="checkbox"
                            checked={selectedAirlines.includes(al)}
                            onChange={(e) => {
                              if (e.target.checked) setSelectedAirlines([...selectedAirlines, al]);
                              else setSelectedAirlines(selectedAirlines.filter(item => item !== al));
                            }}
                            className="w-3.5 h-3.5 accent-indigo-600 rounded cursor-pointer"
                          />
                          <span className="text-slate-800">{al}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* SECTION 5: BAGGAGE ALLOWANCE */}
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Baggage Allowance</div>
                    {[
                      'Personal Item Included',
                      'Carry-on Bag Included (7-10kg)',
                      '1 Checked Bag Included (23kg)',
                      '2 Checked Bags Included (32kg)',
                      'Free Extra Luggage Perk'
                    ].map(bg => (
                      <label key={bg} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1 rounded hover:bg-slate-100">
                        <input
                          type="checkbox"
                          checked={selectedBaggage.includes(bg)}
                          onChange={(e) => {
                            if (e.target.checked) setSelectedBaggage([...selectedBaggage, bg]);
                            else setSelectedBaggage(selectedBaggage.filter(b => b !== bg));
                          }}
                          className="w-3.5 h-3.5 accent-indigo-600 rounded cursor-pointer"
                        />
                        <span className="text-slate-800">{bg}</span>
                      </label>
                    ))}
                  </div>

                  {/* SECTION 6: AIRCRAFT SIZE & MODEL */}
                  <div className="space-y-2">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Aircraft Size & Cabin</div>
                    {[
                      'Widebody Twin-Aisle (777 / A350)',
                      'Superjumbo Double-Deck (Airbus A380)',
                      'Quiet Jet (Boeing 787 Dreamliner)',
                      'Lie-Flat Business Suite Seats'
                    ].map(ac => (
                      <label key={ac} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1.5 rounded-lg bg-indigo-50/60 border border-indigo-200">
                        <input
                          type="checkbox"
                          checked={selectedAircraftTypes.includes(ac)}
                          onChange={(e) => {
                            if (e.target.checked) setSelectedAircraftTypes([...selectedAircraftTypes, ac]);
                            else setSelectedAircraftTypes(selectedAircraftTypes.filter(a => a !== ac));
                          }}
                          className="w-3.5 h-3.5 accent-indigo-600 rounded cursor-pointer"
                        />
                        <span className="text-indigo-950 font-bold text-[10px]">✈️ {ac}</span>
                      </label>
                    ))}
                  </div>

                </div>

                {/* RIGHT COLUMN: FLIGHT CARDS & RECOMMENDED ROUTE */}
                <div className="lg:col-span-4 xl:col-span-5 space-y-8">
                  {/* AI Overview Trigger or Preferred Choice Card */}
                  {!enabledAiOverview['Flights'] ? (
                    <div className="rounded-3xl bg-gradient-to-r from-indigo-500/10 via-indigo-100/40 to-blue-500/10 border border-indigo-300/80 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm hover:border-indigo-400 transition-all">
                      <div className="flex items-center space-x-3.5">
                        <div className="p-3 rounded-2xl bg-indigo-600 text-white shadow-md shadow-indigo-600/20 shrink-0">
                          <Sparkles className="w-5 h-5 animate-pulse" />
                        </div>
                        <div className="space-y-0.5">
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-sm text-slate-900">AI Preferred Choice Overview</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-indigo-200/80 text-indigo-950 text-[10px] font-extrabold uppercase tracking-wider">Reflect Intelligence</span>
                          </div>
                          <p className="text-xs text-slate-600">Click to analyze flight departure times, airline alliances, and baggage allowances to generate AI's #1 flight recommendation.</p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setLoadingAiOverview('Flights');
                          setTimeout(() => {
                            setEnabledAiOverview(prev => ({ ...prev, Flights: true }));
                            setLoadingAiOverview(null);
                          }, 750);
                        }}
                        disabled={loadingAiOverview === 'Flights'}
                        className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-indigo-600 text-white font-extrabold text-xs transition-all active:scale-95 shadow-md shrink-0 flex items-center space-x-2 cursor-pointer disabled:opacity-80"
                      >
                        {loadingAiOverview === 'Flights' ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin text-indigo-400" />
                            <span>Analyzing Requirements...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 text-indigo-400" />
                            <span>Generate AI Overview</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* #1 Recommended Flight Card */}
                      {flightItems.filter(i => i.isRecommended).map(item => (
                        <div key={item.id} className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-indigo-900/90 via-slate-900 to-indigo-950 text-white border-2 border-indigo-400 shadow-2xl space-y-6 relative transition-all">
                          {/* Hide AI Overview Button */}
                          <button
                            onClick={() => setEnabledAiOverview(prev => ({ ...prev, Flights: false }))}
                            className="absolute top-4 right-4 text-slate-400 hover:text-white p-1.5 rounded-full hover:bg-indigo-800/60 transition-all cursor-pointer z-20"
                            title="Hide AI Overview"
                          >
                            <X className="w-4 h-4" />
                          </button>

                          <div className="flex items-center justify-between border-b border-indigo-500/30 pb-4 flex-wrap gap-3 pr-8">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 rounded-2xl bg-indigo-400 text-black flex items-center justify-center font-bold shadow-md">
                                <Sparkles className="w-5 h-5" />
                              </div>
                              <div>
                                <h2 className="text-base font-bold text-indigo-200 uppercase tracking-wider">#1 AI Top Recommended Flight</h2>
                                <p className="text-xs text-slate-300">{item.carrier} ({item.code}) • {item.aircraft}</p>
                              </div>
                            </div>

                            <div className="flex items-center space-x-3">
                              <span className="px-3 py-1 rounded-full bg-indigo-400/20 border border-indigo-400/40 text-indigo-300 font-bold text-xs">
                                {item.score} Match Score
                              </span>
                              <span className="text-2xl font-mono font-bold text-amber-300">{item.price}</span>
                            </div>
                          </div>

                          {/* Flight Route Diagram */}
                          <div className="p-5 rounded-2xl bg-slate-950/70 border border-indigo-500/30 flex flex-col md:flex-row items-center justify-between gap-6 text-xs">
                            <div className="text-center md:text-left space-y-0.5">
                              <div className="text-2xl font-mono font-bold text-white">{item.departTime}</div>
                              <div className="font-bold text-indigo-300 text-sm">{item.originCode}</div>
                              <div className="text-slate-400">{item.originCity}</div>
                            </div>

                            <div className="flex-1 max-w-md w-full text-center space-y-1">
                              <div className="text-xs font-semibold text-indigo-300">{item.duration} • {item.stops}</div>
                              <div className="relative flex items-center justify-center">
                                <div className="w-full h-[2px] bg-indigo-500/40" />
                                <PlaneTakeoff className="w-5 h-5 text-indigo-300 absolute" />
                              </div>
                              <div className="text-[11px] text-slate-400">Direct Flight Path</div>
                            </div>

                            <div className="text-center md:text-right space-y-0.5">
                              <div className="text-2xl font-mono font-bold text-white">{item.arrivalTime}</div>
                              <div className="font-bold text-indigo-300 text-sm">{item.destCode}</div>
                              <div className="text-slate-400">{item.destCity}</div>
                            </div>
                          </div>

                          {/* Inclusions & Rationale */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                            <div className="space-y-2">
                              <div className="text-[11px] uppercase tracking-wider text-indigo-300 font-bold">Included Flight Services</div>
                              <div className="flex flex-wrap gap-2">
                                {item.inclusions.map((inc, i) => (
                                  <span key={i} className="px-2.5 py-1 rounded-lg bg-indigo-950 border border-indigo-500/30 text-indigo-200">
                                    {inc}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="space-y-1">
                              <div className="text-[11px] uppercase tracking-wider text-amber-300 font-bold">Why AI Recommended</div>
                              <p className="p-3 rounded-xl bg-slate-950/80 border border-indigo-500/30 text-slate-300 italic">
                                "{item.rationale}"
                              </p>
                            </div>
                          </div>

                          <div className="flex justify-end pt-2">
                            <button
                              onClick={() => {
                                setBookedNotice(`Reflect AI agent confirmed & ticketed "${item.carrier} ${item.code}" (${item.price})`);
                                setTimeout(() => setBookedNotice(null), 5000);
                              }}
                              className="px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow-lg active:scale-95 transition-all cursor-pointer flex items-center space-x-2"
                            >
                              <Check className="w-4 h-4" />
                              <span>Confirm Flight ({item.price})</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </>
                  )}

                  {/* All Flights Comparison Cards */}
                  <div className="space-y-4">
                    <h3 className="font-bold text-base text-slate-900 flex items-center space-x-2">
                      <span>All Evaluated Flight Routes ({flightItems.length})</span>
                      <span className="text-xs text-slate-500 font-normal">• Side-by-side aviation comparison</span>
                    </h3>

                    {flightItems.map(item => (
                      <div key={item.id} className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="space-y-3 flex-1 w-full">
                          <div className="flex items-center space-x-2">
                            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${item.badgeBg}`}>
                              {item.tag}
                            </span>
                            <span className="text-xs font-mono font-bold text-slate-500">Match {item.score}</span>
                            <span className="text-xs text-slate-400">• {item.aircraft}</span>
                          </div>

                          <div className="flex items-center space-x-6 text-xs">
                            <div>
                              <div className="font-bold text-base text-slate-900">{item.carrier}</div>
                              <div className="text-slate-500 font-mono">{item.code}</div>
                            </div>

                            <div className="flex-1 max-w-xs flex items-center space-x-3 text-center">
                              <div>
                                <div className="font-mono font-bold text-slate-900">{item.departTime}</div>
                                <div className="text-[10px] text-slate-500">{item.originCode}</div>
                              </div>
                              <div className="flex-1 text-[11px] text-indigo-600 font-semibold border-b border-indigo-200 pb-1">
                                {item.duration} ({item.stops})
                              </div>
                              <div>
                                <div className="font-mono font-bold text-slate-900">{item.arrivalTime}</div>
                                <div className="text-[10px] text-slate-500">{item.destCode}</div>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2 text-[11px]">
                            {item.inclusions.map((inc, i) => (
                              <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                                {inc}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="text-right shrink-0 flex flex-col items-end space-y-2">
                          <div className="text-2xl font-mono font-bold text-slate-900">{item.price}</div>
                          <button
                            onClick={() => {
                              setBookedNotice(`Reflect AI agent confirmed & ticketed "${item.carrier} ${item.code}" (${item.price})`);
                              setTimeout(() => setBookedNotice(null), 5000);
                            }}
                            className="px-6 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 font-bold text-xs transition-all active:scale-95 shadow-md cursor-pointer"
                          >
                            Select & Book
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>


              </div>
            </main>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* 🏨 CATEGORY 2: HOTELS NICHE UI UX                             */}
        {/* ------------------------------------------------------------- */}
        {category === 'Hotels' && (
          <div className="space-y-8">
            {/* Header Banner */}
            <div className="bg-gradient-to-r from-amber-950 via-stone-900 to-slate-900 text-white border-b border-amber-800/40 px-4 md:px-8 py-8">
              <div className="max-w-[1920px] mx-auto space-y-3">
                <div className="flex items-center space-x-2 text-xs font-semibold text-amber-300">
                  <Building2 className="w-4 h-4 text-amber-400" />
                  <span>Luxury Hospitality & Resort Stays</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-serif italic text-amber-100">
                  Hotels & Banquets Stay Comparison
                </h1>
                <p className="text-xs md:text-sm text-slate-300 max-w-3xl">
                  Destination: <strong>{hotelLocation || 'Shibuya, Tokyo'}</strong> • Check-in: {hotelCheckIn || 'Oct 15, 2026'} • 1 Room • {getPassengerLabel()}
                </p>

                {/* Country Intelligence & Regional Perks Strip */}
                {(() => {
                  const info = getActiveCountryInfo();
                  return (
                    <div className="pt-2 flex items-center flex-wrap gap-2 text-xs border-t border-amber-800/40 mt-3">
                      {renderCountryLocationDropdownButton('', true, false, 'hotels-subbar', 'amber')}
                      <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 font-bold flex items-center space-x-1.5 shadow-sm">
                        <span>{info.flagIcon}</span>
                        <span>Selected Country: {info.country}</span>
                      </span>

                      <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-semibold">
                        Pricing: <strong>{info.currency}</strong>
                      </span>

                      <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300">
                        Local Transit: <strong>{info.trainNetwork}</strong>
                      </span>

                      <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300">
                        Regional Perks: <strong>{info.perks}</strong>
                      </span>

                      {/* Quick Country Switcher Chips */}
                      <div className="flex items-center space-x-1 ml-auto pt-1 sm:pt-0">
                        <span className="text-[10px] text-slate-400 font-semibold mr-1">Switch Country:</span>
                        {[
                          { name: 'Japan', flag: '🇯🇵', city: 'Tokyo, Japan' },
                          { name: 'India', flag: '🇮🇳', city: 'New Delhi, India' },
                          { name: 'UK', flag: '🇬🇧', city: 'London, UK' },
                          { name: 'France', flag: '🇫🇷', city: 'Paris, France' },
                          { name: 'UAE', flag: '🇦🇪', city: 'Dubai, UAE' },
                          { name: 'USA', flag: '🇺🇸', city: 'New York, USA' }
                        ].map(c => (
                          <button
                            key={c.name}
                            onClick={() => {
                              setToCity(c.city);
                              setHotelLocation(c.city);
                              setCarLocation(c.city);
                              setTrainTo(c.city);
                            }}
                            className={`px-2 py-0.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${info.country.toLowerCase().includes(c.name.toLowerCase())
                                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm'
                                : 'bg-slate-900/80 text-slate-300 border-slate-700 hover:bg-slate-800'
                              }`}
                          >
                            {c.flag} {c.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>

            <main className="w-full max-w-[1920px] mx-auto px-4 md:px-6 space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-5 xl:grid-cols-6 gap-6">

                {/* COMPREHENSIVE HOTELS LEFT SIDEBAR FILTERS */}
                <div className="lg:col-span-1 space-y-6 bg-white p-5 rounded-3xl border border-slate-200 shadow-sm h-fit text-slate-900 sticky top-24 max-h-[85vh] overflow-y-auto custom-scrollbar">

                  {/* Sidebar Title & Clear All */}
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div>
                      <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-1.5">
                        <Sparkles className="w-4 h-4 text-amber-600" />
                        <span>Filter Stays</span>
                      </h3>
                      <p className="text-[10px] text-slate-500">Refine by amenities, price & perks</p>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedForYou([]);
                        setSelectedPriceRanges([]);
                        setSelectedRatings([]);
                        setSelectedBedrooms([]);
                        setSelectedPropertyTypes([]);
                        setSelectedLocations([]);
                        setSelectedViews([]);
                        setSelectedRoomAmenities([]);
                        setSelectedChains([]);
                        setSelectedGeneralAmenities([]);
                        setSelectedTransfers([]);
                        setSelectedBookingPref([]);
                        setSelectedHouseRules([]);
                        setSelectedDeals([]);
                        setPreferredHotelServices([]);
                        setHotelMaxPrice(800);
                      }}
                      className="text-[11px] font-bold text-amber-600 hover:text-amber-700 underline cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>

                  {/* SECTION 1: FOR YOU */}
                  <div className="space-y-2 pt-1 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px] flex items-center justify-between">
                      <span>For You</span>
                      <span className="text-[10px] text-slate-400 font-normal">Personalized</span>
                    </div>
                    {[
                      'Early Bird Deals',
                      'Free Cancellation',
                      'Breakfast Included',
                      'Breakfast + Lunch/Dinner Included',
                      'Rated above 4 by Women Travellers',
                      'OneCircle'
                    ].map(opt => (
                      <label key={opt} className="flex items-center space-x-2 cursor-pointer text-xs p-1 rounded-lg hover:bg-amber-50/60 transition-colors">
                        <input
                          type="checkbox"
                          checked={selectedForYou.includes(opt)}
                          onChange={(e) => {
                            if (e.target.checked) setSelectedForYou([...selectedForYou, opt]);
                            else setSelectedForYou(selectedForYou.filter(i => i !== opt));
                          }}
                          className="w-3.5 h-3.5 accent-amber-600 rounded cursor-pointer"
                        />
                        <span className="text-slate-800 text-[11px] font-medium">{opt}</span>
                      </label>
                    ))}
                  </div>

                  {/* SECTION 2: PRICE PER NIGHT & YOUR BUDGET */}
                  <div className="space-y-3 border-b border-slate-200 pb-4">
                    <div className="flex justify-between items-center text-xs font-bold text-slate-900">
                      <span>Price Per Night</span>
                      <span className="font-mono text-amber-700 text-[11px]">${hotelMaxPrice} / night</span>
                    </div>

                    <input
                      type="range"
                      min="100"
                      max="800"
                      step="20"
                      value={hotelMaxPrice}
                      onChange={(e) => setHotelMaxPrice(Number(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />

                    {/* Price Range Chips (INR / USD equivalent) */}
                    <div className="space-y-1.5 pt-1">
                      {[
                        { label: '₹ 0 - ₹ 2000 ($0 - $25)', count: 12 },
                        { label: '₹ 2000 - ₹ 3500 ($25 - $45)', count: 18 },
                        { label: '₹ 3500 - ₹ 5500 ($45 - $70)', count: 24 },
                        { label: '₹ 5500 - ₹ 8500 ($70 - $110)', count: 31 },
                        { label: '₹ 8500 - ₹ 13000 ($110 - $160)', count: 23 },
                        { label: '₹ 13000+ ($160+)', count: 19 }
                      ].map(range => (
                        <label key={range.label} className="flex items-center justify-between cursor-pointer text-[11px] p-1 rounded-lg hover:bg-slate-100">
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={selectedPriceRanges.includes(range.label)}
                              onChange={(e) => {
                                if (e.target.checked) setSelectedPriceRanges([...selectedPriceRanges, range.label]);
                                else setSelectedPriceRanges(selectedPriceRanges.filter(r => r !== range.label));
                              }}
                              className="w-3.5 h-3.5 accent-amber-600 rounded cursor-pointer"
                            />
                            <span className="text-slate-700 font-medium">{range.label}</span>
                          </div>
                          <span className="text-slate-400 font-mono text-[10px]">({range.count})</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* SECTION 3: USER RATING */}
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">User Rating</div>
                    {[
                      { label: 'Excellent: 4.2+', badge: '4.2+' },
                      { label: 'Very Good: 3.5+', badge: '3.5+' },
                      { label: 'Good: 3+', badge: '3.0+' }
                    ].map(r => (
                      <label key={r.label} className="flex items-center justify-between cursor-pointer text-[11px] p-1.5 rounded-lg hover:bg-amber-50/60">
                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={selectedRatings.includes(r.badge)}
                            onChange={(e) => {
                              if (e.target.checked) setSelectedRatings([...selectedRatings, r.badge]);
                              else setSelectedRatings(selectedRatings.filter(b => b !== r.badge));
                            }}
                            className="w-3.5 h-3.5 accent-amber-600 rounded cursor-pointer"
                          />
                          <span className="text-slate-800 font-medium">{r.label}</span>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">{r.badge}</span>
                      </label>
                    ))}
                  </div>

                  {/* SECTION 4: BEDROOMS & PROPERTY TYPE */}
                  <div className="space-y-3 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Property Type & Bedrooms</div>

                    {/* Bedrooms Selector Pill Row */}
                    <div className="space-y-1.5 pb-1">
                      <div className="text-[10px] text-slate-500 font-semibold uppercase">Bedrooms & Layout</div>
                      <div className="flex items-center space-x-1.5">
                        {['1 Bed', '2 Beds', '3+ Beds'].map(b => (
                          <button
                            key={b}
                            onClick={() => {
                              if (selectedBedrooms.includes(b)) setSelectedBedrooms(selectedBedrooms.filter(item => item !== b));
                              else setSelectedBedrooms([...selectedBedrooms, b]);
                            }}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${selectedBedrooms.includes(b)
                                ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-sm'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                              }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>

                    {preferredHotelServices.length > 0 && (
                      <div className="text-[10px] bg-amber-100 border border-amber-300 text-amber-950 p-1.5 rounded-lg font-semibold flex items-center justify-between">
                        <span>{preferredHotelServices.length} Preferred Perks Active</span>
                      </div>
                    )}

                    <div className="space-y-1.5">
                      {[
                        { name: 'Homestay', count: 12 },
                        { name: 'Villa', count: 28 },
                        { name: 'Cottage', count: 14 },
                        { name: 'Apartment', count: 15 },
                        { name: 'Camp', count: 9 },
                        { name: 'Hostel', count: 2 }
                      ].map(pt => (
                        <label key={pt.name} className="flex items-center justify-between cursor-pointer text-[11px] p-1 rounded-lg hover:bg-slate-100">
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={selectedPropertyTypes.includes(pt.name)}
                              onChange={(e) => {
                                if (e.target.checked) setSelectedPropertyTypes([...selectedPropertyTypes, pt.name]);
                                else setSelectedPropertyTypes(selectedPropertyTypes.filter(p => p !== pt.name));
                              }}
                              className="w-3.5 h-3.5 accent-amber-600 rounded cursor-pointer"
                            />
                            <span className="text-slate-800 font-medium">{pt.name}</span>
                          </div>
                          <span className="text-slate-400 font-mono text-[10px]">({pt.count})</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* SECTION 5: TOP LOCATIONS */}
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Top Locations</div>
                    <div className="space-y-1 max-h-40 overflow-y-auto custom-scrollbar pr-1">
                      {[
                        'Mukteshwar Temple',
                        'Dhanachuli',
                        'Peora',
                        'Satkhol',
                        'Chauli Ki Jali',
                        'Nathuakhan',
                        'Bhowali-Ramgarh-Mukteshwar Road',
                        'Nata Dol',
                        'Bhatelia-Mukteshwar Road',
                        'Darima'
                      ].map(loc => (
                        <label key={loc} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1 rounded hover:bg-slate-100">
                          <input
                            type="checkbox"
                            checked={selectedLocations.includes(loc)}
                            onChange={(e) => {
                              if (e.target.checked) setSelectedLocations([...selectedLocations, loc]);
                              else setSelectedLocations(selectedLocations.filter(l => l !== loc));
                            }}
                            className="w-3.5 h-3.5 accent-amber-600 rounded cursor-pointer shrink-0"
                          />
                          <span className="text-slate-700 truncate">{loc}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* SECTION 6: ROOM VIEWS */}
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Room Views</div>
                    <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                      {['Garden View', 'Mountain View', 'Forest View', 'Valley View'].map(v => (
                        <label key={v} className="flex items-center space-x-1.5 cursor-pointer p-1.5 rounded-lg border border-slate-200 hover:border-amber-400 hover:bg-amber-50">
                          <input
                            type="checkbox"
                            checked={selectedViews.includes(v)}
                            onChange={(e) => {
                              if (e.target.checked) setSelectedViews([...selectedViews, v]);
                              else setSelectedViews(selectedViews.filter(item => item !== v));
                            }}
                            className="w-3 h-3 accent-amber-600 rounded cursor-pointer"
                          />
                          <span className="text-slate-800 text-[10px] font-semibold">{v}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* SECTION 7: ROOM AMENITIES */}
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Room Amenities</div>
                    <div className="space-y-1 max-h-40 overflow-y-auto custom-scrollbar">
                      {[
                        'Fireplace',
                        'Interconnected Room',
                        'Kitchenette',
                        'Private Pool',
                        'Heater',
                        'Jacuzzi',
                        'Bathtub',
                        'Smoking Room',
                        'Balcony',
                        'Cook & Butler Service',
                        'Living Area'
                      ].map(am => (
                        <label key={am} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1 rounded hover:bg-slate-100">
                          <input
                            type="checkbox"
                            checked={selectedRoomAmenities.includes(am)}
                            onChange={(e) => {
                              if (e.target.checked) setSelectedRoomAmenities([...selectedRoomAmenities, am]);
                              else setSelectedRoomAmenities(selectedRoomAmenities.filter(a => a !== am));
                            }}
                            className="w-3.5 h-3.5 accent-amber-600 rounded cursor-pointer"
                          />
                          <span className="text-slate-800">{am}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* SECTION 8: CHAINS & LUXE SELECTIONS */}
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Hotel Chains & Luxe</div>
                    <div className="space-y-1 max-h-36 overflow-y-auto custom-scrollbar">
                      {[
                        'Ama Stays & Trails',
                        'Elivaas',
                        'Hostie',
                        'Moustache',
                        'SaffronStays',
                        'StayVista',
                        'The Hosteller',
                        'V are Family',
                        'Zostel',
                        'MMT Luxe Selections'
                      ].map(c => (
                        <label key={c} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1 rounded hover:bg-amber-50">
                          <input
                            type="checkbox"
                            checked={selectedChains.includes(c)}
                            onChange={(e) => {
                              if (e.target.checked) setSelectedChains([...selectedChains, c]);
                              else setSelectedChains(selectedChains.filter(ch => ch !== c));
                            }}
                            className="w-3.5 h-3.5 accent-amber-600 rounded cursor-pointer"
                          />
                          <span className="text-slate-800 font-medium">{c}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* SECTION 9: GENERAL AMENITIES (WITH SEARCH) */}
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">General Amenities</div>
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
                      <input
                        type="text"
                        placeholder="Search amenities..."
                        value={amenitiesSearch}
                        onChange={(e) => setAmenitiesSearch(e.target.value)}
                        className="w-full pl-8 pr-2 py-1 rounded-xl bg-slate-100 border border-slate-200 text-xs focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div className="space-y-1 max-h-44 overflow-y-auto custom-scrollbar pt-1">
                      {[
                        'Balcony/Terrace',
                        'Fireplace',
                        'Swimming Pool',
                        'Caretaker',
                        'Bathtub',
                        'Outdoor Sports',
                        'Heater',
                        'Room Service',
                        'Indoor Games',
                        'Spa',
                        'Parking',
                        'Kitchenette',
                        'Living Room',
                        'Barbeque',
                        'Bar',
                        'Cafe',
                        'Bonfire',
                        'Wi-Fi',
                        'Restaurant',
                        'Elevator/Lift'
                      ].filter(a => a.toLowerCase().includes(amenitiesSearch.toLowerCase())).map(am => (
                        <label key={am} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1 rounded hover:bg-slate-100">
                          <input
                            type="checkbox"
                            checked={selectedGeneralAmenities.includes(am)}
                            onChange={(e) => {
                              if (e.target.checked) setSelectedGeneralAmenities([...selectedGeneralAmenities, am]);
                              else setSelectedGeneralAmenities(selectedGeneralAmenities.filter(g => g !== am));
                            }}
                            className="w-3.5 h-3.5 accent-amber-600 rounded cursor-pointer"
                          />
                          <span className="text-slate-800">{am}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* SECTION 10: TRANSFERS */}
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Transfers</div>
                    {['Railway Station Transfers', 'Airport Transfers', 'Bus Station Transfers'].map(t => (
                      <label key={t} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1 rounded hover:bg-slate-100">
                        <input
                          type="checkbox"
                          checked={selectedTransfers.includes(t)}
                          onChange={(e) => {
                            if (e.target.checked) setSelectedTransfers([...selectedTransfers, t]);
                            else setSelectedTransfers(selectedTransfers.filter(tr => tr !== t));
                          }}
                          className="w-3.5 h-3.5 accent-amber-600 rounded cursor-pointer"
                        />
                        <span className="text-slate-800">{t}</span>
                      </label>
                    ))}
                  </div>

                  {/* SECTION 11: BOOKING PREFERENCE */}
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Booking Preference</div>
                    {['Caretaker On-site', 'Instant Book', 'Entire Villas & Apartments', 'Star Host Properties'].map(bp => (
                      <label key={bp} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1 rounded hover:bg-slate-100">
                        <input
                          type="checkbox"
                          checked={selectedBookingPref.includes(bp)}
                          onChange={(e) => {
                            if (e.target.checked) setSelectedBookingPref([...selectedBookingPref, bp]);
                            else setSelectedBookingPref(selectedBookingPref.filter(b => b !== bp));
                          }}
                          className="w-3.5 h-3.5 accent-amber-600 rounded cursor-pointer"
                        />
                        <span className="text-slate-800 font-medium">{bp}</span>
                      </label>
                    ))}
                  </div>

                  {/* SECTION 12: HOUSE RULES */}
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">House Rules</div>
                    {[
                      'All Male Groups Allowed',
                      'Alcohol Allowed',
                      'Unmarried Couples Allowed',
                      'Smoking Allowed',
                      'Pets Allowed',
                      'Self Check-In Available'
                    ].map(hr => (
                      <label key={hr} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1 rounded hover:bg-slate-100">
                        <input
                          type="checkbox"
                          checked={selectedHouseRules.includes(hr)}
                          onChange={(e) => {
                            if (e.target.checked) setSelectedHouseRules([...selectedHouseRules, hr]);
                            else setSelectedHouseRules(selectedHouseRules.filter(r => r !== hr));
                          }}
                          className="w-3.5 h-3.5 accent-amber-600 rounded cursor-pointer"
                        />
                        <span className="text-slate-800">{hr}</span>
                      </label>
                    ))}
                  </div>

                  {/* SECTION 13: DEALS & OFFERS */}
                  <div className="space-y-2">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Deals & Offers</div>
                    {['Travel ka Muhurat Sale', 'Lightning Drops'].map(deal => (
                      <label key={deal} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1.5 rounded-lg bg-amber-50 border border-amber-200">
                        <input
                          type="checkbox"
                          checked={selectedDeals.includes(deal)}
                          onChange={(e) => {
                            if (e.target.checked) setSelectedDeals([...selectedDeals, deal]);
                            else setSelectedDeals(selectedDeals.filter(d => d !== deal));
                          }}
                          className="w-3.5 h-3.5 accent-amber-600 rounded cursor-pointer"
                        />
                        <span className="text-amber-950 font-bold text-[11px]">🏷️ {deal}</span>
                      </label>
                    ))}
                  </div>

                </div>

                {/* RIGHT COLUMN: HOTELS LIST & PERFECT PHOTO CARDS */}
                <div className="lg:col-span-4 xl:col-span-5 space-y-8">
                  {/* AI Overview Trigger or Preferred Choice Card */}
                  {!enabledAiOverview['Hotels'] ? (
                    <div className="rounded-3xl bg-gradient-to-r from-amber-500/10 via-amber-100/40 to-yellow-500/10 border border-amber-300/80 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm hover:border-amber-400 transition-all">
                      <div className="flex items-center space-x-3.5">
                        <div className="p-3 rounded-2xl bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 shrink-0">
                          <Sparkles className="w-5 h-5 animate-pulse" />
                        </div>
                        <div className="space-y-0.5">
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-sm text-slate-900">AI Preferred Choice Overview</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-amber-200/80 text-amber-950 text-[10px] font-extrabold uppercase tracking-wider">Reflect Intelligence</span>
                          </div>
                          <p className="text-xs text-slate-600">Click to evaluate venue score, catering options, and star ratings to reveal AI's #1 curated hotel stay.</p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setLoadingAiOverview('Hotels');
                          setTimeout(() => {
                            setEnabledAiOverview(prev => ({ ...prev, Hotels: true }));
                            setLoadingAiOverview(null);
                          }, 750);
                        }}
                        disabled={loadingAiOverview === 'Hotels'}
                        className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-amber-600 text-white font-extrabold text-xs transition-all active:scale-95 shadow-md shrink-0 flex items-center space-x-2 cursor-pointer disabled:opacity-80"
                      >
                        {loadingAiOverview === 'Hotels' ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
                            <span>Analyzing Requirements...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 text-amber-400" />
                            <span>Generate AI Overview</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* #1 Recommended Hotel Card */}
                      {hotelItems.filter(i => i.isRecommended).map(item => {
                        const currentImgIdx = activeHotelImageIndex[item.id] || 0;
                        return (
                          <div key={item.id} className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-amber-500/15 via-amber-100/40 to-white border-2 border-amber-400 shadow-xl space-y-6 relative transition-all">
                            {/* Hide AI Overview Button */}
                            <button
                              onClick={() => setEnabledAiOverview(prev => ({ ...prev, Hotels: false }))}
                              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-amber-100/60 transition-all cursor-pointer z-20"
                              title="Hide AI Overview"
                            >
                              <X className="w-4 h-4" />
                            </button>

                            <div className="flex items-center justify-between border-b border-amber-300/80 pb-4 flex-wrap gap-3 pr-8">
                              <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold shadow-md">
                                  <Building2 className="w-5 h-5" />
                                </div>
                                <div>
                                  <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider">#1 AI Top Recommended Hotel</h2>
                                  <p className="text-xs text-slate-600">{item.rating} • {item.location}</p>
                                </div>
                              </div>

                              <div className="flex items-center space-x-3">
                                <label className="flex items-center space-x-2 bg-amber-200 hover:bg-amber-300 border border-amber-400 px-3 py-1.5 rounded-xl cursor-pointer select-none text-xs font-bold text-amber-950">
                                  <input
                                    type="checkbox"
                                    checked={selectedHotelIds.includes(item.id)}
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setSelectedHotelIds([...selectedHotelIds, item.id]);
                                      } else {
                                        setSelectedHotelIds(selectedHotelIds.filter(id => id !== item.id));
                                      }
                                    }}
                                    className="w-4 h-4 accent-amber-600 rounded cursor-pointer"
                                  />
                                  <span>Compare</span>
                                </label>

                                <span className="px-3 py-1 rounded-full bg-amber-200 text-amber-950 font-bold text-xs border border-amber-400">
                                  {item.score} Match Score
                                </span>
                                <span className="text-2xl font-mono font-bold text-amber-700">{item.price}</span>
                              </div>
                            </div>

                            {/* Hotel Widescreen Photo Gallery & Details */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs">
                              {/* Main Widescreen Image + Interactive Photo Switcher */}
                              <div className="space-y-3">
                                <div className="relative group overflow-hidden rounded-2xl border border-amber-300 shadow-md">
                                  <img
                                    src={item.images[currentImgIdx]}
                                    alt={item.title}
                                    className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105"
                                  />
                                  <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-slate-950/80 text-white font-mono text-[10px] backdrop-blur-md">
                                    Photo {currentImgIdx + 1} of {item.images.length}
                                  </span>
                                </div>

                                {/* Thumbnail Row */}
                                <div className="flex items-center space-x-2">
                                  {item.images.map((img, idx) => (
                                    <img
                                      key={idx}
                                      src={img}
                                      alt="Hotel preview"
                                      onClick={() => setActiveHotelImageIndex({ ...activeHotelImageIndex, [item.id]: idx })}
                                      className={`w-16 h-12 object-cover rounded-xl border-2 transition-all cursor-pointer ${currentImgIdx === idx ? 'border-amber-500 scale-105 shadow-md' : 'border-slate-200 opacity-70 hover:opacity-100'
                                        }`}
                                    />
                                  ))}
                                </div>
                              </div>

                              {/* Hotel Details & Categorized Facilities */}
                              <div className="lg:col-span-2 space-y-4">
                                <div>
                                  <h3 className="text-2xl font-bold text-slate-900">{item.title}</h3>
                                  <p className="text-slate-700 font-semibold">{item.roomType}</p>
                                </div>

                                {/* Categorized Facilities Breakdown */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                                  <div className="p-3 rounded-xl bg-white border border-amber-200 space-y-1">
                                    <div className="font-bold text-amber-900 text-[11px] uppercase tracking-wider">🏊 Wellness & Recreation</div>
                                    <div className="space-y-0.5 text-slate-700 text-[11px]">
                                      {item.facilities.wellness.map((f, i) => <div key={i}>{f}</div>)}
                                    </div>
                                  </div>

                                  <div className="p-3 rounded-xl bg-white border border-amber-200 space-y-1">
                                    <div className="font-bold text-amber-900 text-[11px] uppercase tracking-wider">🍳 Dining & Beverages</div>
                                    <div className="space-y-0.5 text-slate-700 text-[11px]">
                                      {item.facilities.dining.map((f, i) => <div key={i}>{f}</div>)}
                                    </div>
                                  </div>

                                  <div className="p-3 rounded-xl bg-white border border-amber-200 space-y-1">
                                    <div className="font-bold text-amber-900 text-[11px] uppercase tracking-wider">🛎️ Guest Services</div>
                                    <div className="space-y-0.5 text-slate-700 text-[11px]">
                                      {item.facilities.services.map((f, i) => <div key={i}>{f}</div>)}
                                    </div>
                                  </div>

                                  <div className="p-3 rounded-xl bg-white border border-amber-200 space-y-1">
                                    <div className="font-bold text-amber-900 text-[11px] uppercase tracking-wider">🛏️ Suite Features</div>
                                    <div className="space-y-0.5 text-slate-700 text-[11px]">
                                      {item.facilities.roomFeatures.map((f, i) => <div key={i}>{f}</div>)}
                                    </div>
                                  </div>
                                </div>

                                <div className="p-3.5 rounded-2xl bg-slate-900 text-white text-xs italic space-y-1">
                                  <div className="font-bold text-amber-300 not-italic uppercase text-[10px]">Why AI Recommended</div>
                                  <p>"{item.rationale}"</p>
                                </div>
                              </div>
                            </div>

                            <div className="flex justify-end pt-2">
                              <button
                                onClick={() => {
                                  setBookedNotice(`Reflect AI agent reserved "${item.title}" (${item.price})`);
                                  setTimeout(() => setBookedNotice(null), 5000);
                                }}
                                className="px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm shadow-md active:scale-95 transition-all flex items-center space-x-2.5 cursor-pointer"
                              >
                                <CheckCircle2 className="w-5 h-5" />
                                <span>Reserve Hotel Room ({item.price})</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </>
                  )}

                  {/* All Hotel Cards - DYNAMIC SIDE-BY-SIDE & VERTICAL SQUARE CARDS SHOWCASE */}
                  <div className="space-y-6">
                    <div className="flex items-center justify-between flex-wrap gap-4 border-b border-slate-200 pb-3">
                      <div>
                        <h3 className="font-bold text-base text-slate-900 flex items-center space-x-2">
                          <span>All Evaluated Hotel Stays ({hotelItems.filter(h => h.priceNum <= hotelMaxPrice).length})</span>
                          <span className="text-xs text-slate-500 font-normal hidden sm:inline">• Select compare boxes to evaluate side-by-side</span>
                        </h3>
                      </div>

                      <div className="flex items-center space-x-2 flex-wrap gap-2">


                        {selectedHotelIds.length > 0 && (
                          <button
                            onClick={() => {
                              const el = document.getElementById('hotel-comparison-section');
                              if (el) el.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="px-3.5 py-1.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-all cursor-pointer flex items-center space-x-2 shadow-md"
                          >
                            <Building2 className="w-4 h-4 text-amber-400" />
                            <span>View Matrix ({selectedHotelIds.length}) ↓</span>
                          </button>
                        )}
                      </div>
                    </div>



                    {/* OPTION 1: BENTO GRID STYLE SHOWCASE (LEFT TO RIGHT, SPANNING AVAILABLE SPACE, SCROLL DOWN) */}
                    {hotelDisplayLayout === 'bento-grid' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-5 max-h-[88vh] overflow-y-auto custom-scrollbar pr-1 pb-4">
                        {hotelItems.filter(h => h.priceNum <= hotelMaxPrice).map((item, index) => {
                          const currentImgIdx = activeHotelImageIndex[item.id] || 0;
                          const isFeatured = index % 5 === 0 || item.isRecommended;

                          return (
                            <div
                              key={item.id}
                              className={`p-5 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-4 ${isFeatured ? 'md:col-span-2 bg-gradient-to-br from-amber-500/5 via-white to-amber-100/30 border-amber-300' : 'col-span-1'
                                }`}
                            >
                              <div className="space-y-3">
                                {/* Square Photo Container */}
                                <div className={`relative group rounded-2xl overflow-hidden border border-slate-200 shadow-sm ${isFeatured ? 'h-64 sm:h-72' : 'aspect-square'}`}>
                                  <img
                                    src={item.images[currentImgIdx]}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                  />

                                  {/* Compare Checkbox Badge */}
                                  <div className="absolute top-3 left-3 z-10">
                                    <label className="flex items-center space-x-1.5 bg-slate-950/85 backdrop-blur-md hover:bg-slate-950 text-white px-3 py-1 rounded-xl cursor-pointer select-none text-[11px] font-bold border border-white/20 shadow-md">
                                      <input
                                        type="checkbox"
                                        checked={selectedHotelIds.includes(item.id)}
                                        onChange={(e) => {
                                          if (e.target.checked) {
                                            setSelectedHotelIds([...selectedHotelIds, item.id]);
                                          } else {
                                            setSelectedHotelIds(selectedHotelIds.filter(id => id !== item.id));
                                          }
                                        }}
                                        className="w-3.5 h-3.5 accent-amber-500 rounded cursor-pointer"
                                      />
                                      <span>Compare</span>
                                    </label>
                                  </div>

                                  {/* Tag Badge */}
                                  <div className="absolute top-3 right-3">
                                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border shadow-sm ${item.badgeBg}`}>
                                      {item.tag}
                                    </span>
                                  </div>

                                  {/* Price Tag Overlay */}
                                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-xl bg-slate-950/90 backdrop-blur-md text-amber-400 font-mono font-bold text-xs border border-amber-400/40">
                                    {item.price}
                                  </div>
                                </div>

                                {/* Thumbnail Switcher Row */}
                                <div className="flex items-center space-x-1.5">
                                  {item.images.map((img, idx) => (
                                    <img
                                      key={idx}
                                      src={img}
                                      alt="Thumbnail"
                                      onClick={() => setActiveHotelImageIndex({ ...activeHotelImageIndex, [item.id]: idx })}
                                      className={`w-14 h-10 object-cover rounded-lg border transition-all cursor-pointer ${currentImgIdx === idx ? 'border-amber-500 scale-105 shadow' : 'border-slate-200 opacity-60 hover:opacity-100'
                                        }`}
                                    />
                                  ))}
                                </div>

                                <div>
                                  <h4 className="font-bold text-base text-slate-900 line-clamp-1">{item.title}</h4>
                                  <p className="text-slate-500 text-xs">{item.location}</p>
                                  <div className="flex items-center space-x-2 mt-1 text-xs">
                                    <span className="text-amber-700 font-bold">{item.rating}</span>
                                    <span className="text-slate-400">•</span>
                                    <span className="text-slate-600 font-mono font-semibold">Match {item.score}</span>
                                  </div>
                                </div>

                                {/* Facilities Pills */}
                                <div className="flex flex-wrap gap-1.5">
                                  {item.facilities.wellness.slice(0, 3).map((am, i) => (
                                    <span key={i} className="px-2 py-0.5 rounded bg-amber-50 text-amber-950 border border-amber-200 text-[10px] font-medium">
                                      {am}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <button
                                onClick={() => {
                                  setBookedNotice(`Reflect AI agent reserved "${item.title}" (${item.price})`);
                                  setTimeout(() => setBookedNotice(null), 5000);
                                }}
                                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-all active:scale-95 shadow-md cursor-pointer"
                              >
                                Select Room ({item.price})
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* OPTION 2: SIDE-BY-SIDE HORIZONTAL SCROLL CAROUSEL WITH SQUARE CARDS */}
                    {hotelDisplayLayout === 'side-by-side' && (
                      <div className="flex items-stretch gap-6 overflow-x-auto custom-scrollbar pb-4 snap-x">
                        {hotelItems.filter(h => h.priceNum <= hotelMaxPrice).map(item => {
                          const currentImgIdx = activeHotelImageIndex[item.id] || 0;
                          return (
                            <div
                              key={item.id}
                              className="w-[300px] sm:w-[340px] shrink-0 snap-start p-5 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
                            >
                              <div className="space-y-3">
                                {/* Square Photo Container */}
                                <div className="relative group rounded-2xl overflow-hidden aspect-square border border-slate-200 shadow-sm">
                                  <img
                                    src={item.images[currentImgIdx]}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                  />

                                  {/* Compare Checkbox Badge */}
                                  <div className="absolute top-3 left-3 z-10">
                                    <label className="flex items-center space-x-1.5 bg-slate-950/85 backdrop-blur-md hover:bg-slate-950 text-white px-2.5 py-1 rounded-xl cursor-pointer select-none text-[11px] font-bold border border-white/20 shadow-md">
                                      <input
                                        type="checkbox"
                                        checked={selectedHotelIds.includes(item.id)}
                                        onChange={(e) => {
                                          if (e.target.checked) {
                                            setSelectedHotelIds([...selectedHotelIds, item.id]);
                                          } else {
                                            setSelectedHotelIds(selectedHotelIds.filter(id => id !== item.id));
                                          }
                                        }}
                                        className="w-3.5 h-3.5 accent-amber-500 rounded cursor-pointer"
                                      />
                                      <span>Compare</span>
                                    </label>
                                  </div>

                                  {/* Tag Badge */}
                                  <div className="absolute top-3 right-3">
                                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border shadow-sm ${item.badgeBg}`}>
                                      {item.tag}
                                    </span>
                                  </div>

                                  {/* Price Tag Overlay */}
                                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-xl bg-slate-950/90 backdrop-blur-md text-amber-400 font-mono font-bold text-xs border border-amber-400/40">
                                    {item.price}
                                  </div>
                                </div>

                                {/* Thumbnail Switcher Row */}
                                <div className="flex items-center space-x-1.5">
                                  {item.images.map((img, idx) => (
                                    <img
                                      key={idx}
                                      src={img}
                                      alt="Thumbnail"
                                      onClick={() => setActiveHotelImageIndex({ ...activeHotelImageIndex, [item.id]: idx })}
                                      className={`w-14 h-10 object-cover rounded-lg border transition-all cursor-pointer ${currentImgIdx === idx ? 'border-amber-500 scale-105 shadow' : 'border-slate-200 opacity-60 hover:opacity-100'
                                        }`}
                                    />
                                  ))}
                                </div>

                                <div>
                                  <h4 className="font-bold text-base text-slate-900 line-clamp-1">{item.title}</h4>
                                  <p className="text-slate-500 text-xs">{item.location}</p>
                                  <div className="flex items-center space-x-2 mt-1 text-xs">
                                    <span className="text-amber-700 font-bold">{item.rating}</span>
                                    <span className="text-slate-400">•</span>
                                    <span className="text-slate-600 font-mono font-semibold">Match {item.score}</span>
                                  </div>
                                </div>

                                {/* Facilities Pills */}
                                <div className="flex flex-wrap gap-1.5">
                                  {item.facilities.wellness.slice(0, 2).map((am, i) => (
                                    <span key={i} className="px-2 py-0.5 rounded bg-amber-50 text-amber-950 border border-amber-200 text-[10px] font-medium">
                                      {am}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <button
                                onClick={() => {
                                  setBookedNotice(`Reflect AI agent reserved "${item.title}" (${item.price})`);
                                  setTimeout(() => setBookedNotice(null), 5000);
                                }}
                                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-all active:scale-95 shadow-md cursor-pointer mt-2"
                              >
                                Select Room ({item.price})
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* OPTION 2: SQUARE CARDS 2-COLUMN GRID */}
                    {hotelDisplayLayout === 'square-grid' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {hotelItems.filter(h => h.priceNum <= hotelMaxPrice).map(item => {
                          const currentImgIdx = activeHotelImageIndex[item.id] || 0;
                          return (
                            <div
                              key={item.id}
                              className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-lg transition-all space-y-4 flex flex-col justify-between"
                            >
                              <div className="space-y-3">
                                {/* Square Photo Container */}
                                <div className="relative group rounded-2xl overflow-hidden aspect-square border border-slate-200 shadow-sm">
                                  <img
                                    src={item.images[currentImgIdx]}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                  />

                                  {/* Compare Checkbox */}
                                  <div className="absolute top-3 left-3 z-10">
                                    <label className="flex items-center space-x-1.5 bg-slate-950/85 backdrop-blur-md hover:bg-slate-950 text-white px-3 py-1 rounded-xl cursor-pointer select-none text-[11px] font-bold border border-white/20 shadow-md">
                                      <input
                                        type="checkbox"
                                        checked={selectedHotelIds.includes(item.id)}
                                        onChange={(e) => {
                                          if (e.target.checked) {
                                            setSelectedHotelIds([...selectedHotelIds, item.id]);
                                          } else {
                                            setSelectedHotelIds(selectedHotelIds.filter(id => id !== item.id));
                                          }
                                        }}
                                        className="w-3.5 h-3.5 accent-amber-500 rounded cursor-pointer"
                                      />
                                      <span>Compare</span>
                                    </label>
                                  </div>

                                  {/* Tag */}
                                  <div className="absolute top-3 right-3">
                                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border shadow-sm ${item.badgeBg}`}>
                                      {item.tag}
                                    </span>
                                  </div>

                                  {/* Price Tag */}
                                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-xl bg-slate-950/90 backdrop-blur-md text-amber-400 font-mono font-bold text-xs border border-amber-400/40">
                                    {item.price}
                                  </div>
                                </div>

                                {/* Thumbnails */}
                                <div className="flex items-center space-x-1.5">
                                  {item.images.map((img, idx) => (
                                    <img
                                      key={idx}
                                      src={img}
                                      alt="Thumbnail"
                                      onClick={() => setActiveHotelImageIndex({ ...activeHotelImageIndex, [item.id]: idx })}
                                      className={`w-14 h-10 object-cover rounded-lg border transition-all cursor-pointer ${currentImgIdx === idx ? 'border-amber-500 scale-105 shadow' : 'border-slate-200 opacity-60 hover:opacity-100'
                                        }`}
                                    />
                                  ))}
                                </div>

                                <div>
                                  <h4 className="font-bold text-lg text-slate-900">{item.title}</h4>
                                  <p className="text-slate-500 text-xs">{item.location}</p>
                                  <div className="flex items-center space-x-2 mt-1 text-xs">
                                    <span className="text-amber-700 font-bold">{item.rating}</span>
                                    <span className="text-slate-400">•</span>
                                    <span className="text-slate-600 font-mono font-semibold">Match {item.score}</span>
                                  </div>
                                </div>
                              </div>

                              <button
                                onClick={() => {
                                  setBookedNotice(`Reflect AI agent reserved "${item.title}" (${item.price})`);
                                  setTimeout(() => setBookedNotice(null), 5000);
                                }}
                                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-all active:scale-95 shadow-md cursor-pointer mt-2"
                              >
                                Select Room ({item.price})
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* OPTION 3: VERTICAL STACK LIST VIEW */}
                    {hotelDisplayLayout === 'vertical-stack' && (
                      <div className="space-y-6">
                        {hotelItems.filter(h => h.priceNum <= hotelMaxPrice).map(item => {
                          const currentImgIdx = activeHotelImageIndex[item.id] || 0;
                          return (
                            <div key={item.id} className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-4">
                              <div className="flex flex-col md:flex-row items-start gap-6">
                                {/* Square Image in Vertical List */}
                                <div className="w-full md:w-64 shrink-0 space-y-2">
                                  <div className="relative group overflow-hidden rounded-2xl aspect-square border border-slate-200 shadow-sm">
                                    <img
                                      src={item.images[currentImgIdx]}
                                      alt={item.title}
                                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-slate-950/80 text-white font-mono text-[10px]">
                                      {currentImgIdx + 1}/{item.images.length}
                                    </span>
                                  </div>

                                  {/* Thumbnails */}
                                  <div className="flex items-center space-x-1.5">
                                    {item.images.map((img, idx) => (
                                      <img
                                        key={idx}
                                        src={img}
                                        alt="Thumbnail"
                                        onClick={() => setActiveHotelImageIndex({ ...activeHotelImageIndex, [item.id]: idx })}
                                        className={`w-14 h-10 object-cover rounded-lg border transition-all cursor-pointer ${currentImgIdx === idx ? 'border-amber-500 scale-105 shadow' : 'border-slate-200 opacity-60 hover:opacity-100'
                                          }`}
                                      />
                                    ))}
                                  </div>
                                </div>

                                {/* Hotel Main Details & Facilities */}
                                <div className="space-y-3 flex-1 w-full text-xs">
                                  <div className="flex items-center justify-between flex-wrap gap-2">
                                    <div className="flex items-center space-x-2">
                                      <label className="flex items-center space-x-1.5 bg-amber-50 hover:bg-amber-100 border border-amber-300 px-2.5 py-1 rounded-xl cursor-pointer select-none text-[11px] font-bold text-amber-950">
                                        <input
                                          type="checkbox"
                                          checked={selectedHotelIds.includes(item.id)}
                                          onChange={(e) => {
                                            if (e.target.checked) {
                                              setSelectedHotelIds([...selectedHotelIds, item.id]);
                                            } else {
                                              setSelectedHotelIds(selectedHotelIds.filter(id => id !== item.id));
                                            }
                                          }}
                                          className="w-3.5 h-3.5 accent-amber-600 rounded cursor-pointer"
                                        />
                                        <span>Compare</span>
                                      </label>

                                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${item.badgeBg}`}>
                                        {item.tag}
                                      </span>
                                      <span className="text-xs font-mono font-bold text-slate-500">Match {item.score}</span>
                                      <span className="text-xs text-amber-700 font-bold">• {item.rating}</span>
                                    </div>

                                    <div className="text-2xl font-mono font-bold text-slate-900">{item.price}</div>
                                  </div>

                                  <div>
                                    <h4 className="font-bold text-xl text-slate-900">{item.title}</h4>
                                    <p className="text-slate-500">{item.location}</p>
                                    <p className="text-slate-700 font-semibold mt-0.5">{item.roomType}</p>
                                  </div>

                                  {/* Highlighted Facilities */}
                                  <div className="flex flex-wrap gap-2 pt-1">
                                    {item.facilities.wellness.map((am, i) => (
                                      <span key={i} className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-950 border border-amber-200 text-[11px] font-medium">
                                        {am}
                                      </span>
                                    ))}
                                    {item.facilities.dining.map((am, i) => (
                                      <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px]">
                                        {am}
                                      </span>
                                    ))}
                                  </div>

                                  <div className="flex justify-end pt-2">
                                    <button
                                      onClick={() => {
                                        setBookedNotice(`Reflect AI agent reserved "${item.title}" (${item.price})`);
                                        setTimeout(() => setBookedNotice(null), 5000);
                                      }}
                                      className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-all active:scale-95 shadow-md cursor-pointer"
                                    >
                                      Select Room
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* ON-PAGE 26-PARAMETER SIDE-BY-SIDE HOTEL COMPARISON MATRIX SHOWCASE */}
              {selectedHotelIds.length >= 1 && (
                <div id="hotel-comparison-section" className="p-6 md:p-8 rounded-3xl bg-slate-900 text-white border-2 border-amber-400 shadow-2xl space-y-6 animate-fade-in-up mt-8">

                  {/* Top Bar with WhatsApp Share & PDF Download */}
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4 flex-wrap gap-4">
                    <div>
                      <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
                        <Sparkles className="w-4 h-4 text-amber-400" />
                        <span>26-Parameter AI Hotel & Venue Comparison Matrix</span>
                      </div>
                      <h2 className="text-xl md:text-3xl font-serif italic text-white mt-1">
                        Side-by-Side Venue & Hotel Comparison ({selectedHotelIds.length} Selected)
                      </h2>
                      <p className="text-xs text-slate-400">Color-coded breakdown across all 26 pricing, facility, capacity, policy, and location parameters</p>
                    </div>

                    <div className="flex items-center space-x-2.5 flex-wrap gap-2">
                      {/* WhatsApp Share Button */}
                      <button
                        onClick={() => {
                          const selected = hotelItems.filter(h => selectedHotelIds.includes(h.id));
                          const summaryText = selected.map(h =>
                            `🏨 *${h.venueName}* (🏷️ ${h.highlightBadge})\n💰 Starting Rate: ${h.startingPrice} | Final: ${h.estimatedFinalCost}\n⭐ Score: ${h.venueScore} (${h.googleRating})\n📍 Distance: ${h.distance}\n👥 Capacity: ${h.capacity}\n🥗 Veg: ${h.vegPrice} | 🍗 Non-Veg: ${h.nonVegPrice}`
                          ).join('\n\n---\n\n');

                          const fullMessage = `✨ *Reflect AI - Hotel Side-by-Side Comparison Matrix*\n\n${summaryText}\n\n📱 View live comparison on Reflect AI!`;
                          window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(fullMessage)}`, '_blank');
                        }}
                        className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all flex items-center space-x-2 cursor-pointer active:scale-95"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Share via WhatsApp</span>
                      </button>

                      {/* Download PDF Button */}
                      <button
                        onClick={() => window.print()}
                        className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all flex items-center space-x-2 cursor-pointer active:scale-95"
                      >
                        <FileText className="w-4 h-4" />
                        <span>Download PDF</span>
                      </button>

                      <button
                        onClick={() => setSelectedHotelIds(['ht-1', 'ht-2', 'ht-3', 'ht-4'])}
                        className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-semibold text-xs border border-slate-700 transition-all cursor-pointer"
                      >
                        Compare All 4
                      </button>

                      <button
                        onClick={() => setSelectedHotelIds([])}
                        className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white text-xs transition-all cursor-pointer"
                      >
                        Clear
                      </button>
                    </div>
                  </div>

                  {/* COLOR-CODED MATRIX TABLE */}
                  <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full text-left border-collapse text-xs min-w-[700px]">
                      <thead>
                        <tr className="border-b border-slate-800 bg-slate-950/80">
                          <th className="p-4 w-48 text-slate-400 uppercase tracking-wider text-[11px] font-bold sticky left-0 bg-slate-950 z-10">
                            Comparison Parameters
                          </th>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(hotel => (
                            <th key={hotel.id} className="p-4 min-w-[240px] text-center space-y-2 border-l border-slate-800">
                              <img src={hotel.coverImage} alt={hotel.venueName} className="w-full h-32 object-cover rounded-xl border border-slate-800" />
                              <div className="font-bold text-sm text-white">{hotel.venueName}</div>
                              {/* Highlight Tag Badge */}
                              <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold border ${hotel.highlightBadge === 'Lowest Price' ? 'bg-emerald-950 text-emerald-300 border-emerald-500' :
                                  hotel.highlightBadge === 'Best Value' ? 'bg-blue-950 text-blue-300 border-blue-500' :
                                    hotel.highlightBadge === 'Highest Rated' ? 'bg-amber-950 text-amber-300 border-amber-500' :
                                      hotel.highlightBadge === 'Luxury Pick' ? 'bg-purple-950 text-purple-300 border-purple-500' :
                                        hotel.highlightBadge === 'Best for Large Weddings' ? 'bg-pink-950 text-pink-300 border-pink-500' :
                                          'bg-teal-950 text-teal-300 border-teal-500'
                                }`}>
                                🏷️ {hotel.highlightBadge}
                              </span>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800 text-[11px]">

                        {/* Row 1: Starting Price */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Starting Price</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center font-mono font-bold border-l border-slate-800 text-amber-300 text-sm">
                              {h.startingPrice}
                            </td>
                          ))}
                        </tr>

                        {/* Row 2: Estimated Final Cost */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Estimated Final Cost</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800 text-slate-300">
                              {h.estimatedFinalCost}
                            </td>
                          ))}
                        </tr>

                        {/* Row 3: Capacity */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Capacity</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800 text-white font-semibold">
                              👥 {h.capacity}
                            </td>
                          ))}
                        </tr>

                        {/* Row 4: Veg Price */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Veg Price (per plate)</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800 text-emerald-400 font-medium">
                              🥗 {h.vegPrice}
                            </td>
                          ))}
                        </tr>

                        {/* Row 5: Non-Veg Price */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Non-Veg Price (per plate)</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800 text-rose-400 font-medium">
                              🍗 {h.nonVegPrice}
                            </td>
                          ))}
                        </tr>

                        {/* Row 6: Indoor Hall */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Indoor Hall</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800">
                              {h.indoorHall ? <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500 font-bold">✓ Included</span> : <span className="px-2.5 py-1 rounded-full bg-rose-950 text-rose-300 border border-rose-500 font-bold">✗ Not Available</span>}
                            </td>
                          ))}
                        </tr>

                        {/* Row 7: Outdoor Lawn */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Outdoor Lawn</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800">
                              {h.outdoorLawn ? <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500 font-bold">✓ Included</span> : <span className="px-2.5 py-1 rounded-full bg-rose-950 text-rose-300 border border-rose-500 font-bold">✗ Not Available</span>}
                            </td>
                          ))}
                        </tr>

                        {/* Row 8: Rooms */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Rooms</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800 text-slate-200">
                              🛏️ {h.rooms}
                            </td>
                          ))}
                        </tr>

                        {/* Row 9: Parking */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Parking</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800 text-slate-200">
                              🚗 {h.parking}
                            </td>
                          ))}
                        </tr>

                        {/* Row 10: Power Backup */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Power Backup</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800">
                              {h.powerBackup ? <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500 font-bold">✓ 100% Generator</span> : <span className="px-2.5 py-1 rounded-full bg-rose-950 text-rose-300 border border-rose-500 font-bold">✗ Limited</span>}
                            </td>
                          ))}
                        </tr>

                        {/* Row 11: Wheelchair Accessibility */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Wheelchair Accessibility</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800">
                              {h.wheelchairAccess ? <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500 font-bold">✓ Full Access</span> : <span className="px-2.5 py-1 rounded-full bg-rose-950 text-rose-300 border border-rose-500 font-bold">✗ Partial</span>}
                            </td>
                          ))}
                        </tr>

                        {/* Row 12: Decoration Included */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Decoration Included</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800">
                              {h.decorationIncluded ? <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500 font-bold">✓ Included</span> : <span className="px-2.5 py-1 rounded-full bg-rose-950 text-rose-300 border border-rose-500 font-bold">✗ Extra Charge</span>}
                            </td>
                          ))}
                        </tr>

                        {/* Row 13: DJ Included */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">DJ Included</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800">
                              {h.djIncluded ? <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500 font-bold">✓ Audio & DJ Stage</span> : <span className="px-2.5 py-1 rounded-full bg-rose-950 text-rose-300 border border-rose-500 font-bold">✗ External Only</span>}
                            </td>
                          ))}
                        </tr>

                        {/* Row 14: Outside Catering Allowed */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Outside Catering Allowed</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800">
                              {h.outsideCateringAllowed ? <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500 font-bold">✓ Permitted</span> : <span className="px-2.5 py-1 rounded-full bg-amber-950 text-amber-300 border border-amber-500 font-bold">In-House Chef Only</span>}
                            </td>
                          ))}
                        </tr>

                        {/* Row 15: Google Rating */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Google Rating</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800 font-bold text-amber-400">
                              {h.googleRating}
                            </td>
                          ))}
                        </tr>

                        {/* Row 16: Venue Score */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Reflect AI Venue Score</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800 font-bold text-indigo-300 text-sm">
                              {h.venueScore}
                            </td>
                          ))}
                        </tr>

                        {/* Row 17: Distance */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Distance</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800 text-slate-300">
                              📍 {h.distance}
                            </td>
                          ))}
                        </tr>

                        {/* Row 18: Availability */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Availability</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800 text-emerald-300 font-medium">
                              📅 {h.availability}
                            </td>
                          ))}
                        </tr>

                        {/* Row 19: Nearest Hotel */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Nearest Hotel</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800 text-slate-300">
                              🏨 {h.nearestHotel}
                            </td>
                          ))}
                        </tr>

                        {/* Row 20: Nearest Metro */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Nearest Metro</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800 text-slate-300">
                              🚆 {h.nearestMetro}
                            </td>
                          ))}
                        </tr>

                        {/* Row 21: Cancellation Policy */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Cancellation Policy</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800 text-slate-300">
                              🔄 {h.cancellationPolicy}
                            </td>
                          ))}
                        </tr>

                        {/* Row 22: Hidden Charges */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Hidden Charges</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800 text-slate-300">
                              💳 {h.hiddenCharges}
                            </td>
                          ))}
                        </tr>

                        {/* Row 23: Action Button */}
                        <tr>
                          <td className="p-3.5 font-bold text-slate-300 sticky left-0 bg-slate-900 z-10">Action</td>
                          {hotelItems.filter(h => selectedHotelIds.includes(h.id)).map(h => (
                            <td key={h.id} className="p-3.5 text-center border-l border-slate-800">
                              <button
                                onClick={() => {
                                  setBookedNotice(`Reflect AI agent reserved "${h.venueName}" (${h.startingPrice})`);
                                  setTimeout(() => setBookedNotice(null), 5000);
                                }}
                                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md active:scale-95 transition-all cursor-pointer"
                              >
                                Reserve Venue ({h.startingPrice})
                              </button>
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </main>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* 🚗 CATEGORY 3: CAR RENTAL NICHE UI UX                         */}
        {/* ------------------------------------------------------------- */}
        {category === 'Cars' && (
          <div className="space-y-8">
            {/* Header Banner */}
            <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-slate-950 text-white border-b border-teal-900/50 px-4 md:px-8 py-8">
              <div className="max-w-[1920px] mx-auto space-y-3">
                <div className="flex items-center space-x-2 text-xs font-semibold text-teal-300">
                  <Car className="w-4 h-4 text-teal-400" />
                  <span>Automotive Fleet & Performance Mobility</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-serif italic text-teal-100">
                  Car Rental Fleet Comparison
                </h1>
                <p className="text-xs md:text-sm text-slate-300 max-w-3xl">
                  Pick-up: <strong>{carLocation || 'Airport Terminal 4'}</strong> • Fleet Type: {carType} • Unlimited Miles Included
                </p>

                {/* Country Intelligence & Vehicle Recommendation Strip */}
                {(() => {
                  const info = getActiveCountryInfo();
                  return (
                    <div className="pt-2 flex items-center flex-wrap gap-2 text-xs border-t border-teal-900/60 mt-3">
                      {renderCountryLocationDropdownButton('', true, false, 'cars-subbar', 'teal')}
                      <span className="px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/40 text-teal-200 font-bold flex items-center space-x-1.5 shadow-sm">
                        <span>{info.flagIcon}</span>
                        <span>Location: {info.country}</span>
                      </span>

                      <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-semibold">
                        Daily Pricing: <strong>{info.currency}</strong>
                      </span>

                      <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300">
                        Popular Regional Fleet: <strong>{info.rentalCarType}</strong>
                      </span>

                      {/* Quick Country Switcher Chips */}
                      <div className="flex items-center space-x-1 ml-auto pt-1 sm:pt-0">
                        <span className="text-[10px] text-slate-400 font-semibold mr-1">Switch Region:</span>
                        {[
                          { name: 'Japan', flag: '🇯🇵', city: 'Tokyo, Japan' },
                          { name: 'India', flag: '🇮🇳', city: 'New Delhi, India' },
                          { name: 'UK', flag: '🇬🇧', city: 'London, UK' },
                          { name: 'France', flag: '🇫🇷', city: 'Paris, France' },
                          { name: 'UAE', flag: '🇦🇪', city: 'Dubai, UAE' },
                          { name: 'USA', flag: '🇺🇸', city: 'New York, USA' }
                        ].map(c => (
                          <button
                            key={c.name}
                            onClick={() => {
                              setToCity(c.city);
                              setHotelLocation(c.city);
                              setCarLocation(c.city);
                              setTrainTo(c.city);
                            }}
                            className={`px-2 py-0.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${info.country.toLowerCase().includes(c.name.toLowerCase())
                                ? 'bg-teal-500 text-slate-950 border-teal-400 shadow-sm'
                                : 'bg-slate-900/80 text-slate-300 border-slate-700 hover:bg-slate-800'
                              }`}
                          >
                            {c.flag} {c.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>

            <main className="w-full max-w-[1920px] mx-auto px-4 md:px-6 space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-5 xl:grid-cols-6 gap-6">

                {/* COMPREHENSIVE CARS LEFT SIDEBAR FILTERS */}
                <div className="lg:col-span-1 space-y-6 bg-white p-5 rounded-3xl border border-slate-200 shadow-sm h-fit text-slate-900 sticky top-24 max-h-[85vh] overflow-y-auto custom-scrollbar">

                  {/* Sidebar Title & Clear All */}
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div>
                      <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-1.5">
                        <Car className="w-4 h-4 text-teal-600" />
                        <span>Filter Vehicles</span>
                      </h3>
                      <p className="text-[10px] text-slate-500">Refine by model, fuel & vehicle category</p>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedCarTypes([]);
                        setSelectedCarModels([]);
                        setSelectedFuelTypes([]);
                        setCarMaxPrice(400);
                        setCarModelSearch('');
                      }}
                      className="text-[11px] font-bold text-teal-600 hover:text-teal-700 underline cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>

                  {/* SECTION 1: PRICE PER DAY */}
                  <div className="space-y-3 border-b border-slate-200 pb-4">
                    <div className="flex justify-between items-center text-xs font-bold text-slate-900">
                      <span>Max Daily Rate</span>
                      <span className="font-mono text-teal-700 text-[11px]">${carMaxPrice} / day</span>
                    </div>

                    <input
                      type="range"
                      min="50"
                      max="400"
                      step="10"
                      value={carMaxPrice}
                      onChange={(e) => setCarMaxPrice(Number(e.target.value))}
                      className="w-full accent-teal-600 cursor-pointer"
                    />

                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>$50</span>
                      <span>$225</span>
                      <span>$400</span>
                    </div>
                  </div>

                  {/* SECTION 2: CAR TYPE (BODY STYLE) */}
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Car Type & Category</div>
                    <div className="space-y-1.5">
                      {[
                        'Compact SUV / Crossover',
                        'Ultra-Luxury Executive Sedan',
                        'Supercar & Sport Coupe',
                        'Electric EV & Hybrid',
                        'Full-size 7-Seater Luxury SUV',
                        'Convertible & Roadster'
                      ].map(ct => (
                        <label key={ct} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1 rounded-lg hover:bg-teal-50/60 transition-colors">
                          <input
                            type="checkbox"
                            checked={selectedCarTypes.includes(ct)}
                            onChange={(e) => {
                              if (e.target.checked) setSelectedCarTypes([...selectedCarTypes, ct]);
                              else setSelectedCarTypes(selectedCarTypes.filter(item => item !== ct));
                            }}
                            className="w-3.5 h-3.5 accent-teal-600 rounded cursor-pointer"
                          />
                          <span className="text-slate-800 font-medium">{ct}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* SECTION 3: CAR MODEL (WITH SEARCH) */}
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Car Model</div>

                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
                      <input
                        type="text"
                        placeholder="Search car model..."
                        value={carModelSearch}
                        onChange={(e) => setCarModelSearch(e.target.value)}
                        className="w-full pl-8 pr-2 py-1 rounded-xl bg-slate-100 border border-slate-200 text-xs focus:outline-none focus:border-teal-500"
                      />
                    </div>

                    <div className="space-y-1 max-h-40 overflow-y-auto custom-scrollbar pt-1">
                      {[
                        'Toyota Crown Hybrid / Camry',
                        'BMW 7-Series / 5-Series',
                        'Mercedes-Benz S-Class / Maybach',
                        'Porsche Taycan Turbo S / 911',
                        'Tesla Model S Plaid / Model X',
                        'Range Rover Executive / Defender',
                        'Aston Martin DB12 / Vantage',
                        'Lamborghini Urus / Huracán',
                        'Nissan Skyline GT-R'
                      ].filter(m => m.toLowerCase().includes(carModelSearch.toLowerCase())).map(cm => (
                        <label key={cm} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1 rounded hover:bg-slate-100">
                          <input
                            type="checkbox"
                            checked={selectedCarModels.includes(cm)}
                            onChange={(e) => {
                              if (e.target.checked) setSelectedCarModels([...selectedCarModels, cm]);
                              else setSelectedCarModels(selectedCarModels.filter(m => m !== cm));
                            }}
                            className="w-3.5 h-3.5 accent-teal-600 rounded cursor-pointer shrink-0"
                          />
                          <span className="text-slate-800 truncate">{cm}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* SECTION 4: FUEL TYPE */}
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Fuel Type</div>
                    {[
                      'Hybrid / Self-Charging Petrol',
                      '100% Electric EV (Zero Emission)',
                      'Premium Petrol / Gasoline',
                      'Diesel Turbo Engine',
                      'Plug-in Hybrid (PHEV)'
                    ].map(ft => (
                      <label key={ft} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1 rounded hover:bg-slate-100">
                        <input
                          type="checkbox"
                          checked={selectedFuelTypes.includes(ft)}
                          onChange={(e) => {
                            if (e.target.checked) setSelectedFuelTypes([...selectedFuelTypes, ft]);
                            else setSelectedFuelTypes(selectedFuelTypes.filter(f => f !== ft));
                          }}
                          className="w-3.5 h-3.5 accent-teal-600 rounded cursor-pointer"
                        />
                        <span className="text-slate-800 font-medium">{ft}</span>
                      </label>
                    ))}
                  </div>

                  {/* SECTION 5: TRANSMISSION & DRIVER OPTIONS */}
                  <div className="space-y-2">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Transmission & Driving</div>
                    {[
                      'Automatic Transmission',
                      'Dual-Clutch Paddle Shift',
                      'Self-Drive Unlimited Km',
                      'Chauffeur-Driven VIP Driver'
                    ].map(opt => (
                      <label key={opt} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1.5 rounded-lg bg-teal-50/60 border border-teal-200">
                        <input
                          type="checkbox"
                          readOnly
                          checked={true}
                          className="w-3.5 h-3.5 accent-teal-600 rounded cursor-pointer"
                        />
                        <span className="text-teal-950 font-bold text-[10px]">🚗 {opt}</span>
                      </label>
                    ))}
                  </div>

                </div>

                {/* RIGHT COLUMN: VEHICLE LISTINGS & RECOMMENDED CAR */}
                <div className="lg:col-span-4 xl:col-span-5 space-y-8">
                  {/* AI Overview Trigger or Preferred Choice Card */}
                  {!enabledAiOverview['Cars'] ? (
                    <div className="rounded-3xl bg-gradient-to-r from-teal-500/10 via-teal-100/40 to-emerald-500/10 border border-teal-300/80 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm hover:border-teal-400 transition-all">
                      <div className="flex items-center space-x-3.5">
                        <div className="p-3 rounded-2xl bg-teal-600 text-white shadow-md shadow-teal-600/20 shrink-0">
                          <Sparkles className="w-5 h-5 animate-pulse" />
                        </div>
                        <div className="space-y-0.5">
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-sm text-slate-900">AI Preferred Choice Overview</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-teal-200/80 text-teal-950 text-[10px] font-extrabold uppercase tracking-wider">Reflect Intelligence</span>
                          </div>
                          <p className="text-xs text-slate-600">Click to evaluate car models, powertrain types (EV/Hybrid), and luggage capacity to generate AI's #1 rental car choice.</p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setLoadingAiOverview('Cars');
                          setTimeout(() => {
                            setEnabledAiOverview(prev => ({ ...prev, Cars: true }));
                            setLoadingAiOverview(null);
                          }, 750);
                        }}
                        disabled={loadingAiOverview === 'Cars'}
                        className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-teal-600 text-white font-extrabold text-xs transition-all active:scale-95 shadow-md shrink-0 flex items-center space-x-2 cursor-pointer disabled:opacity-80"
                      >
                        {loadingAiOverview === 'Cars' ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin text-teal-400" />
                            <span>Analyzing Requirements...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 text-teal-400" />
                            <span>Generate AI Overview</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* #1 Recommended Car Card */}
                      {carItems.filter(i => i.isRecommended).map(item => (
                        <div key={item.id} className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-teal-900/90 via-slate-900 to-teal-950 text-white border-2 border-teal-400 shadow-xl space-y-6 relative transition-all">
                          {/* Hide AI Overview Button */}
                          <button
                            onClick={() => setEnabledAiOverview(prev => ({ ...prev, Cars: false }))}
                            className="absolute top-4 right-4 text-slate-400 hover:text-white p-1.5 rounded-full hover:bg-teal-800/60 transition-all cursor-pointer z-20"
                            title="Hide AI Overview"
                          >
                            <X className="w-4 h-4" />
                          </button>

                          <div className="flex items-center justify-between border-b border-teal-500/30 pb-4 flex-wrap gap-3 pr-8">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 rounded-2xl bg-teal-400 text-slate-950 flex items-center justify-center font-bold shadow-md">
                                <Car className="w-5 h-5" />
                              </div>
                              <div>
                                <h2 className="text-base font-bold text-teal-200 uppercase tracking-wider">#1 AI Top Recommended Vehicle</h2>
                                <p className="text-xs text-slate-300">{item.type} • {item.counter}</p>
                              </div>
                            </div>

                            <div className="flex items-center space-x-3">
                              <span className="px-3 py-1 rounded-full bg-teal-400/20 border border-teal-400/40 text-teal-300 font-bold text-xs">
                                {item.score} Match Score
                              </span>
                              <span className="text-2xl font-mono font-bold text-teal-300">{item.price}</span>
                            </div>
                          </div>

                          {/* Vehicle Performance Specifications */}
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-950/70 border border-teal-500/30 text-xs text-center">
                            <div>
                              <div className="text-[10px] text-slate-400">Model Name</div>
                              <div className="font-bold text-white text-sm">{item.title}</div>
                            </div>
                            <div>
                              <div className="text-[10px] text-slate-400">Powertrain</div>
                              <div className="font-bold text-teal-300 text-sm">{item.engine}</div>
                            </div>
                            <div>
                              <div className="text-[10px] text-slate-400">Seating & Doors</div>
                              <div className="font-bold text-white text-sm">{item.passengers}</div>
                            </div>
                            <div>
                              <div className="text-[10px] text-slate-400">Transmission</div>
                              <div className="font-bold text-teal-300 text-sm">{item.transmission}</div>
                            </div>
                          </div>

                          {/* Features & Rationale */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                            <div className="space-y-2">
                              <div className="text-[11px] uppercase tracking-wider text-teal-300 font-bold">Included Vehicle Features</div>
                              <div className="flex flex-wrap gap-2">
                                {item.features.map((feat, i) => (
                                  <span key={i} className="px-2.5 py-1 rounded-lg bg-teal-950 border border-teal-500/30 text-teal-200">
                                    {feat}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="space-y-1">
                              <div className="text-[11px] uppercase tracking-wider text-amber-300 font-bold">Why AI Recommended</div>
                              <p className="p-3 rounded-xl bg-slate-950/80 border border-teal-500/30 text-slate-300 italic">
                                "{item.rationale}"
                              </p>
                            </div>
                          </div>

                          <div className="flex justify-end pt-2">
                            <button
                              onClick={() => {
                                setBookedNotice(`Reflect AI agent reserved car "${item.title}" (${item.price})`);
                                setTimeout(() => setBookedNotice(null), 5000);
                              }}
                              className="px-6 py-3 rounded-2xl bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold text-xs shadow-lg active:scale-95 transition-all cursor-pointer flex items-center space-x-2"
                            >
                              <Check className="w-4 h-4" />
                              <span>Reserve Vehicle ({item.price})</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </>
                  )}

                  {/* All Vehicle Fleet Comparison - SQUARE GRID SHOWCASE */}
                  <div className="space-y-5">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                      <h3 className="font-bold text-base text-slate-900 flex items-center space-x-2">
                        <span>All Evaluated Fleet Vehicles ({carItems.length})</span>
                        <span className="text-xs text-slate-500 font-normal hidden sm:inline">• Curated vehicle rental selection</span>
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-6">
                      {carItems.map(item => (
                        <div
                          key={item.id}
                          className="rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
                        >
                          <div className="space-y-3.5">
                            {/* Photo Header (Aspect Square Container) */}
                            <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                              <img
                                src={item.image || 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80'}
                                alt={item.title}
                                className="w-full h-full object-cover group-hover:scale-108 transition-all duration-500"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />

                              {/* Badge Tag */}
                              <span className={`absolute top-3 left-3 text-[10px] font-extrabold px-2.5 py-1 rounded-full backdrop-blur-md border shadow-sm ${item.badgeBg}`}>
                                {item.tag}
                              </span>

                              {/* Match Score Badge */}
                              <span className="absolute top-3 right-3 text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-slate-950/80 backdrop-blur-md text-teal-400 border border-teal-400/40 shadow-sm">
                                Match {item.score}
                              </span>

                              {/* Price Tag Overlay */}
                              <div className="absolute bottom-3 right-3 px-3 py-1 rounded-xl bg-slate-950/90 backdrop-blur-md text-amber-400 font-mono font-bold text-xs border border-amber-400/40 shadow-sm">
                                {item.price}
                              </div>

                              {/* Category Type */}
                              <div className="absolute bottom-3 left-3 text-[11px] font-semibold text-teal-200 bg-black/60 backdrop-blur-md px-2.5 py-0.5 rounded-lg border border-white/10">
                                {item.type}
                              </div>
                            </div>

                            {/* Content */}
                            <div className="p-5 space-y-3">
                              <div>
                                <h4 className="font-bold text-base text-slate-900 line-clamp-1 group-hover:text-teal-700 transition-colors">
                                  {item.title}
                                </h4>
                                <p className="text-slate-500 text-xs font-mono line-clamp-1 mt-0.5">{item.model}</p>
                              </div>

                              {/* Specs Bar */}
                              <div className="grid grid-cols-2 gap-1.5 text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                                <div className="truncate">⚙️ {item.transmission}</div>
                                <div className="truncate">👥 {item.passengers}</div>
                                <div className="col-span-2 truncate font-medium text-teal-900">⛽ {item.engine}</div>
                              </div>

                              {/* Counter Location */}
                              <p className="text-[10px] text-slate-500 font-medium line-clamp-1">
                                {item.counter}
                              </p>

                              {/* Feature Chips */}
                              <div className="flex flex-wrap gap-1">
                                {item.features.slice(0, 3).map((feat, i) => (
                                  <span key={i} className="px-2 py-0.5 rounded bg-teal-50 text-teal-950 text-[10px] font-medium border border-teal-200/60">
                                    {feat}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* CTA Button */}
                          <div className="p-5 pt-0">
                            <button
                              onClick={() => {
                                setBookedNotice(`Reflect AI agent booked car "${item.title}" (${item.price})`);
                                setTimeout(() => setBookedNotice(null), 5000);
                              }}
                              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-teal-600 text-white font-bold text-xs transition-all active:scale-95 shadow-md cursor-pointer flex items-center justify-center space-x-1.5"
                            >
                              <span>Reserve Vehicle ({item.price})</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </main>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* 🚆 CATEGORY 4: TRAINS NICHE UI UX                             */}
        {/* ------------------------------------------------------------- */}
        {category === 'Trains' && (
          <div className="space-y-8">
            {/* Header Banner */}
            <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-slate-950 text-white border-b border-rose-900/50 px-4 md:px-8 py-8">
              <div className="max-w-[1920px] mx-auto space-y-3">
                <div className="flex items-center space-x-2 text-xs font-semibold text-rose-300">
                  <Train className="w-4 h-4 text-rose-400" />
                  <span>High-Speed Railway & Scenic Express Journeys</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-serif italic text-rose-100">
                  Bullet Train & Rail Ticket Comparison
                </h1>
                <p className="text-xs md:text-sm text-slate-300 max-w-3xl">
                  Route: <strong>{trainFrom || 'Tokyo Station'} → {trainTo || 'Kyoto Station'}</strong> • {trainClass} • JR Pass Eligible
                </p>

                {/* Country Intelligence & Rail Network Strip */}
                {(() => {
                  const info = getActiveCountryInfo();
                  return (
                    <div className="pt-2 flex items-center flex-wrap gap-2 text-xs border-t border-rose-900/60 mt-3">
                      {renderCountryLocationDropdownButton('', true, false, 'trains-subbar', 'rose')}
                      <span className="px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-200 font-bold flex items-center space-x-1.5 shadow-sm">
                        <span>{info.flagIcon}</span>
                        <span>Railway Region: {info.country}</span>
                      </span>

                      <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 font-semibold">
                        Currency: <strong>{info.currency}</strong>
                      </span>

                      <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300">
                        Rail Network: <strong>{info.trainNetwork}</strong>
                      </span>

                      {/* Quick Country Switcher Chips */}
                      <div className="flex items-center space-x-1 ml-auto pt-1 sm:pt-0">
                        <span className="text-[10px] text-slate-400 font-semibold mr-1">Switch Rail Region:</span>
                        {[
                          { name: 'Japan', flag: '🇯🇵', city: 'Tokyo, Japan' },
                          { name: 'India', flag: '🇮🇳', city: 'New Delhi, India' },
                          { name: 'UK', flag: '🇬🇧', city: 'London, UK' },
                          { name: 'France', flag: '🇫🇷', city: 'Paris, France' },
                          { name: 'UAE', flag: '🇦🇪', city: 'Dubai, UAE' },
                          { name: 'USA', flag: '🇺🇸', city: 'New York, USA' }
                        ].map(c => (
                          <button
                            key={c.name}
                            onClick={() => {
                              setToCity(c.city);
                              setHotelLocation(c.city);
                              setCarLocation(c.city);
                              setTrainTo(c.city);
                            }}
                            className={`px-2 py-0.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${info.country.toLowerCase().includes(c.name.toLowerCase())
                                ? 'bg-rose-500 text-white border-rose-400 shadow-sm'
                                : 'bg-slate-900/80 text-slate-300 border-slate-700 hover:bg-slate-800'
                              }`}
                          >
                            {c.flag} {c.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>

            <main className="w-full max-w-[1920px] mx-auto px-4 md:px-6 space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-5 xl:grid-cols-6 gap-6">

                {/* COMPREHENSIVE TRAINS LEFT SIDEBAR FILTERS */}
                <div className="lg:col-span-1 space-y-6 bg-white p-5 rounded-3xl border border-slate-200 shadow-sm h-fit text-slate-900 sticky top-24 max-h-[85vh] overflow-y-auto custom-scrollbar">

                  {/* Sidebar Title & Clear All */}
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div>
                      <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-1.5">
                        <Train className="w-4 h-4 text-rose-600" />
                        <span>Filter Rail Tickets</span>
                      </h3>
                      <p className="text-[10px] text-slate-500">Refine by class, quota, timings & train type</p>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedTrainTicketTypes([]);
                        setSelectedTrainClasses([]);
                        setSelectedTrainQuotas([]);
                        setSelectedTrainDepTimes([]);
                        setSelectedTrainArrTimes([]);
                        setSelectedTrainTypes([]);
                        setTrainMaxPrice(250);
                      }}
                      className="text-[11px] font-bold text-rose-600 hover:text-rose-700 underline cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>

                  {/* SECTION 1: PRICE RANGE SLIDER */}
                  <div className="space-y-3 border-b border-slate-200 pb-4">
                    <div className="flex justify-between items-center text-xs font-bold text-slate-900">
                      <span>Max Ticket Price</span>
                      <span className="font-mono text-rose-700 text-[11px]">${trainMaxPrice} / seat</span>
                    </div>

                    <input
                      type="range"
                      min="20"
                      max="250"
                      step="5"
                      value={trainMaxPrice}
                      onChange={(e) => setTrainMaxPrice(Number(e.target.value))}
                      className="w-full accent-rose-600 cursor-pointer"
                    />

                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>$20</span>
                      <span>$135</span>
                      <span>$250</span>
                    </div>
                  </div>

                  {/* SECTION 2: TICKET TYPE */}
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Ticket Type</div>
                    <div className="space-y-1.5">
                      {[
                        'Standard E-Ticket',
                        'Flexi Refundable Ticket',
                        'Tatkal Instant Confirmation',
                        'Tourist Pass / JR Pass Eligible',
                        'Senior Citizen Concession'
                      ].map(tt => (
                        <label key={tt} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1 rounded-lg hover:bg-rose-50/60 transition-colors">
                          <input
                            type="checkbox"
                            checked={selectedTrainTicketTypes.includes(tt)}
                            onChange={(e) => {
                              if (e.target.checked) setSelectedTrainTicketTypes([...selectedTrainTicketTypes, tt]);
                              else setSelectedTrainTicketTypes(selectedTrainTicketTypes.filter(item => item !== tt));
                            }}
                            className="w-3.5 h-3.5 accent-rose-600 rounded cursor-pointer"
                          />
                          <span className="text-slate-800 font-medium">{tt}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* SECTION 3: JOURNEY CLASS */}
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Journey Class</div>
                    <div className="space-y-1.5">
                      {[
                        'First Class AC (1A) / Gran Class',
                        'AC 2-Tier (2A) / Executive Chair',
                        'AC 3-Tier (3A) / Standard Chair (CC)',
                        'Sleeper Class (SL)',
                        'Private Single Cabin (Overnight)'
                      ].map(jc => (
                        <label key={jc} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1 rounded-lg hover:bg-rose-50/60 transition-colors">
                          <input
                            type="checkbox"
                            checked={selectedTrainClasses.includes(jc)}
                            onChange={(e) => {
                              if (e.target.checked) setSelectedTrainClasses([...selectedTrainClasses, jc]);
                              else setSelectedTrainClasses(selectedTrainClasses.filter(item => item !== jc));
                            }}
                            className="w-3.5 h-3.5 accent-rose-600 rounded cursor-pointer"
                          />
                          <span className="text-slate-800 font-medium">{jc}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* SECTION 4: BOOKING QUOTA */}
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Booking Quota</div>
                    <div className="space-y-1.5">
                      {[
                        'General Quota (GN)',
                        'Tatkal Quota (TQ)',
                        'Premium Tatkal (PT)',
                        'Ladies Quota (LD)',
                        'Foreign Tourist Quota (FT)',
                        'Senior Citizen / Lower Berth'
                      ].map(q => (
                        <label key={q} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1 rounded-lg hover:bg-rose-50/60 transition-colors">
                          <input
                            type="checkbox"
                            checked={selectedTrainQuotas.includes(q)}
                            onChange={(e) => {
                              if (e.target.checked) setSelectedTrainQuotas([...selectedTrainQuotas, q]);
                              else setSelectedTrainQuotas(selectedTrainQuotas.filter(item => item !== q));
                            }}
                            className="w-3.5 h-3.5 accent-rose-600 rounded cursor-pointer"
                          />
                          <span className="text-slate-800 font-medium">{q}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* SECTION 5: DEPARTURE TIMING */}
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Departure Timing</div>
                    {[
                      { label: 'Early Morning (00:00 - 06:00)', icon: '🌅' },
                      { label: 'Morning (06:00 - 12:00)', icon: '☀️' },
                      { label: 'Afternoon (12:00 - 18:00)', icon: '🌤️' },
                      { label: 'Evening / Night (18:00 - 24:00)', icon: '🌙' }
                    ].map(dt => (
                      <label key={dt.label} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1 rounded hover:bg-slate-100">
                        <input
                          type="checkbox"
                          checked={selectedTrainDepTimes.includes(dt.label)}
                          onChange={(e) => {
                            if (e.target.checked) setSelectedTrainDepTimes([...selectedTrainDepTimes, dt.label]);
                            else setSelectedTrainDepTimes(selectedTrainDepTimes.filter(t => t !== dt.label));
                          }}
                          className="w-3.5 h-3.5 accent-rose-600 rounded cursor-pointer"
                        />
                        <span className="text-slate-800 font-medium">{dt.icon} {dt.label}</span>
                      </label>
                    ))}
                  </div>

                  {/* SECTION 6: ARRIVAL TIMING */}
                  <div className="space-y-2 border-b border-slate-200 pb-4">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Arrival Timing</div>
                    {[
                      { label: 'Early Morning (00:00 - 06:00)', icon: '🌅' },
                      { label: 'Morning (06:00 - 12:00)', icon: '☀️' },
                      { label: 'Afternoon (12:00 - 18:00)', icon: '🌤️' },
                      { label: 'Evening / Night (18:00 - 24:00)', icon: '🌙' }
                    ].map(at => (
                      <label key={at.label} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1 rounded hover:bg-slate-100">
                        <input
                          type="checkbox"
                          checked={selectedTrainArrTimes.includes(at.label)}
                          onChange={(e) => {
                            if (e.target.checked) setSelectedTrainArrTimes([...selectedTrainArrTimes, at.label]);
                            else setSelectedTrainArrTimes(selectedTrainArrTimes.filter(t => t !== at.label));
                          }}
                          className="w-3.5 h-3.5 accent-rose-600 rounded cursor-pointer"
                        />
                        <span className="text-slate-800 font-medium">{at.icon} {at.label}</span>
                      </label>
                    ))}
                  </div>

                  {/* SECTION 7: TRAIN TYPE & NETWORK */}
                  <div className="space-y-2">
                    <div className="font-bold text-xs text-slate-900 uppercase tracking-wider text-[10px]">Train Type & Express Network</div>
                    {[
                      'Shinkansen Bullet Train (300 km/h)',
                      'Vande Bharat Express Superfast',
                      'Eurostar / TGV High-Speed',
                      'Overnight Sleeper Express',
                      'Maharajas Express Luxury Train'
                    ].map(type => (
                      <label key={type} className="flex items-center space-x-2 cursor-pointer text-[11px] p-1 rounded hover:bg-slate-100">
                        <input
                          type="checkbox"
                          checked={selectedTrainTypes.includes(type)}
                          onChange={(e) => {
                            if (e.target.checked) setSelectedTrainTypes([...selectedTrainTypes, type]);
                            else setSelectedTrainTypes(selectedTrainTypes.filter(t => t !== type));
                          }}
                          className="w-3.5 h-3.5 accent-rose-600 rounded cursor-pointer"
                        />
                        <span className="text-slate-800 font-medium">{type}</span>
                      </label>
                    ))}
                  </div>

                </div>

                {/* RIGHT COLUMN: TRAIN LISTINGS & RECOMMENDED ROUTE */}
                <div className="lg:col-span-4 xl:col-span-5 space-y-8">
                  {/* AI Overview Trigger or Preferred Choice Card */}
                  {!enabledAiOverview['Trains'] ? (
                    <div className="rounded-3xl bg-gradient-to-r from-rose-500/10 via-rose-100/40 to-pink-500/10 border border-rose-300/80 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm hover:border-rose-400 transition-all">
                      <div className="flex items-center space-x-3.5">
                        <div className="p-3 rounded-2xl bg-rose-600 text-white shadow-md shadow-rose-600/20 shrink-0">
                          <Sparkles className="w-5 h-5 animate-pulse" />
                        </div>
                        <div className="space-y-0.5">
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-sm text-slate-900">AI Preferred Choice Overview</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-rose-200/80 text-rose-950 text-[10px] font-extrabold uppercase tracking-wider">Reflect Intelligence</span>
                          </div>
                          <p className="text-xs text-slate-600">Click to evaluate train speed, journey class (Gran Class/1A), and quotas to generate AI's #1 rail route recommendation.</p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setLoadingAiOverview('Trains');
                          setTimeout(() => {
                            setEnabledAiOverview(prev => ({ ...prev, Trains: true }));
                            setLoadingAiOverview(null);
                          }, 750);
                        }}
                        disabled={loadingAiOverview === 'Trains'}
                        className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-rose-600 text-white font-extrabold text-xs transition-all active:scale-95 shadow-md shrink-0 flex items-center space-x-2 cursor-pointer disabled:opacity-80"
                      >
                        {loadingAiOverview === 'Trains' ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin text-rose-400" />
                            <span>Analyzing Requirements...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 text-rose-400" />
                            <span>Generate AI Overview</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* #1 Recommended Train Card */}
                      {trainItems.filter(i => i.isRecommended).map(item => (
                        <div key={item.id} className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-rose-900/90 via-slate-900 to-rose-950 text-white border-2 border-rose-400 shadow-xl space-y-6 relative transition-all">
                          {/* Hide AI Overview Button */}
                          <button
                            onClick={() => setEnabledAiOverview(prev => ({ ...prev, Trains: false }))}
                            className="absolute top-4 right-4 text-slate-400 hover:text-white p-1.5 rounded-full hover:bg-rose-800/60 transition-all cursor-pointer z-20"
                            title="Hide AI Overview"
                          >
                            <X className="w-4 h-4" />
                          </button>

                          <div className="flex items-center justify-between border-b border-rose-500/30 pb-4 flex-wrap gap-3 pr-8">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 rounded-2xl bg-rose-500 text-white flex items-center justify-center font-bold shadow-md">
                                <Train className="w-5 h-5" />
                              </div>
                              <div>
                                <h2 className="text-base font-bold text-rose-200 uppercase tracking-wider">#1 AI Top Recommended Train</h2>
                                <p className="text-xs text-slate-300">{item.operator} • {item.speed}</p>
                              </div>
                            </div>

                            <div className="flex items-center space-x-3">
                              <span className="px-3 py-1 rounded-full bg-rose-400/20 border border-rose-400/40 text-rose-300 font-bold text-xs">
                                {item.score} Match Score
                              </span>
                              <span className="text-2xl font-mono font-bold text-amber-300">{item.price}</span>
                            </div>
                          </div>

                          <div className="space-y-3 text-xs">
                            <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                            <p className="text-rose-300 font-semibold">{item.route}</p>
                            <div className="p-3 rounded-xl bg-slate-950 border border-rose-500/30 text-slate-200 font-bold">
                              {item.carClass} • {item.departTime} → {item.arrivalTime}
                            </div>

                            <div className="grid grid-cols-2 gap-2 pt-2">
                              {item.highlights.map((hl, i) => (
                                <div key={i} className="p-2 rounded-lg bg-rose-950/60 border border-rose-500/30 text-rose-200">
                                  {hl}
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="flex justify-end pt-2">
                            <button
                              onClick={() => {
                                setBookedNotice(`Reflect AI agent issued ticket for "${item.title}" (${item.price})`);
                                setTimeout(() => setBookedNotice(null), 5000);
                              }}
                              className="px-6 py-3.5 rounded-2xl bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs sm:text-sm shadow-xl active:scale-95 transition-all flex items-center space-x-2.5 cursor-pointer"
                            >
                              <CheckCircle2 className="w-5 h-5" />
                              <span>Issue Rail Ticket ({item.price})</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </>
                  )}

                  {/* All Train Cards */}
                  <div className="space-y-4">
                    <h3 className="font-bold text-base text-slate-900 flex items-center space-x-2">
                      <span>All Evaluated Rail Express Routes ({trainItems.length})</span>
                      <span className="text-xs text-slate-500 font-normal">• Side-by-side railway comparison</span>
                    </h3>

                    {trainItems.map(item => (
                      <div key={item.id} className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="space-y-3 flex-1 w-full text-xs">
                          <div className="flex items-center space-x-2">
                            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${item.badgeBg}`}>
                              {item.tag}
                            </span>
                            <span className="text-xs font-mono font-bold text-slate-500">Match {item.score}</span>
                            <span className="text-xs text-rose-700 font-bold">• {item.speed}</span>
                          </div>

                          <div>
                            <h4 className="font-bold text-lg text-slate-900">{item.title}</h4>
                            <p className="text-slate-600">{item.route}</p>
                            <p className="text-rose-800 font-semibold mt-1">{item.carClass}</p>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {item.highlights.map((hl, i) => (
                              <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px]">
                                {hl}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="text-right shrink-0 flex flex-col items-end space-y-2">
                          <div className="text-2xl font-mono font-bold text-slate-900">{item.price}</div>
                          <button
                            onClick={() => {
                              setBookedNotice(`Reflect AI agent issued ticket for "${item.title}" (${item.price})`);
                              setTimeout(() => setBookedNotice(null), 5000);
                            }}
                            className="px-6 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 font-bold text-xs transition-all active:scale-95 shadow-md cursor-pointer"
                          >
                            Reserve Seat
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </main>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* 🎟️ CATEGORY 5: TOURS & ATTRACTIONS NICHE UI UX               */}
        {/* ------------------------------------------------------------- */}
        {category === 'Tours & Attractions' && (
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-slate-950 text-white border-b border-amber-900/50 px-4 md:px-8 py-8">
              <div className="max-w-[1920px] mx-auto space-y-3">
                <div className="flex items-center space-x-2 text-xs font-semibold text-amber-300">
                  <Compass className="w-4 h-4 text-amber-400" />
                  <span>Experience Search & Activity Discovery</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-serif italic text-white">
                  Tours & Attractions
                </h1>
                <p className="text-xs md:text-sm text-amber-200/80 max-w-3xl">
                  Destination: <strong>{tourDestination || 'All Destinations'}</strong> • Category: {tourCategory} • Date: {tourDate}
                </p>
                <div className="pt-2 flex items-center flex-wrap gap-2 text-xs border-t border-amber-900/60 mt-3 relative">
                  {renderCountryLocationDropdownButton('', true, false, 'tours-subbar', 'amber')}
                  <div className="relative">
                    <button
                      onClick={() => {
                        const nextState = activeLocationTarget === 'tour' ? null : 'tour';
                        closeAllDropdowns();
                        setActiveLocationTarget(nextState);
                      }}
                      className="px-3 py-1 rounded-full bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 font-bold flex items-center space-x-1.5 cursor-pointer transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      <span>{tourDestination || 'Select Destination'}</span>
                      <ChevronDown className="w-3 h-3 opacity-60 ml-0.5" />
                    </button>

                    {activeLocationTarget === 'tour' && renderLocationPickerPopover(tourDestination, (val) => setTourDestination(val), "Select Tour Destination", 'amber')}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 font-semibold flex items-center space-x-1">
                    <Ticket className="w-3 h-3 text-amber-400" />
                    <span>Category: <strong>{tourCategory}</strong></span>
                  </span>
                  {TOUR_CATEGORIES.map(t => (
                    <button
                      key={t.name}
                      onClick={() => setTourCategory(t.name)}
                      className={`px-2.5 py-1 rounded-full border transition-all cursor-pointer flex items-center space-x-1 ${tourCategory === t.name
                          ? 'bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-md'
                          : 'bg-white/10 hover:bg-white/20 border-white/20 text-white/80 hover:text-white'
                        }`}
                    >
                      <span>{t.icon}</span>
                      <span>{t.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <main className="max-w-[1920px] mx-auto px-4 md:px-8 flex flex-col md:flex-row gap-6">
              {/* Left Sidebar Filter */}
              <aside className="hidden md:block w-72 lg:w-80 shrink-0 space-y-5">
                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-5 text-xs sticky top-24 max-h-[85vh] overflow-y-auto scrollbar-thin">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-2">
                      <Filter className="w-4 h-4 text-amber-600" />
                      <span>Tour Filters</span>
                    </h3>
                    <button
                      onClick={() => {
                        setSelectedTourCategories([]);
                        setSelectedTourDurations([]);
                        setSelectedTourTimes([]);
                        setTourMinPrice(117);
                        setTourMaxPrice(1547210);
                      }}
                      className="text-[11px] text-amber-700 hover:underline font-semibold cursor-pointer"
                    >
                      Reset All
                    </button>
                  </div>

                  {/* 1. Price Range */}
                  <div className="space-y-3 pb-5 border-b border-slate-100">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-slate-800">Price</h4>
                    </div>
                    {/* Min / Max Input Fields */}
                    <div className="flex items-center gap-2">
                      <div className="flex-1">
                        <label className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Min</label>
                        <div className="flex items-center mt-0.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50">
                          <span className="text-[11px] text-slate-400 mr-1">₹</span>
                          <input
                            type="number"
                            min={117}
                            max={tourMaxPrice - 100}
                            step={100}
                            value={tourMinPrice}
                            onChange={e => {
                              const v = Math.max(117, Math.min(Number(e.target.value), tourMaxPrice - 100));
                              setTourMinPrice(v);
                            }}
                            className="w-full bg-transparent border-none outline-none text-xs font-mono font-bold text-slate-800"
                          />
                        </div>
                      </div>
                      <span className="text-slate-300 mt-4 font-bold">—</span>
                      <div className="flex-1">
                        <label className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Max</label>
                        <div className="flex items-center mt-0.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50">
                          <span className="text-[11px] text-slate-400 mr-1">₹</span>
                          <input
                            type="number"
                            min={tourMinPrice + 100}
                            max={1547210}
                            step={1000}
                            value={tourMaxPrice}
                            onChange={e => {
                              const v = Math.min(1547210, Math.max(Number(e.target.value), tourMinPrice + 100));
                              setTourMaxPrice(v);
                            }}
                            className="w-full bg-transparent border-none outline-none text-xs font-mono font-bold text-slate-800"
                          />
                        </div>
                      </div>
                    </div>
                    {/* Dual Range Slider */}
                    <div className="relative h-6 flex items-center">
                      <div className="absolute inset-x-0 h-1.5 rounded-full bg-slate-200" />
                      <div
                        className="absolute h-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500"
                        style={{
                          left: `${((tourMinPrice - 117) / (1547210 - 117)) * 100}%`,
                          right: `${100 - ((tourMaxPrice - 117) / (1547210 - 117)) * 100}%`,
                        }}
                      />
                      <input
                        type="range"
                        min={117}
                        max={1547210}
                        step={1000}
                        value={tourMinPrice}
                        onChange={e => {
                          const v = Math.min(Number(e.target.value), tourMaxPrice - 100);
                          setTourMinPrice(v);
                        }}
                        className="absolute inset-x-0 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-amber-500 [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:z-10"
                      />
                      <input
                        type="range"
                        min={117}
                        max={1547210}
                        step={1000}
                        value={tourMaxPrice}
                        onChange={e => {
                          const v = Math.max(Number(e.target.value), tourMinPrice + 100);
                          setTourMaxPrice(v);
                        }}
                        className="absolute inset-x-0 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-amber-500 [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:z-20"
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400">
                      <span>₹117</span>
                      <span>₹7,50,000</span>
                      <span>₹15,47,210</span>
                    </div>
                  </div>

                  {/* 2. Categories */}
                  <div className="space-y-4 pb-4 border-b border-slate-100">
                    <h4 className="font-bold text-slate-800 text-xs tracking-wide uppercase">Categories</h4>
                    {[
                      {
                        group: 'Attraction Tickets',
                        items: ['Natural Attractions', 'VR & Tech Experiences', 'Aquariums', 'Zoos & Wildlife Parks', 'Theme Parks', 'Observation Decks', 'Museums & Galleries', 'Entertainment', 'Parks', 'City Cards', 'Religious Sites', 'Monuments & Landmarks', 'Immersive Experiences', 'Photography Services']
                      },
                      {
                        group: 'Tours',
                        items: ['Sightseeing Cruises', 'Food Tours', 'Nature Tours', 'Museums & Galleries', 'Parks', 'Guided Tours', 'Hop-on Hop-off Tours', 'City Tours', 'Private Tours', 'Day Trips', 'Boat Tours', 'Religion and Culture', 'Landmarks', 'Architecture Tours', 'Cultural Tours', 'Historical Tours', 'Photography Tours', 'Movie Tours', 'Nature Walks', 'Bike Tours', 'Self-guided Tours', 'Walking Tours']
                      },
                      {
                        group: 'Adventure',
                        items: ['Paragliding', 'Snow-based', 'Indoor Adventure', 'Outdoor Adventure']
                      },
                      {
                        group: 'Water Activities',
                        items: ['Boat Tours', 'Cruises']
                      },
                      {
                        group: 'Cruises',
                        items: ['Dinner Cruises', 'Sightseeing Cruises', 'Canal Cruises', 'Day Cruises', 'Night Cruises', 'Sunset Cruises']
                      },
                      {
                        group: 'Nature & Wildlife',
                        items: ['Nature Tours', 'Natural Attractions', 'Nature Parks', 'Safaris', 'Wildlife Watching', 'Nature Walks']
                      },
                      {
                        group: 'Entertainment & Shows',
                        items: ['Comedy Shows', 'Family-friendly Shows', 'Fireworks Shows', 'Light & Sound Shows', 'Musicals', 'Theater Shows', 'Traditional Shows', 'Street Performances', 'Concerts', 'Pubs & Bars', 'Entertainment', 'Immersive Experiences']
                      },
                      {
                        group: 'Transportation',
                        items: ['Airport Transfers', 'Shared Transfers', 'Private Transfers', 'Attraction Transfers', 'Hotel Transfers', 'Port Transfers', 'Vehicle Rentals']
                      },
                      {
                        group: 'Food & Drink',
                        items: ['Cooking Classes', 'Street Food Tours', 'Wine Tastings', 'Beer & Brewery Tours', 'Pubs & Bars', 'Dining Experiences', 'Food Tours', 'Local Cuisine']
                      },
                      {
                        group: 'Aerial Sightseeing',
                        items: ['Helicopter Tours']
                      },
                      {
                        group: 'Travel Services',
                        items: ['Wi-Fi', 'Local SIM + eSIM', 'Airport Services', 'Vehicle Rentals', 'Photography Services', 'Wellness']
                      }
                    ].map(cat => (
                      <div key={cat.group} className="space-y-1.5 pl-1">
                        <h5 className="font-bold text-amber-900 text-[11px] flex items-center justify-between">
                          <span>{cat.group}</span>
                          <span className="text-[10px] font-normal text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded-full">{cat.items.length}</span>
                        </h5>
                        <div className="space-y-1 pl-1 border-l-2 border-amber-100">
                          {cat.items.map(item => (
                            <label key={`${cat.group}-${item}`} className="flex items-center space-x-2 cursor-pointer py-0.5 hover:text-amber-700">
                              <input
                                type="checkbox"
                                checked={selectedTourCategories.includes(item)}
                                onChange={() => setSelectedTourCategories(prev =>
                                  prev.includes(item) ? prev.filter(x => x !== item) : [...prev, item]
                                )}
                                className="accent-amber-600 rounded"
                              />
                              <span className="text-slate-700 text-[11px] leading-tight">{item}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* 3. Duration */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Duration</h4>
                    {[
                      '0-3 hours',
                      '3-5 hours',
                      '5-7 hours',
                      'Full Day (7+ hours)',
                      '2 Days',
                      '2+ Days'
                    ].map(d => (
                      <label key={d} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedTourDurations.includes(d)}
                          onChange={() => setSelectedTourDurations(prev =>
                            prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d]
                          )}
                          className="accent-amber-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px]">{d}</span>
                      </label>
                    ))}
                  </div>

                  {/* 4. Time */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-slate-800">Time</h4>
                    {[
                      'Morning (6 AM-12 PM)',
                      'Afternoon (12 PM-5 PM)',
                      'Evening (5 PM-12 AM)',
                      'Overnight (12 AM - 6 AM)'
                    ].map(t => (
                      <label key={t} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedTourTimes.includes(t)}
                          onChange={() => setSelectedTourTimes(prev =>
                            prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]
                          )}
                          className="accent-amber-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px]">{t}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </aside>

              {/* Bento Grid Results */}
              <div className="flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* AI Overview Trigger or Preferred Choice Card */}
                  {!enabledAiOverview['Tours'] ? (
                    <div className="md:col-span-2 rounded-3xl bg-gradient-to-r from-amber-500/10 via-amber-100/40 to-orange-500/10 border border-amber-300/80 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm hover:border-amber-400 transition-all">
                      <div className="flex items-center space-x-3.5">
                        <div className="p-3 rounded-2xl bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 shrink-0">
                          <Sparkles className="w-5 h-5 animate-pulse" />
                        </div>
                        <div className="space-y-0.5">
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-sm text-slate-900">AI Preferred Choice Overview</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-amber-200/80 text-amber-950 text-[10px] font-extrabold uppercase tracking-wider">Reflect Intelligence</span>
                          </div>
                          <p className="text-xs text-slate-600">Click to analyze your location, budget, and time slots to generate AI's #1 recommended experience.</p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setLoadingAiOverview('Tours');
                          setTimeout(() => {
                            setEnabledAiOverview(prev => ({ ...prev, Tours: true }));
                            setLoadingAiOverview(null);
                          }, 750);
                        }}
                        disabled={loadingAiOverview === 'Tours'}
                        className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-amber-600 text-white font-extrabold text-xs transition-all active:scale-95 shadow-md shrink-0 flex items-center space-x-2 cursor-pointer disabled:opacity-80"
                      >
                        {loadingAiOverview === 'Tours' ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
                            <span>Analyzing Requirements...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 text-amber-400" />
                            <span>Generate AI Overview</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <div className="md:col-span-2 rounded-3xl bg-amber-50/50 border border-amber-200/80 p-6 space-y-5 shadow-sm relative transition-all">
                      {/* Hide AI Overview Button */}
                      <button
                        onClick={() => setEnabledAiOverview(prev => ({ ...prev, Tours: false }))}
                        className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-amber-100/60 transition-all cursor-pointer z-20"
                        title="Hide AI Overview"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      {/* Top Bar */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-amber-200/60 pr-8">
                        <div className="flex items-center space-x-3">
                          <span className="p-2 rounded-xl bg-amber-500 text-slate-950 shadow-sm">
                            <Sparkles className="w-5 h-5" />
                          </span>
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-xs tracking-wider uppercase text-amber-900">#1 AI TOP RECOMMENDED EXPERIENCE</span>
                              <span className="px-2 py-0.5 rounded-full bg-amber-200/60 text-amber-900 text-[10px] font-bold">⭐ 4.9 (482 reviews)</span>
                            </div>
                            <p className="text-xs text-slate-500 font-medium">Tokyo Skytree & TeamLab Planets Skip-the-Line Priority Pass</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 shrink-0">
                          <span className="px-3 py-1 rounded-xl bg-amber-100 text-amber-900 text-xs font-semibold flex items-center space-x-1 border border-amber-200">
                            <Check className="w-3.5 h-3.5" />
                            <span>Compare</span>
                          </span>
                          <span className="px-3 py-1 rounded-xl bg-amber-200 text-amber-950 font-extrabold text-xs">98% Match Score</span>
                          <div className="text-right pl-2">
                            <span className="text-2xl font-mono font-bold text-amber-900">$89</span>
                            <span className="text-xs text-slate-500 font-normal"> / person</span>
                          </div>
                        </div>
                      </div>

                      {/* Main Section */}
                      <div className="flex flex-col lg:flex-row gap-6 items-start">
                        {/* Left Column: Side Image + Thumbnails */}
                        <div className="w-full lg:w-72 shrink-0 space-y-2">
                          <div className="relative h-48 sm:h-52 w-full rounded-2xl overflow-hidden shadow-sm group">
                            <img
                              src="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80"
                              alt="Tokyo Skytree"
                              className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                            />
                            <span className="absolute bottom-2.5 right-2.5 text-[10px] font-medium px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-white">Photo 1 of 3</span>
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            <img src="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=300&q=80" className="h-14 w-full object-cover rounded-xl border-2 border-amber-500" alt="thumb1" />
                            <img src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=300&q=80" className="h-14 w-full object-cover rounded-xl border border-slate-200 hover:border-amber-400 transition-all cursor-pointer opacity-80 hover:opacity-100" alt="thumb2" />
                            <img src="https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=300&q=80" className="h-14 w-full object-cover rounded-xl border border-slate-200 hover:border-amber-400 transition-all cursor-pointer opacity-80 hover:opacity-100" alt="thumb3" />
                          </div>
                        </div>

                        {/* Right Column: Title + 4 Feature Cards */}
                        <div className="flex-1 space-y-3">
                          <div>
                            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
                              Tokyo Skytree & TeamLab Planets Skip-the-Line Pass
                            </h3>
                            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                              Full-day curated experience with skip-the-line priority at two of Tokyo's most iconic attractions. Includes digital art immersion at TeamLab Planets and panoramic observation deck at Skytree.
                            </p>
                          </div>

                          {/* 4 Feature Boxes Grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            <div className="p-3 rounded-2xl bg-white border border-amber-200/70 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-amber-800 uppercase flex items-center space-x-1">
                                <span>⏱️ DURATION & ACCESS</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• Full Day (6 hours guided)</li>
                                <li>• Skip-the-Line Fast Access</li>
                              </ul>
                            </div>

                            <div className="p-3 rounded-2xl bg-white border border-amber-200/70 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-amber-800 uppercase flex items-center space-x-1">
                                <span>🍱 DINING & TRANSPORT</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• Premium Bento Lunch Included</li>
                                <li>• Hotel Pickup & Drop Service</li>
                              </ul>
                            </div>

                            <div className="p-3 rounded-2xl bg-white border border-amber-200/70 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-amber-800 uppercase flex items-center space-x-1">
                                <span>🎨 ATTRACTION HIGHLIGHTS</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• TeamLab Planets Immersive Art</li>
                                <li>• Skytree 450m Tembo Galleria</li>
                              </ul>
                            </div>

                            <div className="p-3 rounded-2xl bg-white border border-amber-200/70 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-amber-800 uppercase flex items-center space-x-1">
                                <span>🎌 SPECIAL SERVICES</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• English Speaking Local Guide</li>
                                <li>• Free Mobile Wi-Fi Hotspot</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Bottom AI Recommendation Quote & Action */}
                      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                        <div className="flex-1 p-3.5 rounded-2xl bg-slate-950 text-white flex items-start space-x-3 shadow-md">
                          <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <div className="text-xs">
                            <span className="font-bold text-amber-400 text-[10px] tracking-wider uppercase block">WHY AI RECOMMENDED</span>
                            <span className="text-slate-300 italic">"Top-rated 5★ experience located 3 minutes from Shibuya with skip-the-line priority, bento lunch, and hotel pickup included."</span>
                          </div>
                        </div>
                        <button onClick={() => { setBookedNotice('Reflect AI booked "Tokyo Skytree & TeamLab Pass" ($89/person)'); setTimeout(() => setBookedNotice(null), 5000); }} className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs transition-all active:scale-95 shadow-md shadow-amber-500/20 cursor-pointer shrink-0 flex items-center justify-center space-x-2">
                          <Check className="w-4 h-4" />
                          <span>Book Experience ($89 / person)</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* 24 ATTRACTIONS DATA ARRAY & BENTO GRID SHOWCASE */}
                  {(() => {
                    const tourItems = [
                      {
                        id: 'tour-1',
                        title: 'Kyoto Bamboo Grove & Fushimi Inari Guided Walk',
                        location: 'Kyoto, Japan',
                        duration: 'Half Day (4 hrs)',
                        rating: '4.9',
                        reviewsCount: '1.8k',
                        price: '$62',
                        priceNum: 62,
                        image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🌿 Private Guide', '⛩️ Torii Gates', '📸 Photography', '🍵 Matcha Tasting'],
                        tag: 'Cultural Bestseller',
                        badgeBg: 'bg-emerald-100 text-emerald-950 border-emerald-300'
                      },
                      {
                        id: 'tour-2',
                        title: 'Dubai Desert Safari with Dune Bashing & BBQ',
                        location: 'Dubai, UAE',
                        duration: 'Evening (5 hrs)',
                        rating: '4.8',
                        reviewsCount: '2.4k',
                        price: '$95',
                        priceNum: 95,
                        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🏜️ Dune Bashing 4x4', '🐪 Camel Ride', '🔥 BBQ Dinner', '💃 Live Fire Show'],
                        tag: 'Adventure',
                        badgeBg: 'bg-orange-100 text-orange-950 border-orange-300'
                      },
                      {
                        id: 'tour-3',
                        title: 'Paris Louvre Museum & Seine River Sunset Cruise',
                        location: 'Paris, France',
                        duration: 'Full Day (7 hrs)',
                        rating: '4.9',
                        reviewsCount: '3.1k',
                        price: '$128',
                        priceNum: 128,
                        image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🖼️ Fast Louvre Entry', '🚢 Seine River Cruise', '🥐 French Pastries', '🌅 Sunset Deck'],
                        tag: 'Luxury Experience',
                        badgeBg: 'bg-purple-100 text-purple-950 border-purple-300'
                      },
                      {
                        id: 'tour-4',
                        title: 'Rome Colosseum Underground & Vatican Fast-Track',
                        location: 'Rome, Italy',
                        duration: 'Full Day (8 hrs)',
                        rating: '4.8',
                        reviewsCount: '1.9k',
                        price: '$145',
                        priceNum: 145,
                        image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🏛️ Underground Arena', '⛪ Sistine Chapel', '🎧 Audio Guide', '🍝 Authentic Lunch'],
                        tag: 'Exclusive Access',
                        badgeBg: 'bg-blue-100 text-blue-950 border-blue-300'
                      },
                      {
                        id: 'tour-5',
                        title: 'Santorini Sunset Luxury Catamaran Cruise with Dinner',
                        location: 'Santorini, Greece',
                        duration: 'Afternoon (5 hrs)',
                        rating: '5.0',
                        reviewsCount: '980',
                        price: '$165',
                        priceNum: 165,
                        image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80',
                        highlights: ['⛵ Trimaran Yacht', '🏊 Volcanic Hot Springs', '🍷 Greek Wine Tasting', '🌅 Oia Sunset'],
                        tag: 'Romantic Sunset',
                        badgeBg: 'bg-rose-100 text-rose-950 border-rose-300'
                      },
                      {
                        id: 'tour-6',
                        title: 'Machu Picchu Inca Trail Express Guided Trek',
                        location: 'Cusco, Peru',
                        duration: 'Full Day (10 hrs)',
                        rating: '4.9',
                        reviewsCount: '1.5k',
                        price: '$240',
                        priceNum: 240,
                        image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🏔️ Vistadome Train', '🗿 Sun Gate Pass', '🦙 Alpaca Sanctuary', '🥪 Gourmet Picnic'],
                        tag: 'Bucket List',
                        badgeBg: 'bg-amber-100 text-amber-950 border-amber-300'
                      },
                      {
                        id: 'tour-7',
                        title: 'New York Helicopter Tour over Statue of Liberty & Skyline',
                        location: 'New York, USA',
                        duration: '30 Mins',
                        rating: '4.8',
                        reviewsCount: '2.1k',
                        price: '$220',
                        priceNum: 220,
                        image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🚁 Open-Door Flight', '🗽 Liberty Island Pass', '🏙️ Manhattan Skyline', '📸 HD Aerial Video'],
                        tag: 'Adrenaline Rush',
                        badgeBg: 'bg-red-100 text-red-950 border-red-300'
                      },
                      {
                        id: 'tour-8',
                        title: 'Taj Mahal Sunrise Tour with Agra Fort Private Shuttle',
                        location: 'Agra, India',
                        duration: 'Full Day (9 hrs)',
                        rating: '4.9',
                        reviewsCount: '3.8k',
                        price: '$78',
                        priceNum: 78,
                        image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🕌 VIP Sunrise Ticket', '🏰 Agra Fort Walk', '🚗 Express AC Transfer', '🍽️ Royal Buffet'],
                        tag: 'Historical Marvel',
                        badgeBg: 'bg-amber-100 text-amber-950 border-amber-300'
                      },
                      {
                        id: 'tour-9',
                        title: 'Reykjavik Northern Lights Aurora Borealis Superjeep Hunt',
                        location: 'Reykjavik, Iceland',
                        duration: 'Night (4 hrs)',
                        rating: '4.7',
                        reviewsCount: '1.4k',
                        price: '$135',
                        priceNum: 135,
                        image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🌌 Aurora Chasing 4x4', '☕ Hot Chocolate & Pastry', '📷 Pro Aurora Photo', '🔁 Free Re-try Guarantee'],
                        tag: 'Nature & Wildlife',
                        badgeBg: 'bg-cyan-100 text-cyan-950 border-cyan-300'
                      },
                      {
                        id: 'tour-10',
                        title: 'Swiss Alps Jungfraujoch Top of Europe Rail Adventure',
                        location: 'Interlaken, Switzerland',
                        duration: 'Full Day (8 hrs)',
                        rating: '4.9',
                        reviewsCount: '1.1k',
                        price: '$265',
                        priceNum: 265,
                        image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🚂 Eiger Express Cableway', '❄️ Ice Palace Walk', '🏔️ Sphinx Observatory', '🍫 Lindt Chocolate Store'],
                        tag: 'Mountain Expedition',
                        badgeBg: 'bg-sky-100 text-sky-950 border-sky-300'
                      },
                      {
                        id: 'tour-11',
                        title: 'Barcelona Sagrada Familia & Park Güell Fast-Track Tour',
                        location: 'Barcelona, Spain',
                        duration: 'Half Day (4 hrs)',
                        rating: '4.8',
                        reviewsCount: '2.7k',
                        price: '$88',
                        priceNum: 88,
                        image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=800&q=80',
                        highlights: ['⛪ Tower Access Pass', '🦎 Gaudi Park Entry', '🎧 Expert Architect Guide', '🍷 Tapas Break'],
                        tag: 'Architecture & Culture',
                        badgeBg: 'bg-amber-100 text-amber-950 border-amber-300'
                      },
                      {
                        id: 'tour-12',
                        title: 'Tokyo Mt. Fuji 5th Station & Lake Kawaguchiko Ropeway',
                        location: 'Tokyo, Japan',
                        duration: 'Full Day (10 hrs)',
                        rating: '4.8',
                        reviewsCount: '4.2k',
                        price: '$115',
                        priceNum: 115,
                        image: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🗻 Mt. Fuji Viewpoint', '🚠 Panoramic Ropeway', '🍓 Fruit Picking Park', '🍱 Traditional Kaiseki'],
                        tag: 'Scenic Wonders',
                        badgeBg: 'bg-emerald-100 text-emerald-950 border-emerald-300'
                      },
                      {
                        id: 'tour-13',
                        title: 'Grand Canyon West Rim Skywalk & Helicopter Flight',
                        location: 'Las Vegas, USA',
                        duration: 'Full Day (7 hrs)',
                        rating: '4.9',
                        reviewsCount: '1.6k',
                        price: '$395',
                        priceNum: 395,
                        image: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🚁 Canyon Floor Landing', '🌉 Glass Skywalk Access', '🚌 Hualapai Ranch Pass', '🥂 Champagne Toast'],
                        tag: 'Aerial VIP',
                        badgeBg: 'bg-amber-100 text-amber-950 border-amber-300'
                      },
                      {
                        id: 'tour-14',
                        title: 'Amalfi Coast Speedboat Tour & Capri Blue Grotto Swim',
                        location: 'Sorrento, Italy',
                        duration: 'Full Day (8 hrs)',
                        rating: '4.9',
                        reviewsCount: '1.3k',
                        price: '$175',
                        priceNum: 175,
                        image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🛥️ Private Speedboat', '💙 Blue Grotto Cave Entry', '🍋 Limoncello Tasting', '🏊 Snorkeling Gear'],
                        tag: 'Coastal Paradise',
                        badgeBg: 'bg-teal-100 text-teal-950 border-teal-300'
                      },
                      {
                        id: 'tour-15',
                        title: 'Great Wall of China Mutianyu Cable Car & Toboggan Ride',
                        location: 'Beijing, China',
                        duration: 'Full Day (8 hrs)',
                        rating: '4.9',
                        reviewsCount: '2.9k',
                        price: '$85',
                        priceNum: 85,
                        image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🛷 Toboggan Descent', '🥾 Watchtower Trekking', '🥟 Peking Duck Lunch', '🚗 Hotel Pick-up'],
                        tag: 'Historical Marvel',
                        badgeBg: 'bg-red-100 text-red-950 border-red-300'
                      },
                      {
                        id: 'tour-16',
                        title: "Venice Grand Canal Gondola Ride & Doge's Palace Secret Pass",
                        location: 'Venice, Italy',
                        duration: 'Half Day (3 hrs)',
                        rating: '4.7',
                        reviewsCount: '2.0k',
                        price: '$105',
                        priceNum: 105,
                        image: 'https://images.unsplash.com/photo-1514896856000-91cb6de818e0?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🚣 Private Gondola Musician', '🏰 Secret Itineraries Pass', '🌉 Bridge of Sighs', '🥂 Bellini Cocktail'],
                        tag: 'Romantic Sunset',
                        badgeBg: 'bg-rose-100 text-rose-950 border-rose-300'
                      },
                      {
                        id: 'tour-17',
                        title: 'Bali Sacred Monkey Forest, Rice Terraces & Waterfall Tour',
                        location: 'Ubud, Bali',
                        duration: 'Full Day (9 hrs)',
                        rating: '4.8',
                        reviewsCount: '3.5k',
                        price: '$55',
                        priceNum: 55,
                        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🐒 Monkey Forest Sanctuary', '🌾 Tegallalang Swing', '🌊 Tegenungan Waterfall', '☕ Luwak Coffee Tasting'],
                        tag: 'Island Explorer',
                        badgeBg: 'bg-emerald-100 text-emerald-950 border-emerald-300'
                      },
                      {
                        id: 'tour-18',
                        title: 'Cairo Pyramids of Giza, Sphinx & Egyptian Museum Tour',
                        location: 'Cairo, Egypt',
                        duration: 'Full Day (8 hrs)',
                        rating: '4.8',
                        reviewsCount: '2.2k',
                        price: '$90',
                        priceNum: 90,
                        image: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🐫 Great Pyramid Entry', '🦁 Sphinx Closeup Pass', '👑 Tutankhamun Treasures', '🥙 Local Koshary Lunch'],
                        tag: 'Ancient History',
                        badgeBg: 'bg-amber-100 text-amber-950 border-amber-300'
                      },
                      {
                        id: 'tour-19',
                        title: 'Sydney Opera House Inside Architecture & Harbour Sunset Cruise',
                        location: 'Sydney, Australia',
                        duration: 'Half Day (4 hrs)',
                        rating: '4.8',
                        reviewsCount: '1.7k',
                        price: '$110',
                        priceNum: 110,
                        image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🎭 Concert Hall Backstage', '⛵ Harbour Sunset Sail', '🥂 Australian Wine Bar', '🌉 Harbour Bridge View'],
                        tag: 'City Icon',
                        badgeBg: 'bg-blue-100 text-blue-950 border-blue-300'
                      },
                      {
                        id: 'tour-20',
                        title: 'Serengeti Great Migration Game Drive Safari & Balloon Ride',
                        location: 'Serengeti, Tanzania',
                        duration: 'Full Day (12 hrs)',
                        rating: '5.0',
                        reviewsCount: '650',
                        price: '$480',
                        priceNum: 480,
                        image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🎈 Hot Air Balloon Flight', '🦁 Big 5 Game Tracking', '🥂 Bush Breakfast', '🔭 Professional Ranger'],
                        tag: 'Nature & Wildlife',
                        badgeBg: 'bg-yellow-100 text-yellow-950 border-yellow-300'
                      },
                      {
                        id: 'tour-21',
                        title: 'London Eye VIP Fast-Track Capsule & Thames River Clipper',
                        location: 'London, UK',
                        duration: 'Half Day (3 hrs)',
                        rating: '4.7',
                        reviewsCount: '2.8k',
                        price: '$72',
                        priceNum: 72,
                        image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🎡 VIP Express Capsule', '⛵ River Thames Pass', '🥂 Moët Champagne Glass', '🏰 Big Ben Photo Stop'],
                        tag: 'Family Favorite',
                        badgeBg: 'bg-indigo-100 text-indigo-950 border-indigo-300'
                      },
                      {
                        id: 'tour-22',
                        title: 'Niagara Falls Maid of the Mist Boat & Cave of the Winds',
                        location: 'Niagara, USA/Canada',
                        duration: 'Half Day (5 hrs)',
                        rating: '4.9',
                        reviewsCount: '4.1k',
                        price: '$79',
                        priceNum: 79,
                        image: 'https://images.unsplash.com/photo-1533094602577-198d3beab8ea?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🚢 Maid of the Mist Boat', '🌧️ Cave of the Winds Deck', '🌈 Horseshoe Falls View', '🧥 Souvenir Poncho'],
                        tag: 'Natural Wonder',
                        badgeBg: 'bg-cyan-100 text-cyan-950 border-cyan-300'
                      },
                      {
                        id: 'tour-23',
                        title: 'Dubai Burj Khalifa At The Top 148th Floor Sky Lounge',
                        location: 'Dubai, UAE',
                        duration: '2 Hours',
                        rating: '4.9',
                        reviewsCount: '3.6k',
                        price: '$140',
                        priceNum: 140,
                        image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🏙️ 148th Floor Lounge', '🚀 World Highest Deck', '☕ Gourmet Pastry & Coffee', '⛲ Fountain Show View'],
                        tag: 'Exclusive Access',
                        badgeBg: 'bg-amber-100 text-amber-950 border-amber-300'
                      },
                      {
                        id: 'tour-24',
                        title: 'Prague Castle Night Walking Tour & Medieval Underground Dungeon',
                        location: 'Prague, Czech Republic',
                        duration: 'Evening (3 hrs)',
                        rating: '4.7',
                        reviewsCount: '1.3k',
                        price: '$48',
                        priceNum: 48,
                        image: 'https://images.unsplash.com/photo-1541849546-216549ae216d?auto=format&fit=crop&w=800&q=80',
                        highlights: ['🏰 Illuminated Castle Grounds', '🕯️ Dungeon Torchlight Walk', '🍺 Czech Pilsner Tasting', '👻 Alchemist Alley'],
                        tag: 'Historical Mystery',
                        badgeBg: 'bg-purple-100 text-purple-950 border-purple-300'
                      }
                    ];

                    return (
                      <>
                        {/* Header Bar */}
                        <div className="md:col-span-2 flex items-center justify-between flex-wrap gap-4 border-b border-slate-200 pb-3 pt-2">
                          <div>
                            <h3 className="font-bold text-base text-slate-900 flex items-center space-x-2">
                              <span>All Evaluated Attractions & Experiences ({tourItems.length})</span>
                              <span className="text-xs text-slate-500 font-normal hidden sm:inline">• Top rated curated global tours</span>
                            </h3>
                          </div>
                        </div>

                        {/* OPTION 1: BENTO GRID STYLE SHOWCASE (FEATURED HERO CARDS + MULTI-SPAN RESPONSIVE GRID) */}
                        {tourDisplayLayout === 'bento-grid' && (
                          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {tourItems.map((item, index) => {
                              const isFeatured = index % 5 === 0;
                              return (
                                <div
                                  key={item.id}
                                  className={`rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col justify-between overflow-hidden group hover:-translate-y-1 ${isFeatured ? 'sm:col-span-2 bg-gradient-to-br from-amber-500/5 via-white to-amber-100/30 border-amber-300/80' : ''
                                    }`}
                                >
                                  <div className="space-y-4">
                                    {/* Photo Header Container */}
                                    <div className={`relative w-full overflow-hidden bg-slate-100 ${isFeatured ? 'h-64 sm:h-72' : 'h-52'}`}>
                                      <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ease-out"
                                      />
                                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-black/30" />

                                      {/* Category Tag Pill */}
                                      <div className="absolute top-3 left-3 z-10 flex items-center space-x-2">
                                        <span className={`text-[10px] font-extrabold px-3 py-1 rounded-full backdrop-blur-md border shadow-md ${item.badgeBg || 'bg-white/95 text-slate-900 border-white/40'}`}>
                                          {item.tag}
                                        </span>
                                        {isFeatured && (
                                          <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 font-extrabold text-[10px] shadow-sm flex items-center space-x-1">
                                            <Sparkles className="w-3 h-3" />
                                            <span>FEATURED HERO</span>
                                          </span>
                                        )}
                                      </div>

                                      {/* Rating Badge */}
                                      <div className="absolute top-3 right-3 z-10">
                                        <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-xl bg-slate-950/80 backdrop-blur-md text-amber-400 border border-amber-400/40 flex items-center space-x-1 shadow-md">
                                          <span>⭐ {item.rating}</span>
                                          <span className="text-[10px] text-slate-300 font-normal">({item.reviewsCount})</span>
                                        </span>
                                      </div>

                                      {/* Bottom Image Info Overlay */}
                                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs z-10">
                                        <span className="font-semibold text-amber-200 flex items-center space-x-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
                                          <span>⏱️ {item.duration}</span>
                                        </span>
                                        <span className="font-mono text-[11px] text-emerald-300 bg-emerald-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-emerald-400/30">
                                          📍 {item.location}
                                        </span>
                                      </div>
                                    </div>

                                    {/* Card Content Section */}
                                    <div className="p-5 space-y-3">
                                      <div>
                                        <h4 className={`font-bold text-slate-900 leading-snug group-hover:text-amber-700 transition-colors ${isFeatured ? 'text-xl' : 'text-base line-clamp-2'}`}>
                                          {item.title}
                                        </h4>
                                      </div>

                                      {/* Highlight Pills */}
                                      <div className="flex flex-wrap gap-1.5">
                                        {item.highlights.map((hl, i) => (
                                          <span key={i} className="px-2.5 py-1 rounded-lg bg-amber-50/80 text-amber-950 border border-amber-200/60 text-[11px] font-medium flex items-center space-x-1">
                                            <span>{hl}</span>
                                          </span>
                                        ))}
                                      </div>
                                    </div>
                                  </div>

                                  {/* Card Footer Section */}
                                  <div className="p-5 pt-0">
                                    <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                                      <div>
                                        <span className="text-2xl font-mono font-bold text-slate-900">{item.price}</span>
                                        <span className="text-[10px] text-slate-500 font-normal"> / person</span>
                                      </div>
                                      <button
                                        onClick={() => {
                                          setBookedNotice(`Reflect AI agent reserved "${item.title}" (${item.price})`);
                                          setTimeout(() => setBookedNotice(null), 5000);
                                        }}
                                        className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-amber-600 text-white font-extrabold text-xs transition-all active:scale-95 shadow-md flex items-center space-x-1.5 cursor-pointer"
                                      >
                                        <span>Book Experience</span>
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {/* OPTION 2: SPOTLIGHT CAROUSEL (SIDE-BY-SIDE HORIZONTAL SCROLL) */}
                        {tourDisplayLayout === 'side-by-side' && (
                          <div className="md:col-span-2 flex items-stretch gap-6 overflow-x-auto custom-scrollbar pb-4 snap-x">
                            {tourItems.map(item => (
                              <div
                                key={item.id}
                                className="w-[320px] sm:w-[360px] shrink-0 snap-start rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                              >
                                <div className="space-y-3">
                                  <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />
                                    <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-amber-950 shadow-sm">{item.tag}</span>
                                    <span className="absolute top-3 right-3 text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-amber-300">⭐ {item.rating} ({item.reviewsCount})</span>
                                    <div className="absolute bottom-3 left-3 text-xs font-medium text-amber-200">⏱️ {item.duration}</div>
                                  </div>
                                  <div className="p-5 space-y-2">
                                    <span className="text-[10px] text-amber-800 font-bold uppercase tracking-wider block">📍 {item.location}</span>
                                    <h4 className="font-bold text-base text-slate-900 line-clamp-2 leading-snug group-hover:text-amber-700 transition-colors">{item.title}</h4>
                                    <div className="flex flex-wrap gap-1.5 pt-1">
                                      {item.highlights.map((hl, i) => (
                                        <span key={i} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-medium">{hl}</span>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                                <div className="p-5 pt-0 flex items-center justify-between border-t border-slate-100 mt-2">
                                  <span className="text-xl font-mono font-bold text-slate-900">{item.price} <span className="text-[10px] text-slate-400 font-normal">/ person</span></span>
                                  <button onClick={() => { setBookedNotice(`Reflect AI booked "${item.title}" (${item.price})`); setTimeout(() => setBookedNotice(null), 5000); }} className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-amber-600 text-white font-bold text-xs transition-all active:scale-95 cursor-pointer">Book Experience</button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* OPTION 3: SQUARE GRID */}
                        {tourDisplayLayout === 'square-grid' && (
                          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                            {tourItems.map(item => (
                              <div key={item.id} className="p-4 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all space-y-3 flex flex-col justify-between group">
                                <div className="space-y-3">
                                  <div className="relative group rounded-2xl overflow-hidden aspect-square border border-slate-200 shadow-sm">
                                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <div className="absolute top-2.5 left-2.5">
                                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-amber-950 border">{item.tag}</span>
                                    </div>
                                    <div className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-xl bg-slate-950/90 text-amber-400 font-mono font-bold text-xs">
                                      {item.price}
                                    </div>
                                  </div>
                                  <div>
                                    <h4 className="font-bold text-sm text-slate-900 line-clamp-2 leading-tight">{item.title}</h4>
                                    <p className="text-slate-500 text-[11px] mt-0.5">📍 {item.location}</p>
                                    <div className="flex items-center space-x-2 mt-1 text-xs">
                                      <span className="text-amber-700 font-bold">⭐ {item.rating}</span>
                                      <span className="text-slate-400">•</span>
                                      <span className="text-slate-600">{item.duration}</span>
                                    </div>
                                  </div>
                                </div>
                                <button onClick={() => { setBookedNotice(`Reflect AI booked "${item.title}" (${item.price})`); setTimeout(() => setBookedNotice(null), 5000); }} className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-all active:scale-95 shadow cursor-pointer">Book Experience</button>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* OPTION 4: VERTICAL LIST */}
                        {tourDisplayLayout === 'vertical-stack' && (
                          <div className="md:col-span-2 space-y-4">
                            {tourItems.map(item => (
                              <div key={item.id} className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col sm:flex-row items-center gap-5 group">
                                <div className="relative w-full sm:w-56 h-44 rounded-2xl overflow-hidden shrink-0">
                                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                  <span className="absolute top-2.5 left-2.5 text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/90 text-amber-950">{item.tag}</span>
                                </div>
                                <div className="flex-1 space-y-2">
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs text-amber-800 font-bold">📍 {item.location} • ⏱️ {item.duration}</span>
                                    <span className="text-xs font-mono font-bold text-amber-600">⭐ {item.rating} ({item.reviewsCount})</span>
                                  </div>
                                  <h4 className="font-bold text-lg text-slate-900 leading-snug group-hover:text-amber-700 transition-colors">{item.title}</h4>
                                  <div className="flex flex-wrap gap-1.5 pt-1">
                                    {item.highlights.map((hl, i) => (
                                      <span key={i} className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-medium">{hl}</span>
                                    ))}
                                  </div>
                                  <div className="flex items-center justify-between pt-2">
                                    <span className="text-2xl font-mono font-bold text-slate-900">{item.price} <span className="text-xs text-slate-400 font-normal">/ person</span></span>
                                    <button onClick={() => { setBookedNotice(`Reflect AI booked "${item.title}" (${item.price})`); setTimeout(() => setBookedNotice(null), 5000); }} className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-amber-600 text-white font-bold text-xs transition-all cursor-pointer">Book Experience</button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    );
                  })()}
                </div>
              </div>
            </main>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* 🌴 CATEGORY 6: HOLIDAY PACKAGES NICHE UI UX                   */}
        {/* ------------------------------------------------------------- */}
        {category === 'Holiday Packages' && (
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-950 text-white border-b border-emerald-900/50 px-4 md:px-8 py-8">
              <div className="max-w-[1920px] mx-auto space-y-3">
                <div className="flex items-center space-x-2 text-xs font-semibold text-emerald-300">
                  <Palmtree className="w-4 h-4 text-emerald-400" />
                  <span>Curated Holiday & Vacation Package Search</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-serif italic text-white">Holiday Packages</h1>
                <p className="text-xs md:text-sm text-emerald-200/80 max-w-3xl">
                  Destination: <strong>{packageDestination || 'All Destinations'}</strong> • Theme: {packageTheme} • Travel Month: {packageMonth}
                </p>
                <div className="pt-2 flex items-center flex-wrap gap-2 text-xs border-t border-emerald-900/60 mt-3 relative">
                  {renderCountryLocationDropdownButton('', true, false, 'packages-subbar', 'emerald')}
                  <div className="relative">
                    <button
                      onClick={() => {
                        const nextState = activeLocationTarget === 'package' ? null : 'package';
                        closeAllDropdowns();
                        setActiveLocationTarget(nextState);
                      }}
                      className="px-3 py-1 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 font-bold flex items-center space-x-1.5 cursor-pointer transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{packageDestination || 'Select Destination'}</span>
                      <ChevronDown className="w-3 h-3 opacity-60 ml-0.5" />
                    </button>

                    {activeLocationTarget === 'package' && renderLocationPickerPopover(packageDestination, (val) => setPackageDestination(val), "Select Package Destination", 'emerald')}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-semibold flex items-center space-x-1">
                    <Sparkles className="w-3 h-3 text-emerald-400" />
                    <span>Theme: <strong>{packageTheme}</strong></span>
                  </span>
                  {PACKAGE_THEMES.map(t => (
                    <button
                      key={t.name}
                      onClick={() => setPackageTheme(t.name)}
                      className={`px-2.5 py-1 rounded-full border transition-all cursor-pointer flex items-center space-x-1 ${packageTheme === t.name
                          ? 'bg-emerald-500 text-black font-bold border-emerald-400 shadow-md'
                          : 'bg-white/10 hover:bg-white/20 border-white/20 text-white/80 hover:text-white'
                        }`}
                    >
                      <span>{t.icon}</span>
                      <span>{t.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <main className="max-w-[1920px] mx-auto px-4 md:px-8 flex flex-col md:flex-row gap-6">
              <aside className="hidden md:block w-72 lg:w-80 shrink-0 space-y-5">
                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-5 text-xs sticky top-24">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-2">
                      <Filter className="w-4 h-4 text-emerald-600" />
                      <span>Package Filters</span>
                    </h3>
                    <button
                      onClick={() => {
                        setSelectedPackageThemes([]);
                        setSelectedPackageDurations([]);
                        setSelectedPackageInclusions([]);
                        setPackageMaxPrice(8000);
                        setPackageFlightOption('all');
                        setSelectedPackageHotelCategories([]);
                        setPackageCustomizableOption('all');
                      }}
                      className="text-[11px] text-emerald-700 hover:underline font-semibold cursor-pointer"
                    >
                      Reset All
                    </button>
                  </div>

                  {/* 1. Budget (per person) */}
                  <div className="space-y-2.5 pb-4 border-b border-slate-100">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-slate-800">Budget (per person)</h4>
                      <span className="text-emerald-700 font-mono font-bold">${packageMaxPrice.toLocaleString()}</span>
                    </div>
                    <input
                      type="range"
                      min={500}
                      max={8000}
                      step={100}
                      value={packageMaxPrice}
                      onChange={e => setPackageMaxPrice(Number(e.target.value))}
                      className="w-full accent-emerald-600 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400">
                      <span>$500</span>
                      <span>$4,000</span>
                      <span>$8,000+</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {[
                        { label: '< $1.5k', val: 1500 },
                        { label: '< $3k', val: 3000 },
                        { label: '< $5k', val: 5000 },
                        { label: 'Any', val: 8000 }
                      ].map(preset => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => setPackageMaxPrice(preset.val)}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-semibold transition-all cursor-pointer ${packageMaxPrice === preset.val
                              ? 'bg-emerald-700 text-white shadow-sm'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 2. Flights (With or Without) */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Flight Included</h4>
                    <div className="grid grid-cols-1 gap-1.5">
                      {[
                        { key: 'all', label: 'All Packages (Both)' },
                        { key: 'with-flights', label: '✈️ With Flights (Full Package)' },
                        { key: 'land-only', label: '🏨 Without Flights (Land Only)' }
                      ].map(opt => (
                        <label
                          key={opt.key}
                          className={`flex items-center space-x-2.5 p-2 rounded-xl border transition-all cursor-pointer ${packageFlightOption === opt.key
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                        >
                          <input
                            type="radio"
                            name="flightOpt"
                            checked={packageFlightOption === opt.key}
                            onChange={() => setPackageFlightOption(opt.key as any)}
                            className="accent-emerald-600"
                          />
                          <span className="text-[11px]">{opt.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* 3. Hotel Category / Star Rating */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Hotel Category</h4>
                    {[
                      '⭐ 5★ Luxury Resorts & Overwater Villas',
                      '⭐ 4★ Premium Banquet Hotels',
                      '⭐ 3★ Comfort Heritage Lodges'
                    ].map(cat => (
                      <label key={cat} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedPackageHotelCategories.includes(cat)}
                          onChange={() => setSelectedPackageHotelCategories(prev =>
                            prev.includes(cat) ? prev.filter(x => x !== cat) : [...prev, cat]
                          )}
                          className="accent-emerald-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px]">{cat}</span>
                      </label>
                    ))}
                  </div>

                  {/* 4. Package Type / Customizability */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Package Type & Flexibility</h4>
                    <div className="grid grid-cols-1 gap-1.5">
                      {[
                        { key: 'all', label: 'Show All Packages' },
                        { key: 'customizable', label: '⚡ 100% Tailor-made & Customizable' },
                        { key: 'fixed', label: '📌 Fixed Escorted Group Itinerary' }
                      ].map(opt => (
                        <label
                          key={opt.key}
                          className={`flex items-center space-x-2.5 p-2 rounded-xl border transition-all cursor-pointer ${packageCustomizableOption === opt.key
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                        >
                          <input
                            type="radio"
                            name="customOpt"
                            checked={packageCustomizableOption === opt.key}
                            onChange={() => setPackageCustomizableOption(opt.key as any)}
                            className="accent-emerald-600"
                          />
                          <span className="text-[11px]">{opt.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* 5. Package Inclusions */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Package Inclusions</h4>
                    {['Flights Included', '5★ Stay Included', 'Private Transfers', 'All Meals Included', 'Guided Sightseeing'].map(inc => (
                      <label key={inc} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedPackageInclusions.includes(inc)}
                          onChange={() => setSelectedPackageInclusions(prev => prev.includes(inc) ? prev.filter(x => x !== inc) : [...prev, inc])}
                          className="accent-emerald-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px]">{inc}</span>
                      </label>
                    ))}
                  </div>

                  {/* 6. Package Theme */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Vacation Theme</h4>
                    <div className="max-h-52 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin">
                      {PACKAGE_THEMES.map(t => (
                        <label key={t.name} className="flex items-center space-x-2 cursor-pointer hover:bg-slate-50 p-1 rounded-lg">
                          <input
                            type="checkbox"
                            checked={selectedPackageThemes.includes(t.name)}
                            onChange={() => setSelectedPackageThemes(prev => prev.includes(t.name) ? prev.filter(x => x !== t.name) : [...prev, t.name])}
                            className="accent-emerald-600 rounded"
                          />
                          <span className="text-slate-700 text-[11px] flex items-center space-x-1.5">
                            <span>{t.icon}</span>
                            <span>{t.name}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* 6. Duration */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-slate-800">Trip Duration</h4>
                    {['3 Days / 2 Nights', '5 Days / 4 Nights', '7 Days / 6 Nights', '10+ Days Grand Tour'].map(d => (
                      <label key={d} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedPackageDurations.includes(d)}
                          onChange={() => setSelectedPackageDurations(prev => prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d])}
                          className="accent-emerald-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px]">{d}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </aside>

              {/* Bento Grid Results */}
              <div className="flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* AI Overview Trigger or Preferred Choice Card */}
                  {!enabledAiOverview['Packages'] ? (
                    <div className="md:col-span-2 rounded-3xl bg-gradient-to-r from-emerald-500/10 via-emerald-100/40 to-teal-500/10 border border-emerald-300/80 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm hover:border-emerald-400 transition-all">
                      <div className="flex items-center space-x-3.5">
                        <div className="p-3 rounded-2xl bg-emerald-600 text-white shadow-md shadow-emerald-600/20 shrink-0">
                          <Sparkles className="w-5 h-5 animate-pulse" />
                        </div>
                        <div className="space-y-0.5">
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-sm text-slate-900">AI Preferred Choice Overview</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-200/80 text-emerald-950 text-[10px] font-extrabold uppercase tracking-wider">Reflect Intelligence</span>
                          </div>
                          <p className="text-xs text-slate-600">Click to evaluate your destination, hotel star ratings, and flight inclusions to generate AI's #1 curated package.</p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setLoadingAiOverview('Packages');
                          setTimeout(() => {
                            setEnabledAiOverview(prev => ({ ...prev, Packages: true }));
                            setLoadingAiOverview(null);
                          }, 750);
                        }}
                        disabled={loadingAiOverview === 'Packages'}
                        className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-emerald-600 text-white font-extrabold text-xs transition-all active:scale-95 shadow-md shrink-0 flex items-center space-x-2 cursor-pointer disabled:opacity-80"
                      >
                        {loadingAiOverview === 'Packages' ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin text-emerald-400" />
                            <span>Analyzing Requirements...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 text-emerald-400" />
                            <span>Generate AI Overview</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <div className="md:col-span-2 rounded-3xl bg-emerald-50/50 border border-emerald-200/80 p-6 space-y-5 shadow-sm relative transition-all">
                      {/* Hide AI Overview Button */}
                      <button
                        onClick={() => setEnabledAiOverview(prev => ({ ...prev, Packages: false }))}
                        className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-emerald-100/60 transition-all cursor-pointer z-20"
                        title="Hide AI Overview"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      {/* Top Bar */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-emerald-200/60 pr-8">
                        <div className="flex items-center space-x-3">
                          <span className="p-2 rounded-xl bg-emerald-600 text-white shadow-sm">
                            <Sparkles className="w-5 h-5" />
                          </span>
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-xs tracking-wider uppercase text-emerald-900">#1 AI TOP RECOMMENDED PACKAGE</span>
                              <span className="px-2 py-0.5 rounded-full bg-emerald-200/60 text-emerald-900 text-[10px] font-bold">⭐ 4.98 (960 reviews)</span>
                            </div>
                            <p className="text-xs text-slate-500 font-medium">Tokyo → Hakone → Kyoto → Osaka (Golden Route)</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 shrink-0">
                          <span className="px-3 py-1 rounded-xl bg-emerald-100 text-emerald-900 text-xs font-semibold flex items-center space-x-1 border border-emerald-200">
                            <Check className="w-3.5 h-3.5" />
                            <span>Compare</span>
                          </span>
                          <span className="px-3 py-1 rounded-xl bg-emerald-200 text-emerald-950 font-extrabold text-xs">98% Match Score</span>
                          <div className="text-right pl-2">
                            <span className="text-2xl font-mono font-bold text-emerald-900">$3,450</span>
                            <span className="text-xs text-slate-500 font-normal"> / person</span>
                          </div>
                        </div>
                      </div>

                      {/* Main Section */}
                      <div className="flex flex-col lg:flex-row gap-6 items-start">
                        {/* Left Column: Side Image + Thumbnails */}
                        <div className="w-full lg:w-72 shrink-0 space-y-2">
                          <div className="relative h-48 sm:h-52 w-full rounded-2xl overflow-hidden shadow-sm group">
                            <img
                              src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80"
                              alt="Japan Golden Route"
                              className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                            />
                            <span className="absolute bottom-2.5 right-2.5 text-[10px] font-medium px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-white">Photo 1 of 3</span>
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            <img src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=300&q=80" className="h-14 w-full object-cover rounded-xl border-2 border-emerald-500" alt="thumb1" />
                            <img src="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=300&q=80" className="h-14 w-full object-cover rounded-xl border border-slate-200 hover:border-emerald-400 transition-all cursor-pointer opacity-80 hover:opacity-100" alt="thumb2" />
                            <img src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=300&q=80" className="h-14 w-full object-cover rounded-xl border border-slate-200 hover:border-emerald-400 transition-all cursor-pointer opacity-80 hover:opacity-100" alt="thumb3" />
                          </div>
                        </div>

                        {/* Right Column: Title + 4 Feature Cards */}
                        <div className="flex-1 space-y-3">
                          <div>
                            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
                              7D/6N Ultimate Japan Golden Route
                            </h3>
                            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                              Premium curated itinerary covering bullet trains, private temple tours, traditional ryokan stays, and Michelin-star dining experiences across Japan's iconic destinations.
                            </p>
                          </div>

                          {/* 4 Feature Boxes Grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            <div className="p-3 rounded-2xl bg-white border border-emerald-200/70 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-emerald-800 uppercase flex items-center space-x-1">
                                <span>✈️ FLIGHTS & ACCOMMODATION</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• Roundtrip Flights Included</li>
                                <li>• 5★ Ryokan & Luxury Hotels</li>
                              </ul>
                            </div>

                            <div className="p-3 rounded-2xl bg-white border border-emerald-200/70 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-emerald-800 uppercase flex items-center space-x-1">
                                <span>🍣 DINING & MEALS</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• Daily Gourmet Breakfast</li>
                                <li>• 3 Kaiseki Dinner Experiences</li>
                              </ul>
                            </div>

                            <div className="p-3 rounded-2xl bg-white border border-emerald-200/70 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-emerald-800 uppercase flex items-center space-x-1">
                                <span>🚄 TRANSFERS & TRAVEL</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• 7-Day Ordinary JR Pass</li>
                                <li>• Airport Bullet Train Transfers</li>
                              </ul>
                            </div>

                            <div className="p-3 rounded-2xl bg-white border border-emerald-200/70 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-emerald-800 uppercase flex items-center space-x-1">
                                <span>🗾 TOURS & EXCLUSIVES</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• Private English Speaking Guide</li>
                                <li>• Tea Ceremony & Craft Workshop</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Bottom AI Recommendation Quote & Action */}
                      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                        <div className="flex-1 p-3.5 rounded-2xl bg-slate-950 text-white flex items-start space-x-3 shadow-md">
                          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <div className="text-xs">
                            <span className="font-bold text-emerald-400 text-[10px] tracking-wider uppercase block">WHY AI RECOMMENDED</span>
                            <span className="text-slate-300 italic">"Top-rated 5★ package covering Japan's Golden Route with luxury ryokan, bullet trains, and private guides included."</span>
                          </div>
                        </div>
                        <button onClick={() => { setBookedNotice('Reflect AI booked "7D/6N Japan Golden Route" ($3,450/person)'); setTimeout(() => setBookedNotice(null), 5000); }} className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs transition-all active:scale-95 shadow-md shadow-emerald-600/20 cursor-pointer shrink-0 flex items-center justify-center space-x-2">
                          <Check className="w-4 h-4" />
                          <span>Book Package ($3,450 / person)</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Bento Grid Sub-Cards */}
                  {[
                    { id: 'pkg-1', title: '5D/4N Maldives Overwater Bungalow Escape', route: 'Malé → South Ari Atoll', price: '$2,890', duration: '5 Days / 4 Nights', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80', highlights: ['🏝️ Overwater Bungalow', '🤿 Snorkeling Safari', '🍽️ All-Inclusive', '🛩️ Seaplane'], tag: 'Honeymoon Bestseller' },
                    { id: 'pkg-2', title: '6D/5N Swiss Alps & Glacier Express', route: 'Zurich → Lucerne → Zermatt', price: '$4,200', duration: '6 Days / 5 Nights', image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80', highlights: ['🚂 Glacier Express', '🏔️ Jungfraujoch', '🧀 Fondue Dinner', '🎿 Cable Cars'], tag: 'Adventure' },
                    { id: 'pkg-3', title: '4D/3N Bali Tropical Villa & Sunset Cruise', route: 'Ubud → Seminyak → Uluwatu', price: '$1,680', duration: '4 Days / 3 Nights', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80', highlights: ['🏡 Private Villa + Pool', '🌅 Sunset Cruise', '💆 Balinese Spa', '🌾 Rice Trek'], tag: 'Beach & Spa' },
                    { id: 'pkg-4', title: '8D/7N Greek Islands Luxury Sailing', route: 'Athens → Santorini → Mykonos', price: '$3,950', duration: '8 Days / 7 Nights', image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80', highlights: ['⛵ Yacht Charter', '🏛️ Acropolis Tour', '🍷 Wine Tasting', '🌊 Blue Lagoon'], tag: 'Luxury' },
                    { id: 'pkg-5', title: '7D/6N Paris & French Riviera Glamour', route: 'Paris → Nice → Cannes → Monaco', price: '$3,650', duration: '7 Days / 6 Nights', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80', highlights: ['🗼 Eiffel Priority', '🍷 Champagne Tasting', '🏎️ Monte Carlo', '🏨 5★ Stays'], tag: 'Romantic Escape' },
                    { id: 'pkg-6', title: '10D/9N Wonders of Italy Cultural Odyssey', route: 'Rome → Florence → Venice → Milan', price: '$4,100', duration: '10 Days / 9 Nights', image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80', highlights: ['🏛️ Colosseum Fast-Track', '🎨 Uffizi Gallery', '🚣 Gondola Ride', '🚄 Express Rail'], tag: 'Cultural Classic' },
                    { id: 'pkg-7', title: '6D/5N Iceland Northern Lights & Geysers Expedition', route: 'Reykjavik → Golden Circle → Vik', price: '$2,750', duration: '6 Days / 5 Nights', image: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=800&q=80', highlights: ['🌌 Aurora Hunt', '♨️ Blue Lagoon Entry', '🧊 Glacier Hike', '🌋 Black Beach'], tag: 'Natural Wonder' },
                    { id: 'pkg-8', title: '8D/7N Dubai Luxury Desert & Skyscraper Safari', route: 'Dubai → Abu Dhabi → Desert Resort', price: '$3,250', duration: '8 Days / 7 Nights', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80', highlights: ['🏙️ Burj Khalifa VIP', '🏜️ Dune Safari', '🕌 Grand Mosque', '🏎️ Ferrari World'], tag: 'Ultra Luxury' },
                    { id: 'pkg-9', title: '5D/4N Thailand Island Hopping & Phuket Retreat', route: 'Phuket → Phi Phi Islands → Krabi', price: '$1,420', duration: '5 Days / 4 Nights', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80', highlights: ['🛥️ Speedboat Cruise', '🏝️ Maya Bay', '🐘 Elephant Sanctuary', '🌺 Beach Resort'], tag: 'Tropical Escape' },
                    { id: 'pkg-10', title: '9D/8N Magical Kenya Wildlife Safari & Mara River', route: 'Nairobi → Masai Mara → Amboseli', price: '$4,800', duration: '9 Days / 8 Nights', image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80', highlights: ['🦁 Big Five Safari', '🎈 Balloon Flight', '🏕️ Luxury Camp', '🦩 Lake Amboseli'], tag: 'Wildlife Safari' },
                    { id: 'pkg-11', title: '7D/6N Cherry Blossom & Heritage Korea Expedition', route: 'Seoul → Nami Island → Gyeongju → Busan', price: '$2,980', duration: '7 Days / 6 Nights', image: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=800&q=80', highlights: ['🌸 Palace Hanbok', '🚄 KTX Train', '🍱 K-BBQ Feast', '🌊 Haeundae Beach'], tag: 'Asia Heritage' },
                    { id: 'pkg-12', title: '12D/11N Grand Australian Coastal Highlights', route: 'Sydney → Melbourne → Barrier Reef', price: '$5,600', duration: '12 Days / 11 Nights', image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80', highlights: ['🎭 Opera House VIP', '🤿 Barrier Reef', '🦘 Koala Park', '🍷 Yarra Valley'], tag: 'Grand Expedition' },
                    { id: 'pkg-13', title: '6D/5N Machu Picchu & Sacred Valley Peru Explorer', route: 'Lima → Cusco → Sacred Valley', price: '$2,650', duration: '6 Days / 5 Nights', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80', highlights: ['🚂 Vistadome Train', '⛰️ Machu Picchu Pass', '🦙 Llama Park', '🍲 Peruvian Dining'], tag: 'UNESCO Wonder' },
                    { id: 'pkg-14', title: '8D/7N Enchanting Rajasthan Palaces & Desert Forts', route: 'Jaipur → Jodhpur → Udaipur → Jaisalmer', price: '$1,850', duration: '8 Days / 7 Nights', image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80', highlights: ['🏰 Royal Palaces', '🐪 Sand Dunes', '⛵ Pichola Boat', '🎺 Royal Welcome'], tag: 'Royal Heritage' },
                    { id: 'pkg-15', title: '5D/4N Canadian Rockies & Banff Lake Louise Experience', route: 'Calgary → Banff → Lake Louise → Jasper', price: '$2,920', duration: '5 Days / 4 Nights', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80', highlights: ['🚣 Lake Louise Canoe', '🧊 Glacier Explorer', '🚠 Banff Gondola', '🌲 Alpine Lodge'], tag: 'Mountain Wilderness' },
                    { id: 'pkg-16', title: '7D/6N Norway Fjords & Midnight Sun Voyage', route: 'Oslo → Bergen → Flåm → Geiranger', price: '$3,890', duration: '7 Days / 6 Nights', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80', highlights: ['🚂 Flåm Railway', '🚢 Fjord Cruise', '🇳🇴 Bryggen Wharf', '🧗 Waterfall Hike'], tag: 'Nordic Wilderness' },
                    { id: 'pkg-17', title: '6D/5N Vietnam Dragon Bay & Hanoi Cultural Trek', route: 'Hanoi → Ha Long Bay → Hoi An', price: '$1,290', duration: '6 Days / 5 Nights', image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80', highlights: ['🚢 5★ Ha Long Cruise', '🏮 Hoi An Lanterns', '🍜 Street Food', '🌉 Golden Bridge'], tag: 'Culture & Nature' },
                    { id: 'pkg-18', title: '8D/7N South Africa Cape Town & Garden Route', route: 'Cape Town → Stellenbosch → Knysna', price: '$3,450', duration: '8 Days / 7 Nights', image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80', highlights: ['⛰️ Table Mountain', '🐧 Boulders Beach', '🍷 Wine Tasting', '🐘 Safari Drive'], tag: 'Coastal Safari' },
                    { id: 'pkg-19', title: '7D/6N Egypt Pyramids & Nile Luxury River Cruise', route: 'Cairo → Luxor → Aswan → Abu Simbel', price: '$2,780', duration: '7 Days / 6 Nights', image: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=800&q=80', highlights: ['🐫 Pyramids & Sphinx', '🚢 5★ Nile Cruise', '🏛️ Valley of Kings', '⛵ Felucca Sunset'], tag: 'Ancient Empires' },
                  ].map(item => (
                    <div key={item.id} className="rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group">
                      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />
                        <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-emerald-950 shadow-sm">{item.tag}</span>
                        <div className="absolute bottom-3 left-3 text-xs font-medium text-emerald-200">⏱️ {item.duration}</div>
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <h4 className="font-bold text-base text-slate-900 line-clamp-2 leading-snug group-hover:text-emerald-700 transition-colors">{item.title}</h4>
                          <p className="text-xs text-slate-500">{item.route}</p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {item.highlights.map((hl, i) => (
                              <span key={i} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-medium">{hl}</span>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                          <span className="text-xl font-mono font-bold text-slate-900">{item.price} <span className="text-[10px] text-slate-400 font-normal">/ person</span></span>
                          <button onClick={() => { setBookedNotice(`Reflect AI booked "${item.title}" (${item.price})`); setTimeout(() => setBookedNotice(null), 5000); }} className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-bold text-xs transition-all active:scale-95 cursor-pointer">Book Package</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </main>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* 🚌 CATEGORY 7: BUSES NICHE UI UX                              */}
        {/* ------------------------------------------------------------- */}
        {category === 'Buses' && (
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-violet-950 via-slate-900 to-slate-950 text-white border-b border-violet-900/50 px-4 md:px-8 py-8">
              <div className="max-w-[1920px] mx-auto space-y-3">
                <div className="flex items-center space-x-2 text-xs font-semibold text-violet-300">
                  <Bus className="w-4 h-4 text-violet-400" />
                  <span>Intercity & Express Coach Search</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-serif italic text-white">Bus Routes & Express Coaches</h1>
                <p className="text-xs md:text-sm text-violet-200/80 max-w-3xl">
                  Route: <strong>{busFrom} → {busTo}</strong> • Date: {busDate} • Class: {busClass}
                </p>
                <div className="pt-2 flex items-center flex-wrap gap-2 text-xs border-t border-violet-900/60 mt-3">
                  {renderCountryLocationDropdownButton('', true, false, 'buses-subbar', 'violet')}
                  <span className="px-3 py-1 rounded-full bg-violet-500/20 border border-violet-400/40 text-violet-200 font-bold">🇯🇵 Japan Express</span>
                  <span className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/40 text-purple-300 font-semibold">Currency: <strong>¥ JPY</strong></span>
                  {['Tokyo→Kyoto', 'London→Paris', 'NYC→Boston', 'Delhi→Jaipur'].map(c => (
                    <button key={c} onClick={() => { const [f, t] = c.split('→'); setBusFrom(f); setBusTo(t); }} className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white/80 hover:text-white transition-all cursor-pointer">{c}</button>
                  ))}
                </div>
              </div>
            </div>

            <main className="max-w-[1920px] mx-auto px-4 md:px-8 flex flex-col md:flex-row gap-6">
              <aside className="hidden md:block w-72 lg:w-80 shrink-0 space-y-5">
                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-5 text-xs sticky top-24 max-h-[85vh] overflow-y-auto scrollbar-thin">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-2">
                      <Filter className="w-4 h-4 text-violet-600" />
                      <span>Bus Filters</span>
                    </h3>
                    <button
                      onClick={() => {
                        setSelectedBusAC([]);
                        setSelectedBusSeatTypes([]);
                        setSelectedBusPickupTimes([]);
                        setSelectedBusPickupPoints([]);
                        setSelectedBusDropPoints([]);
                        setSelectedBusDropTimes([]);
                        setSelectedBusOperators([]);
                        setBusMinPrice(15);
                        setBusMaxPrice(200);
                      }}
                      className="text-[11px] text-violet-700 hover:underline font-semibold cursor-pointer"
                    >
                      Reset All
                    </button>
                  </div>

                  {/* 1. Price Range */}
                  <div className="space-y-3 pb-5 border-b border-slate-100">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-slate-800">Price (per seat)</h4>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1">
                        <label className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Min</label>
                        <div className="flex items-center mt-0.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50">
                          <span className="text-[11px] text-slate-400 mr-1">$</span>
                          <input
                            type="number"
                            min={15}
                            max={busMaxPrice - 5}
                            step={5}
                            value={busMinPrice}
                            onChange={e => setBusMinPrice(Math.max(15, Math.min(Number(e.target.value), busMaxPrice - 5)))}
                            className="w-full bg-transparent border-none outline-none text-xs font-mono font-bold text-slate-800"
                          />
                        </div>
                      </div>
                      <span className="text-slate-300 mt-4 font-bold">—</span>
                      <div className="flex-1">
                        <label className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Max</label>
                        <div className="flex items-center mt-0.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50">
                          <span className="text-[11px] text-slate-400 mr-1">$</span>
                          <input
                            type="number"
                            min={busMinPrice + 5}
                            max={200}
                            step={5}
                            value={busMaxPrice}
                            onChange={e => setBusMaxPrice(Math.min(200, Math.max(Number(e.target.value), busMinPrice + 5)))}
                            className="w-full bg-transparent border-none outline-none text-xs font-mono font-bold text-slate-800"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="relative h-6 flex items-center">
                      <div className="absolute inset-x-0 h-1.5 rounded-full bg-slate-200" />
                      <div
                        className="absolute h-1.5 rounded-full bg-gradient-to-r from-violet-500 to-purple-500"
                        style={{
                          left: `${((busMinPrice - 15) / (200 - 15)) * 100}%`,
                          right: `${100 - ((busMaxPrice - 15) / (200 - 15)) * 100}%`,
                        }}
                      />
                      <input
                        type="range"
                        min={15}
                        max={200}
                        step={5}
                        value={busMinPrice}
                        onChange={e => setBusMinPrice(Math.min(Number(e.target.value), busMaxPrice - 5))}
                        className="absolute inset-x-0 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-violet-500 [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:z-10"
                      />
                      <input
                        type="range"
                        min={15}
                        max={200}
                        step={5}
                        value={busMaxPrice}
                        onChange={e => setBusMaxPrice(Math.max(Number(e.target.value), busMinPrice + 5))}
                        className="absolute inset-x-0 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-violet-500 [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:z-20"
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400">
                      <span>$15</span>
                      <span>$100</span>
                      <span>$200</span>
                    </div>
                  </div>

                  {/* 2. AC / Non-AC */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">AC Filter</h4>
                    {['Air Conditioned (AC)', 'Non Air Conditioned (Non-AC)'].map(ac => (
                      <label key={ac} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedBusAC.includes(ac)}
                          onChange={() => setSelectedBusAC(prev => prev.includes(ac) ? prev.filter(x => x !== ac) : [...prev, ac])}
                          className="accent-violet-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px]">{ac}</span>
                      </label>
                    ))}
                  </div>

                  {/* 3. Seat Type */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Seat Type</h4>
                    {[
                      'Sleeper (2+1)',
                      'Seater (2+2)',
                      'Semi-Sleeper',
                      'Luxury Recliner / Volvo',
                      'Electric Express Coach'
                    ].map(st => (
                      <label key={st} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedBusSeatTypes.includes(st)}
                          onChange={() => setSelectedBusSeatTypes(prev => prev.includes(st) ? prev.filter(x => x !== st) : [...prev, st])}
                          className="accent-violet-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px]">{st}</span>
                      </label>
                    ))}
                  </div>

                  {/* 4. Pickup Time */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Pickup Time</h4>
                    {[
                      'Early Morning (12 AM - 6 AM)',
                      'Morning (6 AM - 12 PM)',
                      'Afternoon (12 PM - 6 PM)',
                      'Evening / Night (6 PM - 12 AM)'
                    ].map(pt => (
                      <label key={pt} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedBusPickupTimes.includes(pt)}
                          onChange={() => setSelectedBusPickupTimes(prev => prev.includes(pt) ? prev.filter(x => x !== pt) : [...prev, pt])}
                          className="accent-violet-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px]">{pt}</span>
                      </label>
                    ))}
                  </div>

                  {/* 5. Pickup Point */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Pickup Point</h4>
                    <p className="text-[10px] text-slate-400 -mt-1">Boarding locations in {busFrom}</p>
                    {[
                      `${busFrom} (Main Station Terminal)`,
                      'Shinjuku Expressway Bus Terminal',
                      'Shibuya Mark City Hub',
                      'Ikebukuro Station Bus Stop',
                      'Haneda Airport Terminal 3 Hub'
                    ].map(pp => (
                      <label key={pp} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedBusPickupPoints.includes(pp)}
                          onChange={() => setSelectedBusPickupPoints(prev => prev.includes(pp) ? prev.filter(x => x !== pp) : [...prev, pp])}
                          className="accent-violet-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px] leading-tight">{pp}</span>
                      </label>
                    ))}
                  </div>

                  {/* 6. Drop Point */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Drop Point</h4>
                    <p className="text-[10px] text-slate-400 -mt-1">Dropping locations in {busTo}</p>
                    {[
                      `${busTo} (Hachijo Exit)`,
                      'Gion Highway Bus Stop',
                      'Osaka Umeda Bus Terminal',
                      'Namba OCAT Bus Center',
                      'Nagoya Station Highway Hub'
                    ].map(dp => (
                      <label key={dp} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedBusDropPoints.includes(dp)}
                          onChange={() => setSelectedBusDropPoints(prev => prev.includes(dp) ? prev.filter(x => x !== dp) : [...prev, dp])}
                          className="accent-violet-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px] leading-tight">{dp}</span>
                      </label>
                    ))}
                  </div>

                  {/* 7. Drop Time */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Drop Time</h4>
                    {[
                      'Early Morning (12 AM - 6 AM)',
                      'Morning (6 AM - 12 PM)',
                      'Afternoon (12 PM - 6 PM)',
                      'Evening / Night (6 PM - 12 AM)'
                    ].map(dt => (
                      <label key={dt} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedBusDropTimes.includes(dt)}
                          onChange={() => setSelectedBusDropTimes(prev => prev.includes(dt) ? prev.filter(x => x !== dt) : [...prev, dt])}
                          className="accent-violet-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px]">{dt}</span>
                      </label>
                    ))}
                  </div>

                  {/* 8. Bus Operator */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-slate-800">Operator</h4>
                    {['WILLER EXPRESS', 'FlixBus', 'Greyhound Gold', 'Meitetsu Highway', 'VIA Rail Coach'].map(op => (
                      <label key={op} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedBusOperators.includes(op)}
                          onChange={() => setSelectedBusOperators(prev => prev.includes(op) ? prev.filter(x => x !== op) : [...prev, op])}
                          className="accent-violet-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px]">{op}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </aside>

              {/* Bento Grid Results */}
              <div className="flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* AI Overview Trigger or Preferred Choice Card */}
                  {!enabledAiOverview['Buses'] ? (
                    <div className="md:col-span-2 rounded-3xl bg-gradient-to-r from-violet-500/10 via-violet-100/40 to-purple-500/10 border border-violet-300/80 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm hover:border-violet-400 transition-all">
                      <div className="flex items-center space-x-3.5">
                        <div className="p-3 rounded-2xl bg-violet-600 text-white shadow-md shadow-violet-600/20 shrink-0">
                          <Sparkles className="w-5 h-5 animate-pulse" />
                        </div>
                        <div className="space-y-0.5">
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-sm text-slate-900">AI Preferred Choice Overview</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-violet-200/80 text-violet-950 text-[10px] font-extrabold uppercase tracking-wider">Reflect Intelligence</span>
                          </div>
                          <p className="text-xs text-slate-600">Click to evaluate route timing, seat types (Sleeper/AC), and pickup points to generate AI's #1 express coach recommendation.</p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setLoadingAiOverview('Buses');
                          setTimeout(() => {
                            setEnabledAiOverview(prev => ({ ...prev, Buses: true }));
                            setLoadingAiOverview(null);
                          }, 750);
                        }}
                        disabled={loadingAiOverview === 'Buses'}
                        className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-violet-600 text-white font-extrabold text-xs transition-all active:scale-95 shadow-md shrink-0 flex items-center space-x-2 cursor-pointer disabled:opacity-80"
                      >
                        {loadingAiOverview === 'Buses' ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin text-violet-400" />
                            <span>Analyzing Requirements...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 text-violet-400" />
                            <span>Generate AI Overview</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <div className="md:col-span-2 rounded-3xl bg-violet-50/50 border border-violet-200/80 p-6 space-y-5 shadow-sm relative transition-all">
                      {/* Hide AI Overview Button */}
                      <button
                        onClick={() => setEnabledAiOverview(prev => ({ ...prev, Buses: false }))}
                        className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-violet-100/60 transition-all cursor-pointer z-20"
                        title="Hide AI Overview"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      {/* Top Bar */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-violet-200/60 pr-8">
                        <div className="flex items-center space-x-3">
                          <span className="p-2 rounded-xl bg-violet-600 text-white shadow-sm">
                            <Sparkles className="w-5 h-5" />
                          </span>
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-xs tracking-wider uppercase text-violet-900">#1 AI TOP RECOMMENDED COACH</span>
                              <span className="px-2 py-0.5 rounded-full bg-violet-200/60 text-violet-900 text-[10px] font-bold">⭐ 4.95 (520 reviews)</span>
                            </div>
                            <p className="text-xs text-slate-500 font-medium">Tokyo → Kyoto Overnight Sleeper Route</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 shrink-0">
                          <span className="px-3 py-1 rounded-xl bg-violet-100 text-violet-900 text-xs font-semibold flex items-center space-x-1 border border-violet-200">
                            <Check className="w-3.5 h-3.5" />
                            <span>Compare</span>
                          </span>
                          <span className="px-3 py-1 rounded-xl bg-violet-200 text-violet-950 font-extrabold text-xs">98% Match Score</span>
                          <div className="text-right pl-2">
                            <span className="text-2xl font-mono font-bold text-violet-900">$48</span>
                            <span className="text-xs text-slate-500 font-normal"> / seat</span>
                          </div>
                        </div>
                      </div>

                      {/* Main Section */}
                      <div className="flex flex-col lg:flex-row gap-6 items-start">
                        {/* Left Column: Side Image + Thumbnails */}
                        <div className="w-full lg:w-72 shrink-0 space-y-2">
                          <div className="relative h-48 sm:h-52 w-full rounded-2xl overflow-hidden shadow-sm group">
                            <img
                              src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80"
                              alt="WILLER EXPRESS Coach"
                              className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                            />
                            <span className="absolute bottom-2.5 right-2.5 text-[10px] font-medium px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-white">Photo 1 of 3</span>
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            <img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=300&q=80" className="h-14 w-full object-cover rounded-xl border-2 border-violet-500" alt="thumb1" />
                            <img src="https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=300&q=80" className="h-14 w-full object-cover rounded-xl border border-slate-200 hover:border-violet-400 transition-all cursor-pointer opacity-80 hover:opacity-100" alt="thumb2" />
                            <img src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=300&q=80" className="h-14 w-full object-cover rounded-xl border border-slate-200 hover:border-violet-400 transition-all cursor-pointer opacity-80 hover:opacity-100" alt="thumb3" />
                          </div>
                        </div>

                        {/* Right Column: Title + 4 Feature Cards */}
                        <div className="flex-1 space-y-3">
                          <div>
                            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
                              WILLER EXPRESS Executive Sleeper (Tokyo → Kyoto)
                            </h3>
                            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                              Japan's premium overnight sleeper bus with fully reclining cocoon seats, personal entertainment screens, and complimentary onboard amenity kit.
                            </p>
                          </div>

                          {/* 4 Feature Boxes Grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            <div className="p-3 rounded-2xl bg-white border border-violet-200/70 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-violet-800 uppercase flex items-center space-x-1">
                                <span>🛏️ SEATING COMFORT</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• Reclining Cocoon Sleeper Seat</li>
                                <li>• Privacy Canopy & Blanket</li>
                              </ul>
                            </div>

                            <div className="p-3 rounded-2xl bg-white border border-violet-200/70 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-violet-800 uppercase flex items-center space-x-1">
                                <span>📺 ENTERTAINMENT & POWER</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• Personal TV Touch Screen</li>
                                <li>• USB & 110V Power Outlet</li>
                              </ul>
                            </div>

                            <div className="p-3 rounded-2xl bg-white border border-violet-200/70 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-violet-800 uppercase flex items-center space-x-1">
                                <span>🕐 TIMING & SCHEDULE</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• Departs Tokyo 22:30 (Night)</li>
                                <li>• Arrives Kyoto 06:15 (Morning)</li>
                              </ul>
                            </div>

                            <div className="p-3 rounded-2xl bg-white border border-violet-200/70 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-violet-800 uppercase flex items-center space-x-1">
                                <span>🎒 AMENITIES & LUGGAGE</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• Complimentary Amenity Kit</li>
                                <li>• 2 Holds Luggage Included</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Bottom AI Recommendation Quote & Action */}
                      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                        <div className="flex-1 p-3.5 rounded-2xl bg-slate-950 text-white flex items-start space-x-3 shadow-md">
                          <Sparkles className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                          <div className="text-xs">
                            <span className="font-bold text-violet-400 text-[10px] tracking-wider uppercase block">WHY AI RECOMMENDED</span>
                            <span className="text-slate-300 italic">"Top-rated overnight coach with 150° cocoon reclining seats, personal entertainment, and high-speed transit between Tokyo & Kyoto."</span>
                          </div>
                        </div>
                        <button onClick={() => { setBookedNotice('Reflect AI booked "WILLER Executive Sleeper Tokyo→Kyoto" ($48)'); setTimeout(() => setBookedNotice(null), 5000); }} className="px-6 py-3 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white font-extrabold text-xs transition-all active:scale-95 shadow-md shadow-violet-600/20 cursor-pointer shrink-0 flex items-center justify-center space-x-2">
                          <Check className="w-4 h-4" />
                          <span>Reserve Seat ($48)</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Bento Grid Sub-Cards */}
                  {[
                    { id: 'bus-1', title: 'FlixBus Premium Express (London → Paris)', dep: '07:30', arr: '13:45', duration: '6h 15m', price: '$35', image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80', highlights: ['💺 Recliner', '📶 Free Wi-Fi', '🔌 Power Outlets', '🧳 Luggage'], tag: 'Best Value', operator: 'FlixBus' },
                    { id: 'bus-2', title: 'Greyhound Gold Luxury Coach (New York → Boston)', dep: '10:00', arr: '14:30', duration: '4h 30m', price: '$42', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80', highlights: ['🪑 Extra Legroom', '📺 TV Screen', '☕ Drinks', '🚻 Toilet'], tag: 'Premium', operator: 'Greyhound' },
                    { id: 'bus-3', title: 'Meitetsu Highway Express (Nagoya → Takayama)', dep: '08:00', arr: '10:40', duration: '2h 40m', price: '$28', image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80', highlights: ['🗻 Alpine Route', '🪟 Panoramic', '📶 Wi-Fi', '❄️ Climate'], tag: 'Scenic Route', operator: 'Meitetsu' },
                    { id: 'bus-4', title: 'Volvo Multi-Axle AC Sleeper (Delhi → Jaipur)', dep: '21:00', arr: '05:30', duration: '8h 30m', price: '$18', image: 'https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=800&q=80', highlights: ['🛏️ Sleeper Berth', '🧣 Blanket', '💧 Water', '🔌 Charger'], tag: 'Night Sleeper', operator: 'RSRTC Premium' },
                  ].map(item => (
                    <div key={item.id} className="rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group">
                      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />
                        <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-violet-950 shadow-sm">{item.tag}</span>
                        <div className="absolute bottom-3 left-3 text-xs font-medium text-violet-200">🚌 {item.operator} • {item.duration}</div>
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <h4 className="font-bold text-base text-slate-900 line-clamp-2 leading-snug group-hover:text-violet-700 transition-colors">{item.title}</h4>
                          <p className="text-xs text-slate-500">Dep {item.dep} → Arr {item.arr}</p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {item.highlights.map((hl, i) => (
                              <span key={i} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-medium">{hl}</span>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                          <span className="text-xl font-mono font-bold text-slate-900">{item.price} <span className="text-[10px] text-slate-400 font-normal">/ seat</span></span>
                          <button onClick={() => { setBookedNotice(`Reflect AI booked "${item.title}" (${item.price})`); setTimeout(() => setBookedNotice(null), 5000); }} className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-violet-600 text-white font-bold text-xs transition-all active:scale-95 cursor-pointer">Reserve Seat</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </main>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* 🏡 CATEGORY 8: HOMESTAYS & VILLAS NICHE UI UX                 */}
        {/* ------------------------------------------------------------- */}
        {category === 'Homestays & Villas' && (
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-slate-950 text-white border-b border-rose-900/50 px-4 md:px-8 py-8">
              <div className="max-w-[1920px] mx-auto space-y-3">
                <div className="flex items-center space-x-2 text-xs font-semibold text-rose-300">
                  <Home className="w-4 h-4 text-rose-400" />
                  <span>Premium Stays & Private Villa Search</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-serif italic text-white">Homestays & Villas</h1>
                <p className="text-xs md:text-sm text-rose-200/80 max-w-3xl">
                  Location: <strong>{homestayLocation || 'All Locations'}</strong> • Type: {homestayType} • Dates: {homestayDates}
                </p>
                <div className="pt-2 flex items-center flex-wrap gap-2 text-xs border-t border-rose-900/60 mt-3 relative">
                  {renderCountryLocationDropdownButton('', true, false, 'stays-subbar', 'rose')}
                  <div className="relative">
                    <button
                      onClick={() => {
                        const nextState = activeLocationTarget === 'homestay' ? null : 'homestay';
                        closeAllDropdowns();
                        setActiveLocationTarget(nextState);
                      }}
                      className="px-3 py-1 rounded-full bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-rose-200 font-bold flex items-center space-x-1.5 cursor-pointer transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5 text-rose-400" />
                      <span>{homestayLocation || 'Select Location'}</span>
                      <ChevronDown className="w-3 h-3 opacity-60 ml-0.5" />
                    </button>

                    {activeLocationTarget === 'homestay' && renderLocationPickerPopover(homestayLocation, (val) => setHomestayLocation(val), "Select Homestay Location", 'rose')}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 font-semibold flex items-center space-x-1">
                    <Building2 className="w-3 h-3 text-rose-400" />
                    <span>Type: <strong>{homestayType}</strong></span>
                  </span>
                  {HOMESTAY_PROPERTY_TYPES.map(t => (
                    <button
                      key={t.name}
                      onClick={() => setHomestayType(t.name)}
                      className={`px-2.5 py-1 rounded-full border transition-all cursor-pointer flex items-center space-x-1 ${homestayType === t.name
                          ? 'bg-rose-500 text-white font-bold border-rose-400 shadow-md'
                          : 'bg-white/10 hover:bg-white/20 border-white/20 text-white/80 hover:text-white'
                        }`}
                    >
                      <span>{t.icon}</span>
                      <span>{t.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <main className="max-w-[1920px] mx-auto px-4 md:px-8 flex flex-col md:flex-row gap-6">
              <aside className="hidden md:block w-72 lg:w-80 shrink-0 space-y-5">
                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-5 text-xs sticky top-24 max-h-[85vh] overflow-y-auto scrollbar-thin">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-2">
                      <Filter className="w-4 h-4 text-rose-600" />
                      <span>Stay Filters</span>
                    </h3>
                    <button
                      onClick={() => {
                        setSelectedHomestayTypes([]);

                        setSelectedHomestayAmenities([]);
                        setSelectedHomestayLocations([]);
                        setSelectedHomestayBookingPrefs([]);
                        setSelectedHomestayHouseRules([]);
                        setHomestayMinPrice(80);
                        setHomestayMaxPrice(2000);
                      }}
                      className="text-[11px] text-rose-700 hover:underline font-semibold cursor-pointer"
                    >
                      Reset All
                    </button>
                  </div>

                  {/* 1. Price Range (Min - Max) */}
                  <div className="space-y-3 pb-5 border-b border-slate-100">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-slate-800">Price (per night)</h4>
                    </div>
                    {/* Min / Max Input Fields */}
                    <div className="flex items-center gap-2">
                      <div className="flex-1">
                        <label className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Min</label>
                        <div className="flex items-center mt-0.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50">
                          <span className="text-[11px] text-slate-400 mr-1">$</span>
                          <input
                            type="number"
                            min={80}
                            max={homestayMaxPrice - 10}
                            step={10}
                            value={homestayMinPrice}
                            onChange={e => {
                              const v = Math.max(80, Math.min(Number(e.target.value), homestayMaxPrice - 10));
                              setHomestayMinPrice(v);
                            }}
                            className="w-full bg-transparent border-none outline-none text-xs font-mono font-bold text-slate-800"
                          />
                        </div>
                      </div>
                      <span className="text-slate-300 mt-4 font-bold">—</span>
                      <div className="flex-1">
                        <label className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Max</label>
                        <div className="flex items-center mt-0.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50">
                          <span className="text-[11px] text-slate-400 mr-1">$</span>
                          <input
                            type="number"
                            min={homestayMinPrice + 10}
                            max={2000}
                            step={10}
                            value={homestayMaxPrice}
                            onChange={e => {
                              const v = Math.min(2000, Math.max(Number(e.target.value), homestayMinPrice + 10));
                              setHomestayMaxPrice(v);
                            }}
                            className="w-full bg-transparent border-none outline-none text-xs font-mono font-bold text-slate-800"
                          />
                        </div>
                      </div>
                    </div>
                    {/* Dual Range Slider */}
                    <div className="relative h-6 flex items-center">
                      {/* Track background */}
                      <div className="absolute inset-x-0 h-1.5 rounded-full bg-slate-200" />
                      {/* Active range bar */}
                      <div
                        className="absolute h-1.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500"
                        style={{
                          left: `${((homestayMinPrice - 80) / (2000 - 80)) * 100}%`,
                          right: `${100 - ((homestayMaxPrice - 80) / (2000 - 80)) * 100}%`,
                        }}
                      />
                      {/* Min slider */}
                      <input
                        type="range"
                        min={80}
                        max={2000}
                        step={10}
                        value={homestayMinPrice}
                        onChange={e => {
                          const v = Math.min(Number(e.target.value), homestayMaxPrice - 10);
                          setHomestayMinPrice(v);
                        }}
                        className="absolute inset-x-0 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-rose-500 [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:z-10 [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-rose-500 [&::-moz-range-thumb]:shadow-md [&::-moz-range-thumb]:cursor-pointer"
                      />
                      {/* Max slider */}
                      <input
                        type="range"
                        min={80}
                        max={2000}
                        step={10}
                        value={homestayMaxPrice}
                        onChange={e => {
                          const v = Math.max(Number(e.target.value), homestayMinPrice + 10);
                          setHomestayMaxPrice(v);
                        }}
                        className="absolute inset-x-0 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-rose-500 [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:z-20 [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-rose-500 [&::-moz-range-thumb]:shadow-md [&::-moz-range-thumb]:cursor-pointer"
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400">
                      <span>$80</span>
                      <span>$1,000</span>
                      <span>$2,000</span>
                    </div>
                  </div>

                  {/* 2. Property Type */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Property Type</h4>
                    <div className="max-h-52 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin">
                      {HOMESTAY_PROPERTY_TYPES.map(t => (
                        <label key={t.name} className="flex items-center space-x-2 cursor-pointer hover:bg-slate-50 p-1 rounded-lg">
                          <input
                            type="checkbox"
                            checked={selectedHomestayTypes.includes(t.name)}
                            onChange={() => setSelectedHomestayTypes(prev => prev.includes(t.name) ? prev.filter(x => x !== t.name) : [...prev, t.name])}
                            className="accent-rose-600 rounded"
                          />
                          <span className="text-slate-700 text-[11px] flex items-center space-x-1.5">
                            <span>{t.icon}</span>
                            <span>{t.name}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* 3. Top Locations (dynamic based on selected city) */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Top Locations</h4>
                    <p className="text-[10px] text-slate-400 -mt-1">Popular areas in {homestayLocation || 'your destination'}</p>
                    {((): string[] => {
                      const cityKey = (homestayLocation || '').toLowerCase();
                      const locationMap: Record<string, string[]> = {
                        'kyoto': ['Gion / Geisha District', 'Arashiyama Bamboo Grove', 'Higashiyama Old Town', 'Downtown Kyoto', 'Uji Tea Hills'],
                        'tokyo': ['Shibuya / Harajuku', 'Shinjuku', 'Asakusa / Senso-ji', 'Roppongi', 'Ginza'],
                        'osaka': ['Dotonbori / Namba', 'Shinsekai', 'Umeda / Kita', 'Tennoji', 'Osaka Castle Area'],
                        'bali': ['Ubud Rice Terraces', 'Seminyak Beach', 'Canggu', 'Uluwatu Cliffs', 'Nusa Dua'],
                        'paris': ['Le Marais', 'Montmartre', 'Saint-Germain-des-Prés', 'Champs-Élysées', 'Latin Quarter'],
                        'london': ['Westminster', 'Covent Garden', 'Notting Hill', 'Shoreditch', 'South Bank'],
                        'new york': ['Manhattan Midtown', 'SoHo / Greenwich Village', 'Brooklyn Williamsburg', 'Upper East Side', 'Chelsea / High Line'],
                        'dubai': ['Downtown / Burj Khalifa', 'Dubai Marina', 'Palm Jumeirah', 'Jumeirah Beach', 'Deira Old Souk'],
                        'rome': ['Trastevere', 'Centro Storico', 'Monti', 'Testaccio', 'Vatican / Prati'],
                        'barcelona': ['Gothic Quarter', 'Eixample / Sagrada Família', 'El Born', 'Barceloneta Beach', 'Gràcia'],
                        'bangkok': ['Sukhumvit', 'Silom / Sathorn', 'Old Town / Rattanakosin', 'Khao San Road', 'Chatuchak'],
                        'istanbul': ['Sultanahmet / Old City', 'Beyoğlu / Taksim', 'Kadıköy', 'Beşiktaş', 'Üsküdar'],
                        'singapore': ['Marina Bay', 'Chinatown', 'Orchard Road', 'Sentosa Island', 'Kampong Glam'],
                        'goa': ['Baga / Calangute Beach', 'Panjim / Fontainhas', 'Anjuna', 'South Goa / Palolem', 'Old Goa Heritage'],
                        'jaipur': ['Hawa Mahal / Pink City', 'Amer Fort Area', 'C-Scheme / MI Road', 'Nahargarh Hills', 'Johari Bazaar'],
                        'mumbai': ['Colaba / Gateway of India', 'Bandra West', 'Juhu Beach', 'Powai Lake', 'Marine Drive / Nariman Point'],
                        'delhi': ['Connaught Place', 'Hauz Khas Village', 'Chandni Chowk / Old Delhi', 'Saket / Mehrauli', 'Aerocity'],
                        'maldives': ['North Malé Atoll', 'South Malé Atoll', 'Baa Atoll / Hanifaru', 'Ari Atoll', 'Lhaviyani Atoll'],
                        'santorini': ['Oia', 'Fira / Thira', 'Imerovigli', 'Kamari Beach', 'Akrotiri'],
                        'lisbon': ['Alfama', 'Bairro Alto', 'Belém', 'Chiado', 'LX Factory / Alcântara'],
                        'sydney': ['Circular Quay / The Rocks', 'Bondi Beach', 'Darling Harbour', 'Surry Hills', 'Manly'],
                        'cape town': ['V&A Waterfront', 'Camps Bay', 'Bo-Kaap', 'Constantia Wine Valley', 'Sea Point'],
                        'amsterdam': ['Jordaan', 'De Pijp', 'Canal Ring', 'Museumplein', 'Oud-West'],
                        'prague': ['Old Town / Staré Město', 'Malá Strana', 'Vinohrady', 'Žižkov', 'Prague Castle Area'],
                      };
                      // Match by checking if any key is included in the city string
                      const matched = Object.entries(locationMap).find(([key]) => cityKey.includes(key));
                      return matched ? matched[1] : ['City Center', 'Old Town / Heritage Quarter', 'Waterfront / Beach Area', 'Shopping District', 'Suburban Retreat'];
                    })().map(loc => (
                      <label key={loc} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedHomestayLocations.includes(loc)}
                          onChange={() => setSelectedHomestayLocations(prev =>
                            prev.includes(loc) ? prev.filter(x => x !== loc) : [...prev, loc]
                          )}
                          className="accent-rose-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px]">{loc}</span>
                      </label>
                    ))}
                  </div>

                  {/* 3. Amenities: Guests Love */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Amenities (Guests Love)</h4>
                    {[
                      'Balcony / Terrace',
                      'Fireplace',
                      'Caretaker',
                      'Swimming Pool',
                      'Wi-Fi',
                      'Spa',
                      'Kitchen Available',
                      'Room Service',
                      'Cafe & Bar',
                      'Barbeque',
                      'Elevator / Lift',
                      'Bonfire',
                      'Parking',
                      'Restaurant',
                      'Airport & Railway Transfers'
                    ].map(amenity => (
                      <label key={amenity} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedHomestayAmenities.includes(amenity)}
                          onChange={() => setSelectedHomestayAmenities(prev =>
                            prev.includes(amenity) ? prev.filter(x => x !== amenity) : [...prev, amenity]
                          )}
                          className="accent-rose-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px]">{amenity}</span>
                      </label>
                    ))}
                  </div>

                  {/* 4. Booking Preferences */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Booking Preferences</h4>
                    {[
                      'Instant Booking (No host approval)',
                      'Free Cancellation',
                      'Pay at Hotel / Property',
                      'Superhost Only'
                    ].map(pref => (
                      <label key={pref} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedHomestayBookingPrefs.includes(pref)}
                          onChange={() => setSelectedHomestayBookingPrefs(prev =>
                            prev.includes(pref) ? prev.filter(x => x !== pref) : [...prev, pref]
                          )}
                          className="accent-rose-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px]">{pref}</span>
                      </label>
                    ))}
                  </div>

                  {/* 5. House Rules */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">House Rules</h4>
                    {[
                      'Pets Allowed',
                      'Suitable for Events / Parties',
                      'Smoking Allowed',
                      'Couples Allowed'
                    ].map(rule => (
                      <label key={rule} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedHomestayHouseRules.includes(rule)}
                          onChange={() => setSelectedHomestayHouseRules(prev =>
                            prev.includes(rule) ? prev.filter(x => x !== rule) : [...prev, rule]
                          )}
                          className="accent-rose-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px]">{rule}</span>
                      </label>
                    ))}
                  </div>

                  {/* Price filter has been moved to the top of the sidebar */}
                </div>
              </aside>

              {/* Bento Grid Results */}
              <div className="flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* AI Overview Trigger or Preferred Choice Card */}
                  {!enabledAiOverview['Stays'] ? (
                    <div className="md:col-span-2 rounded-3xl bg-gradient-to-r from-rose-500/10 via-pink-100/40 to-rose-500/10 border border-rose-300/80 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm hover:border-rose-400 transition-all">
                      <div className="flex items-center space-x-3.5">
                        <div className="p-3 rounded-2xl bg-rose-600 text-white shadow-md shadow-rose-600/20 shrink-0">
                          <Sparkles className="w-5 h-5 animate-pulse" />
                        </div>
                        <div className="space-y-0.5">
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-sm text-slate-900">AI Preferred Choice Overview</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-rose-200/80 text-rose-950 text-[10px] font-extrabold uppercase tracking-wider">Reflect Intelligence</span>
                          </div>
                          <p className="text-xs text-slate-600">Click to analyze your stay location, guest amenities, and house rules to generate AI's #1 recommended property.</p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setLoadingAiOverview('Stays');
                          setTimeout(() => {
                            setEnabledAiOverview(prev => ({ ...prev, Stays: true }));
                            setLoadingAiOverview(null);
                          }, 750);
                        }}
                        disabled={loadingAiOverview === 'Stays'}
                        className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-rose-600 text-white font-extrabold text-xs transition-all active:scale-95 shadow-md shrink-0 flex items-center space-x-2 cursor-pointer disabled:opacity-80"
                      >
                        {loadingAiOverview === 'Stays' ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin text-rose-400" />
                            <span>Analyzing Requirements...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 text-rose-400" />
                            <span>Generate AI Overview</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <div className="md:col-span-2 rounded-3xl bg-rose-50/50 border border-rose-200/80 p-6 space-y-5 shadow-sm relative transition-all">
                      {/* Hide AI Overview Button */}
                      <button
                        onClick={() => setEnabledAiOverview(prev => ({ ...prev, Stays: false }))}
                        className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-rose-100/60 transition-all cursor-pointer z-20"
                        title="Hide AI Overview"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      {/* Top Bar */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-rose-200/60 pr-8">
                        <div className="flex items-center space-x-3">
                          <span className="p-2 rounded-xl bg-rose-600 text-white shadow-sm">
                            <Sparkles className="w-5 h-5" />
                          </span>
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-xs tracking-wider uppercase text-rose-900">#1 AI TOP RECOMMENDED STAY</span>
                              <span className="px-2 py-0.5 rounded-full bg-rose-200/60 text-rose-900 text-[10px] font-bold">⭐ 4.97 (312 reviews)</span>
                            </div>
                            <p className="text-xs text-slate-500 font-medium">Kyoto Gion District • 3 Bedrooms • 6 Guests</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 shrink-0">
                          <span className="px-3 py-1 rounded-xl bg-rose-100 text-rose-900 text-xs font-semibold flex items-center space-x-1 border border-rose-200">
                            <Check className="w-3.5 h-3.5" />
                            <span>Compare</span>
                          </span>
                          <span className="px-3 py-1 rounded-xl bg-rose-200 text-rose-950 font-extrabold text-xs">98% Match Score</span>
                          <div className="text-right pl-2">
                            <span className="text-2xl font-mono font-bold text-rose-900">$420</span>
                            <span className="text-xs text-slate-500 font-normal"> / night</span>
                          </div>
                        </div>
                      </div>

                      {/* Main Section */}
                      <div className="flex flex-col lg:flex-row gap-6 items-start">
                        {/* Left Column: Side Image + Thumbnails */}
                        <div className="w-full lg:w-72 shrink-0 space-y-2">
                          <div className="relative h-48 sm:h-52 w-full rounded-2xl overflow-hidden shadow-sm group">
                            <img
                              src="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80"
                              alt="Kyoto Machiya Villa"
                              className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                            />
                            <span className="absolute bottom-2.5 right-2.5 text-[10px] font-medium px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-white">Photo 1 of 3</span>
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            <img src="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=300&q=80" className="h-14 w-full object-cover rounded-xl border-2 border-rose-500" alt="thumb1" />
                            <img src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=300&q=80" className="h-14 w-full object-cover rounded-xl border border-slate-200 hover:border-rose-400 transition-all cursor-pointer opacity-80 hover:opacity-100" alt="thumb2" />
                            <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=300&q=80" className="h-14 w-full object-cover rounded-xl border border-slate-200 hover:border-rose-400 transition-all cursor-pointer opacity-80 hover:opacity-100" alt="thumb3" />
                          </div>
                        </div>

                        {/* Right Column: Title + 4 Feature Cards */}
                        <div className="flex-1 space-y-3">
                          <div>
                            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
                              Kyoto Gion Traditional Private Machiya Villa
                            </h3>
                            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                              Exquisite century-old machiya townhouse in Gion's geisha district, fully restored with tatami rooms, private garden, hinoki cypress bath, and curated kaiseki dining experience.
                            </p>
                          </div>

                          {/* 4 Feature Boxes Grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            <div className="p-3 rounded-2xl bg-white border border-rose-200/70 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-rose-800 uppercase flex items-center space-x-1">
                                <span>♨️ SPA & BATHING</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• Private Hinoki Cypress Bath</li>
                                <li>• Hydrotherapy Soaking Tub</li>
                              </ul>
                            </div>

                            <div className="p-3 rounded-2xl bg-white border border-rose-200/70 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-rose-800 uppercase flex items-center space-x-1">
                                <span>👨‍🍳 DINING & SERVICES</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• Private Chef Option</li>
                                <li>• Daily Housekeeping & Concierge</li>
                              </ul>
                            </div>

                            <div className="p-3 rounded-2xl bg-white border border-rose-200/70 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-rose-800 uppercase flex items-center space-x-1">
                                <span>🏡 PROPERTY FEATURES</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• Japanese Zen Courtyard Garden</li>
                                <li>• High-Speed Fiber Wi-Fi & AC</li>
                              </ul>
                            </div>

                            <div className="p-3 rounded-2xl bg-white border border-rose-200/70 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-rose-800 uppercase flex items-center space-x-1">
                                <span>🎌 EXCLUSIVE ACCESS</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• Gion Geisha District Location</li>
                                <li>• Superhost Instant Booking</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Bottom AI Recommendation Quote & Action */}
                      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                        <div className="flex-1 p-3.5 rounded-2xl bg-slate-950 text-white flex items-start space-x-3 shadow-md">
                          <Sparkles className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                          <div className="text-xs">
                            <span className="font-bold text-rose-400 text-[10px] tracking-wider uppercase block">WHY AI RECOMMENDED</span>
                            <span className="text-slate-300 italic">"Top-rated 5★ stay located 3 minutes from Shibuya with complimentary breakfast and indoor spa pool."</span>
                          </div>
                        </div>
                        <button onClick={() => { setBookedNotice('Reflect AI booked "Kyoto Gion Machiya Villa" ($420/night)'); setTimeout(() => setBookedNotice(null), 5000); }} className="px-6 py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs transition-all active:scale-95 shadow-md shadow-rose-600/20 cursor-pointer shrink-0 flex items-center justify-center space-x-2">
                          <Check className="w-4 h-4" />
                          <span>Reserve Stay ($420 / night)</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Bento Grid Sub-Cards */}
                  {[
                    { id: 'stay-1', title: 'Uluwatu Cliffside Infinity Pool Villa', location: 'Uluwatu, Bali', price: '$380/night', beds: '4 Bedrooms', image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80', highlights: ['🏊 Infinity Pool', '🌅 Ocean Sunset', '👨‍🍳 Private Chef', '🧖 Villa Spa'], tag: 'Luxury Verified', rating: '4.97' },
                    { id: 'stay-2', title: 'Tuscan Vineyard Estate & Olive Grove', location: 'Chianti, Tuscany', price: '$520/night', beds: '5 Bedrooms', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80', highlights: ['🍷 Private Vineyard', '🫒 Olive Tasting', '🏊 Pool & Garden', '🚗 Free Parking'], tag: 'Heritage Estate', rating: '4.95' },
                    { id: 'stay-3', title: 'Aspen Alpine Luxury Chalet & Hot Tub', location: 'Aspen, Colorado', price: '$680/night', beds: '4 Bedrooms', image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80', highlights: ['🛁 Hot Tub', '🏔️ Mountain Views', '🔥 Fireplace', '🎿 Ski-in/Ski-out'], tag: 'Mountain Retreat', rating: '4.93' },
                    { id: 'stay-4', title: 'Amalfi Coast Cliffside Mediterranean Villa', location: 'Positano, Italy', price: '$750/night', beds: '3 Bedrooms', image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80', highlights: ['🌊 Sea Terrace', '🍋 Lemon Grove', '🏊 Private Pool', '🚤 Boat Charter'], tag: 'Exclusive', rating: '4.98' },
                  ].map(item => (
                    <div key={item.id} className="rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group">
                      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />
                        <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-rose-950 shadow-sm">{item.tag}</span>
                        <span className="absolute top-3 right-3 text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-rose-300">⭐ {item.rating}</span>
                        <div className="absolute bottom-3 left-3 text-xs font-medium text-rose-200">🏠 {item.beds}</div>
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <h4 className="font-bold text-base text-slate-900 line-clamp-2 leading-snug group-hover:text-rose-700 transition-colors">{item.title}</h4>
                          <p className="text-xs text-slate-500">{item.location}</p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {item.highlights.map((hl, i) => (
                              <span key={i} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-medium">{hl}</span>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                          <span className="text-xl font-mono font-bold text-slate-900">{item.price}</span>
                          <button onClick={() => { setBookedNotice(`Reflect AI booked "${item.title}" (${item.price})`); setTimeout(() => setBookedNotice(null), 5000); }} className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-rose-600 text-white font-bold text-xs transition-all active:scale-95 cursor-pointer">Reserve Stay</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </main>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* 🚢 CATEGORY 9: CRUISE NICHE UI UX                             */}
        {/* ------------------------------------------------------------- */}
        {category === 'Cruise' && (
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-cyan-950 via-slate-900 to-slate-950 text-white border-b border-cyan-900/50 px-4 md:px-8 py-8">
              <div className="max-w-[1920px] mx-auto space-y-3">
                <div className="flex items-center space-x-2 text-xs font-semibold text-sky-300">
                  <Ship className="w-4 h-4 text-sky-400" />
                  <span>Ocean Voyage & Cruise Line Search</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-serif italic text-white">Cruise Voyages</h1>
                <p className="text-xs md:text-sm text-sky-200/80 max-w-3xl">
                  Departure: <strong>{cruiseDestination}</strong> • Disembark / Arrival: <strong>{cruiseArrivalPort}</strong> • Cruise Line: {cruiseLine} • Sail Month: {cruiseMonth}
                </p>
                <div className="pt-2 flex items-center flex-wrap gap-2 text-xs border-t border-sky-900/60 mt-3 relative">
                  {renderCountryLocationDropdownButton('', true, false, 'cruise-subbar', 'cyan')}
                  {/* Departure Port Picker */}
                  <div className="relative">
                    <button
                      onClick={() => {
                        const nextState = !showCruiseDepartureDropdown;
                        closeAllDropdowns();
                        setShowCruiseDepartureDropdown(nextState);
                      }}
                      className="px-3 py-1 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-200 font-bold flex items-center space-x-1.5 cursor-pointer transition-colors"
                    >
                      <Anchor className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Dep: {cruiseDestination || 'Select Departure Port'}</span>
                      <ChevronDown className="w-3 h-3 opacity-60 ml-0.5" />
                    </button>

                    {showCruiseDepartureDropdown && renderCruisePortPopover(cruiseDestination, (val) => setCruiseDestination(val), "Select Departure Port")}
                  </div>

                  {/* Arrival Port Picker */}
                  <div className="relative">
                    <button
                      onClick={() => {
                        const nextState = !showCruiseArrivalDropdown;
                        closeAllDropdowns();
                        setShowCruiseArrivalDropdown(nextState);
                      }}
                      className="px-3 py-1 rounded-full bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-200 font-bold flex items-center space-x-1.5 cursor-pointer transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5 text-sky-400" />
                      <span>Arr: {cruiseArrivalPort || 'Select Arrival Port'}</span>
                      <ChevronDown className="w-3 h-3 opacity-60 ml-0.5" />
                    </button>

                    {showCruiseArrivalDropdown && renderCruisePortPopover(cruiseArrivalPort, (val) => setCruiseArrivalPort(val), "Select Arrival / Disembarkation Port")}
                  </div>

                  <span className="px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-300 font-semibold">150 Mainstream Tourist Ports</span>
                </div>
              </div>
            </div>

            <main className="max-w-[1920px] mx-auto px-4 md:px-8 flex flex-col md:flex-row gap-6">
              <aside className="hidden md:block w-72 lg:w-80 shrink-0 space-y-5">
                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-5 text-xs sticky top-24 max-h-[85vh] overflow-y-auto scrollbar-thin">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-2">
                      <Filter className="w-4 h-4 text-sky-600" />
                      <span>Cruise Filters</span>
                    </h3>
                    <button
                      onClick={() => {
                        setSelectedCruiseSailingDates([]);
                        setCruiseMinPrice(350);
                        setCruiseMaxPrice(6000);
                        setSelectedCruiseDurations([]);
                        setSelectedCruiseDestinations([]);
                        setSelectedCruiseDeparturePorts([]);
                        setSelectedCruiseLines([]);
                        setSelectedCruiseShips([]);
                        setSelectedCruiseArrivalPorts([]);
                        setSelectedCruiseCabins([]);
                        setSelectedCruiseOccupancy([]);
                      }}
                      className="text-[11px] text-sky-700 hover:underline font-semibold cursor-pointer"
                    >
                      Reset All
                    </button>
                  </div>

                  {/* 1. Price Per Person */}
                  <div className="space-y-3 pb-5 border-b border-slate-100">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-slate-800">Price Per Person</h4>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1">
                        <label className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Min</label>
                        <div className="flex items-center mt-0.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50">
                          <span className="text-[11px] text-slate-400 mr-1">$</span>
                          <input
                            type="number"
                            min={350}
                            max={cruiseMaxPrice - 50}
                            step={50}
                            value={cruiseMinPrice}
                            onChange={e => setCruiseMinPrice(Math.max(350, Math.min(Number(e.target.value), cruiseMaxPrice - 50)))}
                            className="w-full bg-transparent border-none outline-none text-xs font-mono font-bold text-slate-800"
                          />
                        </div>
                      </div>
                      <span className="text-slate-300 mt-4 font-bold">—</span>
                      <div className="flex-1">
                        <label className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Max</label>
                        <div className="flex items-center mt-0.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50">
                          <span className="text-[11px] text-slate-400 mr-1">$</span>
                          <input
                            type="number"
                            min={cruiseMinPrice + 50}
                            max={6000}
                            step={50}
                            value={cruiseMaxPrice}
                            onChange={e => setCruiseMaxPrice(Math.min(6000, Math.max(Number(e.target.value), cruiseMinPrice + 50)))}
                            className="w-full bg-transparent border-none outline-none text-xs font-mono font-bold text-slate-800"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="relative h-6 flex items-center">
                      <div className="absolute inset-x-0 h-1.5 rounded-full bg-slate-200" />
                      <div
                        className="absolute h-1.5 rounded-full bg-gradient-to-r from-sky-500 to-cyan-500"
                        style={{
                          left: `${((cruiseMinPrice - 350) / (6000 - 350)) * 100}%`,
                          right: `${100 - ((cruiseMaxPrice - 350) / (6000 - 350)) * 100}%`,
                        }}
                      />
                      <input
                        type="range"
                        min={350}
                        max={6000}
                        step={50}
                        value={cruiseMinPrice}
                        onChange={e => setCruiseMinPrice(Math.min(Number(e.target.value), cruiseMaxPrice - 50))}
                        className="absolute inset-x-0 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-sky-500 [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:z-10"
                      />
                      <input
                        type="range"
                        min={350}
                        max={6000}
                        step={50}
                        value={cruiseMaxPrice}
                        onChange={e => setCruiseMaxPrice(Math.max(Number(e.target.value), cruiseMinPrice + 50))}
                        className="absolute inset-x-0 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-sky-500 [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:z-20"
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400">
                      <span>$350</span>
                      <span>$3,000</span>
                      <span>$6,000</span>
                    </div>
                  </div>

                  {/* 2. Sailing Dates */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Sailing Dates / Month</h4>
                    {[
                      'Oct 2026 (Autumn Sailings)',
                      'Nov 2026 (Thanksgiving Getaways)',
                      'Dec 2026 (Holiday & New Year Voyages)',
                      'Jan 2027 (Winter Caribbean Escape)',
                      'Feb 2027 (Valentine & Spring Voyages)',
                      'Mar 2027 (Spring Break Cruises)'
                    ].map(sd => (
                      <label key={sd} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCruiseSailingDates.includes(sd)}
                          onChange={() => setSelectedCruiseSailingDates(prev => prev.includes(sd) ? prev.filter(x => x !== sd) : [...prev, sd])}
                          className="accent-sky-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px] leading-tight">{sd}</span>
                      </label>
                    ))}
                  </div>

                  {/* 3. Duration */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Duration</h4>
                    {[
                      '1-3 Nights (Weekend Sampler)',
                      '4-5 Nights (Short Getaway)',
                      '6-8 Nights (Weeklong Voyage)',
                      '9-12 Nights (Extended Cruise)',
                      '13+ Nights (Transatlantic & Grand)'
                    ].map(d => (
                      <label key={d} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCruiseDurations.includes(d)}
                          onChange={() => setSelectedCruiseDurations(prev => prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d])}
                          className="accent-sky-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px]">{d}</span>
                      </label>
                    ))}
                  </div>

                  {/* 4. Destination */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Destination</h4>
                    {[
                      'Caribbean Islands',
                      'Bahamas & Perfect Day',
                      'Mediterranean & Greek Isles',
                      'Alaska Fjords & Glaciers',
                      'Nordic Fjords & Northern Lights',
                      'Asia & Japan Coastal',
                      'Hawaiian Islands',
                      'Bermuda'
                    ].map(dest => (
                      <label key={dest} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCruiseDestinations.includes(dest)}
                          onChange={() => setSelectedCruiseDestinations(prev => prev.includes(dest) ? prev.filter(x => x !== dest) : [...prev, dest])}
                          className="accent-sky-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px]">{dest}</span>
                      </label>
                    ))}
                  </div>

                  {/* 5. Departure Port */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Departure Port</h4>
                    {[
                      'PortMiami, Florida',
                      'Port Everglades (Fort Lauderdale)',
                      'Port Canaveral (Orlando)',
                      'Barcelona, Spain',
                      'Civitavecchia (Rome), Italy',
                      'Seattle, Washington',
                      'Yokohama (Tokyo), Japan',
                      'Singapore Cruise Centre'
                    ].map(dp => (
                      <label key={dp} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCruiseDeparturePorts.includes(dp)}
                          onChange={() => setSelectedCruiseDeparturePorts(prev => prev.includes(dp) ? prev.filter(x => x !== dp) : [...prev, dp])}
                          className="accent-sky-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px] leading-tight">{dp}</span>
                      </label>
                    ))}
                  </div>

                  {/* 6. Cruise Line */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Cruise Line</h4>
                    {[
                      'Royal Caribbean International',
                      'Norwegian Cruise Line (NCL)',
                      'Celebrity Cruises',
                      'Princess Cruises',
                      'MSC Cruises',
                      'Disney Cruise Line',
                      'Carnival Cruise Line',
                      'Viking Ocean Cruises'
                    ].map(cl => (
                      <label key={cl} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCruiseLines.includes(cl)}
                          onChange={() => setSelectedCruiseLines(prev => prev.includes(cl) ? prev.filter(x => x !== cl) : [...prev, cl])}
                          className="accent-sky-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px] leading-tight">{cl}</span>
                      </label>
                    ))}
                  </div>

                  {/* 7. Cruise Ship */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Cruise Ship</h4>
                    {[
                      'Icon of the Seas',
                      'Symphony of the Seas',
                      'Wonder of the Seas',
                      'Norwegian Prima',
                      'Celebrity Beyond',
                      'Sun Princess',
                      'MSC World Europa',
                      'Disney Wish'
                    ].map(cs => (
                      <label key={cs} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCruiseShips.includes(cs)}
                          onChange={() => setSelectedCruiseShips(prev => prev.includes(cs) ? prev.filter(x => x !== cs) : [...prev, cs])}
                          className="accent-sky-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px]">{cs}</span>
                      </label>
                    ))}
                  </div>

                  {/* 8. Arrival Port */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Arrival Port</h4>
                    {[
                      'Roundtrip (Same Port)',
                      'Nassau, Bahamas',
                      'CocoCay (Private Island)',
                      'Cozenul, Mexico',
                      'St. Thomas, USVI',
                      'Santorini, Greece',
                      'Juneau, Alaska',
                      'Southampton, UK'
                    ].map(ap => (
                      <label key={ap} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCruiseArrivalPorts.includes(ap)}
                          onChange={() => setSelectedCruiseArrivalPorts(prev => prev.includes(ap) ? prev.filter(x => x !== ap) : [...prev, ap])}
                          className="accent-sky-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px] leading-tight">{ap}</span>
                      </label>
                    ))}
                  </div>

                  {/* 9. Cabin Occupancy */}
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-semibold text-slate-800">Cabin Occupancy</h4>
                    {[
                      'Solo Occupancy (Single Traveler)',
                      'Double Occupancy (2 Guests)',
                      'Triple Occupancy (3 Guests)',
                      'Family Occupancy (4 Guests)',
                      'Large Group / Suite (5+ Guests)'
                    ].map(occ => (
                      <label key={occ} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCruiseOccupancy.includes(occ)}
                          onChange={() => setSelectedCruiseOccupancy(prev => prev.includes(occ) ? prev.filter(x => x !== occ) : [...prev, occ])}
                          className="accent-sky-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px] leading-tight">{occ}</span>
                      </label>
                    ))}
                  </div>

                  {/* 10. Cabin Category */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-slate-800">Cabin Category</h4>
                    {[
                      'Presidential / Owner\'s Suite',
                      'Grand Suite & Loft',
                      'Sunset / Oceanview Balcony',
                      'Exterior Oceanview Window',
                      'Interior Stateroom',
                      'Virtual Balcony Interior'
                    ].map(c => (
                      <label key={c} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCruiseCabins.includes(c)}
                          onChange={() => setSelectedCruiseCabins(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c])}
                          className="accent-sky-600 rounded"
                        />
                        <span className="text-slate-700 text-[11px]">{c}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </aside>

              {/* Bento Grid Results */}
              <div className="flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* AI Overview Trigger or Preferred Choice Card */}
                  {!enabledAiOverview['Cruise'] ? (
                    <div className="md:col-span-2 rounded-3xl bg-gradient-to-r from-sky-500/10 via-sky-100/40 to-blue-500/10 border border-sky-300/80 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm hover:border-sky-400 transition-all">
                      <div className="flex items-center space-x-3.5">
                        <div className="p-3 rounded-2xl bg-sky-600 text-white shadow-md shadow-sky-600/20 shrink-0">
                          <Sparkles className="w-5 h-5 animate-pulse" />
                        </div>
                        <div className="space-y-0.5">
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-sm text-slate-900">AI Preferred Choice Overview</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-sky-200/80 text-sky-950 text-[10px] font-extrabold uppercase tracking-wider">Reflect Intelligence</span>
                          </div>
                          <p className="text-xs text-slate-600">Click to analyze sailing dates, cabin occupancy, and cruise line preferences to generate AI's #1 curated voyage.</p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setLoadingAiOverview('Cruise');
                          setTimeout(() => {
                            setEnabledAiOverview(prev => ({ ...prev, Cruise: true }));
                            setLoadingAiOverview(null);
                          }, 750);
                        }}
                        disabled={loadingAiOverview === 'Cruise'}
                        className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-sky-600 text-white font-extrabold text-xs transition-all active:scale-95 shadow-md shrink-0 flex items-center space-x-2 cursor-pointer disabled:opacity-80"
                      >
                        {loadingAiOverview === 'Cruise' ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin text-sky-400" />
                            <span>Analyzing Requirements...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 text-sky-400" />
                            <span>Generate AI Overview</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <div className="md:col-span-2 rounded-3xl bg-sky-50/50 border border-sky-200/80 p-6 space-y-5 shadow-sm relative transition-all">
                      {/* Hide AI Overview Button */}
                      <button
                        onClick={() => setEnabledAiOverview(prev => ({ ...prev, Cruise: false }))}
                        className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-sky-100/60 transition-all cursor-pointer z-20"
                        title="Hide AI Overview"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      {/* Top Bar */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-sky-200/60 pr-8">
                        <div className="flex items-center space-x-3">
                          <span className="p-2 rounded-xl bg-sky-600 text-white shadow-sm">
                            <Sparkles className="w-5 h-5" />
                          </span>
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-xs tracking-wider uppercase text-sky-900">#1 AI TOP RECOMMENDED VOYAGE</span>
                              <span className="px-2 py-0.5 rounded-full bg-sky-200/60 text-sky-900 text-[10px] font-bold">⭐ 4.96 (1,240 reviews)</span>
                            </div>
                            <p className="text-xs text-slate-500 font-medium">Royal Caribbean International • Symphony of the Seas</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 shrink-0">
                          <span className="px-3 py-1 rounded-xl bg-sky-100 text-sky-900 text-xs font-semibold flex items-center space-x-1 border border-sky-200">
                            <Check className="w-3.5 h-3.5" />
                            <span>Compare</span>
                          </span>
                          <span className="px-3 py-1 rounded-xl bg-sky-200 text-sky-950 font-extrabold text-xs">98% Match Score</span>
                          <div className="text-right pl-2">
                            <span className="text-2xl font-mono font-bold text-sky-900">$1,450</span>
                            <span className="text-xs text-slate-500 font-normal"> / person</span>
                          </div>
                        </div>
                      </div>

                      {/* Main Section */}
                      <div className="flex flex-col lg:flex-row gap-6 items-start">
                        {/* Left Column: Side Image + Thumbnails */}
                        <div className="w-full lg:w-72 shrink-0 space-y-2">
                          <div className="relative h-48 sm:h-52 w-full rounded-2xl overflow-hidden shadow-sm group">
                            <img
                              src="https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=800&q=80"
                              alt="Symphony of the Seas Cruise"
                              className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                            />
                            <span className="absolute bottom-2.5 right-2.5 text-[10px] font-medium px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-white">Photo 1 of 3</span>
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            <img src="https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=300&q=80" className="h-14 w-full object-cover rounded-xl border-2 border-sky-500" alt="thumb1" />
                            <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=300&q=80" className="h-14 w-full object-cover rounded-xl border border-slate-200 hover:border-sky-400 transition-all cursor-pointer opacity-80 hover:opacity-100" alt="thumb2" />
                            <img src="https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=300&q=80" className="h-14 w-full object-cover rounded-xl border border-slate-200 hover:border-sky-400 transition-all cursor-pointer opacity-80 hover:opacity-100" alt="thumb3" />
                          </div>
                        </div>

                        {/* Right Column: Title + 4 Feature Cards */}
                        <div className="flex-1 space-y-3">
                          <div>
                            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
                              7-Night Symphony of the Seas Eastern Caribbean
                            </h3>
                            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                              Miami → CocoCay → St. Thomas → Nassau → Miami • World's largest cruise ship featuring 18 decks, 7 distinct neighborhoods, robotic bartenders, surf simulators, and Broadway-scale theater productions.
                            </p>
                          </div>

                          {/* 4 Feature Boxes Grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            <div className="p-3 rounded-2xl bg-white border border-sky-200/70 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-sky-800 uppercase flex items-center space-x-1">
                                <span>⚓ PORTS & ITINERARY</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• Miami Departure & Return</li>
                                <li>• CocoCay Private Island Stop</li>
                              </ul>
                            </div>

                            <div className="p-3 rounded-2xl bg-white border border-sky-200/70 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-sky-800 uppercase flex items-center space-x-1">
                                <span>🍸 DINING & BEVERAGE</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• Unlimited Drinks Package</li>
                                <li>• 3 Specialty Dining Included</li>
                              </ul>
                            </div>

                            <div className="p-3 rounded-2xl bg-white border border-sky-200/70 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-sky-800 uppercase flex items-center space-x-1">
                                <span>🛏️ STATEROOM & CABIN</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• Oceanview Balcony Stateroom</li>
                                <li>• 24-Hour Room Service</li>
                              </ul>
                            </div>

                            <div className="p-3 rounded-2xl bg-white border border-sky-200/70 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-sky-800 uppercase flex items-center space-x-1">
                                <span>🎭 ONBOARD AMENITIES</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• Broadway Musical Shows</li>
                                <li>• Water Slides & Surf Simulator</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Bottom AI Recommendation Quote & Action */}
                      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                        <div className="flex-1 p-3.5 rounded-2xl bg-slate-950 text-white flex items-start space-x-3 shadow-md">
                          <Sparkles className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                          <div className="text-xs">
                            <span className="font-bold text-sky-400 text-[10px] tracking-wider uppercase block">WHY AI RECOMMENDED</span>
                            <span className="text-slate-300 italic">"Top-rated luxury cruise with balcony stateroom, unlimited drinks package, and exclusive access to CocoCay private island."</span>
                          </div>
                        </div>
                        <button onClick={() => { setBookedNotice('Reflect AI booked "Symphony of the Seas 7-Night Caribbean" ($1,450/person)'); setTimeout(() => setBookedNotice(null), 5000); }} className="px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-xs transition-all active:scale-95 shadow-md shadow-sky-600/20 cursor-pointer shrink-0 flex items-center justify-center space-x-2">
                          <Check className="w-4 h-4" />
                          <span>Book Voyage ($1,450 / person)</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Bento Grid Sub-Cards */}
                  {[
                    { id: 'cruise-1', title: '10-Night Greek Isles & Amalfi Coast Luxury Cruise', line: 'Celebrity Cruises', ports: 'Rome → Santorini → Mykonos → Athens', price: '$2,680', duration: '10 Nights', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80', highlights: ['⛵ 5 Cities', '🍷 Wine Sommelier', '🧖 Canyon Spa', '🌅 Veranda'], tag: 'Luxury' },
                    { id: 'cruise-2', title: '7-Night Alaska Inside Passage Glacier Expedition', line: 'Princess Cruises', ports: 'Seattle → Juneau → Skagway → Glacier Bay', price: '$1,890', duration: '7 Nights', image: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=800&q=80', highlights: ['🏔️ Glacier Bay', '🐋 Whales', '🍣 Dining', '🛁 Balcony'], tag: 'Expedition' },
                    { id: 'cruise-3', title: '5-Night Asia Coastal Explorer', line: 'MSC Cruises', ports: 'Singapore → Phuket → Penang → Langkawi', price: '$890', duration: '5 Nights', image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=800&q=80', highlights: ['🏖️ Beach Excursions', '🍜 Fusion Food', '🎰 Casino', '🏊 Pool'], tag: 'Quick Getaway' },
                    { id: 'cruise-4', title: '12-Night Norwegian Fjords Grand Expedition', line: 'Norwegian Cruise Line', ports: 'London → Bergen → Geiranger → Tromsø', price: '$3,200', duration: '12 Nights', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80', highlights: ['🌌 Northern Lights', '🏔️ Fjords', '🦞 Seafood', '🚣 Kayak'], tag: 'Grand Expedition' },
                  ].map(item => (
                    <div key={item.id} className="rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group">
                      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />
                        <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-sky-950 shadow-sm">{item.tag}</span>
                        <div className="absolute bottom-3 left-3 text-xs font-medium text-sky-200">🚢 {item.line} • {item.duration}</div>
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <h4 className="font-bold text-base text-slate-900 line-clamp-2 leading-snug group-hover:text-sky-700 transition-colors">{item.title}</h4>
                          <p className="text-xs text-slate-500">{item.ports}</p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {item.highlights.map((hl, i) => (
                              <span key={i} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-medium">{hl}</span>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                          <span className="text-xl font-mono font-bold text-slate-900">{item.price} <span className="text-[10px] text-slate-400 font-normal">/ person</span></span>
                          <button onClick={() => { setBookedNotice(`Reflect AI booked "${item.title}" (${item.price})`); setTimeout(() => setBookedNotice(null), 5000); }} className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-sky-600 text-white font-bold text-xs transition-all active:scale-95 cursor-pointer">Book Voyage</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </main>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* 🛂 CATEGORY 10: VISA NICHE UI UX                              */}
        {/* ------------------------------------------------------------- */}
        {category === 'Visa' && (
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-slate-950 text-white border-b border-blue-900/50 px-4 md:px-8 py-8">
              <div className="max-w-[1920px] mx-auto space-y-3">
                <div className="flex items-center space-x-2 text-xs font-semibold text-slate-300">
                  <BadgeCheck className="w-4 h-4 text-slate-400" />
                  <span>Visa Application & Processing Service</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-serif italic text-white">Visa Services</h1>
                <p className="text-xs md:text-sm text-slate-300/80 max-w-3xl">
                  Destination: <strong>{visaCountry}</strong> • Visa Type: {visaType} • Nationality: {applicantNationality}
                </p>
                <div className="pt-2 flex items-center flex-wrap gap-2 text-xs border-t border-slate-700/60 mt-3">
                  {renderCountryLocationDropdownButton('', true, false, 'visa-subbar', 'blue')}
                  <span className="px-3 py-1 rounded-full bg-slate-700/40 border border-slate-600/60 text-slate-200 font-bold">🇯🇵 Japan</span>
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 font-semibold">Processing: <strong>3-5 Days</strong></span>
                  {['Japan', 'Schengen', 'USA', 'UAE', 'UK', 'Australia'].map(c => (
                    <button key={c} onClick={() => setVisaCountry(c)} className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white/80 hover:text-white transition-all cursor-pointer">{c}</button>
                  ))}
                </div>
              </div>
            </div>

            <main className="max-w-[1920px] mx-auto px-4 md:px-8 flex flex-col md:flex-row gap-6">
              <aside className="hidden md:block w-72 lg:w-80 shrink-0 space-y-5">
                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-5 text-xs sticky top-24">
                  <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-2"><Filter className="w-4 h-4 text-slate-600" /><span>Visa Filters</span></h3>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-slate-700">Visa Category</h4>
                    {['Tourist EVisa', 'Business Visa', 'Student Visa', 'Transit Visa', 'Express Fast-Track'].map(t => (
                      <label key={t} className="flex items-center space-x-2 cursor-pointer">
                        <input type="checkbox" checked={selectedVisaTypes.includes(t)} onChange={() => setSelectedVisaTypes(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t])} className="accent-slate-600 rounded" />
                        <span className="text-slate-700">{t}</span>
                      </label>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-slate-700">Processing Speed</h4>
                    {['Express (24-48 Hours)', 'Standard (3-5 Days)', 'Economy (7-10 Days)'].map(s => (
                      <label key={s} className="flex items-center space-x-2 cursor-pointer">
                        <input type="checkbox" checked={selectedVisaSpeeds.includes(s)} onChange={() => setSelectedVisaSpeeds(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])} className="accent-slate-600 rounded" />
                        <span className="text-slate-700">{s}</span>
                      </label>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-slate-700">Entry Type</h4>
                    {['Single Entry', 'Double Entry', 'Multiple Entry'].map(e => (
                      <label key={e} className="flex items-center space-x-2 cursor-pointer">
                        <input type="checkbox" checked={selectedVisaEntries.includes(e)} onChange={() => setSelectedVisaEntries(prev => prev.includes(e) ? prev.filter(x => x !== e) : [...prev, e])} className="accent-slate-600 rounded" />
                        <span className="text-slate-700">{e}</span>
                      </label>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-slate-700">Max Processing Fee: <span className="text-slate-700 font-bold">${visaMaxPrice}</span></h4>
                    <input type="range" min={20} max={400} value={visaMaxPrice} onChange={e => setVisaMaxPrice(Number(e.target.value))} className="w-full accent-slate-600" />
                    <div className="flex justify-between text-[10px] text-slate-400"><span>$20</span><span>$400</span></div>
                  </div>
                </div>
              </aside>

              {/* Bento Grid Results */}
              <div className="flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* AI Overview Trigger or Preferred Choice Card */}
                  {!enabledAiOverview['Visa'] ? (
                    <div className="md:col-span-2 rounded-3xl bg-gradient-to-r from-blue-500/10 via-slate-100/40 to-blue-500/10 border border-slate-300/80 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm hover:border-slate-400 transition-all">
                      <div className="flex items-center space-x-3.5">
                        <div className="p-3 rounded-2xl bg-slate-900 text-white shadow-md shadow-slate-900/20 shrink-0">
                          <Sparkles className="w-5 h-5 animate-pulse text-amber-400" />
                        </div>
                        <div className="space-y-0.5">
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-sm text-slate-900">AI Preferred Choice Overview</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-slate-200/80 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider">Reflect Intelligence</span>
                          </div>
                          <p className="text-xs text-slate-600">Click to evaluate nationality requirements, entry types, and processing speeds to generate AI's #1 recommended visa service.</p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setLoadingAiOverview('Visa');
                          setTimeout(() => {
                            setEnabledAiOverview(prev => ({ ...prev, Visa: true }));
                            setLoadingAiOverview(null);
                          }, 750);
                        }}
                        disabled={loadingAiOverview === 'Visa'}
                        className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs transition-all active:scale-95 shadow-md shrink-0 flex items-center space-x-2 cursor-pointer disabled:opacity-80"
                      >
                        {loadingAiOverview === 'Visa' ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
                            <span>Analyzing Requirements...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 text-amber-400" />
                            <span>Generate AI Overview</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <div className="md:col-span-2 rounded-3xl bg-slate-50/50 border border-slate-300 p-6 space-y-5 shadow-sm relative transition-all">
                      {/* Hide AI Overview Button */}
                      <button
                        onClick={() => setEnabledAiOverview(prev => ({ ...prev, Visa: false }))}
                        className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-slate-200/60 transition-all cursor-pointer z-20"
                        title="Hide AI Overview"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      {/* Top Bar */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 pr-8">
                        <div className="flex items-center space-x-3">
                          <span className="p-2 rounded-xl bg-slate-900 text-white shadow-sm">
                            <Sparkles className="w-5 h-5 text-amber-400" />
                          </span>
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-xs tracking-wider uppercase text-slate-900">#1 AI TOP RECOMMENDED VISA SERVICE</span>
                              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">⚡ 99.4% Approval Rate</span>
                            </div>
                            <p className="text-xs text-slate-500 font-medium">Japan Ministry of Foreign Affairs • E-Visa Network</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 shrink-0">
                          <span className="px-3 py-1 rounded-xl bg-slate-100 text-slate-900 text-xs font-semibold flex items-center space-x-1 border border-slate-200">
                            <Check className="w-3.5 h-3.5" />
                            <span>Compare</span>
                          </span>
                          <span className="px-3 py-1 rounded-xl bg-slate-200 text-slate-950 font-extrabold text-xs">98% Match Score</span>
                          <div className="text-right pl-2">
                            <span className="text-2xl font-mono font-bold text-slate-900">$85</span>
                            <span className="text-xs text-slate-500 font-normal"> total fee</span>
                          </div>
                        </div>
                      </div>

                      {/* Main Section */}
                      <div className="flex flex-col lg:flex-row gap-6 items-start">
                        {/* Left Column: Side Image + Thumbnails */}
                        <div className="w-full lg:w-72 shrink-0 space-y-2">
                          <div className="relative h-48 sm:h-52 w-full rounded-2xl overflow-hidden shadow-sm group">
                            <img
                              src="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80"
                              alt="Japan Visa"
                              className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                            />
                            <span className="absolute bottom-2.5 right-2.5 text-[10px] font-medium px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-white">Photo 1 of 3</span>
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            <img src="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=300&q=80" className="h-14 w-full object-cover rounded-xl border-2 border-slate-900" alt="thumb1" />
                            <img src="https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=300&q=80" className="h-14 w-full object-cover rounded-xl border border-slate-200 hover:border-slate-400 transition-all cursor-pointer opacity-80 hover:opacity-100" alt="thumb2" />
                            <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=300&q=80" className="h-14 w-full object-cover rounded-xl border border-slate-200 hover:border-slate-400 transition-all cursor-pointer opacity-80 hover:opacity-100" alt="thumb3" />
                          </div>
                        </div>

                        {/* Right Column: Title + 4 Feature Cards */}
                        <div className="flex-1 space-y-3">
                          <div>
                            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
                              Japan 90-Day Multiple Entry Tourist EVisa
                            </h3>
                            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                              Complete end-to-end visa processing with document review, biometric appointment scheduling, embassy fee included, and real-time status tracking for US passport holders.
                            </p>
                          </div>

                          {/* 4 Feature Boxes Grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-slate-800 uppercase flex items-center space-x-1">
                                <span>📄 DOCUMENT VERIFICATION</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• Passport & Photo Review</li>
                                <li>• Financial Proof Checklist</li>
                              </ul>
                            </div>

                            <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-slate-800 uppercase flex items-center space-x-1">
                                <span>⏱️ PROCESSING TIME</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• 3 to 5 Business Days</li>
                                <li>• Real-Time SMS & Email Alerts</li>
                              </ul>
                            </div>

                            <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-slate-800 uppercase flex items-center space-x-1">
                                <span>🏛️ EMBASSY FEE & TAX</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• Official Consular Fee Included</li>
                                <li>• No Hidden Extra Charges</li>
                              </ul>
                            </div>

                            <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
                              <span className="text-[10px] font-bold tracking-wider text-slate-800 uppercase flex items-center space-x-1">
                                <span>📱 DIGITAL DELIVERABLE</span>
                              </span>
                              <ul className="text-xs text-slate-600 space-y-0.5">
                                <li>• Official PDF E-Visa QR Pass</li>
                                <li>• 90-Day Multiple Entry Valid</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Bottom AI Recommendation Quote & Action */}
                      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                        <div className="flex-1 p-3.5 rounded-2xl bg-slate-950 text-white flex items-start space-x-3 shadow-md">
                          <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <div className="text-xs">
                            <span className="font-bold text-amber-400 text-[10px] tracking-wider uppercase block">WHY AI RECOMMENDED</span>
                            <span className="text-slate-300 italic">"99.4% approval rate with automated document compliance check and 3-day turnaround time for US passport holders."</span>
                          </div>
                        </div>
                        <button onClick={() => { setBookedNotice('Reflect AI initiated "Japan 90-Day Tourist EVisa" application ($85)'); setTimeout(() => setBookedNotice(null), 5000); }} className="px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs transition-all active:scale-95 shadow-md shrink-0 flex items-center justify-center space-x-2">
                          <Check className="w-4 h-4" />
                          <span>Start Application ($85)</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Bento Grid Sub-Cards */}
                  {[
                    { id: 'visa-1', title: 'Schengen Area 90-Day Express Tourist Visa', country: 'France / Italy / Germany', price: '$120', processing: 'Express (48 Hours)', validity: '90 Days Multiple Entry', image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=80', highlights: ['🇪🇺 26 Countries', '⚡ Express', '📋 Full Support', '🏛️ Embassy'], tag: 'Express' },
                    { id: 'visa-2', title: 'UAE Dubai 30-Day Tourist EVisa', country: 'United Arab Emirates', price: '$65', processing: 'Standard (3 Days)', validity: '30 Days Single Entry', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80', highlights: ['🇦🇪 Online App', '📧 E-Visa', '🕐 3 Days', '✅ Auto Track'], tag: 'Fast Track' },
                    { id: 'visa-3', title: 'USA ESTA / B1-B2 Visa Application Service', country: 'United States', price: '$180', processing: 'Standard (5-7 Days)', validity: '2 Years Multiple Entry', image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=800&q=80', highlights: ['🇺🇸 ESTA + B1/B2', '📝 DS-160 Form', '📅 Interview Prep', '📄 Checklist'], tag: 'Full Service' },
                    { id: 'visa-4', title: 'UK 6-Month Standard Visitor Visa', country: 'United Kingdom', price: '$145', processing: 'Standard (3-5 Days)', validity: '6 Months Multiple Entry', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80', highlights: ['🇬🇧 Online App', '🏦 Financial Guide', '📸 Biometrics', '📧 Decision Alert'], tag: 'Standard' },
                  ].map(item => (
                    <div key={item.id} className="rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group">
                      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />
                        <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-slate-950 shadow-sm">{item.tag}</span>
                        <div className="absolute bottom-3 left-3 text-xs font-medium text-slate-200">⚡ {item.processing}</div>
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <h4 className="font-bold text-base text-slate-900 line-clamp-2 leading-snug group-hover:text-blue-700 transition-colors">{item.title}</h4>
                          <p className="text-xs text-slate-500">{item.country} • {item.validity}</p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {item.highlights.map((hl, i) => (
                              <span key={i} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-medium">{hl}</span>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                          <span className="text-xl font-mono font-bold text-slate-900">{item.price} <span className="text-[10px] text-slate-400 font-normal">total fee</span></span>
                          <button onClick={() => { setBookedNotice(`Reflect AI initiated "${item.title}" application (${item.price})`); setTimeout(() => setBookedNotice(null), 5000); }} className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-all active:scale-95 cursor-pointer">Start Application</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </main>
          </div>
        )}
      </div>
    );
  };

  const renderFooter = () => {
    return (
      <footer className="w-full bg-slate-50 text-slate-900 border-t border-slate-200/80 font-sans pt-16 pb-12 px-4 sm:px-8 relative z-20">
        <div className="max-w-[1920px] mx-auto space-y-12">
          {/* Top Row: Newsletter / AI Subscription Banner (Light Theme) */}
          <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-sky-50 via-amber-50/50 to-slate-100 border border-slate-200/80 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-md">
            <div className="space-y-2 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start space-x-2 text-amber-600 font-semibold text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4 animate-spin text-amber-500" />
                <span>Reflect AI Price Alert & Fare Predictor</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-serif italic text-slate-900">Unlock Secret VIP Flight & Hotel Deals</h3>
              <p className="text-xs md:text-sm text-slate-600 max-w-xl">
                Get real-time price drop notifications, customized travel itineraries, and exclusive flash discounts generated by Reflect AI.
              </p>
            </div>
            <div className="w-full lg:w-auto flex flex-col sm:flex-row items-center gap-3">
              <div className="relative w-full sm:w-80">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-slate-800 transition-colors shadow-sm"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  setBookedNotice('Subscribed to Reflect AI VIP Travel Deals!');
                  setTimeout(() => setBookedNotice(null), 4000);
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm whitespace-nowrap transition-all shadow-lg active:scale-95 cursor-pointer"
              >
                Join VIP Club
              </button>
            </div>
          </div>

          {/* Main Footer Links Grid (5 Columns) */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 text-xs text-slate-600">
            {/* Column 1: Brand Info */}
            <div className="col-span-2 md:col-span-3 lg:col-span-1 space-y-4">
              <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setViewMode('home')}>
                <span className="text-2xl font-serif italic font-bold tracking-tight text-slate-900">Reflect.</span>
                <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 text-[10px] font-extrabold tracking-wider uppercase">AI ENGINE</span>
              </div>
              <p className="text-slate-600 leading-relaxed text-xs">
                Reflect AI is the next-generation travel engine orchestrating multi-modal flights, luxury stays, scenic trains, cruises, and local experiences globally.
              </p>
              <div className="flex items-center space-x-3 text-slate-600 pt-1">
                <a href="#globe" className="w-8 h-8 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center hover:bg-slate-900 hover:text-white transition-colors cursor-pointer">
                  <Globe className="w-4 h-4" />
                </a>
                <a href="#sparkles" className="w-8 h-8 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center hover:bg-slate-900 hover:text-white transition-colors cursor-pointer">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                </a>
                <a href="#shield" className="w-8 h-8 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center hover:bg-slate-900 hover:text-white transition-colors cursor-pointer">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                </a>
              </div>
            </div>

            {/* Column 2: Travel Products */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] border-b border-slate-200 pb-2">Travel Products</h4>
              <ul className="space-y-2">
                {[
                  { name: 'Flights & Airlines', cat: 'Flights' },
                  { name: 'Luxury Hotels & Resorts', cat: 'Hotels' },
                  { name: 'Villas & Homestays', cat: 'Homestays & Villas' },
                  { name: 'Holiday Tour Packages', cat: 'Holiday Packages' },
                  { name: 'Tours & Attractions', cat: 'Tours & Attractions' },
                  { name: 'High-Speed Trains', cat: 'Trains' },
                  { name: 'Intercity Bus Lines', cat: 'Buses' },
                  { name: 'Ocean & River Cruise', cat: 'Cruise' },
                  { name: 'Visa & Passport Assist', cat: 'Visa' },
                  { name: 'Global Car Rental', cat: 'Cars' },
                ].map((item) => (
                  <li key={item.name}>
                    <button
                      onClick={() => {
                        setSearchResultsCategory(item.cat as CategoryType);
                        setViewMode('results');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="hover:text-rose-600 transition-colors text-left cursor-pointer"
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Top Destinations */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] border-b border-slate-200 pb-2">Top Destinations</h4>
              <ul className="space-y-2">
                {[
                  'Tokyo & Kyoto, Japan',
                  'Paris & Riviera, France',
                  'New York & LA, USA',
                  'Dubai & Abu Dhabi, UAE',
                  'Rome & Venice, Italy',
                  'Sydney & Cairns, Australia',
                  'Bali & Komodo, Indonesia',
                  'London & Edinburgh, UK',
                  'Bangkok & Phuket, Thailand',
                  'Swiss Alps & Zurich, Switzerland'
                ].map((dest) => (
                  <li key={dest}>
                    <button
                      onClick={() => {
                        setSearchResultsCategory('Flights');
                        setToCity(dest);
                        setViewMode('results');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="hover:text-rose-600 transition-colors text-left cursor-pointer"
                    >
                      {dest}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Reflect AI Technology */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] border-b border-slate-200 pb-2">AI Intelligence</h4>
              <ul className="space-y-2">
                <li><span className="text-slate-900 font-semibold">Reflect AI Coordinator</span></li>
                <li><span className="hover:text-slate-900 transition-colors cursor-default">Autonomous Flight Routing</span></li>
                <li><span className="hover:text-slate-900 transition-colors cursor-default">Live Fare Predictor Model</span></li>
                <li><span className="hover:text-slate-900 transition-colors cursor-default">Smart Hotel Price Comparison</span></li>
                <li><span className="hover:text-slate-900 transition-colors cursor-default">Zero Booking Fee Guarantee</span></li>
                <li><span className="hover:text-slate-900 transition-colors cursor-default">MCP Agent Protocol Integration</span></li>
                <li><span className="hover:text-slate-900 transition-colors cursor-default">24/7 AI Travel Agent Assistant</span></li>
              </ul>
            </div>

            {/* Column 5: Company & Support */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] border-b border-slate-200 pb-2">Company & Legal</h4>
              <ul className="space-y-2">
                <li><a href="#about" className="hover:text-slate-900 transition-colors">About Reflect Inc.</a></li>
                <li><a href="#careers" className="hover:text-slate-900 transition-colors">Careers <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 font-bold text-[9px]">Hiring</span></a></li>
                <li><a href="#press" className="hover:text-slate-900 transition-colors">Press & Media Kit</a></li>
                <li><a href="#privacy" className="hover:text-slate-900 transition-colors">Privacy Policy</a></li>
                <li><a href="#terms" className="hover:text-slate-900 transition-colors">Terms of Service</a></li>
                <li><a href="#security" className="hover:text-slate-900 transition-colors">Security & ISO 27001</a></li>
                <li><a href="#help" className="hover:text-slate-900 transition-colors">Customer Help Desk</a></li>
                <li><a href="#api" className="hover:text-slate-900 transition-colors">Developer Agent API</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar: Trust Badges & Copyright */}
          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
            <div className="flex items-center space-x-4">
              <span>Payment Security:</span>
              <div className="flex items-center space-x-2 text-slate-700 font-semibold text-[10px]">
                <span className="px-2 py-0.5 rounded bg-white border border-slate-200 shadow-sm">VISA</span>
                <span className="px-2 py-0.5 rounded bg-white border border-slate-200 shadow-sm">Mastercard</span>
                <span className="px-2 py-0.5 rounded bg-white border border-slate-200 shadow-sm">AMEX</span>
                <span className="px-2 py-0.5 rounded bg-white border border-slate-200 shadow-sm">Apple Pay</span>
                <span className="px-2 py-0.5 rounded bg-white border border-slate-200 shadow-sm">Google Pay</span>
                <span className="px-2 py-0.5 rounded bg-white border border-slate-200 shadow-sm">Cryptocurrency</span>
              </div>
            </div>

            <div className="text-center md:text-right space-y-0.5">
              <div>© 2026 <strong>Reflect Travel Inc.</strong> All rights reserved.</div>
              <div className="text-[10px] text-slate-400">Powered by Reflect AI Autonomous Multi-Agent Engine • Certified IATA Partner</div>
            </div>
          </div>
        </div>
      </footer>
    );
  };

  if (viewMode === 'results') {
    return (
      <>
        {renderSearchResultsPage()}
        {renderFooter()}
        {renderAgentChatModal()}
        {/* Floating Agent Chat Trigger Button */}
        <button
          onClick={() => setShowAgentModal(true)}
          className="fixed bottom-6 right-6 z-40 px-4 py-3 rounded-full bg-slate-900 text-white border border-slate-700 font-bold text-xs sm:text-sm shadow-2xl flex items-center space-x-2.5 hover:scale-105 active:scale-95 transition-all cursor-pointer group"
        >
          <div className="w-6 h-6 rounded-full bg-amber-400 text-black flex items-center justify-center shrink-0">
            <Bot className="w-4 h-4" />
          </div>
          <span>AI Agent Mode</span>
          <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
        </button>
      </>
    );
  }

  if (viewMode === 'dashboard') {
    return (
      <>
        {renderDashboardPage()}
        {renderFooter()}
        {renderAgentChatModal()}
        {/* Floating Agent Chat Trigger Button */}
        <button
          onClick={() => setShowAgentModal(true)}
          className="fixed bottom-6 right-6 z-40 px-4 py-3 rounded-full bg-slate-900 text-white border border-slate-700 font-bold text-xs sm:text-sm shadow-2xl flex items-center space-x-2.5 hover:scale-105 active:scale-95 transition-all cursor-pointer group"
        >
          <div className="w-6 h-6 rounded-full bg-amber-400 text-black flex items-center justify-center shrink-0">
            <Bot className="w-4 h-4" />
          </div>
          <span>AI Agent Mode</span>
          <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
        </button>
      </>
    );
  }

  const isDarkMode = activeVideo === 5 || activeVideo === 9; // Deep Woods (Buses, Cars)
  const themeColor = isDarkMode ? '#182C41' : 'white';
  const oppositeThemeColor = isDarkMode ? 'white' : 'black';

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black font-serif">
      {/* Background Videos */}
      <div className="absolute inset-0 z-0">
        {VIDEOS.map((vid, idx) => (
          <video
            key={idx}
            src={vid.url}
            autoPlay
            muted
            loop
            playsInline
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${idx === activeVideo ? 'opacity-100' : 'opacity-0'
              }`}
          />
        ))}
      </div>

      {/* Transparent PNG Overlay */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        <img
          src={OVERLAY_IMAGE}
          alt="Overlay"
          className="absolute inset-0 w-full h-full object-cover animate-train-bob origin-center"
        />
      </div>

      {/* Content Layer (Zoomed out 20% / 80% scale while keeping background video 100% full screen) */}
      <div className="relative z-[2] w-full h-full flex flex-col pt-6 pb-6 px-4 md:px-12 sm:px-8 origin-top" style={{ zoom: 0.8 }}>
        {/* Navigation */}
        <nav className="flex items-center justify-between z-20">
          <div className="flex items-center space-x-2 text-white select-none">
            <svg viewBox="0 0 100 50" className="h-5 sm:h-6 w-auto fill-current">
              <path d="M 15,12 L 62,12 L 67,16 L 76,19 L 45,30 L 17,40 L 42,28 Z" />
            </svg>
            <span className="italic text-xl sm:text-2xl tracking-wide">Reflect.</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-3">
            {renderCountryLocationDropdownButton('', true, true, 'home-navbar')}
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserDropdown(!showUserDropdown)}
                  className="w-10 h-10 rounded-full liquid-glass bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-xl flex items-center justify-center text-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl cursor-pointer"
                  title={currentUser.name}
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-amber-200 text-black flex items-center justify-center font-bold text-xs shadow-inner">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                </button>

                {showUserDropdown && (
                  <div className="absolute right-0 mt-2.5 w-56 rounded-2xl liquid-glass bg-black/90 backdrop-blur-2xl border border-white/20 shadow-2xl p-2 z-50 animate-fade-in-up text-left text-white font-sans">
                    <div className="px-3 py-2 border-b border-white/10">
                      <div className="font-semibold text-xs text-white truncate">{currentUser.name}</div>
                      <div className="text-[10px] text-white/50 truncate">{currentUser.email}</div>
                    </div>

                    <button
                      onClick={() => {
                        setShowUserDropdown(false);
                        setViewMode('dashboard');
                      }}
                      className="w-full text-left px-3 py-2 mt-1 rounded-xl hover:bg-white/15 text-xs text-amber-200 flex items-center space-x-2 transition-colors cursor-pointer"
                    >
                      <LayoutDashboard className="w-3.5 h-3.5 text-amber-400" />
                      <span>Dashboard Page</span>
                    </button>

                    <button
                      onClick={handleSignOut}
                      className="w-full text-left px-3 py-2 mt-0.5 rounded-xl hover:bg-white/15 text-xs text-red-300 flex items-center space-x-2 transition-colors cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="liquid-glass rounded-full px-2 py-1.5">
                <button
                  onClick={() => {
                    setAuthMode('signup');
                    setShowAuthModal(true);
                  }}
                  className="font-sans text-sm bg-white text-black px-5 py-2 rounded-full font-medium hover:bg-white/90 transition-all active:scale-95 cursor-pointer shadow-lg"
                >
                  Get Started
                </button>
              </div>
            )}
          </div>

          {/* Mobile Nav Button */}
          <button
            className="md:hidden liquid-glass rounded-full p-2.5 relative w-10 h-10 flex items-center justify-center z-50 text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu
              className={`absolute w-5 h-5 transition-all duration-300 ${mobileMenuOpen ? 'rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'}`}
            />
            <X
              className={`absolute w-5 h-5 transition-all duration-300 ${mobileMenuOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0'}`}
            />
          </button>
        </nav>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-500 flex flex-col items-center justify-center ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
          style={{ transitionTimingFunction: 'cubic-bezier(0.4,0,0.2,1)' }}
        >
          <div className="flex flex-col items-center space-y-6">
            {currentUser ? (
              <div className="flex flex-col items-center space-y-3 font-sans text-white">
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-400 to-amber-200 text-black flex items-center justify-center font-bold text-xl shadow-xl">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <div className="text-base font-semibold">{currentUser.name}</div>
                <div className="text-xs text-white/50">{currentUser.email}</div>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setViewMode('dashboard');
                  }}
                  className="px-6 py-2 rounded-full bg-amber-400 text-black text-sm font-semibold hover:bg-amber-300 transition-all cursor-pointer shadow-lg flex items-center space-x-2"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>View Dashboard</span>
                </button>
                <button
                  onClick={() => {
                    handleSignOut();
                    setMobileMenuOpen(false);
                  }}
                  className="px-6 py-2.5 rounded-full bg-white/10 text-red-300 text-xs font-medium hover:bg-white/20 transition-all cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAuthMode('signup');
                  setShowAuthModal(true);
                }}
                className={`font-sans text-lg bg-white text-black px-8 py-3 rounded-full font-medium mt-4 transition-all duration-500 cursor-pointer`}
                style={{
                  transitionDelay: mobileMenuOpen ? `100ms` : '0ms',
                  transform: mobileMenuOpen ? 'scale(1)' : 'scale(0.9)',
                  opacity: mobileMenuOpen ? 1 : 0
                }}
              >
                Get Started
              </button>
            )}
          </div>
        </div>

        {/* Spacer & Hero Content */}
        <div
          className="flex-1 flex flex-col justify-center items-center text-center mt-12 md:mt-0 transition-colors duration-700"
          style={{ color: themeColor }}
        >
          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.1] max-w-4xl mb-6 md:mb-8 animate-fade-in-up">
            {HEADLINES[headlineIndex]}
          </h1>

          {/* 1. Flights Search Bar (Golden Hour - activeVideo === 0) */}
          {activeVideo === 0 && (
            <div className="w-full max-w-3xl mb-10 md:mb-14 px-2">
              {/* Trip Type & Cabin Class & Passengers Header Bar */}
              <div className="flex items-center justify-center space-x-3 mb-3 font-sans text-xs sm:text-sm relative flex-wrap gap-y-2">
                <button
                  type="button"
                  onClick={() => { closeAllDropdowns(); setTripType('roundtrip'); }}
                  className={`px-3.5 py-1 rounded-full transition-all duration-300 ${tripType === 'roundtrip'
                    ? 'bg-white/20 backdrop-blur-md font-medium shadow-sm'
                    : 'opacity-60 hover:opacity-100'
                    }`}
                >
                  Round trip
                </button>
                <button
                  type="button"
                  onClick={() => { closeAllDropdowns(); setTripType('oneway'); }}
                  className={`px-3.5 py-1 rounded-full transition-all duration-300 ${tripType === 'oneway'
                    ? 'bg-white/20 backdrop-blur-md font-medium shadow-sm'
                    : 'opacity-60 hover:opacity-100'
                    }`}
                >
                  One way
                </button>

                <span className="opacity-30">|</span>

                {/* Cabin Class Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      const nextState = !showCabinDropdown;
                      closeAllDropdowns();
                      setShowCabinDropdown(nextState);
                    }}
                    className="px-3.5 py-1 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all flex items-center space-x-1.5 opacity-90 hover:opacity-100 cursor-pointer"
                  >
                    <Armchair className="w-3.5 h-3.5" />
                    <span>{cabinClass}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${showCabinDropdown ? 'rotate-180' : ''}`} />
                  </button>

                  {showCabinDropdown && (
                    <div className="absolute left-0 mt-2 w-44 rounded-xl liquid-glass bg-black/85 backdrop-blur-2xl border border-white/15 shadow-2xl py-1 z-50 animate-fade-in-up text-left text-white">
                      {CABIN_CLASSES.map((cls) => (
                        <button
                          key={cls}
                          type="button"
                          onClick={() => {
                            setCabinClass(cls);
                            setShowCabinDropdown(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-xs hover:bg-white/15 transition-colors flex items-center justify-between cursor-pointer ${cabinClass === cls ? 'font-medium text-white bg-white/15' : 'text-white/70'
                            }`}
                        >
                          <span>{cls}</span>
                          {cabinClass === cls && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Headcount / Passengers Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      const nextState = !showPassengerDropdown;
                      closeAllDropdowns();
                      setShowPassengerDropdown(nextState);
                    }}
                    className="px-3.5 py-1 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all flex items-center space-x-1.5 opacity-90 hover:opacity-100 cursor-pointer"
                  >
                    <Users className="w-3.5 h-3.5" />
                    <span>{getPassengerLabel()}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${showPassengerDropdown ? 'rotate-180' : ''}`} />
                  </button>

                  {showPassengerDropdown && renderPassengerPopover()}
                </div>
              </div>

              {/* Main Bar */}
              <div className="liquid-glass rounded-2xl md:rounded-full p-2 sm:p-2.5 flex flex-col md:flex-row items-center gap-2 font-sans shadow-2xl backdrop-blur-xl relative !overflow-visible">
                {/* Where from Dropdown */}
                <div className="relative w-full md:w-1/3">
                  <div
                    onClick={() => {
                      const nextState = !showFromDropdown;
                      closeAllDropdowns();
                      setShowFromDropdown(nextState);
                    }}
                    className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <PlaneTakeoff className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input
                      type="text"
                      placeholder="Where from?"
                      value={fromCity}
                      onChange={(e) => {
                        setFromCity(e.target.value);
                        setShowFromDropdown(true);
                      }}
                      className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60 cursor-pointer"
                      style={{ color: themeColor }}
                    />
                    <ChevronDown className="w-3.5 h-3.5 opacity-50 shrink-0 ml-1" />
                  </div>

                  {showFromDropdown && (
                    <div className="absolute left-0 top-full mt-2 w-80 sm:w-96 rounded-2xl liquid-glass bg-black/90 backdrop-blur-2xl border border-white/20 shadow-2xl p-2 z-50 text-left text-white animate-fade-in-up">
                      <div className="max-h-64 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
                        {getFilteredAirports(fromCity).map((city, idx) => (
                          <button
                            key={`${city.code}-${idx}`}
                            type="button"
                            onClick={() => {
                              setFromCity(`${city.name} (${city.code})`);
                              setShowFromDropdown(false);
                            }}
                            className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/15 transition-colors flex items-center justify-between text-xs group cursor-pointer"
                          >
                            <div className="flex items-center space-x-2.5 min-w-0 pr-2">
                              <MapPin className="w-3.5 h-3.5 text-teal-400 group-hover:text-white shrink-0" />
                              <div className="min-w-0">
                                <div className="font-semibold text-white truncate flex items-center space-x-1.5">
                                  <span>{city.name}</span>
                                  {city.rank && (
                                    <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-amber-500/30 text-amber-300 border border-amber-400/40">
                                      {city.rank}
                                    </span>
                                  )}
                                </div>
                                <div className="text-[10px] text-white/60 truncate">
                                  {city.airportName ? `${city.airportName} • ` : ''}{city.country}
                                </div>
                              </div>
                            </div>
                            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-lg bg-teal-400/20 text-teal-300 border border-teal-400/30 shrink-0">
                              {city.code}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Swap Button */}
                <button
                  type="button"
                  onClick={handleSwapCities}
                  className="p-2 rounded-full hover:bg-white/10 transition-transform active:scale-95 shrink-0 opacity-70 hover:opacity-100 cursor-pointer"
                  title="Swap locations"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                </button>

                {/* Where to Dropdown */}
                <div className="relative w-full md:w-1/3">
                  <div
                    onClick={() => {
                      const nextState = !showToDropdown;
                      closeAllDropdowns();
                      setShowToDropdown(nextState);
                    }}
                    className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <PlaneLanding className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input
                      type="text"
                      placeholder="Where to?"
                      value={toCity}
                      onChange={(e) => {
                        setToCity(e.target.value);
                        setShowToDropdown(true);
                      }}
                      className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60 cursor-pointer"
                      style={{ color: themeColor }}
                    />
                    <ChevronDown className="w-3.5 h-3.5 opacity-50 shrink-0 ml-1" />
                  </div>

                  {showToDropdown && (
                    <div className="absolute left-0 top-full mt-2 w-80 sm:w-96 rounded-2xl liquid-glass bg-black/90 backdrop-blur-2xl border border-white/20 shadow-2xl p-2 z-50 text-left text-white animate-fade-in-up">
                      <div className="max-h-64 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
                        {getFilteredAirports(toCity).map((city, idx) => (
                          <button
                            key={`${city.code}-${idx}`}
                            type="button"
                            onClick={() => {
                              setToCity(`${city.name} (${city.code})`);
                              setShowToDropdown(false);
                            }}
                            className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/15 transition-colors flex items-center justify-between text-xs group cursor-pointer"
                          >
                            <div className="flex items-center space-x-2.5 min-w-0 pr-2">
                              <MapPin className="w-3.5 h-3.5 text-teal-400 group-hover:text-white shrink-0" />
                              <div className="min-w-0">
                                <div className="font-semibold text-white truncate flex items-center space-x-1.5">
                                  <span>{city.name}</span>
                                  {city.rank && (
                                    <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-amber-500/30 text-amber-300 border border-amber-400/40">
                                      {city.rank}
                                    </span>
                                  )}
                                </div>
                                <div className="text-[10px] text-white/60 truncate">
                                  {city.airportName ? `${city.airportName} • ` : ''}{city.country}
                                </div>
                              </div>
                            </div>
                            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-lg bg-teal-400/20 text-teal-300 border border-teal-400/30 shrink-0">
                              {city.code}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="hidden md:block w-[1px] h-6 bg-white/20" />

                {/* Date Selector & Dropdown */}
                <div className="relative w-full md:w-1/3">
                  <div
                    onClick={() => {
                      const nextState = !showDateDropdown;
                      closeAllDropdowns();
                      setShowDateDropdown(nextState);
                    }}
                    className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input
                      type="text"
                      placeholder={tripType === 'roundtrip' ? "Dates" : "Departure"}
                      onFocus={(e) => (e.target.type = "date")}
                      onBlur={(e) => !e.target.value && (e.target.type = "text")}
                      value={departDate}
                      onChange={(e) => setDepartDate(e.target.value)}
                      className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60 cursor-pointer"
                      style={{ color: themeColor }}
                    />
                    <ChevronDown className="w-3.5 h-3.5 opacity-50 shrink-0 ml-1" />
                  </div>

                  {showDateDropdown && (
                    <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl liquid-glass bg-black/85 backdrop-blur-2xl border border-white/15 shadow-2xl p-2 z-50 text-left text-white animate-fade-in-up">
                      <div className="text-[10px] uppercase tracking-wider text-white/50 px-3 py-1 font-semibold">Quick Date Ideas</div>
                      {DATE_PRESETS.map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => {
                            setDepartDate(preset.value);
                            setShowDateDropdown(false);
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/15 transition-colors flex items-center justify-between text-xs cursor-pointer"
                        >
                          <span>{preset.label}</span>
                          <span className="text-[10px] text-white/50">{preset.value}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Search Button */}
                <button
                  type="button"
                  onClick={() => {
                    setSearchResultsCategory('Flights');
                    setViewMode('results');
                  }}
                  className="w-full md:w-auto font-sans text-sm px-6 py-3 rounded-xl md:rounded-full font-medium whitespace-nowrap flex items-center justify-center space-x-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg shrink-0 cursor-pointer"
                  style={{
                    backgroundColor: themeColor,
                    color: oppositeThemeColor
                  }}
                >
                  <Search className="w-4 h-4" />
                  <span>Search Flights</span>
                </button>
              </div>
            </div>
          )}

          {/* 2. Hotel Search Bar (Still Water - activeVideo === 1) */}
          {activeVideo === 1 && (
            <div className="w-full max-w-3xl mb-10 md:mb-14 px-2 animate-fade-in-up">
              <div className="flex items-center justify-center space-x-3 mb-3 font-sans text-xs sm:text-sm relative">
                <span className="px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md font-medium flex items-center space-x-1.5 shadow-sm">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Hotel Reservations</span>
                </span>
              </div>

              <div className="liquid-glass rounded-2xl md:rounded-full p-2 sm:p-2.5 flex flex-col md:flex-row items-center gap-2 font-sans shadow-2xl backdrop-blur-xl relative !overflow-visible">
                {/* Destination / Hotel */}
                <div className="relative w-full md:w-1/3">
                  <div
                    onClick={() => {
                      const nextState = activeLocationTarget === 'hotel' ? null : 'hotel';
                      closeAllDropdowns();
                      setActiveLocationTarget(nextState);
                    }}
                    className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <Building2 className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input
                      type="text"
                      placeholder="Where are you staying?"
                      value={hotelLocation}
                      onFocus={() => {
                        closeAllDropdowns();
                        setActiveLocationTarget('hotel');
                      }}
                      onChange={(e) => {
                        setHotelLocation(e.target.value);
                        setActiveLocationTarget('hotel');
                      }}
                      className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60 cursor-pointer"
                      style={{ color: themeColor }}
                    />
                    <ChevronDown className="w-3.5 h-3.5 opacity-50 shrink-0 ml-1" />
                  </div>

                  {activeLocationTarget === 'hotel' && renderLocationPickerPopover(hotelLocation, (val) => setHotelLocation(val))}
                </div>

                <div className="hidden md:block w-[1px] h-6 bg-white/20" />

                {/* Dates */}
                <div className="relative w-full md:w-1/3">
                  <div className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors">
                    <Calendar className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input
                      type="text"
                      placeholder="Check-in — Check-out"
                      onFocus={(e) => (e.target.type = "date")}
                      onBlur={(e) => !e.target.value && (e.target.type = "text")}
                      value={hotelCheckIn}
                      onChange={(e) => setHotelCheckIn(e.target.value)}
                      className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60 cursor-pointer"
                      style={{ color: themeColor }}
                    />
                  </div>
                </div>

                <div className="hidden md:block w-[1px] h-6 bg-white/20" />

                {/* Guests / Headcount Dropdown */}
                <div className="relative w-full md:w-1/3">
                  <div
                    onClick={() => {
                      const nextState = !showPassengerDropdown;
                      closeAllDropdowns();
                      setShowPassengerDropdown(nextState);
                    }}
                    className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <Users className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <span className="text-sm cursor-pointer truncate" style={{ color: themeColor }}>
                      {getPassengerLabel()}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-50 shrink-0 ml-auto" />
                  </div>

                  {showPassengerDropdown && renderPassengerPopover()}
                </div>

                {/* Search Button */}
                <button
                  type="button"
                  onClick={() => {
                    setSearchResultsCategory('Hotels');
                    setViewMode('results');
                  }}
                  className="w-full md:w-auto font-sans text-sm px-6 py-3 rounded-xl md:rounded-full font-medium whitespace-nowrap flex items-center justify-center space-x-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg shrink-0 cursor-pointer"
                  style={{
                    backgroundColor: themeColor,
                    color: oppositeThemeColor
                  }}
                >
                  <Search className="w-4 h-4" />
                  <span>Search Hotels</span>
                </button>
              </div>
            </div>
          )}

          {/* Car Search Bar (Deep Woods - activeVideo === 9) */}
          {activeVideo === 9 && (
            <div className="w-full max-w-3xl mb-10 md:mb-14 px-2 animate-fade-in-up">
              <div className="flex items-center justify-center space-x-3 mb-3 font-sans text-xs sm:text-sm relative">
                <span className="px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md font-medium flex items-center space-x-1.5 shadow-sm">
                  <Car className="w-3.5 h-3.5" />
                  <span>Car Rental</span>
                </span>
                <span className="opacity-30">|</span>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      const nextState = !showPassengerDropdown;
                      closeAllDropdowns();
                      setShowPassengerDropdown(nextState);
                    }}
                    className="px-3.5 py-1 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all flex items-center space-x-1.5 opacity-90 hover:opacity-100 cursor-pointer"
                  >
                    <Users className="w-3.5 h-3.5" />
                    <span>{getPassengerLabel()}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${showPassengerDropdown ? 'rotate-180' : ''}`} />
                  </button>

                  {showPassengerDropdown && renderPassengerPopover()}
                </div>
              </div>

              <div className="liquid-glass rounded-2xl md:rounded-full p-2 sm:p-2.5 flex flex-col md:flex-row items-center gap-2 font-sans shadow-2xl backdrop-blur-xl relative !overflow-visible">
                {/* Pick-up Location */}
                <div className="relative w-full md:w-1/3">
                  <div
                    onClick={() => {
                      const nextState = activeLocationTarget === 'car' ? null : 'car';
                      closeAllDropdowns();
                      setActiveLocationTarget(nextState);
                    }}
                    className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <Car className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input
                      type="text"
                      placeholder="Pick-up City or Airport"
                      value={carLocation}
                      onFocus={() => {
                        closeAllDropdowns();
                        setActiveLocationTarget('car');
                      }}
                      onChange={(e) => {
                        setCarLocation(e.target.value);
                        setActiveLocationTarget('car');
                      }}
                      className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60 cursor-pointer"
                      style={{ color: themeColor }}
                    />
                    <ChevronDown className="w-3.5 h-3.5 opacity-50 shrink-0 ml-1" />
                  </div>

                  {activeLocationTarget === 'car' && renderLocationPickerPopover(carLocation, (val) => setCarLocation(val))}
                </div>

                <div className="hidden md:block w-[1px] h-6 bg-white/20" />

                {/* Rental Dates */}
                <div className="relative w-full md:w-1/3">
                  <div className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors">
                    <Calendar className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input
                      type="text"
                      placeholder="Pick-up — Drop-off Date"
                      onFocus={(e) => (e.target.type = "date")}
                      onBlur={(e) => !e.target.value && (e.target.type = "text")}
                      value={carDates}
                      onChange={(e) => setCarDates(e.target.value)}
                      className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60 cursor-pointer"
                      style={{ color: themeColor }}
                    />
                  </div>
                </div>

                <div className="hidden md:block w-[1px] h-6 bg-white/20" />

                {/* Car Type Dropdown */}
                <div className="relative w-full md:w-1/3">
                  <div
                    onClick={() => {
                      const nextState = !showCarTypeDropdown;
                      closeAllDropdowns();
                      setShowCarTypeDropdown(nextState);
                    }}
                    className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <Armchair className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <span className="text-sm truncate" style={{ color: themeColor }}>{carType}</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-50 shrink-0 ml-auto" />
                  </div>

                  {showCarTypeDropdown && (
                    <div className="absolute left-0 top-full mt-2 w-56 rounded-2xl liquid-glass bg-black/85 backdrop-blur-2xl border border-white/15 shadow-2xl p-2 z-50 text-left text-white animate-fade-in-up">
                      <div className="text-[10px] uppercase tracking-wider text-white/50 px-3 py-1 font-semibold">Vehicle Class</div>
                      {CAR_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => {
                            setCarType(type);
                            setShowCarTypeDropdown(false);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-xl hover:bg-white/15 transition-colors flex items-center justify-between text-xs cursor-pointer ${carType === type ? 'font-medium text-white bg-white/15' : 'text-white/70'
                            }`}
                        >
                          <span>{type}</span>
                          {carType === type && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Search Button */}
                <button
                  type="button"
                  onClick={() => {
                    setSearchResultsCategory('Cars');
                    setViewMode('results');
                  }}
                  className="w-full md:w-auto font-sans text-sm px-6 py-3 rounded-xl md:rounded-full font-medium whitespace-nowrap flex items-center justify-center space-x-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg shrink-0 cursor-pointer"
                  style={{
                    backgroundColor: themeColor,
                    color: oppositeThemeColor
                  }}
                >
                  <Search className="w-4 h-4" />
                  <span>Search Cars</span>
                </button>
              </div>
            </div>
          )}

          {/* Train Search Bar (Quiet Dawn - activeVideo === 6) */}
          {activeVideo === 6 && (
            <div className="w-full max-w-3xl mb-10 md:mb-14 px-2 animate-fade-in-up">
              <div className="flex items-center justify-center space-x-3 mb-3 font-sans text-xs sm:text-sm relative">
                <span className="px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md font-medium flex items-center space-x-1.5 shadow-sm">
                  <Train className="w-3.5 h-3.5" />
                  <span>Train Booking</span>
                </span>
                <span className="opacity-30">|</span>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      const nextState = !showPassengerDropdown;
                      closeAllDropdowns();
                      setShowPassengerDropdown(nextState);
                    }}
                    className="px-3.5 py-1 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all flex items-center space-x-1.5 opacity-90 hover:opacity-100 cursor-pointer"
                  >
                    <Users className="w-3.5 h-3.5" />
                    <span>{getPassengerLabel()}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${showPassengerDropdown ? 'rotate-180' : ''}`} />
                  </button>

                  {showPassengerDropdown && renderPassengerPopover()}
                </div>
              </div>

              <div className="liquid-glass rounded-2xl md:rounded-full p-2 sm:p-2.5 flex flex-col md:flex-row items-center gap-2 font-sans shadow-2xl backdrop-blur-xl relative !overflow-visible">
                {/* Station From */}
                <div className="relative w-full md:w-1/4">
                  <div className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors">
                    <Train className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input
                      type="text"
                      placeholder="From station"
                      value={trainFrom}
                      onChange={(e) => setTrainFrom(e.target.value)}
                      className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60"
                      style={{ color: themeColor }}
                    />
                  </div>
                </div>

                {/* Station To */}
                <div className="relative w-full md:w-1/4">
                  <div className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors">
                    <MapPin className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input
                      type="text"
                      placeholder="To station"
                      value={trainTo}
                      onChange={(e) => setTrainTo(e.target.value)}
                      className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60"
                      style={{ color: themeColor }}
                    />
                  </div>
                </div>

                <div className="hidden md:block w-[1px] h-6 bg-white/20" />

                {/* Travel Date */}
                <div className="relative w-full md:w-1/4">
                  <div className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors">
                    <Calendar className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input
                      type="text"
                      placeholder="Travel Date"
                      onFocus={(e) => (e.target.type = "date")}
                      onBlur={(e) => !e.target.value && (e.target.type = "text")}
                      value={trainDate}
                      onChange={(e) => setTrainDate(e.target.value)}
                      className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60 cursor-pointer"
                      style={{ color: themeColor }}
                    />
                  </div>
                </div>

                <div className="hidden md:block w-[1px] h-6 bg-white/20" />

                {/* Train Class Dropdown */}
                <div className="relative w-full md:w-1/4">
                  <div
                    onClick={() => {
                      const nextState = !showTrainClassDropdown;
                      closeAllDropdowns();
                      setShowTrainClassDropdown(nextState);
                    }}
                    className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <Armchair className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <span className="text-sm truncate" style={{ color: themeColor }}>{trainClass}</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-50 shrink-0 ml-auto" />
                  </div>

                  {showTrainClassDropdown && (
                    <div className="absolute left-0 top-full mt-2 w-56 rounded-2xl liquid-glass bg-black/85 backdrop-blur-2xl border border-white/15 shadow-2xl p-2 z-50 text-left text-white animate-fade-in-up">
                      <div className="text-[10px] uppercase tracking-wider text-white/50 px-3 py-1 font-semibold">Travel Class</div>
                      {TRAIN_CLASSES.map((cls) => (
                        <button
                          key={cls}
                          type="button"
                          onClick={() => {
                            setTrainClass(cls);
                            setShowTrainClassDropdown(false);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-xl hover:bg-white/15 transition-colors flex items-center justify-between text-xs cursor-pointer ${trainClass === cls ? 'font-medium text-white bg-white/15' : 'text-white/70'
                            }`}
                        >
                          <span>{cls}</span>
                          {trainClass === cls && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Search Button */}
                <button
                  type="button"
                  onClick={() => {
                    setSearchResultsCategory('Trains');
                    setViewMode('results');
                  }}
                  className="w-full md:w-auto font-sans text-sm px-6 py-3 rounded-xl md:rounded-full font-medium whitespace-nowrap flex items-center justify-center space-x-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg shrink-0 cursor-pointer"
                  style={{
                    backgroundColor: themeColor,
                    color: oppositeThemeColor
                  }}
                >
                  <Search className="w-4 h-4" />
                  <span>Search Trains</span>
                </button>
              </div>
            </div>
          )}

          {/* Homestays & Villas Search Bar (activeVideo === 2) */}
          {activeVideo === 2 && (
            <div className="w-full max-w-3xl mb-10 md:mb-14 px-2 animate-fade-in-up">
              <div className="flex items-center justify-center space-x-3 mb-3 font-sans text-xs sm:text-sm">
                <span className="px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md font-medium flex items-center space-x-1.5 shadow-sm">
                  <Home className="w-3.5 h-3.5" />
                  <span>Homestays & Villas</span>
                </span>
              </div>
              <div className="liquid-glass rounded-2xl md:rounded-full p-2 sm:p-2.5 flex flex-col md:flex-row items-center gap-2 font-sans shadow-2xl backdrop-blur-xl relative !overflow-visible">
                <div className="relative w-full md:w-1/3">
                  <div
                    onClick={() => {
                      const nextState = activeLocationTarget === 'homestay' ? null : 'homestay';
                      closeAllDropdowns();
                      setActiveLocationTarget(nextState);
                    }}
                    className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <MapPin className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input
                      type="text"
                      placeholder="Location"
                      value={homestayLocation}
                      onFocus={() => {
                        closeAllDropdowns();
                        setActiveLocationTarget('homestay');
                      }}
                      onChange={e => {
                        setHomestayLocation(e.target.value);
                        setActiveLocationTarget('homestay');
                      }}
                      className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60 cursor-pointer"
                      style={{ color: themeColor }}
                    />
                    <ChevronDown className="w-3.5 h-3.5 opacity-50 shrink-0 ml-1" />
                  </div>

                  {activeLocationTarget === 'homestay' && renderLocationPickerPopover(homestayLocation, (val) => setHomestayLocation(val))}
                </div>
                <div className="hidden md:block w-[1px] h-6 bg-white/20" />
                <div className="relative w-full md:w-1/3">
                  <div
                    onClick={() => {
                      const nextState = !showHomestayTypeDropdown;
                      closeAllDropdowns();
                      setShowHomestayTypeDropdown(nextState);
                    }}
                    className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <Building2 className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input
                      type="text"
                      placeholder="Property Type"
                      value={homestayType}
                      onFocus={() => {
                        closeAllDropdowns();
                        setShowHomestayTypeDropdown(true);
                      }}
                      onChange={e => {
                        setHomestayType(e.target.value);
                        setShowHomestayTypeDropdown(true);
                      }}
                      className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60 cursor-pointer"
                      style={{ color: themeColor }}
                    />
                    <ChevronDown className="w-3.5 h-3.5 opacity-50 shrink-0 ml-1" />
                  </div>

                  {showHomestayTypeDropdown && renderHomestayTypePopover()}
                </div>
                <div className="hidden md:block w-[1px] h-6 bg-white/20" />
                <div className="relative w-full md:w-1/3">
                  <div className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors">
                    <Calendar className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input type="text" placeholder="Check-in – Check-out" value={homestayDates} onChange={e => setHomestayDates(e.target.value)} className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60" style={{ color: themeColor }} />
                  </div>
                </div>
                <button type="button" onClick={() => { setSearchResultsCategory('Homestays & Villas'); setViewMode('results'); }} className="w-full md:w-auto font-sans text-sm px-6 py-3 rounded-xl md:rounded-full font-medium whitespace-nowrap flex items-center justify-center space-x-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg shrink-0 cursor-pointer" style={{ backgroundColor: themeColor, color: oppositeThemeColor }}>
                  <Search className="w-4 h-4" />
                  <span>Search Stays</span>
                </button>
              </div>
            </div>
          )}

          {/* Holiday Packages Search Bar (activeVideo === 3) */}
          {activeVideo === 3 && (
            <div className="w-full max-w-3xl mb-10 md:mb-14 px-2 animate-fade-in-up">
              <div className="flex items-center justify-center space-x-3 mb-3 font-sans text-xs sm:text-sm">
                <span className="px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md font-medium flex items-center space-x-1.5 shadow-sm">
                  <Palmtree className="w-3.5 h-3.5" />
                  <span>Holiday Packages</span>
                </span>
              </div>
              <div className="liquid-glass rounded-2xl md:rounded-full p-2 sm:p-2.5 flex flex-col md:flex-row items-center gap-2 font-sans shadow-2xl backdrop-blur-xl relative !overflow-visible">
                <div className="relative w-full md:w-1/3">
                  <div
                    onClick={() => {
                      const nextState = activeLocationTarget === 'package' ? null : 'package';
                      closeAllDropdowns();
                      setActiveLocationTarget(nextState);
                    }}
                    className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <MapPin className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input
                      type="text"
                      placeholder="Destination"
                      value={packageDestination}
                      onFocus={() => {
                        closeAllDropdowns();
                        setActiveLocationTarget('package');
                      }}
                      onChange={e => {
                        setPackageDestination(e.target.value);
                        setActiveLocationTarget('package');
                      }}
                      className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60 cursor-pointer"
                      style={{ color: themeColor }}
                    />
                    <ChevronDown className="w-3.5 h-3.5 opacity-50 shrink-0 ml-1" />
                  </div>

                  {activeLocationTarget === 'package' && renderLocationPickerPopover(packageDestination, (val) => setPackageDestination(val))}
                </div>
                <div className="hidden md:block w-[1px] h-6 bg-white/20" />
                <div className="relative w-full md:w-1/3">
                  <div
                    onClick={() => {
                      const nextState = !showPackageThemeDropdown;
                      closeAllDropdowns();
                      setShowPackageThemeDropdown(nextState);
                    }}
                    className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input
                      type="text"
                      placeholder="Package Theme"
                      value={packageTheme}
                      onFocus={() => {
                        closeAllDropdowns();
                        setShowPackageThemeDropdown(true);
                      }}
                      onChange={e => {
                        setPackageTheme(e.target.value);
                        setShowPackageThemeDropdown(true);
                      }}
                      className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60 cursor-pointer"
                      style={{ color: themeColor }}
                    />
                    <ChevronDown className="w-3.5 h-3.5 opacity-50 shrink-0 ml-1" />
                  </div>

                  {showPackageThemeDropdown && renderPackageThemePopover()}
                </div>
                <div className="hidden md:block w-[1px] h-6 bg-white/20" />
                <div className="relative w-full md:w-1/3">
                  <div className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors">
                    <Calendar className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input type="text" placeholder="Travel Month" value={packageMonth} onChange={e => setPackageMonth(e.target.value)} className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60" style={{ color: themeColor }} />
                  </div>
                </div>
                <button type="button" onClick={() => { setSearchResultsCategory('Holiday Packages'); setViewMode('results'); }} className="w-full md:w-auto font-sans text-sm px-6 py-3 rounded-xl md:rounded-full font-medium whitespace-nowrap flex items-center justify-center space-x-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg shrink-0 cursor-pointer" style={{ backgroundColor: themeColor, color: oppositeThemeColor }}>
                  <Search className="w-4 h-4" />
                  <span>Search Packages</span>
                </button>
              </div>
            </div>
          )}

          {/* Tours & Attractions Search Bar (activeVideo === 4) */}
          {activeVideo === 4 && (
            <div className="w-full max-w-3xl mb-10 md:mb-14 px-2 animate-fade-in-up">
              <div className="flex items-center justify-center space-x-3 mb-3 font-sans text-xs sm:text-sm">
                <span className="px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md font-medium flex items-center space-x-1.5 shadow-sm">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Tours & Attractions</span>
                </span>
              </div>
              <div className="liquid-glass rounded-2xl md:rounded-full p-2 sm:p-2.5 flex flex-col md:flex-row items-center gap-2 font-sans shadow-2xl backdrop-blur-xl relative !overflow-visible">
                <div className="relative w-full md:w-1/3">
                  <div
                    onClick={() => {
                      const nextState = activeLocationTarget === 'tour' ? null : 'tour';
                      closeAllDropdowns();
                      setActiveLocationTarget(nextState);
                    }}
                    className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <MapPin className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input
                      type="text"
                      placeholder="Destination / City"
                      value={tourDestination}
                      onFocus={() => {
                        closeAllDropdowns();
                        setActiveLocationTarget('tour');
                      }}
                      onChange={e => {
                        setTourDestination(e.target.value);
                        setActiveLocationTarget('tour');
                      }}
                      className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60 cursor-pointer"
                      style={{ color: themeColor }}
                    />
                    <ChevronDown className="w-3.5 h-3.5 opacity-50 shrink-0 ml-1" />
                  </div>

                  {activeLocationTarget === 'tour' && renderLocationPickerPopover(tourDestination, (val) => setTourDestination(val))}
                </div>
                <div className="hidden md:block w-[1px] h-6 bg-white/20" />
                <div className="relative w-full md:w-1/3">
                  <div
                    onClick={() => {
                      const nextState = !showTourCategoryDropdown;
                      closeAllDropdowns();
                      setShowTourCategoryDropdown(nextState);
                    }}
                    className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <Ticket className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input
                      type="text"
                      placeholder="Activity Category"
                      value={tourCategory}
                      onFocus={() => {
                        closeAllDropdowns();
                        setShowTourCategoryDropdown(true);
                      }}
                      onChange={e => {
                        setTourCategory(e.target.value);
                        setShowTourCategoryDropdown(true);
                      }}
                      className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60 cursor-pointer"
                      style={{ color: themeColor }}
                    />
                    <ChevronDown className="w-3.5 h-3.5 opacity-50 shrink-0 ml-1" />
                  </div>

                  {showTourCategoryDropdown && renderTourCategoryPopover()}
                </div>
                <div className="hidden md:block w-[1px] h-6 bg-white/20" />
                <div className="relative w-full md:w-1/3">
                  <div className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors">
                    <Calendar className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input type="text" placeholder="Activity Date" onFocus={(e) => (e.target.type = "date")} onBlur={(e) => !e.target.value && (e.target.type = "text")} value={tourDate} onChange={e => setTourDate(e.target.value)} className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60 cursor-pointer" style={{ color: themeColor }} />
                  </div>
                </div>
                <button type="button" onClick={() => { setSearchResultsCategory('Tours & Attractions'); setViewMode('results'); }} className="w-full md:w-auto font-sans text-sm px-6 py-3 rounded-xl md:rounded-full font-medium whitespace-nowrap flex items-center justify-center space-x-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg shrink-0 cursor-pointer" style={{ backgroundColor: themeColor, color: oppositeThemeColor }}>
                  <Search className="w-4 h-4" />
                  <span>Search Tours</span>
                </button>
              </div>
            </div>
          )}

          {/* Buses Search Bar (activeVideo === 5) */}
          {activeVideo === 5 && (
            <div className="w-full max-w-3xl mb-10 md:mb-14 px-2 animate-fade-in-up">
              <div className="flex items-center justify-center space-x-3 mb-3 font-sans text-xs sm:text-sm">
                <span className="px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md font-medium flex items-center space-x-1.5 shadow-sm">
                  <Bus className="w-3.5 h-3.5" />
                  <span>Bus Booking</span>
                </span>
              </div>
              <div className="liquid-glass rounded-2xl md:rounded-full p-2 sm:p-2.5 flex flex-col md:flex-row items-center gap-2 font-sans shadow-2xl backdrop-blur-xl relative !overflow-visible">
                <div className="relative w-full md:w-1/4">
                  <div className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors">
                    <Bus className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input type="text" placeholder="From" value={busFrom} onChange={e => setBusFrom(e.target.value)} className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60" style={{ color: themeColor }} />
                  </div>
                </div>
                <div className="relative w-full md:w-1/4">
                  <div className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors">
                    <MapPin className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input type="text" placeholder="To" value={busTo} onChange={e => setBusTo(e.target.value)} className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60" style={{ color: themeColor }} />
                  </div>
                </div>
                <div className="hidden md:block w-[1px] h-6 bg-white/20" />
                <div className="relative w-full md:w-1/4">
                  <div className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors">
                    <Calendar className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input type="text" placeholder="Travel Date" onFocus={(e) => (e.target.type = "date")} onBlur={(e) => !e.target.value && (e.target.type = "text")} value={busDate} onChange={e => setBusDate(e.target.value)} className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60 cursor-pointer" style={{ color: themeColor }} />
                  </div>
                </div>
                <div className="hidden md:block w-[1px] h-6 bg-white/20" />
                <div className="relative w-full md:w-1/4">
                  <div className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors">
                    <Armchair className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input type="text" placeholder="Bus Class" value={busClass} onChange={e => setBusClass(e.target.value)} className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60" style={{ color: themeColor }} />
                  </div>
                </div>
                <button type="button" onClick={() => { setSearchResultsCategory('Buses'); setViewMode('results'); }} className="w-full md:w-auto font-sans text-sm px-6 py-3 rounded-xl md:rounded-full font-medium whitespace-nowrap flex items-center justify-center space-x-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg shrink-0 cursor-pointer" style={{ backgroundColor: themeColor, color: oppositeThemeColor }}>
                  <Search className="w-4 h-4" />
                  <span>Search Buses</span>
                </button>
              </div>
            </div>
          )}

          {/* Cruise Search Bar (activeVideo === 7) */}
          {activeVideo === 7 && (
            <div className="w-full max-w-4xl mb-10 md:mb-14 px-2 animate-fade-in-up">
              <div className="flex items-center justify-center space-x-3 mb-3 font-sans text-xs sm:text-sm">
                <span className="px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md font-medium flex items-center space-x-1.5 shadow-sm">
                  <Ship className="w-3.5 h-3.5" />
                  <span>Cruise Voyages</span>
                </span>
              </div>
              <div className="liquid-glass rounded-2xl md:rounded-full p-2 sm:p-2.5 flex flex-col md:flex-row items-center gap-2 font-sans shadow-2xl backdrop-blur-xl relative !overflow-visible">
                {/* 1. Departure Port */}
                <div className="relative w-full md:w-1/4">
                  <div
                    onClick={() => {
                      const nextState = !showCruiseDepartureDropdown;
                      closeAllDropdowns();
                      setShowCruiseDepartureDropdown(nextState);
                    }}
                    className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <Anchor className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input
                      type="text"
                      placeholder="Departure Port"
                      value={cruiseDestination}
                      onFocus={() => {
                        closeAllDropdowns();
                        setShowCruiseDepartureDropdown(true);
                      }}
                      onChange={e => {
                        setCruiseDestination(e.target.value);
                        setShowCruiseDepartureDropdown(true);
                      }}
                      className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60 cursor-pointer"
                      style={{ color: themeColor }}
                    />
                    <ChevronDown className="w-3.5 h-3.5 opacity-50 shrink-0 ml-1" />
                  </div>

                  {showCruiseDepartureDropdown && renderCruisePortPopover(cruiseDestination, (val) => setCruiseDestination(val), "Select Departure Port")}
                </div>

                <div className="hidden md:block w-[1px] h-6 bg-white/20" />

                {/* 2. Arrival Port */}
                <div className="relative w-full md:w-1/4">
                  <div
                    onClick={() => {
                      const nextState = !showCruiseArrivalDropdown;
                      closeAllDropdowns();
                      setShowCruiseArrivalDropdown(nextState);
                    }}
                    className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <MapPin className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input
                      type="text"
                      placeholder="Arrival Port"
                      value={cruiseArrivalPort}
                      onFocus={() => {
                        closeAllDropdowns();
                        setShowCruiseArrivalDropdown(true);
                      }}
                      onChange={e => {
                        setCruiseArrivalPort(e.target.value);
                        setShowCruiseArrivalDropdown(true);
                      }}
                      className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60 cursor-pointer"
                      style={{ color: themeColor }}
                    />
                    <ChevronDown className="w-3.5 h-3.5 opacity-50 shrink-0 ml-1" />
                  </div>

                  {showCruiseArrivalDropdown && renderCruisePortPopover(cruiseArrivalPort, (val) => setCruiseArrivalPort(val), "Select Arrival / Disembarkation Port")}
                </div>

                <div className="hidden md:block w-[1px] h-6 bg-white/20" />

                {/* 3. Cruise Line */}
                <div className="relative w-full md:w-1/4">
                  <div className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors">
                    <Ship className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input type="text" placeholder="Cruise Line" value={cruiseLine} onChange={e => setCruiseLine(e.target.value)} className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60" style={{ color: themeColor }} />
                  </div>
                </div>

                <div className="hidden md:block w-[1px] h-6 bg-white/20" />

                {/* 4. Sail Month */}
                <div className="relative w-full md:w-1/4">
                  <div className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors">
                    <Calendar className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input type="text" placeholder="Sail Month" value={cruiseMonth} onChange={e => setCruiseMonth(e.target.value)} className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60" style={{ color: themeColor }} />
                  </div>
                </div>

                <button type="button" onClick={() => { setSearchResultsCategory('Cruise'); setViewMode('results'); }} className="w-full md:w-auto font-sans text-sm px-6 py-3 rounded-xl md:rounded-full font-medium whitespace-nowrap flex items-center justify-center space-x-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg shrink-0 cursor-pointer" style={{ backgroundColor: themeColor, color: oppositeThemeColor }}>
                  <Search className="w-4 h-4" />
                  <span>Search Cruises</span>
                </button>
              </div>
            </div>
          )}

          {/* Visa Search Bar (activeVideo === 8) */}
          {activeVideo === 8 && (
            <div className="w-full max-w-3xl mb-10 md:mb-14 px-2 animate-fade-in-up">
              <div className="flex items-center justify-center space-x-3 mb-3 font-sans text-xs sm:text-sm">
                <span className="px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md font-medium flex items-center space-x-1.5 shadow-sm">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  <span>Visa Services</span>
                </span>
              </div>
              <div className="liquid-glass rounded-2xl md:rounded-full p-2 sm:p-2.5 flex flex-col md:flex-row items-center gap-2 font-sans shadow-2xl backdrop-blur-xl relative !overflow-visible">
                <div className="relative w-full md:w-1/3">
                  <div className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors">
                    <Globe className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input type="text" placeholder="Destination Country" value={visaCountry} onChange={e => setVisaCountry(e.target.value)} className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60" style={{ color: themeColor }} />
                  </div>
                </div>
                <div className="hidden md:block w-[1px] h-6 bg-white/20" />
                <div className="relative w-full md:w-1/3">
                  <div className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors">
                    <FileText className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input type="text" placeholder="Visa Type" value={visaType} onChange={e => setVisaType(e.target.value)} className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60" style={{ color: themeColor }} />
                  </div>
                </div>
                <div className="hidden md:block w-[1px] h-6 bg-white/20" />
                <div className="relative w-full md:w-1/3">
                  <div className="flex items-center px-4 py-2.5 rounded-xl md:rounded-full hover:bg-white/5 transition-colors">
                    <User className="w-4 h-4 mr-2.5 opacity-70 shrink-0" />
                    <input type="text" placeholder="Your Nationality" value={applicantNationality} onChange={e => setApplicantNationality(e.target.value)} className="bg-transparent border-none outline-none text-sm w-full placeholder:opacity-60" style={{ color: themeColor }} />
                  </div>
                </div>
                <button type="button" onClick={() => { setSearchResultsCategory('Visa'); setViewMode('results'); }} className="w-full md:w-auto font-sans text-sm px-6 py-3 rounded-xl md:rounded-full font-medium whitespace-nowrap flex items-center justify-center space-x-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg shrink-0 cursor-pointer" style={{ backgroundColor: themeColor, color: oppositeThemeColor }}>
                  <Search className="w-4 h-4" />
                  <span>Start Visa</span>
                </button>
              </div>
            </div>
          )}

          {/* Video Switcher Tabs */}
          <div className="flex items-center space-x-3 sm:space-x-5 overflow-x-auto scrollbar-hide max-w-full pb-1">
            {VIDEOS.map((vid, idx) => (
              <button
                key={idx}
                onClick={() => {
                  closeAllDropdowns();
                  handleVideoSwitch(idx);
                }}
                className={`font-sans text-[11px] sm:text-xs pb-2 border-b-2 transition-all duration-300 whitespace-nowrap flex items-center space-x-1 cursor-pointer shrink-0 ${activeVideo === idx
                  ? 'opacity-100 border-current font-medium'
                  : 'opacity-50 border-transparent hover:opacity-80'
                  }`}
              >
                <span>{vid.mode}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Auth Modal Overlay */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in-up">
          <div className="relative w-full max-w-md rounded-3xl liquid-glass bg-black/90 border border-white/20 p-6 md:p-8 shadow-2xl text-white font-sans">
            {/* Close Button */}
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center space-x-2 text-white mb-2 select-none">
                <svg viewBox="0 0 100 50" className="h-6 w-auto fill-current text-white">
                  <path d="M 15,12 L 62,12 L 67,16 L 76,19 L 45,30 L 17,40 L 42,28 Z" />
                </svg>
                <span className="font-serif italic text-2xl tracking-wide">Reflect.</span>
              </div>
              <p className="text-xs text-white/60">
                {authMode === 'signup' ? 'Create your account for autonomous AI trip booking' : 'Welcome back to your autonomous travel suite'}
              </p>
            </div>

            {/* Mode Switcher Tabs */}
            <div className="flex rounded-full bg-white/10 p-1 mb-6">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signup');
                  setAuthError('');
                  setAuthSuccess('');
                }}
                className={`flex-1 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${authMode === 'signup'
                  ? 'bg-white text-black shadow-md font-bold'
                  : 'text-white/60 hover:text-white'
                  }`}
              >
                Create Account
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signin');
                  setAuthError('');
                  setAuthSuccess('');
                }}
                className={`flex-1 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${authMode === 'signin'
                  ? 'bg-white text-black shadow-md font-bold'
                  : 'text-white/60 hover:text-white'
                  }`}
              >
                Sign In
              </button>
            </div>

            {/* Notifications */}
            {authError && (
              <div className="mb-4 p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-200 text-xs flex items-center space-x-2">
                <X className="w-4 h-4 text-red-400 shrink-0" />
                <span>{authError}</span>
              </div>
            )}
            {authSuccess && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-xs flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{authSuccess}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleAuthSubmit} className="space-y-3.5">
              {authMode === 'signup' && (
                <div>
                  <label className="block text-xs font-medium text-white/70 mb-1">Full Name</label>
                  <div className="flex items-center px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/10 focus-within:border-white/40 transition-colors">
                    <User className="w-4 h-4 text-white/50 mr-2.5 shrink-0" />
                    <input
                      type="text"
                      required
                      placeholder="Alex Morgan"
                      value={authForm.fullName}
                      onChange={(e) => setAuthForm({ ...authForm, fullName: e.target.value })}
                      className="bg-transparent border-none outline-none text-sm w-full text-white placeholder:text-white/30"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-white/70 mb-1">Email Address</label>
                <div className="flex items-center px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/10 focus-within:border-white/40 transition-colors">
                  <Mail className="w-4 h-4 text-white/50 mr-2.5 shrink-0" />
                  <input
                    type="email"
                    required
                    placeholder="alex@reflect.ai"
                    value={authForm.email}
                    onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                    className="bg-transparent border-none outline-none text-sm w-full text-white placeholder:text-white/30"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-white/70 mb-1">Password</label>
                <div className="flex items-center px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/10 focus-within:border-white/40 transition-colors">
                  <Lock className="w-4 h-4 text-white/50 mr-2.5 shrink-0" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={authForm.password}
                    onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                    className="bg-transparent border-none outline-none text-sm w-full text-white placeholder:text-white/30"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-white/50 hover:text-white transition-colors cursor-pointer ml-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {authMode === 'signup' && (
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block text-[11px] font-medium text-white/70 mb-1">Home Airport</label>
                    <select
                      value={authForm.homeAirport}
                      onChange={(e) => setAuthForm({ ...authForm, homeAirport: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/10 text-xs text-white outline-none cursor-pointer"
                    >
                      <option value="SFO" className="bg-black text-white">SFO - San Francisco</option>
                      <option value="JFK" className="bg-black text-white">JFK - New York</option>
                      <option value="LHR" className="bg-black text-white">LHR - London</option>
                      <option value="HND" className="bg-black text-white">HND - Tokyo</option>
                      <option value="DXB" className="bg-black text-white">DXB - Dubai</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-white/70 mb-1">Currency</label>
                    <select
                      value={authForm.preferredCurrency}
                      onChange={(e) => setAuthForm({ ...authForm, preferredCurrency: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/10 text-xs text-white outline-none cursor-pointer"
                    >
                      <option value="USD" className="bg-black text-white">USD ($)</option>
                      <option value="EUR" className="bg-black text-white">EUR (€)</option>
                      <option value="GBP" className="bg-black text-white">GBP (£)</option>
                      <option value="JPY" className="bg-black text-white">JPY (¥)</option>
                    </select>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmittingAuth}
                className="w-full py-3 mt-3 rounded-xl bg-white text-black font-semibold text-sm hover:bg-white/90 active:scale-[0.98] transition-all shadow-lg flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmittingAuth ? (
                  <span className="animate-pulse">Processing...</span>
                ) : (
                  <span>{authMode === 'signup' ? 'Create Account' : 'Sign In'}</span>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating Agent Chat Trigger Button */}
      <button
        onClick={() => setShowAgentModal(true)}
        className="fixed bottom-6 right-6 z-40 px-4 py-3 rounded-full bg-gradient-to-tr from-amber-400 to-amber-200 text-black font-bold text-xs sm:text-sm shadow-2xl flex items-center space-x-2.5 hover:scale-105 active:scale-95 transition-all cursor-pointer group"
      >
        <div className="w-6 h-6 rounded-full bg-black text-amber-300 flex items-center justify-center shrink-0">
          <Bot className="w-4 h-4" />
        </div>
        <span>AI Agent Mode</span>
        <Sparkles className="w-4 h-4 text-black animate-spin" />
      </button>

      {renderAgentChatModal()}
    </section>
  );
}

export default App;
