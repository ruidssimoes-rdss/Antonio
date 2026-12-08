import { AppShell } from "@/components/ui/app-shell"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
