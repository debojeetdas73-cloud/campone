import { Plus } from "lucide-react";
import LogoUploader from "@/components/admin/LogoUploader";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { University, UniversityFormData } from "./types";

type UniversityFormProps = {
  open: boolean;
  university: University | null;
  form: UniversityFormData;
  onOpenChange: (open: boolean) => void;
  onFormChange: (form: UniversityFormData) => void;
  onCreate: () => void;
  onSubmit: () => void;
};

export default function UniversityForm({
  open,
  university,
  form,
  onOpenChange,
  onFormChange,
  onCreate,
  onSubmit,
}: UniversityFormProps) {
  const isEditing = university !== null;
  const updateField = <Key extends keyof UniversityFormData>(key: Key, value: UniversityFormData[Key]) => {
    onFormChange({ ...form, [key]: value });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <Button onClick={onCreate}>
        <Plus className="mr-2 h-4 w-4" />
        {isEditing ? "Edit University" : "Add University"}
      </Button>

      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit University" : "Add University"}</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <LogoUploader value={form.logo_url} onChange={(url) => updateField("logo_url", url)} />
          </div>

          <FormField label="University Name *">
            <Input placeholder="Hariyana University" value={form.name} onChange={(event) => updateField("name", event.target.value)} />
          </FormField>
          <FormField label="Short Name">
            <Input placeholder="eg:HU" value={form.short_name} onChange={(event) => updateField("short_name", event.target.value)} />
          </FormField>
          <FormField label="University Code">
            <Input placeholder="DU001" />
          </FormField>
          <FormField label="Type">
            <select className="h-10 w-full rounded-md border px-3" value={form.institution_type} onChange={(event) => updateField("institution_type", event.target.value)}>
              <option value="state">State University</option>
              <option value="central">Central University</option>
              <option value="private">Private University</option>
              <option value="deemed">Deemed University</option>
            </select>
          </FormField>
          <FormField label="State">
            <Input value={form.state} onChange={(event) => updateField("state", event.target.value)} />
          </FormField>
          <FormField label="City">
            <Input value={form.city} onChange={(event) => updateField("city", event.target.value)} />
          </FormField>
          <div className="col-span-2"><FormField label="Website"><Input value={form.website} onChange={(event) => updateField("website", event.target.value)} /></FormField></div>
          <div className="col-span-2"><FormField label="Description"><textarea className="w-full rounded-md border p-3" rows={4} placeholder="About the university..." value={form.description} onChange={(event) => updateField("description", event.target.value)} /></FormField></div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={onSubmit}>{isEditing ? "Update University" : "Save University"}</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><label className="text-sm font-medium">{label}</label>{children}</div>;
}
