const slugify = require('slugify');

const createSlug = (value) =>
  slugify(value, {
    lower: true,
    strict: true,
    trim: true,
  });

const buildUniqueGameSlug = async (prisma, title, excludeId) => {
  const baseSlug = createSlug(title);
  let slug = baseSlug;
  let suffix = 1;

  while (
    await prisma.game.findFirst({
      where: {
        slug,
        ...(excludeId ? { NOT: { id: excludeId } } : {}),
      },
      select: { id: true },
    })
  ) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  return slug;
};

module.exports = { createSlug, buildUniqueGameSlug };
