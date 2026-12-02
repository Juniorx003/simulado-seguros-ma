import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface Opcao {
  id: string;
  texto: string;
}

interface Pergunta {
  id: number;
  pergunta: string;
  opcoes: Opcao[];
  respostaCorreta: string;
}

interface ErroRegistro {
  p: Pergunta;
  idxExibicao: number;
  m: string | null;
}

const bancoEN: Pergunta[] = [
  {
    "id": 1,
    "pergunta": "Effective July 1, 2025, what are the minimum compulsory Bodily Injury to Others (Part 1) limits in Massachusetts?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "$20,000 per person / $40,000 per accident"
      },
      {
        "id": "B",
        "texto": "$15,000 per person / $30,000 per accident"
      },
      {
        "id": "C",
        "texto": "$25,000 per person / $50,000 per accident"
      },
      {
        "id": "D",
        "texto": "$50,000 per person / $100,000 per accident"
      }
    ]
  },
  {
    "id": 2,
    "pergunta": "What is the minimum compulsory limit for Damage to Someone Else's Property (Part 4) in Massachusetts for policies issued or renewed on or after July 1, 2025?",
    "respostaCorreta": "D",
    "opcoes": [
      {
        "id": "A",
        "texto": "$5,000 per accident"
      },
      {
        "id": "B",
        "texto": "$10,000 per accident"
      },
      {
        "id": "C",
        "texto": "$25,000 per accident"
      },
      {
        "id": "D",
        "texto": "$30,000 per accident"
      }
    ]
  },
  {
    "id": 3,
    "pergunta": "What is the compulsory limit for Personal Injury Protection (PIP - Part 2) per person per accident in Massachusetts?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "$5,000 per person"
      },
      {
        "id": "B",
        "texto": "$8,000 per person"
      },
      {
        "id": "C",
        "texto": "$10,000 per person"
      },
      {
        "id": "D",
        "texto": "$25,000 per person"
      }
    ]
  },
  {
    "id": 4,
    "pergunta": "What percentage of lost wages does Massachusetts Personal Injury Protection (PIP) reimburse up to the $8,000 limit?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "50% of lost wages"
      },
      {
        "id": "B",
        "texto": "60% of lost wages"
      },
      {
        "id": "C",
        "texto": "75% of lost wages"
      },
      {
        "id": "D",
        "texto": "100% of lost wages"
      }
    ]
  },
  {
    "id": 5,
    "pergunta": "Which four coverages make up the Compulsory Insurance section (Parts 1–4) of a standard Massachusetts Auto Policy?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "Bodily Injury to Others, PIP, Bodily Injury Caused by an Uninsured Auto, and Damage to Someone Else's Property"
      },
      {
        "id": "B",
        "texto": "Bodily Injury to Others, Collision, Comprehensive, and Towing & Labor"
      },
      {
        "id": "C",
        "texto": "PIP, Medical Payments, Underinsured Motorist, and Property Damage"
      },
      {
        "id": "D",
        "texto": "Optional Bodily Injury, Collision, Limited Collision, and Uninsured Motorist"
      }
    ]
  },
  {
    "id": 6,
    "pergunta": "What are the minimum compulsory limits for Bodily Injury Caused by an Uninsured Auto (Part 3) in Massachusetts?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "$20,000 per person / $40,000 per accident"
      },
      {
        "id": "B",
        "texto": "$25,000 per person / $50,000 per accident"
      },
      {
        "id": "C",
        "texto": "$30,000 per person / $60,000 per accident"
      },
      {
        "id": "D",
        "texto": "It is not a compulsory coverage in Massachusetts"
      }
    ]
  },
  {
    "id": 7,
    "pergunta": "In Massachusetts, is Bodily Injury Caused by an Underinsured Auto (Part 12) compulsory or optional?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Compulsory at $25,000/$50,000"
      },
      {
        "id": "B",
        "texto": "Optional (must be elected by the policyholder)"
      },
      {
        "id": "C",
        "texto": "Compulsory only for commercial vehicles"
      },
      {
        "id": "D",
        "texto": "Included automatically under Part 2 (PIP)"
      }
    ]
  },
  {
    "id": 8,
    "pergunta": "Under Massachusetts No-Fault law, an injured person cannot sue an at-fault driver for pain and suffering unless medical expenses exceed what dollar threshold (or a statutory exception applies)?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "$500"
      },
      {
        "id": "B",
        "texto": "$1,000"
      },
      {
        "id": "C",
        "texto": "$2,000"
      },
      {
        "id": "D",
        "texto": "$8,000"
      }
    ]
  },
  {
    "id": 9,
    "pergunta": "Which of the following injuries allows a claimant in Massachusetts to sue for pain and suffering even if medical bills are under $2,000?",
    "respostaCorreta": "D",
    "opcoes": [
      {
        "id": "A",
        "texto": "Minor whiplash with 2 weeks of physical therapy"
      },
      {
        "id": "B",
        "texto": "Temporary bruising on the arm"
      },
      {
        "id": "C",
        "texto": "Mild sprained ankle"
      },
      {
        "id": "D",
        "texto": "A bone fracture, permanent serious disfigurement, or loss of a body member"
      }
    ]
  },
  {
    "id": 10,
    "pergunta": "Under Massachusetts modified comparative negligence rules, at what percentage of fault is a claimant completely barred from recovering damages from the other party?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "1% or more at fault"
      },
      {
        "id": "B",
        "texto": "50% or more at fault"
      },
      {
        "id": "C",
        "texto": "51% or more at fault (more than 50%)"
      },
      {
        "id": "D",
        "texto": "75% or more at fault"
      }
    ]
  },
  {
    "id": 11,
    "pergunta": "Does Compulsory Bodily Injury to Others (Part 1) cover injuries to guests riding inside your own car, or accidents occurring outside Massachusetts?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "No; Part 1 excludes guest occupants in your car and applies only to accidents within Massachusetts"
      },
      {
        "id": "B",
        "texto": "Yes; Part 1 covers all passengers and applies anywhere in the United States and Canada"
      },
      {
        "id": "C",
        "texto": "It covers guests in Massachusetts, but excludes pedestrians"
      },
      {
        "id": "D",
        "texto": "It covers out-of-state accidents, but excludes guest occupants"
      }
    ]
  },
  {
    "id": 12,
    "pergunta": "Which optional coverage on a Massachusetts Auto Policy extends bodily injury liability protection to guest occupants in your vehicle and to accidents occurring anywhere in the U.S. or Canada?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Part 2 – Personal Injury Protection"
      },
      {
        "id": "B",
        "texto": "Part 5 – Optional Bodily Injury to Others"
      },
      {
        "id": "C",
        "texto": "Part 6 – Medical Payments"
      },
      {
        "id": "D",
        "texto": "Part 9 – Comprehensive"
      }
    ]
  },
  {
    "id": 13,
    "pergunta": "Which four coverages on a Massachusetts private passenger auto policy are subject to Safe Driver Insurance Plan (SDIP) surcharge or credit adjustments?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Parts 1, 3, 5, and 9"
      },
      {
        "id": "B",
        "texto": "Part 1 (Bodily Injury), Part 2 (PIP), Part 4 (Property Damage), and Part 7 (Collision)"
      },
      {
        "id": "C",
        "texto": "Part 7 (Collision), Part 8 (Limited Collision), Part 9 (Comprehensive), and Part 11 (Towing)"
      },
      {
        "id": "D",
        "texto": "All 12 parts of the Massachusetts Auto Policy"
      }
    ]
  },
  {
    "id": 14,
    "pergunta": "Under the Massachusetts Safe Driver Insurance Plan (SDIP), how many surcharge points are assigned for a Minor Traffic Law Violation?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "2 points"
      },
      {
        "id": "B",
        "texto": "3 points"
      },
      {
        "id": "C",
        "texto": "4 points"
      },
      {
        "id": "D",
        "texto": "5 points"
      }
    ]
  },
  {
    "id": 15,
    "pergunta": "Under the Massachusetts SDIP, how many surcharge points are assigned for a Minor At-Fault Accident?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "2 points"
      },
      {
        "id": "B",
        "texto": "3 points"
      },
      {
        "id": "C",
        "texto": "4 points"
      },
      {
        "id": "D",
        "texto": "5 points"
      }
    ]
  },
  {
    "id": 16,
    "pergunta": "Under the Massachusetts SDIP, how many surcharge points are assigned for a Major At-Fault Accident?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "2 points"
      },
      {
        "id": "B",
        "texto": "3 points"
      },
      {
        "id": "C",
        "texto": "4 points"
      },
      {
        "id": "D",
        "texto": "5 points"
      }
    ]
  },
  {
    "id": 17,
    "pergunta": "Under the Massachusetts SDIP, how many surcharge points are assigned for a Major Traffic Law Violation (such as OUI or driving with a suspended license)?",
    "respostaCorreta": "D",
    "opcoes": [
      {
        "id": "A",
        "texto": "2 points"
      },
      {
        "id": "B",
        "texto": "3 points"
      },
      {
        "id": "C",
        "texto": "4 points"
      },
      {
        "id": "D",
        "texto": "5 points"
      }
    ]
  },
  {
    "id": 18,
    "pergunta": "To qualify for the SDIP 'Excellent Driver Discount Plus' (Code 99), an operator must have at least how many years of driving experience with zero surchargeable incidents?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "3 years"
      },
      {
        "id": "B",
        "texto": "5 years"
      },
      {
        "id": "C",
        "texto": "6 years"
      },
      {
        "id": "D",
        "texto": "10 years"
      }
    ]
  },
  {
    "id": 19,
    "pergunta": "Under the SDIP 'Clean in 3' provision, an operator's surcharge points are reduced by 1 point per incident if they have 3 or fewer incidents in 5 years, at least 3 years of driving experience, and the most recent surcharge date is at least:",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "1 year before the policy effective date"
      },
      {
        "id": "B",
        "texto": "3 years before the policy effective date"
      },
      {
        "id": "C",
        "texto": "5 years before the policy effective date"
      },
      {
        "id": "D",
        "texto": "6 years before the policy effective date"
      }
    ]
  },
  {
    "id": 20,
    "pergunta": "When does Optional Limited Collision (Part 8) in Massachusetts pay for collision damage to the insured vehicle?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "Regardless of who caused the accident"
      },
      {
        "id": "B",
        "texto": "Only when the vehicle is parked and unoccupied"
      },
      {
        "id": "C",
        "texto": "Only when the insured operator is 50% or less at fault in specific listed situations (such as an identified at-fault driver or rear-end collision)"
      },
      {
        "id": "D",
        "texto": "Only when damage is caused by theft, fire, or vandalism"
      }
    ]
  },
  {
    "id": 21,
    "pergunta": "Which coverage on a Massachusetts Auto Policy pays for damage to your vehicle caused by theft, fire, vandalism, glass breakage, flood, or hitting an animal?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "Part 4 – Damage to Someone Else's Property"
      },
      {
        "id": "B",
        "texto": "Part 7 – Collision"
      },
      {
        "id": "C",
        "texto": "Part 9 – Comprehensive"
      },
      {
        "id": "D",
        "texto": "Part 10 – Substitute Transportation"
      }
    ]
  },
  {
    "id": 22,
    "pergunta": "In Massachusetts, if you carry Comprehensive coverage (Part 9), how does the deductible apply to windshield or glass breakage claims?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "The full $500 deductible always applies"
      },
      {
        "id": "B",
        "texto": "Glass breakage is covered with no deductible unless the policyholder specifically elected a $100 glass deductible"
      },
      {
        "id": "C",
        "texto": "Glass is never covered under Comprehensive"
      },
      {
        "id": "D",
        "texto": "Only 50% of the glass replacement is covered"
      }
    ]
  },
  {
    "id": 23,
    "pergunta": "Which optional coverage reimburses you for renting a car or using public transit while your insured vehicle is being repaired due to a covered Collision or Comprehensive loss?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Part 6 – Medical Payments"
      },
      {
        "id": "B",
        "texto": "Part 10 – Substitute Transportation"
      },
      {
        "id": "C",
        "texto": "Part 11 – Towing and Labor"
      },
      {
        "id": "D",
        "texto": "Part 12 – Underinsured Motorist"
      }
    ]
  },
  {
    "id": 24,
    "pergunta": "What is the Massachusetts Automobile Insurance Plan (MAIP)?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "A state-funded auto repair shop network"
      },
      {
        "id": "B",
        "texto": "The residual (involuntary) market mechanism that assigns private passenger auto insurance to eligible drivers unable to obtain coverage in the voluntary market"
      },
      {
        "id": "C",
        "texto": "An optional roadside assistance club"
      },
      {
        "id": "D",
        "texto": "The state agency that issues driver's licenses"
      }
    ]
  },
  {
    "id": 25,
    "pergunta": "Under Massachusetts law (M.G.L. c. 175, § 113A), how many days' advance written notice must an insurer give before cancelling a compulsory motor vehicle liability policy?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "5 days"
      },
      {
        "id": "B",
        "texto": "10 days"
      },
      {
        "id": "C",
        "texto": "20 days"
      },
      {
        "id": "D",
        "texto": "45 days"
      }
    ]
  },
  {
    "id": 26,
    "pergunta": "If an insured requests cancellation of their Massachusetts Auto Policy more than 30 days after the effective date (and is not selling the car or moving out of state), how is the return premium calculated?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Pro rata (exact daily refund with no penalty)"
      },
      {
        "id": "B",
        "texto": "Short rate (retaining a small administrative penalty)"
      },
      {
        "id": "C",
        "texto": "No premium is ever refunded"
      },
      {
        "id": "D",
        "texto": "100% full refund"
      }
    ]
  },
  {
    "id": 27,
    "pergunta": "How does Part 6 (Medical Payments) differ from Part 2 (PIP) on a Massachusetts Auto Policy?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "Part 6 is optional, pays medical/funeral expenses regardless of fault (including in non-MA accidents), and does not pay lost wages"
      },
      {
        "id": "B",
        "texto": "Part 6 is compulsory and covers only property damage"
      },
      {
        "id": "C",
        "texto": "Part 6 pays 100% of lost wages for up to 5 years"
      },
      {
        "id": "D",
        "texto": "Part 6 applies only to pedestrians struck outside Massachusetts"
      }
    ]
  },
  {
    "id": 28,
    "pergunta": "When an insurer pays a physical damage claim on a financed vehicle, who is named on the Declarations Page to protect the lender's financial interest?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "The Registrar of Motor Vehicles"
      },
      {
        "id": "B",
        "texto": "The insurance producer"
      },
      {
        "id": "C",
        "texto": "The Loss Payee (Lienholder)"
      },
      {
        "id": "D",
        "texto": "The Merit Rating Board"
      }
    ]
  },
  {
    "id": 29,
    "pergunta": "What is 'subrogation' in auto and property insurance?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "The right of an insurer that has paid a loss to pursue recovery from the responsible third party to prevent double recovery"
      },
      {
        "id": "B",
        "texto": "The deductible amount paid by the insured"
      },
      {
        "id": "C",
        "texto": "Transferring risk to a reinsurer"
      },
      {
        "id": "D",
        "texto": "Cancelling a policy for nonpayment"
      }
    ]
  },
  {
    "id": 30,
    "pergunta": "If an applicant intentionally misrepresents where a vehicle is garaged (e.g., listing a low-rate rural town while parking nightly in Boston) to obtain a lower premium, what may the insurer do?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Nothing; garaging address does not affect coverage"
      },
      {
        "id": "B",
        "texto": "Deny optional coverage claims and/or cancel or void the policy for material misrepresentation"
      },
      {
        "id": "C",
        "texto": "Charge a $10 late fee only"
      },
      {
        "id": "D",
        "texto": "Transfer the policy to the RMV"
      }
    ]
  },
  {
    "id": 31,
    "pergunta": "Which Homeowners policy form is the standard 'Special Form' that provides open-perils coverage on the dwelling (Coverage A) and other structures (Coverage B), and named-perils coverage on personal property (Coverage C)?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "HO-2 (Broad Form)"
      },
      {
        "id": "B",
        "texto": "HO-3 (Special Form)"
      },
      {
        "id": "C",
        "texto": "HO-4 (Contents Broad Form)"
      },
      {
        "id": "D",
        "texto": "HO-6 (Unit-Owners Form)"
      }
    ]
  },
  {
    "id": 32,
    "pergunta": "Which Homeowners policy form is designed specifically for tenants/renters who do not own the building?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "HO-2"
      },
      {
        "id": "B",
        "texto": "HO-3"
      },
      {
        "id": "C",
        "texto": "HO-4"
      },
      {
        "id": "D",
        "texto": "HO-8"
      }
    ]
  },
  {
    "id": 33,
    "pergunta": "Which Homeowners policy form is designed specifically for condominium unit owners?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "HO-3"
      },
      {
        "id": "B",
        "texto": "HO-4"
      },
      {
        "id": "C",
        "texto": "HO-6"
      },
      {
        "id": "D",
        "texto": "HO-8"
      }
    ]
  },
  {
    "id": 34,
    "pergunta": "Which Homeowners policy form provides open-perils coverage on BOTH the dwelling (Coverage A) and personal property (Coverage C)?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "HO-2"
      },
      {
        "id": "B",
        "texto": "HO-5 (Comprehensive Form)"
      },
      {
        "id": "C",
        "texto": "HO-6"
      },
      {
        "id": "D",
        "texto": "HO-8"
      }
    ]
  },
  {
    "id": 35,
    "pergunta": "Which Homeowners policy form is used for older or historic homes where the replacement cost far exceeds the market value, typically settling losses on a functional replacement cost or Actual Cash Value basis?",
    "respostaCorreta": "D",
    "opcoes": [
      {
        "id": "A",
        "texto": "HO-2"
      },
      {
        "id": "B",
        "texto": "HO-3"
      },
      {
        "id": "C",
        "texto": "HO-5"
      },
      {
        "id": "D",
        "texto": "HO-8 (Modified Coverage Form)"
      }
    ]
  },
  {
    "id": 36,
    "pergunta": "Under a standard HO-3 policy, Coverage B (Other Structures, such as a detached garage or fence) is automatically provided at what percentage of Coverage A (Dwelling)?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "10% of Coverage A"
      },
      {
        "id": "B",
        "texto": "20% of Coverage A"
      },
      {
        "id": "C",
        "texto": "30% of Coverage A"
      },
      {
        "id": "D",
        "texto": "50% of Coverage A"
      }
    ]
  },
  {
    "id": 37,
    "pergunta": "Under a standard HO-3 policy, Coverage C (Personal Property) is automatically set at what percentage of Coverage A (Dwelling)?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "10% of Coverage A"
      },
      {
        "id": "B",
        "texto": "30% of Coverage A"
      },
      {
        "id": "C",
        "texto": "50% of Coverage A"
      },
      {
        "id": "D",
        "texto": "75% of Coverage A"
      }
    ]
  },
  {
    "id": 38,
    "pergunta": "Under a standard HO-3 policy, Coverage D (Loss of Use / Additional Living Expense) is typically set at what percentage of Coverage A?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "10% of Coverage A"
      },
      {
        "id": "B",
        "texto": "30% of Coverage A"
      },
      {
        "id": "C",
        "texto": "50% of Coverage A"
      },
      {
        "id": "D",
        "texto": "100% of Coverage A"
      }
    ]
  },
  {
    "id": 39,
    "pergunta": "Under Section II of a standard Homeowners policy, what is the standard default limit for Coverage E (Personal Liability) and Coverage F (Medical Payments to Others)?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "$50,000 Coverage E / $500 Coverage F"
      },
      {
        "id": "B",
        "texto": "$100,000 Coverage E / $1,000 Coverage F"
      },
      {
        "id": "C",
        "texto": "$300,000 Coverage E / $5,000 Coverage F"
      },
      {
        "id": "D",
        "texto": "$25,000 Coverage E / $2,000 Coverage F"
      }
    ]
  },
  {
    "id": 40,
    "pergunta": "How does Coverage F (Medical Payments to Others) in a Homeowners policy pay for injuries to a guest on the insured's premises?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "Without regard to fault (no-fault), for necessary medical expenses incurred within 3 years of the accident"
      },
      {
        "id": "B",
        "texto": "Only if the insured is sued and found legally negligent in court"
      },
      {
        "id": "C",
        "texto": "Only for injuries to the named insured and resident spouse"
      },
      {
        "id": "D",
        "texto": "Only if medical bills exceed $2,000"
      }
    ]
  },
  {
    "id": 41,
    "pergunta": "In property insurance, what is the standard Coinsurance (Insurance-to-Value) requirement for full replacement cost settlement on a dwelling?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "50% of replacement cost"
      },
      {
        "id": "B",
        "texto": "60% of replacement cost"
      },
      {
        "id": "C",
        "texto": "80% of replacement cost"
      },
      {
        "id": "D",
        "texto": "100% of market value"
      }
    ]
  },
  {
    "id": 42,
    "pergunta": "A building has a replacement cost of $500,000 and an 80% coinsurance clause (requiring $400,000 of coverage). The owner carries only $300,000 and suffers a $40,000 covered loss (ignoring deductible). How much will the insurer pay?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "$40,000"
      },
      {
        "id": "B",
        "texto": "$30,000 ($300,000 / $400,000 × $40,000)"
      },
      {
        "id": "C",
        "texto": "$24,000"
      },
      {
        "id": "D",
        "texto": "$20,000"
      }
    ]
  },
  {
    "id": 43,
    "pergunta": "What is the formula for Actual Cash Value (ACV) in property insurance?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "Replacement Cost minus Depreciation"
      },
      {
        "id": "B",
        "texto": "Original Purchase Price plus Inflation"
      },
      {
        "id": "C",
        "texto": "Tax Assessed Value minus Land Value"
      },
      {
        "id": "D",
        "texto": "Replacement Cost plus Deductible"
      }
    ]
  },
  {
    "id": 44,
    "pergunta": "Which of the following perils is EXCLUDED under a standard HO-3 Homeowners policy and requires separate coverage or an endorsement?",
    "respostaCorreta": "D",
    "opcoes": [
      {
        "id": "A",
        "texto": "Fire and lightning"
      },
      {
        "id": "B",
        "texto": "Windstorm and hail"
      },
      {
        "id": "C",
        "texto": "Theft and vandalism"
      },
      {
        "id": "D",
        "texto": "Flood, earthquake, and intentional loss"
      }
    ]
  },
  {
    "id": 45,
    "pergunta": "What is the standard waiting period before a new flood insurance policy issued through the National Flood Insurance Program (NFIP) takes effect?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "Immediate (12:01 AM the next day)"
      },
      {
        "id": "B",
        "texto": "7 days"
      },
      {
        "id": "C",
        "texto": "30 days"
      },
      {
        "id": "D",
        "texto": "60 days"
      }
    ]
  },
  {
    "id": 46,
    "pergunta": "What is the Massachusetts Property Insurance Underwriting Association (MPIUA), commonly known as the Massachusetts FAIR Plan?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "A federal flood insurance agency"
      },
      {
        "id": "B",
        "texto": "The state-mandated residual market pool providing basic property and homeowners insurance to eligible property owners unable to obtain coverage in the voluntary market"
      },
      {
        "id": "C",
        "texto": "A private mortgage lender"
      },
      {
        "id": "D",
        "texto": "The state board that sets auto SDIP points"
      }
    ]
  },
  {
    "id": 47,
    "pergunta": "Under a standard Homeowners policy, personal property (Coverage C) has special sub-limits for certain high-value categories such as money, jewelry/furs (by theft), firearms, and silverware. How can an insured cover high-value jewelry for open perils with no deductible?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "By adding a Scheduled Personal Property Endorsement"
      },
      {
        "id": "B",
        "texto": "By increasing Coverage B (Other Structures)"
      },
      {
        "id": "C",
        "texto": "By purchasing an HO-8 policy"
      },
      {
        "id": "D",
        "texto": "By lowering the Coverage E liability limit"
      }
    ]
  },
  {
    "id": 48,
    "pergunta": "If a dwelling insured under a Homeowners policy has been vacant for more than 60 consecutive days immediately before a loss, which peril is specifically excluded?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "Fire"
      },
      {
        "id": "B",
        "texto": "Lightning"
      },
      {
        "id": "C",
        "texto": "Vandalism and malicious mischief (and glass breakage)"
      },
      {
        "id": "D",
        "texto": "Windstorm"
      }
    ]
  },
  {
    "id": 49,
    "pergunta": "In a Homeowners policy, how is personal property (Coverage C) valued at the time of loss unless the Personal Property Replacement Cost endorsement is added?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Full Replacement Cost"
      },
      {
        "id": "B",
        "texto": "Actual Cash Value (ACV)"
      },
      {
        "id": "C",
        "texto": "Agreed Value"
      },
      {
        "id": "D",
        "texto": "Stated Value"
      }
    ]
  },
  {
    "id": 50,
    "pergunta": "What does a Personal Umbrella Liability policy provide?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "First-dollar collision coverage for classic cars"
      },
      {
        "id": "B",
        "texto": "Flood and earthquake coverage for primary homes"
      },
      {
        "id": "C",
        "texto": "High-limit excess liability coverage (e.g., $1M+) over underlying Auto and Homeowners liability policies, plus broader protection for certain claims subject to a Self-Insured Retention (SIR)"
      },
      {
        "id": "D",
        "texto": "Workers' compensation coverage for commercial employees"
      }
    ]
  },
  {
    "id": 51,
    "pergunta": "What is a Businessowners Policy (BOP)?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "A monoline workers' compensation policy for large manufacturers"
      },
      {
        "id": "B",
        "texto": "A pre-packaged commercial policy designed for eligible small-to-medium businesses that combines Commercial Property, General Liability, and Business Income coverage"
      },
      {
        "id": "C",
        "texto": "A personal auto policy for rideshare drivers"
      },
      {
        "id": "D",
        "texto": "A surety bond required for state contractors"
      }
    ]
  },
  {
    "id": 52,
    "pergunta": "How does a Commercial Package Policy (CPP) differ from a Businessowners Policy (BOP)?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "A CPP is modular and customizable for larger or more complex businesses, combining two or more coverage parts (such as Property, CGL, Commercial Auto, Inland Marine, or Crime)"
      },
      {
        "id": "B",
        "texto": "A CPP covers only residential dwellings"
      },
      {
        "id": "C",
        "texto": "A BOP is mandatory by law in Massachusetts, whereas a CPP is illegal"
      },
      {
        "id": "D",
        "texto": "A CPP cannot include Commercial General Liability"
      }
    ]
  },
  {
    "id": 53,
    "pergunta": "Under a Commercial General Liability (CGL) policy, what are the three main coverage parts?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "Dwelling, Other Structures, and Personal Property"
      },
      {
        "id": "B",
        "texto": "Collision, Comprehensive, and PIP"
      },
      {
        "id": "C",
        "texto": "Coverage A (Bodily Injury & Property Damage), Coverage B (Personal & Advertising Injury), and Coverage C (Medical Payments)"
      },
      {
        "id": "D",
        "texto": "Part One (Statutory Workers' Comp), Part Two (Employers' Liability), and Part Three (Other States)"
      }
    ]
  },
  {
    "id": 54,
    "pergunta": "Which of the following is covered under Coverage B (Personal and Advertising Injury) of a Commercial General Liability (CGL) policy?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "A customer slipping and breaking an arm on a wet store floor"
      },
      {
        "id": "B",
        "texto": "Libel, slander, false arrest, malicious prosecution, or copyright infringement in the insured's advertisement"
      },
      {
        "id": "C",
        "texto": "Damage to the insured's own delivery truck"
      },
      {
        "id": "D",
        "texto": "An employee injured while operating a forklift"
      }
    ]
  },
  {
    "id": 55,
    "pergunta": "What is the key difference between an 'Occurrence' CGL form and a 'Claims-Made' CGL form?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "An Occurrence form covers bodily injury or property damage that occurs during the policy period regardless of when the claim is reported; a Claims-Made form requires the claim to be first made during the policy period (or ERP) and after the retroactive date"
      },
      {
        "id": "B",
        "texto": "An Occurrence form covers only auto accidents; a Claims-Made form covers only fire"
      },
      {
        "id": "C",
        "texto": "Claims-Made forms never have a retroactive date"
      },
      {
        "id": "D",
        "texto": "Occurrence forms require annual renewal to cover past accidents"
      }
    ]
  },
  {
    "id": 56,
    "pergunta": "In a Commercial General Liability (CGL) policy, what is the 'Products-Completed Operations' hazard?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "Damage to the insured's unsold inventory inside their warehouse"
      },
      {
        "id": "B",
        "texto": "Employee theft of company merchandise"
      },
      {
        "id": "C",
        "texto": "Liability for bodily injury or property damage arising out of the insured's defective products after possession is relinquished, or completed work after the contractor leaves the job site"
      },
      {
        "id": "D",
        "texto": "The cost of recalling a defective product from the market"
      }
    ]
  },
  {
    "id": 57,
    "pergunta": "In a Commercial Auto Policy, which Covered Auto Designation Symbol provides the BROADEST liability coverage ('Any Auto', including owned, hired, and non-owned autos)?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "Symbol 1"
      },
      {
        "id": "B",
        "texto": "Symbol 2"
      },
      {
        "id": "C",
        "texto": "Symbol 7"
      },
      {
        "id": "D",
        "texto": "Symbol 9"
      }
    ]
  },
  {
    "id": 58,
    "pergunta": "In a Commercial Auto Policy, what do Symbol 8 and Symbol 9 represent?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Symbol 8 = Private Passenger Autos; Symbol 9 = Motorcycles"
      },
      {
        "id": "B",
        "texto": "Symbol 8 = Hired Autos Only (leased, hired, rented, or borrowed); Symbol 9 = Non-Owned Autos Only (e.g., employees using their personal cars for company business)"
      },
      {
        "id": "C",
        "texto": "Symbol 8 = Uninsured Autos; Symbol 9 = Underinsured Autos"
      },
      {
        "id": "D",
        "texto": "Symbol 8 = Trailers Only; Symbol 9 = Mobile Equipment"
      }
    ]
  },
  {
    "id": 59,
    "pergunta": "In Commercial Property insurance, what does Business Income (Business Interruption) coverage pay for?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "The cost to rebuild the damaged building structure"
      },
      {
        "id": "B",
        "texto": "Medical bills for injured customers"
      },
      {
        "id": "C",
        "texto": "Net income (net profit or loss before taxes) that would have been earned plus continuing normal operating expenses (such as payroll) during the period of restoration after a covered direct physical loss"
      },
      {
        "id": "D",
        "texto": "Losses caused by a general economic downturn with no physical damage"
      }
    ]
  },
  {
    "id": 60,
    "pergunta": "In Commercial Property insurance, what is 'Extra Expense' coverage?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Coverage for employee holiday bonuses"
      },
      {
        "id": "B",
        "texto": "Necessary expenses incurred during the period of restoration to avoid or minimize suspension of business operations (such as renting temporary office space or generators)"
      },
      {
        "id": "C",
        "texto": "Payment of fines levied by municipal building inspectors"
      },
      {
        "id": "D",
        "texto": "Coverage for employee embezzlement"
      }
    ]
  },
  {
    "id": 61,
    "pergunta": "Under Massachusetts law (M.G.L. c. 152), which employers are required to carry Workers' Compensation insurance?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "Only employers with 50 or more full-time employees"
      },
      {
        "id": "B",
        "texto": "Only employers in the construction and manufacturing industries"
      },
      {
        "id": "C",
        "texto": "All employers in Massachusetts with 1 or more employees (full-time or part-time), regardless of hours worked"
      },
      {
        "id": "D",
        "texto": "Only employers with annual payroll exceeding $500,000"
      }
    ]
  },
  {
    "id": 62,
    "pergunta": "What is the 'Exclusive Remedy' doctrine in Workers' Compensation insurance?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "In exchange for guaranteed no-fault statutory benefits from the employer's Workers' Comp policy, an injured employee gives up the right to sue the employer in civil court for a work-related injury"
      },
      {
        "id": "B",
        "texto": "The employee can only seek medical treatment from a single state-owned hospital"
      },
      {
        "id": "C",
        "texto": "Only the employer can file an insurance claim"
      },
      {
        "id": "D",
        "texto": "Workers' compensation is the only insurance policy a business may purchase"
      }
    ]
  },
  {
    "id": 63,
    "pergunta": "What are the two main coverage parts of a standard Workers' Compensation & Employers' Liability policy?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Coverage A (Property) and Coverage B (Liability)"
      },
      {
        "id": "B",
        "texto": "Part One (Workers' Compensation Insurance – statutory benefits with no dollar limit) and Part Two (Employers' Liability Insurance – for tort suits not barred by statutory law)"
      },
      {
        "id": "C",
        "texto": "Part 1 (Compulsory) and Part 2 (PIP)"
      },
      {
        "id": "D",
        "texto": "Section I (First-Party) and Section II (Third-Party)"
      }
    ]
  },
  {
    "id": 64,
    "pergunta": "What type of commercial insurance covers property in transit, mobile construction equipment, contractors' tools, and customers' property in the care of a bailee (such as a dry cleaner or repair shop)?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "Ocean Marine"
      },
      {
        "id": "B",
        "texto": "Surety Bond"
      },
      {
        "id": "C",
        "texto": "Commercial Inland Marine"
      },
      {
        "id": "D",
        "texto": "Boiler and Machinery"
      }
    ]
  },
  {
    "id": 65,
    "pergunta": "In a Surety Bond (such as a contractor performance bond), who are the three parties involved?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Insured, Insurer, and Beneficiary"
      },
      {
        "id": "B",
        "texto": "Principal (party obligated to perform), Obligee (party protected by the bond), and Surety (company guaranteeing the Principal's obligation)"
      },
      {
        "id": "C",
        "texto": "Lessor, Lessee, and Lienholder"
      },
      {
        "id": "D",
        "texto": "Claimant, Adjuster, and Appraiser"
      }
    ]
  },
  {
    "id": 66,
    "pergunta": "How does a Surety Bond fundamentally differ from an insurance policy?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "A surety bond is a three-party credit/performance guarantee where the Surety expects zero losses and has the legal right to recover any paid loss from the Principal"
      },
      {
        "id": "B",
        "texto": "A surety bond is a two-party contract that spreads losses across a large pool of policyholders"
      },
      {
        "id": "C",
        "texto": "A surety bond covers only personal auto accidents"
      },
      {
        "id": "D",
        "texto": "A surety bond never requires a written agreement"
      }
    ]
  },
  {
    "id": 67,
    "pergunta": "Which coverage under a Commercial Crime policy protects a business against financial loss caused by theft of money, securities, or property by its own workers?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "Forgery or Alteration"
      },
      {
        "id": "B",
        "texto": "Computer Fraud"
      },
      {
        "id": "C",
        "texto": "Employee Theft (Employee Dishonesty)"
      },
      {
        "id": "D",
        "texto": "Robbery and Safe Burglary"
      }
    ]
  },
  {
    "id": 68,
    "pergunta": "What is the difference between 'Robbery' and 'Burglary' in Commercial Crime insurance?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Robbery occurs only at night; burglary occurs only during business hours"
      },
      {
        "id": "B",
        "texto": "Robbery is taking property from a person by violence or threat of violence; Burglary is unlawful taking from inside closed/locked premises with visible signs of forcible entry or exit"
      },
      {
        "id": "C",
        "texto": "Robbery is committed by employees; burglary is committed by customers"
      },
      {
        "id": "D",
        "texto": "There is no difference in insurance definitions"
      }
    ]
  },
  {
    "id": 69,
    "pergunta": "Which commercial policy covers sudden and accidental breakdown of pressurized boilers, air conditioning systems, electrical panels, and production machinery?",
    "respostaCorreta": "D",
    "opcoes": [
      {
        "id": "A",
        "texto": "Commercial General Liability"
      },
      {
        "id": "B",
        "texto": "Commercial Crime"
      },
      {
        "id": "C",
        "texto": "Workers' Compensation"
      },
      {
        "id": "D",
        "texto": "Equipment Breakdown (Boiler and Machinery) Insurance"
      }
    ]
  },
  {
    "id": 70,
    "pergunta": "In a Commercial Property policy, what does the 'Ordinance or Law' endorsement cover?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Legal defense costs if the business is sued for patent infringement"
      },
      {
        "id": "B",
        "texto": "Loss to the undamaged portion of a building, demolition costs, and increased cost of construction required to comply with updated local building codes after a covered loss"
      },
      {
        "id": "C",
        "texto": "Fines for failing to pay municipal property taxes"
      },
      {
        "id": "D",
        "texto": "Damage caused by war or nuclear hazard"
      }
    ]
  },
  {
    "id": 71,
    "pergunta": "When must 'insurable interest' exist for a Property and Casualty (P&C) insurance contract to be valid and enforceable?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Only at the time of application"
      },
      {
        "id": "B",
        "texto": "At the time of loss"
      },
      {
        "id": "C",
        "texto": "Only after the claim is paid"
      },
      {
        "id": "D",
        "texto": "Insurable interest is not required for P&C insurance"
      }
    ]
  },
  {
    "id": 72,
    "pergunta": "What is the 'Principle of Indemnity' in Property and Casualty insurance?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "An insured should be restored to approximately the same financial condition they were in immediately prior to the loss, without profiting from the loss"
      },
      {
        "id": "B",
        "texto": "The insurer always pays double the value of damaged property"
      },
      {
        "id": "C",
        "texto": "The policyholder pays no deductible on any claim"
      },
      {
        "id": "D",
        "texto": "All insurance contracts are unilateral"
      }
    ]
  },
  {
    "id": 73,
    "pergunta": "Why is an insurance policy described as a 'Contract of Adhesion'?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "Because both parties negotiate every word of the contract equally"
      },
      {
        "id": "B",
        "texto": "Because it sticks to the property when sold"
      },
      {
        "id": "C",
        "texto": "Because the insurer drafts the contract on a 'take-it-or-leave-it' basis, and any ambiguous wording is construed by courts in favor of the insured"
      },
      {
        "id": "D",
        "texto": "Because only the insured makes a legally enforceable promise"
      }
    ]
  },
  {
    "id": 74,
    "pergunta": "What does it mean that an insurance policy is an 'Aleatory' contract?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Both parties exchange equal dollar values"
      },
      {
        "id": "B",
        "texto": "The values exchanged by the parties are unequal and depend upon an uncertain future event (a small premium may result in a large claim payout, or zero payout if no loss occurs)"
      },
      {
        "id": "C",
        "texto": "The contract can be transferred freely to another person without insurer consent"
      },
      {
        "id": "D",
        "texto": "The contract is valid only if notarized"
      }
    ]
  },
  {
    "id": 75,
    "pergunta": "What is a 'Binder' in Property and Casualty insurance?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "A temporary oral or written agreement providing immediate insurance protection until the formal policy is issued or declined"
      },
      {
        "id": "B",
        "texto": "The folder containing the declarations page"
      },
      {
        "id": "C",
        "texto": "A permanent endorsement excluding flood coverage"
      },
      {
        "id": "D",
        "texto": "A notice of policy cancellation"
      }
    ]
  },
  {
    "id": 76,
    "pergunta": "How is 'Risk' defined in insurance terminology?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "The specific cause of a loss, such as fire or windstorm"
      },
      {
        "id": "B",
        "texto": "A condition that increases the likelihood of a loss"
      },
      {
        "id": "C",
        "texto": "Uncertainty regarding financial loss (only Pure Risk is insurable)"
      },
      {
        "id": "D",
        "texto": "The certainty of making a profit in the stock market"
      }
    ]
  },
  {
    "id": 77,
    "pergunta": "In insurance, what is the difference between a 'Peril' and a 'Hazard'?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "A hazard is the cause of loss; a peril is the deductible"
      },
      {
        "id": "B",
        "texto": "A Peril is the specific cause of loss (e.g., fire, theft, collision); a Hazard is a condition or behavior that increases the chance or severity of loss (e.g., icy roads, faulty wiring, dishonesty)"
      },
      {
        "id": "C",
        "texto": "Perils apply only to businesses; hazards apply only to homes"
      },
      {
        "id": "D",
        "texto": "They are identical terms"
      }
    ]
  },
  {
    "id": 78,
    "pergunta": "What is a 'Moral Hazard'?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "A physical defect in a building such as frayed electrical wires"
      },
      {
        "id": "B",
        "texto": "Carelessness or indifference to loss because of the existence of insurance (morale hazard)"
      },
      {
        "id": "C",
        "texto": "Dishonest character or intentional acts by an insured, such as arson or staging an auto accident to collect insurance money"
      },
      {
        "id": "D",
        "texto": "A severe hurricane approaching the coast"
      }
    ]
  },
  {
    "id": 79,
    "pergunta": "What is 'Proximate Cause' in a property insurance claim?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "The initial, primary event that sets an unbroken chain of events in motion leading directly to the loss (e.g., fire causing smoke and water damage from firefighters)"
      },
      {
        "id": "B",
        "texto": "The last event in a series of unrelated accidents"
      },
      {
        "id": "C",
        "texto": "Any excluded peril listed on the policy"
      },
      {
        "id": "D",
        "texto": "The geographic location where the loss occurred"
      }
    ]
  },
  {
    "id": 80,
    "pergunta": "What are the four main sections of any standard Property and Casualty insurance policy?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Application, Binder, Invoice, and Receipt"
      },
      {
        "id": "B",
        "texto": "Declarations, Insuring Agreement, Conditions, and Exclusions (plus Definitions)"
      },
      {
        "id": "C",
        "texto": "Part 1, Part 2, Part 3, and Part 4"
      },
      {
        "id": "D",
        "texto": "Subrogation, Arbitration, Appraisal, and Cancellation"
      }
    ]
  },
  {
    "id": 81,
    "pergunta": "Which section of an insurance policy lists the named insured, policy period, covered property/vehicles, coverage limits, and deductibles?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "Declarations Page"
      },
      {
        "id": "B",
        "texto": "Insuring Agreement"
      },
      {
        "id": "C",
        "texto": "Exclusions"
      },
      {
        "id": "D",
        "texto": "Conditions"
      }
    ]
  },
  {
    "id": 82,
    "pergunta": "Under Massachusetts General Laws Chapter 176D, what is 'Rebating'?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "Refunding unearned premium when a policy is cancelled"
      },
      {
        "id": "B",
        "texto": "Applying a Safe Driver credit at policy renewal"
      },
      {
        "id": "C",
        "texto": "Offering or giving any valuable consideration, kickback, or inducement not specified in the insurance policy to persuade someone to buy insurance (an unfair trade practice)"
      },
      {
        "id": "D",
        "texto": "Comparing quotes from three different insurance companies"
      }
    ]
  },
  {
    "id": 83,
    "pergunta": "Under Massachusetts insurance law (M.G.L. c. 176D), what is 'Twisting'?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Selling both auto and home insurance together as a package"
      },
      {
        "id": "B",
        "texto": "Making misleading representations or incomplete comparisons to induce a policyholder to lapse, forfeit, or replace an existing policy to their detriment"
      },
      {
        "id": "C",
        "texto": "Charging a higher rate for a high-risk driver"
      },
      {
        "id": "D",
        "texto": "Filing a supplement on an auto repair estimate"
      }
    ]
  },
  {
    "id": 84,
    "pergunta": "What is 'Defamation' as an unfair trade practice under Massachusetts insurance law?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "Making or publishing any false, maliciously critical, or derogatory statement about the financial condition of an insurer calculated to injure that insurer"
      },
      {
        "id": "B",
        "texto": "Failing to renew a policy for nonpayment"
      },
      {
        "id": "C",
        "texto": "Charging different rates based on driving record"
      },
      {
        "id": "D",
        "texto": "Issuing a temporary binder"
      }
    ]
  },
  {
    "id": 85,
    "pergunta": "How many Continuing Education (CE) credits must a resident Massachusetts insurance producer complete before their FIRST 3-year license renewal?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "24 credits (including 3 in Ethics)"
      },
      {
        "id": "B",
        "texto": "45 credits (including 3 in Ethics)"
      },
      {
        "id": "C",
        "texto": "60 credits (including 3 in Ethics)"
      },
      {
        "id": "D",
        "texto": "15 credits (no Ethics required)"
      }
    ]
  },
  {
    "id": 86,
    "pergunta": "After the first renewal, how many Continuing Education (CE) credits are required for each subsequent 3-year license renewal period in Massachusetts?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "30 credits (including 3 in Ethics)"
      },
      {
        "id": "B",
        "texto": "45 credits (including 3 in Ethics)"
      },
      {
        "id": "C",
        "texto": "60 credits (including 3 in Ethics)"
      },
      {
        "id": "D",
        "texto": "20 credits"
      }
    ]
  },
  {
    "id": 87,
    "pergunta": "Within how many days must a licensed Massachusetts insurance producer notify the Commissioner of Insurance of a change in residential or business address or legal name?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "10 days"
      },
      {
        "id": "B",
        "texto": "30 days"
      },
      {
        "id": "C",
        "texto": "60 days"
      },
      {
        "id": "D",
        "texto": "90 days"
      }
    ]
  },
  {
    "id": 88,
    "pergunta": "What is the minimum age requirement to apply for a resident insurance producer license in Massachusetts?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "16 years old"
      },
      {
        "id": "B",
        "texto": "18 years old"
      },
      {
        "id": "C",
        "texto": "21 years old"
      },
      {
        "id": "D",
        "texto": "25 years old"
      }
    ]
  },
  {
    "id": 89,
    "pergunta": "In what legal capacity does a Massachusetts insurance producer hold premiums collected from clients before remitting them to the insurer?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "As personal income"
      },
      {
        "id": "B",
        "texto": "As a short-term business loan"
      },
      {
        "id": "C",
        "texto": "In a fiduciary capacity (must not commingle client premiums with personal funds)"
      },
      {
        "id": "D",
        "texto": "As a state tax deposit"
      }
    ]
  },
  {
    "id": 90,
    "pergunta": "What is the purpose of the Massachusetts Insurers Insolvency Fund?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "To pay claims for uninsured motorists"
      },
      {
        "id": "B",
        "texto": "To protect Massachusetts policyholders and claimants by paying covered claims (up to statutory limits, generally $300,000 per claim) if a licensed P&C insurer becomes insolvent"
      },
      {
        "id": "C",
        "texto": "To lend money to new insurance agencies"
      },
      {
        "id": "D",
        "texto": "To guarantee stock dividends for insurers"
      }
    ]
  },
  {
    "id": 91,
    "pergunta": "Under Massachusetts Unfair Claim Settlement Practices (M.G.L. c. 176D, § 3(9)), which of the following is a prohibited practice?",
    "respostaCorreta": "D",
    "opcoes": [
      {
        "id": "A",
        "texto": "Promptly acknowledging communications regarding claims"
      },
      {
        "id": "B",
        "texto": "Conducting a reasonable investigation based on all available information"
      },
      {
        "id": "C",
        "texto": "Providing a prompt written explanation for a claim denial"
      },
      {
        "id": "D",
        "texto": "Compelling insureds to institute litigation to recover amounts due by offering substantially less than amounts ultimately recovered"
      }
    ]
  },
  {
    "id": 92,
    "pergunta": "What is the difference between an 'Admitted (Authorized) Insurer' and a 'Non-Admitted (Surplus Lines) Insurer' in Massachusetts?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "An Admitted insurer holds a Certificate of Authority from the MA Division of Insurance and is backed by the Insolvency Fund; a Surplus Lines insurer is used for hard-to-place risks via a licensed Surplus Lines broker and is not backed by the Insolvency Fund"
      },
      {
        "id": "B",
        "texto": "An Admitted insurer sells only life insurance; a Non-Admitted insurer sells only auto insurance"
      },
      {
        "id": "C",
        "texto": "Non-Admitted insurers are illegal in all circumstances"
      },
      {
        "id": "D",
        "texto": "Admitted insurers do not have to file rates or forms"
      }
    ]
  },
  {
    "id": 93,
    "pergunta": "What is the difference between a 'Domestic', 'Foreign', and 'Alien' insurer in Massachusetts?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Domestic = US federal government; Foreign = private; Alien = offshore"
      },
      {
        "id": "B",
        "texto": "Domestic = incorporated in Massachusetts; Foreign = incorporated in another U.S. state; Alien = incorporated outside the United States"
      },
      {
        "id": "C",
        "texto": "Domestic = personal lines; Foreign = commercial lines; Alien = marine"
      },
      {
        "id": "D",
        "texto": "Domestic = admitted; Foreign = non-admitted; Alien = self-insured"
      }
    ]
  },
  {
    "id": 94,
    "pergunta": "In liability insurance, what is the difference between 'Per Occurrence' and 'Aggregate' limits?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "Per Occurrence is the annual maximum; Aggregate is the deductible"
      },
      {
        "id": "B",
        "texto": "They mean the exact same thing"
      },
      {
        "id": "C",
        "texto": "Per Occurrence is the maximum payable for all claims arising from a single accident/event; Aggregate is the maximum total payable for all covered losses during the entire policy period"
      },
      {
        "id": "D",
        "texto": "Aggregate applies only to medical payments"
      }
    ]
  },
  {
    "id": 95,
    "pergunta": "What does 'Pro Rata' cancellation mean?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "The insurer refunds the exact unearned portion of the premium on a daily proportional basis with no cancellation penalty (used when the insurer cancels)"
      },
      {
        "id": "B",
        "texto": "The insurer keeps 25% of the unearned premium as a penalty"
      },
      {
        "id": "C",
        "texto": "The insured receives zero refund regardless of when the policy is cancelled"
      },
      {
        "id": "D",
        "texto": "The policy remains active for 6 more months for free"
      }
    ]
  },
  {
    "id": 96,
    "pergunta": "What is the purpose of an 'Appraisal Clause' in a property or auto physical damage policy?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "To resolve disagreements between the insurer and insured solely over the dollar amount of a covered physical damage loss using independent appraisers and an umpire"
      },
      {
        "id": "B",
        "texto": "To decide whether a peril is excluded by the policy"
      },
      {
        "id": "C",
        "texto": "To determine legal fault in a multi-car crash"
      },
      {
        "id": "D",
        "texto": "To waive the policy deductible"
      }
    ]
  },
  {
    "id": 97,
    "pergunta": "What is 'Reinsurance'?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Renewing an auto policy after a lapse"
      },
      {
        "id": "B",
        "texto": "Insurance purchased by an insurance company (the ceding company) from another insurer (the reinsurer) to transfer part of its risk and protect against catastrophic losses"
      },
      {
        "id": "C",
        "texto": "Buying two auto policies for the same car"
      },
      {
        "id": "D",
        "texto": "Applying for coverage through MAIP"
      }
    ]
  },
  {
    "id": 98,
    "pergunta": "What is a 'Reservation of Rights' letter sent by an insurance company?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "A guarantee that the insurer will pay the claim in full"
      },
      {
        "id": "B",
        "texto": "A written notice informing the insured that the insurer is investigating or defending a claim while preserving its right to later deny coverage if a policy exclusion or breach is found"
      },
      {
        "id": "C",
        "texto": "A notice of rate increase at renewal"
      },
      {
        "id": "D",
        "texto": "An invoice for unpaid premium"
      }
    ]
  },
  {
    "id": 99,
    "pergunta": "Which unfair trade practice occurs when a producer or lender forces a borrower to buy insurance from a specific insurer or agent as a condition for approving a mortgage or auto loan?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "Subrogation"
      },
      {
        "id": "B",
        "texto": "Indemnification"
      },
      {
        "id": "C",
        "texto": "Coercion (Intimidation)"
      },
      {
        "id": "D",
        "texto": "Endorsement"
      }
    ]
  },
  {
    "id": 100,
    "pergunta": "Who appoints the Commissioner of Insurance in Massachusetts, and what is the primary duty of the Division of Insurance (DOI)?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "Appointed by the Governor; the DOI regulates insurers and producers, enforces Massachusetts insurance laws, reviews rates/forms, and protects consumers"
      },
      {
        "id": "B",
        "texto": "Elected by insurance agents; the DOI sells auto policies directly to drivers"
      },
      {
        "id": "C",
        "texto": "Appointed by Pearson VUE; the DOI writes traffic tickets"
      },
      {
        "id": "D",
        "texto": "Appointed by the RMV; the DOI inspects auto body shops"
      }
    ]
  }
];

const bancoPT: Pergunta[] = [
  {
    "id": 1,
    "pergunta": "A partir de 1º de julho de 2025, quais são os limites mínimos obrigatórios para Danos Corporais a Terceiros (Part 1 - Bodily Injury to Others) em Massachusetts?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "$20.000 por pessoa / $40.000 por acidente"
      },
      {
        "id": "B",
        "texto": "$15.000 por pessoa / $30.000 por acidente"
      },
      {
        "id": "C",
        "texto": "$25.000 por pessoa / $50.000 por acidente"
      },
      {
        "id": "D",
        "texto": "$50.000 por pessoa / $100.000 por acidente"
      }
    ]
  },
  {
    "id": 2,
    "pergunta": "Qual é o limite mínimo obrigatório para Danos à Propriedade de Terceiros (Part 4 - Property Damage) em Massachusetts desde 1º de julho de 2025?",
    "respostaCorreta": "D",
    "opcoes": [
      {
        "id": "A",
        "texto": "$5.000 por acidente"
      },
      {
        "id": "B",
        "texto": "$10.000 por acidente"
      },
      {
        "id": "C",
        "texto": "$25.000 por acidente"
      },
      {
        "id": "D",
        "texto": "$30.000 por acidente"
      }
    ]
  },
  {
    "id": 3,
    "pergunta": "Qual é o limite obrigatório do Personal Injury Protection (PIP - Part 2) por pessoa em cada acidente em Massachusetts?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "$5.000 por pessoa"
      },
      {
        "id": "B",
        "texto": "$8.000 por pessoa"
      },
      {
        "id": "C",
        "texto": "$10.000 por pessoa"
      },
      {
        "id": "D",
        "texto": "$25.000 por pessoa"
      }
    ]
  },
  {
    "id": 4,
    "pergunta": "Qual porcentagem dos salários perdidos o PIP (Personal Injury Protection) reembolsa até o limite de $8.000?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "50% dos salários perdidos"
      },
      {
        "id": "B",
        "texto": "60% dos salários perdidos"
      },
      {
        "id": "C",
        "texto": "75% dos salários perdidos"
      },
      {
        "id": "D",
        "texto": "100% dos salários perdidos"
      }
    ]
  },
  {
    "id": 5,
    "pergunta": "Quais são as 4 coberturas obrigatórias (Parts 1 a 4) exigidas por lei em toda apólice de automóvel em Massachusetts?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "Part 1 (Bodily Injury to Others), Part 2 (PIP), Part 3 (Uninsured Auto) e Part 4 (Property Damage)"
      },
      {
        "id": "B",
        "texto": "Bodily Injury, Collision, Comprehensive e Towing"
      },
      {
        "id": "C",
        "texto": "PIP, Medical Payments, Underinsured Motorist e Collision"
      },
      {
        "id": "D",
        "texto": "Optional Bodily Injury, Limited Collision, Comprehensive e Rental"
      }
    ]
  },
  {
    "id": 6,
    "pergunta": "Em Massachusetts, a cobertura contra motorista com seguro insuficiente (Part 12 - Underinsured Auto) é obrigatória ou opcional?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Obrigatória no valor de $25.000/$50.000"
      },
      {
        "id": "B",
        "texto": "Opcional (o segurado precisa optar por contratá-la)"
      },
      {
        "id": "C",
        "texto": "Obrigatória apenas para carros financiados"
      },
      {
        "id": "D",
        "texto": "Já vem incluída automaticamente no PIP"
      }
    ]
  },
  {
    "id": 7,
    "pergunta": "Pela lei No-Fault de Massachusetts, uma vítima só pode processar o motorista culpado por dor e sofrimento (pain and suffering) se as despesas médicas ultrapassarem:",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "$500"
      },
      {
        "id": "B",
        "texto": "$1.000"
      },
      {
        "id": "C",
        "texto": "$2.000 (ou em caso de fratura, morte, perda de membro ou desfiguração grave)"
      },
      {
        "id": "D",
        "texto": "$8.000"
      }
    ]
  },
  {
    "id": 8,
    "pergunta": "Pela regra de negligência comparativa modificada de Massachusetts, a partir de qual porcentagem de culpa o motorista perde totalmente o direito de cobrar indenização?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "1% ou mais de culpa"
      },
      {
        "id": "B",
        "texto": "50% ou mais de culpa"
      },
      {
        "id": "C",
        "texto": "51% ou mais de culpa (mais de 50%)"
      },
      {
        "id": "D",
        "texto": "75% ou mais de culpa"
      }
    ]
  },
  {
    "id": 9,
    "pergunta": "Qual cobertura opcional estende a responsabilidade civil por danos corporais para passageiros convidados no seu carro e acidentes fora de Massachusetts (EUA e Canadá)?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Part 2 – PIP"
      },
      {
        "id": "B",
        "texto": "Part 5 – Optional Bodily Injury to Others"
      },
      {
        "id": "C",
        "texto": "Part 6 – Medical Payments"
      },
      {
        "id": "D",
        "texto": "Part 9 – Comprehensive"
      }
    ]
  },
  {
    "id": 10,
    "pergunta": "Quais 4 coberturas da apólice de Massachusetts sofrem aumento ou desconto de pontuação pelo Safe Driver Insurance Plan (SDIP)?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Parts 1, 3, 5 e 9"
      },
      {
        "id": "B",
        "texto": "Part 1 (Bodily Injury), Part 2 (PIP), Part 4 (Property Damage) e Part 7 (Collision)"
      },
      {
        "id": "C",
        "texto": "Part 7, Part 8, Part 9 e Part 11"
      },
      {
        "id": "D",
        "texto": "Todas as 12 partes da apólice"
      }
    ]
  },
  {
    "id": 11,
    "pergunta": "No Safe Driver Insurance Plan (SDIP) de Massachusetts, quantos pontos são atribuídos para cada incidente?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "Infração leve: 2 pts | Acidente leve culpado: 3 pts | Acidente grave culpado: 4 pts | Infração grave: 5 pts"
      },
      {
        "id": "B",
        "texto": "Infração leve: 1 pt | Acidente leve: 2 pts | Acidente grave: 3 pts | Infração grave: 4 pts"
      },
      {
        "id": "C",
        "texto": "Todos os incidentes valem 3 pontos fixos"
      },
      {
        "id": "D",
        "texto": "Infração leve: 5 pts | Acidente grave: 2 pts"
      }
    ]
  },
  {
    "id": 12,
    "pergunta": "Qual cobertura de automóvel paga danos por roubo, incêndio, vandalismo, quebra de vidro (sem franquia padrão), enchente ou colisão com animal?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "Part 4 – Property Damage"
      },
      {
        "id": "B",
        "texto": "Part 7 – Collision"
      },
      {
        "id": "C",
        "texto": "Part 9 – Comprehensive"
      },
      {
        "id": "D",
        "texto": "Part 10 – Substitute Transportation"
      }
    ]
  },
  {
    "id": 13,
    "pergunta": "O que é o MAIP (Massachusetts Automobile Insurance Plan)?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Uma rede de oficinas do governo"
      },
      {
        "id": "B",
        "texto": "O mercado residual (involuntário) que designa uma seguradora para motoristas elegíveis recusados no mercado voluntário"
      },
      {
        "id": "C",
        "texto": "Um seguro de vida obrigatório"
      },
      {
        "id": "D",
        "texto": "O órgão que emite carteiras de motorista"
      }
    ]
  },
  {
    "id": 14,
    "pergunta": "Qual é o prazo mínimo de aviso prévio por escrito para uma seguradora cancelar uma apólice obrigatória de automóvel em Massachusetts (M.G.L. c. 175, § 113A)?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "5 dias"
      },
      {
        "id": "B",
        "texto": "10 dias"
      },
      {
        "id": "C",
        "texto": "20 dias"
      },
      {
        "id": "D",
        "texto": "60 dias"
      }
    ]
  },
  {
    "id": 15,
    "pergunta": "O que significa 'subrogation' (sub-rogação) no seguro?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "O direito da seguradora que pagou uma indenização ao seu segurado de cobrar o ressarcimento do terceiro culpado"
      },
      {
        "id": "B",
        "texto": "O valor da franquia paga na oficina"
      },
      {
        "id": "C",
        "texto": "O cancelamento automático da apólice"
      },
      {
        "id": "D",
        "texto": "O desconto por bom motorista"
      }
    ]
  },
  {
    "id": 16,
    "pergunta": "Qual formulário residencial (Homeowners) é o padrão mais comum ('Special Form'), cobrindo a estrutura (Coverage A) contra todos os riscos abertos (open perils) e os bens pessoais (Coverage C) contra riscos nomeados?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "HO-2 (Broad Form)"
      },
      {
        "id": "B",
        "texto": "HO-3 (Special Form)"
      },
      {
        "id": "C",
        "texto": "HO-4 (Renters)"
      },
      {
        "id": "D",
        "texto": "HO-6 (Condo)"
      }
    ]
  },
  {
    "id": 17,
    "pergunta": "Quais são os formulários residenciais específicos para inquilinos (Renters) e proprietários de condomínio (Condo)?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "HO-2 para inquilinos e HO-8 para condomínios"
      },
      {
        "id": "B",
        "texto": "HO-3 para inquilinos e HO-5 para condomínios"
      },
      {
        "id": "C",
        "texto": "HO-4 para inquilinos e HO-6 para proprietários de condomínio"
      },
      {
        "id": "D",
        "texto": "HO-5 para inquilinos e HO-2 para condomínios"
      }
    ]
  },
  {
    "id": 18,
    "pergunta": "Em uma apólice residencial padrão HO-3, quais são as porcentagens automáticas das coberturas B (Outras Estruturas), C (Bens Pessoais) e D (Perda de Uso) em relação à Coverage A (Casa)?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "Coverage B: 10% | Coverage C: 50% | Coverage D: 30%"
      },
      {
        "id": "B",
        "texto": "Coverage B: 50% | Coverage C: 10% | Coverage D: 10%"
      },
      {
        "id": "C",
        "texto": "Todas são 100% da Coverage A"
      },
      {
        "id": "D",
        "texto": "Coverage B: 25% | Coverage C: 25% | Coverage D: 50%"
      }
    ]
  },
  {
    "id": 19,
    "pergunta": "Na Seção II de uma apólice Homeowners padrão, quais são os limites básicos de Coverage E (Responsabilidade Civil Pessoal) e Coverage F (Pagamentos Médicos a Terceiros)?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "$50.000 Coverage E / $500 Coverage F"
      },
      {
        "id": "B",
        "texto": "$100.000 Coverage E / $1.000 Coverage F (pago sem necessidade de culpa)"
      },
      {
        "id": "C",
        "texto": "$300.000 Coverage E / $10.000 Coverage F"
      },
      {
        "id": "D",
        "texto": "$25.000 Coverage E / $2.000 Coverage F"
      }
    ]
  },
  {
    "id": 20,
    "pergunta": "Qual é a regra padrão de cosseguro (Coinsurance / Insurance-to-Value) para receber indenização pelo valor de reposição total (Replacement Cost) em um imóvel?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "Segurar pelo menos 50% do valor de reposição"
      },
      {
        "id": "B",
        "texto": "Segurar pelo menos 60% do valor de reposição"
      },
      {
        "id": "C",
        "texto": "Segurar pelo menos 80% do valor de reposição do imóvel"
      },
      {
        "id": "D",
        "texto": "Segurar 100% do valor de venda do terreno"
      }
    ]
  },
  {
    "id": 21,
    "pergunta": "Como é calculado o Actual Cash Value (ACV - Valor Atual em Dinheiro) no seguro patrimonial?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "Custo de Reposição (Replacement Cost) menos Depreciação"
      },
      {
        "id": "B",
        "texto": "Valor de mercado do terreno mais impostos"
      },
      {
        "id": "C",
        "texto": "Custo de reposição mais franquia"
      },
      {
        "id": "D",
        "texto": "Valor pago na nota fiscal original sem desconto"
      }
    ]
  },
  {
    "id": 22,
    "pergunta": "Quais riscos são EXCLUÍDOS de uma apólice residencial padrão HO-3 e exigem apólice separada ou endosso específico?",
    "respostaCorreta": "D",
    "opcoes": [
      {
        "id": "A",
        "texto": "Incêndio e raio"
      },
      {
        "id": "B",
        "texto": "Vendaval e granizo"
      },
      {
        "id": "C",
        "texto": "Roubo e vandalismo"
      },
      {
        "id": "D",
        "texto": "Enchente (Flood - via NFIP com carência de 30 dias), terremoto (Earthquake) e perda intencional"
      }
    ]
  },
  {
    "id": 23,
    "pergunta": "O que é o Massachusetts FAIR Plan (MPIUA)?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Um seguro federal contra enchentes"
      },
      {
        "id": "B",
        "texto": "O plano residual estadual que oferece seguro patrimonial/residencial básico para proprietários elegíveis recusados no mercado voluntário"
      },
      {
        "id": "C",
        "texto": "Um financiamento imobiliário estadual"
      },
      {
        "id": "D",
        "texto": "Um seguro obrigatório de vida"
      }
    ]
  },
  {
    "id": 24,
    "pergunta": "Como um segurado pode proteger joias ou obras de arte de alto valor acima dos sublimites da apólice residencial, com cobertura contra todos os riscos e sem franquia?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "Adicionando um endosso de Scheduled Personal Property (Bens Pessoais Especificados)"
      },
      {
        "id": "B",
        "texto": "Aumentando apenas a Coverage B (Outras Estruturas)"
      },
      {
        "id": "C",
        "texto": "Contratando um seguro comercial Workers' Comp"
      },
      {
        "id": "D",
        "texto": "Reduzindo a franquia do carro"
      }
    ]
  },
  {
    "id": 25,
    "pergunta": "Para que serve uma apólice Personal Umbrella Liability?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "Cobrir enchentes e terremotos na residência"
      },
      {
        "id": "B",
        "texto": "Substituir o seguro obrigatório do carro"
      },
      {
        "id": "C",
        "texto": "Fornecer limites altos de responsabilidade civil excedente (ex.: $1 milhão ou mais) acima das apólices de Auto e Homeowners"
      },
      {
        "id": "D",
        "texto": "Cobrir funcionários de empresas"
      }
    ]
  },
  {
    "id": 26,
    "pergunta": "O que é uma apólice BOP (Businessowners Policy) no seguro empresarial?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Uma apólice exclusiva para acidentes de trabalho"
      },
      {
        "id": "B",
        "texto": "Uma apólice pacote pré-estruturada para pequenas e médias empresas elegíveis, combinando Patrimônio Comercial, Responsabilidade Civil Geral (CGL) e Perda de Receita (Business Income)"
      },
      {
        "id": "C",
        "texto": "Um seguro residencial para condomínios"
      },
      {
        "id": "D",
        "texto": "Uma fiança judicial para motoristas"
      }
    ]
  },
  {
    "id": 27,
    "pergunta": "Qual é a diferença entre uma Commercial Package Policy (CPP) e uma Businessowners Policy (BOP)?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "A CPP é modular e personalizável para empresas maiores ou mais complexas, combinando duas ou mais coberturas (Property, CGL, Commercial Auto, Inland Marine, Crime)"
      },
      {
        "id": "B",
        "texto": "A CPP cobre apenas casas residenciais"
      },
      {
        "id": "C",
        "texto": "A BOP é obrigatória por lei e a CPP é proibida"
      },
      {
        "id": "D",
        "texto": "Não existe diferença entre elas"
      }
    ]
  },
  {
    "id": 28,
    "pergunta": "Na apólice de Responsabilidade Civil Geral Comercial (CGL), o que cobre a Coverage B (Personal and Advertising Injury)?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Um cliente que escorrega e se machuca dentro da loja"
      },
      {
        "id": "B",
        "texto": "Difamação (libel/slander), prisão indevida, violação de privacidade ou infração de direitos autorais em anúncios da empresa"
      },
      {
        "id": "C",
        "texto": "Batida do caminhão de entrega da empresa"
      },
      {
        "id": "D",
        "texto": "Incêndio no estoque da loja"
      }
    ]
  },
  {
    "id": 29,
    "pergunta": "Qual é a diferença entre uma apólice CGL à base de 'Occurrence' (Ocorrência) e uma 'Claims-Made' (Reclamação)?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "Occurrence cobre danos ocorridos durante a vigência da apólice independentemente de quando o processo for aberto; Claims-Made exige que a reclamação seja feita durante a vigência (ou ERP) e após a data retroativa"
      },
      {
        "id": "B",
        "texto": "Occurrence cobre apenas veículos; Claims-Made cobre apenas imóveis"
      },
      {
        "id": "C",
        "texto": "Claims-Made nunca possui data retroativa"
      },
      {
        "id": "D",
        "texto": "Occurrence só vale se o cliente avisar no mesmo dia"
      }
    ]
  },
  {
    "id": 30,
    "pergunta": "Na apólice Commercial Auto, qual símbolo de cobertura oferece a proteção mais ampla de responsabilidade civil ('Any Auto' - qualquer veículo próprio, alugado ou não-próprio)?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "Symbol 1"
      },
      {
        "id": "B",
        "texto": "Symbol 2"
      },
      {
        "id": "C",
        "texto": "Symbol 7"
      },
      {
        "id": "D",
        "texto": "Symbol 9"
      }
    ]
  },
  {
    "id": 31,
    "pergunta": "O que cobre a cobertura comercial de Business Income (Lucros Cessantes / Interrupção de Negócios)?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "O custo de reconstrução das paredes do prédio"
      },
      {
        "id": "B",
        "texto": "Multas fiscais da empresa"
      },
      {
        "id": "C",
        "texto": "O lucro líquido que a empresa deixaria de ganhar mais as despesas operacionais fixas contínuas (como folha de pagamento) durante o período de restauração após um dano físico coberto"
      },
      {
        "id": "D",
        "texto": "Queda nas vendas causada por crise econômica sem dano físico"
      }
    ]
  },
  {
    "id": 32,
    "pergunta": "Pela lei de Massachusetts (M.G.L. c. 152), quais empresas são obrigadas a ter seguro Workers' Compensation (Acidentes de Trabalho)?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "Apenas empresas com 50 ou mais funcionários"
      },
      {
        "id": "B",
        "texto": "Apenas construtoras e fábricas"
      },
      {
        "id": "C",
        "texto": "Todos os empregadores em Massachusetts com 1 ou mais funcionários (em tempo integral ou parcial)"
      },
      {
        "id": "D",
        "texto": "Apenas empresas com faturamento acima de $1 milhão"
      }
    ]
  },
  {
    "id": 33,
    "pergunta": "O que é a doutrina do 'Exclusive Remedy' (Remédio Exclusivo) no seguro Workers' Compensation?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "Em troca dos benefícios legais garantidos sem discussão de culpa pelo Workers' Comp, o funcionário acidentado no trabalho não pode processar o empregador na justiça comum"
      },
      {
        "id": "B",
        "texto": "O funcionário só pode ir a um único médico indicado pelo governo"
      },
      {
        "id": "C",
        "texto": "A seguradora nunca paga despesas médicas"
      },
      {
        "id": "D",
        "texto": "A empresa não precisa de nenhum outro seguro"
      }
    ]
  },
  {
    "id": 34,
    "pergunta": "Qual ramo de seguro comercial cobre mercadorias em trânsito, equipamentos móveis de construção, ferramentas de empreiteiros e bens de clientes sob guarda (bailee)?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "Ocean Marine"
      },
      {
        "id": "B",
        "texto": "Surety Bond"
      },
      {
        "id": "C",
        "texto": "Commercial Inland Marine"
      },
      {
        "id": "D",
        "texto": "Personal Umbrella"
      }
    ]
  },
  {
    "id": 35,
    "pergunta": "Em um Surety Bond (Seguro Garantia / Fiança), quem são as três partes envolvidas?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Segurado, Seguradora e Beneficiário"
      },
      {
        "id": "B",
        "texto": "Principal (quem tem a obrigação de cumprir o contrato), Obligee (quem está protegido pela garantia) e Surety (a seguradora que garante o cumprimento)"
      },
      {
        "id": "C",
        "texto": "Locador, Locatário e Banco"
      },
      {
        "id": "D",
        "texto": "Motorista, Policial e Avaliador"
      }
    ]
  },
  {
    "id": 36,
    "pergunta": "Quando deve existir o 'Interesse Segurável' (Insurable Interest) em contratos de seguros de Propriedade e Responsabilidade Civil (Property & Casualty)?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Apenas no momento da assinatura da proposta"
      },
      {
        "id": "B",
        "texto": "No momento da ocorrência do sinistro (at the time of loss)"
      },
      {
        "id": "C",
        "texto": "Apenas após o pagamento da indenização"
      },
      {
        "id": "D",
        "texto": "Não é exigido em seguros patrimoniais"
      }
    ]
  },
  {
    "id": 37,
    "pergunta": "O que é um 'Binder' no seguro de automóvel, residencial ou empresarial?",
    "respostaCorreta": "A",
    "opcoes": [
      {
        "id": "A",
        "texto": "Um contrato temporário (verbal ou escrito) que garante cobertura imediata enquanto a apólice formal está sendo emitida"
      },
      {
        "id": "B",
        "texto": "Uma carta de cancelamento da apólice"
      },
      {
        "id": "C",
        "texto": "O recibo da franquia paga na oficina"
      },
      {
        "id": "D",
        "texto": "Uma exclusão permanente de enchente"
      }
    ]
  },
  {
    "id": 38,
    "pergunta": "Pela lei de Massachusetts (M.G.L. c. 176D), o que significam 'Rebating' e 'Twisting' (práticas comerciais desleais proibidas)?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "Vender seguro de carro e casa juntos com desconto oficial da seguradora"
      },
      {
        "id": "B",
        "texto": "Cancelar uma apólice por falta de pagamento"
      },
      {
        "id": "C",
        "texto": "Rebating é oferecer vantagens/devoluções ilegais fora da apólice para fechar venda; Twisting é distorcer informações para fazer o cliente cancelar uma apólice vigente em seu prejuízo"
      },
      {
        "id": "D",
        "texto": "Comparar cotações de três seguradoras diferentes"
      }
    ]
  },
  {
    "id": 39,
    "pergunta": "Quantos créditos de Educação Continuada (CE) um corretor/produtor de seguros residente em Massachusetts precisa concluir para renovar sua licença?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "20 créditos a cada 2 anos"
      },
      {
        "id": "B",
        "texto": "30 créditos na primeira renovação e 15 nas seguintes"
      },
      {
        "id": "C",
        "texto": "60 créditos (incluindo 3 de Ética) na PRIMEIRA renovação de 3 anos, e 45 créditos (incluindo 3 de Ética) nas renovações seguintes"
      },
      {
        "id": "D",
        "texto": "Não há exigência de educação continuada"
      }
    ]
  },
  {
    "id": 40,
    "pergunta": "Qual é o prazo máximo para um produtor licenciado em Massachusetts notificar o Commissioner of Insurance sobre mudança de endereço residencial, comercial ou nome legal?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "10 dias"
      },
      {
        "id": "B",
        "texto": "30 dias"
      },
      {
        "id": "C",
        "texto": "60 dias"
      },
      {
        "id": "D",
        "texto": "1 ano"
      }
    ]
  }
];

const bancoES: Pergunta[] = [
  {
    "id": 1,
    "pergunta": "A partir del 1 de julio de 2025, ¿cuáles son los límites mínimos obligatorios de Lesiones Corporales a Terceros (Part 1 - Bodily Injury to Others) en Massachusetts?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "$20,000 por persona / $40,000 por accidente"
      },
      {
        "id": "B",
        "texto": "$15,000 por persona / $30,000 por accidente"
      },
      {
        "id": "C",
        "texto": "$25,000 por persona / $50,000 por accidente"
      },
      {
        "id": "D",
        "texto": "$50,000 por persona / $100,000 por accidente"
      }
    ]
  },
  {
    "id": 2,
    "pergunta": "¿Cuál es el límite mínimo obligatorio para Daños a la Propiedad de Terceros (Part 4 - Property Damage) en Massachusetts desde el 1 de julio de 2025?",
    "respostaCorreta": "D",
    "opcoes": [
      {
        "id": "A",
        "texto": "$5,000 por accidente"
      },
      {
        "id": "B",
        "texto": "$10,000 por accidente"
      },
      {
        "id": "C",
        "texto": "$25,000 por accidente"
      },
      {
        "id": "D",
        "texto": "$30,000 por accidente"
      }
    ]
  },
  {
    "id": 3,
    "pergunta": "¿Cuál es el límite obligatorio de Protección contra Lesiones Personales (PIP - Part 2) y qué porcentaje de salarios perdidos cubre?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "$5,000 por persona y 50% de salarios perdidos"
      },
      {
        "id": "B",
        "texto": "$8,000 por persona y 75% de salarios perdidos"
      },
      {
        "id": "C",
        "texto": "$10,000 por persona y 80% de salarios perdidos"
      },
      {
        "id": "D",
        "texto": "$25,000 por persona y 100% de salarios perdidos"
      }
    ]
  },
  {
    "id": 4,
    "pergunta": "Bajo la ley No-Fault de Massachusetts, una persona lesionada no puede demandar por dolor y sufrimiento a menos que los gastos médicos superen:",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "$500"
      },
      {
        "id": "B",
        "texto": "$1,000"
      },
      {
        "id": "C",
        "texto": "$2,000 (o exista fractura, desfiguración permanente grave o pérdida de un miembro)"
      },
      {
        "id": "D",
        "texto": "$8,000"
      }
    ]
  },
  {
    "id": 5,
    "pergunta": "Según la regla de negligencia comparativa modificada de Massachusetts, ¿con qué porcentaje de culpa pierde un conductor todo derecho a reclamar daños?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "1% o más de culpa"
      },
      {
        "id": "B",
        "texto": "50% o más de culpa"
      },
      {
        "id": "C",
        "texto": "51% o más de culpa (más del 50%)"
      },
      {
        "id": "D",
        "texto": "75% o más de culpa"
      }
    ]
  },
  {
    "id": 6,
    "pergunta": "¿Qué 4 coberturas están sujetas a los puntos o descuentos del Safe Driver Insurance Plan (SDIP) en Massachusetts?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Parts 1, 3, 5 y 9"
      },
      {
        "id": "B",
        "texto": "Part 1 (Bodily Injury), Part 2 (PIP), Part 4 (Property Damage) y Part 7 (Collision)"
      },
      {
        "id": "C",
        "texto": "Part 7, Part 8, Part 9 y Part 11"
      },
      {
        "id": "D",
        "texto": "Todas las 12 partes de la póliza"
      }
    ]
  },
  {
    "id": 7,
    "pergunta": "¿Cuántos días de aviso previo por escrito debe dar una aseguradora para cancelar una póliza obligatoria de automóvil en Massachusetts?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "5 días"
      },
      {
        "id": "B",
        "texto": "10 días"
      },
      {
        "id": "C",
        "texto": "20 días"
      },
      {
        "id": "D",
        "texto": "45 días"
      }
    ]
  },
  {
    "id": 8,
    "pergunta": "¿Qué formulario residencial (Homeowners) es el estándar 'Special Form' (riesgos abiertos para la vivienda y riesgos nombrados para bienes personales)?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "HO-2"
      },
      {
        "id": "B",
        "texto": "HO-3"
      },
      {
        "id": "C",
        "texto": "HO-4 (Inquilinos)"
      },
      {
        "id": "D",
        "texto": "HO-6 (Condominios)"
      }
    ]
  },
  {
    "id": 9,
    "pergunta": "¿Cuál es el requisito estándar de coaseguro (Coinsurance) para recibir el costo de reemplazo total en una vivienda?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "50% del valor de reemplazo"
      },
      {
        "id": "B",
        "texto": "60% del valor de reemplazo"
      },
      {
        "id": "C",
        "texto": "80% del valor de reemplazo"
      },
      {
        "id": "D",
        "texto": "100% del valor del terreno"
      }
    ]
  },
  {
    "id": 10,
    "pergunta": "¿Qué peligro está EXCLUIDO en una póliza residencial estándar HO-3 y requiere una póliza separada a través del NFIP (con espera de 30 días)?",
    "respostaCorreta": "D",
    "opcoes": [
      {
        "id": "A",
        "texto": "Incendio y rayo"
      },
      {
        "id": "B",
        "texto": "Viento y granizo"
      },
      {
        "id": "C",
        "texto": "Robo y vandalismo"
      },
      {
        "id": "D",
        "texto": "Inundación (Flood)"
      }
    ]
  },
  {
    "id": 11,
    "pergunta": "¿Qué es una Businessowners Policy (BOP) en seguros comerciales?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Una póliza exclusiva de compensación laboral"
      },
      {
        "id": "B",
        "texto": "Una póliza paquete para pequeñas y medianas empresas elegibles que combina Propiedad Comercial, Responsabilidad Civil General (CGL) e Interrupción de Negocios"
      },
      {
        "id": "C",
        "texto": "Un seguro de vida grupal"
      },
      {
        "id": "D",
        "texto": "Un seguro personal para condominios"
      }
    ]
  },
  {
    "id": 12,
    "pergunta": "En una póliza de Responsabilidad Civil General Comercial (CGL), ¿qué cubre la Coverage B (Personal and Advertising Injury)?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Un cliente que resbala en el piso mojado de la tienda"
      },
      {
        "id": "B",
        "texto": "Difamación (libel/slander), arresto falso o infracción de derechos de autor en publicidad de la empresa"
      },
      {
        "id": "C",
        "texto": "Daños al camión de reparto de la empresa"
      },
      {
        "id": "D",
        "texto": "Incendio en el almacén"
      }
    ]
  },
  {
    "id": 13,
    "pergunta": "Según la ley de Massachusetts (M.G.L. c. 152), ¿qué empleadores están obligados a tener seguro de Workers' Compensation?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "Solo empresas con 50 o más empleados"
      },
      {
        "id": "B",
        "texto": "Solo empresas de construcción"
      },
      {
        "id": "C",
        "texto": "Todos los empleadores en Massachusetts con 1 o más empleados (tiempo completo o parcial)"
      },
      {
        "id": "D",
        "texto": "Solo empresas con ventas superiores a $1 millón"
      }
    ]
  },
  {
    "id": 14,
    "pergunta": "¿Cuándo debe existir el 'Interés Asegurable' (Insurable Interest) en los seguros de Propiedad y Responsabilidad Civil (Property & Casualty)?",
    "respostaCorreta": "B",
    "opcoes": [
      {
        "id": "A",
        "texto": "Solo al firmar la solicitud"
      },
      {
        "id": "B",
        "texto": "En el momento de la pérdida (at the time of loss)"
      },
      {
        "id": "C",
        "texto": "Solo después de pagar el reclamo"
      },
      {
        "id": "D",
        "texto": "No se requiere en seguros comerciales"
      }
    ]
  },
  {
    "id": 15,
    "pergunta": "¿Cuántos créditos de Educación Continua (CE) debe completar un productor de seguros residente en Massachusetts para renovar su licencia?",
    "respostaCorreta": "C",
    "opcoes": [
      {
        "id": "A",
        "texto": "20 créditos cada 2 años"
      },
      {
        "id": "B",
        "texto": "30 créditos en la primera renovación"
      },
      {
        "id": "C",
        "texto": "60 créditos (incluyendo 3 de Ética) en la PRIMERA renovación de 3 años, y 45 créditos (3 de Ética) en las siguientes"
      },
      {
        "id": "D",
        "texto": "No se requiere educación continua"
      }
    ]
  }
];

function embaralhar(array: Pergunta[]): Pergunta[] {
  const copia = [...array];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export default function HomeScreen() {
  const [tela, setTela] = useState<'home' | 'quiz' | 'res'>('home');
  const [idioma, setIdioma] = useState<'pt' | 'en' | 'es'>('en');
  const [modoCompleto, setModoCompleto] = useState<boolean>(true);
  const [lista, setLista] = useState<Pergunta[]>([]);
  const [idx, setIdx] = useState<number>(0);
  const [pts, setPts] = useState<number>(0);
  const [respostas, setRespostas] = useState<{ [key: number]: string }>({});

  const iniciar = (lang: 'pt' | 'en' | 'es') => {
    const base = lang === 'pt' ? bancoPT : lang === 'es' ? bancoES : bancoEN;
    const embaralhadas = embaralhar(base);
    const selecionadas = modoCompleto ? embaralhadas : embaralhadas.slice(0, 25);

    setIdioma(lang);
    setLista(selecionadas);
    setIdx(0);
    setPts(0);
    setRespostas({});
    setTela('quiz');
  };

  const responder = (opcaoId: string) => {
    if (respostas[idx]) return;
    setRespostas((prev) => ({ ...prev, [idx]: opcaoId }));
    if (opcaoId === lista[idx].respostaCorreta) {
      setPts((prev) => prev + 1);
    }
  };

  const pular = () => {
    for (let i = idx + 1; i < lista.length; i++) {
      if (!respostas[i]) {
        setIdx(i);
        return;
      }
    }
    for (let i = 0; i < idx; i++) {
      if (!respostas[i]) {
        setIdx(i);
        return;
      }
    }
  };

  const voltar = () => {
    if (idx > 0) {
      setIdx(idx - 1);
    }
  };

  const proxima = () => {
    if (idx + 1 < lista.length) {
      setIdx(idx + 1);
    } else {
      const pulada = lista.findIndex((_, i) => !respostas[i]);
      if (pulada !== -1) {
        setIdx(pulada);
      } else {
        setTela('res');
      }
    }
  };

  // ---- TELA INICIAL (Select Language) ----
  if (tela === 'home') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <ScrollView contentContainerStyle={styles.homeWrapper}>
          <View style={styles.langCard}>
            <Text style={styles.globeIcon}>🌎</Text>
            <Text style={styles.langTitle}>Select Language</Text>
            <Text style={styles.langSubtitle}>
              Choose your language / Selecione o idioma
            </Text>
            <Text style={styles.examBadge}>
              Massachusetts Property &amp; Casualty (Auto, Home &amp; Business) Exam Prep
            </Text>

            <View style={styles.modeRow}>
              <TouchableOpacity
                style={[styles.modePill, !modoCompleto && styles.modePillActive]}
                onPress={() => setModoCompleto(false)}
              >
                <Text style={[styles.modePillTxt, !modoCompleto && styles.modePillTxtActive]}>
                  25 Questions (Quick)
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modePill, modoCompleto && styles.modePillActive]}
                onPress={() => setModoCompleto(true)}
              >
                <Text style={[styles.modePillTxt, modoCompleto && styles.modePillTxtActive]}>
                  Full Bank (All)
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.langBtn}
              onPress={() => iniciar('pt')}
            >
              <Text style={styles.langBtnTxt}>
                PORTUGUÊS ({modoCompleto ? bancoPT.length : 25} Questões)
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.langBtn}
              onPress={() => iniciar('en')}
            >
              <Text style={styles.langBtnTxt}>
                ENGLISH ({modoCompleto ? bancoEN.length : 25} Questions)
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.langBtn}
              onPress={() => iniciar('es')}
            >
              <Text style={styles.langBtnTxt}>
                ESPAÑOL ({bancoES.length} Preguntas)
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footerDisclaimer}>
            <Text style={styles.disclaimerTxt}>
              Independent study tool for Massachusetts Property &amp; Casualty Producer Exam. Not affiliated with MA DOI or Pearson VUE.
            </Text>
            <Text style={styles.disclaimerTxt}>
              Ferramenta de estudo independente para a prova Property &amp; Casualty (Auto, Residencial e Empresarial) de Massachusetts.
            </Text>
            <Text style={styles.disclaimerTxt}>
              Herramienta de estudio independiente para el examen Property &amp; Casualty de Massachusetts. No está afiliada a MA DOI ni a Pearson VUE.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ---- TELA DE RESULTADO E REVISÃO ----
  if (tela === 'res') {
    const total = lista.length;
    const porcentagem = total > 0 ? Math.round((pts / total) * 100) : 0;
    const aprovado = porcentagem >= 70;

    const erros: ErroRegistro[] = lista
      .map((p, i) => ({ p, idxExibicao: i + 1, m: respostas[i] || null }))
      .filter((item) => item.m !== item.p.respostaCorreta);

    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View
            style={[
              styles.resBanner,
              {
                backgroundColor: aprovado ? '#ECFDF5' : '#FEF2F2',
                borderColor: aprovado ? '#10B981' : '#EF4444',
              },
            ]}
          >
            <Text style={[styles.resStatus, { color: aprovado ? '#059669' : '#DC2626' }]}>
              {idioma === 'en'
                ? aprovado
                  ? 'PASSED! (70%+ SCORE)'
                  : 'KEEP STUDYING'
                : idioma === 'es'
                ? aprovado
                  ? '¡APROBADO! (70%+)'
                  : 'SIGUE PRACTICANDO'
                : aprovado
                ? 'APROVADO! (70%+)'
                : 'CONTINUE ESTUDANDO'}
            </Text>
            <Text style={styles.resScore}>
              {pts} / {total} ({porcentagem}%)
            </Text>
            <Text style={styles.resSub}>
              {idioma === 'en'
                ? 'Massachusetts DOI passing standard: 70%'
                : idioma === 'es'
                ? 'Puntaje mínimo de aprobación: 70%'
                : 'Nota mínima de aprovação: 70%'}
            </Text>
          </View>

          <TouchableOpacity style={styles.langBtn} onPress={() => setTela('home')}>
            <Text style={styles.langBtnTxt}>
              {idioma === 'en'
                ? 'SELECT LANGUAGE / NEW EXAM'
                : idioma === 'es'
                ? 'CAMBIAR IDIOMA / NUEVO EXAMEN'
                : 'ESCOLHER IDIOMA / NOVO SIMULADO'}
            </Text>
          </TouchableOpacity>

          <Text style={styles.revisaoTitulo}>
            {erros.length === 0
              ? idioma === 'en'
                ? 'Perfect! You answered all questions correctly.'
                : idioma === 'es'
                ? '¡Perfecto! Respondiste todas las preguntas correctamente.'
                : 'Perfeito! Você acertou todas as questões.'
              : idioma === 'en'
              ? `Review Missed & Skipped Questions (${erros.length})`
              : idioma === 'es'
              ? `Revisión de Preguntas Falladas o Saltadas (${erros.length})`
              : `Revisão de Questões Erradas ou Puladas (${erros.length})`}
          </Text>

          {erros.map((item) => {
            const opcaoCorretaObj = item.p.opcoes.find((o) => o.id === item.p.respostaCorreta);
            const opcaoMarcadaObj = item.p.opcoes.find((o) => o.id === item.m);

            return (
              <View key={item.idxExibicao} style={styles.cardErro}>
                <Text style={styles.erroNum}>
                  {idioma === 'en'
                    ? `Question #${item.idxExibicao}`
                    : idioma === 'es'
                    ? `Pregunta #${item.idxExibicao}`
                    : `Questão #${item.idxExibicao}`}
                </Text>
                <Text style={styles.erroPergunta}>{item.p.pergunta}</Text>

                <Text style={styles.erroMarcada}>
                  {idioma === 'en'
                    ? 'Your answer: '
                    : idioma === 'es'
                    ? 'Tu respuesta: '
                    : 'Sua resposta: '}
                  {item.m
                    ? `${item.m}) ${opcaoMarcadaObj ? opcaoMarcadaObj.texto : ''}`
                    : idioma === 'en'
                    ? 'Skipped (Not answered)'
                    : idioma === 'es'
                    ? 'Saltada (Sin responder)'
                    : 'Pulada (Não respondida)'}
                </Text>

                <Text style={styles.erroCorreta}>
                  {idioma === 'en'
                    ? 'Correct answer: '
                    : idioma === 'es'
                    ? 'Respuesta correcta: '
                    : 'Resposta correta: '}
                  {`${item.p.respostaCorreta}) ${opcaoCorretaObj ? opcaoCorretaObj.texto : ''}`}
                </Text>
              </View>
            );
          })}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ---- TELA DO QUIZ ----
  const qAtu = lista[idx];
  if (!qAtu) return null;

  const sel = respostas[idx] || null;
  const totalRespondidas = Object.keys(respostas).length;
  const puladasRestantes = lista.length - totalRespondidas;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <View>
          <Text style={styles.headerProgresso}>
            {idioma === 'en'
              ? `Question ${idx + 1} of ${lista.length}`
              : idioma === 'es'
              ? `Pregunta ${idx + 1} de ${lista.length}`
              : `Questão ${idx + 1} de ${lista.length}`}
          </Text>
          <Text style={styles.headerSub}>
            {idioma === 'en'
              ? `Answered: ${totalRespondidas} | Score: ${pts}`
              : idioma === 'es'
              ? `Respondidas: ${totalRespondidas} | Aciertos: ${pts}`
              : `Respondidas: ${totalRespondidas} | Acertos: ${pts}`}
          </Text>
        </View>

        <TouchableOpacity style={styles.btnFinalizar} onPress={() => setTela('res')}>
          <Text style={styles.txtFinalizar}>
            {idioma === 'en' ? 'Finish' : idioma === 'es' ? 'Finalizar' : 'Finalizar'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.cardPergunta}>
          <Text style={styles.perguntaTxt}>{qAtu.pergunta}</Text>
        </View>

        {qAtu.opcoes.map((o) => {
          const jaRespondeu = sel !== null;
          const eCorreta = o.id === qAtu.respostaCorreta;
          const eSelecionada = sel === o.id;

          let corFundo = '#FFFFFF';
          let corBorda = '#E2E8F0';
          let corTexto = '#1E293B';

          if (jaRespondeu) {
            if (eCorreta) {
              corFundo = '#10B981';
              corBorda = '#059669';
              corTexto = '#FFFFFF';
            } else if (eSelecionada) {
              corFundo = '#EF4444';
              corBorda = '#DC2626';
              corTexto = '#FFFFFF';
            }
          }

          return (
            <TouchableOpacity
              key={o.id}
              style={[styles.opt, { backgroundColor: corFundo, borderColor: corBorda }]}
              onPress={() => responder(o.id)}
              disabled={jaRespondeu}
            >
              <Text
                style={[
                  styles.optTxt,
                  {
                    color: corTexto,
                    fontWeight: jaRespondeu && (eCorreta || eSelecionada) ? '700' : '400',
                  },
                ]}
              >
                {o.id}) {o.texto}
              </Text>
            </TouchableOpacity>
          );
        })}

        <View style={styles.navRow}>
          {idx > 0 && (
            <TouchableOpacity
              style={[styles.navBtn, { backgroundColor: '#64748B' }]}
              onPress={voltar}
            >
              <Text style={styles.langBtnTxt}>
                {idioma === 'en' ? 'BACK' : idioma === 'es' ? 'ATRÁS' : 'VOLTAR'}
              </Text>
            </TouchableOpacity>
          )}

          {!sel ? (
            <TouchableOpacity
              style={[styles.navBtn, { backgroundColor: '#F59E0B' }]}
              onPress={pular}
              disabled={puladasRestantes <= 1}
            >
              <Text style={styles.langBtnTxt}>
                {idioma === 'en' ? 'SKIP' : idioma === 'es' ? 'SALTAR' : 'PULAR'}
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.navBtn, { backgroundColor: '#2563EB' }]}
              onPress={proxima}
            >
              <Text style={styles.langBtnTxt}>
                {idx + 1 === lista.length
                  ? puladasRestantes > 0
                    ? idioma === 'en'
                      ? 'GO TO SKIPPED'
                      : idioma === 'es'
                      ? 'IR A SALTADAS'
                      : 'IR PARA PULADAS'
                    : idioma === 'en'
                    ? 'FINISH EXAM'
                    : idioma === 'es'
                    ? 'FINALIZAR'
                    : 'FINALIZAR'
                  : idioma === 'en'
                  ? 'NEXT'
                  : idioma === 'es'
                  ? 'SIGUIENTE'
                  : 'PRÓXIMA'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  homeWrapper: {
    flexGrow: 1,
    justifyContent: 'space-between',
    padding: 20,
    paddingTop: 40,
    paddingBottom: 30,
  },
  langCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  globeIcon: {
    fontSize: 44,
    marginBottom: 12,
  },
  langTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 6,
  },
  langSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
    textAlign: 'center',
  },
  examBadge: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2563EB',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 16,
    textAlign: 'center',
  },
  modeRow: {
    flexDirection: 'row',
    backgroundColor: '#F1F5F9',
    borderRadius: 10,
    padding: 4,
    marginBottom: 18,
    width: '100%',
  },
  modePill: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  modePillActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },
  modePillTxt: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  modePillTxtActive: {
    color: '#1E293B',
    fontWeight: '700',
  },
  langBtn: {
    width: '100%',
    backgroundColor: '#2563EB',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  langBtnTxt: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
    letterSpacing: 0.5,
  },
  footerDisclaimer: {
    marginTop: 32,
    alignItems: 'center',
    gap: 8,
  },
  disclaimerTxt: {
    fontSize: 11,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  headerProgresso: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  headerSub: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  btnFinalizar: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  txtFinalizar: {
    color: '#DC2626',
    fontWeight: '700',
    fontSize: 14,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  cardPergunta: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  perguntaTxt: {
    fontSize: 17,
    fontWeight: '600',
    color: '#0F172A',
    lineHeight: 24,
  },
  opt: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1.5,
    marginBottom: 12,
  },
  optTxt: {
    fontSize: 15,
    lineHeight: 21,
  },
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    gap: 10,
  },
  navBtn: {
    flex: 1,
    paddingVertical: 15,
    paddingHorizontal: 18,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resBanner: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1.5,
    alignItems: 'center',
    marginBottom: 16,
  },
  resStatus: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 6,
  },
  resScore: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0F172A',
  },
  resSub: {
    fontSize: 13,
    color: '#475569',
    marginTop: 4,
  },
  revisaoTitulo: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 14,
    marginBottom: 12,
  },
  cardErro: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  erroNum: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    marginBottom: 4,
  },
  erroPergunta: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
    marginBottom: 8,
  },
  erroMarcada: {
    fontSize: 14,
    color: '#DC2626',
    marginBottom: 4,
  },
  erroCorreta: {
    fontSize: 14,
    color: '#059669',
    fontWeight: '600',
  },
});
