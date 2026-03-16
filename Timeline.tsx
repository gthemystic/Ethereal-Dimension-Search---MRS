import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

interface TimelineEvent {
  date: string;
  dateLabel: string;
  icon: string;
  title: string;
  actor: string;
  action: string;
  documentLink?: string;
}

export default function Timeline() {
  const [selectedProject, setSelectedProject] = useState("Downtown Office Building");
  const [timelinePosition, setTimelinePosition] = useState([50]);

  const events: TimelineEvent[] = [
    {
      date: "2024-01-15",
      dateLabel: "Jan 2024",
      icon: "🎉",
      title: "Project Kickoff",
      actor: "Project Team",
      action:
        "Initial project meeting held with stakeholders. Scope and timeline established for the Downtown Office Building structural design.",
      documentLink: "Project Charter",
    },
    {
      date: "2024-03-15",
      dateLabel: "Mar 2024",
      icon: "✅",
      title: "Foundation Plan Stamped",
      actor: "John Smith, PE",
      action:
        "Revision C of drawing S-101 was officially stamped and submitted to the City of Austin for permit review.",
      documentLink: "S-101 Rev C",
    },
    {
      date: "2024-06-22",
      dateLabel: "Jun 2024",
      icon: "⚠️",
      title: "RFI Received - Beam Specification",
      actor: "General Contractor",
      action:
        "An RFI was received questioning the specification for W18x50 beams on the second floor. Engineering review initiated.",
      documentLink: "RFI-2024-042",
    },
    {
      date: "2024-08-10",
      dateLabel: "Aug 2024",
      icon: "✅",
      title: "Structural Framing Approved",
      actor: "City of Austin",
      action:
        "Building permit approved for structural framing. All calculations and drawings reviewed and accepted by the jurisdiction.",
      documentLink: "Permit #2024-STR-1234",
    },
    {
      date: "2024-10-25",
      dateLabel: "Oct 2024",
      icon: "🎉",
      title: "Construction Complete",
      actor: "Project Team",
      action:
        "Final inspection completed and certificate of occupancy issued. Project successfully delivered on schedule.",
      documentLink: "CO #2024-5678",
    },
  ];

  // Calculate which event to show based on slider position
  const eventIndex = Math.floor((timelinePosition[0] / 100) * (events.length - 1));
  const currentEvent = events[eventIndex];

  return (
    <div className="p-8 h-full flex flex-col">
      {/* Header */}
      <div className="mb-8">
        <div className="max-w-md mb-4">
          <label className="block text-sm font-medium mb-2">Select a Project</label>
          <Select value={selectedProject} onValueChange={setSelectedProject}>
            <SelectTrigger className="bg-card/50 border-primary/30">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Downtown Office Building">
                Downtown Office Building
              </SelectItem>
              <SelectItem value="Residential Tower">Residential Tower</SelectItem>
              <SelectItem value="Medical Center Expansion">
                Medical Center Expansion
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <h1 className="text-4xl font-bold text-primary">
          Project History: {selectedProject}
        </h1>
      </div>

      {/* Center Display Area */}
      <div className="flex-1 flex items-center justify-center mb-8">
        <Card className="max-w-3xl w-full bg-white border-gray-200 shadow-md">
          <CardContent className="p-8">
            <div className="flex items-start gap-6">
              {/* Icon */}
              <div className="text-6xl flex-shrink-0">{currentEvent.icon}</div>

              {/* Content */}
              <div className="flex-1">
                <div className="text-sm text-muted-foreground mb-2">
                  {currentEvent.dateLabel}
                </div>
                <h2 className="text-3xl font-bold text-primary mb-3">
                  {currentEvent.title}
                </h2>
                <div className="mb-4">
                  <span className="text-sm text-muted-foreground">Actor: </span>
                  <span className="text-lg font-semibold text-secondary">
                    {currentEvent.actor}
                  </span>
                </div>
                <p className="text-base leading-relaxed mb-6">{currentEvent.action}</p>
                {currentEvent.documentLink && (
                  <div className="inline-block">
                    <div className="px-4 py-2 bg-primary/20 border border-primary/40 rounded-lg glow-cyan">
                      <span className="text-sm">📄 </span>
                      <span className="text-sm font-medium text-primary">
                        {currentEvent.documentLink}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Timeline Slider */}
      <div className="bg-white border-gray-200 rounded-lg p-8 shadow-sm">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-xl font-semibold mb-6 text-center text-primary">
            Project Timeline
          </h3>

          {/* Milestones */}
          <div className="relative mb-8">
            <div className="flex justify-between px-2">
              {events.map((event, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div
                    className={`text-3xl mb-2 transition-all ${
                      index === eventIndex ? "scale-125" : "opacity-50"
                    }`}
                  >
                    {event.icon}
                  </div>
                  <div
                    className={`text-xs text-center ${
                      index === eventIndex
                        ? "text-primary font-semibold"
                        : "text-muted-foreground"
                    }`}
                  >
                    {event.dateLabel}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Slider */}
          <div className="px-2">
            <Slider
              value={timelinePosition}
              onValueChange={setTimelinePosition}
              max={100}
              step={1}
              className="w-full"
            />
          </div>

          {/* Date Range Labels */}
          <div className="flex justify-between mt-4 text-sm text-muted-foreground px-2">
            <span>Jan 2024</span>
            <span>Oct 2024</span>
          </div>
        </div>
      </div>
    </div>
  );
}

