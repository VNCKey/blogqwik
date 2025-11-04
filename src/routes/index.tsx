import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import Home from "~/components/ ui/layout/Home";

export default component$(() => {
  return (
    <>
      <Home></Home>
    </>
  );
});

export const head: DocumentHead = {
  title: "Luis Alexander | Portafolio",
  meta: [
    {
      name: "description",
      content:
        "Portafolio de Luis Alexander — desarrollador fullstack peruano con pasión por el diseño y la tecnología.",
    },
  ],
};
