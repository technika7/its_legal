export interface SubsequentCitation {
  id: string;
  title: string;
  citation: string;
  year: number;
  court: string;
  treatment: 'followed' | 'distinguished' | 'overruled' | 'neutral';
  summary: string;
}

export interface LegalCase {
  id: string;
  title: string;
  citation: string;
  court: string;
  jurisdiction: string;
  date: string;
  year: number;
  judges: string[];
  catchwords: string[];
  summary: string;
  paragraphs: string[];
  citations: string[]; // Citations in this case (cites...)
  subsequentCitations: SubsequentCitation[]; // Cases citing this case
}

export const CASES_DATABASE: LegalCase[] = [
  {
    id: "mabo-v-queensland-no-2-1992",
    title: "Mabo v Queensland (No 2)",
    citation: "[1992] HCA 23",
    court: "High Court of Australia",
    jurisdiction: "Commonwealth",
    date: "3 June 1992",
    year: 1992,
    judges: ["Mason CJ", "Brennan", "Deane", "Dawson", "Toohey", "Gaudron", "McHugh JJ"],
    catchwords: [
      "Real property",
      "Native title",
      "Terra nullius",
      "Sovereignty",
      "Fiduciary duty",
      "Common law extinguishment"
    ],
    summary: "The High Court rejected the doctrine of terra nullius (land belonging to no one) and recognized for the first time the existence of 'native title' under the Australian common law. Brennan J (with whom Mason CJ and McHugh J concurred) held that the common law of Australia recognizes a form of native title which, in the cases where it has not been extinguished, reflects the rights of the indigenous inhabitants to their traditional lands.",
    paragraphs: [
      "[1] The core question in this appeal is whether the crown, upon acquiring sovereignty over the colony of Queensland, acquired absolute beneficial ownership of all land, thereby extinguishing any pre-existing rights and interests held by the Meriam people of the Murray Islands.",
      "[2] The Crown argues that by the laws of England, which became the laws of the colony, all land was vested in the sovereign under the feudal system of land tenure. It is asserted that upon annexation, the territory became terra nullius, having no civilized system of law or land ownership.",
      "[3] We cannot accept this proposition. The doctrine of terra nullius was an legal fiction that ignored the complex, long-standing, and highly organized social and legal structures of the indigenous inhabitants. The common law of Australia would perpetuate a grave injustice if it failed to recognize these traditional rights.",
      "[4] Absolute beneficial ownership did not automatically vest in the Crown. The Crown acquired a radical title, which is a sovereign power to govern and alienate land, but that radical title remains burdened by pre-existing native title unless and until that native title is validly extinguished by a clear and plain legislative or executive act.",
      "[5] Native title has its origins in the traditional laws and customs of the indigenous people. It is not a creation of the common law, but is recognized by it. It can only be possessed by those who maintain their connection to the land in accordance with their laws and customs.",
      "[6] Extinguishment occurs where the Crown grants an interest in land that is wholly inconsistent with the continued enjoyment of native title (for example, a grant of a freehold estate). However, where no such inconsistent grant has been made, the native title remains a valid, enforceable burden on the Crown's radical title.",
      "[7] In conclusion, the Meriam people are entitled as against the whole world to the possession, occupation, use, and enjoyment of the lands of the Murray Islands, subject to the power of the State of Queensland to extinguish that title in accordance with valid constitutional laws."
    ],
    citations: [
      "Milirrpum v Nabalco Pty Ltd (1971) 17 FLR 141",
      "Cooper v Stuart (1889) 14 App Cas 286",
      "Calder v Attorney-General of British Columbia [1973] SCR 313"
    ],
    subsequentCitations: [
      {
        id: "wik-peoples-v-queensland-1996",
        title: "Wik Peoples v Queensland",
        citation: "(1996) 187 CLR 1",
        year: 1996,
        court: "High Court of Australia",
        treatment: "followed",
        summary: "Applied the principles of native title extinguishment to pastoral leases, holding that pastoral leases do not confer exclusive possession and therefore do not necessarily extinguish native title."
      },
      {
        id: "fejo-v-northern-territory-1998",
        title: "Fejo v Northern Territory",
        citation: "(1998) 195 CLR 96",
        year: 1998,
        court: "High Court of Australia",
        treatment: "followed",
        summary: "Confirmed that a grant of land in fee simple (freehold) completely and permanently extinguishes native title, leaving no room for co-existence."
      },
      {
        id: "yorta-yorta-v-victoria-2002",
        title: "Members of the Yorta Yorta Aboriginal Community v Victoria",
        citation: "[2002] HCA 58",
        year: 2002,
        court: "High Court of Australia",
        treatment: "distinguished",
        summary: "Distinguished Mabo regarding the test for continuity of traditional laws and customs, holding that a 'tide of history' had washed away the Yorta Yorta community's traditional connection to their land."
      }
    ]
  },
  {
    id: "tasmanian-dam-case-1983",
    title: "Commonwealth v Tasmania (Tasmanian Dam Case)",
    citation: "[1983] HCA 21",
    court: "High Court of Australia",
    jurisdiction: "Commonwealth",
    date: "1 July 1983",
    year: 1983,
    judges: ["Gibbs CJ", "Mason", "Murphy", "Wilson", "Brennan", "Deane", "Dawson JJ"],
    catchwords: [
      "Constitutional law",
      "External affairs power",
      "Corporations power",
      "Environmental law",
      "Federalism"
    ],
    summary: "A landmark constitutional decision where a majority of the High Court held that the Commonwealth Parliament had the constitutional power under section 51(xxix) (external affairs power) to enact legislation giving effect to an international treaty (the World Heritage Convention), thereby halting the construction of a hydroelectric dam proposed by the Tasmanian government in a world heritage area.",
    paragraphs: [
      "[1] This case brings into sharp conflict the sovereign claims of the State of Tasmania to develop its natural resources and the legislative assertions of the Commonwealth Parliament to protect a wilderness area of international significance.",
      "[2] The Tasmanian government asserts that the Gordon River Hydro-Electric Power Development Act (Tas) falls within the exclusive domain of State power, and that the Commonwealth's World Heritage Properties Conservation Act (Cth) is an unconstitutional intrusion into State sovereignty.",
      "[3] Under Section 51(xxix) of the Constitution, the Commonwealth possesses legislative power with respect to 'external affairs'. The State argues this power is confined to relations with other nations and does not extend to domestic actions within a State.",
      "[4] We reject this narrow construction. The external affairs power extends to the domestic implementation of obligations assumed under an international treaty entered into in good faith by the Executive, regardless of whether the subject matter of the treaty would otherwise fall outside the scope of Commonwealth legislative power.",
      "[5] Since the World Heritage Convention imposes a genuine obligation on Australia to preserve world heritage properties, the Commonwealth Parliament has the power to pass laws preventing the destruction of the Franklin River area, which has been listed under the Convention.",
      "[6] Furthermore, the corporations power (Section 51(xx)) support provisions targeting the actions of the Tasmanian Hydro-Electric Commission, which is a trading corporation established for the purpose of carrying out trading activities.",
      "[7] Consequently, the Commonwealth regulations halting the construction of the dam are constitutionally valid, and the State of Tasmania must cease all clearing and construction works."
    ],
    citations: [
      "Koowarta v Bjelke-Petersen (1982) 153 CLR 168",
      "R v Burgess; Ex parte Henry (1936) 55 CLR 608",
      "Strickland v Rocla Concrete Pipes Ltd (1971) 124 CLR 468"
    ],
    subsequentCitations: [
      {
        id: "richardson-v-forestry-commission-1988",
        title: "Richardson v Forestry Commission",
        citation: "(1988) 164 CLR 261",
        year: 1988,
        court: "High Court of Australia",
        treatment: "followed",
        summary: "Followed the broad interpretation of the external affairs power, holding that the power extends to protecting areas under investigation for world heritage listing."
      },
      {
        id: "workchoices-case-2006",
        title: "NSW v Commonwealth (WorkChoices Case)",
        citation: "[2006] HCA 52",
        year: 2006,
        court: "High Court of Australia",
        treatment: "followed",
        summary: "Applied and extended the broad reading of the corporations power developed in the Tasmanian Dam case to validate a comprehensive national workplace relations scheme."
      },
      {
        id: "pape-v-commissioner-of-taxation-2009",
        title: "Pape v Commissioner of Taxation",
        citation: "[2009] HCA 23",
        year: 2009,
        court: "High Court of Australia",
        treatment: "distinguished",
        summary: "Distinguished the executive power limits discussed in Tasmanian Dam, exploring the limits of the nationhood power in validating economic stimulus legislation."
      }
    ]
  },
  {
    id: "donoghue-v-stevenson-1932",
    title: "Donoghue v Stevenson",
    citation: "[1932] AC 562",
    court: "House of Lords",
    jurisdiction: "United Kingdom",
    date: "26 May 1932",
    year: 1932,
    judges: ["Lord Buckmaster", "Lord Atkin", "Lord Tomlin", "Lord Thankerton", "Lord Macmillan"],
    catchwords: [
      "Torts",
      "Negligence",
      "Duty of care",
      "Neighbor principle",
      "Product liability"
    ],
    summary: "The foundational case of the modern law of torts and negligence. Lord Atkin established the 'neighbor principle', holding that a manufacturer of products owes a duty of care to the ultimate consumer to take reasonable care that the products are free from defect likely to cause injury to health, even in the absence of a contractual relationship.",
    paragraphs: [
      "[1] The appellant, a shop assistant, drank a bottle of ginger beer manufactured by the respondent. The beer had been purchased from a retailer by a friend. After drinking most of it, she discovered the decomposed remains of a snail in the bottle.",
      "[2] She brought an action in negligence against the manufacturer, claiming she suffered severe gastroenteritis and nervous shock as a result of drinking the contaminated beverage. The manufacturer pleaded that since there was no contract, he owed no duty.",
      "[3] The question is whether the manufacturer of an article of food or drink owes any duty of care to the consumer, in the absence of contractual relations, to ensure that the article is free from noxious elements.",
      "[4] The rule that you must love your neighbor becomes in law: you must not injure your neighbor. Who, then, in law, is my neighbor? The answer seems to be: persons who are so closely and directly affected by my act that I ought reasonably to have them in contemplation.",
      "[5] A manufacturer of products, which he sells in such a form as to show that he intends them to reach the ultimate consumer in the form in which they left him, owes a duty to the consumer to take that reasonable care.",
      "[6] I am opinion that the pleas of the manufacturer should be rejected, and that the appellant has a valid cause of action in negligence."
    ],
    citations: [
      "George v Skivington (1869) LR 5 Ex 1",
      "Heaven v Pender (1883) 11 QBD 503",
      "M'Alister v Stevenson [1932] SC (HL) 31"
    ],
    subsequentCitations: [
      {
        id: "grant-v-australian-knitting-mills-1936",
        title: "Grant v Australian Knitting Mills",
        citation: "[1936] AC 85",
        year: 1936,
        court: "Privy Council",
        treatment: "followed",
        summary: "Applied the principles of Donoghue v Stevenson to a manufacturer of woolen undergarments containing latent chemical defects, establishing the tort of negligence in Australia."
      },
      {
        id: "hedley-byrne-v-heller-1964",
        title: "Hedley Byrne & Co Ltd v Heller & Partners Ltd",
        citation: "[1964] AC 465",
        year: 1964,
        court: "House of Lords",
        treatment: "followed",
        summary: "Extended Lord Atkin's proximity/neighbor principles beyond physical injury to cover negligent misstatement causing pure economic loss."
      },
      {
        id: "jaensch-v-coffey-1984",
        title: "Jaensch v Coffey",
        citation: "(1984) 155 CLR 549",
        year: 1984,
        court: "High Court of Australia",
        treatment: "neutral",
        summary: "Analysed the neighbor principle in the context of psychiatric injury (nervous shock) sustained by a wife who witnessed her husband's post-accident state at the hospital."
      }
    ]
  },
  {
    id: "commercial-bank-of-australia-v-amadio-1983",
    title: "Commercial Bank of Australia Ltd v Amadio",
    citation: "[1983] HCA 14",
    court: "High Court of Australia",
    jurisdiction: "Commonwealth",
    date: "12 May 1983",
    year: 1983,
    judges: ["Gibbs CJ", "Mason", "Wilson", "Deane", "Dawson JJ"],
    catchwords: [
      "Contracts",
      "Equity",
      "Unconscionable conduct",
      "Special disability",
      "Guarantees"
    ],
    summary: "The leading Australian case on unconscionable bargains in equity. The High Court held that a bank could not enforce a mortgage guarantee given by elderly, non-English-speaking parents for their son's business debts, because the bank had taken unfair advantage of the parents' special disability (limited English, lack of business knowledge, and reliance on their son).",
    paragraphs: [
      "[1] This is an appeal by the Commercial Bank of Australia against a judgment setting aside a mortgage guarantee executed by Mr and Mrs Amadio in favor of the bank to secure the overdraft of their son's company, Amadio Builders.",
      "[2] The Amadios were elderly Italian immigrants with very limited command of written and spoken English, and little formal education. They signed the guarantee under the mistaken belief, induced by their son, that their liability was limited to $50,000 and for a duration of six months.",
      "[3] In reality, the guarantee was open-ended and covered all current and future liabilities of the company, which was already insolvent. The bank manager, Mr Virgo, visited the Amadios at their home to have the document signed, knowing they had received no independent advice.",
      "[4] The jurisdiction of equity to grant relief against unconscionability is long established. It arises whenever one party to a transaction is placed under a special disability as against the other, and that disability is sufficiently evident to make it prima facie unfair to accept their assent.",
      "[5] A 'special disability' is one which seriously affects the ability of the innocent party to make a judgment as to his own best interests. Examples include illness, age, illiteracy, or lack of language skills.",
      "[6] Here, the bank was fully aware of the Amadios' language difficulties and their complete reliance on their son. The bank stood by and allowed them to sign a highly risky document under a total misconception, without advising them to seek independent legal advice.",
      "[7] To allow the bank to enforce this guarantee would be highly unconscionable. The transaction must be set aside in equity."
    ],
    citations: [
      "Blomley v Ryan (1956) 99 CLR 362",
      "Wilkinson v ASB Bank [1998] 1 NZLR 674",
      "Yerkey v Jones (1939) 63 CLR 649"
    ],
    subsequentCitations: [
      {
        id: "garcia-v-national-australia-bank-1998",
        title: "Garcia v National Australia Bank",
        citation: "(1998) 194 CLR 395",
        year: 1998,
        court: "High Court of Australia",
        treatment: "followed",
        summary: "Reaffirmed the equitable protections for vulnerable guarantors (Yerkey v Jones doctrine), holding it unconscionable to enforce a guarantee where a wife did not understand its effect and received no explanation."
      },
      {
        id: "kakavas-v-crown-melbourne-2013",
        title: "Kakavas v Crown Melbourne Ltd",
        citation: "[2013] HCA 25",
        year: 2013,
        court: "High Court of Australia",
        treatment: "distinguished",
        summary: "Distinguished Amadio in the context of a pathological gambler claiming unconscionability against a casino, holding that high-stakes gambling is not a special disability requiring equitable intervention."
      },
      {
        id: "thorne-v-kennedy-2017",
        title: "Thorne v Kennedy",
        citation: "[2017] HCA 49",
        year: 2017,
        court: "High Court of Australia",
        treatment: "followed",
        summary: "Applied Amadio's unconscionability doctrine to set aside a pre-nuptial agreement, finding that the wealthy husband took unfair advantage of the vulnerable immigrant bride's emotional and legal helplessness."
      }
    ]
  },
  {
    id: "dietrich-v-the-queen-1992",
    title: "Dietrich v The Queen",
    citation: "[1992] HCA 57",
    court: "High Court of Australia",
    jurisdiction: "Commonwealth",
    date: "7 October 1992",
    year: 1992,
    judges: ["Mason CJ", "Brennan", "Deane", "Toohey", "Gaudron", "McHugh JJ"],
    catchwords: [
      "Criminal law",
      "Constitutional law",
      "Right to a fair trial",
      "Legal representation",
      "Stay of proceedings"
    ],
    summary: "The High Court established that while there is no absolute right under the common law to legal representation at public expense, a trial judge should ordinarily grant an adjournment or stay of proceedings in a trial for a serious offense where an indigent accused is unrepresented through no fault of their own, to prevent an unfair trial.",
    paragraphs: [
      "[1] The applicant, Olaf Dietrich, was convicted in the County Court of Victoria of importing a commercial quantity of heroin. He was unrepresented during his trial, having been refused legal aid unless he pleaded guilty.",
      "[2] He applied to the High Court on the grounds that his trial was unfair because he lacked legal representation, and that the trial judge should have stayed the proceedings until representation could be provided.",
      "[3] In Australia, there is no explicit constitutional right to legal counsel at public expense. However, there is a fundamental, deep-seated common law right of an accused to a fair trial.",
      "[4] The question is not whether the state has an obligation to fund representation, but whether a court should permit a trial to proceed where an unrepresented accused lacks the skills to defend themselves against a serious charge.",
      "[5] A trial of a serious offense where the accused is unrepresented and unable to afford counsel will, in all but the most exceptional cases, be an unfair trial. The judge's duty is to ensure the trial is conducted fairly.",
      "[6] Therefore, if an accused person charged with a serious offense lacks representation through no fault of their own, the trial should be stayed or adjourned until legal representation is obtained.",
      "[7] Because the trial judge refused to adjourn the trial, the applicant did not have a fair trial. The conviction must be quashed and a new trial ordered."
    ],
    citations: [
      "R v McInnis (1979) 143 CLR 575",
      "Gideon v Wainwright 372 US 335 (1963)",
      "Jago v District Court (NSW) (1989) 168 CLR 23"
    ],
    subsequentCitations: [
      {
        id: "r-v-frawley-1993",
        title: "R v Frawley",
        citation: "(1993) 69 ACrim R 290",
        year: 1993,
        court: "NSW Court of Criminal Appeal",
        treatment: "distinguished",
        summary: "Distinguished Dietrich, holding that a stay was not required where an accused persistently refused to cooperate with multiple appointed legal aid lawyers."
      },
      {
        id: "dpp-v-haji-2012",
        title: "DPP (Cth) v Haji-Towhidi",
        citation: "[2012] VSC 42",
        year: 2012,
        court: "Supreme Court of Victoria",
        treatment: "followed",
        summary: "Applied Dietrich to grant a temporary stay of complex drug smuggling charges where funding limitations prevented counsel from properly preparing the defense."
      }
    ]
  },
  {
    id: "kable-v-dpp-1996",
    title: "Kable v Director of Public Prosecutions (NSW)",
    citation: "[1996] HCA 24",
    court: "High Court of Australia",
    jurisdiction: "New South Wales",
    date: "12 September 1996",
    year: 1996,
    judges: ["Brennan CJ", "Dawson", "Toohey", "Gaudron", "McHugh", "Gummow JJ"],
    catchwords: [
      "Constitutional law",
      "Judicial power",
      "State courts",
      "Chapter III",
      "Kable doctrine",
      "Preventative detention"
    ],
    summary: "The High Court held that the Community Protection Act 1994 (NSW), which empowered the Supreme Court of NSW to order the preventative detention of a single named individual (Gregory Wayne Kable), was constitutionally invalid because it vested non-judicial functions in a State court that exercises federal judicial power under Chapter III of the Constitution, thereby undermining the court's institutional integrity.",
    paragraphs: [
      "[1] This constitutional challenge concerns the validity of the Community Protection Act 1994 (NSW), which authorizes the Supreme Court of New South Wales to make an order detaining Gregory Wayne Kable in prison for a specified period if satisfied he is likely to commit a serious act of violence.",
      "[2] The appellant argues that the Act is a legislative usurpation of judicial power, as it effectively commands the Supreme Court to imprison an individual without a trial or conviction for a criminal offense, solely on the basis of a named person bill.",
      "[3] Under the Commonwealth Constitution, Chapter III establishes a unified national judicial system. State courts may be vested with federal judicial power. Consequently, State courts must remain fit repositories for the exercise of that federal power.",
      "[4] This implies that a State Parliament cannot pass a law that compromises the institutional integrity of a State court, or degrades public confidence in the judicial branch by making the court an instrument of executive policy.",
      "[5] The Community Protection Act does precisely this. It targets a single individual and requires the court to order imprisonment not as a punishment for a past crime, but based on a prediction of future conduct under an exceptional procedure.",
      "[6] This procedure is inconsistent with the nature of judicial power and makes the Supreme Court appear to be executing a legislative directive. The Act compromises the court's Chapter III integrity and is therefore constitutionally invalid."
    ],
    citations: [
      "Fardon v Attorney-General (Qld) (2004) 223 CLR 575",
      "Liyanage v The Queen [1967] 1 AC 259",
      "Boilermakers' Case (1956) 94 CLR 254"
    ],
    subsequentCitations: [
      {
        id: "fardon-v-attorney-general-2004",
        title: "Fardon v Attorney-General (Qld)",
        citation: "(2004) 223 CLR 575",
        year: 2004,
        court: "High Court of Australia",
        treatment: "distinguished",
        summary: "Distinguished Kable, holding that Queensland's general preventative detention scheme for sex offenders was valid because it applied generally (not targeting a named individual) and maintained judicial discretion."
      },
      {
        id: "international-finance-trust-v-nsw-2009",
        title: "International Finance Trust Co Ltd v NSW Crime Commission",
        citation: "[2009] HCA 49",
        year: 2009,
        court: "High Court of Australia",
        treatment: "followed",
        summary: "Applied the Kable doctrine to invalidate asset forfeiture laws that forced courts to make ex parte restraining orders without hearing the affected party, undermining judicial procedural fairness."
      },
      {
        id: "south-australia-v-totani-2010",
        title: "South Australia v Totani",
        citation: "[2010] HCA 39",
        year: 2010,
        court: "High Court of Australia",
        treatment: "followed",
        summary: "Applied Kable to strike down South Australian anti-bikie laws that forced the Magistrates Court to issue control orders based on an executive declaration of an organization, making the court a mere rubber stamp."
      }
    ]
  },
  {
    id: "carlill-v-carbolic-smoke-ball-1892",
    title: "Carlill v Carbolic Smoke Ball Co",
    citation: "[1892] EWCA Civ 1",
    court: "Court of Appeal of England and Wales",
    jurisdiction: "United Kingdom",
    date: "7 December 1892",
    year: 1892,
    judges: ["Lindley LJ", "Bowen LJ", "AL Smith LJ"],
    catchwords: [
      "Contracts",
      "Unilateral contract",
      "Offer and acceptance",
      "Consideration",
      "Puffery",
      "Notification of acceptance"
    ],
    summary: "The landmark English contracts case. The Court of Appeal held that an advertisement offering a £100 reward to anyone who contracted influenza after using the Carbolic Smoke Ball was a binding unilateral offer. The deposit of £1000 in a bank proved it was not a mere 'puff', and performance of the conditions constituted valid acceptance without prior notification.",
    paragraphs: [
      "[1] The defendants, the Carbolic Smoke Ball Co., advertised that they would pay a £100 reward to any person who contracted influenza, colds, or any disease caused by taking cold, after having used the smoke ball three times daily for two weeks according to printed directions.",
      "[2] The advertisement further stated that the company had deposited £1000 with the Alliance Bank to show their sincerity in the matter. The plaintiff, Mrs. Carlill, bought a smoke ball, used it as directed, and nevertheless contracted influenza.",
      "[3] She sued the defendants for the £100. The defendants pleaded that there was no binding contract, asserting that the advertisement was a mere marketing puff, that an offer cannot be made to the whole world, and that the plaintiff had not notified them of her acceptance.",
      "[4] We cannot agree with the defendants' arguments. The assertion that £1000 was deposited in the bank is clear evidence that the offer was intended to be serious and legally binding, and was not a mere sales puff.",
      "[5] An offer can indeed be made to the public at large, which ripens into a contract with any person who comes forward and performs the conditions. This is a unilateral contract.",
      "[6] In such cases, notification of acceptance is not required prior to performance. The nature of the offer implies that performance of the condition constitutes sufficient acceptance of the offer, and constitutes valid consideration.",
      "[7] Accordingly, the plaintiff is entitled to recover the £100 reward. The appeal is dismissed."
    ],
    citations: [
      "Williams v Carwardine (1833) 4 B & Ad 621",
      "Spencer v Harding (1870) LR 5 CP 561",
      "Lampleigh v Brathwait (1615) Hob 105"
    ],
    subsequentCitations: [
      {
        id: "mobil-oil-v-wellcome-1998",
        title: "Mobil Oil Australia Ltd v Wellcome International Pty Ltd",
        citation: "(1998) 81 FCR 475",
        year: 1998,
        court: "Federal Court of Australia",
        treatment: "distinguished",
        summary: "Distinguished unilateral contract rules in the context of a corporate incentive scheme, analyzing the limits of when an offeror can revoke a unilateral offer once performance has commenced."
      },
      {
        id: "macrobertson-miller-aviation-v-commissioner-1975",
        title: "MacRobertson Miller Aviation Services v Commissioner of State Taxation (WA)",
        citation: "(1975) 133 CLR 125",
        year: 1975,
        court: "High Court of Australia",
        treatment: "neutral",
        summary: "Analysed the unilateral contract formation timeline and the role of tickets/receipts in legal bindingness, referencing Carlill."
      }
    ]
  }
];
