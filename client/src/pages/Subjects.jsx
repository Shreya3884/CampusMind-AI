
import Module from "../components/Module";

export default function Subjects() {
  return (
    <Module
      title="Subjects"
      endpoint="/subjects"

      // Form fields
      fields={[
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
      ]}

      // Table columns
      columns={[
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
      ]}
    />
  );
}
