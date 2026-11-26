import { redirect } from "next/navigation"

// No landing yet. The site opens on the Library until the landing exists.
export default function Home() {
  redirect("/library")
}
