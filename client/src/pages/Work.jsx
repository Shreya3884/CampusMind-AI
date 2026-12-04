
import Module from "../components/Module";

// Subjects Page
export default function Subjects() {
  // Subject form fields
  const fields = [
    {
      name: "name",
      label: "Subject name",
    },
    {
      name: "code",
      label: "Subject code",
      required: false,
    },
    {
      name: "faculty",
      label: "Faculty",
      required: false,
    },
    {
      name: "targetAttendance",
      label: "Target attendance (%)",
      type: "number",
    },
  ];

  // Subject table columns
  const columns = [
    {
      key: "name",
      label: "Subject",
    },
    {
      key: "code",
      label: "Code",
    },
    {
      key: "faculty",
      label: "Faculty",
    },
    {
      key: "targetAttendance",
      label: "Target %",
    },
  ];

  return (
    <Module
      title="Subjects"
      endpoint="/subjects"
      fields={fields}
      columns={columns}
    />
  );
}
