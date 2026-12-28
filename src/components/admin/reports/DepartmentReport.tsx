import { forwardRef } from "react";

interface Props {
    title: string;
    university: string;
    college: string;
    generatedAt: string;
    departments: any[];
}

const DepartmentReport = forwardRef<HTMLDivElement, Props>(
    (
        {
            title,
            university,
            college,
            generatedAt,
            departments,
        },
        ref
    ) => {
        const showUniversityColumn =
            university === "All Universities";

        const showCollegeColumn =
            university === "All Universities" ||
            college === "All Colleges";

        return (
            <div
                ref={ref}
                className="bg-white text-black p-10 min-h-screen"
            >
                {/* Header */}

                <div className="border-b-2 border-black pb-6 text-center">

                    <h1 className="text-4xl font-bold tracking-wide">
                        CAMPONE
                    </h1>

                    <p className="text-xl mt-2">
                        {title}
                    </p>

                </div>

                {/* Information */}

                <div className="grid grid-cols-2 gap-8 mt-8 mb-8 border p-5 rounded">

                    <div>
                        <p className="font-semibold">
                            University
                        </p>

                        <p>{university}</p>
                    </div>

                    <div>
                        <p className="font-semibold">
                            College
                        </p>

                        <p>{college}</p>
                    </div>

                    <div>
                        <p className="font-semibold">
                            Generated
                        </p>

                        <p>{generatedAt}</p>
                    </div>

                    <div>
                        <p className="font-semibold">
                            Total Departments
                        </p>

                        <p>{departments.length}</p>
                    </div>

                </div>

                {/* Table */}

                <table className="w-full border-collapse border border-black">

                    <thead>

                        <tr className="bg-slate-200">

                            <th className="border border-black p-3 w-16">
                                Sl
                            </th>

                            <th className="border border-black p-3 text-left">
                                Department
                            </th>

                            {showCollegeColumn && (

                                <th className="border border-black p-3 text-left">
                                    College
                                </th>

                            )}

                            {showUniversityColumn && (

                                <th className="border border-black p-3 text-left">
                                    University
                                </th>

                            )}

                        </tr>

                    </thead>

                    <tbody>

                        {departments.map((department, index) => (

                            <tr key={department.id}>

                                <td className="border border-black p-3 text-center">
                                    {index + 1}
                                </td>

                                <td className="border border-black p-3">
                                    {department.name}
                                </td>

                                {showCollegeColumn && (

                                    <td className="border border-black p-3">
                                        {department.college?.name ?? "-"}
                                    </td>

                                )}

                                {showUniversityColumn && (

                                    <td className="border border-black p-3">
                                        {department.university?.name ?? "-"}
                                    </td>

                                )}

                            </tr>

                        ))}

                    </tbody>

                </table>

                {/* Footer */}

                <div className="border-t-2 border-black mt-10 pt-5 flex justify-between text-sm">

                    <div>
                        CampOne © {new Date().getFullYear()}
                    </div>

                    <div>
                        Total Departments : {departments.length}
                    </div>

                </div>

            </div>
        );
    }
);

DepartmentReport.displayName = "DepartmentReport";

export default DepartmentReport;