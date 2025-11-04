import { component$ } from "@builder.io/qwik";

import { Icon } from "../atoms/Icon";

export default component$(() => {
  return (
    <>
      <main class="min-h-screen bg-white dark:bg-gray-900">
        {/* Contenido visual principal: Grid responsive */}
        <section class="container mx-auto px-4 py-12 md:py-16 lg:py-20">
          <div class="grid grid-cols-1 items-center gap-8 md:grid-cols-3">
            {/* Sección Lenguajes */}
            <div class="order-2 space-y-6 md:order-1">
              <h1 class="text-3xl font-bold text-gray-900 md:text-4xl dark:text-white">
                Lenguajes
              </h1>
              <ul class="space-y-4">
                {["Python", "Rust", "JS/TS", "Kotlin", "PHP"].map((lang) => (
                  <li
                    key={lang}
                    class="group relative rounded-xl border border-gray-200 bg-gray-50 p-4 shadow-sm transition-shadow duration-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
                  >
                    <span class="text-lg font-semibold text-gray-800 transition-colors group-hover:text-blue-600 dark:text-gray-200 dark:group-hover:text-blue-400">
                      {lang}
                    </span>
                    <div class="absolute inset-0 rounded-xl bg-blue-500 opacity-0 transition-opacity group-hover:opacity-10" />
                  </li>
                ))}
              </ul>
            </div>
            {/* Imagen central */}
            <div class="order-1 flex flex-col items-center justify-center gap-2.5 text-white md:order-2">
              <div class="group relative">
                <img
                  src="/img/me2.jpg"
                  alt="Foto de perfil"
                  class="border-primary-100 dark:border-primary-200 animate-pulse-glow mx-auto h-64 w-64 rounded-full border-4 object-cover shadow-[0_4px_14px_0_rgb(217_100_148_/_0.25)] transition-all duration-500 ease-out hover:scale-105" // ← Pulse sutil siempre (quita si no quieres)
                />
                <div
                  class="from-primary-500 via-secondary-500 to-accent-500 group-hover:animate-gradient-rotate absolute inset-0 rounded-full bg-gradient-to-r opacity-0 transition-all duration-700 ease-out group-hover:opacity-20" // ← Suave + rotación en hover
                />
              </div>
              <p>Software Developer</p>
              <p>
                Alexander Villanueva <span>VNCKey</span>
              </p>
              <button class="btn btn-outline">Contacto</button>
              <div class="flex gap-2">
                <Icon
                  name="linkedin"
                  class="text-primary hover:text-secondary transition-colors"
                  width={24}
                />
                <Icon
                  name="youtube"
                  class="text-primary hover:text-secondary transition-colors"
                  width={24}
                />
                <Icon
                  name="github"
                  class="text-primary hover:text-secondary transition-colors"
                  width={24}
                />
              </div>
            </div>
            {/* Sección Frameworks */}
            <div class="order-3 space-y-6 md:order-3">
              <h1 class="text-3xl font-bold text-gray-900 md:text-4xl dark:text-white">
                Frameworks
              </h1>
              <ul class="space-y-4">
                {["Qwik", "Vue/Nuxt", "React/Next", "Leptos", "Axum/Actix"].map(
                  (fw) => (
                    <li
                      key={fw}
                      class="group relative rounded-xl border border-gray-200 bg-gray-50 p-4 shadow-sm transition-shadow duration-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
                    >
                      <span class="text-lg font-semibold text-gray-800 transition-colors group-hover:text-purple-600 dark:text-gray-200 dark:group-hover:text-purple-400">
                        {fw}
                      </span>
                      <div class="absolute inset-0 rounded-xl bg-purple-500 opacity-0 transition-opacity group-hover:opacity-10" />
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
        </section>
        {/* Sección Proyectos: Grid de cards placeholder */}
        <section class="container mx-auto px-4 py-12">
          <h2 class="mb-8 text-center text-3xl font-bold text-gray-900 md:text-4xl dark:text-white">
            Proyectos
          </h2>
          <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Placeholder cards — reemplaza con tus proyectos */}
            {["Proyecto 1", "Proyecto 2", "Proyecto 3"].map((proj, index) => (
              <div
                key={index}
                class="group relative overflow-hidden rounded-xl border border-gray-200 bg-gray-50 p-6 shadow-sm transition-all duration-300 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
              >
                <div class="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 opacity-0 transition-opacity group-hover:opacity-10" />
                <h3 class="relative z-10 mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                  {proj}
                </h3>
                <p class="relative z-10 text-gray-600 dark:text-gray-400">
                  Descripción breve del proyecto. Usa GitHub o demo.
                </p>
                <div class="relative z-10 mt-4 flex space-x-2">
                  <a
                    href="#"
                    class="text-blue-600 transition-colors hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    GitHub
                  </a>
                  <a
                    href="#"
                    class="text-purple-600 transition-colors hover:text-purple-800 dark:text-purple-400 dark:hover:text-purple-300"
                  >
                    Demo
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
});
