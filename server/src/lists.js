export const PAGE_SIZE = 10;

// Treats what a visitor typed as plain text inside a database search
export const contains = (words) => ({
  $regex: words.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
  $options: "i",
});

export const paginate = async (model, filter, page, prepare) => {
  const query = model
    .find(filter)
    .skip((page - 1) * PAGE_SIZE)
    .limit(PAGE_SIZE);
  const [items, total] = await Promise.all([
    prepare(query),
    model.countDocuments(filter),
  ]);
  return { items, total, page, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
};
