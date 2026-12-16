"use client";

import { useActionState, useEffect } from "react";
import { toast } from "sonner";

import { SettingsSubmitButton } from "./SettingsSubmitButton";

type State = {
  success?: boolean;
  error?: string;
};

type Props = {
  action: (
    prevState: State,
    formData: FormData
  ) => Promise<State>;
  children: React.ReactNode;
};

const initialState: State = {};

export function SettingsForm({
  action,
  children,
}: Props) {
  const [state, formAction] = useActionState(
    action,
    initialState
  );

  useEffect(() => {
    if (state.success) {
      toast.success("Alterações salvas com sucesso!");
    }

    if (state.error) {
      toast.error(state.error);
    }
  }, [state]);

  return (
    <form action={formAction} className="space-y-6">
      {children}

      <div className="flex justify-start">
        <SettingsSubmitButton />
      </div>
    </form>
  );
}