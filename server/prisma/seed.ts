import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const sports = [
  'Athlétisme', 'Basketball', 'Boxe', 'Cyclisme', 'Football',
  'Natation', 'Rugby', 'Tennis', 'Volleyball', 'Yoga',
];

const tips = [
  { type: 'Entraînement', content: "Bois de l'eau tout au long de la journée pour éviter la déshydratation." },
  { type: 'Entraînement', content: "Prends un repas équilibré 2 à 3 heures avant la séance." },
  { type: 'Entraînement', content: "Fais un échauffement dynamique pendant 5 à 10 minutes." },
  { type: 'Entraînement', content: "Fixe des objectifs clairs pour la séance." },
  { type: 'Entraînement', content: "Effectue des étirements statiques après l'entraînement." },
  { type: 'Entraînement', content: "Note tes performances après chaque séance pour ajuster tes futurs entraînements." },
  { type: 'Repos', content: "Dors 7 à 9 heures par nuit pour favoriser la récupération musculaire." },
  { type: 'Repos', content: "Maintiens une alimentation riche en protéines les jours de repos." },
  { type: 'Repos', content: "Pratique des activités légères comme la marche ou la natation douce." },
  { type: 'Repos', content: "Écoute ton corps et ajuste les activités selon les signes de fatigue." },
];

async function main() {
  console.log('Seeding sports...');
  for (const name of sports) {
    await prisma.sport.upsert({ where: { name }, update: {}, create: { name } });
  }
  console.log('Seeding tips...');
  const existingTips = await prisma.tip.count();
  if (existingTips === 0) {
    await prisma.tip.createMany({ data: tips });
  }
  console.log('Seed complete.');
}

main().catch(console.error).finally(() => prisma.$disconnect());
