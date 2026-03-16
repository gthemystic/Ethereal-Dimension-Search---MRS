import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search as SearchIcon } from "lucide-react";

export default function Search() {
  const [searchQuery] = useState(
    "Show all calculations related to beam design in projects stamped by John Smith, PE."
  );

  const searchResults = [
    {
      type: "calculation",
      icon: "📜",
      title: "Beam Shear Stress Calculations - S-101",
      discipline: "Structural",
      revision: "C",
      excerpt:
        "The beam design for the second floor utilizes W18x55 sections with calculated shear stress of 12.5 ksi. Stamped by John Smith, PE 12345 on March 15, 2024.",
      stampedBy: "John Smith, PE 12345",
      stampDate: "2024-03-15",
    },
    {
      type: "calculation",
      icon: "📜",
      title: "Moment Connection Design - S-205",
      discipline: "Structural",
      revision: "B",
      excerpt:
        "Beam-to-column moment connections designed per AISC 358. Connection capacity verified for W18x55 beam sections. Reviewed by John Smith, PE.",
      stampedBy: "John Smith, PE 12345",
      stampDate: "2024-04-22",
    },
    {
      type: "drawing",
      icon: "📐",
      title: "Structural Framing Plan - Level 2",
      discipline: "Structural",
      revision: "D",
      excerpt:
        "Second floor framing layout showing beam grid with W18x55 members at 20' spacing. All structural calculations referenced in S-101 through S-110.",
      stampedBy: "John Smith, PE 12345",
      stampDate: "2024-05-10",
    },
    {
      type: "calculation",
      icon: "📜",
      title: "Deflection Analysis - Typical Beam",
      discipline: "Structural",
      revision: "A",
      excerpt:
        "Live load deflection analysis for typical beam spans. W18x55 sections meet L/360 criteria under design loads as calculated by John Smith, PE.",
      stampedBy: "John Smith, PE 12345",
      stampDate: "2024-03-28",
    },
  ];

  const highlightKeywords = (text: string, keywords: string[]) => {
    let result = text;
    keywords.forEach((keyword) => {
      const regex = new RegExp(`(${keyword})`, "gi");
      result = result.replace(
        regex,
        '<mark class="bg-primary/30 text-primary px-1 rounded">$1</mark>'
      );
    });
    return result;
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative">
          <Input
            type="text"
            value={searchQuery}
            readOnly
            className="h-14 text-base pl-6 pr-16 bg-white border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
          />
          <Button
            size="icon"
            className="absolute right-2 top-2 h-10 w-10"
          >
            <SearchIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Results Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-primary">
          {searchResults.length} Results Found
        </h2>
      </div>

      {/* Results List */}
      <div className="space-y-6">
        {searchResults.map((result, index) => (
          <Card
            key={index}
            className="bg-white border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-200"
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                {/* Document Icon */}
                <div className="text-4xl flex-shrink-0">{result.icon}</div>

                {/* Content */}
                <div className="flex-1">
                  {/* Header Row */}
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-primary mb-2">
                        {result.title}
                      </h3>
                      <div className="flex gap-4 text-sm text-muted-foreground">
                        <span>Discipline: {result.discipline}</span>
                        <span>Revision: {result.revision}</span>
                      </div>
                    </div>
                  </div>

                  {/* Excerpt */}
                  <div
                    className="text-sm leading-relaxed mb-4 text-foreground/90"
                    dangerouslySetInnerHTML={{
                      __html: highlightKeywords(result.excerpt, [
                        "beam",
                        "John Smith",
                      ]),
                    }}
                  />

                  {/* Footer */}
                  <div className="flex justify-between items-center pt-4 border-t border-primary/10">
                    <div className="text-sm text-muted-foreground">
                      Stamped by:{" "}
                      <span className="text-primary font-medium">
                        {result.stampedBy}
                      </span>{" "}
                      on {result.stampDate}
                    </div>
                    <Button variant="outline" size="sm" className="glow-cyan">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

