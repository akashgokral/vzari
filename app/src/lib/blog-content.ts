export type BlogSection = { heading: string; paragraphs: string[]; bullets?: string[] };
export type BlogArticle = {
  slug: string; title: string; description: string; date: string; readTime: string;
  category: string; keywords: string[]; intro: string; sections: BlogSection[];
};
export const articles: BlogArticle[] = [
  {
    slug: "how-to-identify-pure-silk-saree",
    title: "How to Identify a Pure Silk Saree: A Practical Guide",
    description: "Learn what to check when examining a silk saree, from weave and labels to zari and professional verification. No single home test proves purity.",
    date: "2026-12-04", readTime: "6 min read", category: "Silk & Zari",
    keywords: ["how to identify pure silk saree", "silk saree identification", "pure silk saree Bengaluru"],
    intro: "A silk saree can look and feel different depending on its weave, finish, age and care. If you are trying to understand an older or inherited piece, use several clues together instead of relying on one quick test.",
    sections: [
      { heading: "Start with the label and purchase details", paragraphs: ["Look for the original bill, product tag, silk mark information or details from the store where it was purchased. These records can provide useful context, although labels and documents should be checked for consistency with the actual garment.", "If the saree came from a family member, ask whether they remember the shop, region, occasion or approximate purchase year. Provenance is helpful when assessing a piece."] },
      { heading: "Examine the weave and finish", paragraphs: ["Look closely at the body, border and pallu in natural light. Observe how the threads cross, whether the motifs are woven or appear applied, and whether the texture changes between sections. A magnifying glass can help you inspect details without pulling threads.", "Silk has a characteristic lustre, but sheen alone is not proof. Blends, synthetic fibres and different finishing methods can look similar in photographs."] },
      { heading: "Understand zari without damaging the saree", paragraphs: ["Zari may vary in material, construction and age. Colour, weight and shine are not enough to confirm its composition. Avoid scraping, burning, cutting or using chemical tests at home; these can damage the fabric and still produce misleading results.", "For a valuable or disputed piece, seek an assessment from a qualified textile specialist or a reputable testing service."] },
      { heading: "What photos should you take?", bullets: ["Full saree or a clear overall view", "Close-up of the body weave in daylight", "Border and pallu details", "Any label, mark, bill or known provenance", "Visible stains, tears, fading or repairs"], paragraphs: ["Photographs support an initial conversation, not a guaranteed authenticity determination or price. A closer inspection may be needed."] }
    ]
  },
  {
    slug: "what-affects-the-value-of-an-old-silk-saree",
    title: "What Affects the Value of an Old Silk Saree?",
    description: "Understand the factors that may influence an old silk saree's resale or exchange assessment, including material, craftsmanship, condition and demand.",
    date: "2026-12-04", readTime: "5 min read", category: "Saree Value",
    keywords: ["old silk saree value", "sell old silk saree", "saree resale value Bengaluru"],
    intro: "An old silk saree may be meaningful, rare or beautifully made, but age by itself does not determine its market value. Each piece needs to be considered in context.",
    sections: [
      { heading: "Material and craftsmanship", paragraphs: ["The fabric, weave, motifs, finishing and quality of workmanship can influence interest in a saree. Traditional regional styles may have distinctive construction details, but a style name alone does not establish authenticity or price.", "Zari composition and condition can matter as well. Visual appearance is only an initial clue; exact material claims may require expert examination."] },
      { heading: "Condition and storage history", paragraphs: ["Check for tears, brittle areas, stains, colour transfer, weakened selvedges, missing threads, insect damage and previous repairs. A saree stored in a dry, clean environment may be in better condition than one kept in damp or sealed surroundings.", "Do not wash or aggressively polish an older saree before an assessment. Improper cleaning can reduce its integrity."] },
      { heading: "Demand, provenance and quantity", paragraphs: ["Current buyer interest, design, size, completeness and available documentation can affect whether a piece is suitable for resale or exchange. A family story may be important to its owner, but sentimental value and market value are not the same thing.", "When enquiring about multiple sarees, share them individually where possible. One bundle estimate can hide important differences between pieces."] },
      { heading: "How to prepare for an assessment", bullets: ["Photograph the body, border and pallu", "Mention approximate age only if known", "Share labels or purchase records", "Describe repairs and visible damage honestly", "Ask how any offer is calculated and what happens next"], paragraphs: ["No photograph or online guide can promise a specific price. A responsible assessment explains its limits and gives you time to decide."] }
    ]
  },
  {
    slug: "how-to-store-silk-sarees-at-home",
    title: "How to Store Silk Sarees at Home and Protect Their Weave",
    description: "A gentle home-storage routine for silk sarees: clean handling, breathable wrapping, periodic airing and avoiding moisture or pressure.",
    date: "2026-12-04", readTime: "5 min read", category: "Saree Care",
    keywords: ["how to store silk sarees", "silk saree care", "protect old silk saree"],
    intro: "Good storage helps reduce avoidable wear on silk sarees. The goal is a clean, dry and stable environment, with enough space to prevent long-term pressure on folds and zari.",
    sections: [
      { heading: "Store only when completely dry", paragraphs: ["After wearing, allow the saree to air in a shaded, well-ventilated space before folding it away. Avoid direct sunlight, which can fade colours and weaken fibres over time.", "If a saree is damp, musty or stained, do not seal it in a plastic bag. Seek appropriate textile-care advice before storing it for a long period."] },
      { heading: "Choose a breathable wrap", paragraphs: ["Use a clean, dry cotton or muslin cover. Avoid tight plastic wrapping and containers that trap humidity. Store the saree away from walls or floors where moisture can collect.", "Keep heavy items off the folded saree. If possible, change the fold periodically so the same crease does not remain under stress."] },
      { heading: "Take care around zari and embellishment", paragraphs: ["Fold gently and avoid rubbing metallic threads against rough surfaces. Keep sarees with heavy embellishment separate from pieces that may snag.", "Do not apply perfume, deodorant, hairspray or cleaning products directly to the fabric. Let products dry before draping."] },
      { heading: "Check the collection periodically", paragraphs: ["Inspect stored sarees every few months for moisture, insects, unusual odours or new damage. Air them briefly in shade when conditions are dry.", "For fragile heirlooms, very old silk or significant damage, consult a textile conservator rather than attempting repairs or cleaning at home."] }
    ]
  },
  {
    slug: "can-you-sell-damaged-or-torn-silk-sarees",
    title: "Can You Sell Damaged or Torn Silk Sarees?",
    description: "A guide to enquiring about damaged, torn, stained or worn silk sarees and what details help an initial review.",
    date: "2026-12-04", readTime: "4 min read", category: "Selling Sarees",
    keywords: ["sell damaged silk saree", "torn silk saree value", "old damaged saree Bengaluru"],
    intro: "Damage does not automatically tell you whether a saree is unsuitable. The material, type of damage, extent of wear and potential use all need to be considered together.",
    sections: [
      { heading: "Describe the damage accurately", paragraphs: ["Mention tears, stains, fading, brittle sections, missing zari, loose threads, repairs or insect damage. Do not hide damage in photographs; clear information helps avoid misunderstandings later.", "If the fabric is fragile, avoid repeatedly unfolding it just to take more photos. Photograph the affected area carefully and stop if threads begin to break."] },
      { heading: "Share useful photographs", bullets: ["One overall image", "Close-ups of the border and pallu", "A clear image of each damaged area", "Any label or known purchase information"], paragraphs: ["Use natural light and a plain background. Avoid filters that change colour or hide wear."] },
      { heading: "Avoid quick fixes before review", paragraphs: ["Do not cut away damaged sections, apply glue, polish zari or use household stain removers before asking for advice. These actions may make later evaluation harder.", "If the saree has historical or family significance, consider a textile conservator before any repair."] },
      { heading: "What to expect from an enquiry", paragraphs: ["A business may ask follow-up questions or decline a piece based on its current criteria. An initial photo review is not a confirmed offer, and any terms should be clear before you agree to a handover.", "VZARI currently invites Bengaluru enquiries about pre-owned, heirloom and damaged sarees for individual review. Suitability is not guaranteed."] }
    ]
  },
  {
    slug: "kanchipuram-saree-identification-and-care",
    title: "Kanchipuram Silk Sarees: Details to Notice and Care For",
    description: "Learn about the distinctive visual details often associated with Kanchipuram silk sarees and how to care for an older piece without damaging it.",
    date: "2026-12-04", readTime: "6 min read", category: "Silk & Zari",
    keywords: ["Kanchipuram silk saree care", "Kanchipuram saree identification", "old Kanchipuram saree"],
    intro: "Kanchipuram silk sarees are associated with rich silk, distinctive borders and traditional motifs. However, a photograph or motif alone cannot authenticate a saree; construction and provenance matter.",
    sections: [
      { heading: "Look at the relationship between body and border", paragraphs: ["Many traditional Kanchipuram sarees feature a strong contrast between the body and border, with a prominent pallu. Examine how these sections are joined and how the motifs sit within the weave.", "Designs vary across makers and periods. Treat familiar motifs as clues, not definitive proof of origin."] },
      { heading: "Check the weave and supporting records", paragraphs: ["Inspect the fabric in natural light and look for consistency in the weave, selvedge, motifs and finish. If available, keep the bill, silk mark information or store details with the saree.", "For formal authentication or a high-value heirloom, consult a specialist who can examine the textile directly."] },
      { heading: "Care for an older Kanchipuram saree", paragraphs: ["Store it clean and dry in a breathable wrap, away from direct sunlight and moisture. Avoid hanging a heavy saree for long periods if the fabric is fragile, as its own weight may stress the weave.", "Do not attempt home chemical tests or aggressive cleaning, especially around metallic threads."] },
      { heading: "If you are considering an assessment", paragraphs: ["Photograph the body, border, pallu and any labels. Mention repairs, stains and approximate age only when known.", "A careful review considers the individual saree and does not rely on the name of a style to promise a resale price."] }
    ]
  },
  {
    slug: "zari-saree-types-how-to-look-at-zari",
    title: "Zari in Silk Sarees: What to Look For Before an Assessment",
    description: "A practical overview of zari appearance, construction and condition, plus safe ways to document zari details on a silk saree.",
    date: "2026-12-04", readTime: "5 min read", category: "Silk & Zari",
    keywords: ["zari saree identification", "real zari saree", "zari silk saree assessment"],
    intro: "Zari describes decorative metallic thread used in textiles, but sarees can differ in material, construction and finish. A bright or heavy-looking border is not enough to confirm what the thread contains.",
    sections: [
      { heading: "Observe colour, texture and wear", paragraphs: ["Look for changes in colour, tarnishing, fraying, exposed threads and differences between the border and pallu. These observations help describe the saree's current condition.", "Gold-tone appearance does not necessarily mean solid gold, and silver-tone appearance does not establish silver content."] },
      { heading: "Avoid destructive tests", paragraphs: ["Burning, scraping, cutting or applying chemicals can permanently damage a saree. Online home tests are not reliable enough to justify risking a textile that may be valuable or sentimental.", "If exact composition matters, seek a qualified specialist or appropriate testing service."] },
      { heading: "Photograph zari clearly", bullets: ["Take close-ups in soft daylight", "Include the full border and pallu", "Photograph any loose or damaged threads", "Do not use filters or flash that distort colour"], paragraphs: ["A close-up should be paired with an overall image so the details can be understood in context."] },
      { heading: "Condition is part of the picture", paragraphs: ["Zari can be affected by storage, moisture, friction and previous cleaning. Keep the saree dry and avoid polishing it before an assessment.", "Any offer should reflect the actual piece and its condition; a guide cannot guarantee a particular value."] }
    ]
  },
  {
    slug: "what-to-do-with-inherited-silk-sarees",
    title: "What to Do With Inherited Silk Sarees You No Longer Wear",
    description: "Thoughtful options for inherited silk sarees: preserve, document, reuse, gift or enquire about a possible resale or exchange.",
    date: "2026-12-04", readTime: "5 min read", category: "Heirloom Sarees",
    keywords: ["what to do with inherited sarees", "old family silk sarees", "heirloom saree options"],
    intro: "Inherited sarees often carry family memories alongside their material value. You do not need to make a quick decision; first understand what you have and what matters to you.",
    sections: [
      { heading: "Document the story before deciding", paragraphs: ["Photograph each saree and note any known owner, occasion, approximate date, place of purchase or family story. Keep this information with the garment.", "If a piece may be historically significant or especially fragile, seek specialist advice before altering or cleaning it."] },
      { heading: "Consider preservation or reuse", paragraphs: ["Some sarees are best kept as they are. Others may be suitable for careful reuse, gifting or transformation into another textile item, depending on condition and family wishes.", "Before cutting or repurposing, consider whether the saree's provenance or craftsmanship makes preservation preferable."] },
      { heading: "Understand market assessment separately", paragraphs: ["If you are considering resale or exchange, ask what factors are reviewed and whether the business can explain its process. Sentimental value is personal; market interest is determined differently.", "A photo enquiry can begin a conversation but cannot guarantee authenticity, suitability or price."] },
      { heading: "Make the decision at your pace", paragraphs: ["Discuss the options with family members who may have a connection to the saree. Keep a record of the decision and any handover terms.", "VZARI welcomes Bengaluru enquiries about heirloom sarees for individual review, without promising that every piece will be accepted."] }
    ]
  },
  {
    slug: "how-to-prepare-sarees-for-a-resale-enquiry",
    title: "How to Prepare Silk Sarees for a Resale or Exchange Enquiry",
    description: "A simple checklist for photographing, describing and organizing sarees before contacting a resale or exchange service in Bengaluru.",
    date: "2026-12-04", readTime: "4 min read", category: "Selling Sarees",
    keywords: ["sell silk sarees Bengaluru", "saree resale enquiry", "prepare old sarees for assessment"],
    intro: "A little preparation makes an initial saree enquiry clearer. You do not need professional photography or to know every technical detail before reaching out.",
    sections: [
      { heading: "Group and identify each saree", paragraphs: ["If you have several pieces, number them temporarily and photograph them separately. This helps keep notes about condition, material and any known history connected to the right saree.", "Avoid assuming that every saree in a collection has the same material or value."] },
      { heading: "Take honest, useful photographs", bullets: ["Overall view of each saree", "Body, border and pallu details", "Close-up of labels or marks", "Clear photos of stains, tears or repairs"], paragraphs: ["Use natural light and show the true colour. Do not digitally remove damage or alter the fabric's appearance."] },
      { heading: "Share what you know—and what you don't", paragraphs: ["Include approximate age, purchase location or material only if you have a reasonable basis. It is fine to say you are unsure.", "Keep bills, tags or certificates available, but do not treat a document as a substitute for examining the saree itself."] },
      { heading: "Confirm the process before handover", paragraphs: ["Ask whether the initial review is free, what additional inspection may be needed, how an offer is made and what happens if you decline. Get agreed terms in writing before transferring ownership.", "VZARI's first step is a WhatsApp conversation. The team reviews enquiries individually and confirms service coverage and next steps directly."] }
    ]
  }
];
