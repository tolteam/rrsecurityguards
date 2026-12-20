export type GapArticle = {
  slug: string;
  hubSlug: string;
  hubName: string;
  hubAnchor: string;
  path: string;
  title: string;
  h1: string;
  metaDescription: string;
  focusKeyword: string;
  tags: string[];
  datePublished: string;
  badge: string;
  ctaHeading: string;
  ctaText: string;
  faqs: { q: string; a: string }[];
  contentHtml: string;
};

const faqHtml = (faqs: { q: string; a: string }[]) =>
  `<h2>Frequently Asked Questions</h2>\n` + faqs.map((f) => `<h3>${f.q}</h3>\n<p>${f.a}</p>`).join("\n");

function build(a: Omit<GapArticle, "path" | "contentHtml"> & { body: string }): GapArticle {
  const { body, ...rest } = a;
  return { ...rest, path: `/services/${a.hubSlug}/${a.slug}`, contentHtml: `${body}\n${faqHtml(a.faqs)}` };
}

export const COST_ARTICLE = build({
  slug: "cost",
  hubSlug: "unarmed-security",
  hubName: "Unarmed Security",
  hubAnchor: "unarmed security guard services",
  title: "Security Guard Cost per Hour in California: 2026 Price Guide",
  h1: "How Much Does a Security Guard Cost?",
  metaDescription:
    "Typical California security guard rates per hour, what drives the price, and how to compare quotes without hidden fees. Includes armed vs. unarmed ranges.",
  focusKeyword: "how much does a security guard cost",
  tags: ["Security Guard Cost", "Unarmed Security", "Orange County"],
  datePublished: "2026-12-20",
  badge: "Pricing Guide",
  ctaHeading: "Want a Real Number for Your Property?",
  ctaText: "Tell us the location, hours and type of coverage and we will send a written quote.",
  faqs: [
    { q: "How much does a security guard cost per hour?", a: "As a general market range in California, unarmed guards are often billed at roughly $30 to $50 per hour and armed guards at roughly $45 to $75 per hour. Your rate depends on city, schedule and contract terms. These are typical market figures, not a quote from any one company." },
    { q: "How much does it cost to hire a security guard company for a month?", a: "Multiply the hourly bill rate by the hours you need. One guard covering 40 hours a week is about 173 hours a month, while 24/7 coverage on one post is roughly 730 hours. Mobile patrol is usually priced per visit or per month and is far cheaper than a fixed post." },
    { q: "Are armed security guards more expensive than unarmed guards?", a: "Yes. Armed guards need additional state licensing, firearms qualification, and higher insurance, so the bill rate is typically noticeably higher than for unarmed guards." },
    { q: "Why do some companies quote much lower rates?", a: "Very low rates can signal unlicensed staff, no workers' compensation or liability coverage, or no supervision. Always verify the company license and insurance before comparing price." },
    { q: "Do holidays and overnight shifts cost more?", a: "Often yes. Many contracts bill holidays at a premium, and short-notice or event staffing can cost more than a standing contract. Ask for the holiday and overtime policy in writing." },
  ],
  body: `<p>In California, security guard pricing is quoted as an hourly bill rate. As a rough market guide, unarmed guards commonly run about <strong>$30 to $50 per hour</strong> and armed guards about <strong>$45 to $75 per hour</strong>. These are typical market ranges only. The real number for your property depends on the factors below, so treat this page as a budgeting guide and request a written quote.</p>

<h2>Typical California Security Guard Rates</h2>
<table>
<thead><tr><th>Service</th><th>Typical market range</th></tr></thead>
<tbody>
<tr><td>Unarmed guard, fixed post</td><td>About $30 to $50 per hour</td></tr>
<tr><td>Armed guard, fixed post</td><td>About $45 to $75 per hour</td></tr>
<tr><td>Fire watch guard</td><td>Often priced like unarmed, sometimes with a minimum shift</td></tr>
<tr><td>Mobile patrol</td><td>Priced per visit or per month, usually well below a fixed post</td></tr>
</tbody>
</table>
<p>Figures vary by city, season and demand. Orange County and Los Angeles County rates tend to sit toward the higher end of the market because of wage and insurance costs.</p>

<h2>What Drives the Price</h2>
<ul>
<li><strong>Armed vs. unarmed:</strong> armed coverage adds licensing, training, and insurance cost. See our overview of <a href="/services/unarmed-security">unarmed security guard services</a> to decide whether you need it at all.</li>
<li><strong>Hours and schedule:</strong> nights, weekends and holidays can cost more. Long, steady contracts are usually priced better than one-off shifts.</li>
<li><strong>Location:</strong> local minimum wage, commute time, and the number of qualified guards nearby.</li>
<li><strong>Contract length:</strong> month-to-month is flexible; longer terms often lower the rate.</li>
<li><strong>Duties:</strong> simple presence costs less than access control, patrol tours, report writing, or specialized training.</li>
<li><strong>Supervision and equipment:</strong> vehicles, radios, and guard tour systems may be built into the rate or billed separately.</li>
</ul>

<h2>What the Bill Rate Actually Covers</h2>
<p>The hourly rate is not what the guard earns. It includes wages, payroll taxes, workers' compensation, general liability insurance, uniforms, training, supervision, scheduling and company overhead. A rate that looks cheap may be skipping one of these, which can leave you exposed if there is an incident or an injury on your property.</p>

<h2>How to Compare Quotes Fairly</h2>
<ol>
<li>Confirm each company holds a current Private Patrol Operator license and that its guards hold valid guard cards. Our guide to <a href="/services/unarmed-security/guard-card">how to verify a security guard's license</a> shows you how.</li>
<li>Ask for proof of liability and workers' compensation coverage.</li>
<li>Compare the same hours, the same duties, and the same post orders.</li>
<li>Ask how holidays, overtime, sick call-outs and replacements are billed.</li>
<li>Find out whether there are minimum shifts, deposits or cancellation terms.</li>
</ol>

<h2>Ways to Control Cost Without Cutting Safety</h2>
<ul>
<li>Staff only the high-risk hours, such as nights and weekends, instead of every hour.</li>
<li>Match the guard to the risk. Most offices, retail and residential communities do well with unarmed coverage.</li>
<li>Consider patrol visits for low-activity sites instead of a stationary guard.</li>
<li>Write clear post orders so you are paying for useful work, not idle time.</li>
</ul>

<h2>A Worked Budgeting Example</h2>
<p>Suppose a business park wants one unarmed guard on site from 6 p.m. to 6 a.m., seven nights a week. That is 12 hours a night, or 84 hours a week, which is about 364 hours a month. At an illustrative \$35 per hour the monthly total would be around \$12,700; at \$45 per hour it would be about \$16,400. The same park using two scheduled patrol visits per night would normally pay far less, but would not have anyone physically present between visits. This is only an illustration to show how the arithmetic works, not a price list, so always base your budget on a written proposal for your own site.</p>

<h2>Common Hidden Costs to Ask About</h2>
<ul>
<li><strong>Holiday premiums:</strong> some companies bill holidays at one and a half times the normal rate.</li>
<li><strong>Overtime and double shifts:</strong> if a guard calls out and another covers, who pays the difference?</li>
<li><strong>Minimum shift length:</strong> short shifts for events or emergencies may be billed at a four-hour minimum.</li>
<li><strong>Equipment:</strong> vehicles, bikes, guard tour wands, body cameras or special uniforms.</li>
<li><strong>Supervisor visits and reporting:</strong> confirm that regular supervision and digital reporting are included.</li>
<li><strong>Cancellation terms:</strong> find out how much notice you must give to end or change the contract.</li>
</ul>

<h2>Armed vs. Unarmed: Why the Gap Exists</h2>
<p>Armed officers must complete additional firearms training, hold a separate firearms permit, and be covered by a stronger insurance policy. Companies also tend to pay armed guards higher wages because the pool of qualified candidates is smaller. That is why the armed rate is higher, and why choosing the lowest level of protection that genuinely fits your risk is the simplest way to control spending. Most offices, shops, residential communities and construction sites are well served by unarmed officers, while cash handling, jewelry, cannabis, or credible threats may justify armed coverage.</p>

<h2>Get a Written Quote</h2>
<p>Rapid Response Security Guards serves Orange County and Southern California. Use the quote form on this page with your address, hours and the type of coverage you need and we will respond with a written proposal. Prefer to talk? Call <a href="tel:+19498187712">(949) 818-7712</a>.</p>`,
});

export const GUARD_CARD_ARTICLE = build({
  slug: "guard-card",
  hubSlug: "unarmed-security",
  hubName: "Unarmed Security",
  hubAnchor: "licensed unarmed security guards",
  title: "California Guard Card & PPO License: How to Check",
  h1: "How to Verify a Security Guard's License in California",
  metaDescription:
    "Hiring security? Learn what a BSIS guard card and a PPO license are, how to look them up online, and the red flags that mean a company is not legitimate.",
  focusKeyword: "bsis guard card",
  tags: ["BSIS Guard Card", "PPO License", "Unarmed Security", "California"],
  datePublished: "2026-12-20",
  badge: "Buyer Guide",
  ctaHeading: "Hire a Licensed Security Company",
  ctaText: "Ask for our license details and a written quote for your property.",
  faqs: [
    { q: "What is a BSIS guard card?", a: "The guard card is the registration issued by the California Bureau of Security and Investigative Services (BSIS) that every security guard must hold to work. It is issued after a background check and required training." },
    { q: "What is a PPO license?", a: "A Private Patrol Operator (PPO) license is the license a company must hold to provide security guard services for pay in California. It belongs to the company, not to individual guards." },
    { q: "How do I know if my security guard is licensed?", a: "Ask to see the guard's registration card and look up the license number on the state license search. Confirm the status is current and the name matches." },
    { q: "Is a guard card the same as a firearms permit?", a: "No. Armed guards need an additional firearms permit on top of a valid guard card, and the permit is tied to their employer." },
    { q: "What should I do if a company cannot show a license?", a: "Do not sign a contract. Hiring an unlicensed company can expose you to liability, and you can report concerns to BSIS." },
  ],
  body: `<p>In California, two different licenses matter when you hire security. The <strong>guard card</strong> belongs to the individual guard. The <strong>PPO license</strong> belongs to the company. Both are issued by the Bureau of Security and Investigative Services (BSIS), and both can be checked in minutes. This guide is written for buyers who want to be sure the company and the guards they hire are legitimate.</p>

<h2>Guard Card vs. PPO License</h2>
<table>
<thead><tr><th></th><th>Guard card</th><th>PPO license</th></tr></thead>
<tbody>
<tr><td>Held by</td><td>An individual security guard</td><td>A security company</td></tr>
<tr><td>Issued by</td><td>BSIS</td><td>BSIS</td></tr>
<tr><td>Purpose</td><td>Allows the person to work as a guard</td><td>Allows the company to sell guard services</td></tr>
<tr><td>Armed work</td><td>Needs a separate firearms permit as well</td><td>Company must be authorized to provide armed services</td></tr>
</tbody>
</table>

<h2>What a Guard Has to Do to Earn a Card</h2>
<ul>
<li>Pass a fingerprint-based criminal background check.</li>
<li>Complete the required BSIS training courses.</li>
<li>Apply for registration and keep it current through periodic renewal.</li>
</ul>
<p>Because requirements and fees can change, confirm current details with BSIS directly.</p>

<h2>How to Verify a License Step by Step</h2>
<ol>
<li><strong>Get the numbers.</strong> Ask the company for its PPO license number and, for any guard on your site, the guard card number.</li>
<li><strong>Use the state lookup.</strong> The California Department of Consumer Affairs offers a free online license search. Choose the Bureau of Security and Investigative Services and search by name or number.</li>
<li><strong>Check the status.</strong> Look for a current, active status and confirm the expiration date has not passed.</li>
<li><strong>Match the name.</strong> The name on the card should match the guard standing in front of you, ideally with a photo ID.</li>
<li><strong>Look for discipline.</strong> The record may show actions against a license.</li>
<li><strong>Verify insurance.</strong> Ask for a certificate of liability insurance and workers' compensation coverage.</li>
</ol>

<h2>Red Flags When Hiring a Security Company</h2>
<ul>
<li>It will not give you a PPO license number, or the number does not match the company name.</li>
<li>Guards cannot show a registration card on duty.</li>
<li>Pricing is far below other quotes with no explanation.</li>
<li>No proof of insurance or an unwillingness to name your account supervisor.</li>
<li>Pressure to sign immediately or to pay in cash.</li>
</ul>

<h2>Why It Matters</h2>
<p>Unlicensed guards may not have passed a background check or training, and an incident involving one can create legal and insurance problems for the property owner. Verifying takes minutes and protects your tenants, staff and customers. If you are comparing prices as well, read <a href="/services/unarmed-security/cost">how much a security guard costs</a>.</p>

<h2>What to Ask Every Security Company Before You Sign</h2>
<ul>
<li>What is your PPO license number, and when does it expire?</li>
<li>Are all guards W-2 employees covered by your workers' compensation policy, or independent contractors?</li>
<li>Can you send a certificate of insurance naming my business as an additional insured?</li>
<li>How do you confirm that each guard's card is current before every assignment?</li>
<li>Who supervises the account, and how do I reach them after hours?</li>
<li>What happens if the guard assigned to my site does not show up?</li>
</ul>

<h2>Armed Guards Need More Than a Guard Card</h2>
<p>If you plan to hire armed security, the guard must also hold a valid firearms permit issued by BSIS, and the permit is tied to the employer. Ask to see it in addition to the guard card, and confirm the company is authorized to provide armed services. A guard carrying a firearm without the permit is a serious violation and a major liability for the property owner who hired the company.</p>

<h2>How Often Should You Re-Check?</h2>
<p>Licenses expire and can be suspended, so a one-time check is not enough. Re-verify your provider at contract renewal, whenever the guard assigned to your site changes, and any time something about the service seems off. Many property managers add a license check to their quarterly vendor review. A reputable company will welcome the request and give you the information without hesitation.</p>

<h2>Our Licensing</h2>
<p>Rapid Response Security Guards is licensed and insured (PPO #121228) and all of our <a href="/services/unarmed-security">licensed unarmed security guards</a> hold a valid California BSIS guard card. Feel free to verify us using the steps above, then use the quote form to start a conversation.</p>`,
});

export const FIRE_WATCH_ARTICLE = build({
  slug: "what-is-fire-watch",
  hubSlug: "fire-watch",
  hubName: "Fire Watch",
  hubAnchor: "fire watch security services",
  title: "What Is Fire Watch? California Requirements Explained",
  h1: "What Is Fire Watch Security and When Is It Required in California?",
  metaDescription:
    "Fire watch guards patrol a building when sprinklers or alarms are down or during hot work. Learn the duties, when it is required and how to arrange it.",
  focusKeyword: "what is fire watch security",
  tags: ["Fire Watch", "Fire Safety", "California"],
  datePublished: "2026-12-20",
  badge: "Fire Watch Guide",
  ctaHeading: "Need a Fire Watch Guard Fast?",
  ctaText: "Send your address and schedule and we will respond quickly with availability.",
  faqs: [
    { q: "What is fire watch security?", a: "Fire watch is a temporary service where a trained guard continuously patrols a building or work area to spot fire, smoke or hazards when normal fire protection is impaired or when hot work is underway." },
    { q: "When is fire watch required in California?", a: "Typically when a sprinkler or fire alarm system is out of service, during certain hot work such as welding or cutting, and on some construction sites. The local fire authority decides the exact requirement, so confirm with your fire department or inspector." },
    { q: "What does a fire watch guard do?", a: "They patrol the designated area on a set schedule, look for signs of fire or hazards, keep a written log, and alert occupants and call 911 if needed." },
    { q: "How long does fire watch last?", a: "Until the system is restored and approved by the authority having jurisdiction, or until hot work is finished and the required post-work monitoring period ends." },
    { q: "How much does fire watch cost?", a: "It is generally billed hourly, and the total depends on how many hours and days are needed. Costs vary by city and schedule, so request a quote with your timeline." },
  ],
  body: `<p>Fire watch is a temporary safety measure. A trained person patrols a building or work area to catch a fire early whenever the normal protection, such as sprinklers or the fire alarm, is not working, or when work that can start a fire is taking place. In California it is usually ordered by the local fire department or required by an insurer, so it is worth understanding before you get a notice.</p>

<h2>What Is a Fire Watch Guard?</h2>
<p>A fire watch guard is a security officer whose only job is to look for fire. Unlike a regular post, they are not distracted by visitors or other duties. They walk the assigned area at set intervals, record each round in a log, and sound the alarm and call 911 the moment they see smoke, flame or a dangerous condition.</p>

<h2>When Is Fire Watch Required?</h2>
<p>The exact rule depends on your local fire authority and the building, but common triggers include:</p>
<ul>
<li><strong>Sprinkler system impairment:</strong> the system is shut off for repair, maintenance or a failed inspection.</li>
<li><strong>Fire alarm outage:</strong> the alarm panel or monitoring is down.</li>
<li><strong>Hot work:</strong> welding, cutting, brazing or grinding, usually with a watch during the work and for a period afterwards.</li>
<li><strong>Construction or renovation:</strong> projects where fire protection systems are not yet fully active.</li>
<li><strong>Special events or occupancy conditions</strong> where the fire marshal asks for additional coverage.</li>
</ul>
<p>Always confirm with your fire department or inspector what hours, patrol frequency and documentation they require. Failing to provide a required fire watch can lead to fines, a stop-work order or closure of the building until it is corrected.</p>

<h2>What Fire Watch Guards Do</h2>
<ul>
<li>Patrol the entire affected area at the required interval.</li>
<li>Look for smoke, flames, sparks, overheated equipment and blocked exits.</li>
<li>Keep a written log with times and observations that you can show an inspector.</li>
<li>Know the location of alarms, extinguishers and exits.</li>
<li>Raise the alarm, assist evacuation and call emergency services.</li>
</ul>
<p>A fire watch guard does not repair systems or fight large fires. Their value is early detection and fast notification.</p>

<h2>How to Arrange Fire Watch</h2>
<ol>
<li>Find out the requirement and its duration from the fire authority or your contractor.</li>
<li>Gather the address, area to be covered, schedule and any site access rules.</li>
<li>Contact a licensed security company that provides <a href="/services/fire-watch">fire watch security services</a>.</li>
<li>Ask for the log format and how the paperwork will reach you or the inspector.</li>
<li>Plan to continue until the system has been restored and approved.</li>
</ol>

<h2>Costs and Planning</h2>
<p>Fire watch is usually billed by the hour, so cost grows with the number of hours and days. You can limit the bill by getting systems repaired quickly and scheduling hot work so the watch period is as short as possible. Ask any provider about minimum shift lengths and overnight or weekend rates.</p>

<h2>Fire Watch vs. Regular Security</h2>
<p>A regular guard is hired to deter crime, control access and respond to incidents. A fire watch guard has a narrower and stricter job. The area to be covered, the patrol interval and the log format are usually set by the fire authority, and the guard must not leave the assignment to handle unrelated tasks. If the same person is covering the front desk, parking lot and a sprinkler outage, none of those jobs is done well. For that reason most fire authorities expect fire watch to be a dedicated post.</p>

<h2>Preparing Your Building for a Fire Watch</h2>
<ul>
<li>Give the guard a floor plan or a walk-through showing every area they must cover.</li>
<li>Show them the nearest exits, extinguishers, pull stations and the alarm panel.</li>
<li>Provide a working phone or radio and the contact details of your facility manager.</li>
<li>Make sure the guard has access to all rooms, mechanical spaces, roofs and storage areas that are part of the impaired zone.</li>
<li>Let tenants and staff know that a fire watch is in effect and who to tell if they see a hazard.</li>
</ul>

<h2>Documentation Inspectors Expect</h2>
<p>Keep the fire watch log on site. A good log lists the guard's name, the date, the start and end times, each patrol round with the time it was completed, and any observations or actions taken. It also notes when the impairment began and when the system was restored. Retain copies until your inspector or insurer confirms they are no longer needed. Clear, complete records are often the difference between a quick sign-off and a repeat inspection.</p>

<h2>Common Mistakes to Avoid</h2>
<ul>
<li>Waiting until the fire department notifies you instead of arranging coverage the moment a system goes down.</li>
<li>Assigning a front desk employee who is not trained and has other responsibilities.</li>
<li>Ending the watch early before the authority has approved the repaired system.</li>
<li>Keeping poor records or no records at all.</li>
</ul>

<h2>Request Fire Watch Coverage</h2>
<p>Rapid Response Security Guards provides fire watch in Orange County and Southern California, often with rapid deployment. Use the quote form with your address and timeline, or call <a href="tel:+19498187712">(949) 818-7712</a>.</p>`,
});

export const MOBILE_PATROL_ARTICLE = build({
  slug: "mobile-patrol-vs-security-guards",
  hubSlug: "mobile-patrol",
  hubName: "Mobile Patrol",
  hubAnchor: "mobile patrol security services",
  title: "Mobile Patrol vs. On-Site Guards: Which Fits You?",
  h1: "Mobile Patrol vs. On-Site Security Guards: Which Do You Need?",
  metaDescription:
    "What mobile patrol security is, how it differs from a stationary guard, and how to choose by risk, budget and number of sites.",
  focusKeyword: "mobile patrol vs security guard",
  tags: ["Mobile Patrol", "Security Guards", "Orange County"],
  datePublished: "2026-12-20",
  badge: "Security Guide",
  ctaHeading: "Not Sure Which One Fits Your Property?",
  ctaText: "Describe your site and hours and we will recommend the right setup.",
  faqs: [
    { q: "What is mobile patrol security?", a: "A marked vehicle with a uniformed officer visits one or more properties at scheduled or random times, checks for problems and files a report." },
    { q: "Is mobile patrol cheaper than a security guard?", a: "Usually yes, because the cost of one officer and vehicle is shared across several sites and you are not paying for a fixed post every hour." },
    { q: "Does a patrol officer stay at my property?", a: "Not for the whole shift. Officers stop for short checks, so there are gaps between visits. If you need someone present continuously, choose an on-site guard." },
    { q: "Can I combine mobile patrol with on-site guards?", a: "Yes. Many properties use an on-site guard during peak risk hours and patrol visits the rest of the time." },
    { q: "What is private patrol?", a: "Private patrol is the term California uses for the licensed business of providing security guard and patrol services, regulated by BSIS." },
  ],
  body: `<p>The choice between mobile patrol and an on-site security guard comes down to one question: do you need someone <em>present</em> all the time, or do you need someone to <em>check in</em> often enough to deter problems? Mobile patrol is usually more affordable and covers several sites. An on-site guard gives continuous presence and control of who comes and goes.</p>

<h2>What Is Mobile Patrol Security?</h2>
<p>Mobile patrol is a licensed officer in a marked vehicle who visits your property at scheduled or random times. During each visit they walk or drive the grounds, check doors, gates and lighting, look for trespassers or damage, and log the visit. Many providers use GPS tracking so you can confirm each stop. California regulates this business as private patrol under BSIS licensing.</p>

<h2>What Is an On-Site Security Guard?</h2>
<p>An on-site guard is assigned to your location for a set shift. They greet visitors, control access, monitor activity, make walking rounds and respond immediately to what happens in front of them. Because they are always there, they also handle customer service, parking and emergencies.</p>

<h2>Side-by-Side Comparison</h2>
<table>
<thead><tr><th></th><th>Mobile patrol</th><th>On-site guard</th></tr></thead>
<tbody>
<tr><td>Presence</td><td>Periodic visits</td><td>Continuous during the shift</td></tr>
<tr><td>Typical cost</td><td>Lower, shared across sites</td><td>Higher, hourly fixed post</td></tr>
<tr><td>Access control</td><td>Limited</td><td>Strong</td></tr>
<tr><td>Deterrence</td><td>Unpredictable visible visits</td><td>Constant visible presence</td></tr>
<tr><td>Best for</td><td>Multiple or low-traffic sites</td><td>High-traffic or high-risk sites</td></tr>
<tr><td>Reporting</td><td>Per visit, often GPS time-stamped</td><td>Daily activity and incident reports</td></tr>
</tbody>
</table>

<h2>When Mobile Patrol Is the Better Choice</h2>
<ul>
<li>Parking lots, warehouses and vacant buildings after hours.</li>
<li>Several small properties that cannot justify a guard each.</li>
<li>Apartment and commercial communities that want added overnight deterrence.</li>
<li>Locations that need alarm response or a lock-up check.</li>
</ul>

<h2>When You Need an On-Site Guard</h2>
<ul>
<li>Lobbies, retail floors and event entrances with constant foot traffic.</li>
<li>Sites that need visitor check-in or ID checks.</li>
<li>Higher-risk locations where seconds matter.</li>
<li>Any property where customers or staff expect to see security present.</li>
</ul>

<h2>Combining the Two</h2>
<p>A common approach is an on-site guard for opening hours or peak risk periods and patrol visits overnight. That gives continuous coverage where it counts and cost control where it does not. A short risk review of your incidents, hours and layout will show where each belongs.</p>

<h2>Questions to Ask Before You Choose</h2>
<ul>
<li><strong>What is the worst thing that could happen here, and how fast must someone respond?</strong> If minutes matter, an on-site presence is safer.</li>
<li><strong>When do problems occur?</strong> If incidents cluster after midnight, you may not need coverage during the day.</li>
<li><strong>Do visitors need to be checked in?</strong> Patrol cannot do front-door screening.</li>
<li><strong>Do you manage more than one property?</strong> Shared patrol routes are where mobile service saves the most.</li>
<li><strong>What do your insurer and tenants expect?</strong> Some policies and leases call for a guard on site.</li>
</ul>

<h2>How Patrol Visits Are Documented</h2>
<p>A good patrol provider will tell you when the officer arrived, what they checked and what they found. Look for time-stamped GPS logs, checkpoint scans, photos of anything unusual and a short written report after each visit or each shift. These records help you verify service, support insurance claims and spot patterns, such as repeated trespassing at the same gate every Friday night.</p>

<h2>Real-World Examples</h2>
<p><strong>A warehouse district with four small buildings:</strong> a single patrol vehicle that checks all four at random times overnight will usually cost far less than four stationary guards and gives each building regular attention.</p>
<p><strong>An apartment community with problems at the pool and parking garage after dark:</strong> a mix works well, such as an on-site guard in the evening and patrol visits late at night.</p>
<p><strong>A retail center with heavy daytime traffic:</strong> on-site coverage for customer-facing duties, plus a patrol after closing to check the lot and doors.</p>

<h2>How to Decide</h2>
<ol>
<li>List your incidents and when they occur.</li>
<li>Decide whether you need someone present or just regular checks.</li>
<li>Count your locations and how far apart they are.</li>
<li>Set a monthly budget and compare quotes for both options.</li>
<li>Confirm the provider is licensed and insured.</li>
</ol>

<h2>Get a Recommendation</h2>
<p>Learn more about our <a href="/services/mobile-patrol">mobile patrol security services</a> across Orange County and Southern California, then use the quote form to tell us about your property. You can also call <a href="tel:+19498187712">(949) 818-7712</a>.</p>`,
});

export const GAP_ARTICLES = [COST_ARTICLE, GUARD_CARD_ARTICLE, FIRE_WATCH_ARTICLE, MOBILE_PATROL_ARTICLE];
export const ARTICLES_BY_HUB: Record<string, GapArticle[]> = GAP_ARTICLES.reduce((m, a) => {
  (m[a.hubSlug] ||= []).push(a);
  return m;
}, {} as Record<string, GapArticle[]>);
