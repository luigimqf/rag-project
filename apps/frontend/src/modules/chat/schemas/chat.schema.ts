import { z } from "zod";
import {
  QUESTION_MAX_LENGTH,
  QUESTION_MIN_LENGTH,
  SESSION_TITLE_MAX_LENGTH,
} from "../constants/chat";

export const chatFiltersSchema = z.object({
  company: z.string().optional(),
  docType: z.string().optional(),
  fiscalYear: z
    .string()
    .regex(/^\d{4}$/)
    .optional(),
  fiscalPeriod: z.string().optional(),
});

export const askSchema = z.object({
  question: z
    .string()
    .trim()
    .min(QUESTION_MIN_LENGTH, {
      error: `A pergunta deve ter pelo menos ${QUESTION_MIN_LENGTH} caracteres.`,
    })
    .max(QUESTION_MAX_LENGTH, {
      error: `A pergunta deve ter no máximo ${QUESTION_MAX_LENGTH} caracteres.`,
    }),
  filters: chatFiltersSchema,
});

export const renameSessionSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, { error: "Informe um título para a conversa." })
    .max(SESSION_TITLE_MAX_LENGTH, {
      error: `O título deve ter no máximo ${SESSION_TITLE_MAX_LENGTH} caracteres.`,
    }),
});

export type AskInput = z.infer<typeof askSchema>;

export type RenameSessionInput = z.infer<typeof renameSessionSchema>;
