import { prisma } from "./db";

const plans = {
  Free: {
    retentionDays: 30
  },
  Pro: {
    retentionDays: 365
  }
};

export async function computeRetentionUntil(workspaceId: string) {
  const workspace = await prisma.workspace.findUnique({ where: { id: workspaceId } });
  const plan = (workspace?.plan as keyof typeof plans) ?? "Free";
  const retention = plans[plan] ?? plans.Free;
  const retentionUntil = new Date();
  retentionUntil.setDate(retentionUntil.getDate() + retention.retentionDays);
  return retentionUntil;
}
