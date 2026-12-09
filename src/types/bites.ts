import type { Diet } from '@/types/meals';

export type Bite = {
  id: string;
  /** Bundled video (`require(...)`) or remote URL. */
  video: number | string;
  title: string;
  caption: string;
  tags: string[];
  diet: Diet;
  /** Where the clip came from, shown under the title. */
  source: string;
};
