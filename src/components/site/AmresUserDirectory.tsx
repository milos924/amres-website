import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import { amresUsers } from "@/data/amres-users";
import { useLang } from "@/lib/i18n";
import { serbianLatin } from "@/lib/serbian";

const pageSizes = [10, 25, 50, 100];

export function AmresUserDirectory() {
  const { t, lang } = useLang();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  const filteredUsers = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase("sr");
    return needle
      ? amresUsers.filter((user) => user.toLocaleLowerCase("sr").includes(needle) || serbianLatin(user).toLocaleLowerCase("en").includes(needle))
      : amresUsers;
  }, [query]);

  const pageCount = Math.max(1, Math.ceil(filteredUsers.length / pageSize));
  const currentPage = Math.min(page, pageCount - 1);
  const pageUsers = filteredUsers.slice(currentPage * pageSize, (currentPage + 1) * pageSize);
  const firstResult = filteredUsers.length ? currentPage * pageSize + 1 : 0;
  const lastResult = Math.min((currentPage + 1) * pageSize, filteredUsers.length);
  return (
    <section aria-label={t({ sr: "Списак АМРЕС корисника", en: "AMRES member directory" })}>
      <div className="mb-6 rounded-sm border border-border bg-mist/60 p-5">
        <label htmlFor="amres-users-search" className="mb-2 block text-sm font-semibold text-navy">
          {t({ sr: "Претрага институција", en: "Search institutions" })}
        </label>
        <div className="relative">
          <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            id="amres-users-search"
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(0);
            }}
            placeholder={t({ sr: "Унесите назив установе, адресу или место…", en: "Enter an institution, address or town…" })}
            className="h-11 w-full rounded-sm border border-border bg-background pl-10 pr-4 text-sm text-foreground outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15"
          />
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          {t({ sr: "Списак АМРЕС корисника последњи пут ажуриран 3. децембра 2026.", en: "AMRES member list last updated December 3, 2026." })}
        </p>
      </div>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-sm text-body">
        <p aria-live="polite">
          {t({ sr: "Приказано", en: "Showing" })} {firstResult}–{lastResult} {t({ sr: "од", en: "of" })} {filteredUsers.length.toLocaleString("sr-RS")} {t({ sr: "установа", en: "institutions" })}
        </p>
        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          {t({ sr: "Редова по страници", en: "Rows per page" })}
          <select
            value={pageSize}
            onChange={(event) => {
              setPageSize(Number(event.target.value));
              setPage(0);
            }}
            className="h-9 rounded-sm border border-border bg-background px-2 text-sm text-foreground"
          >
            {pageSizes.map((size) => <option key={size} value={size}>{size}</option>)}
          </select>
        </label>
      </div>

      <div className="overflow-x-auto rounded-sm border border-border">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-signal text-ink">
            <tr>
              <th scope="col" className="border-b-2 border-signal-strong px-4 py-3 font-semibold">
                {t({ sr: "АМРЕС корисници", en: "AMRES members" })}
              </th>
            </tr>
          </thead>
          <tbody>
            {pageUsers.map((user, index) => (
              <tr key={`${user}-${currentPage * pageSize + index}`} className="odd:bg-slate-200 even:bg-white hover:bg-signal/10">
                <td className="border-b border-slate-500 px-4 py-3 leading-relaxed text-slate-950">{lang === "en" ? serbianLatin(user) : user}</td>
              </tr>
            ))}
            {pageUsers.length === 0 && (
              <tr>
                <td className="px-4 py-10 text-center text-muted-foreground">
                  {t({ sr: "Нема установа које одговарају претрази.", en: "No institutions match your search." })}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <nav aria-label={t({ sr: "Странице списка корисника", en: "Directory pages" })} className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setPage(Math.max(0, currentPage - 1))}
          disabled={currentPage === 0}
          className="rounded-sm border border-border px-4 py-2 text-sm font-medium text-navy transition hover:border-navy disabled:cursor-not-allowed disabled:opacity-40"
        >
          {t({ sr: "Претходна", en: "Previous" })}
        </button>
        <p className="text-sm text-muted-foreground">
          {t({ sr: "Страна", en: "Page" })} {currentPage + 1} {t({ sr: "од", en: "of" })} {pageCount}
        </p>
        <button
          type="button"
          onClick={() => setPage(Math.min(pageCount - 1, currentPage + 1))}
          disabled={currentPage >= pageCount - 1}
          className="rounded-sm border border-border px-4 py-2 text-sm font-medium text-navy transition hover:border-navy disabled:cursor-not-allowed disabled:opacity-40"
        >
          {t({ sr: "Следећа", en: "Next" })}
        </button>
      </nav>
    </section>
  );
}
