import Link from "next/link";
import { ArrowRight, BookOpen, Rocket } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-[calc(100svh-var(--header-height,0px))] flex-col items-center justify-center gap-6 bg-background p-8 text-foreground">
      <div className="flex items-center gap-3">
        <Rocket className="size-8 text-primary" />
        <h1 className="text-3xl font-semibold tracking-tight">
          Next.js + shadcn/ui + Tailwind + Lucide
        </h1>
      </div>
      <p className="max-w-md text-center text-muted-foreground">
        Khởi tạo thành công. Vào dashboard để xem sidebar mẫu từ shadcn/ui.
      </p>
      <div className="flex gap-3">
        <Button
          render={
            <Link href="/dashboard">
              Mở dashboard <ArrowRight className="ml-1 size-4" />
            </Link>
          }
        />
        <Button
          variant="outline"
          render={
            <a
              href="https://ui.shadcn.com/docs/components/sidebar"
              target="_blank"
              rel="noreferrer noopener"
            >
              <BookOpen className="mr-1 size-4" /> Tài liệu
            </a>
          }
        />
      </div>
    </main>
  );
}
