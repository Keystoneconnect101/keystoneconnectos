'use strict';

const GUIDES = [
  {
    slug: 'questions-to-ask-contractor',
    title: 'Questions to Ask a Contractor Before Hiring',
    metaDesc: 'The 20 most important questions to ask a contractor before signing any contract. Protect yourself with this California homeowner checklist.',
    category: 'Hiring',
    sections: [
      {
        heading: 'Licensing & Insurance',
        items: [
          { q: 'Are you licensed with the California CSLB?', a: 'Any contractor performing work over $500 (labor + materials) in California must hold an active CSLB license. Ask for their license number and verify it at cslb.ca.gov before signing anything.' },
          { q: 'What is your license classification?', a: 'A general building contractor (Class B) can oversee most home remodel projects. Specialty work (electrical, plumbing, HVAC) requires C-class specialty licenses. Make sure the classification covers your project.' },
          { q: 'Do you carry general liability insurance?', a: 'Ask for a certificate of insurance naming you as an additional insured. General liability covers property damage during construction. A minimum of $1M per occurrence is standard.' },
          { q: 'Do your workers have workers\' compensation insurance?', a: 'Without workers\' comp, you as the homeowner could be liable if a worker is injured on your property. Ask for proof of workers\' comp coverage, not just a waiver.' },
        ],
      },
      {
        heading: 'Experience & References',
        items: [
          { q: 'Have you done projects like mine before?', a: 'Ask for photos or a portfolio of similar projects. An ADU builder\'s experience is very different from a general remodeler\'s.' },
          { q: 'Can you provide three recent references?', a: 'Call the references. Ask specifically: Was the project completed on time? Did the final cost match the bid? Would you hire them again?' },
          { q: 'Have you had any complaints filed with the CSLB?', a: 'Look up the contractor\'s license at cslb.ca.gov. The public record shows any judgments, citations, or disciplinary actions.' },
        ],
      },
      {
        heading: 'Scope, Timeline & Communication',
        items: [
          { q: 'Who will be on-site daily — you or a subcontractor?', a: 'Many GCs subcontract most or all work. Ask who the subs are and whether they\'re licensed. You want daily contact with a project manager who can answer questions.' },
          { q: 'What is the project timeline from start to finish?', a: 'Get a written schedule with milestones. Include permit approval, material delivery, rough-in inspections, and final walk-through dates.' },
          { q: 'How do you handle change orders?', a: 'Any work outside the original scope must be in a written, signed change order before work begins. Verbal authorizations lead to disputes. Ask for their standard process.' },
          { q: 'How will you protect my property during construction?', a: 'Ask specifically about dust containment (plastic barriers, negative air systems for demos), floor protection, and daily site cleanup practices.' },
        ],
      },
      {
        heading: 'Permits & Inspections',
        items: [
          { q: 'Will you pull all required permits?', a: 'Any licensed contractor performing work over $500 in California must pull permits when required. If a contractor asks you to pull your own permits, that\'s a major red flag — it shifts liability to you.' },
          { q: 'Will the work be inspected by the city?', a: 'Permitted work requires inspections at key stages (rough framing, rough electrical, rough plumbing, final). This is your protection — inspections confirm code compliance.' },
        ],
      },
      {
        heading: 'Payment',
        items: [
          { q: 'What is your payment schedule?', a: 'Under California law, a contractor cannot require a deposit exceeding 10% of the total contract price or $1,000 — whichever is less — before work begins. Payments should be tied to project milestones, not calendar dates.' },
          { q: 'Do you accept credit card or check?', a: 'Cash-only requests are a red flag. Credit cards offer dispute protection. Checks create a paper trail. Legitimate contractors accept standard payment methods.' },
          { q: 'Will you provide lien releases with each payment?', a: 'Preliminary lien notices from subcontractors and suppliers are normal. Ask for conditional lien releases with each progress payment and unconditional releases at final.' },
        ],
      },
    ],
    faqs: [
      { q: 'What is the maximum deposit a contractor can require in California?', a: 'Under California Business & Professions Code §7159, the maximum down payment is 10% of the total contract price or $1,000, whichever is less.' },
      { q: 'What happens if a contractor walks off the job in California?', a: 'File a complaint with the CSLB immediately. You can also sue in small claims court for up to $12,500 or in civil court for larger amounts. The CSLB Contractors\' State License Bond (minimum $25,000) exists specifically to compensate consumers.' },
    ],
  },
  {
    slug: 'contractor-red-flags',
    title: 'Contractor Red Flags: 15 Warning Signs of a Bad Contractor',
    metaDesc: 'Learn the 15 contractor red flags that signal fraud, unlicensed work, or poor quality. Protect your home and wallet before signing a contract.',
    category: 'Hiring',
    sections: [
      {
        heading: 'Red Flags Before You Hire',
        items: [
          { q: '1. No valid CSLB license', a: 'Any contractor doing work over $500 in California must be licensed. Verify at cslb.ca.gov. An unlicensed contractor cannot legally pull permits, their work is harder to insure, and you have minimal consumer protections.' },
          { q: '2. Demands a large upfront deposit', a: 'California law caps contractor deposits at 10% of the contract or $1,000 — whichever is less. Anyone asking for 30–50% upfront before starting work is violating state law and a likely fraud risk.' },
          { q: '3. Only accepts cash', a: 'Cash-only contractors make it impossible to dispute payments. They also often cannot document income properly, suggesting unreported work or financial problems.' },
          { q: '4. Cannot provide a written contract', a: 'California law requires written contracts for home improvement projects over $500. A contractor who won\'t put things in writing is one who doesn\'t want to be held accountable.' },
          { q: '5. Door-to-door solicitation after a storm', a: '"Storm chasers" are unlicensed contractors who appear after major weather events, take deposits, and disappear or do substandard work. Never hire a contractor who knocked on your door uninvited.' },
          { q: '6. No physical business address', a: 'A P.O. box or out-of-state address for a local contractor is a warning sign. You need to know where to find them if problems arise.' },
          { q: '7. Bid is dramatically lower than all others', a: 'A bid 30–40% below all others usually means the contractor is cutting corners on materials, labor, or skipping permits. Sometimes they take a deposit and never return.' },
          { q: '8. Refuses to pull permits', a: 'A contractor who asks you to pull your own permits, or who says you "don\'t need permits," is shifting liability to you and may be planning uncode-compliant work.' },
        ],
      },
      {
        heading: 'Red Flags During the Project',
        items: [
          { q: '9. Asks for full payment before work is complete', a: 'Payment should always lag progress. If a contractor pressures you to pay in full before the final inspection, refuse.' },
          { q: '10. Disappears for days without communication', a: 'Regular communication is a professional standard. Unexplained absences often mean the contractor is juggling too many jobs or has financial problems.' },
          { q: '11. Subcontracts everything without telling you', a: 'It\'s fine to use subs, but you should know who is working on your home. Unlicensed subs expose you to liability and quality risk.' },
          { q: '12. Work doesn\'t match the contract', a: 'Review the contract against what\'s being installed. Substituting cheaper materials without authorization is fraud and a CSLB violation.' },
          { q: '13. Skips inspections', a: 'Required inspections are not optional. A contractor who says "we can skip that inspection" is either inexperienced or deliberately hiding non-compliant work.' },
          { q: '14. Asks you to sign blank documents', a: 'Never sign anything with blank fields. This applies to contracts, lien waivers, and change orders. Fill in all blanks or cross them out before signing.' },
          { q: '15. Threatens to file a lien if you question quality', a: 'Legitimate contractors address quality concerns professionally. Threatening a mechanics lien over a quality dispute is coercive and a CSLB red flag.' },
        ],
      },
    ],
    faqs: [
      { q: 'How do I report a bad contractor in California?', a: 'File a complaint at cslb.ca.gov or call the CSLB at 1-800-321-CSLB. You can also file in small claims court (up to $12,500) or civil court for larger disputes. The CSLB investigates and can revoke licenses.' },
      { q: 'Can I sue a contractor in California for poor workmanship?', a: 'Yes. You can file in small claims court (up to $12,500) without an attorney. For larger claims, hire a construction attorney. In California, the statute of limitations for construction defects is typically 10 years for latent defects.' },
    ],
  },
  {
    slug: 'contractor-license-guide',
    title: 'California Contractor License Guide: How to Verify a CSLB License',
    metaDesc: 'How to verify a California contractor license with the CSLB. Understand license classes, what to look for, and why it matters for your project.',
    category: 'Legal & Licensing',
    sections: [
      {
        heading: 'Why Contractor Licensing Matters',
        items: [
          { q: 'What does a CSLB license mean?', a: 'The Contractors State License Board (CSLB) licenses and regulates contractors in California. A valid license means the contractor passed a trade exam, carries a $25,000 bond, and is subject to disciplinary action for violations.' },
          { q: 'What is the law on unlicensed contractors in California?', a: 'Under California Business & Professions Code §7028, it is a misdemeanor to act as a contractor without a license. Homeowners who knowingly hire unlicensed contractors lose significant consumer protections.' },
        ],
      },
      {
        heading: 'License Classes',
        items: [
          { q: 'Class A — General Engineering Contractor', a: 'Class A licenses cover large infrastructure projects (highways, utilities). Rarely relevant for residential work.' },
          { q: 'Class B — General Building Contractor', a: 'The most common license for residential remodeling. A Class B contractor can manage whole-home projects and use licensed subs for specialty work.' },
          { q: 'Class C — Specialty Contractors (38 types)', a: 'C-10 (Electrical), C-36 (Plumbing), C-20 (HVAC/Warm Air), C-53 (Swimming Pool), C-39 (Roofing) are the most relevant to homeowners. Specialty work must be done by the appropriate C-class license holder.' },
        ],
      },
      {
        heading: 'How to Verify a License',
        items: [
          { q: 'Step 1: Go to cslb.ca.gov', a: 'The CSLB License Check tool at cslb.ca.gov is free and public. Enter the contractor\'s name or license number.' },
          { q: 'Step 2: Check license status', a: 'The license should show "Active." "Expired," "Suspended," or "Revoked" are disqualifying.' },
          { q: 'Step 3: Verify classifications', a: 'Confirm the license classification covers your project type.' },
          { q: 'Step 4: Check for disciplinary actions', a: 'The CSLB record shows any citations, judgments, or disciplinary actions. A clean record is a green flag.' },
          { q: 'Step 5: Confirm insurance', a: 'Ask the contractor directly for a certificate of liability insurance and workers\' comp. Verify the certificate is current and lists your address as the insured location.' },
        ],
      },
    ],
    faqs: [
      { q: 'How much is a contractor\'s bond in California?', a: 'California requires all licensed contractors to maintain a $25,000 contractor license bond. This bond protects consumers if the contractor fails to complete a project or causes damage.' },
      { q: 'Can a homeowner do their own construction without a license in California?', a: 'Yes, with exceptions. Owner-builders can pull their own permits for work on their primary residence. However, you cannot hire unlicensed workers and you must occupy the property for 12 months after completion.' },
    ],
  },
  {
    slug: 'contractor-payment-schedule',
    title: 'Contractor Payment Schedule Guide: How and When to Pay',
    metaDesc: 'Learn the right payment schedule for home improvement projects in California. Protect yourself from contractor fraud with milestone-based payments.',
    category: 'Contracts & Payment',
    sections: [
      {
        heading: 'California Deposit Law',
        items: [
          { q: 'What is the maximum deposit in California?', a: 'California law (B&P Code §7159) limits initial deposits to 10% of the total contract price or $1,000 — whichever is less. This applies to home improvement contracts. Violation is a CSLB infraction.' },
          { q: 'When can I be asked to pay more than the deposit?', a: 'Additional payments must be tied to project milestones, not calendar dates. The contract must specify exactly what work must be completed before each payment is triggered.' },
        ],
      },
      {
        heading: 'Typical Payment Schedule',
        items: [
          { q: 'Deposit (before start)', a: '10% of contract or $1,000 maximum (whichever is less). This covers mobilization costs.' },
          { q: 'Framing / Foundation Complete', a: 'Typically 20–25% of total contract price, triggered after rough framing passes inspection.' },
          { q: 'Rough-Ins Complete (MEP)', a: 'Another 20–25% after mechanical, electrical, and plumbing rough-in inspections are passed.' },
          { q: 'Drywall / Closing Up', a: '15–20% when walls are closed and ready for finish work.' },
          { q: 'Substantial Completion', a: '25–30% when the project is functionally complete and passes final inspection.' },
          { q: 'Final Retention (10%)', a: 'Hold back 10% until you\'ve lived in the space for 30 days and confirmed everything works. Release after confirming all punch list items are resolved.' },
        ],
      },
    ],
    faqs: [
      { q: 'Should I pay a contractor in cash?', a: 'No. Always pay by check or credit card to maintain a paper trail. Cash payments make disputes nearly impossible to resolve and often indicate under-the-table labor.' },
      { q: 'What is a mechanics lien?', a: 'A mechanics lien is a legal claim subcontractors or suppliers can place on your property if your contractor fails to pay them. California requires preliminary lien notices before a lien can be filed. Always get signed lien releases with each payment.' },
      { q: 'Can I withhold payment if work is defective?', a: 'Yes, but follow proper notice procedures. In California, for new construction, you must give the contractor written notice and a reasonable opportunity to cure defects before withholding payment.' },
    ],
  },
  {
    slug: 'contractor-markup-guide',
    title: 'Contractor Markup on Materials: What to Expect in 2025',
    metaDesc: 'What percentage do contractors mark up materials? Industry standards, how to negotiate, and when markups are fair — explained for California homeowners.',
    category: 'Contracts & Payment',
    sections: [
      {
        heading: 'Typical Markup Ranges',
        items: [
          { q: 'What is a typical contractor markup on materials?', a: 'General contractors typically mark up materials 10–20% on standard projects. Specialty trades (electrical, plumbing) often markup 15–25%. Custom or hard-to-source materials may carry 25–35% markup.' },
          { q: 'Why do contractors mark up materials?', a: 'Contractor markups cover procurement time, storage, delivery coordination, warranty risk (if a product fails), and the overhead of managing supplier relationships. A markup of 10–15% is considered fair and standard.' },
          { q: 'Is there a "time and materials" option?', a: 'Yes. T&M contracts bill actual material costs plus a labor rate. This is transparent but carries budget risk — your final cost depends on actual time spent. T&M works best for undefined-scope projects.' },
        ],
      },
      {
        heading: 'How to Evaluate Markups',
        items: [
          { q: 'Get itemized bids', a: 'Ask for bids that separately list labor, materials, and markup. Compare material prices against Home Depot or Lowes as a baseline check.' },
          { q: 'Owner-supplied materials', a: 'You can purchase certain materials yourself (tile, fixtures, appliances) to avoid markup. But be careful — contractors often won\'t warranty materials they didn\'t supply.' },
          { q: 'Fixed-price vs. cost-plus contracts', a: 'Fixed-price (lump sum) contracts include an implicit markup. Cost-plus contracts expose the markup explicitly, which some homeowners prefer for transparency.' },
        ],
      },
    ],
    faqs: [
      { q: 'Can I negotiate contractor markups?', a: 'Yes, especially on larger projects. You can ask for itemized pricing, suggest supplying expensive finish materials yourself, or negotiate a fixed markup percentage upfront.' },
      { q: 'What is a reasonable contractor overhead and profit margin?', a: 'A legitimate general contractor\'s combined overhead and profit margin is typically 15–25% of total project cost. Margins below 10% often indicate the contractor is underpricing and may cut corners.' },
    ],
  },
  {
    slug: 'change-order-guide',
    title: 'Contractor Change Orders: What They Are and How to Manage Them',
    metaDesc: 'Understand contractor change orders — what triggers them, how much they cost, and how to avoid surprises on your home renovation project.',
    category: 'Contracts & Payment',
    sections: [
      {
        heading: 'What Is a Change Order?',
        items: [
          { q: 'Definition', a: 'A change order is a written amendment to the original contract that documents any change in scope, cost, or schedule. Under California law, all home improvement change orders must be in writing and signed by both parties before the additional work begins.' },
          { q: 'Common triggers', a: 'Hidden conditions (rot, mold, outdated wiring found during demo), design changes requested by the homeowner, material substitutions, and unforeseen site conditions (poor soil, structural issues) are the most common change order triggers.' },
        ],
      },
      {
        heading: 'Managing Change Orders',
        items: [
          { q: 'Always get it in writing before approval', a: 'Never authorize verbal change orders. California B&P Code §7159(e) requires written, signed change orders for all contract modifications. Verbal authorizations lead to disputes at final billing.' },
          { q: 'Ask for a detailed breakdown', a: 'A change order should itemize the added labor hours, materials, and markup separately. Compare the rates to the original contract to ensure consistency.' },
          { q: 'Evaluate necessity vs. upgrade', a: 'Separate true necessity changes (hidden dry rot discovered during demo) from contractor-suggested upgrades (nicer fixtures). The latter can always wait or be deferred.' },
          { q: 'Track your running total', a: 'Keep a change order log. Many homeowners are shocked at final billing because change orders accumulated. Track the cumulative change against your contingency budget (recommended: 10–15% of contract).' },
        ],
      },
    ],
    faqs: [
      { q: 'Is a contractor required to get my approval before doing extra work?', a: 'Yes. Under California law, a contractor cannot charge for work not in the original contract without a written, signed change order approved in advance by the homeowner.' },
      { q: 'What contingency budget should I set for change orders?', a: 'Budget 10–15% of total contract value as a change order contingency. Remodels involving demo of older homes (pre-1980) should use the higher end to allow for hidden conditions like asbestos, aluminum wiring, or galvanized pipes.' },
    ],
  },
  {
    slug: 'how-to-compare-bids',
    title: 'How to Compare Contractor Bids: A Step-by-Step Guide',
    metaDesc: 'Learn how to compare contractor bids apples-to-apples. Avoid hidden surprises and choose the right contractor with this step-by-step guide.',
    category: 'Hiring',
    sections: [
      {
        heading: 'Getting Bids Right',
        items: [
          { q: 'Get at least 3 bids', a: 'Three bids provide a competitive baseline. Fewer bids make it hard to know if you\'re overpaying or if a bid is suspiciously low.' },
          { q: 'Use the same scope document for all bidders', a: 'Provide every contractor with the same written scope of work. If each bid is based on a different understanding of the project, you cannot compare them fairly.' },
          { q: 'Ask for itemized proposals', a: 'Request that each contractor break out labor, materials, permits, and overhead separately. Lump-sum bids hide important detail.' },
        ],
      },
      {
        heading: 'Evaluating the Bids',
        items: [
          { q: 'Check what is included and excluded', a: 'Read every bid for what\'s explicitly excluded. One contractor may include permit fees; another may not. Debris removal, material delivery, and protection of adjacent surfaces are often excluded.' },
          { q: 'Compare material specifications', a: 'Make sure bids reference the same brand/grade of materials. A kitchen bid with IKEA cabinets is not comparable to one with semi-custom cabinetry.' },
          { q: 'Evaluate the low bid carefully', a: 'A bid 20–30% below others is a red flag. Ask the low bidder to justify their number line by line. Common explanations: no insurance, unlicensed subs, or the plan to request large change orders later.' },
          { q: 'Assess communication quality', a: 'How quickly did the contractor respond? How professional is the written proposal? Communication quality during bidding predicts communication quality during construction.' },
        ],
      },
    ],
    faqs: [
      { q: 'Should I always choose the lowest bid?', a: 'No. Studies consistently show that the lowest bid on home improvement projects most often leads to the worst outcomes. Price, quality, and timeline are interdependent. Evaluate all three.' },
      { q: 'How much should bids vary for the same project?', a: 'A normal spread between low and high bids is 10–20%. Spreads over 30% indicate either a miscommunication in scope or a warning sign about one bidder.' },
    ],
  },
  {
    slug: 'avoid-contractor-scams',
    title: 'How to Avoid Contractor Scams in California',
    metaDesc: 'Protect yourself from contractor fraud in California. Learn the most common scams and exactly what to do to hire safely.',
    category: 'Hiring',
    sections: [
      {
        heading: 'Most Common Contractor Scams in California',
        items: [
          { q: 'Deposit-and-disappear', a: 'The contractor collects a large deposit (often claiming it\'s for materials) and either disappears or becomes unreachable. Prevention: never pay more than the California legal maximum deposit (10% or $1,000, whichever is less).' },
          { q: 'Bait-and-switch on materials', a: 'A contractor wins the bid with a premium material specification, then substitutes cheaper materials without telling you. Prevention: specify materials by brand, model, and grade in the contract. Inspect deliveries.' },
          { q: 'Manufactured change orders', a: 'A contractor bids low to win the job, then creates change orders for every minor decision to recover margin. Prevention: demand a detailed scope and fixed-price contract with a defined change order process.' },
          { q: 'Unlicensed work posing as licensed', a: 'Some contractors present fake license numbers or use another contractor\'s license number. Prevention: verify the license at cslb.ca.gov and confirm the name matches exactly.' },
          { q: 'Overstating damage after storms or disasters', a: 'After a disaster, contractors will sometimes fabricate or exaggerate damage for higher insurance payouts. Prevention: get an independent inspection before agreeing to any repairs.' },
        ],
      },
    ],
    faqs: [
      { q: 'What should I do if I think a contractor is scamming me?', a: 'Stop paying immediately and document everything. File a complaint with the CSLB (cslb.ca.gov). If you\'ve lost money, consider small claims court (up to $12,500) or contact a consumer protection attorney.' },
      { q: 'What if a contractor abandons my project?', a: 'You can file a CSLB complaint, file a police report if theft is involved, and pursue the contractor\'s $25,000 license bond. If they were licensed, the CSLB Arbitration Program may also be available.' },
    ],
  },
  {
    slug: 'what-is-a-cslb-license',
    title: 'What Is the CSLB? California Contractors State License Board Explained',
    metaDesc: 'Understand the California CSLB — what it regulates, how to file a complaint, and why it matters for every home improvement project over $500.',
    category: 'Legal & Licensing',
    sections: [
      {
        heading: 'CSLB Overview',
        items: [
          { q: 'What is the CSLB?', a: 'The Contractors State License Board is the California state agency that licenses and regulates construction contractors. With nearly 300,000 active licenses, it is the largest construction contractor licensing board in the United States.' },
          { q: 'What does the CSLB do for homeowners?', a: 'The CSLB investigates complaints, revokes licenses, enforces California construction law, and administers the $25,000 contractor bond requirement. It is the primary enforcement mechanism protecting California homeowners from contractor fraud.' },
          { q: 'How to contact the CSLB', a: 'Website: cslb.ca.gov | Phone: 1-800-321-CSLB | License check: cslb.ca.gov/onlineservices/check_lic_public/CheckLicense.aspx' },
        ],
      },
    ],
    faqs: [
      { q: 'How do I file a complaint with the CSLB?', a: 'File online at cslb.ca.gov or call 1-800-321-2752. Include the contractor\'s license number, a description of the problem, and copies of your contract and any correspondence.' },
      { q: 'How long does a CSLB investigation take?', a: 'The CSLB typically resolves complaints within 6–12 months. For urgent situations (abandoned job, imminent safety hazard), the CSLB has expedited review options.' },
    ],
  },
  {
    slug: 'insurance-verification-guide',
    title: 'Contractor Insurance: What to Verify Before Hiring',
    metaDesc: 'What contractor insurance should you verify before hiring? General liability, workers\' comp, and what happens if they\'re not covered.',
    category: 'Legal & Licensing',
    sections: [
      {
        heading: 'Types of Contractor Insurance',
        items: [
          { q: 'General Liability Insurance', a: 'Covers property damage and bodily injury to third parties caused by the contractor\'s work. Minimum recommended: $1M per occurrence, $2M aggregate. Ask for a COI (certificate of insurance) naming you as additional insured.' },
          { q: 'Workers\' Compensation Insurance', a: 'Covers medical costs and lost wages for employees injured on your job site. Without workers\' comp, you as the homeowner may be liable for on-site injuries. Ask for a current Certificate of Workers\' Compensation.' },
          { q: 'Commercial Auto Insurance', a: 'Covers accidents involving the contractor\'s vehicles on your property. Less critical for homeowners but good to confirm for large projects.' },
          { q: 'Builder\'s Risk Insurance', a: 'Covers materials and work-in-progress against fire, theft, and weather damage during construction. On larger projects ($100K+), ask who carries this policy — you or the contractor.' },
        ],
      },
    ],
    faqs: [
      { q: 'What if a contractor claims they don\'t need workers\' comp?', a: 'A sole proprietor with no employees can legally waive workers\' comp, but they must provide a signed waiver. If they have employees, workers\' comp is required by California law. Demand the certificate or the signed exclusion form.' },
      { q: 'Am I liable if a contractor\'s worker is injured at my home?', a: 'If the contractor has valid workers\' comp, you are generally not liable. Without it, you could face liability under California labor law. This is one of the most important reasons to verify insurance before work begins.' },
    ],
  },
];

module.exports = { GUIDES };
