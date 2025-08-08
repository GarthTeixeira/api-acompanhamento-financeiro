import { PipeTransform, BadRequestException } from '@nestjs/common';
import { ZodType } from 'zod';

export class ZodValidationPipe implements PipeTransform {
  constructor(private schema: ZodType) {}

  transform(value: any) {
    const parsed = this.schema.safeParse(value);
    if (!parsed.success) {
        const messages = parsed.error.issues.map(issue => issue.message);
        throw new BadRequestException(messages);
    }
    return parsed.data;
  }
}