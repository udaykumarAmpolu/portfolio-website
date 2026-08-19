import { Link } from "react-router-dom";
import { projects } from "../data";

export default function Archive() {
  const rows = [...projects].sort((a, b) => Number(b.year) - Number(a.year));

  return (
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-20 lg:px-24 lg:py-24">
      <Link
        className="group mb-2 inline-flex items-center font-semibold leading-tight text-teal-300"
        to="/"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="mr-1 h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-1"
          aria-hidden
        >
          <path
            fillRule="evenodd"
            d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
            clipRule="evenodd"
          />
        </svg>
        Uday Kumar Ampolu
      </Link>
      <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
        All Projects
      </h1>
      <table className="mt-12 w-full border-collapse text-left">
        <thead className="sticky top-0 z-10 border-b border-slate-300/10 bg-slate-900/75 px-6 py-5 backdrop-blur">
          <tr>
            <th className="py-4 pr-8 text-sm font-semibold text-slate-200">Year</th>
            <th className="py-4 pr-8 text-sm font-semibold text-slate-200">Project</th>
            <th className="hidden py-4 pr-8 text-sm font-semibold text-slate-200 lg:table-cell">
              Built with
            </th>
            <th className="hidden py-4 pr-8 text-sm font-semibold text-slate-200 sm:table-cell">
              Note
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr
              key={p.title}
              className="border-b border-slate-300/10 last:border-none"
            >
              <td className="py-4 pr-4 align-top text-sm text-slate-500">{p.year}</td>
              <td className="py-4 pr-4 align-top font-semibold leading-snug text-slate-200">
                {p.title}
              </td>
              <td className="hidden py-4 pr-4 align-top lg:table-cell">
                <ul className="flex flex-wrap">
                  {p.tags.map((tag) => (
                    <li key={tag} className="mr-1.5 mt-1">
                      <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                        {tag}
                      </div>
                    </li>
                  ))}
                </ul>
              </td>
              <td className="hidden py-4 align-top text-sm text-slate-500 sm:table-cell">
                {p.meta || "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
