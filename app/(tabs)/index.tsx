import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Opcao {
  id: string;
  texto: string;
}

interface Pergunta {
  id: number;
  categoria: 'GENERAL' | 'MA_STATE';
  pergunta: string;
  opcoes: Opcao[];
  respostaCorreta: string;
}

// ============================================================================
// MASSACHUSETTS PERSONAL LINES QUESTION BANK (105 QUESTIONS - ENGLISH ONLY)
// 75 General Personal Lines + 30 Massachusetts State Laws & MA Auto Policy
// ============================================================================
const bancoEN: Pergunta[] = [
  // --- SECTION 1: GENERAL INSURANCE CONCEPTS & CONTRACT LAW (1 - 15) ---
  {
    id: 1,
    categoria: 'GENERAL',
    pergunta: "What is the key difference between Pure Risk and Speculative Risk?",
    opcoes: [
      { id: "A", texto: "Only speculative risk is insurable under personal lines policies" },
      { id: "B", texto: "Pure risk involves only the chance of loss or no loss and is the only insurable type of risk" },
      { id: "C", texto: "Pure risk offers an opportunity for financial gain" },
      { id: "D", texto: "Both are equally covered under a standard Homeowners policy" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 2,
    categoria: 'GENERAL',
    pergunta: "A condition that increases the likelihood or severity of a loss—such as exposed electrical wiring or icy front steps—is known as a:",
    opcoes: [
      { id: "A", texto: "Peril" },
      { id: "B", texto: "Physical Hazard" },
      { id: "C", texto: "Morale Hazard" },
      { id: "D", texto: "Proximate Cause" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 3,
    categoria: 'GENERAL',
    pergunta: "Which type of hazard arises from an insured's carelessness or indifference to loss simply because insurance is in place?",
    opcoes: [
      { id: "A", texto: "Physical Hazard" },
      { id: "B", texto: "Moral Hazard" },
      { id: "C", texto: "Morale Hazard" },
      { id: "D", texto: "Legal Hazard" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 4,
    categoria: 'GENERAL',
    pergunta: "Which principle of insurance states that an insured should be restored to the same financial condition they enjoyed prior to a loss, without profiting?",
    opcoes: [
      { id: "A", texto: "Subrogation" },
      { id: "B", texto: "Indemnity" },
      { id: "C", texto: "Adhesion" },
      { id: "D", texto: "Aleatory" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 5,
    categoria: 'GENERAL',
    pergunta: "The right of an insurer to pursue a negligent third party to recover claim money paid to its own insured is called:",
    opcoes: [
      { id: "A", texto: "Coinsurance" },
      { id: "B", texto: "Subrogation" },
      { id: "C", texto: "Arbitration" },
      { id: "D", texto: "Assignment" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 6,
    categoria: 'GENERAL',
    pergunta: "How is Actual Cash Value (ACV) defined in property insurance?",
    opcoes: [
      { id: "A", texto: "Original purchase price plus inflation" },
      { id: "B", texto: "Replacement Cost minus depreciation" },
      { id: "C", texto: "80% of the Coverage A dwelling limit" },
      { id: "D", texto: "Market value of the land and building combined" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 7,
    categoria: 'GENERAL',
    pergunta: "Why is an insurance policy considered a Contract of Adhesion?",
    opcoes: [
      { id: "A", texto: "Both parties freely negotiate every policy clause" },
      { id: "B", texto: "It is drafted solely by the insurer, so any ambiguities are interpreted in favor of the insured" },
      { id: "C", texto: "It requires notarized signatures from both parties" },
      { id: "D", texto: "It automatically transfers when a house is sold" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 8,
    categoria: 'GENERAL',
    pergunta: "Which contract characteristic means that the dollar values exchanged by the insurer and insured may be unequal depending on whether a loss occurs?",
    opcoes: [
      { id: "A", texto: "Unilateral" },
      { id: "B", texto: "Aleatory" },
      { id: "C", texto: "Bilateral" },
      { id: "D", texto: "Executory" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 9,
    categoria: 'GENERAL',
    pergunta: "Which contract feature means that only the insurer makes a legally enforceable promise to pay covered claims?",
    opcoes: [
      { id: "A", texto: "Unilateral Contract" },
      { id: "B", texto: "Bilateral Contract" },
      { id: "C", texto: "Valued Contract" },
      { id: "D", texto: "Indemnity Contract" },
    ],
    respostaCorreta: "A",
  },
  {
    id: 10,
    categoria: 'GENERAL',
    pergunta: "In property and casualty insurance, when must insurable interest exist?",
    opcoes: [
      { id: "A", texto: "Only at the time of application" },
      { id: "B", texto: "Only at the time of loss" },
      { id: "C", texto: "Both at the time of application and at the time of loss" },
      { id: "D", texto: "Only after a claim is settled" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 11,
    categoria: 'GENERAL',
    pergunta: "What is an insurance binder?",
    opcoes: [
      { id: "A", texto: "A final endorsement cancelling the policy" },
      { id: "B", texto: "Temporary evidence of insurance coverage issued until the formal policy is delivered" },
      { id: "C", texto: "A mandatory list of state exclusions" },
      { id: "D", texto: "A receipt confirming payment of a deductible" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 12,
    categoria: 'GENERAL',
    pergunta: "Which section of an insurance policy identifies the named insured, risk address, policy period, and coverage limits?",
    opcoes: [
      { id: "A", texto: "Insuring Agreement" },
      { id: "B", texto: "Declarations Page" },
      { id: "C", texto: "Conditions" },
      { id: "D", texto: "Exclusions" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 13,
    categoria: 'GENERAL',
    pergunta: "When an insurer and insured agree a loss is covered but disagree on the dollar value of the damage, which policy clause resolves the dispute?",
    opcoes: [
      { id: "A", texto: "Subrogation Clause" },
      { id: "B", texto: "Appraisal Clause" },
      { id: "C", texto: "Liberalization Clause" },
      { id: "D", texto: "Abandonment Clause" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 14,
    categoria: 'GENERAL',
    pergunta: "What does the Liberalization Clause state?",
    opcoes: [
      { id: "A", texto: "The insured may cancel at any time without notice" },
      { id: "B", texto: "If the insurer broadens coverage without an additional premium charge during the policy term, the insured automatically receives the broadened coverage" },
      { id: "C", texto: "The insurer may increase premiums mid-term" },
      { id: "D", texto: "The producer may rebate commission to the insured" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 15,
    categoria: 'GENERAL',
    pergunta: "Under the Standard Mortgagee Clause in a property policy, what happens if the named insured commits arson or violates a policy condition?",
    opcoes: [
      { id: "A", texto: "The mortgage lender loses all coverage automatically" },
      { id: "B", texto: "The mortgage lender's insurable interest is still protected provided the lender pays any due premium and notifies the insurer of known changes" },
      { id: "C", texto: "The insurer pays the named insured first and ignores the lender" },
      { id: "D", texto: "The policy is voided retroactively for all parties" },
    ],
    respostaCorreta: "B",
  },

  // --- SECTION 2: HOMEOWNERS INSURANCE (HO FORMS & COVERAGES) (16 - 40) ---
  {
    id: 16,
    categoria: 'GENERAL',
    pergunta: "Which Homeowners form provides Open Perils coverage on the dwelling (Coverage A) and Named Perils coverage on personal property (Coverage C)?",
    opcoes: [
      { id: "A", texto: "HO-2 (Broad Form)" },
      { id: "B", texto: "HO-3 (Special Form)" },
      { id: "C", texto: "HO-4 (Contents Broad Form)" },
      { id: "D", texto: "HO-8 (Modified Coverage Form)" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 17,
    categoria: 'GENERAL',
    pergunta: "Which Homeowners form provides Open Perils coverage on both the dwelling (Coverage A) and personal property (Coverage C)?",
    opcoes: [
      { id: "A", texto: "HO-2" },
      { id: "B", texto: "HO-3" },
      { id: "C", texto: "HO-5 (Comprehensive Form)" },
      { id: "D", texto: "HO-6" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 18,
    categoria: 'GENERAL',
    pergunta: "Which Homeowners policy form is designed specifically for tenants (renters), covering personal property and personal liability without covering the building?",
    opcoes: [
      { id: "A", texto: "HO-2" },
      { id: "B", texto: "HO-3" },
      { id: "C", texto: "HO-4" },
      { id: "D", texto: "HO-6" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 19,
    categoria: 'GENERAL',
    pergunta: "Which Homeowners form is designed for condominium unit-owners?",
    opcoes: [
      { id: "A", texto: "HO-3" },
      { id: "B", texto: "HO-4" },
      { id: "C", texto: "HO-6" },
      { id: "D", texto: "HO-8" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 20,
    categoria: 'GENERAL',
    pergunta: "Which Homeowners form is designed for older or historic homes where the replacement cost far exceeds the market value, settling losses on an Actual Cash Value basis?",
    opcoes: [
      { id: "A", texto: "HO-3" },
      { id: "B", texto: "HO-5" },
      { id: "C", texto: "HO-6" },
      { id: "D", texto: "HO-8" },
    ],
    respostaCorreta: "D",
  },
  {
    id: 21,
    categoria: 'GENERAL',
    pergunta: "In a standard HO-3 policy, what is the default Coverage B (Other Structures) limit?",
    opcoes: [
      { id: "A", texto: "5% of Coverage A" },
      { id: "B", texto: "10% of Coverage A" },
      { id: "C", texto: "20% of Coverage A" },
      { id: "D", texto: "50% of Coverage A" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 22,
    categoria: 'GENERAL',
    pergunta: "In a standard HO-3 policy, what is the default limit for Coverage C (Personal Property)?",
    opcoes: [
      { id: "A", texto: "10% of Coverage A" },
      { id: "B", texto: "30% of Coverage A" },
      { id: "C", texto: "50% of Coverage A" },
      { id: "D", texto: "80% of Coverage A" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 23,
    categoria: 'GENERAL',
    pergunta: "In a standard HO-3 policy, what is the default limit for Coverage D (Loss of Use)?",
    opcoes: [
      { id: "A", texto: "10% of Coverage A" },
      { id: "B", texto: "20% of Coverage A" },
      { id: "C", texto: "30% of Coverage A" },
      { id: "D", texto: "50% of Coverage A" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 24,
    categoria: 'GENERAL',
    pergunta: "A home with a replacement cost of $300,000 has an 80% coinsurance clause, but the owner carries only $180,000 of insurance. A fire causes a $40,000 loss. Ignoring any deductible, how much will the insurer pay?",
    opcoes: [
      { id: "A", texto: "$40,000" },
      { id: "B", texto: "$30,000" },
      { id: "C", texto: "$32,000" },
      { id: "D", texto: "$24,000" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 25,
    categoria: 'GENERAL',
    pergunta: "Under a standard HO-3 policy, what is the special limit of liability for money, bank notes, bullion, gold, and coins?",
    opcoes: [
      { id: "A", texto: "$200" },
      { id: "B", texto: "$1,500" },
      { id: "C", texto: "$2,500" },
      { id: "D", texto: "$5,000" },
    ],
    respostaCorreta: "A",
  },
  {
    id: 26,
    categoria: 'GENERAL',
    pergunta: "Under a standard HO-3 policy, what is the special limit of liability for theft of jewelry, watches, and furs?",
    opcoes: [
      { id: "A", texto: "$200" },
      { id: "B", texto: "$1,500" },
      { id: "C", texto: "$2,500" },
      { id: "D", texto: "$5,000" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 27,
    categoria: 'GENERAL',
    pergunta: "Under a standard HO-3 policy, what is the special limit of liability for theft of firearms and related equipment?",
    opcoes: [
      { id: "A", texto: "$1,000" },
      { id: "B", texto: "$1,500" },
      { id: "C", texto: "$2,500" },
      { id: "D", texto: "$5,000" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 28,
    categoria: 'GENERAL',
    pergunta: "Under a standard HO-3 policy, what is the limit for personal property usually located at an insured's secondary residence?",
    opcoes: [
      { id: "A", texto: "10% of Coverage C or $1,000, whichever is greater" },
      { id: "B", texto: "50% of Coverage C" },
      { id: "C", texto: "$500 maximum" },
      { id: "D", texto: "Zero coverage unless scheduled" },
    ],
    respostaCorreta: "A",
  },
  {
    id: 29,
    categoria: 'GENERAL',
    pergunta: "For how many consecutive days may a dwelling remain vacant before coverage for vandalism and glass breakage is excluded under a Homeowners policy?",
    opcoes: [
      { id: "A", texto: "30 consecutive days" },
      { id: "B", texto: "45 consecutive days" },
      { id: "C", texto: "60 consecutive days" },
      { id: "D", texto: "90 consecutive days" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 30,
    categoria: 'GENERAL',
    pergunta: "Under Coverage E (Personal Liability) in a Homeowners policy, how are defense costs handled?",
    opcoes: [
      { id: "A", texto: "Defense costs reduce the Coverage E limit dollar-for-dollar" },
      { id: "B", texto: "Defense costs are paid in addition to the Coverage E limit until the limit is exhausted by judgments or settlements" },
      { id: "C", texto: "The insured must pay 50% of all attorney fees" },
      { id: "D", texto: "Defense is provided only for criminal charges" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 31,
    categoria: 'GENERAL',
    pergunta: "Under Section II of a Homeowners policy, how does Coverage F (Medical Payments to Others) apply?",
    opcoes: [
      { id: "A", texto: "It pays medical bills of household residents" },
      { id: "B", texto: "It pays necessary medical expenses of guests injured on the premises regardless of fault, incurred within 3 years" },
      { id: "C", texto: "It requires a court judgment proving homeowner negligence" },
      { id: "D", texto: "It covers auto accidents occurring on public roads" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 32,
    categoria: 'GENERAL',
    pergunta: "Under Section II Additional Coverages (Damage to Property of Others), up to what amount per occurrence will the insurer pay for property of others damaged by an insured, even if caused intentionally by a child under age 13?",
    opcoes: [
      { id: "A", texto: "$250" },
      { id: "B", texto: "$500" },
      { id: "C", texto: "$1,000" },
      { id: "D", texto: "$2,500" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 33,
    categoria: 'GENERAL',
    pergunta: "Which endorsement should be added to a Homeowners policy to insure engagement rings or fine art on an appraised value basis with no deductible and open-perils coverage?",
    opcoes: [
      { id: "A", texto: "Inflation Guard Endorsement" },
      { id: "B", texto: "Scheduled Personal Property Endorsement" },
      { id: "C", texto: "Water Backup Endorsement" },
      { id: "D", texto: "Permitted Incidental Occupancies Endorsement" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 34,
    categoria: 'GENERAL',
    pergunta: "Which Homeowners endorsement provides coverage when water backs up through sewers or drains, or overflows from a sump pump?",
    opcoes: [
      { id: "A", texto: "Earthquake Endorsement" },
      { id: "B", texto: "Water Backup and Sump Discharge or Overflow Endorsement" },
      { id: "C", texto: "Ordinance or Law Endorsement" },
      { id: "D", texto: "Personal Injury Endorsement" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 35,
    categoria: 'GENERAL',
    pergunta: "What does the Ordinance or Law endorsement cover in a Homeowners policy?",
    opcoes: [
      { id: "A", texto: "Fines for overdue property taxes" },
      { id: "B", texto: "The increased cost to repair, rebuild, or demolish a damaged home to comply with updated building codes" },
      { id: "C", texto: "Legal defense for zoning disputes" },
      { id: "D", texto: "Flood damage caused by municipal dam failure" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 36,
    categoria: 'GENERAL',
    pergunta: "Under a standard HO-3 policy, which of the following perils is EXCLUDED?",
    opcoes: [
      { id: "A", texto: "Weight of ice, snow, or sleet" },
      { id: "B", texto: "Accidental discharge of water from a plumbing system" },
      { id: "C", texto: "Earth movement (earthquake) and flood" },
      { id: "D", texto: "Falling objects" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 37,
    categoria: 'GENERAL',
    pergunta: "Under an HO-3 policy, what is the coverage limit for Fire Department Service Charge when the department is called to save covered property?",
    opcoes: [
      { id: "A", texto: "$250" },
      { id: "B", texto: "$500 (with no deductible)" },
      { id: "C", texto: "$1,000" },
      { id: "D", texto: "$2,500" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 38,
    categoria: 'GENERAL',
    pergunta: "Under an HO-3 policy, how much coverage is provided for trees, shrubs, and other plants damaged by named perils such as fire, lightning, or vandalism?",
    opcoes: [
      { id: "A", texto: "Up to 5% of Coverage A, with a maximum of $500 per tree, shrub, or plant" },
      { id: "B", texto: "Up to 10% of Coverage A, with no per-tree limit" },
      { id: "C", texto: "$250 per tree regardless of cause, including windstorm" },
      { id: "D", texto: "Zero coverage under any Homeowners policy" },
    ],
    respostaCorreta: "A",
  },
  {
    id: 39,
    categoria: 'GENERAL',
    pergunta: "Which of the following watercraft would be covered for Section II Liability under an unendorsed HO-3 policy?",
    opcoes: [
      { id: "A", texto: "A 30-foot sailboat owned by the insured" },
      { id: "B", texto: "An owned boat with a 75-horsepower inboard engine" },
      { id: "C", texto: "An owned boat with a 25-horsepower outboard motor" },
      { id: "D", texto: "A personal watercraft (jet ski) with a 110-horsepower engine" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 40,
    categoria: 'GENERAL',
    pergunta: "In a Homeowners policy, who is automatically included in the definition of an 'Insured'?",
    opcoes: [
      { id: "A", texto: "The named insured, resident spouse, and relatives residing in the household" },
      { id: "B", texto: "Only the person listed first on the Declarations Page" },
      { id: "C", texto: "Any neighbor visiting the property" },
      { id: "D", texto: "A tenant renting a separate apartment in the building" },
    ],
    respostaCorreta: "A",
  },

  // --- SECTION 3: DWELLING POLICIES (DP-1, DP-2, DP-3) (41 - 50) ---
  {
    id: 41,
    categoria: 'GENERAL',
    pergunta: "What is the primary difference between a Dwelling (DP) policy and a Homeowners (HO) policy?",
    opcoes: [
      { id: "A", texto: "A Dwelling policy does not automatically include personal liability coverage unless added by endorsement" },
      { id: "B", texto: "A Dwelling policy covers only commercial warehouses" },
      { id: "C", texto: "A Dwelling policy requires the owner to live on the premises" },
      { id: "D", texto: "A Dwelling policy always includes flood coverage" },
    ],
    respostaCorreta: "A",
  },
  {
    id: 42,
    categoria: 'GENERAL',
    pergunta: "Which Dwelling form settles dwelling losses strictly on an Actual Cash Value (ACV) basis and covers only basic named perils (fire, lightning, internal explosion)?",
    opcoes: [
      { id: "A", texto: "DP-1 (Basic Form)" },
      { id: "B", texto: "DP-2 (Broad Form)" },
      { id: "C", texto: "DP-3 (Special Form)" },
      { id: "D", texto: "HO-4 (Renters Form)" },
    ],
    respostaCorreta: "A",
  },
  {
    id: 43,
    categoria: 'GENERAL',
    pergunta: "Which Dwelling form provides Open Perils coverage on the dwelling (Coverage A) and other structures (Coverage B), and Named Perils on personal property (Coverage C)?",
    opcoes: [
      { id: "A", texto: "DP-1" },
      { id: "B", texto: "DP-2" },
      { id: "C", texto: "DP-3" },
      { id: "D", texto: "HO-2" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 44,
    categoria: 'GENERAL',
    pergunta: "Under a Dwelling policy, what does Coverage D cover?",
    opcoes: [
      { id: "A", texto: "Personal Property" },
      { id: "B", texto: "Fair Rental Value (loss of rental income when a rented unit becomes uninhabitable due to a covered loss)" },
      { id: "C", texto: "Medical Payments to Others" },
      { id: "D", texto: "Other Structures" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 45,
    categoria: 'GENERAL',
    pergunta: "Under a Dwelling policy, what does Coverage E provide?",
    opcoes: [
      { id: "A", texto: "Personal Liability" },
      { id: "B", texto: "Additional Living Expense (included in DP-2 and DP-3)" },
      { id: "C", texto: "Earthquake Coverage" },
      { id: "D", texto: "Theft of Jewelry" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 46,
    categoria: 'GENERAL',
    pergunta: "Which of the following perils is NOT included in Extended Coverage (EC) on a DP-1 policy?",
    opcoes: [
      { id: "A", texto: "Windstorm and Hail" },
      { id: "B", texto: "Riot and Civil Commotion" },
      { id: "C", texto: "Theft and Burglary" },
      { id: "D", texto: "Aircraft and Vehicles" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 47,
    categoria: 'GENERAL',
    pergunta: "Up to how many family units may a residential building contain to be eligible for a standard Dwelling (DP) policy?",
    opcoes: [
      { id: "A", texto: "1 family unit only" },
      { id: "B", texto: "Up to 4 family units" },
      { id: "C", texto: "Up to 12 family units" },
      { id: "D", texto: "Unlimited units" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 48,
    categoria: 'GENERAL',
    pergunta: "In a DP-2 or DP-3 policy, how much of the Coverage A limit is provided as Additional Coverage for Trees, Shrubs, and Plants?",
    opcoes: [
      { id: "A", texto: "Up to 5% of Coverage A, subject to a $500 limit per tree, shrub, or plant" },
      { id: "B", texto: "Up to 10% of Coverage A" },
      { id: "C", texto: "Up to 20% of Coverage A" },
      { id: "D", texto: "None" },
    ],
    respostaCorreta: "A",
  },
  {
    id: 49,
    categoria: 'GENERAL',
    pergunta: "Under a Dwelling policy, worldwide coverage for personal property (Coverage C) away from the premises is limited to:",
    opcoes: [
      { id: "A", texto: "10% of the Coverage C limit" },
      { id: "B", texto: "50% of the Coverage C limit" },
      { id: "C", texto: "100% of the Coverage C limit" },
      { id: "D", texto: "$500 flat limit" },
    ],
    respostaCorreta: "A",
  },
  {
    id: 50,
    categoria: 'GENERAL',
    pergunta: "How can a landlord obtain premises liability coverage when insuring a rental house under a Dwelling (DP) policy?",
    opcoes: [
      { id: "A", texto: "It is automatically included in DP-3" },
      { id: "B", texto: "By attaching the Personal Liability Supplement endorsement" },
      { id: "C", texto: "By buying an HO-4 policy" },
      { id: "D", texto: "Through the National Flood Insurance Program" },
    ],
    respostaCorreta: "B",
  },

  // --- SECTION 4: PERSONAL AUTO POLICY (GENERAL ISO PAP) (51 - 60) ---
  {
    id: 51,
    categoria: 'GENERAL',
    pergunta: "Under a Personal Auto Policy, what does a split limit of 100/300/50 mean?",
    opcoes: [
      { id: "A", texto: "$100,000 property damage / $300,000 bodily injury per person / $50,000 medical payments" },
      { id: "B", texto: "$100,000 bodily injury per person / $300,000 bodily injury per accident / $50,000 property damage per accident" },
      { id: "C", texto: "$100,000 deductible / $300,000 collision / $50,000 comprehensive" },
      { id: "D", texto: "$100,000 combined single limit / $300,000 umbrella / $50,000 uninsured motorist" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 52,
    categoria: 'GENERAL',
    pergunta: "If an insured has auto liability limits of 100/300/50 and causes an accident injuring two people ($120,000 for Person A and $80,000 for Person B) plus $35,000 in property damage, how much will the insurer pay in total?",
    opcoes: [
      { id: "A", texto: "$235,000" },
      { id: "B", texto: "$215,000 ($100,000 for Person A + $80,000 for Person B + $35,000 property damage)" },
      { id: "C", texto: "$180,000" },
      { id: "D", texto: "$300,000" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 53,
    categoria: 'GENERAL',
    pergunta: "Under Part A (Liability) Supplementary Payments of a Personal Auto Policy, how much will the insurer pay for bail bonds required because of a covered accident?",
    opcoes: [
      { id: "A", texto: "Up to $100" },
      { id: "B", texto: "Up to $250" },
      { id: "C", texto: "Up to $1,000" },
      { id: "D", texto: "Up to $2,500" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 54,
    categoria: 'GENERAL',
    pergunta: "Under Part A Supplementary Payments, up to how much per day will the insurer pay for loss of earnings when the insured attends hearings or trials at the insurer's request?",
    opcoes: [
      { id: "A", texto: "$50 per day" },
      { id: "B", texto: "$100 per day" },
      { id: "C", texto: "$200 per day" },
      { id: "D", texto: "$500 per day" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 55,
    categoria: 'GENERAL',
    pergunta: "Under a standard ISO Personal Auto Policy, within how many days must an insured notify the insurer after acquiring an additional vehicle to receive automatic Part A Liability coverage?",
    opcoes: [
      { id: "A", texto: "4 days" },
      { id: "B", texto: "10 days" },
      { id: "C", texto: "14 days" },
      { id: "D", texto: "30 days" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 56,
    categoria: 'GENERAL',
    pergunta: "Which of the following is considered a 'Temporary Substitute Auto' under a Personal Auto Policy?",
    opcoes: [
      { id: "A", texto: "A car the insured bought last month as a second vehicle" },
      { id: "B", texto: "A rental car used while the insured's covered auto is in the repair shop due to breakdown or accident" },
      { id: "C", texto: "A company car furnished for the insured's regular daily business use" },
      { id: "D", texto: "A motorcycle owned by the insured's spouse" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 57,
    categoria: 'GENERAL',
    pergunta: "Under Part D (Coverage for Damage to Your Auto), which of the following losses is covered under Other Than Collision (Comprehensive) rather than Collision?",
    opcoes: [
      { id: "A", texto: "Upset or rollover of the vehicle on an icy curve" },
      { id: "B", texto: "Hitting a concrete highway divider" },
      { id: "C", texto: "Hail damage, theft, glass breakage, or hitting an animal" },
      { id: "D", texto: "Rear-ending another car at a traffic light" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 58,
    categoria: 'GENERAL',
    pergunta: "Under Part D Transportation Expenses in a standard Personal Auto Policy, what is the standard limit for a rental car after a total theft of a covered auto?",
    opcoes: [
      { id: "A", texto: "$20 per day up to a maximum of $600 (after a 48-hour waiting period)" },
      { id: "B", texto: "$50 per day up to $1,500 immediately" },
      { id: "C", texto: "$100 per day with no cap" },
      { id: "D", texto: "Zero coverage unless Collision is purchased" },
    ],
    respostaCorreta: "A",
  },
  {
    id: 59,
    categoria: 'GENERAL',
    pergunta: "Which of the following is EXCLUDED under Part A (Liability) of a Personal Auto Policy?",
    opcoes: [
      { id: "A", texto: "Using a covered auto to commute to work" },
      { id: "B", texto: "Intentionally causing bodily injury or property damage" },
      { id: "C", texto: "Driving a friend's car with their permission" },
      { id: "D", texto: "Towing a utility trailer" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 60,
    categoria: 'GENERAL',
    pergunta: "What is the coverage territory of a standard Personal Auto Policy?",
    opcoes: [
      { id: "A", texto: "The United States, its territories and possessions, Puerto Rico, and Canada" },
      { id: "B", texto: "The United States, Canada, and Mexico" },
      { id: "C", texto: "Only the state where the vehicle is garaged" },
      { id: "D", texto: "Worldwide" },
    ],
    respostaCorreta: "A",
  },

  // --- SECTION 5: FLOOD (NFIP), PERSONAL UMBRELLA & INLAND MARINE (61 - 75) ---
  {
    id: 61,
    categoria: 'GENERAL',
    pergunta: "What is the standard waiting period before a new National Flood Insurance Program (NFIP) policy takes effect?",
    opcoes: [
      { id: "A", texto: "10 days" },
      { id: "B", texto: "15 days" },
      { id: "C", texto: "30 days" },
      { id: "D", texto: "60 days" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 62,
    categoria: 'GENERAL',
    pergunta: "When does the 30-day waiting period NOT apply to a National Flood Insurance Program (NFIP) policy?",
    opcoes: [
      { id: "A", texto: "When a hurricane watch has been issued for the coast" },
      { id: "B", texto: "When the initial purchase of flood insurance is made in connection with the making, increasing, extending, or renewing of a mortgage loan" },
      { id: "C", texto: "Whenever the applicant pays the full annual premium in cash" },
      { id: "D", texto: "For renters policies only" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 63,
    categoria: 'GENERAL',
    pergunta: "Under the National Flood Insurance Program (NFIP), how is a 'Flood' officially defined?",
    opcoes: [
      { id: "A", texto: "Any water leak from a burst pipe inside the basement" },
      { id: "B", texto: "A general and temporary condition of partial or complete inundation of two or more acres of normally dry land or two or more properties" },
      { id: "C", texto: "Rainwater entering through an open window" },
      { id: "D", texto: "Sump pump failure affecting a single home" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 64,
    categoria: 'GENERAL',
    pergunta: "What are the maximum regular program coverage limits under the National Flood Insurance Program (NFIP) for a single-family residential dwelling and contents?",
    opcoes: [
      { id: "A", texto: "$100,000 building / $50,000 contents" },
      { id: "B", texto: "$250,000 building / $100,000 contents" },
      { id: "C", texto: "$500,000 building / $250,000 contents" },
      { id: "D", texto: "$1,000,000 building / $500,000 contents" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 65,
    categoria: 'GENERAL',
    pergunta: "What are the Emergency Program coverage limits under the NFIP for a residential building and contents?",
    opcoes: [
      { id: "A", texto: "$35,000 building / $10,000 contents" },
      { id: "B", texto: "$100,000 building / $50,000 contents" },
      { id: "C", texto: "$250,000 building / $100,000 contents" },
      { id: "D", texto: "$50,000 building / $25,000 contents" },
    ],
    respostaCorreta: "A",
  },
  {
    id: 66,
    categoria: 'GENERAL',
    pergunta: "Which of the following items in a basement IS covered under an NFIP Flood policy?",
    opcoes: [
      { id: "A", texto: "Wall-to-wall carpeting and finished drywall" },
      { id: "B", texto: "Essential building machinery such as furnaces, water heaters, and circuit breaker boxes" },
      { id: "C", texto: "Sofas, electronics, and stored clothing" },
      { id: "D", texto: "Cash and valuable papers" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 67,
    categoria: 'GENERAL',
    pergunta: "What is the primary purpose of a Personal Umbrella Liability policy?",
    opcoes: [
      { id: "A", texto: "To cover physical damage to luxury cars and yachts" },
      { id: "B", texto: "To provide high-limit excess liability coverage above underlying Homeowners and Auto policies, plus broader protection for certain claims not covered underneath" },
      { id: "C", texto: "To replace health insurance for catastrophic illnesses" },
      { id: "D", texto: "To cover flood and earthquake losses to a home" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 68,
    categoria: 'GENERAL',
    pergunta: "What is a Self-Insured Retention (SIR) in a Personal Umbrella policy?",
    opcoes: [
      { id: "A", texto: "A discount for bundling Auto and Home" },
      { id: "B", texto: "The amount the insured must pay out of pocket when a claim is covered by the Umbrella policy (drop-down coverage) but excluded by underlying policies" },
      { id: "C", texto: "The maximum lifetime payout of the policy" },
      { id: "D", texto: "The commission retained by the producer" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 69,
    categoria: 'GENERAL',
    pergunta: "Which type of claim is typically covered by a Personal Umbrella policy even though it is excluded under standard Homeowners Section II Liability?",
    opcoes: [
      { id: "A", texto: "Intentional bodily injury committed by an adult insured" },
      { id: "B", texto: "Personal Injury offenses such as libel, slander, defamation of character, and false arrest" },
      { id: "C", texto: "Workers' Compensation claims" },
      { id: "D", texto: "Business pursuits liability" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 70,
    categoria: 'GENERAL',
    pergunta: "What happens if an insured fails to maintain the required underlying liability limits specified in their Personal Umbrella policy?",
    opcoes: [
      { id: "A", texto: "The Umbrella policy pays the entire loss from dollar one" },
      { id: "B", texto: "The insured is personally responsible for the gap between actual underlying coverage and the required minimum underlying limit" },
      { id: "C", texto: "The Umbrella policy automatically doubles its limit" },
      { id: "D", texto: "The insurer waives the underlying requirement" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 71,
    categoria: 'GENERAL',
    pergunta: "Which type of insurance is designed to cover movable, high-value personal property—such as cameras, musical instruments, fine arts, and jewelry—on a worldwide, open-perils basis?",
    opcoes: [
      { id: "A", texto: "Personal Articles Floater (Personal Inland Marine)" },
      { id: "B", texto: "DP-1 Basic Form" },
      { id: "C", texto: "NFIP Flood Policy" },
      { id: "D", texto: "Compulsory Auto Insurance" },
    ],
    respostaCorreta: "A",
  },
  {
    id: 72,
    categoria: 'GENERAL',
    pergunta: "Under a Personal Articles Floater, within how many days must an insured report newly acquired jewelry or fine art to receive automatic temporary coverage (typically up to 25% of the scheduled limit)?",
    opcoes: [
      { id: "A", texto: "10 days" },
      { id: "B", texto: "14 days" },
      { id: "C", texto: "30 days" },
      { id: "D", texto: "60 days" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 73,
    categoria: 'GENERAL',
    pergunta: "In a Watercraft package policy, what does 'Protection and Indemnity (P&I)' cover?",
    opcoes: [
      { id: "A", texto: "Physical damage to the boat's hull and motor" },
      { id: "B", texto: "Liability for bodily injury and property damage caused to others by the operation of the vessel" },
      { id: "C", texto: "Trailer theft while parked in a driveway" },
      { id: "D", texto: "Roadside towing on land" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 74,
    categoria: 'GENERAL',
    pergunta: "Which type of coverage is excluded under a Personal Articles Floater?",
    opcoes: [
      { id: "A", texto: "Mysterious disappearance" },
      { id: "B", texto: "Theft while traveling abroad" },
      { id: "C", texto: "Wear and tear, gradual deterioration, and inherent vice" },
      { id: "D", texto: "Accidental breakage" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 75,
    categoria: 'GENERAL',
    pergunta: "When an insured purchases a mobile home, which policy form or endorsement is used to insure both the mobile home structure and personal liability?",
    opcoes: [
      { id: "A", texto: "Mobilehome Endorsement (MH 04 77) attached to an HO-2 or HO-3 policy" },
      { id: "B", texto: "HO-4 Renters Form" },
      { id: "C", texto: "HO-6 Condominium Form" },
      { id: "D", texto: "DP-1 Basic Form only" },
    ],
    respostaCorreta: "A",
  },

  // --- SECTION 6: MASSACHUSETTS AUTO POLICY & STATE AUTO LAWS (76 - 93) ---
  {
    id: 76,
    categoria: 'MA_STATE',
    pergunta: "What are the mandatory minimum compulsory auto liability limits (25/50/30) in Massachusetts?",
    opcoes: [
      { id: "A", texto: "$20,000 per person / $40,000 per accident / $5,000 property damage" },
      { id: "B", texto: "$25,000 per person / $50,000 per accident / $30,000 property damage" },
      { id: "C", texto: "$25,000 per person / $50,000 per accident / $10,000 property damage" },
      { id: "D", texto: "$50,000 per person / $100,000 per accident / $30,000 property damage" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 77,
    categoria: 'MA_STATE',
    pergunta: "Which four parts make up the Compulsory Insurance section of the Massachusetts Auto Policy?",
    opcoes: [
      { id: "A", texto: "Part 1 (Bodily Injury to Others), Part 2 (PIP), Part 3 (Uninsured Auto), and Part 4 (Damage to Someone Else's Property)" },
      { id: "B", texto: "Part 1 (Bodily Injury), Part 5 (Optional BI), Part 7 (Collision), and Part 9 (Comprehensive)" },
      { id: "C", texto: "Part 2 (PIP), Part 6 (Medical Payments), Part 8 (Limited Collision), and Part 10 (Substitute Transportation)" },
      { id: "D", texto: "Part 1 (Bodily Injury), Part 4 (Property Damage), Part 7 (Collision), and Part 12 (Underinsured Motorist)" },
    ],
    respostaCorreta: "A",
  },
  {
    id: 78,
    categoria: 'MA_STATE',
    pergunta: "Where does Part 1 (Compulsory Bodily Injury to Others - $25,000/$50,000) of the Massachusetts Auto Policy apply?",
    opcoes: [
      { id: "A", texto: "Anywhere in the United States and Canada" },
      { id: "B", texto: "Only to accidents occurring within Massachusetts (and excludes guest occupants)" },
      { id: "C", texto: "Only on Massachusetts state highways" },
      { id: "D", texto: "Only for injuries to the named insured" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 79,
    categoria: 'MA_STATE',
    pergunta: "Under Part 2 (Personal Injury Protection - PIP) of the Massachusetts Auto Policy, what is the maximum benefit payable per person per accident?",
    opcoes: [
      { id: "A", texto: "$2,000" },
      { id: "B", texto: "$5,000" },
      { id: "C", texto: "$8,000" },
      { id: "D", texto: "$25,000" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 80,
    categoria: 'MA_STATE',
    pergunta: "Under Massachusetts Part 2 (PIP), what percentage of lost wages is reimbursed to an injured person?",
    opcoes: [
      { id: "A", texto: "50% of lost wages" },
      { id: "B", texto: "75% of lost wages" },
      { id: "C", texto: "80% of lost wages" },
      { id: "D", texto: "100% of lost wages" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 81,
    categoria: 'MA_STATE',
    pergunta: "In Massachusetts, what is the medical expense tort threshold required before an injured victim may sue an at-fault driver for pain and suffering?",
    opcoes: [
      { id: "A", texto: "$500" },
      { id: "B", texto: "$1,000" },
      { id: "C", texto: "$2,000 (unless injury results in death, fracture, permanent disfigurement, or loss of sight/hearing/member)" },
      { id: "D", texto: "$8,000" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 82,
    categoria: 'MA_STATE',
    pergunta: "How does Part 2 (PIP) coordinate with private health insurance in Massachusetts?",
    opcoes: [
      { id: "A", texto: "PIP pays all medical bills up to $8,000 regardless of health insurance" },
      { id: "B", texto: "PIP pays the first $2,000 of medical expenses, after which bills are submitted to the injured person's health insurance; PIP covers bills not paid by health insurance up to $8,000" },
      { id: "C", texto: "Health insurance always pays first from dollar one" },
      { id: "D", texto: "PIP only covers lost wages and never pays medical bills" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 83,
    categoria: 'MA_STATE',
    pergunta: "Under the Massachusetts Auto Policy, what is the minimum required limit for Part 3 (Bodily Injury Caused by an Uninsured Auto)?",
    opcoes: [
      { id: "A", texto: "$20,000 per person / $40,000 per accident" },
      { id: "B", texto: "$25,000 per person / $50,000 per accident" },
      { id: "C", texto: "$30,000 per person / $60,000 per accident" },
      { id: "D", texto: "$50,000 per person / $100,000 per accident" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 84,
    categoria: 'MA_STATE',
    pergunta: "Why is purchasing Optional Part 5 (Optional Bodily Injury to Others) essential for Massachusetts drivers?",
    opcoes: [
      { id: "A", texto: "It is required to register a car at the RMV" },
      { id: "B", texto: "It extends bodily injury liability coverage to guest occupants inside the insured's vehicle and covers accidents occurring outside Massachusetts (in the U.S. and Canada)" },
      { id: "C", texto: "It pays for damage to the insured's own bumper" },
      { id: "D", texto: "It replaces PIP coverage" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 85,
    categoria: 'MA_STATE',
    pergunta: "What is the key difference between Optional Part 7 (Collision) and Optional Part 8 (Limited Collision) under the Massachusetts Auto Policy?",
    opcoes: [
      { id: "A", texto: "Limited Collision covers only collisions with wild animals" },
      { id: "B", texto: "Limited Collision pays for damage to the insured's auto only if the insured is less than 50% at fault and the other driver is identified" },
      { id: "C", texto: "Collision applies only outside Massachusetts" },
      { id: "D", texto: "Limited Collision never carries a deductible" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 86,
    categoria: 'MA_STATE',
    pergunta: "In Massachusetts, if a driver hits a deer on Route 3, or their windshield is cracked by a flying stone, which coverage part pays for the repair?",
    opcoes: [
      { id: "A", texto: "Part 4 – Damage to Someone Else's Property" },
      { id: "B", texto: "Part 7 – Collision" },
      { id: "C", texto: "Part 8 – Limited Collision" },
      { id: "D", texto: "Part 9 – Comprehensive (and glass repair/replacement is covered with zero deductible unless a deductible is specifically chosen)" },
    ],
    respostaCorreta: "D",
  },
  {
    id: 87,
    categoria: 'MA_STATE',
    pergunta: "When adding Collision or Comprehensive coverage to a used private passenger vehicle in Massachusetts, for how many calendar days may the insurer defer the mandatory pre-insurance inspection?",
    opcoes: [
      { id: "A", texto: "5 calendar days" },
      { id: "B", texto: "7 calendar days" },
      { id: "C", texto: "10 calendar days (excluding Sundays and legal holidays)" },
      { id: "D", texto: "30 calendar days" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 88,
    categoria: 'MA_STATE',
    pergunta: "Under the Massachusetts Safe Driver Insurance Plan (SDIP), what is the policy experience review period and how long does a surchargeable incident remain surchargeable?",
    opcoes: [
      { id: "A", texto: "3-year review / 3-year surcharge" },
      { id: "B", texto: "6-year experience review / 5-year surcharge period" },
      { id: "C", texto: "7-year review / 6-year surcharge" },
      { id: "D", texto: "10-year review / 7-year surcharge" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 89,
    categoria: 'MA_STATE',
    pergunta: "In Massachusetts, what is the purpose of the Massachusetts Automobile Insurance Plan (MAIP)?",
    opcoes: [
      { id: "A", texto: "To provide compulsory auto insurance for high-risk drivers unable to obtain coverage in the voluntary market" },
      { id: "B", texto: "To subsidize auto loans for first-time buyers" },
      { id: "C", texto: "To pay claims caused by out-of-state uninsured drivers" },
      { id: "D", texto: "To license auto glass repair shops" },
    ],
    respostaCorreta: "A",
  },
  {
    id: 90,
    categoria: 'MA_STATE',
    pergunta: "How many days of automatic coverage does a newly acquired replacement vehicle receive under a Massachusetts Auto Policy?",
    opcoes: [
      { id: "A", texto: "4 days" },
      { id: "B", texto: "7 days" },
      { id: "C", texto: "14 days (same coverages as the vehicle it replaced, provided the insurer is notified within 14 days)" },
      { id: "D", texto: "30 days" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 91,
    categoria: 'MA_STATE',
    pergunta: "Under Massachusetts law, what is the minimum advance written notice an insurer must send to the policyholder and the RMV before cancelling a compulsory auto policy for nonpayment of premium?",
    opcoes: [
      { id: "A", texto: "10 days" },
      { id: "B", texto: "15 days" },
      { id: "C", texto: "20 days" },
      { id: "D", texto: "45 days" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 92,
    categoria: 'MA_STATE',
    pergunta: "In Massachusetts, which coverage part pays for bodily injury when the at-fault driver carries liability limits lower than the insured's Part 12 limits?",
    opcoes: [
      { id: "A", texto: "Part 3 – Uninsured Auto" },
      { id: "B", texto: "Part 6 – Medical Payments" },
      { id: "C", texto: "Part 12 – Bodily Injury Caused by an Underinsured Auto" },
      { id: "D", texto: "Part 10 – Substitute Transportation" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 93,
    categoria: 'MA_STATE',
    pergunta: "Which residual market facility provides basic property insurance in Massachusetts (including coastal and urban homes) for owners declined in the voluntary market?",
    opcoes: [
      { id: "A", texto: "MAIP" },
      { id: "B", texto: "Massachusetts FAIR Plan (MPIUA)" },
      { id: "C", texto: "NFIP" },
      { id: "D", texto: "Insolvency Fund" },
    ],
    respostaCorreta: "B",
  },

  // --- SECTION 7: MASSACHUSETTS INSURANCE LAWS & REGULATIONS (94 - 105) ---
  {
    id: 94,
    categoria: 'MA_STATE',
    pergunta: "What is the official composition of the Massachusetts Personal Lines Producer exam administered by Pearson VUE?",
    opcoes: [
      { id: "A", texto: "80 scored questions (50 general + 30 state law)" },
      { id: "B", texto: "105 scored questions (75 general + 30 Massachusetts law), with a passing scaled score of 70" },
      { id: "C", texto: "150 scored questions (100 general + 50 state law)" },
      { id: "D", texto: "60 scored questions on auto insurance only" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 95,
    categoria: 'MA_STATE',
    pergunta: "How often must the Massachusetts Commissioner of Insurance examine the financial condition of every domestic insurer licensed in the Commonwealth?",
    opcoes: [
      { id: "A", texto: "Every year" },
      { id: "B", texto: "At least once every 3 years" },
      { id: "C", texto: "At least once every 5 years" },
      { id: "D", texto: "Only when a consumer complaint is filed" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 96,
    categoria: 'MA_STATE',
    pergunta: "After passing the Massachusetts Personal Lines licensing exam, within how many months must an applicant apply for a license before having to retake the exam?",
    opcoes: [
      { id: "A", texto: "6 months" },
      { id: "B", texto: "12 months" },
      { id: "C", texto: "24 months" },
      { id: "D", texto: "36 months" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 97,
    categoria: 'MA_STATE',
    pergunta: "Which of the following is TRUE regarding pre-licensing education for a Massachusetts Personal Lines producer license?",
    opcoes: [
      { id: "A", texto: "A 40-hour classroom course is mandatory by statute" },
      { id: "B", texto: "Massachusetts law does not require mandatory pre-licensing education before taking the licensing exam" },
      { id: "C", texto: "A 6-month apprenticeship is required" },
      { id: "D", texto: "Only licensed attorneys are exempt from pre-licensing classes" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 98,
    categoria: 'MA_STATE',
    pergunta: "How many Continuing Education (CE) hours must a resident Massachusetts Personal Lines producer complete during the first 36-month period and subsequent 3-year renewal cycles?",
    opcoes: [
      { id: "A", texto: "24 hours in the first cycle and 24 hours thereafter" },
      { id: "B", texto: "60 hours in the first 36-month period and 45 hours every subsequent 3-year cycle" },
      { id: "C", texto: "45 hours in the first cycle and 60 hours thereafter" },
      { id: "D", texto: "30 hours every 2 years" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 99,
    categoria: 'MA_STATE',
    pergunta: "Within the required Continuing Education (CE) hours in Massachusetts, which specific courses are mandatory for Personal Lines producers?",
    opcoes: [
      { id: "A", texto: "3 hours of Ethics per cycle and a one-time 3-hour Flood Insurance (NFIP) course" },
      { id: "B", texto: "10 hours of Tax Law annually" },
      { id: "C", texto: "8 hours of Health Insurance per cycle" },
      { id: "D", texto: "No specific courses are mandated" },
    ],
    respostaCorreta: "A",
  },
  {
    id: 100,
    categoria: 'MA_STATE',
    pergunta: "Within how many days must an insurer file a notice of appointment with the Massachusetts Division of Insurance after executing an agency contract or receiving the first insurance application from a producer?",
    opcoes: [
      { id: "A", texto: "5 days" },
      { id: "B", texto: "15 days" },
      { id: "C", texto: "30 days" },
      { id: "D", texto: "60 days" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 101,
    categoria: 'MA_STATE',
    pergunta: "Within how many days must a licensed insurance producer notify the Massachusetts Commissioner of Insurance of a change in legal name or residential/business address?",
    opcoes: [
      { id: "A", texto: "10 days" },
      { id: "B", texto: "15 days" },
      { id: "C", texto: "30 days" },
      { id: "D", texto: "60 days" },
    ],
    respostaCorreta: "C",
  },
  {
    id: 102,
    categoria: 'MA_STATE',
    pergunta: "Under Massachusetts General Laws Chapter 176D, offering a client a cash gift, kickback, or portion of a commission not specified in the policy as an inducement to buy insurance is known as:",
    opcoes: [
      { id: "A", texto: "Twisting" },
      { id: "B", texto: "Rebating" },
      { id: "C", texto: "Defamation" },
      { id: "D", texto: "Coercion" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 103,
    categoria: 'MA_STATE',
    pergunta: "Making false or misleading comparisons to persuade a policyholder to lapse or cancel an existing policy and replace it with another insurer is an illegal practice called:",
    opcoes: [
      { id: "A", texto: "Rebating" },
      { id: "B", texto: "Twisting" },
      { id: "C", texto: "Boycott" },
      { id: "D", texto: "Subrogation" },
    ],
    respostaCorreta: "B",
  },
  {
    id: 104,
    categoria: 'MA_STATE',
    pergunta: "A mortgage lender requires a borrower to purchase homeowners insurance exclusively through a specific insurer as a condition of granting a mortgage loan. Which unfair trade practice is occurring?",
    opcoes: [
      { id: "A", texto: "Coercion" },
      { id: "B", texto: "Rebating" },
      { id: "C", texto: "Churning" },
      { id: "D", texto: "Defamation" },
    ],
    respostaCorreta: "A",
  },
  {
    id: 105,
    categoria: 'MA_STATE',
    pergunta: "What is the purpose of the Massachusetts Insurers Insolvency Fund?",
    opcoes: [
      { id: "A", texto: "To pay covered claims of licensed (admitted) property and casualty insurers that become insolvent" },
      { id: "B", texto: "To guarantee claims of unauthorized surplus lines insurers" },
      { id: "C", texto: "To provide low-interest loans to new insurance agencies" },
      { id: "D", texto: "To pay deductibles for uninsured motorists" },
    ],
    respostaCorreta: "A",
  },
];

// ============================================================================
// MAIN APPLICATION COMPONENT (ENGLISH ONLY - SAME LAYOUT)
// ============================================================================
export default function App() {
  const [abaAtiva, setAbaAtiva] = useState<'home' | 'search'>('home');
  const [telaQuiz, setTelaQuiz] = useState<'menu' | 'quiz' | 'resultado'>('menu');
  const [modoQuiz, setModoQuiz] = useState<'quick' | 'full'>('quick');
  const [categoriaAtual, setCategoriaAtual] = useState<'ALL' | 'MA_STATE' | 'GENERAL'>('ALL');

  const [questoesAtuais, setQuestoesAtuais] = useState<Pergunta[]>([]);
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [opcaoSelecionada, setOpcaoSelecionada] = useState<string | null>(null);
  const [acertos, setAcertos] = useState(0);
  const [busca, setBusca] = useState('');

  const totalMA = useMemo(
    () => bancoEN.filter((q) => q.categoria === 'MA_STATE').length,
    []
  );
  const totalGeneral = useMemo(
    () => bancoEN.filter((q) => q.categoria === 'GENERAL').length,
    []
  );

  const embaralhar = (lista: Pergunta[]) => {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  };

  const iniciarQuiz = (categoria: 'ALL' | 'MA_STATE' | 'GENERAL') => {
    const filtradas =
      categoria === 'ALL'
        ? bancoEN
        : bancoEN.filter((q) => q.categoria === categoria);

    const sorteadas = embaralhar(filtradas);
    const selecionadas = modoQuiz === 'quick' ? sorteadas.slice(0, 15) : sorteadas;

    setCategoriaAtual(categoria);
    setQuestoesAtuais(selecionadas);
    setIndiceAtual(0);
    setOpcaoSelecionada(null);
    setAcertos(0);
    setTelaQuiz('quiz');
  };

  const responder = (idOpcao: string) => {
    if (opcaoSelecionada !== null) return;
    setOpcaoSelecionada(idOpcao);
    if (idOpcao === questoesAtuais[indiceAtual].respostaCorreta) {
      setAcertos((prev) => prev + 1);
    }
  };

  const proximaQuestao = () => {
    if (indiceAtual + 1 < questoesAtuais.length) {
      setIndiceAtual((prev) => prev + 1);
      setOpcaoSelecionada(null);
    } else {
      setTelaQuiz('resultado');
    }
  };

  const todasQuestoesBusca = useMemo(() => {
    if (!busca.trim()) return bancoEN;
    const termo = busca.toLowerCase();
    return bancoEN.filter(
      (q) =>
        q.pergunta.toLowerCase().includes(termo) ||
        q.opcoes.some((o) => o.texto.toLowerCase().includes(termo))
    );
  }, [busca]);

  const percentualFinal =
    questoesAtuais.length > 0 ? Math.round((acertos / questoesAtuais.length) * 100) : 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {abaAtiva === 'home' && telaQuiz === 'menu' && (
          <ScrollView contentContainerStyle={styles.menuScroll}>
            <View style={styles.menuCard}>
              <Text style={styles.globeEmoji}>🌎</Text>
              <Text style={styles.title}>Select Practice Mode</Text>
              <Text style={styles.subtitle}>Choose your study section below</Text>
              <Text style={styles.examSubtitle}>
                Massachusetts Personal Lines Insurance Exam Prep
              </Text>

              {/* Toggle 15 Questions (Quick) / Full Bank (All) */}
              <View style={styles.toggleContainer}>
                <TouchableOpacity
                  style={[styles.toggleBtn, modoQuiz === 'quick' && styles.toggleBtnActive]}
                  onPress={() => setModoQuiz('quick')}
                >
                  <Text
                    style={[
                      styles.toggleText,
                      modoQuiz === 'quick' && styles.toggleTextActive,
                    ]}
                  >
                    15 Questions (Quick)
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.toggleBtn, modoQuiz === 'full' && styles.toggleBtnActive]}
                  onPress={() => setModoQuiz('full')}
                >
                  <Text
                    style={[
                      styles.toggleText,
                      modoQuiz === 'full' && styles.toggleTextActive,
                    ]}
                  >
                    Full Bank (All)
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Study Section Buttons */}
              <TouchableOpacity
                style={styles.langButton}
                onPress={() => iniciarQuiz('ALL')}
              >
                <Text style={styles.langButtonText}>
                  FULL EXAM SIMULATION ({bancoEN.length} Questions)
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.langButton}
                onPress={() => iniciarQuiz('MA_STATE')}
              >
                <Text style={styles.langButtonText}>
                  MA AUTO & STATE LAWS ({totalMA} Questions)
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.langButton}
                onPress={() => iniciarQuiz('GENERAL')}
              >
                <Text style={styles.langButtonText}>
                  HOME, DWELLING & UMBRELLA ({totalGeneral} Questions)
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.footerInfo}>
              <Text style={styles.footerText}>
                Independent study tool for the Massachusetts Personal Lines Producer Exam (Auto,
                Homeowners, Dwelling, Flood & Umbrella). Not affiliated with MA DOI or Pearson VUE.
              </Text>
              <Text style={[styles.footerText, { marginTop: 6 }]}>
                Updated for Massachusetts 2025/2026 compulsory auto limits (25/50/30) and state
                licensing regulations. Passing score on the official exam: 70.
              </Text>
            </View>
          </ScrollView>
        )}

        {abaAtiva === 'home' && telaQuiz === 'quiz' && questoesAtuais.length > 0 && (
          <ScrollView contentContainerStyle={styles.quizScroll}>
            <View style={styles.quizHeader}>
              <TouchableOpacity onPress={() => setTelaQuiz('menu')}>
                <Text style={styles.backText}>← Exit</Text>
              </TouchableOpacity>
              <Text style={styles.counterText}>
                {indiceAtual + 1} / {questoesAtuais.length}
              </Text>
              <Text style={styles.scoreBadge}>Score: {acertos}</Text>
            </View>

            <View style={styles.questionCard}>
              <Text style={styles.categoryTag}>
                {questoesAtuais[indiceAtual].categoria === 'MA_STATE'
                  ? 'MASSACHUSETTS STATE LAW & MA AUTO'
                  : 'GENERAL PERSONAL LINES'}
              </Text>

              <Text style={styles.questionText}>
                {questoesAtuais[indiceAtual].pergunta}
              </Text>

              {questoesAtuais[indiceAtual].opcoes.map((opcao) => {
                const isSelected = opcaoSelecionada === opcao.id;
                const isCorrect = opcao.id === questoesAtuais[indiceAtual].respostaCorreta;

                let btnStyle = styles.optionButton;
                if (opcaoSelecionada !== null) {
                  if (isCorrect) btnStyle = { ...styles.optionButton, ...styles.optionCorrect };
                  else if (isSelected)
                    btnStyle = { ...styles.optionButton, ...styles.optionWrong };
                }

                return (
                  <TouchableOpacity
                    key={opcao.id}
                    style={btnStyle}
                    onPress={() => responder(opcao.id)}
                  >
                    <Text style={styles.optionId}>{opcao.id})</Text>
                    <Text style={styles.optionText}>{opcao.texto}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {opcaoSelecionada !== null && (
              <TouchableOpacity style={styles.nextButton} onPress={proximaQuestao}>
                <Text style={styles.nextButtonText}>
                  {indiceAtual + 1 < questoesAtuais.length ? 'Next Question →' : 'View Results'}
                </Text>
              </TouchableOpacity>
            )}
          </ScrollView>
        )}

        {abaAtiva === 'home' && telaQuiz === 'resultado' && (
          <View style={styles.resultContainer}>
            <View style={styles.menuCard}>
              <Text style={styles.title}>Exam Results</Text>
              <Text
                style={[
                  styles.resultPercent,
                  { color: percentualFinal >= 70 ? '#16A34A' : '#DC2626' },
                ]}
              >
                {percentualFinal}%
              </Text>
              <Text style={styles.subtitle}>
                You answered {acertos} out of {questoesAtuais.length} correctly (MA DOI Passing
                Score: 70%)
              </Text>

              <TouchableOpacity
                style={[styles.langButton, { marginTop: 18 }]}
                onPress={() => iniciarQuiz(categoriaAtual)}
              >
                <Text style={styles.langButtonText}>Retake Quiz</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.langButton, { backgroundColor: '#475569' }]}
                onPress={() => setTelaQuiz('menu')}
              >
                <Text style={styles.langButtonText}>Back to Menu</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {abaAtiva === 'search' && (
          <ScrollView contentContainerStyle={styles.quizScroll}>
            <Text style={styles.title}>Study Question Bank ({bancoEN.length})</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search question or keyword (e.g. PIP, HO-3, 25/50/30, NFIP)..."
              value={busca}
              onChangeText={setBusca}
            />
            {todasQuestoesBusca.map((item) => {
              const correta = item.opcoes.find((o) => o.id === item.respostaCorreta);
              return (
                <View key={item.id} style={styles.studyCard}>
                  <Text style={styles.studyQuestion}>
                    #{item.id} — {item.pergunta}
                  </Text>
                  <Text style={styles.studyAnswer}>
                    ✓ {item.respostaCorreta}) {correta?.texto}
                  </Text>
                </View>
              );
            })}
          </ScrollView>
        )}

        {/* Bottom Navigation Bar (Home / Search) */}
        <View style={styles.bottomNav}>
          <TouchableOpacity
            style={styles.navItem}
            onPress={() => {
              setAbaAtiva('home');
              setTelaQuiz('menu');
            }}
          >
            <Ionicons
              name="home"
              size={22}
              color={abaAtiva === 'home' ? '#1D63DC' : '#64748B'}
            />
            <Text style={[styles.navText, abaAtiva === 'home' && styles.navTextActive]}>
              Home
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => setAbaAtiva('search')}
          >
            <Ionicons
              name="search"
              size={22}
              color={abaAtiva === 'search' ? '#1D63DC' : '#64748B'}
            />
            <Text style={[styles.navText, abaAtiva === 'search' && styles.navTextActive]}>
              Search
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  menuScroll: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  menuCard: {
    width: '100%',
    maxWidth: 520,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 28,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  globeEmoji: {
    fontSize: 44,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 4,
  },
  examSubtitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1D63DC',
    textAlign: 'center',
    marginBottom: 20,
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    borderRadius: 10,
    padding: 4,
    width: '100%',
    marginBottom: 20,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  toggleBtnActive: {
    backgroundColor: '#FFFFFF',
  },
  toggleText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
  },
  toggleTextActive: {
    color: '#0F172A',
  },
  langButton: {
    width: '100%',
    backgroundColor: '#1D63DC',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
  },
  langButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  footerInfo: {
    width: '100%',
    maxWidth: 520,
    marginTop: 18,
    paddingHorizontal: 10,
  },
  footerText: {
    fontSize: 11,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 16,
  },
  quizScroll: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 20,
  },
  quizHeader: {
    width: '100%',
    maxWidth: 640,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  backText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1D63DC',
  },
  counterText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  scoreBadge: {
    fontSize: 14,
    fontWeight: '600',
    color: '#16A34A',
  },
  questionCard: {
    width: '100%',
    maxWidth: 640,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 22,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  categoryTag: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1D63DC',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  questionText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#0F172A',
    lineHeight: 24,
    marginBottom: 18,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  optionCorrect: {
    backgroundColor: '#DCFCE7',
    borderColor: '#16A34A',
  },
  optionWrong: {
    backgroundColor: '#FEE2E2',
    borderColor: '#DC2626',
  },
  optionId: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
    marginRight: 8,
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    color: '#1E293B',
    lineHeight: 21,
  },
  nextButton: {
    width: '100%',
    maxWidth: 640,
    backgroundColor: '#1D63DC',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 14,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  resultContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  resultPercent: {
    fontSize: 48,
    fontWeight: '800',
    marginVertical: 12,
  },
  searchInput: {
    width: '100%',
    maxWidth: 640,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    marginVertical: 14,
  },
  studyCard: {
    width: '100%',
    maxWidth: 640,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  studyQuestion: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
    marginBottom: 8,
  },
  studyAnswer: {
    fontSize: 14,
    fontWeight: '700',
    color: '#16A34A',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingVertical: 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navText: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  navTextActive: {
    color: '#1D63DC',
    fontWeight: '700',
  },
});
