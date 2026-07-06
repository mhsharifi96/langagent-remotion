import type { ProjectVideo } from "../../types";
import { landscapeFormat } from "../formats";
import { langAgentTheme } from "../themes";

export const langAgentOverview: ProjectVideo = {
  id: "langagent-overview",
  projectId: "langagent",
  title: "LangAgent Overview",
  description: "A reusable sample video that demonstrates the architecture.",
  format: landscapeFormat,
  theme: langAgentTheme,
  scenes: [
    {
      id: "intro",
      type: "hero",
      durationInFrames: 120,
      eyebrow: "LangAgent",
      title: "Build agents around your product workflow",
      subtitle: "Turn features, use cases, and launches into generated videos.",
    },
    {
      id: "features",
      type: "feature-list",
      durationInFrames: 180,
      title: "Each video can tell a different story",
      features: [
        {
          label: "Feature promos",
          description:
            "Highlight one capability without depending on earlier videos.",
        },
        {
          label: "Launch explainers",
          description: "Sequence problem, solution, proof, and call to action.",
        },
        {
          label: "Product updates",
          description:
            "Swap the data while keeping your motion system consistent.",
        },
      ],
    },
    {
      id: "architecture",
      type: "split-message",
      durationInFrames: 150,
      title: "Use structure, not copied compositions",
      leftTitle: "Project data",
      leftBody: "Defines products, features, copy, colors, and render formats.",
      rightTitle: "Scene renderer",
      rightBody: "Turns unrelated stories into consistent Remotion timelines.",
    },
    {
      id: "outro",
      type: "outro",
      durationInFrames: 105,
      title: "Add the next video by adding data",
      cta: "Render: langagent-overview",
    },
  ],
};
