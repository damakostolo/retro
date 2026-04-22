const bcrypt = require('bcrypt');
const prisma = require('../src/config/prisma');
const { createSlug } = require('../src/utils/slug');

const cover = (title) =>
  `https://placehold.co/600x800/111827/7cfcff?text=${encodeURIComponent(title)}`;

const shot = (title, index) =>
  `https://placehold.co/1280x720/190f33/fbf35d?text=${encodeURIComponent(`${title} Screen ${index}`)}`;

const genres = [
  'Platformer',
  'Action',
  'RPG',
  'Fighting',
  'Racing',
  'Adventure',
  'Puzzle',
];

const platforms = [
  ['NES', 'Nintendo'],
  ['SNES', 'Nintendo'],
  ['Sega Genesis', 'Sega'],
  ['Game Boy', 'Nintendo'],
  ['PlayStation 1', 'Sony'],
  ['Nintendo 64', 'Nintendo'],
  ['Arcade', 'Various'],
];

const games = [
  {
    title: 'Super Mario Bros.',
    description:
      'The genre-defining side-scrolling platformer where Mario battles through the Mushroom Kingdom to rescue Princess Peach.',
    releaseYear: 1985,
    developer: 'Nintendo R&D4',
    publisher: 'Nintendo',
    rating: 9.8,
    featured: true,
    genres: ['Platformer', 'Action'],
    platforms: ['NES', 'Arcade'],
  },
  {
    title: 'The Legend of Zelda',
    description:
      'An open-ended fantasy adventure that invites players to explore Hyrule, gather artifacts, and defeat Ganon.',
    releaseYear: 1986,
    developer: 'Nintendo EAD',
    publisher: 'Nintendo',
    rating: 9.6,
    featured: true,
    genres: ['Adventure', 'Action'],
    platforms: ['NES'],
  },
  {
    title: 'Contra',
    description:
      'A fast and punishing run-and-gun classic known for iconic co-op action and legendary challenge.',
    releaseYear: 1987,
    developer: 'Konami',
    publisher: 'Konami',
    rating: 9.1,
    featured: true,
    genres: ['Action'],
    platforms: ['NES', 'Arcade'],
  },
  {
    title: 'Mega Man X',
    description:
      'A polished action-platformer with tight controls, nonlinear boss order, and inventive weapon upgrades.',
    releaseYear: 1993,
    developer: 'Capcom',
    publisher: 'Capcom',
    rating: 9.4,
    featured: true,
    genres: ['Platformer', 'Action'],
    platforms: ['SNES'],
  },
  {
    title: 'Chrono Trigger',
    description:
      'A beloved JRPG featuring time travel, multiple endings, and one of the strongest casts of the 16-bit era.',
    releaseYear: 1995,
    developer: 'Square',
    publisher: 'Square',
    rating: 9.9,
    featured: true,
    genres: ['RPG', 'Adventure'],
    platforms: ['SNES', 'PlayStation 1'],
  },
  {
    title: 'Street Fighter II',
    description:
      'The competitive fighting phenomenon that set the template for modern versus fighters.',
    releaseYear: 1991,
    developer: 'Capcom',
    publisher: 'Capcom',
    rating: 9.5,
    featured: true,
    genres: ['Fighting'],
    platforms: ['Arcade', 'SNES', 'Sega Genesis'],
  },
  {
    title: 'Sonic the Hedgehog',
    description:
      "A speed-focused platformer starring Sega's blue mascot, famous for momentum-driven level design.",
    releaseYear: 1991,
    developer: 'Sonic Team',
    publisher: 'Sega',
    rating: 9.2,
    featured: true,
    genres: ['Platformer', 'Action'],
    platforms: ['Sega Genesis'],
  },
  {
    title: 'GoldenEye 007',
    description:
      'The Nintendo 64 FPS landmark that brought thrilling split-screen multiplayer into living rooms everywhere.',
    releaseYear: 1997,
    developer: 'Rare',
    publisher: 'Nintendo',
    rating: 9.3,
    featured: false,
    genres: ['Action'],
    platforms: ['Nintendo 64'],
  },
  {
    title: 'Super Metroid',
    description:
      'A moody exploration-heavy sci-fi adventure celebrated for atmosphere, discovery, and subtle storytelling.',
    releaseYear: 1994,
    developer: 'Nintendo R&D1',
    publisher: 'Nintendo',
    rating: 9.8,
    featured: true,
    genres: ['Adventure', 'Action'],
    platforms: ['SNES'],
  },
  {
    title: 'Final Fantasy VII',
    description:
      'A cinematic RPG milestone that helped bring Japanese role-playing games into mainstream global popularity.',
    releaseYear: 1997,
    developer: 'Square',
    publisher: 'Sony Computer Entertainment',
    rating: 9.7,
    featured: true,
    genres: ['RPG', 'Adventure'],
    platforms: ['PlayStation 1'],
  },
  {
    title: 'Castlevania: Symphony of the Night',
    description:
      'A stylish gothic action-adventure featuring nonlinear exploration, RPG systems, and iconic art direction.',
    releaseYear: 1997,
    developer: 'Konami',
    publisher: 'Konami',
    rating: 9.8,
    featured: false,
    genres: ['Adventure', 'Action', 'RPG'],
    platforms: ['PlayStation 1'],
  },
  {
    title: 'Pokemon Red Version',
    description:
      'The monster-collecting RPG that launched a generation-defining franchise and link-cable obsession.',
    releaseYear: 1996,
    developer: 'Game Freak',
    publisher: 'Nintendo',
    rating: 9,
    featured: false,
    genres: ['RPG', 'Adventure'],
    platforms: ['Game Boy'],
  },
  {
    title: 'Tetris',
    description:
      'One of the most influential puzzle games ever made, built around endlessly satisfying falling-block gameplay.',
    releaseYear: 1989,
    developer: 'Nintendo',
    publisher: 'Nintendo',
    rating: 9.4,
    featured: false,
    genres: ['Puzzle'],
    platforms: ['Game Boy', 'NES'],
  },
  {
    title: 'Donkey Kong Country',
    description:
      'A vibrant platformer known for pre-rendered visuals, memorable music, and expressive level variety.',
    releaseYear: 1994,
    developer: 'Rare',
    publisher: 'Nintendo',
    rating: 9.1,
    featured: false,
    genres: ['Platformer'],
    platforms: ['SNES'],
  },
  {
    title: 'F-Zero X',
    description:
      'A blisteringly fast futuristic racer that pushed 60 FPS chaos and intense anti-gravity competition.',
    releaseYear: 1998,
    developer: 'Nintendo EAD',
    publisher: 'Nintendo',
    rating: 8.9,
    featured: false,
    genres: ['Racing'],
    platforms: ['Nintendo 64'],
  },
  {
    title: 'Mortal Kombat II',
    description:
      'The arcade fighting sequel that refined the formula with bigger rosters, sharper presentation, and brutal finishers.',
    releaseYear: 1993,
    developer: 'Midway',
    publisher: 'Acclaim Entertainment',
    rating: 8.8,
    featured: false,
    genres: ['Fighting'],
    platforms: ['Arcade', 'SNES', 'Sega Genesis'],
  },
  {
    title: 'Crash Bandicoot',
    description:
      'A mascot platformer built for the first PlayStation, mixing 3D spectacle with precise corridor challenges.',
    releaseYear: 1996,
    developer: 'Naughty Dog',
    publisher: 'Sony Computer Entertainment',
    rating: 8.9,
    featured: false,
    genres: ['Platformer', 'Adventure'],
    platforms: ['PlayStation 1'],
  },
  {
    title: 'Pac-Man',
    description:
      'The maze-chase arcade phenomenon whose elegant design remains instantly readable and endlessly replayable.',
    releaseYear: 1980,
    developer: 'Namco',
    publisher: 'Namco',
    rating: 8.7,
    featured: false,
    genres: ['Puzzle', 'Action'],
    platforms: ['Arcade', 'NES'],
  },
  {
    title: 'EarthBound',
    description:
      'An offbeat modern-day RPG blending heartfelt storytelling, humor, and a uniquely memorable world.',
    releaseYear: 1994,
    developer: 'HAL Laboratory',
    publisher: 'Nintendo',
    rating: 9.2,
    featured: false,
    genres: ['RPG', 'Adventure'],
    platforms: ['SNES'],
  },
];

const users = [
  {
    username: 'admin',
    email: 'admin@retro.local',
    password: 'Admin123!',
    role: 'ADMIN',
    avatarUrl: 'https://placehold.co/160x160/0f172a/ffffff?text=ADMIN',
  },
  {
    username: 'pixelhunter',
    email: 'user1@retro.local',
    password: 'User123!',
    role: 'USER',
    avatarUrl: 'https://placehold.co/160x160/1f2937/93c5fd?text=PH',
  },
  {
    username: 'arcadelover',
    email: 'user2@retro.local',
    password: 'User123!',
    role: 'USER',
    avatarUrl: 'https://placehold.co/160x160/312e81/fde68a?text=AL',
  },
  {
    username: 'savepoint',
    email: 'user3@retro.local',
    password: 'User123!',
    role: 'USER',
    avatarUrl: 'https://placehold.co/160x160/14532d/86efac?text=SP',
  },
];

const comments = [
  ['pixelhunter', 'Chrono Trigger', 'One of the few games that still feels magical every time I replay it.'],
  ['arcadelover', 'Street Fighter II', 'The balance is not perfect, but the energy and readability are still incredible.'],
  ['savepoint', 'Super Metroid', 'Atmosphere, controls, pacing. It still teaches modern games how exploration should feel.'],
  ['pixelhunter', 'Tetris', 'Simple on paper, endless in practice. Perfect for quick sessions.'],
  ['arcadelover', 'Crash Bandicoot', 'Still sharp, still hard, and still very satisfying to master.'],
];

const wishlists = [
  ['pixelhunter', 'Final Fantasy VII'],
  ['pixelhunter', 'Castlevania: Symphony of the Night'],
  ['arcadelover', 'Chrono Trigger'],
  ['savepoint', 'Mega Man X'],
  ['savepoint', 'GoldenEye 007'],
];

const main = async () => {
  await prisma.comment.deleteMany();
  await prisma.wishlist.deleteMany();
  await prisma.gameGenre.deleteMany();
  await prisma.gamePlatform.deleteMany();
  await prisma.game.deleteMany();
  await prisma.genre.deleteMany();
  await prisma.platform.deleteMany();
  await prisma.user.deleteMany();

  const genreMap = new Map();
  const platformMap = new Map();
  const userMap = new Map();
  const gameMap = new Map();

  for (const name of genres) {
    const genre = await prisma.genre.create({
      data: { name, slug: createSlug(name) },
    });
    genreMap.set(name, genre);
  }

  for (const [name, manufacturer] of platforms) {
    const platform = await prisma.platform.create({
      data: {
        name,
        slug: createSlug(name),
        manufacturer,
      },
    });
    platformMap.set(name, platform);
  }

  for (const userData of users) {
    const passwordHash = await bcrypt.hash(userData.password, 10);
    const user = await prisma.user.create({
      data: {
        username: userData.username,
        email: userData.email,
        passwordHash,
        role: userData.role,
        avatarUrl: userData.avatarUrl,
      },
    });
    userMap.set(user.username, user);
  }

  for (const gameData of games) {
    const game = await prisma.game.create({
      data: {
        title: gameData.title,
        slug: createSlug(gameData.title),
        description: gameData.description,
        releaseYear: gameData.releaseYear,
        developer: gameData.developer,
        publisher: gameData.publisher,
        coverImageUrl: cover(gameData.title),
        downloadUrl: `https://archive.org/search?query=${encodeURIComponent(gameData.title)}`,
        rating: gameData.rating,
        featured: gameData.featured,
        screenshots: [shot(gameData.title, 1), shot(gameData.title, 2)],
        genres: {
          create: gameData.genres.map((name) => ({
            genreId: genreMap.get(name).id,
          })),
        },
        platforms: {
          create: gameData.platforms.map((name) => ({
            platformId: platformMap.get(name).id,
          })),
        },
      },
    });
    gameMap.set(game.title, game);
  }

  for (const [username, gameTitle, content] of comments) {
    await prisma.comment.create({
      data: {
        userId: userMap.get(username).id,
        gameId: gameMap.get(gameTitle).id,
        content,
      },
    });
  }

  for (const [username, gameTitle] of wishlists) {
    await prisma.wishlist.create({
      data: {
        userId: userMap.get(username).id,
        gameId: gameMap.get(gameTitle).id,
      },
    });
  }

  console.log('Seed completed successfully.');
};

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
