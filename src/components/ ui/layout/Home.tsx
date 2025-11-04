import { component$ } from "@builder.io/qwik";
import Header from "../organisms/Header";
import Footer from "../organisms/Footer";
import Hero from "../organisms/Hero";

export default component$(() => {
  return (
    <>
      <Header />
      <Hero />
      <Footer />
    </>
  );
});
