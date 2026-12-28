import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/_authenticated/admin/components/departments/DeleteDepartment',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      Hello "/_authenticated/admin/components/departments/DeleteDepartment"!
    </div>
  )
}
