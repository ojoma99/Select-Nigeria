export type Sector = "Agriculture" | "Energy" | "Tech" | "Infrastructure" | "Manufacturing";

export type RegulatoryRequirement = {
  id: string;
  title: string;
  description: string;
  agency: string;
  timeline: string;
  required: boolean;
  category: "Licensing" | "Registration" | "Compliance" | "Permits";
};

export type TaxBreak = {
  id: string;
  title: string;
  description: string;
  benefit: string;
  eligibility: string[];
  duration: string;
  category: "Tax Holiday" | "Capital Allowance" | "Duty Exemption" | "Export Incentive";
};

export type SectorRoadmap = {
  sector: Sector;
  regulatoryRequirements: RegulatoryRequirement[];
  taxBreaks: TaxBreak[];
  estimatedTimeline: string;
  keyContacts: {
    agency: string;
    contact: string;
  }[];
};

export const investorRoadmaps: Record<Sector, SectorRoadmap> = {
  Agriculture: {
    sector: "Agriculture",
    estimatedTimeline: "3-6 months",
    regulatoryRequirements: [
      {
        id: "agri-1",
        title: "Corporate Affairs Commission (CAC) Registration",
        description: "Register your business entity with CAC",
        agency: "Corporate Affairs Commission",
        timeline: "1-2 weeks",
        required: true,
        category: "Registration",
      },
      {
        id: "agri-2",
        title: "Tax Identification Number (TIN)",
        description: "Obtain TIN from Federal Inland Revenue Service",
        agency: "Federal Inland Revenue Service (FIRS)",
        timeline: "1 week",
        required: true,
        category: "Registration",
      },
      {
        id: "agri-3",
        title: "Nigerian Export Promotion Council (NEPC) Registration",
        description: "Register for export activities if exporting agricultural products",
        agency: "Nigerian Export Promotion Council",
        timeline: "2-3 weeks",
        required: false,
        category: "Registration",
      },
      {
        id: "agri-4",
        title: "NAFDAC Registration",
        description: "Register food products and agricultural inputs with NAFDAC",
        agency: "National Agency for Food and Drug Administration and Control",
        timeline: "4-8 weeks",
        required: true,
        category: "Licensing",
      },
      {
        id: "agri-5",
        title: "Land Acquisition/Lease Documentation",
        description: "Secure land title or lease agreement for farming operations",
        agency: "State Land Bureau",
        timeline: "2-4 months",
        required: true,
        category: "Permits",
      },
      {
        id: "agri-6",
        title: "Environmental Impact Assessment (EIA)",
        description: "Conduct EIA for large-scale agricultural projects",
        agency: "Federal Ministry of Environment",
        timeline: "3-6 months",
        required: false,
        category: "Compliance",
      },
      {
        id: "agri-7",
        title: "Export License (if applicable)",
        description: "Obtain export license for agricultural commodities",
        agency: "Nigerian Export Promotion Council",
        timeline: "2-4 weeks",
        required: false,
        category: "Licensing",
      },
    ],
    taxBreaks: [
      {
        id: "agri-tax-1",
        title: "Pioneer Status Tax Holiday",
        description: "5-year tax holiday for qualifying agricultural projects",
        benefit: "100% tax exemption for 5 years",
        eligibility: [
          "New agricultural projects",
          "Minimum investment threshold met",
          "Job creation targets",
        ],
        duration: "5 years",
        category: "Tax Holiday",
      },
      {
        id: "agri-tax-2",
        title: "Accelerated Capital Allowance",
        description: "Enhanced capital allowance for agricultural equipment",
        benefit: "95% capital allowance in first year",
        eligibility: ["Agricultural machinery and equipment", "Processing facilities"],
        duration: "Ongoing",
        category: "Capital Allowance",
      },
      {
        id: "agri-tax-3",
        title: "Export Expansion Grant (EEG)",
        description: "Cash grant for export of agricultural products",
        benefit: "Up to 30% of export value",
        eligibility: ["Non-oil exports", "Minimum export threshold"],
        duration: "Annual",
        category: "Export Incentive",
      },
      {
        id: "agri-tax-4",
        title: "Duty Exemption on Agricultural Equipment",
        description: "Import duty exemption on agricultural machinery",
        benefit: "0% import duty on eligible equipment",
        eligibility: ["Agricultural machinery", "Processing equipment"],
        duration: "One-time",
        category: "Duty Exemption",
      },
    ],
    keyContacts: [
      {
        agency: "Corporate Affairs Commission",
        contact: "info@cac.gov.ng",
      },
      {
        agency: "Federal Inland Revenue Service",
        contact: "info@firs.gov.ng",
      },
      {
        agency: "Nigerian Export Promotion Council",
        contact: "info@nepc.gov.ng",
      },
    ],
  },
  Energy: {
    sector: "Energy",
    estimatedTimeline: "6-12 months",
    regulatoryRequirements: [
      {
        id: "energy-1",
        title: "Corporate Affairs Commission (CAC) Registration",
        description: "Register your business entity with CAC",
        agency: "Corporate Affairs Commission",
        timeline: "1-2 weeks",
        required: true,
        category: "Registration",
      },
      {
        id: "energy-2",
        title: "Tax Identification Number (TIN)",
        description: "Obtain TIN from Federal Inland Revenue Service",
        agency: "Federal Inland Revenue Service (FIRS)",
        timeline: "1 week",
        required: true,
        category: "Registration",
      },
      {
        id: "energy-3",
        title: "Nigerian Electricity Regulatory Commission (NERC) License",
        description: "Obtain generation, transmission, or distribution license",
        agency: "Nigerian Electricity Regulatory Commission",
        timeline: "3-6 months",
        required: true,
        category: "Licensing",
      },
      {
        id: "energy-4",
        title: "Environmental Impact Assessment (EIA)",
        description: "Conduct comprehensive EIA for energy projects",
        agency: "Federal Ministry of Environment",
        timeline: "3-6 months",
        required: true,
        category: "Compliance",
      },
      {
        id: "energy-5",
        title: "Department of Petroleum Resources (DPR) Permit",
        description: "Obtain permit for gas-related energy projects",
        agency: "Department of Petroleum Resources",
        timeline: "2-4 months",
        required: false,
        category: "Permits",
      },
      {
        id: "energy-6",
        title: "Grid Connection Agreement",
        description: "Secure grid connection agreement with TCN",
        agency: "Transmission Company of Nigeria",
        timeline: "2-6 months",
        required: false,
        category: "Compliance",
      },
      {
        id: "energy-7",
        title: "Power Purchase Agreement (PPA)",
        description: "Negotiate and execute PPA with off-takers",
        agency: "Nigerian Bulk Electricity Trading",
        timeline: "3-6 months",
        required: false,
        category: "Compliance",
      },
    ],
    taxBreaks: [
      {
        id: "energy-tax-1",
        title: "Pioneer Status Tax Holiday",
        description: "5-7 year tax holiday for power generation projects",
        benefit: "100% tax exemption for 5-7 years",
        eligibility: [
          "New power generation projects",
          "Minimum 10MW capacity",
          "Grid-connected or embedded generation",
        ],
        duration: "5-7 years",
        category: "Tax Holiday",
      },
      {
        id: "energy-tax-2",
        title: "Gas Utilization Incentive",
        description: "Tax incentives for gas-to-power projects",
        benefit: "Reduced tax rate and accelerated depreciation",
        eligibility: ["Gas-fired power plants", "Gas infrastructure"],
        duration: "Ongoing",
        category: "Tax Holiday",
      },
      {
        id: "energy-tax-3",
        title: "Accelerated Capital Allowance",
        description: "Enhanced capital allowance for energy equipment",
        benefit: "95% capital allowance in first year",
        eligibility: ["Power generation equipment", "Transmission infrastructure"],
        duration: "Ongoing",
        category: "Capital Allowance",
      },
      {
        id: "energy-tax-4",
        title: "Duty Exemption on Energy Equipment",
        description: "Import duty exemption on renewable energy equipment",
        benefit: "0% import duty on solar panels, wind turbines, etc.",
        eligibility: ["Renewable energy equipment", "Power generation machinery"],
        duration: "One-time",
        category: "Duty Exemption",
      },
      {
        id: "energy-tax-5",
        title: "Value Added Tax (VAT) Exemption",
        description: "VAT exemption on power generation equipment",
        benefit: "0% VAT on eligible equipment",
        eligibility: ["Power generation equipment", "Renewable energy systems"],
        duration: "One-time",
        category: "Duty Exemption",
      },
    ],
    keyContacts: [
      {
        agency: "Nigerian Electricity Regulatory Commission",
        contact: "info@nerc.gov.ng",
      },
      {
        agency: "Federal Ministry of Power",
        contact: "info@power.gov.ng",
      },
      {
        agency: "Nigerian Bulk Electricity Trading",
        contact: "info@nbet.com.ng",
      },
    ],
  },
  Tech: {
    sector: "Tech",
    estimatedTimeline: "2-4 months",
    regulatoryRequirements: [
      {
        id: "tech-1",
        title: "Corporate Affairs Commission (CAC) Registration",
        description: "Register your business entity with CAC",
        agency: "Corporate Affairs Commission",
        timeline: "1-2 weeks",
        required: true,
        category: "Registration",
      },
      {
        id: "tech-2",
        title: "Tax Identification Number (TIN)",
        description: "Obtain TIN from Federal Inland Revenue Service",
        agency: "Federal Inland Revenue Service (FIRS)",
        timeline: "1 week",
        required: true,
        category: "Registration",
      },
      {
        id: "tech-3",
        title: "National Information Technology Development Agency (NITDA) Registration",
        description: "Register with NITDA for IT services",
        agency: "National Information Technology Development Agency",
        timeline: "2-4 weeks",
        required: false,
        category: "Registration",
      },
      {
        id: "tech-4",
        title: "Central Bank of Nigeria (CBN) License (Fintech)",
        description: "Obtain license for fintech/payment services",
        agency: "Central Bank of Nigeria",
        timeline: "3-6 months",
        required: false,
        category: "Licensing",
      },
      {
        id: "tech-5",
        title: "Nigerian Communications Commission (NCC) License",
        description: "Obtain license for telecommunications services",
        agency: "Nigerian Communications Commission",
        timeline: "2-4 months",
        required: false,
        category: "Licensing",
      },
      {
        id: "tech-6",
        title: "Data Protection Registration",
        description: "Register with NITDA for data protection compliance",
        agency: "National Information Technology Development Agency",
        timeline: "2-4 weeks",
        required: true,
        category: "Compliance",
      },
    ],
    taxBreaks: [
      {
        id: "tech-tax-1",
        title: "Pioneer Status Tax Holiday",
        description: "3-5 year tax holiday for tech startups",
        benefit: "100% tax exemption for 3-5 years",
        eligibility: [
          "Tech startups",
          "Software development",
          "IT services",
          "Minimum investment threshold",
        ],
        duration: "3-5 years",
        category: "Tax Holiday",
      },
      {
        id: "tech-tax-2",
        title: "Research & Development Tax Credit",
        description: "Tax credit for R&D activities in tech",
        benefit: "20% tax credit on R&D expenditure",
        eligibility: ["R&D activities", "Innovation projects"],
        duration: "Annual",
        category: "Tax Holiday",
      },
      {
        id: "tech-tax-3",
        title: "Accelerated Depreciation on IT Equipment",
        description: "Enhanced depreciation for IT infrastructure",
        benefit: "95% capital allowance in first year",
        eligibility: ["IT equipment", "Software licenses", "Cloud infrastructure"],
        duration: "Ongoing",
        category: "Capital Allowance",
      },
      {
        id: "tech-tax-4",
        title: "Duty Exemption on IT Equipment",
        description: "Import duty exemption on IT hardware",
        benefit: "0% import duty on eligible equipment",
        eligibility: ["Computer equipment", "Servers", "Networking equipment"],
        duration: "One-time",
        category: "Duty Exemption",
      },
    ],
    keyContacts: [
      {
        agency: "National Information Technology Development Agency",
        contact: "info@nitda.gov.ng",
      },
      {
        agency: "Central Bank of Nigeria",
        contact: "info@cbn.gov.ng",
      },
      {
        agency: "Nigerian Communications Commission",
        contact: "info@ncc.gov.ng",
      },
    ],
  },
  Infrastructure: {
    sector: "Infrastructure",
    estimatedTimeline: "6-18 months",
    regulatoryRequirements: [
      {
        id: "infra-1",
        title: "Corporate Affairs Commission (CAC) Registration",
        description: "Register your business entity with CAC",
        agency: "Corporate Affairs Commission",
        timeline: "1-2 weeks",
        required: true,
        category: "Registration",
      },
      {
        id: "infra-2",
        title: "Tax Identification Number (TIN)",
        description: "Obtain TIN from Federal Inland Revenue Service",
        agency: "Federal Inland Revenue Service (FIRS)",
        timeline: "1 week",
        required: true,
        category: "Registration",
      },
      {
        id: "infra-3",
        title: "Environmental Impact Assessment (EIA)",
        description: "Conduct comprehensive EIA for infrastructure projects",
        agency: "Federal Ministry of Environment",
        timeline: "3-6 months",
        required: true,
        category: "Compliance",
      },
      {
        id: "infra-4",
        title: "Public-Private Partnership (PPP) Approval",
        description: "Obtain PPP approval from Infrastructure Concession Regulatory Commission",
        agency: "Infrastructure Concession Regulatory Commission",
        timeline: "6-12 months",
        required: false,
        category: "Licensing",
      },
      {
        id: "infra-5",
        title: "Land Acquisition/Right of Way",
        description: "Secure land title or right of way for infrastructure",
        agency: "State/Federal Land Bureau",
        timeline: "3-12 months",
        required: true,
        category: "Permits",
      },
      {
        id: "infra-6",
        title: "Construction Permit",
        description: "Obtain construction permit from relevant authority",
        agency: "State/Federal Ministry of Works",
        timeline: "1-3 months",
        required: true,
        category: "Permits",
      },
    ],
    taxBreaks: [
      {
        id: "infra-tax-1",
        title: "Pioneer Status Tax Holiday",
        description: "5-7 year tax holiday for infrastructure projects",
        benefit: "100% tax exemption for 5-7 years",
        eligibility: [
          "Infrastructure projects",
          "PPP arrangements",
          "Minimum investment threshold",
        ],
        duration: "5-7 years",
        category: "Tax Holiday",
      },
      {
        id: "infra-tax-2",
        title: "Accelerated Capital Allowance",
        description: "Enhanced capital allowance for infrastructure",
        benefit: "95% capital allowance in first year",
        eligibility: ["Construction equipment", "Infrastructure assets"],
        duration: "Ongoing",
        category: "Capital Allowance",
      },
      {
        id: "infra-tax-3",
        title: "Duty Exemption on Construction Equipment",
        description: "Import duty exemption on construction machinery",
        benefit: "0% import duty on eligible equipment",
        eligibility: ["Construction machinery", "Heavy equipment"],
        duration: "One-time",
        category: "Duty Exemption",
      },
    ],
    keyContacts: [
      {
        agency: "Infrastructure Concession Regulatory Commission",
        contact: "info@icrc.gov.ng",
      },
      {
        agency: "Federal Ministry of Works",
        contact: "info@works.gov.ng",
      },
      {
        agency: "Federal Ministry of Environment",
        contact: "info@environment.gov.ng",
      },
    ],
  },
  Manufacturing: {
    sector: "Manufacturing",
    estimatedTimeline: "4-8 months",
    regulatoryRequirements: [
      {
        id: "mfg-1",
        title: "Corporate Affairs Commission (CAC) Registration",
        description: "Register your business entity with CAC",
        agency: "Corporate Affairs Commission",
        timeline: "1-2 weeks",
        required: true,
        category: "Registration",
      },
      {
        id: "mfg-2",
        title: "Tax Identification Number (TIN)",
        description: "Obtain TIN from Federal Inland Revenue Service",
        agency: "Federal Inland Revenue Service (FIRS)",
        timeline: "1 week",
        required: true,
        category: "Registration",
      },
      {
        id: "mfg-3",
        title: "NAFDAC Registration",
        description: "Register manufactured products with NAFDAC (if applicable)",
        agency: "National Agency for Food and Drug Administration and Control",
        timeline: "4-8 weeks",
        required: false,
        category: "Licensing",
      },
      {
        id: "mfg-4",
        title: "Standards Organization of Nigeria (SON) Certification",
        description: "Obtain SON certification for manufactured products",
        agency: "Standards Organization of Nigeria",
        timeline: "2-4 weeks",
        required: true,
        category: "Compliance",
      },
      {
        id: "mfg-5",
        title: "Environmental Impact Assessment (EIA)",
        description: "Conduct EIA for manufacturing facilities",
        agency: "Federal Ministry of Environment",
        timeline: "3-6 months",
        required: false,
        category: "Compliance",
      },
      {
        id: "mfg-6",
        title: "Factory License",
        description: "Obtain factory license from state government",
        agency: "State Ministry of Commerce/Industry",
        timeline: "1-2 months",
        required: true,
        category: "Licensing",
      },
    ],
    taxBreaks: [
      {
        id: "mfg-tax-1",
        title: "Pioneer Status Tax Holiday",
        description: "5-year tax holiday for manufacturing projects",
        benefit: "100% tax exemption for 5 years",
        eligibility: [
          "New manufacturing projects",
          "Local value addition",
          "Job creation targets",
        ],
        duration: "5 years",
        category: "Tax Holiday",
      },
      {
        id: "mfg-tax-2",
        title: "Accelerated Capital Allowance",
        description: "Enhanced capital allowance for manufacturing equipment",
        benefit: "95% capital allowance in first year",
        eligibility: ["Manufacturing machinery", "Production equipment"],
        duration: "Ongoing",
        category: "Capital Allowance",
      },
      {
        id: "mfg-tax-3",
        title: "Duty Exemption on Manufacturing Equipment",
        description: "Import duty exemption on manufacturing machinery",
        benefit: "0% import duty on eligible equipment",
        eligibility: ["Manufacturing machinery", "Production lines"],
        duration: "One-time",
        category: "Duty Exemption",
      },
      {
        id: "mfg-tax-4",
        title: "Export Expansion Grant (EEG)",
        description: "Cash grant for export of manufactured products",
        benefit: "Up to 30% of export value",
        eligibility: ["Non-oil exports", "Minimum export threshold"],
        duration: "Annual",
        category: "Export Incentive",
      },
    ],
    keyContacts: [
      {
        agency: "Standards Organization of Nigeria",
        contact: "info@son.gov.ng",
      },
      {
        agency: "Federal Ministry of Industry, Trade and Investment",
        contact: "info@fmti.gov.ng",
      },
      {
        agency: "Nigerian Export Promotion Council",
        contact: "info@nepc.gov.ng",
      },
    ],
  },
};
