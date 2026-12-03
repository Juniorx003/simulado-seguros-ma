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
    id: 1,
    pergunta: "Effective July 1, 2025, what are the minimum compulsory Bodily Injury to Others (Part 1) limits in Massachusetts?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "$20,000 per person / $40,000 per accident" },
      { id: "B", texto: "$15,000 per person / $30,000 per accident" },
      { id: "C", texto: "$25,000 per person / $50,000 per accident" },
      { id: "D", texto: "$50,000 per person / $100,000 per accident" }
    ]
  },
  {
    id: 2,
    pergunta: "What is the minimum compulsory limit for Damage to Someone Else's Property (Part 4) in Massachusetts for policies issued or renewed on or after July 1, 2025?",
    respostaCorreta: "D",
    opcoes: [
      { id: "A", texto: "$5,000 per accident" },
      { id: "B", texto: "$10,000 per accident" },
      { id: "C", texto: "$25,000 per accident" },
      { id: "D", texto: "$30,000 per accident" }
    ]
  },
  {
    id: 3,
    pergunta: "What is the compulsory limit for Personal Injury Protection (PIP - Part 2) per person per accident in Massachusetts?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "$5,000 per person" },
      { id: "B", texto: "$8,000 per person" },
      { id: "C", texto: "$10,000 per person" },
      { id: "D", texto: "$25,000 per person" }
    ]
  },
  {
    id: 4,
    pergunta: "What percentage of lost wages does Massachusetts Personal Injury Protection (PIP) reimburse up to the $8,000 limit?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "50% of lost wages" },
      { id: "B", texto: "60% of lost wages" },
      { id: "C", texto: "75% of lost wages" },
      { id: "D", texto: "100% of lost wages" }
    ]
  },
  {
    id: 5,
    pergunta: "Which four coverages make up the Compulsory Insurance section (Parts 1–4) of a standard Massachusetts Auto Policy?",
    respostaCorreta: "A",
    opcoes: [
      { id: "A", texto: "Bodily Injury to Others, PIP, Bodily Injury Caused by an Uninsured Auto, and Damage to Someone Else's Property" },
      { id: "B", texto: "Bodily Injury to Others, Collision, Comprehensive, and Towing & Labor" },
      { id: "C", texto: "PIP, Medical Payments, Underinsured Motorist, and Property Damage" },
      { id: "D", texto: "Optional Bodily Injury, Collision, Limited Collision, and Uninsured Motorist" }
    ]
  },
  {
    id: 6,
    pergunta: "What are the minimum compulsory limits for Bodily Injury Caused by an Uninsured Auto (Part 3) in Massachusetts?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "$20,000 per person / $40,000 per accident" },
      { id: "B", texto: "$25,000 per person / $50,000 per accident" },
      { id: "C", texto: "$30,000 per person / $60,000 per accident" },
      { id: "D", texto: "It is not a compulsory coverage in Massachusetts" }
    ]
  },
  {
    id: 7,
    pergunta: "In Massachusetts, is Bodily Injury Caused by an Underinsured Auto (Part 12) compulsory or optional?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "Compulsory at $25,000/$50,000" },
      { id: "B", texto: "Optional (must be elected by the policyholder)" },
      { id: "C", texto: "Compulsory only for commercial vehicles" },
      { id: "D", texto: "Included automatically under Part 2 (PIP)" }
    ]
  },
  {
    id: 8,
    pergunta: "Under Massachusetts No-Fault law, an injured person cannot sue an at-fault driver for pain and suffering unless medical expenses exceed what dollar threshold (or a statutory exception applies)?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "$500" },
      { id: "B", texto: "$1,000" },
      { id: "C", texto: "$2,000" },
      { id: "D", texto: "$8,000" }
    ]
  },
  {
    id: 9,
    pergunta: "Which of the following injuries allows a claimant in Massachusetts to sue for pain and suffering even if medical bills are under $2,000?",
    respostaCorreta: "D",
    opcoes: [
      { id: "A", texto: "Minor whiplash with 2 weeks of physical therapy" },
      { id: "B", texto: "Temporary bruising on the arm" },
      { id: "C", texto: "Mild sprained ankle" },
      { id: "D", texto: "A bone fracture, permanent serious disfigurement, or loss of a body member" }
    ]
  },
  {
    id: 10,
    pergunta: "How does Part 2 (PIP) coordinate with private health insurance in Massachusetts?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "PIP pays all medical bills up to $8,000 regardless of health insurance" },
      { id: "B", texto: "PIP pays the first $2,000 of medical expenses, after which bills are submitted to the injured person's health insurance; PIP covers bills not paid by health insurance up to $8,000" },
      { id: "C", texto: "Health insurance always pays first from dollar one" },
      { id: "D", texto: "PIP only covers lost wages and never pays medical bills" }
    ]
  },
  {
    id: 11,
    pergunta: "Under Massachusetts modified comparative negligence rules, at what percentage of fault is a claimant completely barred from recovering damages from the other party?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "1% or more at fault" },
      { id: "B", texto: "50% or more at fault" },
      { id: "C", texto: "51% or more at fault (more than 50%)" },
      { id: "D", texto: "75% or more at fault" }
    ]
  },
  {
    id: 12,
    pergunta: "Does Compulsory Bodily Injury to Others (Part 1) cover injuries to guests riding inside your own car, or accidents occurring outside Massachusetts?",
    respostaCorreta: "A",
    opcoes: [
      { id: "A", texto: "No; Part 1 excludes guest occupants in your car and applies only to accidents within Massachusetts" },
      { id: "B", texto: "Yes; Part 1 covers all passengers and applies anywhere in the United States and Canada" },
      { id: "C", texto: "It covers guests in Massachusetts, but excludes pedestrians" },
      { id: "D", texto: "It covers out-of-state accidents, but excludes guest occupants" }
    ]
  },
  {
    id: 13,
    pergunta: "Which optional coverage on a Massachusetts Auto Policy extends bodily injury liability protection to guest occupants in your vehicle and to accidents occurring anywhere in the U.S. or Canada?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "Part 2 – Personal Injury Protection" },
      { id: "B", texto: "Part 5 – Optional Bodily Injury to Others" },
      { id: "C", texto: "Part 6 – Medical Payments" },
      { id: "D", texto: "Part 9 – Comprehensive" }
    ]
  },
  {
    id: 14,
    pergunta: "Which four coverages on a Massachusetts private passenger auto policy are subject to Safe Driver Insurance Plan (SDIP) surcharge or credit adjustments?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "Parts 1, 3, 5, and 9" },
      { id: "B", texto: "Part 1 (Bodily Injury), Part 2 (PIP), Part 4 (Property Damage), and Part 7 (Collision)" },
      { id: "C", texto: "Part 7 (Collision), Part 8 (Limited Collision), Part 9 (Comprehensive), and Part 11 (Towing)" },
      { id: "D", texto: "All 12 parts of the Massachusetts Auto Policy" }
    ]
  },
  {
    id: 15,
    pergunta: "Under the Massachusetts Safe Driver Insurance Plan (SDIP), what is the policy experience review period and how long does a surchargeable incident remain surchargeable?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "3-year review / 3-year surcharge" },
      { id: "B", texto: "6-year experience review / 5-year surcharge period" },
      { id: "C", texto: "7-year review / 6-year surcharge" },
      { id: "D", texto: "10-year review / 7-year surcharge" }
    ]
  },
  {
    id: 16,
    pergunta: "Under the Massachusetts Safe Driver Insurance Plan (SDIP), how many surcharge points are assigned for a Minor Traffic Law Violation?",
    respostaCorreta: "A",
    opcoes: [
      { id: "A", texto: "2 points" },
      { id: "B", texto: "3 points" },
      { id: "C", texto: "4 points" },
      { id: "D", texto: "5 points" }
    ]
  },
  {
    id: 17,
    pergunta: "Under the Massachusetts SDIP, how many surcharge points are assigned for a Minor At-Fault Accident?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "2 points" },
      { id: "B", texto: "3 points" },
      { id: "C", texto: "4 points" },
      { id: "D", texto: "5 points" }
    ]
  },
  {
    id: 18,
    pergunta: "Under the Massachusetts SDIP, how many surcharge points are assigned for a Major At-Fault Accident?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "2 points" },
      { id: "B", texto: "3 points" },
      { id: "C", texto: "4 points" },
      { id: "D", texto: "5 points" }
    ]
  },
  {
    id: 19,
    pergunta: "Under the Massachusetts SDIP, how many surcharge points are assigned for a Major Traffic Law Violation (such as OUI or driving with a suspended license)?",
    respostaCorreta: "D",
    opcoes: [
      { id: "A", texto: "2 points" },
      { id: "B", texto: "3 points" },
      { id: "C", texto: "4 points" },
      { id: "D", texto: "5 points" }
    ]
  },
  {
    id: 20,
    pergunta: "To qualify for the SDIP 'Excellent Driver Discount Plus' (Code 99), an operator must have at least how many years of driving experience with zero surchargeable incidents?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "3 years" },
      { id: "B", texto: "5 years" },
      { id: "C", texto: "6 years" },
      { id: "D", texto: "10 years" }
    ]
  },
  {
    id: 21,
    pergunta: "Under the SDIP 'Clean in 3' provision, an operator's surcharge points are reduced by 1 point per incident if they have 3 or fewer incidents in 5 years, at least 3 years of driving experience, and the most recent surcharge date is at least:",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "1 year before the policy effective date" },
      { id: "B", texto: "3 years before the policy effective date" },
      { id: "C", texto: "5 years before the policy effective date" },
      { id: "D", texto: "6 years before the policy effective date" }
    ]
  },
  {
    id: 22,
    pergunta: "When does Optional Limited Collision (Part 8) in Massachusetts pay for collision damage to the insured vehicle?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "Regardless of who caused the accident" },
      { id: "B", texto: "Only when the vehicle is parked and unoccupied" },
      { id: "C", texto: "Only when the insured operator is 50% or less at fault in specific listed situations (such as an identified at-fault driver or rear-end collision)" },
      { id: "D", texto: "Only when damage is caused by theft, fire, or vandalism" }
    ]
  },
  {
    id: 23,
    pergunta: "Which coverage on a Massachusetts Auto Policy pays for damage to your vehicle caused by theft, fire, vandalism, glass breakage, flood, or hitting an animal?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "Part 4 – Damage to Someone Else's Property" },
      { id: "B", texto: "Part 7 – Collision" },
      { id: "C", texto: "Part 9 – Comprehensive" },
      { id: "D", texto: "Part 10 – Substitute Transportation" }
    ]
  },
  {
    id: 24,
    pergunta: "In Massachusetts, if you carry Comprehensive coverage (Part 9), how does the deductible apply to windshield or glass breakage claims?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "The full $500 deductible always applies" },
      { id: "B", texto: "Glass breakage is covered with no deductible unless the policyholder specifically elected a $100 glass deductible" },
      { id: "C", texto: "Glass is never covered under Comprehensive" },
      { id: "D", texto: "Only 50% of the glass replacement is covered" }
    ]
  },
  {
    id: 25,
    pergunta: "When adding Collision or Comprehensive coverage to a used private passenger vehicle in Massachusetts, for how many calendar days may the insurer defer the mandatory pre-insurance inspection?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "5 calendar days" },
      { id: "B", texto: "7 calendar days" },
      { id: "C", texto: "10 calendar days (excluding Sundays and legal holidays)" },
      { id: "D", texto: "30 calendar days" }
    ]
  },
  {
    id: 26,
    pergunta: "Which optional coverage reimburses you for renting a car or using public transit while your insured vehicle is being repaired due to a covered Collision or Comprehensive loss?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "Part 6 – Medical Payments" },
      { id: "B", texto: "Part 10 – Substitute Transportation" },
      { id: "C", texto: "Part 11 – Towing and Labor" },
      { id: "D", texto: "Part 12 – Underinsured Motorist" }
    ]
  },
  {
    id: 27,
    pergunta: "What is the Massachusetts Automobile Insurance Plan (MAIP)?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "A state-funded auto repair shop network" },
      { id: "B", texto: "The residual (involuntary) market mechanism that assigns private passenger auto insurance to eligible drivers unable to obtain coverage in the voluntary market" },
      { id: "C", texto: "An optional roadside assistance club" },
      { id: "D", texto: "The state agency that issues driver's licenses" }
    ]
  },
  {
    id: 28,
    pergunta: "Under Massachusetts law (M.G.L. c. 175, § 113A), how many days' advance written notice must an insurer give before cancelling a compulsory motor vehicle liability policy?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "5 days" },
      { id: "B", texto: "10 days" },
      { id: "C", texto: "20 days" },
      { id: "D", texto: "45 days" }
    ]
  },
  {
    id: 29,
    pergunta: "If an insured requests cancellation of their Massachusetts Auto Policy more than 30 days after the effective date (and is not selling the car or moving out of state), how is the return premium calculated?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "Pro rata (exact daily refund with no penalty)" },
      { id: "B", texto: "Short rate (retaining a small administrative penalty)" },
      { id: "C", texto: "No premium is ever refunded" },
      { id: "D", texto: "100% full refund" }
    ]
  },
  {
    id: 30,
    pergunta: "How does Part 6 (Medical Payments) differ from Part 2 (PIP) on a Massachusetts Auto Policy?",
    respostaCorreta: "A",
    opcoes: [
      { id: "A", texto: "Part 6 is optional, pays medical/funeral expenses regardless of fault (including in non-MA accidents), and does not pay lost wages" },
      { id: "B", texto: "Part 6 is compulsory and covers only property damage" },
      { id: "C", texto: "Part 6 pays 100% of lost wages for up to 5 years" },
      { id: "D", texto: "Part 6 applies only to pedestrians struck outside Massachusetts" }
    ]
  },
  {
    id: 31,
    pergunta: "How many days of automatic coverage does a newly acquired replacement vehicle receive under a Massachusetts Auto Policy?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "4 days" },
      { id: "B", texto: "7 days" },
      { id: "C", texto: "14 days (same coverages as the vehicle it replaced, provided the insurer is notified within 14 days)" },
      { id: "D", texto: "30 days" }
    ]
  },
  {
    id: 32,
    pergunta: "When an insurer pays a physical damage claim on a financed vehicle, who is named on the Declarations Page to protect the lender's financial interest?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "The Registrar of Motor Vehicles" },
      { id: "B", texto: "The insurance producer" },
      { id: "C", texto: "The Loss Payee (Lienholder)" },
      { id: "D", texto: "The Merit Rating Board" }
    ]
  },
  {
    id: 33,
    pergunta: "If an applicant intentionally misrepresents where a vehicle is garaged (e.g., listing a low-rate rural town while parking nightly in Boston) to obtain a lower premium, what may the insurer do?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "Nothing; garaging address does not affect coverage" },
      { id: "B", texto: "Deny optional coverage claims and/or cancel or void the policy for material misrepresentation" },
      { id: "C", texto: "Charge a $10 late fee only" },
      { id: "D", texto: "Transfer the policy to the RMV" }
    ]
  },
  {
    id: 34,
    pergunta: "Under a standard ISO Personal Auto Policy, what does a split limit of 100/300/50 mean?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "$100,000 property damage / $300,000 bodily injury per person / $50,000 medical payments" },
      { id: "B", texto: "$100,000 bodily injury per person / $300,000 bodily injury per accident / $50,000 property damage per accident" },
      { id: "C", texto: "$100,000 deductible / $300,000 collision / $50,000 comprehensive" },
      { id: "D", texto: "$100,000 combined single limit / $300,000 umbrella / $50,000 uninsured motorist" }
    ]
  },
  {
    id: 35,
    pergunta: "Under Part A (Liability) Supplementary Payments of a Personal Auto Policy, how much will the insurer pay for bail bonds required because of a covered accident?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "Up to $100" },
      { id: "B", texto: "Up to $250" },
      { id: "C", texto: "Up to $1,000" },
      { id: "D", texto: "Up to $2,500" }
    ]
  },
  {
    id: 36,
    pergunta: "Under Part A Supplementary Payments, up to how much per day will the insurer pay for loss of earnings when the insured attends hearings or trials at the insurer's request?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "$50 per day" },
      { id: "B", texto: "$100 per day" },
      { id: "C", texto: "$200 per day" },
      { id: "D", texto: "$500 per day" }
    ]
  },
  {
    id: 37,
    pergunta: "Which of the following is considered a 'Temporary Substitute Auto' under a Personal Auto Policy?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "A car the insured bought last month as a second vehicle" },
      { id: "B", texto: "A rental car used while the insured's covered auto is in the repair shop due to breakdown or accident" },
      { id: "C", texto: "A company car furnished for the insured's regular daily business use" },
      { id: "D", texto: "A motorcycle owned by the insured's spouse" }
    ]
  },
  {
    id: 38,
    pergunta: "Under Part D Transportation Expenses in a standard Personal Auto Policy, what is the standard limit for a rental car after a total theft of a covered auto?",
    respostaCorreta: "A",
    opcoes: [
      { id: "A", texto: "$20 per day up to a maximum of $600 (after a 48-hour waiting period)" },
      { id: "B", texto: "$50 per day up to $1,500 immediately" },
      { id: "C", texto: "$100 per day with no cap" },
      { id: "D", texto: "Zero coverage unless Collision is purchased" }
    ]
  },
  {
    id: 39,
    pergunta: "Which Homeowners policy form is the standard 'Special Form' that provides open-perils coverage on the dwelling (Coverage A) and other structures (Coverage B), and named-perils coverage on personal property (Coverage C)?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "HO-2 (Broad Form)" },
      { id: "B", texto: "HO-3 (Special Form)" },
      { id: "C", texto: "HO-4 (Contents Broad Form)" },
      { id: "D", texto: "HO-6 (Unit-Owners Form)" }
    ]
  },
  {
    id: 40,
    pergunta: "Which Homeowners policy form is designed specifically for tenants/renters who do not own the building?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "HO-2" },
      { id: "B", texto: "HO-3" },
      { id: "C", texto: "HO-4" },
      { id: "D", texto: "HO-8" }
    ]
  },
  {
    id: 41,
    pergunta: "Which Homeowners policy form is designed specifically for condominium unit owners?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "HO-3" },
      { id: "B", texto: "HO-4" },
      { id: "C", texto: "HO-6" },
      { id: "D", texto: "HO-8" }
    ]
  },
  {
    id: 42,
    pergunta: "Which Homeowners policy form provides open-perils coverage on BOTH the dwelling (Coverage A) and personal property (Coverage C)?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "HO-2" },
      { id: "B", texto: "HO-5 (Comprehensive Form)" },
      { id: "C", texto: "HO-6" },
      { id: "D", texto: "HO-8" }
    ]
  },
  {
    id: 43,
    pergunta: "Which Homeowners policy form is used for older or historic homes where the replacement cost far exceeds the market value, typically settling losses on a functional replacement cost or Actual Cash Value basis?",
    respostaCorreta: "D",
    opcoes: [
      { id: "A", texto: "HO-2" },
      { id: "B", texto: "HO-3" },
      { id: "C", texto: "HO-5" },
      { id: "D", texto: "HO-8 (Modified Coverage Form)" }
    ]
  },
  {
    id: 44,
    pergunta: "Under a standard HO-3 policy, Coverage B (Other Structures, such as a detached garage or fence) is automatically provided at what percentage of Coverage A (Dwelling)?",
    respostaCorreta: "A",
    opcoes: [
      { id: "A", texto: "10% of Coverage A" },
      { id: "B", texto: "20% of Coverage A" },
      { id: "C", texto: "30% of Coverage A" },
      { id: "D", texto: "50% of Coverage A" }
    ]
  },
  {
    id: 45,
    pergunta: "Under a standard HO-3 policy, Coverage C (Personal Property) is automatically set at what percentage of Coverage A (Dwelling)?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "10% of Coverage A" },
      { id: "B", texto: "30% of Coverage A" },
      { id: "C", texto: "50% of Coverage A" },
      { id: "D", texto: "75% of Coverage A" }
    ]
  },
  {
    id: 46,
    pergunta: "Under a standard HO-3 policy, Coverage D (Loss of Use / Additional Living Expense) is typically set at what percentage of Coverage A?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "10% of Coverage A" },
      { id: "B", texto: "30% of Coverage A" },
      { id: "C", texto: "50% of Coverage A" },
      { id: "D", texto: "100% of Coverage A" }
    ]
  },
  {
    id: 47,
    pergunta: "Under Section II of a standard Homeowners policy, what is the standard default limit for Coverage E (Personal Liability) and Coverage F (Medical Payments to Others)?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "$50,000 Coverage E / $500 Coverage F" },
      { id: "B", texto: "$100,000 Coverage E / $1,000 Coverage F" },
      { id: "C", texto: "$300,000 Coverage E / $5,000 Coverage F" },
      { id: "D", texto: "$25,000 Coverage E / $2,000 Coverage F" }
    ]
  },
  {
    id: 48,
    pergunta: "How does Coverage F (Medical Payments to Others) in a Homeowners policy pay for injuries to a guest on the insured's premises?",
    respostaCorreta: "A",
    opcoes: [
      { id: "A", texto: "Without regard to fault (no-fault), for necessary medical expenses incurred within 3 years of the accident" },
      { id: "B", texto: "Only if the insured is sued and found legally negligent in court" },
      { id: "C", texto: "Only for injuries to the named insured and resident spouse" },
      { id: "D", texto: "Only if medical bills exceed $2,000" }
    ]
  },
  {
    id: 49,
    pergunta: "Under Section II Additional Coverages (Damage to Property of Others), up to what amount per occurrence will the insurer pay for property of others damaged by an insured, even if caused intentionally by a child under age 13?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "$250" },
      { id: "B", texto: "$500" },
      { id: "C", texto: "$1,000" },
      { id: "D", texto: "$2,500" }
    ]
  },
  {
    id: 50,
    pergunta: "In property insurance, what is the standard Coinsurance (Insurance-to-Value) requirement for full replacement cost settlement on a dwelling?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "50% of replacement cost" },
      { id: "B", texto: "60% of replacement cost" },
      { id: "C", texto: "80% of replacement cost" },
      { id: "D", texto: "100% of market value" }
    ]
  },
  {
    id: 51,
    pergunta: "A building has a replacement cost of $500,000 and an 80% coinsurance clause (requiring $400,000 of coverage). The owner carries only $300,000 and suffers a $40,000 covered loss (ignoring deductible). How much will the insurer pay?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "$40,000" },
      { id: "B", texto: "$30,000 ($300,000 / $400,000 × $40,000)" },
      { id: "C", texto: "$24,000" },
      { id: "D", texto: "$20,000" }
    ]
  },
  {
    id: 52,
    pergunta: "What is the formula for Actual Cash Value (ACV) in property insurance?",
    respostaCorreta: "A",
    opcoes: [
      { id: "A", texto: "Replacement Cost minus Depreciation" },
      { id: "B", texto: "Original Purchase Price plus Inflation" },
      { id: "C", texto: "Tax Assessed Value minus Land Value" },
      { id: "D", texto: "Replacement Cost plus Deductible" }
    ]
  },
  {
    id: 53,
    pergunta: "Under a standard HO-3 policy, what is the special limit of liability for money, bank notes, bullion, gold, and coins?",
    respostaCorreta: "A",
    opcoes: [
      { id: "A", texto: "$200" },
      { id: "B", texto: "$1,500" },
      { id: "C", texto: "$2,500" },
      { id: "D", texto: "$5,000" }
    ]
  },
  {
    id: 54,
    pergunta: "Under a standard HO-3 policy, what is the special limit of liability for theft of jewelry, watches, and furs?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "$200" },
      { id: "B", texto: "$1,500" },
      { id: "C", texto: "$2,500" },
      { id: "D", texto: "$5,000" }
    ]
  },
  {
    id: 55,
    pergunta: "Under a standard HO-3 policy, what is the special limit of liability for theft of firearms and related equipment?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "$1,000" },
      { id: "B", texto: "$1,500" },
      { id: "C", texto: "$2,500" },
      { id: "D", texto: "$5,000" }
    ]
  },
  {
    id: 56,
    pergunta: "How can an insured cover high-value engagement rings or fine art for open perils on an appraised value basis with no deductible?",
    respostaCorreta: "A",
    opcoes: [
      { id: "A", texto: "By adding a Scheduled Personal Property Endorsement" },
      { id: "B", texto: "By increasing Coverage B (Other Structures)" },
      { id: "C", texto: "By purchasing an HO-8 policy" },
      { id: "D", texto: "By lowering the Coverage E liability limit" }
    ]
  },
  {
    id: 57,
    pergunta: "Which Homeowners endorsement provides coverage when water backs up through sewers or drains, or overflows from a sump pump?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "Earthquake Endorsement" },
      { id: "B", texto: "Water Backup and Sump Discharge or Overflow Endorsement" },
      { id: "C", texto: "Ordinance or Law Endorsement" },
      { id: "D", texto: "Personal Injury Endorsement" }
    ]
  },
  {
    id: 58,
    pergunta: "What does the Ordinance or Law endorsement cover in a Homeowners policy?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "Fines for overdue property taxes" },
      { id: "B", texto: "The increased cost to repair, rebuild, or demolish a damaged home to comply with updated local building codes" },
      { id: "C", texto: "Legal defense for zoning disputes" },
      { id: "D", texto: "Flood damage caused by municipal dam failure" }
    ]
  },
  {
    id: 59,
    pergunta: "Which of the following perils is EXCLUDED under a standard HO-3 Homeowners policy and requires separate coverage or an endorsement?",
    respostaCorreta: "D",
    opcoes: [
      { id: "A", texto: "Fire and lightning" },
      { id: "B", texto: "Windstorm and hail" },
      { id: "C", texto: "Theft and vandalism" },
      { id: "D", texto: "Flood, earthquake, and intentional loss" }
    ]
  },
  {
    id: 60,
    pergunta: "If a dwelling insured under a Homeowners policy has been vacant for more than 60 consecutive days immediately before a loss, which peril is specifically excluded?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "Fire" },
      { id: "B", texto: "Lightning" },
      { id: "C", texto: "Vandalism and malicious mischief (and glass breakage)" },
      { id: "D", texto: "Windstorm" }
    ]
  },
  {
    id: 61,
    pergunta: "In a Homeowners policy, how is personal property (Coverage C) valued at the time of loss unless the Personal Property Replacement Cost endorsement is added?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "Full Replacement Cost" },
      { id: "B", texto: "Actual Cash Value (ACV)" },
      { id: "C", texto: "Agreed Value" },
      { id: "D", texto: "Stated Value" }
    ]
  },
  {
    id: 62,
    pergunta: "Under an HO-3 policy, what is the coverage limit for Fire Department Service Charge when the department is called to save covered property?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "$250" },
      { id: "B", texto: "$500 (with no deductible)" },
      { id: "C", texto: "$1,000" },
      { id: "D", texto: "$2,500" }
    ]
  },
  {
    id: 63,
    pergunta: "Which of the following watercraft would be covered for Section II Liability under an unendorsed HO-3 policy?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "A 30-foot sailboat owned by the insured" },
      { id: "B", texto: "An owned boat with a 75-horsepower inboard engine" },
      { id: "C", texto: "An owned boat with a 25-horsepower outboard motor" },
      { id: "D", texto: "A personal watercraft (jet ski) with a 110-horsepower engine" }
    ]
  },
  {
    id: 64,
    pergunta: "What is the Massachusetts Property Insurance Underwriting Association (MPIUA), commonly known as the Massachusetts FAIR Plan?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "A federal flood insurance agency" },
      { id: "B", texto: "The state-mandated residual market pool providing basic property and homeowners insurance to eligible property owners unable to obtain coverage in the voluntary market" },
      { id: "C", texto: "A private mortgage lender" },
      { id: "D", texto: "The state board that sets auto SDIP points" }
    ]
  },
  {
    id: 65,
    pergunta: "What is the primary difference between a Dwelling (DP) policy and a Homeowners (HO) policy?",
    respostaCorreta: "A",
    opcoes: [
      { id: "A", texto: "A Dwelling policy does not automatically include personal liability coverage unless added by endorsement" },
      { id: "B", texto: "A Dwelling policy covers only commercial warehouses" },
      { id: "C", texto: "A Dwelling policy requires the owner to live on the premises" },
      { id: "D", texto: "A Dwelling policy always includes flood coverage" }
    ]
  },
  {
    id: 66,
    pergunta: "Which Dwelling form settles dwelling losses strictly on an Actual Cash Value (ACV) basis and covers only basic named perils (fire, lightning, internal explosion)?",
    respostaCorreta: "A",
    opcoes: [
      { id: "A", texto: "DP-1 (Basic Form)" },
      { id: "B", texto: "DP-2 (Broad Form)" },
      { id: "C", texto: "DP-3 (Special Form)" },
      { id: "D", texto: "HO-4 (Renters Form)" }
    ]
  },
  {
    id: 67,
    pergunta: "Which Dwelling form provides Open Perils coverage on the dwelling (Coverage A) and other structures (Coverage B), and Named Perils on personal property (Coverage C)?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "DP-1" },
      { id: "B", texto: "DP-2" },
      { id: "C", texto: "DP-3" },
      { id: "D", texto: "HO-2" }
    ]
  },
  {
    id: 68,
    pergunta: "Under a Dwelling policy, what does Coverage D cover?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "Personal Property" },
      { id: "B", texto: "Fair Rental Value (loss of rental income when a rented unit becomes uninhabitable due to a covered loss)" },
      { id: "C", texto: "Medical Payments to Others" },
      { id: "D", texto: "Other Structures" }
    ]
  },
  {
    id: 69,
    pergunta: "Up to how many family units may a residential building contain to be eligible for a standard Dwelling (DP) policy?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "1 family unit only" },
      { id: "B", texto: "Up to 4 family units" },
      { id: "C", texto: "Up to 12 family units" },
      { id: "D", texto: "Unlimited units" }
    ]
  },
  {
    id: 70,
    pergunta: "What is the standard waiting period before a new flood insurance policy issued through the National Flood Insurance Program (NFIP) takes effect?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "Immediate (12:01 AM the next day)" },
      { id: "B", texto: "7 days" },
      { id: "C", texto: "30 days" },
      { id: "D", texto: "60 days" }
    ]
  },
  {
    id: 71,
    pergunta: "When does the 30-day waiting period NOT apply to a National Flood Insurance Program (NFIP) policy?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "When a hurricane watch has been issued for the coast" },
      { id: "B", texto: "When the initial purchase of flood insurance is made in connection with the making, increasing, extending, or renewing of a mortgage loan" },
      { id: "C", texto: "Whenever the applicant pays the full annual premium in cash" },
      { id: "D", texto: "For renters policies only" }
    ]
  },
  {
    id: 72,
    pergunta: "Under the National Flood Insurance Program (NFIP), how is a 'Flood' officially defined?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "Any water leak from a burst pipe inside the basement" },
      { id: "B", texto: "A general and temporary condition of partial or complete inundation of two or more acres of normally dry land or two or more properties" },
      { id: "C", texto: "Rainwater entering through an open window" },
      { id: "D", texto: "Sump pump failure affecting a single home" }
    ]
  },
  {
    id: 73,
    pergunta: "What are the maximum regular program coverage limits under the National Flood Insurance Program (NFIP) for a single-family residential dwelling and contents?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "$100,000 building / $50,000 contents" },
      { id: "B", texto: "$250,000 building / $100,000 contents" },
      { id: "C", texto: "$500,000 building / $250,000 contents" },
      { id: "D", texto: "$1,000,000 building / $500,000 contents" }
    ]
  },
  {
    id: 74,
    pergunta: "Which of the following items in a basement IS covered under an NFIP Flood policy?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "Wall-to-wall carpeting and finished drywall" },
      { id: "B", texto: "Essential building machinery such as furnaces, water heaters, and circuit breaker boxes" },
      { id: "C", texto: "Sofas, electronics, and stored clothing" },
      { id: "D", texto: "Cash and valuable papers" }
    ]
  },
  {
    id: 75,
    pergunta: "What does a Personal Umbrella Liability policy provide?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "First-dollar collision coverage for classic cars" },
      { id: "B", texto: "Flood and earthquake coverage for primary homes" },
      { id: "C", texto: "High-limit excess liability coverage (e.g., $1M+) over underlying Auto and Homeowners liability policies, plus broader protection for certain claims subject to a Self-Insured Retention (SIR)" },
      { id: "D", texto: "Flood insurance for coastal properties" }
    ]
  },
  {
    id: 76,
    pergunta: "What is a Self-Insured Retention (SIR) in a Personal Umbrella policy?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "A discount for bundling Auto and Home" },
      { id: "B", texto: "The amount the insured must pay out of pocket when a claim is covered by the Umbrella policy (drop-down coverage) but excluded by underlying policies" },
      { id: "C", texto: "The maximum lifetime payout of the policy" },
      { id: "D", texto: "The commission retained by the producer" }
    ]
  },
  {
    id: 77,
    pergunta: "Which type of claim is typically covered by a Personal Umbrella policy even though it is excluded under standard Homeowners Section II Liability?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "Intentional bodily injury committed by an adult insured" },
      { id: "B", texto: "Personal Injury offenses such as libel, slander, defamation of character, and false arrest" },
      { id: "C", texto: "Damage to the insured's own home" },
      { id: "D", texto: "Business pursuits liability" }
    ]
  },
  {
    id: 78,
    pergunta: "Which type of insurance is designed to cover movable, high-value personal property—such as cameras, musical instruments, fine arts, and jewelry—on a worldwide, open-perils basis?",
    respostaCorreta: "A",
    opcoes: [
      { id: "A", texto: "Personal Articles Floater (Personal Inland Marine)" },
      { id: "B", texto: "DP-1 Basic Form" },
      { id: "C", texto: "NFIP Flood Policy" },
      { id: "D", texto: "Compulsory Auto Insurance" }
    ]
  },
  {
    id: 79,
    pergunta: "Under a Personal Articles Floater, within how many days must an insured report newly acquired jewelry or fine art to receive automatic temporary coverage (typically up to 25% of the scheduled limit)?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "10 days" },
      { id: "B", texto: "14 days" },
      { id: "C", texto: "30 days" },
      { id: "D", texto: "60 days" }
    ]
  },
  {
    id: 80,
    pergunta: "In a Watercraft package policy, what does 'Protection and Indemnity (P&I)' cover?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "Physical damage to the boat's hull and motor" },
      { id: "B", texto: "Liability for bodily injury and property damage caused to others by the operation of the vessel" },
      { id: "C", texto: "Trailer theft while parked in a driveway" },
      { id: "D", texto: "Roadside towing on land" }
    ]
  },
  {
    id: 81,
    pergunta: "When must 'insurable interest' exist for a Personal Lines property insurance contract to be valid and enforceable?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "Only at the time of application" },
      { id: "B", texto: "At the time of loss" },
      { id: "C", texto: "Only after the claim is paid" },
      { id: "D", texto: "Insurable interest is not required for property insurance" }
    ]
  },
  {
    id: 82,
    pergunta: "What is the 'Principle of Indemnity' in insurance?",
    respostaCorreta: "A",
    opcoes: [
      { id: "A", texto: "An insured should be restored to approximately the same financial condition they were in immediately prior to the loss, without profiting from the loss" },
      { id: "B", texto: "The insurer always pays double the value of damaged property" },
      { id: "C", texto: "The policyholder pays no deductible on any claim" },
      { id: "D", texto: "All insurance contracts are unilateral" }
    ]
  },
  {
    id: 83,
    pergunta: "Why is an insurance policy described as a 'Contract of Adhesion'?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "Because both parties negotiate every word of the contract equally" },
      { id: "B", texto: "Because it sticks to the property when sold" },
      { id: "C", texto: "Because the insurer drafts the contract on a 'take-it-or-leave-it' basis, and any ambiguous wording is construed by courts in favor of the insured" },
      { id: "D", texto: "Because only the insured makes a legally enforceable promise" }
    ]
  },
  {
    id: 84,
    pergunta: "What does it mean that an insurance policy is an 'Aleatory' contract?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "Both parties exchange equal dollar values" },
      { id: "B", texto: "The values exchanged by the parties are unequal and depend upon an uncertain future event (a small premium may result in a large claim payout, or zero payout if no loss occurs)" },
      { id: "C", texto: "The contract can be transferred freely to another person without insurer consent" },
      { id: "D", texto: "The contract is valid only if notarized" }
    ]
  },
  {
    id: 85,
    pergunta: "What is a 'Binder' in Personal Lines insurance?",
    respostaCorreta: "A",
    opcoes: [
      { id: "A", texto: "A temporary oral or written agreement providing immediate insurance protection until the formal policy is issued or declined" },
      { id: "B", texto: "The folder containing the declarations page" },
      { id: "C", texto: "A permanent endorsement excluding flood coverage" },
      { id: "D", texto: "A notice of policy cancellation" }
    ]
  },
  {
    id: 86,
    pergunta: "In insurance, what is the difference between a 'Peril' and a 'Hazard'?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "A hazard is the cause of loss; a peril is the deductible" },
      { id: "B", texto: "A Peril is the specific cause of loss (e.g., fire, theft, collision); a Hazard is a condition or behavior that increases the chance or severity of loss (e.g., icy steps, faulty wiring, dishonesty)" },
      { id: "C", texto: "Perils apply only to vehicles; hazards apply only to homes" },
      { id: "D", texto: "They are identical terms" }
    ]
  },
  {
    id: 87,
    pergunta: "What is the difference between a 'Moral Hazard' and a 'Morale Hazard'?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "Both refer to physical building defects" },
      { id: "B", texto: "Moral hazard is carelessness; morale hazard is arson" },
      { id: "C", texto: "Moral hazard involves dishonest character or intentional acts (like arson or staging an accident); Morale hazard involves carelessness or indifference to loss because insurance is in place" },
      { id: "D", texto: "Neither affects underwriting" }
    ]
  },
  {
    id: 88,
    pergunta: "What is 'subrogation' in auto and property insurance?",
    respostaCorreta: "A",
    opcoes: [
      { id: "A", texto: "The right of an insurer that has paid a loss to pursue recovery from the responsible third party to prevent double recovery" },
      { id: "B", texto: "The deductible amount paid by the insured" },
      { id: "C", texto: "Transferring risk to a reinsurer" },
      { id: "D", texto: "Cancelling a policy for nonpayment" }
    ]
  },
  {
    id: 89,
    pergunta: "What are the four main sections of any standard Personal Lines insurance policy?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "Application, Binder, Invoice, and Receipt" },
      { id: "B", texto: "Declarations, Insuring Agreement, Conditions, and Exclusions (plus Definitions)" },
      { id: "C", texto: "Part 1, Part 2, Part 3, and Part 4" },
      { id: "D", texto: "Subrogation, Arbitration, Appraisal, and Cancellation" }
    ]
  },
  {
    id: 90,
    pergunta: "What does the Liberalization Clause provide?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "The insured may cancel at any time without notice" },
      { id: "B", texto: "If the insurer broadens coverage without an additional premium charge during the policy period, the insured automatically receives the broadened coverage" },
      { id: "C", texto: "The insurer may raise rates mid-term" },
      { id: "D", texto: "The producer may rebate commission to the client" }
    ]
  },
  {
    id: 91,
    pergunta: "What is the purpose of an 'Appraisal Clause' in a property or auto physical damage policy?",
    respostaCorreta: "A",
    opcoes: [
      { id: "A", texto: "To resolve disagreements between the insurer and insured solely over the dollar amount of a covered physical damage loss using independent appraisers and an umpire" },
      { id: "B", texto: "To decide whether a peril is excluded by the policy" },
      { id: "C", texto: "To determine legal fault in a multi-car crash" },
      { id: "D", texto: "To waive the policy deductible" }
    ]
  },
  {
    id: 92,
    pergunta: "What is the official composition of the Massachusetts Personal Lines Producer exam administered by Pearson VUE?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "80 scored questions (50 general + 30 state law)" },
      { id: "B", texto: "105 scored questions (75 general + 30 Massachusetts law), with a passing scaled score of 70" },
      { id: "C", texto: "150 scored questions (100 general + 50 state law)" },
      { id: "D", texto: "60 scored questions on auto insurance only" }
    ]
  },
  {
    id: 93,
    pergunta: "After passing the Massachusetts Personal Lines licensing exam, within how many months must an applicant apply for a license before having to retake the exam?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "6 months" },
      { id: "B", texto: "12 months" },
      { id: "C", texto: "24 months" },
      { id: "D", texto: "36 months" }
    ]
  },
  {
    id: 94,
    pergunta: "Which of the following is TRUE regarding pre-licensing education for a Massachusetts Personal Lines producer license?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "A 40-hour classroom course is mandatory by statute" },
      { id: "B", texto: "Massachusetts law does not require mandatory pre-licensing education before taking the licensing exam" },
      { id: "C", texto: "A 6-month apprenticeship is required" },
      { id: "D", texto: "Only licensed attorneys are exempt from pre-licensing classes" }
    ]
  },
  {
    id: 95,
    pergunta: "How many Continuing Education (CE) credits must a resident Massachusetts Personal Lines producer complete before their FIRST 3-year license renewal?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "24 credits (including 3 in Ethics)" },
      { id: "B", texto: "45 credits (including 3 in Ethics)" },
      { id: "C", texto: "60 credits (including 3 in Ethics and a one-time 3-hour Flood/NFIP course)" },
      { id: "D", texto: "15 credits (no Ethics required)" }
    ]
  },
  {
    id: 96,
    pergunta: "After the first renewal, how many Continuing Education (CE) credits are required for each subsequent 3-year license renewal period in Massachusetts?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "30 credits (including 3 in Ethics)" },
      { id: "B", texto: "45 credits (including 3 in Ethics)" },
      { id: "C", texto: "60 credits (including 3 in Ethics)" },
      { id: "D", texto: "20 credits" }
    ]
  },
  {
    id: 97,
    pergunta: "Within how many days must a licensed Massachusetts insurance producer notify the Commissioner of Insurance of a change in residential or business address or legal name?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "10 days" },
      { id: "B", texto: "30 days" },
      { id: "C", texto: "60 days" },
      { id: "D", texto: "90 days" }
    ]
  },
  {
    id: 98,
    pergunta: "What is the minimum age requirement to apply for a resident insurance producer license in Massachusetts?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "16 years old" },
      { id: "B", texto: "18 years old" },
      { id: "C", texto: "21 years old" },
      { id: "D", texto: "25 years old" }
    ]
  },
  {
    id: 99,
    pergunta: "In what legal capacity does a Massachusetts insurance producer hold premiums collected from clients before remitting them to the insurer?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "As personal income" },
      { id: "B", texto: "As a short-term business loan" },
      { id: "C", texto: "In a fiduciary capacity (must not commingle client premiums with personal funds)" },
      { id: "D", texto: "As a state tax deposit" }
    ]
  },
  {
    id: 100,
    pergunta: "Under Massachusetts General Laws Chapter 176D, what is 'Rebating'?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "Refunding unearned premium when a policy is cancelled" },
      { id: "B", texto: "Applying a Safe Driver credit at policy renewal" },
      { id: "C", texto: "Offering or giving any valuable consideration, kickback, or inducement not specified in the insurance policy to persuade someone to buy insurance (an unfair trade practice)" },
      { id: "D", texto: "Comparing quotes from three different insurance companies" }
    ]
  },
  {
    id: 101,
    pergunta: "Under Massachusetts insurance law (M.G.L. c. 176D), what is 'Twisting'?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "Selling both auto and home insurance together as a package" },
      { id: "B", texto: "Making misleading representations or incomplete comparisons to induce a policyholder to lapse, forfeit, or replace an existing policy to their detriment" },
      { id: "C", texto: "Charging a higher rate for a high-risk driver" },
      { id: "D", texto: "Filing a supplement on an auto repair estimate" }
    ]
  },
  {
    id: 102,
    pergunta: "Which unfair trade practice occurs when a producer or lender forces a borrower to buy insurance from a specific insurer or agent as a condition for approving a mortgage or auto loan?",
    respostaCorreta: "C",
    opcoes: [
      { id: "A", texto: "Subrogation" },
      { id: "B", texto: "Indemnification" },
      { id: "C", texto: "Coercion (Intimidation)" },
      { id: "D", texto: "Endorsement" }
    ]
  },
  {
    id: 103,
    pergunta: "What is the purpose of the Massachusetts Insurers Insolvency Fund?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "To pay claims for uninsured motorists" },
      { id: "B", texto: "To protect Massachusetts policyholders and claimants by paying covered claims (up to statutory limits, generally $300,000 per claim) if a licensed P&C insurer becomes insolvent" },
      { id: "C", texto: "To lend money to new insurance agencies" },
      { id: "D", texto: "To guarantee stock dividends for insurers" }
    ]
  },
  {
    id: 104,
    pergunta: "What is the difference between a 'Domestic', 'Foreign', and 'Alien' insurer in Massachusetts?",
    respostaCorreta: "B",
    opcoes: [
      { id: "A", texto: "Domestic = US federal government; Foreign = private; Alien = offshore" },
      { id: "B", texto: "Domestic = incorporated in Massachusetts; Foreign = incorporated in another U.S. state; Alien = incorporated outside the United States" },
      { id: "C", texto: "Domestic = personal lines; Foreign = commercial lines; Alien = marine" },
      { id: "D", texto: "Domestic = admitted; Foreign = non-admitted; Alien = self-insured" }
    ]
  },
  {
    id: 105,
    pergunta: "Who appoints the Commissioner of Insurance in Massachusetts, and what is the primary duty of the Division of Insurance (DOI)?",
    respostaCorreta: "A",
    opcoes: [
      { id: "A", texto: "Appointed by the Governor; the DOI regulates insurers and producers, enforces Massachusetts insurance laws, reviews rates/forms, and protects consumers" },
      { id: "B", texto: "Elected by insurance agents; the DOI sells auto policies directly to drivers" },
      { id: "C", texto: "Appointed by Pearson VUE; the DOI writes traffic tickets" },
      { id: "D", texto: "Appointed by the RMV; the DOI inspects auto body shops" }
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
  const [modoCompleto, setModoCompleto] = useState<boolean>(true);
  const [lista, setLista] = useState<Pergunta[]>([]);
  const [idx, setIdx] = useState<number>(0);
  const [pts, setPts] = useState<number>(0);
  const [respostas, setRespostas] = useState<{ [key: number]: string }>({});

  const iniciar = () => {
    const embaralhadas = embaralhar(bancoEN);
    const selecionadas = modoCompleto ? embaralhadas : embaralhadas.slice(0, 25);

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

  // ---- HOME SCREEN ----
  if (tela === 'home') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <ScrollView contentContainerStyle={styles.homeWrapper}>
          <View style={styles.langCard}>
            <Text style={styles.globeIcon}>🌎</Text>
            <Text style={styles.langTitle}>Massachusetts Personal Lines</Text>
            <Text style={styles.langSubtitle}>
              Auto, Homeowners, Dwelling, Flood &amp; Umbrella
            </Text>
            <Text style={styles.examBadge}>
              Massachusetts Personal Lines Producer Exam Prep (25/50/30)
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

            <TouchableOpacity style={styles.langBtn} onPress={iniciar}>
              <Text style={styles.langBtnTxt}>
                START PRACTICE EXAM ({modoCompleto ? bancoEN.length : 25} Questions)
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footerDisclaimer}>
            <Text style={styles.disclaimerTxt}>
              Independent study tool for the Massachusetts Personal Lines Producer Exam. Not affiliated with MA DOI or Pearson VUE.
            </Text>
            <Text style={styles.disclaimerTxt}>
              Updated for Massachusetts compulsory auto limits (25/50/30), Homeowners, Dwelling, Flood, Umbrella, and MA insurance laws.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ---- RESULTS & REVIEW SCREEN ----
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
              {aprovado ? 'PASSED! (70%+ SCORE)' : 'KEEP STUDYING'}
            </Text>
            <Text style={styles.resScore}>
              {pts} / {total} ({porcentagem}%)
            </Text>
            <Text style={styles.resSub}>Massachusetts DOI passing standard: 70%</Text>
          </View>

          <TouchableOpacity style={styles.langBtn} onPress={() => setTela('home')}>
            <Text style={styles.langBtnTxt}>NEW PRACTICE EXAM</Text>
          </TouchableOpacity>

          <Text style={styles.revisaoTitulo}>
            {erros.length === 0
              ? 'Perfect! You answered all questions correctly.'
              : `Review Missed & Skipped Questions (${erros.length})`}
          </Text>

          {erros.map((item) => {
            const opcaoCorretaObj = item.p.opcoes.find((o) => o.id === item.p.respostaCorreta);
            const opcaoMarcadaObj = item.p.opcoes.find((o) => o.id === item.m);

            return (
              <View key={item.idxExibicao} style={styles.cardErro}>
                <Text style={styles.erroNum}>Question #{item.idxExibicao}</Text>
                <Text style={styles.erroPergunta}>{item.p.pergunta}</Text>

                <Text style={styles.erroMarcada}>
                  Your answer:{' '}
                  {item.m
                    ? `${item.m}) ${opcaoMarcadaObj ? opcaoMarcadaObj.texto : ''}`
                    : 'Skipped (Not answered)'}
                </Text>

                <Text style={styles.erroCorreta}>
                  Correct answer:{' '}
                  {`${item.p.respostaCorreta}) ${opcaoCorretaObj ? opcaoCorretaObj.texto : ''}`}
                </Text>
              </View>
            );
          })}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ---- QUIZ SCREEN ----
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
            Question {idx + 1} of {lista.length}
          </Text>
          <Text style={styles.headerSub}>
            Answered: {totalRespondidas} | Score: {pts}
          </Text>
        </View>

        <TouchableOpacity style={styles.btnFinalizar} onPress={() => setTela('res')}>
          <Text style={styles.txtFinalizar}>Finish</Text>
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
              <Text style={styles.langBtnTxt}>BACK</Text>
            </TouchableOpacity>
          )}

          {!sel ? (
            <TouchableOpacity
              style={[styles.navBtn, { backgroundColor: '#F59E0B' }]}
              onPress={pular}
              disabled={puladasRestantes <= 1}
            >
              <Text style={styles.langBtnTxt}>SKIP</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.navBtn, { backgroundColor: '#2563EB' }]}
              onPress={proxima}
            >
              <Text style={styles.langBtnTxt}>
                {idx + 1 === lista.length
                  ? puladasRestantes > 0
                    ? 'GO TO SKIPPED'
                    : 'FINISH EXAM'
                  : 'NEXT'}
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
    textAlign: 'center',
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
