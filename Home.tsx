import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Sparkles, FileText, Network, Clock, Brain, Upload } from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";

interface SearchResult {
  type: "document" | "relationship" | "timeline";
  icon: string;
  title: string;
  subtitle?: string;
  content: string;
  metadata?: string;
  footer?: string;
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [aiSynopsis, setAiSynopsis] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const exampleQueries = [
    { text: "What is the design wind speed for Austin commercial buildings?", icon: <FileText className="h-4 w-4" /> },
    { text: "Show me all structural calculations for beam W18×55", icon: <FileText className="h-4 w-4" /> },
    { text: "Find all projects using ASCE 7-16 seismic design criteria", icon: <Network className="h-4 w-4" /> },
    { text: "What are the latest IBC amendments for Texas?", icon: <FileText className="h-4 w-4" /> },
    { text: "Show me MEP coordination drawings for high-rise buildings", icon: <FileText className="h-4 w-4" /> },
    { text: "Find all stamped calculations by PE license 12345", icon: <Network className="h-4 w-4" /> },
    { text: "What foundation types were used in similar soil conditions?", icon: <Network className="h-4 w-4" /> },
    { text: "Show me all RFI responses related to concrete strength", icon: <FileText className="h-4 w-4" /> },
    { text: "Find precedent for parking garage ramp slopes in Austin", icon: <Network className="h-4 w-4" /> },
    { text: "What fire protection systems are required for this occupancy?", icon: <FileText className="h-4 w-4" /> },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);

    setTimeout(() => {
      // Generate AI Synopsis and results based on query
      const { synopsis, results } = generateContextualResponse(searchQuery);
      setAiSynopsis(synopsis);
      setSearchResults(results);
      setIsSearching(false);
    }, 1200);
  };

  const generateContextualResponse = (query: string): { synopsis: string; results: SearchResult[] } => {
    const lowerQuery = query.toLowerCase();

    // Wind speed query
    if (lowerQuery.includes("wind speed") && lowerQuery.includes("austin")) {
      return {
        synopsis: "Based on your query about Austin wind speeds, I've found that commercial buildings in Austin, TX require a design wind speed of **115 mph** per ASCE 7-16. This applies to Risk Category II structures. Key considerations: exposure category affects the final design pressure, and local amendments to the IBC may apply. I've identified 2 relevant calculation documents and 5 related projects using these criteria.",
        results: [
          {
            type: "document",
            icon: "📜",
            title: "ASCE 7-16 Wind Load Calculations - Austin, TX",
            subtitle: "Structural Calculation",
            content: "For commercial buildings in Austin, TX (Risk Category II), the design wind speed is 115 mph (3-second gust). This is based on ASCE 7-16 Figure 26.5-1A for the Austin region. The base wind speed may be modified based on exposure category (B, C, or D) and topographic factors...",
            metadata: "Discipline: Structural | Revision: C | Date: 2024-10-15",
            footer: "Stamped by: John Smith, PE 12345",
          },
          {
            type: "document",
            icon: "📐",
            title: "Wind Load Design Criteria - Commercial Buildings",
            subtitle: "Design Standard",
            content: "Austin commercial structures must be designed for wind speeds per local amendments to the International Building Code. The base wind speed of 115 mph may be modified based on exposure category (B, C, or D) and topographic factors per ASCE 7-16 Section 26.7...",
            metadata: "Discipline: Structural | Revision: B | Date: 2024-08-22",
            footer: "Stamped by: Jane Doe, PE 54321",
          },
          {
            type: "relationship",
            icon: "🔗",
            title: "Related Projects Using Similar Wind Criteria",
            content: "5 projects in your database use the same wind design criteria: Downtown Office Building, Residential Tower, Medical Center Expansion, Tech Campus Phase 2, Mixed-Use Development.",
          },
        ],
      };
    }

    // Beam W18x55 query
    if (lowerQuery.includes("w18") || lowerQuery.includes("beam")) {
      return {
        synopsis: "I've located **8 structural calculations** featuring W18×55 wide flange beams in your document library. This beam size is commonly used for 25-30 ft spans in office and commercial applications. The calculations show typical loading conditions of 150-200 PLF with deflection limits of L/360. All documents are PE-stamped and include connection details. The most recent usage was in the Tech Campus Phase 2 project (September 2024).",
        results: [
          {
            type: "document",
            icon: "📊",
            title: "Beam Schedule - Office Building Floor Framing",
            subtitle: "Structural Calculation",
            content: "W18×55 beams specified for 28-ft spans supporting composite metal deck. Design load: 180 PLF (DL=80 PLF, LL=100 PLF). Deflection: L/420 under live load. Connections: bolted double-angle to columns. AISC 360-16 compliant.",
            metadata: "Discipline: Structural | Revision: D | Date: 2024-09-18",
            footer: "Stamped by: Michael Chen, PE 67890",
          },
          {
            type: "document",
            icon: "📐",
            title: "Gravity Framing Analysis - Retail Center",
            subtitle: "Structural Calculation",
            content: "W18×55 members used in typical bay framing (30' × 30' grid). Composite action with 3\" deck on 1.5\" metal deck. Shear studs at 12\" o.c. Camber: 3/4\". Verified for vibration per AISC Design Guide 11.",
            metadata: "Discipline: Structural | Revision: B | Date: 2024-07-22",
            footer: "Stamped by: Sarah Johnson, PE 45678",
          },
          {
            type: "relationship",
            icon: "🔗",
            title: "Projects Using W18×55 Beams",
            content: "8 projects in database: Tech Campus Phase 2, Retail Center Expansion, Medical Office Building, Corporate Headquarters, Mixed-Use Development, Parking Structure Level 3, Library Renovation, Warehouse Addition.",
          },
        ],
      };
    }

    // ASCE 7-16 seismic query
    if (lowerQuery.includes("asce") && lowerQuery.includes("seismic")) {
      return {
        synopsis: "I've identified **12 projects** in your database that utilize ASCE 7-16 seismic design criteria. Most are located in Seismic Design Categories B and C. Common design parameters include: Site Class D, Ss=0.25g to 0.50g, response modification factor R=8 for special moment frames. All projects include seismic force-resisting system calculations and drift analysis. The latest project (October 2024) demonstrates compliance with 2021 IBC seismic provisions.",
        results: [
          {
            type: "document",
            icon: "🏗️",
            title: "Seismic Design Criteria - Hospital Expansion",
            subtitle: "Structural Calculation",
            content: "ASCE 7-16 seismic analysis for Risk Category IV structure. Site Class D, Ss=0.45g, S1=0.18g. Seismic Design Category D. Special reinforced concrete moment frames (R=8). Base shear: 450 kips. Story drift: 1.2% (within 2.0% limit).",
            metadata: "Discipline: Structural | Revision: E | Date: 2024-10-08",
            footer: "Stamped by: David Rodriguez, PE 23456",
          },
          {
            type: "document",
            icon: "📋",
            title: "Lateral Force Analysis - Office Tower",
            subtitle: "Structural Calculation",
            content: "Equivalent lateral force procedure per ASCE 7-16 Section 12.8. Site Class C, Ss=0.33g. SDC C. Steel special moment frames with R=8. Redundancy factor ρ=1.0. Seismic base shear distributed per vertical distribution formula.",
            metadata: "Discipline: Structural | Revision: C | Date: 2024-08-15",
            footer: "Stamped by: Emily Martinez, PE 78901",
          },
          {
            type: "relationship",
            icon: "🌐",
            title: "ASCE 7-16 Seismic Projects Network",
            content: "12 projects using ASCE 7-16 seismic criteria across SDC B, C, and D. Includes hospitals, office buildings, schools, and mixed-use developments. All feature compliant SFRS designs and peer review documentation.",
          },
        ],
      };
    }

    // IBC amendments query
    if (lowerQuery.includes("ibc") && lowerQuery.includes("texas")) {
      return {
        synopsis: "Texas has adopted the **2021 International Building Code** with state-specific amendments effective September 2022. Key amendments include: modified wind speed maps (generally 10-15 mph higher than base IBC), specific foundation requirements for expansive soils, and updated energy code references. I've found 3 summary documents and 15 projects designed under these amendments. Local jurisdictions (Austin, Houston, Dallas) may have additional requirements.",
        results: [
          {
            type: "document",
            icon: "📜",
            title: "Texas IBC Amendments Summary - 2021 Edition",
            subtitle: "Code Reference",
            content: "Comprehensive summary of Texas amendments to 2021 IBC. Includes: Chapter 16 (Structural Design) modifications for wind speeds, Chapter 18 (Soils) requirements for expansive clay, Chapter 29 (Plumbing) Texas-specific fixture requirements. Effective date: September 1, 2022.",
            metadata: "Document Type: Code Summary | Date: 2022-09-01",
            footer: "Published by: Texas Department of Licensing and Regulation",
          },
          {
            type: "document",
            icon: "🏛️",
            title: "City of Austin Local Amendments to IBC",
            subtitle: "Municipal Code",
            content: "Austin-specific amendments include: enhanced wildfire protection (Chapter 7), green building requirements, water conservation standards, and accessibility provisions exceeding ADA minimums. Must be used in conjunction with state amendments.",
            metadata: "Document Type: Municipal Code | Revision: 2023-R2 | Date: 2023-06-15",
            footer: "Authority: City of Austin Development Services",
          },
          {
            type: "relationship",
            icon: "📚",
            title: "Projects Designed Under Texas IBC 2021",
            content: "15 projects in database comply with Texas 2021 IBC amendments: includes residential, commercial, and institutional buildings across Austin, Houston, San Antonio, and Dallas jurisdictions.",
          },
        ],
      };
    }

    // MEP coordination query
    if (lowerQuery.includes("mep") && lowerQuery.includes("high-rise")) {
      return {
        synopsis: "I've found **6 MEP coordination drawing sets** for high-rise buildings (10+ stories) in your library. These drawings show resolution of conflicts between structural, mechanical, electrical, and plumbing systems. Common coordination issues addressed: beam penetrations for ductwork, ceiling height conflicts, vertical shaft alignments, and equipment access. All sets include clash detection reports from BIM coordination. Latest set is from the Residential Tower project (August 2024).",
        results: [
          {
            type: "document",
            icon: "🏢",
            title: "MEP Coordination Drawings - Residential Tower",
            subtitle: "Coordination Drawing Set",
            content: "23-story residential tower MEP coordination. Resolved 147 clashes from Navisworks analysis. Key resolutions: HVAC duct routing around transfer beams (Level 3), plumbing riser relocation to avoid moment frame, electrical room expansion for additional panels. Coordinated ceiling heights: 9'-0\" typical.",
            metadata: "Discipline: MEP Coordination | Sheet Count: 45 | Date: 2024-08-20",
            footer: "Coordinated by: Martinez Engineering Group",
          },
          {
            type: "document",
            icon: "⚡",
            title: "BIM Coordination Report - Office High-Rise",
            subtitle: "Clash Detection Report",
            content: "18-story office building BIM coordination summary. 203 clashes identified, 198 resolved. Categories: hard clashes (structural-MEP), soft clashes (clearance violations), workflow clashes (sequencing). Final coordination model approved by all disciplines.",
            metadata: "Document Type: BIM Report | Revision: Final | Date: 2024-06-10",
            footer: "BIM Manager: Thompson Associates",
          },
          {
            type: "relationship",
            icon: "🔧",
            title: "High-Rise MEP Coordination Projects",
            content: "6 high-rise projects with full MEP coordination: Residential Tower (23 floors), Office High-Rise (18 floors), Mixed-Use Tower (15 floors), Hotel Development (12 floors), Condominium Tower (20 floors), Corporate Headquarters (14 floors).",
          },
        ],
      };
    }

    // PE license search query
    if (lowerQuery.includes("pe") && lowerQuery.includes("12345")) {
      return {
        synopsis: "I've compiled all documents stamped by **PE License 12345 (John Smith, PE)**. His portfolio includes 23 structural calculations, 15 drawing sets, and 8 design criteria documents spanning 2022-2024. Primary expertise: commercial and institutional structures, steel and concrete design. All documents are current with latest revisions. Most recent stamp: Foundation Plan for Medical Center (October 15, 2024).",
        results: [
          {
            type: "document",
            icon: "🏗️",
            title: "Foundation Design - Medical Center Expansion",
            subtitle: "Structural Calculation",
            content: "Spread footing and drilled pier foundation design for 4-story medical center addition. Soil bearing capacity: 3,000 PSF. Typical footings: 8'×8'×2' with #5 bars @ 12\" o.c. E/W. Drilled piers: 24\" diameter, 15' depth for column loads exceeding 150 kips.",
            metadata: "Discipline: Structural | Revision: C | Date: 2024-10-15",
            footer: "Stamped by: John Smith, PE 12345",
          },
          {
            type: "document",
            icon: "📐",
            title: "Structural Framing Plan - Tech Campus Phase 2",
            subtitle: "Construction Drawing",
            content: "Steel framing plan for 35,000 SF office building. Typical bay: 30'×30' with W18×55 beams and W14×90 columns. Composite metal deck: 3\" on 1.5\". Lateral system: steel braced frames. Connection details on sheets S-5 through S-8.",
            metadata: "Discipline: Structural | Sheet: S-3 | Date: 2024-09-22",
            footer: "Stamped by: John Smith, PE 12345",
          },
          {
            type: "relationship",
            icon: "👤",
            title: "John Smith, PE 12345 - Project Portfolio",
            content: "23 projects stamped by John Smith, PE: Medical Center Expansion, Tech Campus Phase 2, Retail Center, Office Building, Parking Structure, School Addition, Library Renovation, and 16 others. Specialization: structural engineering, steel/concrete design.",
          },
        ],
      };
    }

    // Foundation types query
    if (lowerQuery.includes("foundation") && lowerQuery.includes("soil")) {
      return {
        synopsis: "Based on your soil conditions query, I've identified **9 projects** with similar geotechnical profiles (expansive clay, PI>30, swell potential). Foundation solutions used: post-tensioned slabs (5 projects), drilled piers with grade beams (3 projects), and helical piers (1 project). Typical depths: 12-18 feet below grade. All designs include moisture barriers and proper drainage. Success rate: 100% with no reported distress after 2+ years.",
        results: [
          {
            type: "document",
            icon: "🏗️",
            title: "Post-Tensioned Slab Design - Expansive Clay Site",
            subtitle: "Foundation Calculation",
            content: "PT slab design for site with high plasticity clay (PI=45, swell potential 6\"). Slab thickness: 6\" with 0.6 PSI post-tensioning. Edge thickening: 24\" × 24\". Void form: 6\" beneath interior slab. Perimeter drainage and moisture barrier per PTI DC10.5-12.",
            metadata: "Discipline: Structural | Revision: B | Date: 2024-07-30",
            footer: "Stamped by: Robert Williams, PE 34567",
          },
          {
            type: "document",
            icon: "⛏️",
            title: "Drilled Pier Foundation - Expansive Soil Report",
            subtitle: "Geotechnical Recommendation",
            content: "Drilled pier foundation recommended for expansive clay site (PI=38). Pier diameter: 18\", depth: 15' into stable clay. Grade beams: 12\" × 18\" with 2\" void box. Estimated skin friction: 400 PSF. End bearing: 6,000 PSF. Piers designed for 2\" differential movement.",
            metadata: "Discipline: Geotechnical | Report No: GT-2024-089 | Date: 2024-05-12",
            footer: "Prepared by: Soil Testing Services, Inc.",
          },
          {
            type: "relationship",
            icon: "🌍",
            title: "Similar Soil Condition Projects",
            content: "9 projects with expansive clay soils (PI 30-50): 5 used post-tensioned slabs, 3 used drilled pier/grade beam systems, 1 used helical piers. All located in Central Texas region with similar geotechnical profiles.",
          },
        ],
      };
    }

    // RFI concrete query
    if (lowerQuery.includes("rfi") && lowerQuery.includes("concrete")) {
      return {
        synopsis: "I've found **14 RFI responses** related to concrete strength specifications across 8 projects. Common topics: 28-day strength verification (6 RFIs), cold weather placement procedures (3 RFIs), high-early strength mix approvals (2 RFIs), and strength test failures/retests (3 RFIs). All responses include engineer's resolution and contractor acknowledgment. Typical turnaround: 3-5 business days. Most recent RFI resolved October 2024.",
        results: [
          {
            type: "document",
            icon: "❓",
            title: "RFI #047 - Concrete Strength for Post-Tensioned Slab",
            subtitle: "Request for Information",
            content: "Question: Can PT slab be stressed at 2,500 PSI instead of specified 3,000 PSI? Response: No, maintain 3,000 PSI minimum per structural drawings Sheet S-2 Note 4. PT stressing requires 3,000 PSI to prevent cracking and ensure adequate bond. Approved mix design achieves 3,500 PSI at 3 days.",
            metadata: "Project: Office Building | RFI #047 | Date: 2024-10-18",
            footer: "Responded by: John Smith, PE 12345",
          },
          {
            type: "document",
            icon: "📋",
            title: "RFI #023 - Cold Weather Concrete Placement",
            subtitle: "Request for Information",
            content: "Question: Forecast shows 35°F overnight. Can we place foundation concrete? Response: Yes, with cold weather protection per ACI 306. Requirements: heated enclosure maintaining 50°F minimum for 48 hours, insulated blankets, accelerated mix (Type III cement). Submit temperature monitoring logs.",
            metadata: "Project: Retail Center | RFI #023 | Date: 2024-01-15",
            footer: "Responded by: Sarah Johnson, PE 45678",
          },
          {
            type: "relationship",
            icon: "💬",
            title: "Concrete-Related RFIs Across Projects",
            content: "14 RFIs addressing concrete strength: 6 about 28-day verification, 3 about cold weather placement, 2 about high-early strength mixes, 3 about test failures. Average response time: 3.8 days. All resolved with engineer approval or alternative solutions.",
          },
        ],
      };
    }

    // Parking garage ramp query
    if (lowerQuery.includes("parking") && lowerQuery.includes("ramp")) {
      return {
        synopsis: "I've identified **7 parking garage projects** in Austin with documented ramp slope designs. Code-compliant slopes range from 5% to 6.67% (maximum per IBC 406.2.6). Straight ramps: typically 5-6%. Helical ramps: 10-12% with speed bumps. All designs include proper drainage (2% cross-slope) and non-slip surface treatments. The most recent precedent is the Medical Center Parking Structure (September 2024) using 5.5% straight ramps.",
        results: [
          {
            type: "document",
            icon: "🅿️",
            title: "Parking Structure Ramp Design - Medical Center",
            subtitle: "Civil/Structural Drawing",
            content: "5-level parking structure with two straight ramps. Ramp slope: 5.5% (complies with 6.67% max per IBC 406.2.6). Ramp width: 20' (two-way traffic). Cross-slope: 2% for drainage. Surface: broom-finished concrete with sealer. Transition slopes: 2% max to prevent scraping.",
            metadata: "Discipline: Civil | Sheet: C-4 | Date: 2024-09-10",
            footer: "Designed by: Austin Engineering Partners",
          },
          {
            type: "document",
            icon: "🌀",
            title: "Helical Ramp Analysis - Downtown Parking Garage",
            subtitle: "Structural Calculation",
            content: "Double-helix ramp design for constrained urban site. Ramp slope: 11% with speed control measures (rumble strips every 50'). Inside radius: 35', outside radius: 55'. Superelevation: 3% to counteract centrifugal force. Guardrail: 42\" high per IBC 1015.2.",
            metadata: "Discipline: Structural | Revision: C | Date: 2024-03-22",
            footer: "Stamped by: Michael Chen, PE 67890",
          },
          {
            type: "relationship",
            icon: "🚗",
            title: "Austin Parking Garage Ramp Precedents",
            content: "7 parking structures in Austin: 5 use straight ramps (5-6% slope), 2 use helical ramps (10-12% slope). All comply with IBC and local amendments. Typical ramp widths: 18-24 feet. All include proper drainage and surface treatments.",
          },
        ],
      };
    }

    // Fire protection query
    if (lowerQuery.includes("fire protection") && lowerQuery.includes("occupancy")) {
      return {
        synopsis: "Fire protection requirements vary significantly by occupancy type per IBC Chapter 9. I've compiled requirements for common occupancies: **Assembly (A)** - automatic sprinklers required for >300 occupants or >12,000 SF; **Business (B)** - sprinklers required for buildings >2 stories or >5,000 SF per floor; **Residential (R)** - NFPA 13R or 13D sprinklers required; **Mercantile (M)** - sprinklers required for >12,000 SF or >3 stories. All systems must comply with NFPA standards and local fire marshal requirements.",
        results: [
          {
            type: "document",
            icon: "🔥",
            title: "Fire Protection Design Criteria - Office Building (Group B)",
            subtitle: "Fire Protection Specification",
            content: "4-story office building (Group B occupancy) requires automatic sprinkler system per IBC 903.2.2. System type: NFPA 13 wet-pipe. Design density: 0.10 GPM/SF over 1,500 SF. Water supply: 750 GPM at 65 PSI. Fire alarm: addressable system with voice evacuation per NFPA 72.",
            metadata: "Discipline: Fire Protection | Revision: B | Date: 2024-08-05",
            footer: "Designed by: Fire Safety Engineering, LLC",
          },
          {
            type: "document",
            icon: "🏢",
            title: "Fire Protection Systems - Mixed-Use Development",
            subtitle: "Code Analysis",
            content: "Mixed-use building: Group A (assembly) on Level 1, Group R-2 (residential) on Levels 2-5. Requirements: NFPA 13 sprinklers throughout, 2-hour fire separation between occupancies, Type IA construction, two-exit stairwells with 1-hour enclosures. Fire alarm integrated across all occupancies.",
            metadata: "Document Type: Code Study | Date: 2024-06-18",
            footer: "Prepared by: Building Code Consultants",
          },
          {
            type: "relationship",
            icon: "🛡️",
            title: "Fire Protection Systems by Occupancy Type",
            content: "Database includes fire protection designs for: Assembly (A) - 4 projects, Business (B) - 12 projects, Residential (R) - 8 projects, Mercantile (M) - 3 projects, Educational (E) - 5 projects. All compliant with IBC Chapter 9 and NFPA standards.",
          },
        ],
      };
    }

    // Default response
    return {
      synopsis: "I've analyzed your query and searched across semantic content, project relationships, and historical timelines. The results below represent the most relevant documents and insights for your engineering needs. Let me know if you'd like me to dive deeper into any specific area.",
      results: [
        {
          type: "document",
          icon: "📄",
          title: "Relevant Engineering Document",
          subtitle: "Technical Document",
          content: "This document contains information relevant to your search query. Additional details and specifications can be found in the full document.",
          metadata: "Discipline: General | Date: 2024-10-01",
          footer: "Stamped by: Engineering Professional",
        },
      ],
    };
  };

  const handleExampleClick = (query: string) => {
    setSearchQuery(query);
    setTimeout(() => {
      document.querySelector<HTMLFormElement>("form")?.requestSubmit();
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      <AnimatedBackground />
      
      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="p-6 border-b border-white/10 bg-black/20 backdrop-blur-md">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Spinning ETHD Logo */}
              <img 
                src="/ethd-logo.gif" 
                alt="ETHD Logo" 
                className="h-12 w-12 object-contain"
              />
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  EthD-MRS
                </h1>
                <p className="text-sm text-blue-200/80">Engineering Document Management & Retrieval</p>
              </div>
            </div>
            
            {/* Upload Document Button */}
            <Button
              variant="outline"
              className="border-blue-400/40 text-blue-200 hover:bg-blue-500/20 hover:border-blue-400/60 transition-all flex items-center gap-2"
              onClick={() => {
                // Placeholder for upload functionality
                alert('Upload document functionality coming soon!');
              }}
            >
              <Upload className="h-4 w-4" />
              Upload Document
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex flex-col items-center justify-start pt-24 px-6 pb-12">
          <div className="w-full max-w-5xl">
            {/* Title Section */}
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent leading-tight">
                Intelligent Engineering Search
              </h2>
              <p className="text-xl text-blue-100/70">
                Discover insights across documents, relationships, and timelines
              </p>
            </div>

            {/* Search Badge */}
            <div className="flex justify-center mb-8 animate-fade-in-delay">
              <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 rounded-full text-sm font-medium text-blue-200 backdrop-blur-sm glow-border">
                <Sparkles className="h-4 w-4 text-yellow-300 animate-pulse" />
                <span>Semantic • Graph • Timeline</span>
              </div>
            </div>
            
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="mb-10 animate-fade-in-delay-2">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-500"></div>
                <div className="relative">
                  <Input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="What knowledge are you seeking?"
                    className="h-16 text-lg pl-14 pr-32 bg-slate-900/90 border-2 border-blue-400/50 focus:border-purple-400 text-white placeholder:text-blue-200/40 transition-all shadow-2xl rounded-2xl backdrop-blur-sm"
                  />
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-blue-300/60" />
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSearching}
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-12 px-6 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
                  >
                    {isSearching ? (
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                        <span>Searching</span>
                      </div>
                    ) : (
                      "Search"
                    )}
                  </Button>
                </div>
              </div>
            </form>

            {/* Example Queries */}
            {!searchResults.length && !isSearching && (
              <div className="space-y-4 animate-fade-in-delay-3">
                <p className="text-center text-sm text-blue-200/60 mb-5">Try asking:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {exampleQueries.map((query, index) => (
                    <button
                      key={index}
                      onClick={() => handleExampleClick(query.text)}
                      className="group p-4 bg-slate-800/40 border border-blue-400/20 rounded-xl text-left hover:bg-slate-800/60 hover:border-blue-400/40 transition-all duration-300 backdrop-blur-sm hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-blue-500/20 rounded-lg text-blue-300 group-hover:bg-blue-500/30 transition-colors">
                          {query.icon}
                        </div>
                        <p className="text-sm text-blue-100/80 leading-relaxed">{query.text}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* AI Synopsis - Copilot Summary */}
            {aiSynopsis && !isSearching && (
              <div className="mb-8 animate-fade-in">
                <Card className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 border-purple-400/30 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-purple-500/20 rounded-xl">
                        <Brain className="h-6 w-6 text-purple-300" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-purple-200 mb-3 flex items-center gap-2">
                          AI Synopsis
                          <span className="text-xs px-2 py-1 bg-purple-500/30 rounded-full text-purple-200">Copilot</span>
                        </h3>
                        <p className="text-blue-100/90 leading-relaxed whitespace-pre-line">
                          {aiSynopsis}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Search Results */}
            {searchResults.length > 0 && !isSearching && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-semibold text-white">
                    {searchResults.length} Source Documents
                  </h3>
                  <button
                    onClick={() => {
                      setSearchResults([]);
                      setSearchQuery("");
                      setAiSynopsis("");
                    }}
                    className="text-sm text-blue-300 hover:text-blue-200 transition-colors"
                  >
                    Clear results
                  </button>
                </div>

                {searchResults.map((result, index) => (
                  <Card
                    key={index}
                    className="bg-slate-800/40 border-blue-400/20 hover:border-blue-400/40 hover:bg-slate-800/60 transition-all duration-300 backdrop-blur-sm animate-slide-up hover:scale-[1.02] hover:shadow-xl hover:shadow-blue-500/20"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="text-4xl flex-shrink-0 animate-bounce-subtle">{result.icon}</div>

                        <div className="flex-1">
                          {result.subtitle && (
                            <div className="text-xs font-medium text-purple-300 mb-2 flex items-center gap-2">
                              <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
                              {result.subtitle}
                            </div>
                          )}
                          <h4 className="text-xl font-semibold text-white mb-3">
                            {result.title}
                          </h4>
                          <p className="text-blue-100/70 leading-relaxed mb-4">
                            {result.content}
                          </p>

                          {result.metadata && (
                            <div className="text-xs text-blue-200/50 mb-3 font-mono">
                              {result.metadata}
                            </div>
                          )}

                          {result.footer && (
                            <div className="pt-3 border-t border-blue-400/20">
                              <div className="text-sm text-blue-200/70">
                                {result.footer}
                              </div>
                            </div>
                          )}

                          <div className="mt-4">
                            <Button 
                              variant="outline" 
                              size="sm"
                              className="border-blue-400/40 text-blue-200 hover:bg-blue-500/20 hover:border-blue-400/60 transition-all"
                            >
                              View Details
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="p-6 border-t border-white/10 bg-black/20 backdrop-blur-md">
          <div className="max-w-6xl mx-auto text-center text-sm text-blue-200/60">
            Smart RAG System for PE Firms
          </div>
        </footer>
      </div>

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }

        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }

        .animate-fade-in-delay {
          animation: fade-in 0.6s ease-out 0.2s both;
        }

        .animate-fade-in-delay-2 {
          animation: fade-in 0.6s ease-out 0.4s both;
        }

        .animate-fade-in-delay-3 {
          animation: fade-in 0.6s ease-out 0.6s both;
        }

        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-slide-up {
          animation: slide-up 0.5s ease-out both;
        }

        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        .animate-bounce-subtle {
          animation: bounce-subtle 2s ease-in-out infinite;
        }

        .glow-border {
          box-shadow: 0 0 20px rgba(96, 165, 250, 0.3);
        }
      `}</style>
    </div>
  );
}

