import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { AppShell } from "@/components/app-shell";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import Universities from "./components/Universities";
import Colleges from "./components/Colleges";
import Departments from "./components/Departments";
import Semesters from "./components/Semesters";
import Subjects from "./components/Subjects";
import Students from "./components/Students";
import Roles from "./components/Roles";
import InstitutionLinks from "./components/InstitutionLinks";
import Moderation from "./components/Moderation";
import Dashboard from "./components/Dashboard";
import BusinessHubAdmin from "@/components/admin/BusinessHubAdmin";
import InternshipManagement from "@/components/admin/InternshipManagement";
import { useAdminNavigationStore } from "@/store/adminNavigationStore";
import { useProfile } from "@/hooks/use-profile";

export const Route = createFileRoute("/_authenticated/admin/")({
  component: AdminV2,
});

function AdminV2() {
  const { data: profileData, isLoading } = useProfile();
  const isSiteAdmin = profileData?.roles.includes("admin") ?? false;
  const isCollegeAdmin = profileData?.roles.includes("college_admin") ?? false;
  const canUseMetadata = isSiteAdmin || isCollegeAdmin;

  const { activeMainTab, activeMetadataTab, setMainTab, setMetadataTab } =
    useAdminNavigationStore();

  useEffect(() => {
    if (isCollegeAdmin && !isSiteAdmin && activeMetadataTab === "universities") {
      setMetadataTab("departments");
    }
  }, [activeMetadataTab, isCollegeAdmin, isSiteAdmin, setMetadataTab]);
  useEffect(() => {
    if (
      !isSiteAdmin &&
      (activeMainTab === "business-hub" || activeMainTab === "internship-management")
    ) {
      setMainTab("dashboard");
    }
  }, [activeMainTab, isSiteAdmin, setMainTab]);
  if (isLoading) {
    return (
      <AppShell title="Admin">
        <div className="p-8 text-muted-foreground">Checking access...</div>
      </AppShell>
    );
  }

  if (!profileData?.isAdmin) {
    return (
      <AppShell title="Admin">
        <div className="p-8 text-muted-foreground">You do not have admin access.</div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Admin">
      <div className="min-w-0 p-3 sm:p-5 lg:p-8">
        <Tabs value={activeMainTab} onValueChange={setMainTab} className="min-w-0">
          <TabsList className="grid h-auto w-full grid-cols-2 gap-1 p-1 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-7">
            <TabsTrigger
              className="min-w-0 whitespace-normal px-2 py-2 text-xs sm:text-sm"
              value="dashboard"
            >
              Dashboard
            </TabsTrigger>

            {canUseMetadata && (
              <TabsTrigger
                className="min-w-0 whitespace-normal px-2 py-2 text-xs sm:text-sm"
                value="metadata"
              >
                Metadata
              </TabsTrigger>
            )}

            {(isSiteAdmin || isCollegeAdmin) && (
              <TabsTrigger
                className="min-w-0 whitespace-normal px-2 py-2 text-xs sm:text-sm"
                value="roles"
              >
                Roles
              </TabsTrigger>
            )}

            <TabsTrigger
              className="min-w-0 whitespace-normal px-2 py-2 text-xs sm:text-sm"
              value="links"
            >
              Institution Links
            </TabsTrigger>

            <TabsTrigger
              className="min-w-0 whitespace-normal px-2 py-2 text-xs sm:text-sm"
              value="moderation"
            >
              Moderation
            </TabsTrigger>
            {isSiteAdmin && (
              <TabsTrigger
                className="min-w-0 whitespace-normal px-2 py-2 text-xs sm:text-sm"
                value="business-hub"
              >
                Business Hub
              </TabsTrigger>
            )}
            {isSiteAdmin && (
              <TabsTrigger
                className="min-w-0 whitespace-normal px-2 py-2 text-xs sm:text-sm"
                value="internship-management"
              >
                Internships
              </TabsTrigger>
            )}
          </TabsList>

          <TabsContent value="dashboard">
            <Dashboard />
          </TabsContent>

          <TabsContent value="metadata">
            <Tabs value={activeMetadataTab} onValueChange={setMetadataTab} className="min-w-0">
              <TabsList className="grid h-auto w-full grid-cols-2 gap-1 p-1 sm:grid-cols-3 lg:grid-cols-6">
                {isSiteAdmin && (
                  <TabsTrigger
                    className="min-w-0 whitespace-normal px-2 py-2 text-xs sm:text-sm"
                    value="universities"
                  >
                    Universities
                  </TabsTrigger>
                )}

                {isSiteAdmin && (
                  <TabsTrigger
                    className="min-w-0 whitespace-normal px-2 py-2 text-xs sm:text-sm"
                    value="colleges"
                  >
                    Colleges
                  </TabsTrigger>
                )}

                <TabsTrigger
                  className="min-w-0 whitespace-normal px-2 py-2 text-xs sm:text-sm"
                  value="departments"
                >
                  Departments
                </TabsTrigger>

                <TabsTrigger
                  className="min-w-0 whitespace-normal px-2 py-2 text-xs sm:text-sm"
                  value="semesters"
                >
                  Semesters
                </TabsTrigger>

                <TabsTrigger
                  className="min-w-0 whitespace-normal px-2 py-2 text-xs sm:text-sm"
                  value="subjects"
                >
                  Subjects
                </TabsTrigger>

                <TabsTrigger
                  className="min-w-0 whitespace-normal px-2 py-2 text-xs sm:text-sm"
                  value="students"
                >
                  Students
                </TabsTrigger>
              </TabsList>

              <TabsContent value="universities">
                <Universities />
              </TabsContent>

              <TabsContent value="colleges">
                <Colleges />
              </TabsContent>

              <TabsContent value="departments">
                <Departments />
              </TabsContent>

              <TabsContent value="semesters">
                <Semesters />
              </TabsContent>

              <TabsContent value="subjects">
                <Subjects />
              </TabsContent>

              <TabsContent value="students">
                <Students />
              </TabsContent>
            </Tabs>
          </TabsContent>

          {(isSiteAdmin || isCollegeAdmin) && (
            <TabsContent value="roles">
              <Roles />
            </TabsContent>
          )}

          <TabsContent value="links">
            <InstitutionLinks />
          </TabsContent>

          <TabsContent value="moderation">
            <Moderation />
          </TabsContent>

          {isSiteAdmin && (
            <TabsContent value="business-hub">
              <BusinessHubAdmin />
            </TabsContent>
          )}

          {isSiteAdmin && (
            <TabsContent value="internship-management">
              <InternshipManagement />
            </TabsContent>
          )}
        </Tabs>
      </div>
    </AppShell>
  );
}
