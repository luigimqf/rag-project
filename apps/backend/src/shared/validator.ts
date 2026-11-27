import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";

interface ValidationSchema {
  body?: z.ZodType;
  query?: z.ZodType;
  params?: z.ZodType;
}

type Part = keyof ValidationSchema;
type Handler = (req: FastifyRequest, reply: FastifyReply) => Promise<unknown>;

const PARTS: readonly Part[] = ["body", "query", "params"];

export class ValidationError extends Error {
  readonly statusCode = 400;

  constructor(readonly details: Partial<Record<Part, unknown>>) {
    super("Validation failed");
  }
}

export function Validate(schemas: ValidationSchema) {
  return (_target: object, _key: string, descriptor: PropertyDescriptor) => {
    const original = descriptor.value as Handler;

    descriptor.value = async function (this: unknown, req: FastifyRequest, reply: FastifyReply) {
      const errors: Partial<Record<Part, unknown>> = {};

      for (const part of PARTS) {
        const schema = schemas[part];
        if (!schema) continue;

        const result = schema.safeParse(req[part]);
        if (result.success) req[part] = result.data;
        else errors[part] = z.flattenError(result.error);
      }

      if (Object.keys(errors).length > 0) throw new ValidationError(errors);

      return original.call(this, req, reply);
    };
  };
}
