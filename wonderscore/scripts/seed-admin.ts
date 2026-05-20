import { prisma } from '../src/lib/db';
import bcrypt from 'bcryptjs';

if (!process.env.DATABASE_URL && !process.env.POSTGRES_PRISMA_URL) {
  console.error('ERROR: DATABASE_URL or POSTGRES_PRISMA_URL environment variable is missing.');
  console.error('Please create a .env file with your Neon connection string before running this script.');
  process.exit(1);
}

const BOARDS = [
  "alexandria", "babylon", "ephesus", "giza", "halicarnassus", 
  "olympia", "rhodes", "byzantium", "petra", "greatwall", "carthage", "ur"
];

async function main() {
  const email = 'admin@example.com';
  const password = process.env.ADMIN_PASSWORD;

  if (!password) {
    console.error('ERROR: ADMIN_PASSWORD environment variable is missing.');
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash(password, 10);

  // Create user
  const user = await prisma.user.upsert({
    where: { email },
    update: {
      passwordHash,
      displayName: 'Admin User',
    },
    create: {
      email,
      displayName: 'Admin User',
      passwordHash,
      isGuest: false,
    },
  });

  console.log(`Created user with email: ${user.email} / password: ${password}`);

  // Clear old games for this user to start fresh
  await prisma.game.deleteMany({
    where: { userId: user.id }
  });

  // Create 10 games
  for (let i = 0; i < 10; i++) {
    const wonderBoard = BOARDS[i % BOARDS.length];
    const wonderSide = i % 2 === 0 ? "day" : "night";
    
    // Generate random scores
    const scoreWonder = Math.floor(Math.random() * 15) + 5;
    const scoreWealth = Math.floor(Math.random() * 10);
    const scoreMilitary = Math.floor(Math.random() * 15) - 3;
    const scoreCulture = Math.floor(Math.random() * 25) + 5;
    const scoreCommerce = Math.floor(Math.random() * 15);
    const scoreScience = Math.floor(Math.random() * 35);
    const scoreGuilds = Math.floor(Math.random() * 15);
    const scoreDebt = -Math.floor(Math.random() * 5);
    const scoreCity = Math.floor(Math.random() * 10);
    const scoreProjects = Math.floor(Math.random() * 15);

    const totalScore = scoreWonder + scoreWealth + scoreMilitary + scoreCulture + scoreCommerce + scoreScience + scoreGuilds + scoreDebt + scoreCity + scoreProjects;

    const game = await prisma.game.create({
      data: {
        userId: user.id,
        gameType: "solo",
        playedAt: new Date(Date.now() - i * 24 * 60 * 60 * 1000), // Stagger dates
        players: {
          create: {
            playerName: "Admin User",
            wonderBoard,
            wonderSide,
            isWinner: true,
            totalScore,
            scoreWonder,
            scoreWealth,
            scoreMilitary,
            scoreCulture,
            scoreCommerce,
            scoreScience,
            scoreGuilds,
            scoreDebt,
            scoreCity,
            scoreProjects,
          }
        }
      }
    });
    console.log(`Created game ${i + 1} with board ${wonderBoard} - Total Score: ${totalScore}`);
  }

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
