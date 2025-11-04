import { component$ } from "@builder.io/qwik";

export default component$(
  ({ label, onclick$ }: { label: string; onclick$?: any }) => {
    return (
      <button
        type="button"
        onClick$={onclick$}
        class="bg-primary text-dark hover:bg-secondary font-bold transition"
      >
        {label}
      </button>
    );
  },
);
