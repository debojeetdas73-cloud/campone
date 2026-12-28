import { create } from "zustand";

interface AdminNavigationState {
    // Department filters
    universityId: string;
    collegeId: string;

    // Admin tabs
    activeMainTab: string;
    activeMetadataTab: string;

    // Actions
    setDepartmentFilters: (
        universityId: string,
        collegeId: string
    ) => void;

    clearDepartmentFilters: () => void;

    setMainTab: (tab: string) => void;
    setMetadataTab: (tab: string) => void;
}

export const useAdminNavigationStore =
    create<AdminNavigationState>((set) => ({
        universityId: "all",
        collegeId: "all",

        activeMainTab: "dashboard",
        activeMetadataTab: "universities",

        setDepartmentFilters: (
            universityId,
            collegeId
        ) =>
            set({
                universityId,
                collegeId,
            }),

        clearDepartmentFilters: () =>
            set({
                universityId: "all",
                collegeId: "all",
            }),

        setMainTab: (tab) =>
            set({
                activeMainTab: tab,
            }),

        setMetadataTab: (tab) =>
            set({
                activeMetadataTab: tab,
            }),
    }));