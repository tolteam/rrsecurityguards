/**
 * data/services.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * All service page data for Rapid Response Security Guards.
 * Each entry drives its dedicated service page, the services hub,
 * and the Header navigation dropdown.
 */

import type { ServiceSlug } from "@/lib/routes";

export interface ServiceData {
  slug: ServiceSlug;
  title: string;
  shortTitle: string; // Used in nav dropdowns / hub cards
  h1: string;
  metaTitle: string;
  metaDescription: string;
  heroTagline: string;
  image: string; // S3/Vercel blob path
  features: string[];
  whyTitle: string;
  whyPoints: { heading: string; body: string }[];
  industries: string[]; // Industries this service applies to
  faqs: { q: string; a: string }[];
  body?: { heading: string; paragraphs: string[] }[]; // optional long-form sections
  ctaHeading: string;
  ctaSubtitle: string;
}

export const SERVICES: ServiceData[] = [
  {
    slug: "armed-security",
    title: "Armed Security Guards",
    shortTitle: "Armed Security",
    h1: "Armed Security Guard Services in Southern California",
    metaTitle: "Armed Security Guards | Rapid Response Security Guards",
    metaDescription:
      "Licensed armed security guards available 24/7 across California. Our armed officers provide deterrence, access control, and rapid response for high-risk environments.",
    heroTagline:
      "Professional armed security officers trained to protect your property, personnel, and assets — 24 hours a day, 7 days a week.",
    image: `/images/services/armed-security.webp`,
    features: [
      "24/7 Armed Protection",
      "Advanced Training Certified",
      "Rapid Response Teams",
      "High-Risk Facility Specialists",
      "Uniformed & Plainclothes Options",
      "PPO Licensed — PPO #121228",
    ],
    whyTitle: "Why Choose Armed Security Guards?",
    whyPoints: [
      {
        heading: "Maximum Deterrence",
        body: "A visible armed presence significantly reduces the likelihood of theft, vandalism, and criminal activity on your property.",
      },
      {
        heading: "Rapid Response",
        body: "Our armed officers are trained to respond quickly and decisively to threats, protecting your team and assets in critical situations.",
      },
      {
        heading: "Fully Licensed & Insured",
        body: "All armed guards hold valid California Bureau of Security and Investigative Services (BSIS) firearms permits and undergo rigorous background checks.",
      },
      {
        heading: "Customized Deployments",
        body: "Whether you need a single armed post or a full armed detail, we tailor coverage to your facility's specific threat level.",
      },
    ],
    industries: [
      "Banks & Financial Institutions",
      "Jewelry Stores & High-Value Retail",
      "Healthcare Facilities",
      "Government Buildings",
      "Warehouses & Distribution Centers",
      "Construction Sites",
    ],
    faqs: [
      {
        q: "What credentials do your armed security guards have?",
        a: "All armed guards hold a valid California BSIS Guard Card and an active Firearms Permit (BSIS). They undergo regular firearms qualification, de-escalation training, and a thorough background check before deployment.",
      },
      {
        q: "Can you deploy armed guards on short notice?",
        a: "Yes. In most California locations, we can have armed officers on-site within 24 hours. Contact us to discuss your timeline.",
      },
      {
        q: "Do armed guards wear uniforms?",
        a: "We offer both uniformed and plainclothes armed deployments depending on your security needs and the image you want to project.",
      },
      {
        q: "What types of businesses need armed security?",
        a: "Armed security is recommended for high-value inventory sites, banks, dispensaries, jewelry stores, government facilities, hospitals, and any environment with an elevated security risk.",
      },
    ],
    ctaHeading: "Ready for Armed Security Coverage?",
    ctaSubtitle:
      "Get a free quote for licensed armed security guard services in Southern California.",
  },
  {
    slug: "unarmed-security",
    title: "Unarmed Security Guards",
    shortTitle: "Unarmed Security",
    h1: "Unarmed Security Guard Services in Southern California",
    metaTitle: "Unarmed Security Guards | Rapid Response Security Guards",
    metaDescription:
      "Professional unarmed security guards for businesses, apartment complexes, events, and more across California. Licensed, trained, and customer-service focused.",
    heroTagline:
      "Highly trained unarmed security officers delivering a professional, approachable security presence for your property and people.",
    image: `/images/services/unarmed-security.webp`,
    features: [
      "Professional Appearance & Demeanor",
      "Access Control & Visitor Management",
      "Customer Service Focused",
      "Detailed Incident Reporting",
      "Patrol & Surveillance",
      "Flexible Scheduling",
    ],
    whyTitle: "Why Choose Unarmed Security Guards?",
    whyPoints: [
      {
        heading: "Professional & Approachable",
        body: "Our unarmed officers project authority and professionalism while remaining approachable to tenants, customers, and guests.",
      },
      {
        heading: "Cost-Effective Protection",
        body: "Unarmed security provides a highly effective deterrent and response capability at a lower cost than armed deployments — ideal for most commercial environments.",
      },
      {
        heading: "Trained in De-escalation",
        body: "Officers are trained in conflict resolution and de-escalation techniques to handle incidents calmly and effectively.",
      },
      {
        heading: "Detailed Reporting",
        body: "Every shift includes professional incident reports, keeping you fully informed about activity on your property.",
      },
    ],
    industries: [
      "Retail & Shopping Centers",
      "Office Buildings",
      "Apartment Complexes & HOAs",
      "Hotels & Hospitality",
      "Schools & Universities",
      "Corporate Campuses",
    ],
    faqs: [
      {
        q: "What is the difference between armed and unarmed security?",
        a: "Armed guards carry a firearm and are suited for high-risk environments. Unarmed guards provide a strong deterrent and professional presence without a firearm, and are ideal for most commercial, residential, and event settings.",
      },
      {
        q: "Are your unarmed guards licensed?",
        a: "Yes. All unarmed guards hold a valid California BSIS Guard Card and receive ongoing training in access control, emergency procedures, and customer service.",
      },
      {
        q: "Can I request specific uniform styles?",
        a: "Yes. We offer standard security uniforms, business casual attire, and custom uniforms to match your brand or facility requirements.",
      },
    ],
    ctaHeading: "Get Unarmed Security Coverage Today",
    ctaSubtitle:
      "Request a free quote for professional unarmed security guards in Southern California.",
  },
  {
    slug: "mobile-patrol",
    title: "Mobile Patrol Security",
    shortTitle: "Mobile Patrol",
    h1: "Mobile Patrol Security Services in Southern California",
    metaTitle: "Mobile Patrol Security | Rapid Response Security Guards",
    metaDescription:
      "GPS-tracked mobile patrol security across California. Cost-effective multi-location coverage with detailed patrol reports for businesses, communities, and construction sites.",
    heroTagline:
      "GPS-tracked mobile patrol units covering your property around the clock — providing a visible, unpredictable deterrent that stationary guards cannot.",
    image: `/images/services/mobile-patrol.webp`,
    features: [
      "GPS-Tracked Patrol Vehicles",
      "Multi-Location Coverage",
      "Random Patrol Patterns",
      "Detailed Digital Reports",
      "Drive-By & On-Site Patrol Options",
      "24/7 Availability",
    ],
    whyTitle: "Why Mobile Patrol?",
    whyPoints: [
      {
        heading: "Cost-Effective Multi-Site Coverage",
        body: "One mobile unit can cover multiple properties at a fraction of the cost of stationary guards at each location.",
      },
      {
        heading: "Unpredictable Deterrence",
        body: "Random patrol patterns make it impossible for criminals to predict when a security officer will be present — dramatically reducing risk.",
      },
      {
        heading: "GPS-Verified Patrols",
        body: "Every patrol is GPS-tracked and time-stamped. You receive digital reports confirming guard activity at your property.",
      },
      {
        heading: "Rapid Incident Response",
        body: "Mobile units can respond immediately to alarms or reports of suspicious activity across all your covered locations.",
      },
    ],
    industries: [
      "Commercial Properties",
      "HOAs & Residential Communities",
      "Construction Sites",
      "Parking Lots & Structures",
      "Industrial Facilities",
      "Retail Centers",
    ],
    faqs: [
      {
        q: "How does mobile patrol differ from a stationary guard?",
        a: "Mobile patrol officers drive marked security vehicles and make regular stops at your property throughout the night or day. This provides broad coverage across a larger area, making it ideal for properties that don't require a full-time on-site guard.",
      },
      {
        q: "Can mobile patrol cover multiple properties?",
        a: "Yes. That's one of mobile patrol's greatest advantages. A single unit can service several properties in close proximity on a rotating schedule.",
      },
      {
        q: "Do you provide patrol reports?",
        a: "Absolutely. After each patrol, you receive a detailed digital report including timestamps, GPS data, observations, and any incidents noted.",
      },
    ],
    ctaHeading: "Start Mobile Patrol Coverage Today",
    ctaSubtitle:
      "Flexible, GPS-verified mobile patrol services for single or multiple locations across California.",
  },
  {
    slug: "fire-watch",
    title: "Fire Watch Services",
    shortTitle: "Fire Watch",
    h1: "Fire Watch Security Services in Southern California",
    metaTitle: "Fire Watch Services | Rapid Response Security Guards",
    metaDescription:
      "OSHA-compliant fire watch services available 24/7 across California. Our trained fire watch guards monitor for fire hazards during sprinkler outages, hot work, and construction.",
    heroTagline:
      "24/7 fire watch coverage keeping your property compliant and your people safe — rapidly deployed whenever your fire suppression system is offline.",
    image: `/images/services/fire-watch.webp`,
    features: [
      "OSHA & NFPA Compliance",
      "Hot Work Monitoring",
      "Construction Site Specialists",
      "Emergency Response Ready",
      "Rapid Deployment — Often Same Day",
      "Detailed Watch Logs & Reports",
    ],
    whyTitle: "When Is Fire Watch Required?",
    whyPoints: [
      {
        heading: "Sprinkler System Outages",
        body: "When your fire suppression system is impaired for any reason — maintenance, repairs, or damage — fire watch is typically required by local codes and OSHA regulations.",
      },
      {
        heading: "Hot Work Operations",
        body: "Welding, cutting, grinding, and other hot work activities require fire watch monitoring to catch sparks and smoldering materials before they ignite.",
      },
      {
        heading: "Construction Sites",
        body: "Active construction projects often require continuous fire watch to comply with building department requirements and insurance policies.",
      },
      {
        heading: "Alarm System Failures",
        body: "If your fire alarm is compromised, fire watch provides a human presence to continuously monitor for signs of fire and alert occupants.",
      },
    ],
    industries: [
      "Construction Sites",
      "Commercial Buildings",
      "Industrial & Manufacturing",
      "Hospitals & Healthcare",
      "Hotels & Multi-Family Residential",
      "Warehouses",
    ],
    faqs: [
      {
        q: "How fast can you deploy a fire watch guard?",
        a: "In most cases, we can have a fire watch guard on-site within a few hours of your call. We understand fire watch situations are often urgent — rapid deployment is our priority.",
      },
      {
        q: "What does a fire watch guard actually do?",
        a: "Fire watch guards continuously patrol the affected area, looking for signs of fire, smoke, or hazardous conditions. They maintain a written log of all patrols and are trained to sound alarms and coordinate evacuation if needed.",
      },
      {
        q: "How long does fire watch last?",
        a: "Fire watch continues until your fire suppression or alarm system is fully restored and certified by the appropriate authority. This could be hours, days, or longer depending on the repair timeline.",
      },
    ],
    ctaHeading: "Need Fire Watch Coverage Now?",
    ctaSubtitle:
      "We offer rapid deployment fire watch services 24/7 across California. Call us for immediate assistance.",
  },
  {
    slug: "live-video-monitoring",
    title: "Live Video Monitoring",
    shortTitle: "Live Video Monitoring",
    h1: "Live Video Monitoring Security for California Properties",
    metaTitle: "Remote Video Surveillance Guards & Live Monitoring",
    metaDescription:
      "Trained guards watch your cameras live and act on what they see. Remote video surveillance for lots, sites and buildings across California. Get a quote.",
    heroTagline:
      "Remote video surveillance guards who watch your cameras in real time, verify what is happening and respond — so an incident is caught while it is still happening.",
    image: `/images/services/mobile-patrol.webp`,
    features: [
      "Live Camera Watching by Trained Staff",
      "Alarm & Motion Event Verification",
      "Works With Your Existing Cameras",
      "Pairs With Mobile Patrol Response",
      "After-Hours & Overnight Coverage",
      "Incident Reports & Video Evidence",
    ],
    whyTitle: "Why Property Owners Choose Live Video Monitoring",
    whyPoints: [
      {
        heading: "Incidents Are Caught As They Happen",
        body: "Recorded footage only tells you what went wrong after the damage is done. With live video monitoring security, a person is actually watching, so trespassers, loitering and break-ins can be challenged or escalated immediately.",
      },
      {
        heading: "Fewer False Alarms",
        body: "Motion alerts from unmonitored cameras are often wind, animals or headlights. A trained operator looks at the live view first and only escalates real events, so you are not paying for responses to nothing.",
      },
      {
        heading: "Coverage Where Posted Guards Are Hard To Justify",
        body: "Large lots, storage yards, vacant buildings and remote sites can be expensive to staff around the clock. Remote video surveillance guards extend coverage of many camera views at a fraction of the cost of a guard at every corner.",
      },
      {
        heading: "A Record You Can Use",
        body: "Every notable event is written up with the time, what was seen and the action taken, which supports insurance claims, property-manager follow-up and conversations with law enforcement.",
      },
    ],
    industries: [
      "Construction Sites",
      "Parking Lots & Garages",
      "Warehouses & Yards",
      "Vacant & Commercial Buildings",
      "Apartment & HOA Communities",
      "Retail Centers",
    ],
    body: [
      {
        heading: "What Is Live Video Monitoring?",
        paragraphs: [
          "Live video monitoring is a security service in which trained personnel watch live feeds from your surveillance cameras, verify what they see and take action. It is different from simply owning cameras that record to a hard drive. Recorded video is useful for investigations, but it does not stop anything. A monitored system adds a human decision-maker between the camera and the incident.",
          "When something unusual happens, such as a person climbing a fence, a vehicle entering a closed lot or someone lingering near equipment, the operator confirms it on camera. Depending on the instructions we set up with you, the next step may be a live audio warning where your system supports it, dispatching a patrol officer, contacting you or your property manager, or calling the police.",
        ],
      },
      {
        heading: "How Remote Video Surveillance Guards Work With Your Site",
        paragraphs: [
          "We start by reviewing your property, your existing cameras and the times of day you are most exposed. Most clients are concerned about nights, weekends and holidays, when nobody is on site. Together we define what counts as a reportable event, who gets called and in what order, and what the guard should do for each type of event.",
          "From there, monitoring runs on those written instructions. Because the operator follows a defined escalation plan rather than improvising, responses stay consistent from one shift to the next. Where a physical response is needed, live monitoring pairs naturally with our mobile patrol service, so an officer can be sent to a location that has already been verified on camera instead of driving to a false alert.",
        ],
      },
      {
        heading: "Where Live Monitoring Fits Best",
        paragraphs: [
          "Live monitoring is a strong fit for construction sites with equipment and materials left overnight, vacant buildings, commercial parking lots and garages, storage and equipment yards, and apartment or HOA common areas. It also works as a layer on top of a posted guard, giving the officer more eyes on areas they cannot walk constantly.",
          "It is not a replacement for every kind of protection. If you need someone to physically control access, check IDs or provide a visible deterrent at an entrance, a posted guard is still the right tool. Many properties combine the two, using armed or unarmed guards at key points and video monitoring for the rest of the property. We will tell you honestly which mix makes sense when we scope your site.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is live video monitoring security?",
        a: "It is a service where trained security staff watch your cameras in real time, verify events and follow an agreed plan to respond, rather than just recording footage for later review.",
      },
      {
        q: "Can you monitor the cameras I already have?",
        a: "In many cases yes. It depends on the type of cameras and recorder and whether they can be accessed remotely. Tell us what you have in the quote request and we will confirm what is workable.",
      },
      {
        q: "What happens when you see something suspicious?",
        a: "We follow the escalation plan set up for your property. That can include contacting you or your manager, sending a patrol officer, or calling law enforcement, depending on what was seen.",
      },
      {
        q: "Is remote video surveillance cheaper than a posted guard?",
        a: "It is often more economical for large or low-traffic areas because one operator can watch many camera views. Pricing depends on the number of cameras and hours covered, so request a quote for your property.",
      },
      {
        q: "Can live monitoring be combined with patrol or on-site guards?",
        a: "Yes. Many clients pair monitoring with mobile patrol or a posted guard so there is both eyes on the cameras and a physical response when needed.",
      },
    ],
    ctaHeading: "Want Someone Watching Your Cameras?",
    ctaSubtitle:
      "Tell us about your property and cameras and we will recommend a live video monitoring plan. Request a free quote today.",
  },
  {
    slug: "temporary-security",
    title: "Temporary Security Guards",
    shortTitle: "Temporary Security",
    h1: "Temporary Security Guards for Short-Term and Urgent Needs",
    metaTitle: "Emergency & Same-Day Security Guards in California",
    metaDescription:
      "Need guards for a few days, a project or a sudden problem? We place licensed temporary security guards fast, often same day. Request a quote now.",
    heroTagline:
      "Licensed temporary security guards for short-term projects, urgent situations and coverage gaps — placed quickly, with no long-term commitment required for the situation at hand.",
    image: `/images/services/commercial-security.webp`,
    features: [
      "Short-Term & Project-Based Coverage",
      "Emergency & Same-Day Requests",
      "Licensed California Guards",
      "Coverage for Staff Shortages",
      "Armed or Unarmed Options",
      "Easy Scale-Up or Wind-Down",
    ],
    whyTitle: "When Temporary Security Guards Make Sense",
    whyPoints: [
      {
        heading: "Sudden Incidents",
        body: "After a break-in, vandalism, a fire, a flood or a threat against your property, you may need guards right away while repairs, insurance and permanent plans are sorted out. Emergency security guards put a visible presence on site quickly.",
      },
      {
        heading: "Special Projects & Events",
        body: "Renovations, move-outs, product launches, film shoots and one-off gatherings often need security for days or weeks, not a standing contract. Temporary coverage matches the length of the job.",
      },
      {
        heading: "Coverage Gaps",
        body: "If your current guard calls out, your provider drops a shift or you are between vendors, a temporary placement keeps the post covered so the property is never unattended.",
      },
      {
        heading: "Labor Disputes & Heightened Risk Periods",
        body: "Periods of tension, evictions, closures or other elevated risk can call for extra guards for a defined window. We staff to the risk and then scale back when it passes.",
      },
    ],
    industries: [
      "Construction Sites",
      "Commercial & Office Buildings",
      "Retail & Shopping Centers",
      "Warehouses",
      "Apartment & HOA Communities",
      "Private & Corporate Events",
    ],
    body: [
      {
        heading: "What Are Temporary Security Guards?",
        paragraphs: [
          "Temporary security guards are licensed officers assigned to your property for a limited, defined period instead of an ongoing contract. The engagement might last one night, a weekend, a few weeks or until a specific project finishes. The officers wear the same professional uniform and follow the same written post orders as any other post we staff.",
          "Because the need is usually unexpected or short-lived, speed and clear scoping matter more than long paperwork. We ask a few direct questions: where the property is, what you are worried about, what hours you need covered and whether an armed or unarmed officer is appropriate. Then we confirm staffing and give you a start time.",
        ],
      },
      {
        heading: "Emergency and Same-Day Security Guards",
        paragraphs: [
          "When something has already gone wrong, hours matter. We prioritize urgent requests and, in many cases, can place emergency security guards the same day, depending on location and availability. If you call early, your chances improve, and we will be upfront if a specific time cannot be met rather than promising something we cannot deliver.",
          "On arrival, the officer walks the property, notes vulnerable points such as open doors, damaged fences or unlit areas, and begins a log of activity. You receive reporting on what happened during the shift so that you can brief your insurer, manager or the police if needed.",
        ],
      },
      {
        heading: "Moving From Temporary to Ongoing Coverage",
        paragraphs: [
          "Some temporary placements end cleanly when the project does. Others show that a property needs a longer-term plan. If that is the case, we can convert the post into a regular schedule, add mobile patrol or live video monitoring, or change the guard type, without starting your vetting over from scratch. There is no obligation to do so, and the decision is yours.",
        ],
      },
    ],
    faqs: [
      {
        q: "How quickly can you provide temporary security guards?",
        a: "Many urgent requests can be staffed the same day, depending on location and shift length. Call or submit the quote form with your address and hours and we will confirm what is possible.",
      },
      {
        q: "How long can a temporary guard stay on site?",
        a: "As long as you need. Placements can be a single shift, several days, or weeks. If the need extends, we simply continue the post.",
      },
      {
        q: "Are temporary guards licensed?",
        a: "Yes. Guards we place are licensed to work as security officers in California, and armed posts require the additional armed credentials.",
      },
      {
        q: "Can I choose between armed and unarmed temporary guards?",
        a: "Yes. We will help you decide based on the risk at your property. See our armed and unarmed security pages for the difference.",
      },
      {
        q: "Do I need a long-term contract for temporary security?",
        a: "No. Temporary coverage is scoped to the specific period or project. Terms are confirmed when we quote the job.",
      },
    ],
    ctaHeading: "Need Security Guards Right Away?",
    ctaSubtitle:
      "Tell us the address, the hours and what is going on, and we will work on getting temporary or emergency guards to you quickly.",
  },
  {
    slug: "construction-security",
    title: "Construction Site Security",
    shortTitle: "Construction Security",
    h1: "Construction Site Security Services in Southern California",
    metaTitle: "Construction Site Security | Rapid Response Security Guards",
    metaDescription:
      "Protect your construction site from theft, vandalism, and unauthorized access. Licensed construction site security guards available 24/7 across California.",
    heroTagline:
      "Protecting your equipment, materials, and crew around the clock — deterring theft and vandalism before they cost you downtime.",
    image: `/images/services/construction-security.webp`,
    features: [
      "Equipment & Material Protection",
      "Perimeter Security & Access Control",
      "Theft & Vandalism Prevention",
      "After-Hours & Weekend Coverage",
      "Fire Watch Integration",
      "Detailed Incident Reporting",
    ],
    whyTitle: "Why Construction Sites Need Dedicated Security",
    whyPoints: [
      {
        heading: "Protect Expensive Equipment",
        body: "Construction sites hold tens of thousands of dollars in tools, equipment, and materials. A security presence prevents opportunistic theft that can cause costly project delays.",
      },
      {
        heading: "After-Hours Vulnerability",
        body: "The highest-risk period for construction sites is overnight and on weekends when no workers are present. Our guards fill that gap.",
      },
      {
        heading: "Liability & Safety",
        body: "Unauthorized persons on a construction site create serious liability exposure. Security guards control access and keep trespassers out.",
      },
      {
        heading: "Insurance Compliance",
        body: "Many construction insurance policies require on-site security for coverage to remain valid. We can provide documentation of guard activity for your insurer.",
      },
    ],
    industries: [
      "General Contractors",
      "Real Estate Developers",
      "Infrastructure Projects",
      "Commercial Construction",
      "Residential Development",
      "Demolition Sites",
    ],
    faqs: [
      {
        q: "Do you provide security for small residential construction projects?",
        a: "Yes. We scale our services to fit projects of all sizes, from small residential builds to large commercial developments.",
      },
      {
        q: "Can you combine construction security with fire watch?",
        a: "Absolutely. We frequently provide combined construction security and fire watch coverage, which can be more cost-effective than two separate contracts.",
      },
      {
        q: "What hours do construction site guards work?",
        a: "We offer flexible scheduling — overnight only, weekend only, or 24/7 continuous coverage — based on your project's needs.",
      },
    ],
    ctaHeading: "Protect Your Construction Site",
    ctaSubtitle:
      "Get a custom security plan for your project — we serve construction sites throughout California.",
  },
  {
    slug: "events",
    title: "Event Security Services",
    shortTitle: "Event Security",
    h1: "Event Security Services in Southern California",
    metaTitle: "Event Security Services | Rapid Response Security Guards",
    metaDescription:
      "Professional event security guards for concerts, corporate events, private parties, and festivals across California. Crowd management, entry control, and VIP protection.",
    heroTagline:
      "From intimate private parties to large-scale concerts — our event security team ensures every guest feels safe while your event runs without incident.",
    image: `/images/services/event-security.webp`,
    features: [
      "Crowd Management",
      "Entry Control & ID Verification",
      "VIP & Guest Protection",
      "Emergency Coordination",
      "Licensed Uniformed Guards",
      "Flexible Team Sizing",
    ],
    whyTitle: "What Our Event Security Teams Handle",
    whyPoints: [
      {
        heading: "Entry Control",
        body: "Trained officers manage guest flow, verify credentials, and prevent unauthorized entry — keeping your event safe from the moment doors open.",
      },
      {
        heading: "Crowd Management",
        body: "Our guards are trained in crowd dynamics and de-escalation, ready to prevent and respond to disturbances before they escalate.",
      },
      {
        heading: "VIP Protection",
        body: "Discreet close protection for speakers, performers, executives, or other high-profile guests attending your event.",
      },
      {
        heading: "Emergency Coordination",
        body: "In the event of a medical emergency, evacuation, or security incident, our team coordinates directly with first responders to ensure a rapid, organized response.",
      },
    ],
    industries: [
      "Concerts & Music Festivals",
      "Corporate Events & Conferences",
      "Private Parties & Celebrations",
      "Sporting Events",
      "Religious Gatherings",
      "Nightclubs & Venues",
    ],
    faqs: [
      {
        q: "How many security guards do I need for my event?",
        a: "The number depends on your expected attendance, venue size, alcohol service, and risk factors. We assess your event and recommend the appropriate team size and deployment plan.",
      },
      {
        q: "Do you provide event security on short notice?",
        a: "We do our best to accommodate last-minute requests. Contact us as early as possible for the best availability, especially for larger events.",
      },
      {
        q: "Can you provide armed event security?",
        a: "Yes. For high-profile events or high-risk environments, we can provide armed event security guards in addition to unarmed officers.",
      },
    ],
    ctaHeading: "Secure Your Next Event",
    ctaSubtitle:
      "Tell us about your event and we'll build a security plan that fits your venue, guest count, and budget.",
  },
  {
    slug: "executive-protection",
    title: "Executive Protection",
    shortTitle: "Executive Protection",
    h1: "Executive Protection Services in Southern California",
    metaTitle: "Executive Protection | Rapid Response Security Guards",
    metaDescription:
      "Discreet executive protection and personal security for VIPs, executives, and high-profile individuals across California. Secure transportation, threat assessment, and close protection.",
    heroTagline:
      "Discreet, professional close protection for executives, VIPs, and high-profile individuals — ensuring your safety without disrupting your day.",
    image: `/images/services/executive-protection.webp`,
    features: [
      "Close Protection Officers (CPO)",
      "Discreet, Low-Profile Coverage",
      "Secure Transportation & Escorts",
      "Threat Detection & Risk Assessment",
      "Advance Route Planning",
      "24/7 Protection Available",
    ],
    whyTitle: "Our Executive Protection Approach",
    whyPoints: [
      {
        heading: "Threat Assessment",
        body: "Before deployment, our team conducts a thorough threat and vulnerability assessment to understand your risk profile and design an appropriate protection plan.",
      },
      {
        heading: "Trained CPOs",
        body: "Our close protection officers have backgrounds in law enforcement, military, and private security — bringing real-world experience to every assignment.",
      },
      {
        heading: "Discreet Presence",
        body: "We understand that visibility matters. Our CPOs operate at whatever profile suits your needs — from low-visibility business attire to formal security details.",
      },
      {
        heading: "Secure Transportation",
        body: "We coordinate and escort your travel, assessing routes in advance and adapting in real time to changing conditions.",
      },
    ],
    industries: [
      "Corporate Executives & C-Suite",
      "Entertainment & Media Personalities",
      "Political Figures & Dignitaries",
      "High-Net-Worth Individuals",
      "Tech & Startup Leadership",
      "International Business Travelers",
    ],
    faqs: [
      {
        q: "What qualifications do your executive protection officers have?",
        a: "Our CPOs hold California BSIS Guard Cards, many hold firearms permits, and have backgrounds in law enforcement, military special operations, or professional protection services.",
      },
      {
        q: "Is executive protection only for celebrities?",
        a: "Not at all. Executive protection is for anyone who faces elevated personal risk — including corporate executives, tech leaders, public figures, family members of high-profile individuals, and international travelers.",
      },
      {
        q: "Do you offer short-term executive protection?",
        a: "Yes. We provide protection for specific events, trips, or periods of elevated risk as well as ongoing long-term assignments.",
      },
    ],
    ctaHeading: "Protect What Matters Most",
    ctaSubtitle:
      "Discuss your executive protection needs with our team. All consultations are confidential.",
  },
  {
    slug: "residential-security",
    title: "Residential Security",
    shortTitle: "Residential Security",
    h1: "Residential Security Services in Southern California",
    metaTitle: "Residential Security Guards | Rapid Response Security Guards",
    metaDescription:
      "Professional residential security guards for gated communities, HOAs, apartment complexes, and private estates across California. Access control, patrol, and concierge security.",
    heroTagline:
      "Keeping your community, complex, or estate safe with professional residential security guards who understand the unique needs of home environments.",
    image: `/images/services/residential-security.webp`,
    features: [
      "Gated Communities & HOAs",
      "Apartment & Condo Complexes",
      "Private Estates & Properties",
      "Neighborhood Patrol Services",
      "Access Control & Guest Management",
      "Concierge-Style Security",
    ],
    whyTitle: "Residential Security Solutions",
    whyPoints: [
      {
        heading: "HOA & Gated Communities",
        body: "Our guards enforce community rules, manage gate access, and patrol common areas — acting as the face of your community's security program.",
      },
      {
        heading: "Apartment & Multi-Family",
        body: "We provide lobby security, parking lot patrol, and incident response for apartment complexes and condominium buildings.",
      },
      {
        heading: "Private Estate Protection",
        body: "For high-value private residences, we offer discreet on-site security and perimeter monitoring tailored to estate environments.",
      },
      {
        heading: "Neighborhood Patrol",
        body: "Mobile patrol units cover residential neighborhoods, providing a visible deterrent and rapid response for entire communities.",
      },
    ],
    industries: [
      "Gated Communities",
      "HOAs & Planned Developments",
      "Apartment & Condo Complexes",
      "Private Estates & Luxury Homes",
      "Mixed-Use Residential Developments",
      "Senior Living Communities",
    ],
    faqs: [
      {
        q: "Do you work with HOA management companies?",
        a: "Yes. We frequently partner with HOA management companies and property managers to provide seamless security services for communities they manage.",
      },
      {
        q: "Can residential security guards enforce HOA rules?",
        a: "Our guards can monitor for rule violations (parking, guest access, noise, etc.) and document incidents for HOA management, though they do not have the authority to issue fines.",
      },
      {
        q: "What is concierge security?",
        a: "Concierge security combines traditional security functions with front-desk guest services — greeting residents and visitors, managing deliveries, and providing a professional building presence.",
      },
    ],
    ctaHeading: "Secure Your Community or Property",
    ctaSubtitle:
      "Get a custom residential security plan for your community, complex, or estate.",
  },
  {
    slug: "loss-prevention",
    title: "Loss Prevention Security",
    shortTitle: "Loss Prevention",
    h1: "Loss Prevention Security Services in Southern California",
    metaTitle: "Loss Prevention Security | Rapid Response Security Guards",
    metaDescription:
      "Expert loss prevention officers for retail stores, shopping centers, and warehouses across California. Reduce shrink, deter shoplifting, and protect your bottom line.",
    heroTagline:
      "Specialized loss prevention officers who reduce retail shrink, deter shoplifting, and protect your inventory without disrupting the customer experience.",
    image: `/images/services/commercial-security.webp`,
    features: [
      "Uniformed & Plainclothes Officers",
      "Shoplifting Deterrence & Apprehension",
      "Inventory Shrink Reduction",
      "CCTV Monitoring Support",
      "Employee Theft Detection",
      "Incident Documentation & Reporting",
    ],
    whyTitle: "How Loss Prevention Protects Your Business",
    whyPoints: [
      {
        heading: "Visible Deterrence",
        body: "Uniformed LP officers at entry points and on the floor significantly reduce opportunistic shoplifting before it happens.",
      },
      {
        heading: "Undercover Operations",
        body: "Plainclothes LP officers blend into your store environment to detect and document organized retail crime and employee theft.",
      },
      {
        heading: "Lawful Apprehension",
        body: "Our LP officers are trained in the legal requirements for detaining and documenting shoplifting incidents — minimizing your liability exposure.",
      },
      {
        heading: "Shrink Analysis",
        body: "We work with your team to identify high-shrink areas and times, deploying resources strategically to have maximum impact.",
      },
    ],
    industries: [
      "Retail Stores",
      "Shopping Centers & Malls",
      "Grocery & Pharmacy Chains",
      "Warehouses & Distribution",
      "Liquor Stores",
      "Electronics & High-Value Retail",
    ],
    faqs: [
      {
        q: "What is the difference between a loss prevention officer and a regular security guard?",
        a: "Loss prevention officers are specifically trained in retail theft detection, shoplifter apprehension, and shrink reduction techniques — going beyond general security duties.",
      },
      {
        q: "Can LP officers make citizen's arrests?",
        a: "Yes. In California, LP officers may detain shoplifters under merchant privilege statutes when specific conditions are met. Our officers are trained on these legal requirements.",
      },
      {
        q: "Do you provide plainclothes loss prevention officers?",
        a: "Yes. Plainclothes officers are highly effective at catching organized retail crime that uniformed presence alone may not deter.",
      },
    ],
    ctaHeading: "Reduce Shrink & Protect Your Bottom Line",
    ctaSubtitle:
      "Talk to our team about a customized loss prevention strategy for your retail environment.",
  },
];

/** Quick lookup by slug */
export const SERVICE_BY_SLUG = Object.fromEntries(
  SERVICES.map((s) => [s.slug, s])
) as Record<string, ServiceData>;
