export type AdConcept = {
  title: string;
  body: string;
};

export type FAQ = {
  q: string;
  a: string;
};

export type Niche = {
  slug: string;
  label: string;
  eyebrow: string;
  h1Main: string;
  h1Gradient: string;
  subheadline: string;
  variant: "standard" | "insurance";
  stripDescription: string;

  // Standard variant fields
  problems?: { title: string; body: string }[];
  adConcepts?: AdConcept[];
  offerLine?: string;
  serviceTypes?: string[];

  // Insurance variant fields
  industryExplainerTitle?: string;
  industryExplainer?: string[];
  seoBlockTitle?: string;
  seoBlock?: string;

  // Both variants
  faqs: FAQ[];
  meta: {
    title: string;
    description: string;
  };
};

export const niches: Niche[] = [
  {
    slug: "automotive",
    label: "Automotive",
    eyebrow: "Window Tint, PPF, Ceramic and Detailing",
    h1Main: "More Vehicles Booked.",
    h1Gradient: "Not Just More Leads.",
    subheadline:
      "More vehicles booked, not just more inquiries. We lock down the sales process first so every lead gets followed up and nothing falls through. When the volume turns on, it flows through a system that is ready for it.",
    variant: "standard",
    stripDescription:
      "Window tint, PPF, ceramic coating, wraps, and detailing.",

    problems: [
      {
        title: "Leads ask for a price and disappear",
        body: "Someone inquires about a tint or ceramic job. You send a quote. Then nothing. The lead is not gone. They went to whoever followed up first.",
      },
      {
        title: "You cannot reply while you are installing",
        body: "You are on a car. A new lead comes in. By the time you check your phone an hour later, they already booked someone else. Speed to reply is the whole game in this market.",
      },
      {
        title: "Price shoppers who never commit",
        body: "Some leads are comparing four installers and picking the cheapest one. The fix is not lowering your price. It is being the first to respond and following up consistently until they book.",
      },
    ],

    adConcepts: [
      {
        title: "Education First",
        body: "A short video or carousel breaking down the difference between standard film and ceramic coating. UV protection, heat rejection, warranty length. No hard sell. Just useful information that makes the choice obvious. Runs as awareness.",
      },
      {
        title: "Local Offer Hook",
        body: "A direct response ad targeting people in your market who have been looking at related content. Lead form with two qualifying questions. Gets intent upfront and brings in people who are actually ready to book.",
      },
      {
        title: "Vehicle Transformation",
        body: "Before and after creative showing a finished install. Clean visuals, local context in the caption. The result does the selling.",
      },
    ],

    offerLine:
      "If the ads don't bring you your money back, we either work for free until they do or refund you.",

    faqs: [
      {
        q: "Do I have to film the content myself?",
        a: "We handle creative direction. For video, we either source creators in your market or walk you through a simple phone shoot. Some of the best performing ads in this space are shot on a phone with the right setup.",
      },
      {
        q: "What if I am a mobile installer?",
        a: "Even better. We build the follow up around your schedule so leads get a reply fast even when you are on the road. The system does not care whether you have a shop or not.",
      },
      {
        q: "Will I get a lot of price shoppers?",
        a: "Every ad campaign brings some. We qualify leads in the form and follow up fast enough that the ones worth your time convert before they shop around.",
      },
      {
        q: "How quickly can we get started?",
        a: "Most installers are live within 3 to 5 days of onboarding. We move quickly because we have done this before.",
      },
    ],

    meta: {
      title:
        "Meta Ads for Window Tint and Auto Detailing Businesses | Scale Mint",
      description:
        "We help tint shops, PPF installers, ceramic coating businesses, wrap shops, and detailers book more vehicles, not just get more leads. Sales process first, then volume.",
    },
  },

  {
    slug: "home-services",
    label: "Home Services",
    eyebrow: "Remodeling, Pressure Washing, Epoxy and More",
    h1Main: "More Jobs Booked.",
    h1Gradient: "Not Just More Leads.",
    subheadline:
      "More jobs booked, not just more calls. We build the follow up system before the ads turn on so no lead sits unanswered. When the volume comes in, the process is already there to handle it.",
    variant: "standard",
    stripDescription:
      "Remodeling, pressure washing, epoxy, and window cleaning.",

    problems: [
      {
        title: "Estimates that go cold after the quote",
        body: "You drive out, spend an hour on a quote, send the number, and hear nothing. The lead went cold while you were busy on another job.",
      },
      {
        title: "Leads going quiet between jobs",
        body: "You get a message while you are on site. By the time you have a free moment to follow up, they have already called two other companies.",
      },
      {
        title: "Homeowners comparing multiple quotes",
        body: "They are shopping around. The one who wins is usually the first to respond and the most consistent in following up. Not necessarily the cheapest.",
      },
    ],

    adConcepts: [
      {
        title: "Before and After Transformation",
        body: "A finished job tells the whole story. Kitchen remodel, fresh epoxy floor, clean windows after a pressure wash. The visual does the selling. Runs as awareness and direct response.",
      },
      {
        title: "Educational Process Video",
        body: "A short video showing what the job looks like from start to finish. Builds trust before the pitch. Works especially well for remodeling and specialty finishes where the homeowner wants to understand the process.",
      },
      {
        title: "Direct Lead Form",
        body: "A clean ad targeting homeowners in your area with a lead form. Two qualifying questions: service type and timeline. Gets intent upfront and routes qualified leads straight into your follow up system.",
      },
    ],

    offerLine:
      "If the ads don't bring you your money back, we either work for free until they do or refund you.",

    serviceTypes: [
      "Roofing",
      "Remodeling",
      "Kitchen and Bath",
      "Window Tinting",
      "Window Cleaning",
      "Asphalt Sealing",
      "Paver Sealing",
      "Pressure Washing",
      "Epoxy Flooring",
      "Lawn Care",
      "Landscaping",
      "Painting",
      "Pest Control",
      "Plumbing",
      "HVAC",
      "Gutter Cleaning",
      "Pool Service",
      "Fencing",
      "Concrete",
      "Tree Service",
      "Junk Removal",
      "Handyman",
      "Flooring",
      "Siding",
      "Drywall",
    ],

    faqs: [
      {
        q: "Do I need a website already?",
        a: "No. We can build one or work with what you have. Either way, every lead we generate goes into your follow up system automatically.",
      },
      {
        q: "What services do you run ads for?",
        a: "Remodeling, pressure washing, epoxy, window cleaning, and most home service categories. We will tell you on the call if your niche is a fit and what cost per lead looks like in your market.",
      },
      {
        q: "What if I am already getting enough leads?",
        a: "Now is the right time to build the system. When your current pipeline slows down, the ads are already dialed in and you are not starting from zero.",
      },
      {
        q: "Can I start with just one service?",
        a: "Yes. Most clients start with their highest ticket or fastest converting service, then expand once the ads are profitable.",
      },
    ],

    meta: {
      title: "Meta Ads for Home Service Businesses | Scale Mint",
      description:
        "We help remodelers, pressure washers, epoxy contractors, and window cleaners book more jobs, not just get more calls. Follow up system first, then we turn on the volume.",
    },
  },

  {
    slug: "med-spas",
    label: "Med Spas",
    eyebrow: "Med Spa and Aesthetic Practices",
    h1Main: "More Consults Booked.",
    h1Gradient: "Not Just More Inquiries.",
    subheadline:
      "More consults booked, not just more inquiries. We lock down the front desk follow up first so every lead gets a response before they book somewhere else. When the ads run, the system is already closing them.",
    variant: "standard",
    stripDescription: "Aesthetic treatments and consult driven services.",

    problems: [
      {
        title: "Inquiries that never turn into booked consults",
        body: "Someone fills out a form or sends a message asking about a treatment. No one follows up fast enough. The inquiry goes cold and the consult never happens.",
      },
      {
        title: "Slow front desk response",
        body: "Your front desk is handling clients. A new inquiry comes in. By the time someone gets back to them, they have already booked somewhere else.",
      },
      {
        title: "Consult no shows",
        body: "The consult was booked but no one reminded them, confirmed the appointment, or built enough momentum to get them in the door. Automated follow up handles that before you need to.",
      },
    ],

    adConcepts: [
      {
        title: "Treatment Education",
        body: "A video or carousel explaining what a specific treatment does and what to expect during the visit. No before and after content. No claims about results. Just useful information that positions your practice as the expert and makes the booking feel like the obvious next step.",
      },
      {
        title: "Experience Walk Through",
        body: "Content showing what it feels like to visit your practice. The atmosphere, the consultation, the care. Positions the brand around the client experience rather than a physical outcome. Works well as a trust building ad before the direct offer.",
      },
      {
        title: "Limited Availability Offer",
        body: "A direct response ad tied to an introductory offer or a treatment slot that is filling up. Lead form with one or two qualifying questions. Gets intent upfront and books the consult automatically.",
      },
    ],

    offerLine:
      "If the ads don't bring you your money back, we either work for free until they do or refund you.",

    faqs: [
      {
        q: "How do you make sure inquiries actually turn into booked consults?",
        a: "We build the follow up system before the ads turn on. Every new inquiry gets an instant reply, gets qualified, and gets routed to a booking link automatically. By the time your front desk sees the lead, it is already warm.",
      },
      {
        q: "What if we already run ads on our own?",
        a: "We rebuild the funnel from the ground up. New creative direction, qualifying lead forms, and a follow up sequence so inquiries turn into booked consults instead of going cold.",
      },
      {
        q: "Do you handle follow up with our leads?",
        a: "Yes. The system sends an instant reply, qualifies the lead, and books the consult automatically. Your front desk handles the relationship once it is booked.",
      },
      {
        q: "How is this different from just boosting posts?",
        a: "Boosted posts reach everyone in range. Our campaigns are built around lead generation with qualifying forms, retargeting, and a follow up engine that actually closes the consult.",
      },
    ],

    meta: {
      title: "Meta Ads for Med Spas | Scale Mint",
      description:
        "We help med spas book more consults, not just get more inquiries. Front desk follow up locked down first, then the ads bring in the volume the system is ready to close.",
    },
  },

  {
    slug: "insurance",
    label: "Insurance",
    eyebrow: "Life Insurance and Health Insurance",
    h1Main: "More Appointments Booked.",
    h1Gradient: "Not Just More Leads.",
    subheadline:
      "More real appointments, not just more leads. We build the qualifying and follow up process first so the people who show up actually want to talk. When the volume is there, the pipeline is already ready for it.",
    variant: "insurance",
    stripDescription: "Life insurance and health insurance agents.",
    offerLine:
      "If the ads don't bring you your money back, we either work for free until they do or refund you.",

    industryExplainerTitle: "How Meta Ads Work in Insurance",
    industryExplainer: [
      "Most insurance agents rely on shared lead vendors. The same contact is sold to four or five agents at once, and speed decides who wins. The agent who calls within the first couple of minutes gets a real conversation. Everyone else gets voicemail.",
      "Meta lead forms work differently, but they come with their own problem: low intent. Someone taps a form and their info fills in automatically. They did not necessarily raise their hand in any meaningful way. Those leads need qualifying questions and a text verification step to separate real interest from accidental submissions.",
      "What actually works is a form with two or three qualifying questions about coverage type, age range, and existing coverage, followed by an instant text from the agent's number within seconds of submission. That text starts a real conversation and books the appointment before the lead cools off. Life insurance, specifically mortgage protection, final expense, and living benefits, is the best fit for this model. Health insurance runs as a natural second line for agents who are licensed for both.",
      "The goal is not to flood your calendar with every lead who taps an ad. It is to put real, qualified conversations in front of you so you can close them.",
    ],

    seoBlockTitle: "Being Found When Someone Is Searching",
    seoBlock:
      "AI tools like ChatGPT and Google's AI results surface businesses with strong profiles, consistent information, real reviews, and clear website content. Our SEO work builds all of that. We get your profile fully filled out, your website organized around the right terms, your reviews growing automatically, and your name showing up wherever someone is searching for the coverage you sell.",

    faqs: [
      {
        q: "Do you sell or quote insurance?",
        a: "No. We handle the ads and the follow up system that gets appointments booked. The licensed agent handles quotes, conversations, and the close. We generate the opportunity. You run with it.",
      },
      {
        q: "What kind of leads will come in?",
        a: "Leads who filled out a qualifying form and confirmed their number by text. That is not the same as a shared internet lead. Intent is higher because there are more steps to get through.",
      },
      {
        q: "Do you work with final expense and mortgage protection, or only health insurance?",
        a: "Both. Life insurance, covering final expense, mortgage protection, and living benefits, is the main focus. Health insurance is a natural second line for agents who are licensed for both.",
      },
      {
        q: "How fast does the follow up go out?",
        a: "Within seconds of the form submission. Text from your number, starts a conversation, routes to a booking link. Speed is the whole advantage over shared leads.",
      },
    ],

    meta: {
      title: "Meta Ads for Insurance Agents | Scale Mint",
      description:
        "We help life insurance and health insurance agents book more real appointments with people who actually want to talk. Qualifying process and follow up built first, then the volume follows.",
    },
  },
];
