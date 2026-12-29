import { useMemo, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Eye,
  Pencil,
  Trash2,
  Building2,
} from "lucide-react";
import type { University } from "./types";
type Props = {
  universities: University[];
  isLoading: boolean;
  search: string;
  onView: (university: University) => void;
  onEdit: (university: University) => void;
  onDelete: (id: string) => void;
};

export default function UniversityTable({
  universities,
  isLoading,
  search,
  onView,
  onEdit,
  onDelete,
}: Props) {

  const [page, setPage] = useState(1);

  const PAGE_SIZE = 10;

  const filtered = universities.filter((u) => {
   

    const keyword = search.toLowerCase();

    return (
      u.name.toLowerCase().includes(keyword) ||
      (u.short_name ?? "").toLowerCase().includes(keyword) ||
      (u.state ?? "").toLowerCase().includes(keyword) ||
      (u.city ?? "").toLowerCase().includes(keyword)
    );
  });

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / PAGE_SIZE)
  );

  const paginatedUniversities = useMemo(() => {

    const start = (page - 1) * PAGE_SIZE;

    return filtered.slice(
      start,
      start + PAGE_SIZE
    );

  }, [filtered, page]);

  if (isLoading) {
    return (
      <div className="rounded-lg border p-4 space-y-4">

        {[...Array(8)].map((_, index) => (

          <div
            key={index}
            className="flex items-center justify-between"
          >

            <div className="flex items-center gap-4">

              <Skeleton className="h-10 w-10 rounded-full" />

              <div className="space-y-2">

                <Skeleton className="h-4 w-44" />

                <Skeleton className="h-3 w-28" />

              </div>

            </div>

            <Skeleton className="h-9 w-32" />

          </div>

        ))}

      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border">

      <table className="w-full min-w-[640px]">

        <thead>

          <tr className="border-b">

            <th className="p-4 text-left">Logo</th>
            <th className="p-4 text-left">Name</th>
            <th className="p-4 text-left">State</th>
            <th className="p-4 text-left">City</th>
            <th className="p-4 text-left">Action</th>

          </tr>

        </thead>

        <tbody>

          {filtered.length === 0 ? (

            <tr>

              <td colSpan={5} className="p-12">

                <div className="flex flex-col items-center justify-center">

                  <div className="mb-4 rounded-full bg-muted p-5">

                    <Building2 className="h-10 w-10 text-muted-foreground" />

                  </div>

                  <h3 className="text-lg font-semibold">
                    No universities found
                  </h3>

                  <p className="mt-2 text-sm text-muted-foreground">
                    Try changing your search or create a new university.
                  </p>

                </div>

              </td>

            </tr>

          ) : (

            paginatedUniversities.map((u) => (

              <tr
                key={u.id}
                className="border-b"
              >

                <td className="p-4">

                  {u.logo_url ? (

                    <img
                      src={u.logo_url}
                      className="h-10 w-10 rounded-full object-cover"
                    />

                  ) : (
                      

                      <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-gray-200 bg-white shadow-sm flex items-center justify-center" />

                  )}

                </td>

                <td className="p-4">
                  {u.name}
                </td>

                <td className="p-4">
                  {u.state}
                </td>

                <td className="p-4">
                  {u.city}
                </td>

                <td className="p-4">

                  <div className="flex gap-2">

                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => onView(u)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>

                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => onEdit(u)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>

                    <Button
                      size="icon"
                      variant="destructive"
                      onClick={() => onDelete(u.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>

                  </div>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>
      <div className="flex items-center justify-between border-t p-4">

        <p className="text-sm text-muted-foreground">
          Page {page} of {totalPages}
        </p>

        <div className="flex gap-2">

          <Button
            variant="outline"
            size="icon"
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>

        </div>

      </div>
    </div>
  );
}