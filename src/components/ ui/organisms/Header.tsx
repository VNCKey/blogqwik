import { component$, useSignal } from "@builder.io/qwik";
import { Link } from "@builder.io/qwik-city";
import logo from "~/assets/logo.webp";
import { Icon } from "../atoms/Icon";

export default component$(() => {
  const isOpen = useSignal(false);

  return (
    <header class="text-primary sticky top-0 z-50 border-b border-gray-200 bg-white/90 p-2.5 shadow-md backdrop-blur-sm dark:border-gray-800/90 dark:bg-gray-900">
      <div class="container mx-auto flex items-center justify-between px-4 py-3 md:px-6">
        {/* Logo (a la izquierda en mobile) */}
        <Link href="/" class="group flex items-center gap-2.5">
          <img
            src={logo}
            alt="Logo de mi portfolio"
            width={40}
            height={40}
            class="h-10 w-auto" // 👈 tamaño más razonable
          />
        </Link>

        {/* Menú desktop (centrado en desktop) */}
        <nav class="hidden md:flex md:items-center md:gap-6">
          <Link
            href="/"
            class="text-primary-300 hover:text-primary-400 font-medium transition-colors"
          >
            Inicio
          </Link>
          <Link
            href="/proyectos"
            class="text-primary-300 hover:text-primary-400 font-medium transition-colors"
          >
            Proyectos
          </Link>
          <Link
            href="/cv"
            class="text-primary-300 hover:text-primary-400 font-medium transition-colors"
          >
            CV
          </Link>
        </nav>

        {/* Íconos + botón hamburguesa (a la derecha en mobile) */}
        <div class="flex items-center gap-3">
          {/* Íconos de redes (solo en desktop grande) */}
          <div class="hidden items-center gap-1.5 lg:flex">
            <a
              href="https://linkedin.com/..."
              target="_blank"
              aria-label="LinkedIn"
            >
              <Icon
                name="linkedin"
                class="text-primary hover:text-secondary transition-colors"
                width={24}
              />
            </a>
            <a
              href="https://youtube.com/..."
              target="_blank"
              aria-label="YouTube"
            >
              <Icon
                name="youtube"
                class="text-primary hover:text-secondary transition-colors"
                width={24}
              />
            </a>
          </div>

          {/* Botón hamburguesa (solo en mobile/tablet) */}
          <button
            class="rounded-md p-2 hover:bg-gray-200 lg:hidden dark:hover:bg-gray-700"
            onClick$={() => (isOpen.value = !isOpen.value)}
            aria-label={isOpen.value ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isOpen.value}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen.value ? (
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menú móvil: fuera del contenedor para que cubra todo el ancho */}
      {isOpen.value && (
        <div class="animate-fadeIn absolute inset-x-0 top-full bg-white shadow-lg md:hidden dark:bg-gray-900">
          <div class="container mx-auto flex flex-col items-center gap-4 py-6">
            <Link
              href="/"
              class="text-primary-300 hover:text-primary-400 w-full py-2 text-center font-medium transition-colors"
              onClick$={() => (isOpen.value = false)}
            >
              Inicio
            </Link>
            <Link
              href="/proyectos"
              class="text-primary-300 hover:text-primary-400 w-full py-2 text-center font-medium transition-colors"
              onClick$={() => (isOpen.value = false)}
            >
              Proyectos
            </Link>
            <Link
              href="/cv"
              class="text-primary-300 hover:text-primary-400 w-full py-2 text-center font-medium transition-colors"
              onClick$={() => (isOpen.value = false)}
            >
              CV
            </Link>
            {/* Íconos en mobile */}
            <div class="mt-4 flex gap-4">
              <a
                href="https://linkedin.com/..."
                target="_blank"
                aria-label="LinkedIn"
              >
                <Icon
                  name="linkedin"
                  class="text-primary hover:text-secondary"
                  width={24}
                />
              </a>
              <a
                href="https://youtube.com/..."
                target="_blank"
                aria-label="YouTube"
              >
                <Icon
                  name="youtube"
                  class="text-primary hover:text-secondary"
                  width={24}
                />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
});
