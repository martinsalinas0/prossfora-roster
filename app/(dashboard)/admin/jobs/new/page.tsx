import Link from "next/link";
import CreateNewJobForm from "@/app/components/forms/CreateNewJob";

const CreateNewJobPage = () => (
  <div className="p-6 space-y-6">
    <Link
      href="/admin/jobs"
      className="inline-flex items-center gap-1 text-sm text-pacific-600 hover:text-olive-700 transition-colors"
    >
      ← Back to jobs
    </Link>

    <CreateNewJobForm />
  </div>
);

export default CreateNewJobPage;
