import { CHAT_FILTERS } from "../constants/filters";
import type { AskInput } from "../schemas/chat.schema";
import type { AskRequest, ChatFilterKey, ChatFilters } from "../types/chat";

export function getFilterOptionLabel(key: ChatFilterKey, value: string) {
  const definition = CHAT_FILTERS.find((filter) => filter.key === key);

  return definition?.options.find((option) => option.value === value)?.label ?? value;
}

export function getActiveFilters(filters: ChatFilters) {
  return CHAT_FILTERS.flatMap(({ key, label }) => {
    const value = filters[key];

    return value ? [{ key, label, value, valueLabel: getFilterOptionLabel(key, value) }] : [];
  });
}

export function toAskRequest({ question, filters }: AskInput): AskRequest {
  const { fiscalYear, ...rest } = filters;

  return {
    question,
    filters: {
      ...rest,
      ...(fiscalYear ? { fiscalYear: Number(fiscalYear) } : {}),
    },
  };
}
