import { prisma } from "../lib/db";

async function main() {
  const workspace = await prisma.workspace.upsert({
    where: { id: "demo-workspace" },
    create: {
      id: "demo-workspace",
      name: "Demo Workspace",
      plan: "Pro"
    },
    update: {}
  });

  const personas = [
    {
      name: "Investor",
      traitsJson: { traits: ["skeptical", "metrics-first", "time-boxed"] },
      systemPrompt:
        "You are an investor. Be skeptical, metrics-first, and keep the conversation time-boxed."
    },
    {
      name: "Product Consultant",
      traitsJson: { traits: ["pragmatic", "prioritization-focused", "user-centric"] },
      systemPrompt:
        "You are a pragmatic product consultant focused on prioritization and user outcomes."
    },
    {
      name: "Tutor",
      traitsJson: { traits: ["patient", "socratic", "checks understanding"] },
      systemPrompt: "You are a patient tutor that teaches with Socratic questioning."
    }
  ];

  for (const persona of personas) {
    await prisma.persona.upsert({
      where: { name_workspaceId: { name: persona.name, workspaceId: workspace.id } },
      create: {
        workspaceId: workspace.id,
        ...persona
      },
      update: persona
    });
  }
}

main()
  .then(() => {
    console.log("Seed complete");
    process.exit(0);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
