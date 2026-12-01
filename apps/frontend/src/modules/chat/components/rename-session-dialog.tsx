"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/ui/dialog";
import { FormField } from "@/ui/form-field";
import { Input } from "@/ui/input";
import { SESSION_TITLE_MAX_LENGTH } from "../constants/chat";
import { type RenameSessionInput, renameSessionSchema } from "../schemas/chat.schema";

type RenameSessionDialogProps = {
  open: boolean;
  currentTitle: string;
  onOpenChange: (open: boolean) => void;
  onConfirm: (title: string) => void;
};

export function RenameSessionDialog({
  open,
  currentTitle,
  onOpenChange,
  onConfirm,
}: RenameSessionDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Renomear conversa</DialogTitle>
          <DialogDescription>
            Escolha um título que facilite encontrar esta conversa.
          </DialogDescription>
        </DialogHeader>
        <RenameSessionForm currentTitle={currentTitle} onConfirm={onConfirm} />
      </DialogContent>
    </Dialog>
  );
}

type RenameSessionFormProps = Pick<RenameSessionDialogProps, "currentTitle" | "onConfirm">;

function RenameSessionForm({ currentTitle, onConfirm }: RenameSessionFormProps) {
  const form = useForm<RenameSessionInput>({
    resolver: zodResolver(renameSessionSchema),
    defaultValues: { title: currentTitle },
  });

  const onSubmit = form.handleSubmit(({ title }) => onConfirm(title));

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-6">
      <FormField control={form.control} name="title" label="Título">
        {(field) => <Input {...field} autoFocus maxLength={SESSION_TITLE_MAX_LENGTH} />}
      </FormField>
      <DialogFooter>
        <DialogClose asChild>
          <Button type="button" variant="outline">
            Cancelar
          </Button>
        </DialogClose>
        <Button type="submit">Salvar</Button>
      </DialogFooter>
    </form>
  );
}
