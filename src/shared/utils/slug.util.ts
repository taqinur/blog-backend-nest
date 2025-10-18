import slugify from 'slugify';
import { randomBytes } from 'crypto';

export class SlugUtil {
  static generate(title: string, addRandomSuffix = false): string {
    const slug = slugify(title, {
      lower: true,
      strict: true,
      trim: true,
    });

    if (addRandomSuffix) {
      const suffix = randomBytes(4).toString('hex');
      return `${slug}-${suffix}`;
    }

    return slug;
  }

  static generateUnique(title: string): string {
    const slug = slugify(title, {
      lower: true,
      strict: true,
      trim: true,
    });

    const timestamp = Date.now().toString(36);
    return `${slug}-${timestamp}`;
  }
}
