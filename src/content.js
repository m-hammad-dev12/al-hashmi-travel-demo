export const company = {
  name: 'Al Hashmi Travel & Tours',
  tagline: 'Trusted Guidance. Exceptional Journeys.',
  phone: '+92 332 0573272',
  tel: '+923320573272',
  email: 'alhashmitravels@yahoo.com',
  address: 'Office No. 14, 2nd Floor, Hill View Plaza, Blue Area, Jinnah Avenue, Islamabad, Pakistan',
  hours: 'Monday–Saturday, 10 AM–7 PM',
}
export const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(company.name + ', ' + company.address)
export const mapEmbed = 'https://maps.google.com/maps?q=' + encodeURIComponent(company.name + ', Hill View Plaza, Blue Area, Islamabad') + '&output=embed'
export const whatsapp = (message = 'Hello Al Hashmi Travel & Tours, I would like help planning a trip.') =>
  'https://wa.me/923320573272?text=' + encodeURIComponent(message)
export const image = (name) => import.meta.env.BASE_URL + 'images/' + name + (name === 'logo' ? '.png' : '.jpg')

export const navigation = [
  ['Home', 'home'], ['About Us', 'about'], ['Services', 'services'], ['Umrah', 'umrah'],
  ['Ziyarat', 'ziyarat'], ['International Tours', 'international'], ['Domestic Tours', 'domestic'], ['Contact Us', 'contact'],
]
export const travelTypes = ['Airline Ticketing', 'Umrah Packages', 'Iran & Iraq Ziyarat', 'International Tours', 'Pakistan Domestic Tours', 'Other']
export const services = [
  { title: travelTypes[0], img: 'ticketing', icon: 'plane', description: 'Domestic and international flights, with help comparing fares, changing dates, and rebooking.', details: 'Share your departure city, destination, dates, and baggage needs. The ticketing team can compare routes and explain fare rules before you choose.' },
  { title: travelTypes[1], img: 'umrah', icon: 'landmark', section: 'umrah', description: 'Plan a comfortable pilgrimage with hotel arrangements, transportation, and travel guidance.' },
  { title: travelTypes[2], img: 'ziyarat', icon: 'compass', section: 'ziyarat', description: 'Pilgrimage itineraries for Iran and Iraq with accommodation, transport, and documentation guidance.' },
  { title: travelTypes[3], img: 'international', icon: 'globe', section: 'international', description: 'Personalized holidays abroad, with hotel arrangements, transfers, and travel assistance.' },
  { title: travelTypes[4], img: 'domestic', icon: 'mountain', section: 'domestic', description: 'Travel through northern Pakistan on an itinerary planned around your group, dates, and budget.' },
]
export const packages = [
  { name: 'Economy', price: '999', features: ['Visa guidance', '3–4 star hotel options', 'Standard transport', 'Itinerary assistance'] },
  { name: 'Standard', price: '1,499', featured: true, features: ['Priority support', '4-star hotel options', 'Comfortable transportation', 'Dedicated itinerary assistance'] },
  { name: 'Premium', price: '1,999', features: ['Concierge-style support', 'Premium hotel options', 'Private transport options', 'Flexible upgrades'] },
]
export const international = [
  { title: 'London City Break', img: 'london', region: 'United Kingdom', description: 'London’s landmarks, museums, markets, and neighbourhoods at your own pace.', details: 'Build a city break around the South Bank, Westminster, and the museums or markets you want to visit. Ask about centrally located hotels and airport transfers.' },
  { title: 'Paris & Beyond', img: 'paris', region: 'France', description: 'Parisian culture, café terraces, and day trips beyond the city.', details: 'Combine time in Paris with a day outside the city. Tell us which museums, neighbourhoods, or nearby towns are on your list.' },
  { title: 'Swiss Alps Escape', img: 'swiss', region: 'Switzerland', description: 'Alpine rail journeys, lakefront towns, and mountain stays.', details: 'Plan a route with scenic rail connections and time by the lakes. Ask the team about seasonal access, preferred hotel categories, and transport options.' },
  { title: 'Italy Highlights', img: 'italy', region: 'Italy', description: 'Explore the food, art, and history of Rome, Florence, and Venice.', details: 'Choose your starting city and the time you want in each stop. We can coordinate hotel options and rail connections around your plans.' },
  { title: 'Europe Multi-Country', img: 'europe', region: 'Continental Europe', description: 'Link two or more European countries in one itinerary.', details: 'Share your preferred countries and dates. The team can suggest a route with practical connection times and hotel options at each stop.' },
  { title: 'UK + Europe Combo', img: 'combo', region: 'United Kingdom & Europe', description: 'Start in the UK and continue to your choice of European cities.', details: 'Pair a UK stay with one or more European cities. Ask about rail or flight connections and documentation guidance for your chosen route.' },
]
export const domestic = [
  { title: 'Hunza & Nagar', img: 'hunza', region: 'Gilgit-Baltistan', description: 'Attabad Lake, mountain viewpoints, and the villages beneath the Passu Cones.', details: 'Share your dates and starting city to plan the route, road transfers, and overnight stops around Attabad Lake and the Hunza Valley.' },
  { title: 'Skardu & Deosai', img: 'skardu', region: 'Gilgit-Baltistan', description: 'Highland lakes, Skardu’s valleys, and the open plains of Deosai.', details: 'Discuss your preferred mix of sightseeing and rest days. Deosai access and transport options depend on the season and road conditions.' },
  { title: 'Swat & Kalam', img: 'swat', region: 'Khyber Pakhtunkhwa', description: 'Pine forests, riverside stays, and mountain scenery along the Swat Valley.', details: 'Choose time in Kalam and other Swat Valley stops. The team can discuss vehicle options and adjust the route to your group.' },
]
export const ziyarat = [
  { title: 'Karbala', region: 'Iraq', details: 'Discuss hotel proximity to the shrines, transfers from Najaf, and time reserved for your visits.' },
  { title: 'Najaf', region: 'Iraq', details: 'Plan your visit around the Imam Ali Shrine. Ask about accommodation, airport transfers, and an onward itinerary to Karbala.' },
  { title: 'Mashhad', region: 'Iran', details: 'Plan time at the Imam Reza Shrine and request options for hotels, city transport, and onward travel.' },
  { title: 'Qom', region: 'Iran', details: 'Discuss a visit to the Fatima Masumeh Shrine, local accommodation, and connections from your other Iran stops.' },
]
export const assurances = [
  ['compass', 'Experienced Travel Guidance', 'Get practical advice on routes, documents, and timing.'],
  ['map', 'Personalized Travel Planning', 'Shape each trip around your dates, group, and pace.'],
  ['receipt', 'Transparent Pricing', 'Review the quote and what it covers before you decide.'],
  ['support', 'Reliable Customer Support', 'Reach the Islamabad team by phone, email, or WhatsApp.'],
  ['settings', 'Customized Packages', 'Choose hotels, transfers, and itinerary options that fit your plans.'],
  ['briefcase', 'Complete Travel Assistance', 'Coordinate flights, accommodation, and ground arrangements in one place.'],
]
export const team = [
  ['Syed Nasir Abbas Naqvi', 'Chief Executive Officer', null],
  ['Syed Kazim Raza Naqvi', 'Managing Director', 'team02'],
  ['Azhar Ali Haidery', 'Business Development Executive', 'team03'],
  ['Babar Hasnain Naqvi', 'Sales & Marketing Manager', 'team04'],
  ['Syed Iftikhar-ul-Hassan', 'Sales Promotion Officer', 'team05'],
  ['M. Awais Imran', 'Finance Officer', 'team06'],
  ['Wafa Abbas', 'Reservation & Ticketing Officer', 'team07'],
  ['Abdullah Imrani', 'Visa Consultant Executive', null],
  ['Muhammad Arif', 'Sales Support', 'team09'],
  ['Abbas Sherazi', 'Graphic Designer', 'team10'],
  ['Zeeshan Ijaz', 'Marketing Officer', 'team11'],
  ['Waseem Riaz', 'Account Assistant', 'team12'],
  ['Syed M. Ali Naqvi', 'Office Attendant', 'team13'],
]
export const reviews = [
  ['Fast ticketing and clear communication.', 'Ayesha Khan', 'Flight ticketing'],
  ['Our Umrah was smooth from start to finish', 'Hassan Raja', 'Umrah package'],
  ['The itinerary was well planned and flexible.', 'Sara Mehdi', 'Domestic tour'],
]
export const gallery = [
  ['Umrah in Makkah', 'galleryMakkah'],
  ['Madinah', 'galleryMadinah'],
  ['Ziyarat in Iran', 'galleryZiyarat'],
  ['London at dusk', 'galleryInternational'],
  ['Northern Pakistan', 'galleryPakistan'],
  ['Airport terminal', 'galleryAirport'],
]
export const faqs = [
  ['How can I book an Umrah package?', 'Choose a package and send us your preferred dates, departure city, and group size. The team will confirm options, documentation, pricing, and how to proceed.'],
  ['What documents are required for travel?', 'Requirements vary by destination, traveler, and date. Share your route with our consultants for the checklist that applies to your trip.'],
  ['Do you offer international ticketing?', 'Yes. We can help you compare international and domestic flights, understand fare rules, and request changes where the fare permits.'],
  ['Can I customize my travel package?', 'Yes. Share the places you want to visit, your dates, and your budget. We can suggest accommodation and transport options around those preferences.'],
  ['Do you provide hotel and transport arrangements?', 'Yes. Ask for accommodation, airport transfers, or intercity transport as part of your itinerary. We’ll confirm availability and costs in your quote.'],
  ['How can I contact your travel consultants?', 'Call or send a WhatsApp message to +92 332 0573272, email alhashmitravels@yahoo.com, or visit our Blue Area office Monday–Saturday, 10 AM–7 PM.'],
]
