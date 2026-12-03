import { llmsFull, plainText } from "@/app/llms.txt/llms"

// /llms-full.txt: /llms.txt followed by every .md page in full.
export function GET() {
  return new Response(llmsFull(), plainText)
}
