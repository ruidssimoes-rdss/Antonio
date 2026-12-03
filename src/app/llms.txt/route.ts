import { llms, plainText } from "@/app/llms.txt/llms"

export function GET() {
  return new Response(llms(), plainText)
}
