export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-slate-800 bg-slate-900">

      <div className="max-w-7xl mx-auto px-8 py-6 flex flex-col md:flex-row items-center justify-between">

        <div>

          <h2 className="text-white font-semibold text-lg">
            AI Powered Knowledge Assistant
          </h2>

          <p className="text-gray-400 text-sm mt-1">
            Upload documents • Ask AI • Get instant answers
          </p>

        </div>

        <div className="mt-4 md:mt-0">

          <p className="text-gray-500 text-sm">
            © {year} AI Powered Knowledge Assistant. All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}