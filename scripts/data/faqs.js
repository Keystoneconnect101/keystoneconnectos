'use strict';

// Standalone high-intent FAQ entries. Each becomes its own page at /faq/<slug>.html
// and is aggregated into the /faq/ hub. Answers are California-specific and AEO-oriented:
// direct, factual, and lead with the answer.
const FAQS = [
  {
    slug: 'contractor-deposit-california',
    category: 'Payments & Contracts',
    q: 'How much should a contractor deposit be in California?',
    a: 'In California, a contractor cannot legally require a down payment of more than 10% of the total contract price or $1,000 — whichever is less — before work begins. This limit is set by California Business & Professions Code §7159 and applies to all home improvement contracts. Any contractor demanding 25%, 50%, or "half down" before starting is violating state law and should be treated as a red flag.',
    related: ['contractor-payment-schedule-california', 'avoid-contractor-scams-california'],
  },
  {
    slug: 'permit-required-adu-california',
    category: 'Permits',
    q: 'Is a permit required for an ADU in California?',
    a: 'Yes — a building permit is required for every ADU (accessory dwelling unit) in California, including detached units, attached additions, garage conversions, and junior ADUs (JADUs). However, California law (AB 68, AB 881, SB 13) requires cities to approve compliant ADU applications "ministerially" — without discretionary design review or public hearings — and to issue a decision within 60 days of a complete application. Your contractor or designer typically pulls the permit.',
    related: ['how-long-to-build-adu', 'adu-minimum-lot-size-california'],
  },
  {
    slug: 'contractor-material-markup-percentage',
    category: 'Payments & Contracts',
    q: 'What percentage do contractors mark up materials?',
    a: 'Most general contractors mark up materials 10–20%, while specialty trades (electrical, plumbing, HVAC) often mark up 15–25%. Custom or hard-to-source materials may carry 25–35%. A 10–15% markup is considered fair and standard — it covers procurement, delivery coordination, storage, and warranty risk. You can reduce markup by supplying some finish materials yourself, but contractors may decline to warranty materials they did not provide.',
    related: ['contractor-overhead-profit-margin', 'how-to-compare-contractor-bids'],
  },
  {
    slug: 'how-to-compare-contractor-bids',
    category: 'Hiring',
    q: 'How do I compare contractor bids?',
    a: 'Get at least three bids based on the exact same written scope of work, and require each to itemize labor, materials, permits, and overhead separately. Compare what is included versus excluded (debris removal, permit fees, and surface protection are often left out), confirm bids reference the same brand and grade of materials, and scrutinize any bid 20–30% below the others — that usually signals missing insurance, unlicensed subs, or planned change orders. Never default to the lowest bid; evaluate price, quality, and timeline together.',
    related: ['contractor-material-markup-percentage', 'questions-to-ask-a-contractor'],
  },
  {
    slug: 'avoid-contractor-scams-california',
    category: 'Hiring',
    q: 'How do I avoid contractor scams in California?',
    a: 'Verify the contractor\'s CSLB license at cslb.ca.gov, never pay more than the legal deposit limit (10% or $1,000, whichever is less), insist on a written contract, and pay by check or credit card rather than cash. Avoid anyone who solicits door-to-door after a storm, demands a large upfront payment, refuses to pull permits, or substitutes cheaper materials than specified. Specify materials by brand and grade in the contract and inspect deliveries to prevent bait-and-switch.',
    related: ['contractor-deposit-california', 'contractor-abandons-job-california'],
  },
  {
    slug: 'contractor-abandons-job-california',
    category: 'Disputes',
    q: 'What happens if a contractor abandons a job in California?',
    a: 'If a licensed contractor abandons your project, file a complaint with the CSLB at cslb.ca.gov or 1-800-321-CSLB. You can recover losses through the contractor\'s mandatory $25,000 license bond, sue in small claims court for up to $12,500, or pursue civil court for larger amounts. Document everything — the contract, payments, photos, and all communication. If theft of a deposit is involved, you can also file a police report. The CSLB can cite, suspend, or revoke the license.',
    related: ['avoid-contractor-scams-california', 'how-to-report-bad-contractor-california'],
  },
  {
    slug: 'how-to-report-bad-contractor-california',
    category: 'Disputes',
    q: 'How do I report a bad contractor in California?',
    a: 'File a complaint with the Contractors State License Board (CSLB) online at cslb.ca.gov or by phone at 1-800-321-2752. Include the contractor\'s license number, a description of the problem, and copies of your contract and correspondence. For monetary recovery, you can also file in small claims court (up to $12,500) or pursue the contractor\'s $25,000 license bond. The CSLB investigates and can issue citations, fines, or license revocation.',
    related: ['contractor-abandons-job-california', 'what-is-cslb-license'],
  },
  {
    slug: 'contractor-payment-schedule-california',
    category: 'Payments & Contracts',
    q: 'What is a typical contractor payment schedule?',
    a: 'A fair payment schedule ties payments to completed milestones, not calendar dates. A common structure is: 10% (or $1,000, whichever is less) deposit, 20–25% after framing/foundation passes inspection, 20–25% after mechanical/electrical/plumbing rough-ins, 15–20% at drywall, 25–30% at substantial completion, and a final 10% retention held until you confirm all punch-list items 30 days after move-in. Never pay ahead of the work.',
    related: ['contractor-deposit-california', 'what-is-a-mechanics-lien'],
  },
  {
    slug: 'what-is-cslb-license',
    category: 'Licensing',
    q: 'What is a CSLB license and why does it matter?',
    a: 'The CSLB (Contractors State License Board) is California\'s licensing and regulatory agency for contractors. Any contractor performing work valued over $500 (labor plus materials) must hold an active CSLB license. A license means the contractor passed a trade exam, carries a $25,000 bond, and is subject to state discipline. Hiring an unlicensed contractor is risky: they cannot legally pull permits, and you lose most consumer protections. Always verify at cslb.ca.gov.',
    related: ['how-to-verify-contractor-license-california', 'contractor-insurance-to-verify'],
  },
  {
    slug: 'how-to-verify-contractor-license-california',
    category: 'Licensing',
    q: 'How do I verify a contractor\'s license in California?',
    a: 'Go to cslb.ca.gov and use the free public "Check a License" tool. Enter the contractor\'s name or license number, then confirm the license status shows "Active" (not expired, suspended, or revoked), that the classification covers your project type (e.g., Class B for general building, C-10 for electrical), and that the bond and workers\' compensation status are current. Also review the record for any citations or disciplinary actions.',
    related: ['what-is-cslb-license', 'contractor-insurance-to-verify'],
  },
  {
    slug: 'contractor-insurance-to-verify',
    category: 'Licensing',
    q: 'What insurance should a contractor have?',
    a: 'A contractor should carry general liability insurance (minimum $1M per occurrence, covering property damage during the job) and workers\' compensation insurance (covering on-site injuries to their employees). Ask for a certificate of insurance naming you as additionally insured. Without workers\' comp, you could be held liable if a worker is injured on your property. A sole proprietor with no employees can legally waive workers\' comp, but should provide a signed exclusion form.',
    related: ['how-to-verify-contractor-license-california', 'what-is-cslb-license'],
  },
  {
    slug: 'what-is-a-mechanics-lien',
    category: 'Disputes',
    q: 'What is a mechanics lien?',
    a: 'A mechanics lien is a legal claim that subcontractors, suppliers, or laborers can place on your property if your general contractor fails to pay them — even if you already paid the contractor in full. In California, those parties must serve a preliminary 20-day notice before they can file. Protect yourself by requesting signed conditional lien releases with each progress payment and unconditional releases when work is complete.',
    related: ['contractor-payment-schedule-california', 'contractor-abandons-job-california'],
  },
  {
    slug: 'do-i-need-permit-kitchen-remodel',
    category: 'Permits',
    q: 'Do I need a permit to remodel a kitchen?',
    a: 'It depends on scope. Purely cosmetic work — paint, hardware, cabinet refacing, or swapping a like-for-like appliance — generally does not require a permit. But any electrical, plumbing, gas, or structural change does require a building permit from your city. Moving a sink, adding circuits, relocating gas lines, or removing a wall all trigger permit and inspection requirements. Your contractor should pull these permits.',
    related: ['do-i-need-permit-bathroom-remodel', 'permit-required-adu-california'],
  },
  {
    slug: 'do-i-need-permit-bathroom-remodel',
    category: 'Permits',
    q: 'Do I need a permit to remodel a bathroom?',
    a: 'A cosmetic refresh (new vanity, fixtures, paint, mirror) usually needs no permit, but any plumbing or electrical change does. Moving a toilet, shower, or sink, adding an exhaust fan circuit, or altering the layout requires a building permit and inspections. Permitted work protects you: inspections confirm code compliance, which matters for insurance and resale.',
    related: ['do-i-need-permit-kitchen-remodel', 'permit-required-adu-california'],
  },
  {
    slug: 'how-long-to-build-adu',
    category: 'ADU',
    q: 'How long does it take to build an ADU?',
    a: 'From permit application to final inspection, a new detached ADU in Southern California typically takes 8–14 months, while a garage conversion runs about 5–9 months. The timeline depends on design complexity, city permit processing (California law caps ADU permit decisions at 60 days for complete applications), material lead times, and contractor availability. Pre-approved or prefab ADU plans can shorten the schedule.',
    related: ['permit-required-adu-california', 'adu-minimum-lot-size-california'],
  },
  {
    slug: 'adu-minimum-lot-size-california',
    category: 'ADU',
    q: 'What is the minimum lot size for an ADU in California?',
    a: 'California has eliminated minimum lot size requirements for ADUs on single-family lots. State law (AB 68 and related bills) prohibits cities from imposing a minimum lot size that would block an ADU, and guarantees at least one ADU and one junior ADU on most single-family parcels. Cities also cannot require replacement parking when converting a garage if the property is within half a mile of public transit.',
    related: ['permit-required-adu-california', 'how-long-to-build-adu'],
  },
  {
    slug: 'questions-to-ask-a-contractor',
    category: 'Hiring',
    q: 'What questions should I ask a contractor before hiring?',
    a: 'Ask: Are you CSLB-licensed (and what is your license number)? Does your classification cover my project? Do you carry general liability and workers\' comp insurance? Can you provide three recent references for similar projects? Will you pull all required permits? What is your payment schedule? How do you handle change orders? Who is on-site daily? Verify the license at cslb.ca.gov and call the references before signing anything.',
    related: ['how-to-compare-contractor-bids', 'contractor-insurance-to-verify'],
  },
  {
    slug: 'contractor-overhead-profit-margin',
    category: 'Payments & Contracts',
    q: 'What is a reasonable contractor profit margin?',
    a: 'A legitimate general contractor\'s combined overhead and profit margin typically runs 15–25% of total project cost. Margins below 10% often signal underpricing — a contractor who underbids may cut corners, use unlicensed labor, or recover the difference through inflated change orders later. A healthy margin is what keeps a contractor solvent enough to finish your job and honor the warranty.',
    related: ['contractor-material-markup-percentage', 'how-to-compare-contractor-bids'],
  },
];

module.exports = { FAQS };
