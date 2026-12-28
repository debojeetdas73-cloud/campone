import { Input } from "@/components/ui/input";
import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";

import {
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

import { College } from "./types";

interface Props {
  colleges: College[];
  onEdit: (college: College) => void;
  onDelete: (college: College) => void;
  onView: (college: College) => void;
}

export default function CollegeTable({
  colleges,
  onEdit,
  onDelete,
  onView,
}: Props) {

  const [search, setSearch] = useState("");
  const [ownershipFilter, setOwnershipFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [institutionFilter, setInstitutionFilter] = useState("all");

  const filteredColleges = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    return colleges.filter((college) => {

      // Search
      const matchesSearch =
        !keyword ||
        (college.name ?? "").toLowerCase().includes(keyword) ||
        (college.short_name ?? "").toLowerCase().includes(keyword) ||
        (college.code ?? "").toLowerCase().includes(keyword) ||
        (college.city ?? "").toLowerCase().includes(keyword) ||
        (college.state ?? "").toLowerCase().includes(keyword) ||
        (college.university?.name ?? "").toLowerCase().includes(keyword) ||
        (college.university?.short_name ?? "").toLowerCase().includes(keyword);

      if (!matchesSearch) return false;



      // College Type Filter
      if (
        typeFilter !== "all" &&
        college.college_type !== typeFilter
      ) {
        return false;
      }

      // Academic Status Filter
      if (
        statusFilter !== "all" &&
        college.academic_status !== statusFilter
      ) {
        return false;
      }

      // Institution Category Filter
      if (institutionFilter !== "all") {
        const category = college.is_independent
          ? "independent"
          : "affiliated";

        if (category !== institutionFilter) {
          return false;
        }
      }

      return true;
    });

  }, [
    colleges,
    search,
    ownershipFilter,
    typeFilter,
    statusFilter,
    institutionFilter,
  ]);



  return (

    <>


      <div className="mb-6 flex flex-wrap gap-3 items-center">

        <Input
          placeholder="Search colleges..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-72"
        />

        {/* Institution Category */}

        <Select
          value={institutionFilter}
          onValueChange={setInstitutionFilter}
        >
          <SelectTrigger className="w-52">
            <SelectValue placeholder="Institution" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">All Institutions</SelectItem>
            <SelectItem value="affiliated">
              Affiliated
            </SelectItem>
            <SelectItem value="independent">
              Independent
            </SelectItem>
          </SelectContent>
        </Select>

        {/* Ownership */}



      </div>

      <Card className="border shadow-sm">

        <CardContent className="p-0">

          <Table>

            <TableHeader>

              <TableRow>
                <TableHead className="h-14 bg-muted/20 text-[15px] font-semibold text-black dark:text-white">Logo</TableHead>

                <TableHead className="h-14 bg-muted/20 text-[15px] font-semibold text-black dark:text-white">College</TableHead>

                <TableHead className="h-14 bg-muted/20 text-[15px] font-semibold text-black dark:text-white">University</TableHead>
                <TableHead className="h-14 bg-muted/20 text-[15px] font-semibold text-black dark:text-white">City</TableHead>

                <TableHead className="h-14 bg-muted/20 text-[15px] font-semibold text-black dark:text-white">State</TableHead>

                <TableHead className="h-14 text-right bg-muted/20 text-[15px] font-semibold text-black dark:text-white">
                  Actions
                </TableHead>

              </TableRow>

            </TableHeader>

            <TableBody>

              {filteredColleges.length === 0 ? (

                <TableRow>

                  <TableCell
                    colSpan={6}
                    className="h-40 text-center"
                  >

                    <div className="flex flex-col items-center gap-3">


                      <div>

                        <p className="font-semibold">
                          No Colleges Found
                        </p>

                        <p className="text-sm text-muted-foreground">
                          Add your first college in CampOne
                        </p>

                      </div>

                    </div>

                  </TableCell>

                </TableRow>

              ) : (

                filteredColleges.map((college) => (

                  <TableRow
                    key={college.id}
                    className="h-20 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all duration-200"
                  >

                    <TableCell>

                      <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-gray-200 bg-white shadow-sm flex items-center justify-center">

                        {college.logo_url ? (

                          <img
                            src={college.logo_url}
                            alt={college.name}
                            className="h-full w-full object-cover"
                          />

                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-500 font-bold text-lg">
                            {college.short_name?.charAt(0) || college.name.charAt(0)}
                          </div>

                        )}

                      </div>

                    </TableCell>

                    {/* College */}

                    <TableCell>

                      <div className="flex items-center gap-3">

                        <div>

                          <p className="font-semibold">
                            {college.name}
                          </p>

                          <p className="text-xs text-muted-foreground">

                            {college.short_name}

                            {college.code && (
                              <> • {college.code}</>
                            )}

                          </p>

                        </div>

                      </div>

                    </TableCell>

                    {/* University */}

                    <TableCell>

                      {college.is_independent ? (

                        <div className="flex flex-col">

                          <span className="font-medium">
                            Independent Institution
                          </span>


                        </div>

                      ) : (

                        <div className="flex flex-col">

                          <span className="font-medium">
                            {college.university?.name ?? "-"}
                          </span>

                          <span className="text-xs text-muted-foreground">
                            {college.university?.short_name ?? ""}
                          </span>

                        </div>

                      )}

                    </TableCell>

                    <TableCell>

                      {college.city ? (
                        college.city
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}

                    </TableCell>

                    <TableCell>

                      {college.state ? (
                        college.state
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}

                    </TableCell>

                    {/* Actions */}

                    <TableCell className="text-right">

                      <div className="flex justify-end gap-2">

                        <Button
                          variant="outline"
                          size="icon"
                          className="h-9 w-9 rounded-full"
                          onClick={() => onView(college)}
                          title="View"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>

                        <Button
                          variant="outline"
                          size="icon"
                          className="h-9 w-9 rounded-full"
                          onClick={() => onEdit(college)}
                          title="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>

                        <Button
                          variant="outline"
                          size="icon"
                          className="h-9 w-9 rounded-full border-red-200 text-red-600 hover:bg-red-50"
                          onClick={() => onDelete(college)}
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>

                      </div>

                    </TableCell>

                  </TableRow>

                ))

              )}

            </TableBody>

          </Table>

          <div className="flex items-center justify-between border-t px-6 py-4">

            <p className="text-sm text-muted-foreground">
              Page 1 of 1
            </p>

            <div className="flex gap-2">

              <Button
                variant="outline"
                size="icon"
                disabled
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              <Button
                variant="outline"
                size="icon"
                disabled
              >
                <ChevronRight className="h-4 w-4" />
              </Button>

            </div>

          </div>

        </CardContent>

      </Card>
    </>

  );

}