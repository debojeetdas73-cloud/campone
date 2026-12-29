import {
  Sheet,
  SheetContent,
} from "@/components/ui/sheet";

import { College } from "./types";

import CollegeHeader from "./CollegeHeader";
import CollegeOverview from "./CollegeOverview";
import CollegeStatistics from "./CollegeStatistics";
import CollegeActions from "./CollegeActions";

interface CollegeDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  college: College | null;

  onEdit: (college: College) => void;
  onDelete: (college: College) => void;

  onOpenDepartments: (
    universityId: string,
    collegeId: string
  ) => void;
}

export default function CollegeDrawer({
  open,
  onOpenChange,
  college,
  onEdit,
  onDelete,
  onOpenDepartments,
}: CollegeDrawerProps) {
  if (!college) return null;

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
    >
      <SheetContent
        side="right"
        className="w-full p-0 sm:w-[700px] sm:max-w-[700px]"
      >
        <div className="h-full overflow-y-auto">

          <CollegeHeader
            college={college}
          />

          <div className="space-y-8 p-4 sm:p-6">

            <CollegeOverview
              college={college}
            />

            <CollegeStatistics
              college={college}
              onOpenDepartments={onOpenDepartments}
            />

            <CollegeActions
              college={college}
              onEdit={onEdit}
              onDelete={onDelete}
            />

          </div>

        </div>
      </SheetContent>
    </Sheet>
  );
}