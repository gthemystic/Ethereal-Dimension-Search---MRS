"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Sparkles, FileText, Network, Brain, Upload } from "lucide-react";
import AnimatedBackground from "@/components/animated-background";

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
    { text: "Show me all structural calculations for beam W18x55", icon: <FileText className="h-4 w-4" /> },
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
      const { synopsis, results } = generateContextualResponse(searchQuery);
      setAiSynopsis(synopsis);
      setSearchResults(results);
      setIsSearching(false);
    }, 1200);
  };

  const generateContextualResponse = (query: string): { synopsis: string; results: SearchResult[] } => {
    const lowerQuery = query.toLowerCase();

    if (lowerQuery.includes("wind speed") && lowerQuery.includes("austin")) {
      return {
        synopsis: "Based on your query about Austin wind speeds, I've found that commercial buildings in Austin, TX require a design wind speed of **115 mph** per ASCE 7-16. This applies to Risk Category II structures. Key considerations: exposure category affects the final design pressure, and local amendments to the IBC may apply. I've identified 2 relevant calculation documents and 5 related projects using these criteria.",
        results: [
          {
            type: "document",
            icon: "📜",
            title: "ASCE 7-16 Wind Load Calculations - Austin, TX",
            subtitle: "Structural Calculation",
            content: "For commercial buildings in Austin, TX (Risk Category II), the design wind speed is 115 mph (3-second gust). This is based on ASCE 7-16 Figure 26.5-1A for the Austin region.",
            metadata: "Discipline: Structural | Revision: C | Date: 2024-10-15",
            footer: "Stamped by: John Smith, PE 12345",
          },
          {
            type: "document",
            icon: "📐",
            title: "Wind Load Design Criteria - Commercial Buildings",
            subtitle: "Design Standard",
            content: "Austin commercial structures must be designed for wind speeds per local amendments to the International Building Code. The base wind speed of 115 mph may be modified based on exposure category.",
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

    if (lowerQuery.includes("w18") || lowerQuery.includes("beam")) {
      return {
        synopsis: "I've located **8 structural calculations** featuring W18x55 wide flange beams in your document library. This beam size is commonly used for 25-30 ft spans in office and commercial applications.",
        results: [
          {
            type: "document",
            icon: "📊",
            title: "Beam Schedule - Office Building Floor Framing",
            subtitle: "Structural Calculation",
            content: "W18x55 beams specified for 28-ft spans supporting composite metal deck. Design load: 180 PLF (DL=80 PLF, LL=100 PLF). Deflection: L/420 under live load.",
            metadata: "Discipline: Structural | Revision: D | Date: 2024-09-18",
            footer: "Stamped by: Michael Chen, PE 67890",
          },
          {
            type: "document",
            icon: "📐",
            title: "Gravity Framing Analysis - Retail Center",
            subtitle: "Structural Calculation",
            content: "W18x55 members used in typical bay framing (30' x 30' grid). Composite action with 3\" deck on 1.5\" metal deck.",
            metadata: "Discipline: Structural | Revision: B | Date: 2024-07-22",
            footer: "Stamped by: Sarah Johnson, PE 45678",
          },
          {
            type: "relationship",
            icon: "🔗",
            title: "Projects Using W18x55 Beams",
            content: "8 projects in database: Tech Campus Phase 2, Retail Center Expansion, Medical Office Building, Corporate Headquarters, Mixed-Use Development, Parking Structure Level 3.",
          },
        ],
      };
    }

    if (lowerQuery.includes("asce") && lowerQuery.includes("seismic")) {
      return {
        synopsis: "I've identified **12 projects** in your database that utilize ASCE 7-16 seismic design criteria. Most are located in Seismic Design Categories B and C.",
        results: [
          {
            type: "document",
            icon: "🏗️",
            title: "Seismic Design Criteria - Hospital Expansion",
            subtitle: "Structural Calculation",
            content: "ASCE 7-16 seismic analysis for Risk Category IV structure. Site Class D, Ss=0.45g, S1=0.18g. Seismic Design Category D.",
            metadata: "Discipline: Structural | Revision: E | Date: 2024-10-08",
            footer: "Stamped by: David Rodriguez, PE 23456",
          },
          {
            type: "document",
            icon: "📋",
            title: "Lateral Force Analysis - Office Tower",
            subtitle: "Structural Calculation",
            content: "Equivalent lateral force procedure per ASCE 7-16 Section 12.8. Site Class C, Ss=0.33g. SDC C.",
            metadata: "Discipline: Structural | Revision: C | Date: 2024-08-15",
            footer: "Stamped by: Emily Martinez, PE 78901",
          },
          {
            type: "relationship",
            icon: "🌐",
            title: "ASCE 7-16 Seismic Projects Network",
            content: "12 projects using ASCE 7-16 seismic criteria across SDC B, C, and D. Includes hospitals, office buildings, schools, and mixed-use developments.",
          },
        ],
      };
    }

    return {
      synopsis: "I've analyzed your query and searched across semantic content, project relationships, and historical timelines. The results below represent the most relevant documents and insights for your engineering needs.",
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
      
      <div className="relative z-10">
        <header className="p-6 border-b border-white/10 bg-black/20 backdrop-blur-md">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Brain className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  EthD-MRS
                </h1>
                <p className="text-sm text-blue-200/80">Engineering Document Management & Retrieval</p>
              </div>
            </div>
            
            <Button
              variant="outline"
              className="border-blue-400/40 text-blue-200 hover:bg-blue-500/20 hover:border-blue-400/60 transition-all flex items-center gap-2"
              onClick={() => {
                alert('Upload document functionality coming soon!');
              }}
            >
              <Upload className="h-4 w-4" />
              Upload Document
            </Button>
          </div>
        </header>

        <main className="flex flex-col items-center justify-start pt-24 px-6 pb-12">
          <div className="w-full max-w-5xl">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent leading-tight">
                Intelligent Engineering Search
              </h2>
              <p className="text-xl text-blue-100/70">
                Discover insights across documents, relationships, and timelines
              </p>
            </div>

            <div className="flex justify-center mb-8 animate-fade-in-delay">
              <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 rounded-full text-sm font-medium text-blue-200 backdrop-blur-sm">
                <Sparkles className="h-4 w-4 text-yellow-300 animate-pulse" />
                <span>Semantic &bull; Graph &bull; Timeline</span>
              </div>
            </div>
            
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

        <footer className="p-6 border-t border-white/10 bg-black/20 backdrop-blur-md">
          <div className="max-w-6xl mx-auto text-center text-sm text-blue-200/60">
            Smart RAG System for PE Firms
          </div>
        </footer>
      </div>

      <style jsx>{`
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
      `}</style>
    </div>
  );
}
