/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DATA } from "@/data/resume";

interface CertificationItem {
  title: string;
  issuer: string;
  href?: string;
  logoUrl?: string;
}

export default function CertificationsSection() {
  const certifications: readonly CertificationItem[] = DATA.certifications;

  return (
    <div className="flex min-h-0 flex-col gap-y-8 w-full">
      <div className="flex flex-col gap-y-4 items-center justify-center">
        <div className="flex items-center w-full">
          <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
          <div className="border bg-primary z-10 rounded-xl px-4 py-1">
            <span className="text-background text-sm font-medium">Certifications</span>
          </div>
          <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
        </div>
        <div className="flex flex-col gap-y-3 items-center justify-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
            Core Qualifications
          </h2>
          <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
            Industry credentials in AI, machine learning, and cloud architecture.
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-6">
        {certifications.map((cert) => {
          const rowContent = (
            <div className="flex items-center gap-x-3 flex-1 min-w-0">
              {cert.logoUrl ? (
                <img
                  src={cert.logoUrl}
                  alt={`${cert.title} (${cert.issuer})`}
                  className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain bg-white flex-none"
                />
              ) : (
                <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none" />
              )}
              <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                <div className="font-semibold leading-snug flex items-center gap-2">
                  {cert.title}
                  {cert.href && (
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                      aria-hidden
                    />
                  )}
                </div>
                <div className="font-sans text-sm text-muted-foreground">
                  {cert.issuer}
                </div>
              </div>
            </div>
          );

          return cert.href ? (
            <Link
              key={`${cert.title}-${cert.issuer}`}
              href={cert.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-x-3 justify-between group"
            >
              {rowContent}
            </Link>
          ) : (
            <div
              key={`${cert.title}-${cert.issuer}`}
              className="flex items-center gap-x-3 justify-between"
            >
              {rowContent}
            </div>
          );
        })}
      </div>
    </div>
  );
}
