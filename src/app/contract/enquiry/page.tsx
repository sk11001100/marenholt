import type { Metadata } from "next";
import { EnquiryForm } from "@/components/interactive";
import { PageHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Start a project" };

export default function EnquiryPage() {
  return (
    <>
      <PageHeading label="Contract" title="Tell us about the building." />
      <section className="px-5 pb-24 md:ml-[33%] md:px-10 md:pb-36">
        <EnquiryForm
          kind="project"
          button="Send enquiry"
          fields={[
            { name: "company", label: "Company", required: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "project", label: "Project and location", required: true },
            { name: "scale", label: "Number of rooms or apartments" },
            { name: "date", label: "When do you need installation?" },
            { name: "message", label: "Anything else?", multiline: true },
          ]}
        />
      </section>
    </>
  );
}
