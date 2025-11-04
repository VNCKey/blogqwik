import { component$ } from "@builder.io/qwik";
import { Link } from "@builder.io/qwik-city";
import { Icon } from "../atoms/Icon"; // Usa tu mismo componente de iconos
import logo from "~/assets/logo.webp";

export default component$(() => {
  const currentYear = new Date().getFullYear();

  return (
    <footer class="border-t border-gray-200 bg-white/90 shadow-sm backdrop-blur-sm dark:border-gray-800/80 dark:bg-gray-900">
      <div class="container mx-auto flex flex-col items-center justify-between gap-6 px-4 py-8 md:flex-row md:gap-0">
        {/* LOGO + NOMBRE */}
        <div class="flex flex-col items-center gap-2 md:flex-row">
          <Link href="/" class="flex items-center gap-2">
            <img
              src={logo}
              alt="Logo del portfolio"
              width={40}
              height={40}
              class="h-12 w-auto"
            />
            <span class="text-lg font-bold text-gray-900 dark:text-gray-100">
              Mi Portfolio
            </span>
          </Link>
        </div>

        {/* LINKS DE NAVEGACIÓN */}
        <nav class="flex flex-wrap items-center justify-center gap-6 text-sm font-semibold text-gray-600 dark:text-gray-300">
          <Link href="/" class="transition-colors hover:text-blue-500">
            Inicio
          </Link>
          <Link href="/proyectos" class="transition-colors hover:text-blue-500">
            Proyectos
          </Link>
          <Link href="/cv" class="transition-colors hover:text-blue-500">
            CV
          </Link>
          <Link href="/contacto" class="transition-colors hover:text-blue-500">
            Contacto
          </Link>
        </nav>

        {/* ICONOS SOCIALES */}
        <div class="flex items-center gap-3">
          <Icon
            name="linkedin"
            width={24}
            height={24}
            class="text-gray-600 transition-colors hover:text-blue-500 dark:text-gray-300 dark:hover:text-blue-400"
          />
          <Icon
            name="youtube"
            width={24}
            height={24}
            class="text-gray-600 transition-colors hover:text-red-500 dark:text-gray-300 dark:hover:text-red-400"
          />
          <Icon
            name="github"
            width={24}
            height={24}
            class="text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
          />
        </div>
      </div>

      {/* COPYRIGHT */}
      <div class="border-t border-gray-200 py-4 text-center text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400">
        © {currentYear} Mi Portfolio. Todos los derechos reservados.
      </div>
    </footer>
  );
});
