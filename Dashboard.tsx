import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search } from "lucide-react";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation("/search");
    }
  };

  const handleExampleQuery = () => {
    setSearchQuery("What is the design wind speed for Austin commercial buildings?");
  };

  const recentDocuments = [
    {
      title: "Foundation Plan - Downtown Office",
      engineer: "John Smith, PE 12345",
      date: "2024-10-15",
    },
    {
      title: "Beam Shear Stress Calculations",
      engineer: "Jane Doe, PE 54321",
      date: "2024-10-12",
    },
    {
      title: "MEP Coordination Drawing Set",
      engineer: "John Smith, PE 12345",
      date: "2024-10-08",
    },
  ];

  const alerts = [
    {
      icon: "🌊",
      type: "alert",
      message: "The Austin Energy Design Criteria was updated on Oct 24, 2025. This may affect 3 of your active projects.",
    },
    {
      icon: "⏰",
      type: "reminder",
      message: "Submittals for the 'Downtown Office Building' project are due in 7 days.",
    },
    {
      icon: "💡",
      type: "insight",
      message: "The 'W18x55' beam specification has been used successfully in 5 similar past projects.",
    },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-5xl font-bold mb-2 text-primary">
          Document Management System
        </h1>
        <p className="text-lg text-muted-foreground">Search and manage engineering documents, drawings, and calculations</p>
      </div>

      {/* Primary Search Bar */}
      <div className="mb-12">
        <form onSubmit={handleSearch} className="relative">
          <div className="relative">
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search documents, drawings, and calculations..."
              className="h-16 text-lg pl-6 pr-16 bg-white border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
            />
            <Button
              type="submit"
              size="icon"
              className="absolute right-2 top-2 h-12 w-12"
            >
              <Search className="h-5 w-5" />
            </Button>
          </div>
        </form>
        <div className="mt-3 text-center">
          <button
            onClick={handleExampleQuery}
            className="text-sm text-primary hover:text-primary/80 hover:underline transition-colors"
          >
            Example: "What is the design wind speed for Austin commercial buildings?"
          </button>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Alerts & Updates */}
        <Card className="bg-white border-gray-200 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl">
              <span className="text-3xl">🚨</span>
              <span className="text-primary">Alerts & Updates</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {alerts.map((alert, index) => (
                <li
                  key={index}
                  className={`p-4 rounded-lg border transition-all hover:shadow-md ${
                    alert.type === "alert"
                      ? "bg-red-50 border-red-200"
                      : alert.type === "reminder"
                      ? "bg-yellow-50 border-yellow-200"
                      : "bg-blue-50 border-blue-200"
                  }`}
                >
                  <div className="flex gap-3">
                    <span className="text-2xl flex-shrink-0">{alert.icon}</span>
                    <p className="text-sm leading-relaxed">{alert.message}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Recent Documents */}
        <Card className="bg-white border-gray-200 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl">
              <span className="text-3xl">📚</span>
              <span className="text-primary">Recent Documents</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {recentDocuments.map((doc, index) => (
                <li
                  key={index}
                  className="p-4 rounded-lg bg-gray-50 border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
                >
                  <h4 className="font-semibold mb-2 text-primary">{doc.title}</h4>
                  <div className="flex justify-between items-center text-sm text-muted-foreground">
                    <span>Stamped by: {doc.engineer}</span>
                    <span>{doc.date}</span>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

