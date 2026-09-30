export function Footer() {
  return (
    <footer
      className="mt-auto border-t border-gray-200 bg-gray-50 py-8"
      role="contentinfo"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-gray-500">
            © 2026 PromptLab. Изучайте промпт-инжениринг.
          </p>
          <nav aria-label="Дополнительная навигация">
            <ul className="flex gap-6" role="list">
              <li>
                <a
                  href="https://github.com"
                  className="text-sm text-gray-500 hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="#main-content"
                  className="text-sm text-gray-500 hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
                >
                  К содержимому
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
