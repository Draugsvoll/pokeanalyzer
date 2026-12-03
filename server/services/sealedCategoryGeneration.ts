export type SealedCategoryTask<
  Category extends { id: string; status: string },
> = {
  id: string;
  generate: () => Promise<Category>;
  unavailable: () => Category;
};

export async function generateAndSaveSealedCategories<
  Category extends { id: string; status: string },
>(
  tasks: readonly SealedCategoryTask<Category>[],
  save: (categories: Category[]) => Promise<void>,
) {
  const categories: Category[] = [];
  const failures: string[] = [];

  for (const task of tasks) {
    try {
      const category = await task.generate();
      categories.push(category);
      if (category.status === "insufficient_history") {
        failures.push(`${task.id}: insufficient history`);
      }
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      console.error(`Failed to generate ${task.id}: ${reason}`);
      failures.push(`${task.id}: ${reason}`);
      categories.push(task.unavailable());
    }
  }

  await save(categories);
  return { categories, failures };
}
