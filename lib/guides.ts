// Travel Guides content. Each guide is rendered by app/guides/[slug]/page.tsx,
// listed on /guides, linked from the footer and added to the sitemap.
// To add a guide, append an entry here; everything else picks it up.

export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  ordered?: boolean;
};

export type Guide = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  updated: string;
  readMinutes: number;
  intro: string[];
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
  // Pre-fills the flight search from the call to action.
  route: { from: string; to: string; label: string };
};

export const GUIDES: Guide[] = [
  {
    slug: "cheap-flights-lagos-to-london",
    title: "How to Find Cheap Flights from Lagos to London",
    shortTitle: "Cheap flights Lagos to London",
    description:
      "Practical ways to pay less for Lagos to London flights: when to book, direct vs connecting routes, which London airports to check and the mistakes that push fares up.",
    updated: "2026-10-27",
    readMinutes: 7,
    route: { from: "LOS", to: "LHR", label: "Search Lagos to London flights" },
    intro: [
      "Lagos to London is one of the busiest long-haul routes out of West Africa, which is good news for your wallet: lots of airlines compete for it. The catch is that fares swing a lot depending on when you book, when you fly and whether you're willing to make one stop.",
      "This guide covers the levers that actually move the price, so you can compare options quickly and book with confidence.",
    ],
    sections: [
      {
        heading: "Direct or one stop: the biggest price lever",
        paragraphs: [
          "A non-stop flight from Lagos (LOS) to London takes roughly six and a half hours. Direct services are usually the most expensive way to fly the route because they save the most time.",
          "One-stop itineraries through hubs such as Casablanca, Cairo, Addis Ababa, Istanbul, Doha, Dubai, Paris or Amsterdam often cost noticeably less. The trade-off is a longer journey, sometimes 10 to 15 hours door to door. If you have the time, a connection is the single easiest way to save.",
          "When you compare, look at the total journey time as well as the price. A fare that is slightly cheaper but adds an overnight layover may not be worth it once you count food and transport.",
        ],
      },
      {
        heading: "Check every London airport",
        paragraphs: [
          "London has several airports, and Lagos flights don't all land at Heathrow. Some services use Gatwick, and connecting itineraries can arrive at Stansted, Luton or London City.",
          "Heathrow is the most convenient for central and west London thanks to the Elizabeth line and the Piccadilly line. Gatwick has fast trains to central London too. Before you book a cheaper fare into a smaller airport, add the cost and time of getting to where you are staying.",
        ],
      },
      {
        heading: "When to book Lagos to London",
        paragraphs: [
          "For most of the year, booking two to four months ahead gives you a good spread of fares. Leave it until the last two or three weeks and the cheapest fare buckets have usually sold out.",
          "Peak periods need more notice. December, Easter and the July to August school holidays are when many Nigerians in the UK travel home and many families fly out, so seats on both directions fill early. For those dates, aim for four to six months ahead.",
        ],
      },
      {
        heading: "Fly on the cheaper days",
        paragraphs: [
          "Midweek departures, typically Tuesday to Thursday, are often cheaper than Friday and Sunday, which are popular with business and weekend travellers. The difference varies by airline and season, so use flexible dates when you search and compare a few days either side.",
          "Early morning and late night flights can also be cheaper, but check how you will get to and from the airport at those hours.",
        ],
      },
      {
        heading: "Compare the full price, not the headline fare",
        list: [
          "Checked baggage: some low fares on connecting airlines include one bag, while some basic fares include none. Read the fare rules before you pay.",
          "Seat selection: choosing a seat in advance can add a fee on some airlines.",
          "Change and cancellation rules: a slightly higher flexible fare can save you money if your plans might shift.",
          "Payment currency: paying in naira or in pounds can give different totals once your bank's exchange rate and card fees are applied. Compare both where the airline offers them.",
          "Transit requirements: depending on your passport, some connecting countries may need a transit visa. Check before booking, especially for self-transfer itineraries.",
        ],
      },
      {
        heading: "Set up a simple routine",
        ordered: true,
        list: [
          "Search your dates on FlightHub with your local currency selected.",
          "Note the cheapest direct and the cheapest one-stop option.",
          "Shift your dates by one to three days and compare again.",
          "Open the airline's own site to confirm the fare, baggage and rules before you pay.",
          "If prices look high and you have time, check again in a few days rather than booking in a rush.",
        ],
      },
      {
        heading: "Documents to sort out before you book",
        paragraphs: [
          "Most Nigerian passport holders need a UK visa before travelling. Apply well ahead of your trip and avoid paying for non-refundable flights until you are confident about the timing. Always confirm current entry requirements with the official UK government website (gov.uk), since rules can change.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long is the flight from Lagos to London?",
        answer:
          "A direct flight takes about six and a half hours. One-stop itineraries usually take 10 to 15 hours depending on the connection.",
      },
      {
        question: "What is the cheapest month to fly from Lagos to London?",
        answer:
          "Outside the December, Easter and July to August peaks, fares tend to be lower. Late January to March and September to November are often good periods to look, but always compare a few dates.",
      },
      {
        question: "Is it cheaper to fly into Gatwick than Heathrow?",
        answer:
          "Sometimes. It depends on the airline and date, so compare both, along with the cost of getting from the airport to where you are staying.",
      },
    ],
  },
  {
    slug: "best-time-to-book-flights",
    title: "When to Book Flights for the Lowest Fare",
    shortTitle: "When to book flights",
    description:
      "How far in advance to book domestic and international flights, the best days to fly, how peak seasons affect prices, and myths about cheap flight timing.",
    updated: "2026-10-27",
    readMinutes: 6,
    route: { from: "LOS", to: "JFK", label: "Compare fares for your dates" },
    intro: [
      "There is no single magic day that guarantees a cheap flight, but there are clear patterns. Airlines release seats in price bands, and the lowest bands sell out first. Knowing roughly when those cheap seats are available is what saves you money.",
    ],
    sections: [
      {
        heading: "How far ahead should you book?",
        paragraphs: [
          "As a rule of thumb, these booking windows give you the best chance of a good fare:",
        ],
        list: [
          "Domestic flights (for example Lagos to Abuja): about 3 to 8 weeks ahead.",
          "Regional flights within Africa: about 1 to 3 months ahead.",
          "Long-haul flights to Europe, North America or Asia: about 2 to 6 months ahead.",
          "Peak season travel (December, Easter, summer holidays, major festivals): add one to three months to the windows above.",
        ],
      },
      {
        heading: "Why last-minute flights are usually expensive",
        paragraphs: [
          "Close to departure, the remaining seats are mostly bought by people who have to travel, such as business travellers or people with emergencies. Airlines price for that. Last-minute deals do happen on quiet routes, but they are the exception rather than the rule.",
        ],
      },
      {
        heading: "Booking too early can cost more too",
        paragraphs: [
          "When a schedule first opens, often 10 to 12 months out, airlines don't always release their cheapest fares straight away. Booking very early mainly makes sense when you must travel on specific peak dates and want guaranteed seats.",
        ],
      },
      {
        heading: "The cheapest days to fly",
        paragraphs: [
          "The day you fly matters more than the day you book. Tuesday, Wednesday and Saturday departures are often cheaper on many routes, while Friday and Sunday tend to be the most expensive. Flexible-date search lets you see this quickly.",
          "The popular idea that booking on a Tuesday is always cheaper is a myth. Prices change constantly with demand, not on a weekly timetable.",
        ],
      },
      {
        heading: "Peak seasons to plan around",
        list: [
          "December and early January, especially flights into Nigeria for the festive season and back out in January.",
          "Easter weekend and the weeks around it.",
          "July and August school holidays in the UK, US and Europe.",
          "Eid holidays and major religious festivals on routes to the Middle East and North Africa.",
          "Big events such as international conferences or sporting events in your destination city.",
        ],
      },
      {
        heading: "Tips that work at any time",
        ordered: true,
        list: [
          "Be flexible by a few days on either side of your ideal date.",
          "Compare nearby airports, such as different London airports or Newark versus JFK for New York.",
          "Check one-way fares on different airlines; two one-ways can beat a return.",
          "Search in a private browser window if you prefer, but don't expect it to change prices much; availability is what drives fares.",
          "Once you see a fare that fits your budget, book it rather than waiting for a slightly lower price that may never come.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do flight prices go down closer to the date?",
        answer:
          "Rarely. On most routes fares rise in the final weeks before departure as cheaper seats sell out.",
      },
      {
        question: "What is the best day of the week to book a flight?",
        answer:
          "There is no reliable best day to book. The day you fly has a bigger effect, with midweek departures usually cheaper.",
      },
      {
        question: "How early should I book flights for December?",
        answer:
          "For December travel, especially into or out of Nigeria, try to book four to six months ahead, ideally by August or September.",
      },
    ],
  },
  {
    slug: "cheap-domestic-flights-nigeria",
    title: "Cheapest Way to Fly Lagos to Abuja and Other Nigerian Routes",
    shortTitle: "Cheap domestic flights in Nigeria",
    description:
      "How to save on domestic flights in Nigeria, including Lagos to Abuja, Port Harcourt, Kano and Enugu: when to book, airline choices, terminals and baggage tips.",
    updated: "2026-10-27",
    readMinutes: 6,
    route: { from: "LOS", to: "ABV", label: "Search Lagos to Abuja flights" },
    intro: [
      "Flying is often the quickest way to cover long distances in Nigeria. Lagos to Abuja takes about an hour and ten minutes in the air, compared with a full day on the road. Fares have risen in recent years, so a little planning goes a long way.",
    ],
    sections: [
      {
        heading: "Popular domestic routes",
        list: [
          "Lagos (LOS) to Abuja (ABV): the busiest route in the country, with many daily flights.",
          "Lagos to Port Harcourt (PHC).",
          "Abuja to Kano (KAN), and Lagos to Kano.",
          "Lagos and Abuja to Enugu (ENU), Owerri (QOW), Calabar (CBQ) and Benin City (BEN).",
        ],
        paragraphs: [
          "Busy routes have more flights and more competition, so they usually offer the widest choice of fares. Smaller routes may have only a few flights a day, which makes booking early more important.",
        ],
      },
      {
        heading: "Which airlines fly domestic routes",
        paragraphs: [
          "Airlines such as Air Peace, Ibom Air, United Nigeria Airlines, Arik Air and Aero Contractors operate domestic flights, alongside other carriers on specific routes. Schedules change, so search your route to see who is flying on your date.",
          "Don't assume one airline is always cheapest. Prices vary by day and time, so compare every option for your date.",
        ],
      },
      {
        heading: "When to book domestic flights",
        paragraphs: [
          "Booking three to eight weeks ahead usually gets you a good fare. Prices climb sharply in the last week, and around public holidays, Christmas, New Year, Easter and Sallah, seats can sell out completely.",
          "The first flights of the morning and late afternoon flights on Fridays are popular with business travellers, so midday and midweek flights are often cheaper.",
        ],
      },
      {
        heading: "Lagos domestic terminals",
        paragraphs: [
          "In Lagos, domestic flights leave from more than one terminal, including the General Aviation Terminal (GAT) and MMA2. Your ticket will say which one. Check it before you set off, because the terminals are separate buildings and traffic in Lagos can be heavy.",
          "Plan to arrive at least an hour before departure for domestic flights, and longer at busy times.",
        ],
      },
      {
        heading: "Baggage and extra costs",
        list: [
          "Check the free checked baggage allowance for your fare; it varies by airline and fare type.",
          "Weigh your bags at home. Excess baggage fees at the airport can wipe out any saving on the ticket.",
          "Keep valuables, medication and chargers in your hand luggage.",
          "Compare the total cost with any fees for card payments or seat selection.",
        ],
      },
      {
        heading: "Delays: how to protect your plans",
        paragraphs: [
          "Domestic delays and schedule changes happen, so avoid booking the last flight of the day if you must arrive for an important event. Leave a buffer if you are connecting to an international flight, ideally on separate days for self-booked connections.",
          "Keep the airline's contact details and booking reference handy, and check the flight status before leaving for the airport.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long is the flight from Lagos to Abuja?",
        answer:
          "About 1 hour 10 minutes in the air. Allow extra time for check-in and getting to the airport.",
      },
      {
        question: "Is it cheaper to book domestic flights in Nigeria early?",
        answer:
          "Yes. Booking three to eight weeks ahead usually gives you lower fares than booking in the final week.",
      },
      {
        question: "Which terminal do domestic flights use in Lagos?",
        answer:
          "Domestic flights use more than one terminal, including the General Aviation Terminal and MMA2. Check your ticket for your airline's terminal.",
      },
    ],
  },
  {
    slug: "baggage-allowance-guide",
    title: "Baggage Allowance Explained: Carry-on vs Checked Bags",
    shortTitle: "Baggage allowance explained",
    description:
      "What carry-on and checked baggage allowances usually include, the piece and weight systems, typical size limits, and how to avoid excess baggage fees.",
    updated: "2026-10-27",
    readMinutes: 6,
    route: { from: "LOS", to: "LHR", label: "Compare fares and baggage" },
    intro: [
      "Baggage rules are one of the easiest ways to overspend on a flight. Two fares that look similar can end up far apart once bags are added. Here is how allowances work and how to check yours before you fly.",
    ],
    sections: [
      {
        heading: "The three types of baggage",
        list: [
          "Personal item: a small bag such as a handbag or laptop bag that fits under the seat in front of you.",
          "Carry-on (cabin) bag: a small suitcase or backpack that goes in the overhead locker.",
          "Checked bag: luggage you hand over at check-in, which travels in the hold.",
        ],
      },
      {
        heading: "Typical carry-on limits",
        paragraphs: [
          "Many airlines allow a cabin bag of around 55 x 40 x 20 cm (some allow up to 56 x 45 x 25 cm), plus a personal item. Weight limits for cabin bags often range from 7 kg to 12 kg depending on the airline and class.",
          "Basic or light fares on some airlines include only a personal item, with the cabin bag charged extra. Always check your fare type.",
        ],
      },
      {
        heading: "Piece system vs weight system",
        paragraphs: [
          "On many long-haul routes, such as flights between Africa and Europe or North America, airlines use the piece system: you get a set number of bags, each with a maximum weight, commonly 23 kg in economy and 32 kg in business.",
          "Other airlines and routes use the weight system, where you get a total allowance (for example 30 kg) that you can split across bags. Domestic and regional flights often have lower allowances than long-haul flights.",
        ],
      },
      {
        heading: "Size limits for checked bags",
        paragraphs: [
          "A common limit is 158 cm in total linear dimensions (length + width + height). Larger items, such as sports equipment, may count as special baggage with separate fees.",
        ],
      },
      {
        heading: "How to avoid excess baggage fees",
        ordered: true,
        list: [
          "Check the allowance on your booking confirmation or the airline's website before you pack.",
          "Weigh your bags at home with a luggage scale.",
          "If you need more allowance, buy it online before the flight; it is usually cheaper than paying at the airport.",
          "Wear your heaviest shoes and jacket on the plane.",
          "If you are on a connecting itinerary with different airlines, check which airline's rules apply. Usually it is the airline that operates the longest leg.",
        ],
      },
      {
        heading: "What must stay in your hand luggage",
        list: [
          "Passport, visa documents and boarding pass.",
          "Medication, along with prescriptions where needed.",
          "Valuables, cash and electronics, including power banks and spare lithium batteries, which are not allowed in checked bags.",
          "Liquids in containers of 100 ml or less, in a clear resealable bag, unless your departure airport says otherwise.",
        ],
      },
    ],
    faqs: [
      {
        question: "How many kg is a carry-on bag?",
        answer:
          "It depends on the airline, but cabin bag limits commonly range from 7 kg to 12 kg. Check your airline's rules for your fare.",
      },
      {
        question: "What is the usual checked baggage allowance for international flights?",
        answer:
          "Many long-haul economy fares include one or two bags of up to 23 kg each, though some basic fares include none.",
      },
      {
        question: "Can I put a power bank in checked luggage?",
        answer:
          "No. Power banks and spare lithium batteries must be carried in hand luggage.",
      },
    ],
  },
  {
    slug: "lagos-to-dubai-on-a-budget",
    title: "Lagos to Dubai on a Budget: Flights, Timing and Tips",
    shortTitle: "Lagos to Dubai on a budget",
    description:
      "How to plan a cheaper trip from Lagos to Dubai: the best time to visit, direct and connecting flights, when to book, and what to check about visas before you pay.",
    updated: "2026-10-27",
    readMinutes: 6,
    route: { from: "LOS", to: "DXB", label: "Search Lagos to Dubai flights" },
    intro: [
      "Dubai is one of the most popular destinations for travellers from Nigeria, for shopping, business and holidays. With the right timing and a flexible approach to flights, you can keep the cost of the trip under control.",
    ],
    sections: [
      {
        heading: "Flight options from Lagos",
        paragraphs: [
          "Direct flights between Lagos and Dubai take around seven to eight hours. Availability of direct services has changed over the years, so check which airlines are operating the route on your dates.",
          "Connecting itineraries via hubs such as Addis Ababa, Doha, Cairo, Istanbul or Nairobi are widely available and can be cheaper, at the cost of a longer journey. Consider nearby Sharjah (SHJ) as well; it is close to Dubai and served by some airlines.",
        ],
      },
      {
        heading: "Best time to visit Dubai",
        paragraphs: [
          "November to March is the most pleasant weather, which also makes it the most popular and expensive time to visit. Flights and hotels peak around Christmas, New Year and big events.",
          "June to September is very hot, often above 40°C, but hotel rates and some fares drop considerably. If you plan to spend most of your time indoors, shopping or in malls, summer can be good value.",
          "October and April are shoulder months with warm weather and more moderate prices.",
        ],
      },
      {
        heading: "When to book Lagos to Dubai",
        paragraphs: [
          "Aim for two to four months ahead for most dates, and four to six months for December and the Eid holidays. Compare several departure days, since midweek flights are often cheaper.",
        ],
      },
      {
        heading: "Check visa rules before you pay",
        paragraphs: [
          "Most Nigerian passport holders need a UAE visa arranged before travel, and requirements for Nigerian applicants have changed several times in recent years. Confirm the current rules through official UAE channels or your airline before booking non-refundable flights or hotels.",
          "Airlines check documents at departure, so make sure your visa, passport validity (usually at least six months) and return ticket are in order.",
        ],
      },
      {
        heading: "Ways to cut the cost of your trip",
        list: [
          "Pick a one-stop flight if you have the time; savings can be significant.",
          "Stay in areas such as Deira, Bur Dubai or Al Barsha rather than the beachfront for lower hotel prices.",
          "Use the Dubai Metro instead of taxis for many attractions; it is clean, fast and inexpensive.",
          "Book attraction tickets online in advance, where they are often cheaper than at the gate.",
          "Check your baggage allowance before shopping. Paying excess baggage on the way home can cost more than the items you bought.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long is the flight from Lagos to Dubai?",
        answer:
          "A direct flight takes about seven to eight hours. Connecting flights typically take 10 to 16 hours depending on the stopover.",
      },
      {
        question: "What is the cheapest time to fly to Dubai?",
        answer:
          "Summer (June to September) usually brings lower hotel prices and some cheaper fares because of the heat. Avoid December and Eid if you want the lowest prices.",
      },
      {
        question: "Do Nigerians need a visa for Dubai?",
        answer:
          "Most Nigerian passport holders need a UAE visa before travel. Rules change, so confirm the current requirements through official UAE sources or your airline before booking.",
      },
    ],
  },
];

export function getGuide(slug: string) {
  return GUIDES.find((guide) => guide.slug === slug);
}
