import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function GraphExplorer() {
  const [entityType, setEntityType] = useState("Engineer");
  const [selectedEngineer, setSelectedEngineer] = useState("John Smith, PE 12345");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const naturalLanguageQuery = `Show me all projects, drawings, and calculations connected to ${selectedEngineer}.`;

  // Graph data structure
  const graphData = {
    "John Smith, PE 12345": {
      projects: [
        {
          name: "Downtown Office Building",
          drawings: ["S-101", "S-102", "S-205"],
          calculations: ["Beam Shear", "Moment Connection", "Deflection"],
        },
        {
          name: "Residential Tower",
          drawings: ["S-301", "S-302"],
          calculations: ["Foundation Design", "Wind Load"],
        },
      ],
    },
    "Jane Doe, PE 54321": {
      projects: [
        {
          name: "Medical Center Expansion",
          drawings: ["M-101", "E-201"],
          calculations: ["HVAC Load", "Electrical Service"],
        },
      ],
    },
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Clear canvas
    ctx.fillStyle = "rgb(10, 22, 40)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw graph
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Central node (Engineer)
    ctx.beginPath();
    ctx.arc(centerX, centerY, 60, 0, 2 * Math.PI);
    ctx.fillStyle = "rgb(0, 217, 255)";
    ctx.fill();
    ctx.strokeStyle = "rgb(0, 255, 255)";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Add glow effect
    ctx.shadowBlur = 20;
    ctx.shadowColor = "rgba(0, 217, 255, 0.5)";
    ctx.fill();
    ctx.shadowBlur = 0;

    // Label
    ctx.fillStyle = "rgb(10, 22, 40)";
    ctx.font = "bold 14px Inter";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(selectedEngineer.split(",")[0], centerX, centerY);

    // Get projects for selected engineer
    const engineerData = graphData[selectedEngineer as keyof typeof graphData];
    if (!engineerData) return;

    const projects = engineerData.projects;
    const angleStep = (2 * Math.PI) / projects.length;

    projects.forEach((project, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const projectX = centerX + Math.cos(angle) * 200;
      const projectY = centerY + Math.sin(angle) * 200;

      // Draw connection line
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(projectX, projectY);
      ctx.strokeStyle = "rgba(0, 217, 255, 0.3)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw relationship label
      ctx.fillStyle = "rgb(255, 0, 255)";
      ctx.font = "10px Inter";
      const midX = (centerX + projectX) / 2;
      const midY = (centerY + projectY) / 2;
      ctx.fillText("DESIGNED_BY", midX, midY - 5);

      // Project node
      ctx.beginPath();
      ctx.arc(projectX, projectY, 40, 0, 2 * Math.PI);
      ctx.fillStyle = "rgb(255, 0, 255)";
      ctx.fill();
      ctx.strokeStyle = "rgb(255, 0, 255)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Project label
      ctx.fillStyle = "white";
      ctx.font = "bold 11px Inter";
      ctx.textAlign = "center";
      const words = project.name.split(" ");
      words.forEach((word, wi) => {
        ctx.fillText(word, projectX, projectY - 10 + wi * 12);
      });

      // Draw drawings and calculations
      const totalNodes = project.drawings.length + project.calculations.length;
      const nodeAngleStep = (Math.PI * 1.5) / totalNodes;

      [...project.drawings, ...project.calculations].forEach((item, ni) => {
        const nodeAngle = angle + (ni - totalNodes / 2) * nodeAngleStep;
        const nodeX = projectX + Math.cos(nodeAngle) * 120;
        const nodeY = projectY + Math.sin(nodeAngle) * 120;

        // Connection line
        ctx.beginPath();
        ctx.moveTo(projectX, projectY);
        ctx.lineTo(nodeX, nodeY);
        ctx.strokeStyle = "rgba(0, 255, 136, 0.3)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Node
        ctx.beginPath();
        ctx.arc(nodeX, nodeY, 25, 0, 2 * Math.PI);
        ctx.fillStyle = "rgb(0, 255, 136)";
        ctx.fill();

        // Label
        ctx.fillStyle = "rgb(10, 22, 40)";
        ctx.font = "bold 9px Inter";
        ctx.fillText(item, nodeX, nodeY);
      });
    });
  }, [selectedEngineer]);

  return (
    <div className="p-8 h-full flex gap-6">
      {/* Left Panel - Controls */}
      <Card className="w-96 bg-white border-gray-200 shadow-sm flex flex-col">
        <CardHeader>
          <CardTitle className="text-2xl text-primary">
            Project Relationships
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col gap-6">
          {/* Entity Type Selector */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Select an Entity Type
            </label>
            <Select value={entityType} onValueChange={setEntityType}>
              <SelectTrigger className="bg-card/50 border-primary/30">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Project">Project</SelectItem>
                <SelectItem value="Engineer">Engineer</SelectItem>
                <SelectItem value="Drawing">Drawing</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Engineer Selector */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Select an Engineer
            </label>
            <Select value={selectedEngineer} onValueChange={setSelectedEngineer}>
              <SelectTrigger className="bg-card/50 border-primary/30">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="John Smith, PE 12345">
                  John Smith, PE 12345
                </SelectItem>
                <SelectItem value="Jane Doe, PE 54321">
                  Jane Doe, PE 54321
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Natural Language Query */}
          <div className="flex-1">
            <label className="block text-sm font-medium mb-2">
              Natural Language Query
            </label>
            <div className="p-4 bg-muted/20 border border-primary/20 rounded-lg">
              <p className="text-sm italic text-muted-foreground">
                {naturalLanguageQuery}
              </p>
            </div>
          </div>

          {/* Legend */}
          <div className="border-t border-gray-200 pt-4">
            <h4 className="text-sm font-semibold mb-3">Legend</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-[rgb(0,217,255)]"></div>
                <span>Engineer</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-[rgb(255,0,255)]"></div>
                <span>Project</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-[rgb(0,255,136)]"></div>
                <span>Drawing/Calculation</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Right Panel - Visualization */}
      <Card className="flex-1 bg-white border-gray-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-2xl text-primary">
            Relationship Graph
          </CardTitle>
        </CardHeader>
        <CardContent className="h-[calc(100%-5rem)]">
          <canvas
            ref={canvasRef}
            className="w-full h-full rounded-lg"
            style={{ background: "rgb(10, 22, 40)" }}
          />
        </CardContent>
      </Card>
    </div>
  );
}

