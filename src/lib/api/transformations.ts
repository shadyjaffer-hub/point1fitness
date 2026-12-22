import transformationsMock from '../mock/transformations.json';
import { transformationsSchema, type Transformation } from '../schemas/transformations';

/**
 * The transformations (before/after case studies), in display order. Reads mock data for now;
 * becomes a Supabase query later (specs/004-transformations/contracts/transformations.md).
 * Parsed with the shared Zod schema either way.
 */
export async function fetchTransformations(): Promise<Transformation[]> {
  return transformationsSchema.parse(transformationsMock);
}
