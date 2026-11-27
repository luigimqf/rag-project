import type { FastifyRequest } from "fastify";
import z from "zod";
import type { Controller } from "../../../shared/types.js";
import { Validate } from "../../../shared/validator.js";
import type { RetrieveFilters } from "../../retrieval/types.js";
import type { AskUseCaseDTO } from "../usecases/ask.usecase.js";

type AskBody = {
  Body: { question: string; filters?: Omit<RetrieveFilters, "pipeline"> };
};

const bodySchema = z.object({
  question: z.string().nonempty(),
  filters: z.object({
    company: z.string().optional(),
    docType: z.string().optional(),
    fiscalYear: z.number().optional(),
    fiscalPeriod: z.string().optional(),
    pipeline: z.string().optional(),
    documentId: z.number().optional(),
  }),
});

export class AskController implements Controller<AskBody> {
  constructor(private readonly askUseCase: AskUseCaseDTO) {}

  @Validate({ body: bodySchema })
  async handle(req: FastifyRequest<AskBody>) {
    const { question, filters } = req.body;

    const result = await this.askUseCase.execute(question, filters);

    return result;
  }
}
