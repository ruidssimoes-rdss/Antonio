import {
  CheckIcon,
  ClockIcon,
  FileArchiveIcon,
  FileCodeIcon,
  FileTextIcon,
  FileWarningIcon,
  RefreshCwIcon,
  XIcon,
} from "@/components/icons"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import { Spinner } from "@/components/ui/spinner"

import { Row } from "./row"

const files = [
  { name: "mare-2.4-notes.pdf", meta: "PDF · 240 KB", Icon: FileTextIcon },
  { name: "tide-tables.json", meta: "JSON · 18 KB", Icon: FileCodeIcon },
  { name: "school-photos.zip", meta: "ZIP · 4.2 MB", Icon: FileArchiveIcon },
]

function AttachmentDemo() {
  return (
    <>
    <Row label="Horizontal">
      <div className="flex w-full max-w-sm flex-col gap-3">
        {files.map(({ name, meta, Icon }) => (
          <Attachment key={name} className="w-full">
            <AttachmentMedia>
              <Icon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>{name}</AttachmentTitle>
              <AttachmentDescription>{meta}</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label={`Remove ${name}`}>
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        ))}
      </div>
    </Row>
    <Row label="Vertical, in a group">
      <AttachmentGroup className="w-full">
        {files.map(({ name, meta, Icon }) => (
          <Attachment key={name} orientation="vertical">
            <AttachmentMedia>
              <Icon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>{name}</AttachmentTitle>
              <AttachmentDescription>{meta}</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label={`Remove ${name}`}>
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        ))}
      </AttachmentGroup>
    </Row>
    <Row label="States">
      <div className="flex w-full max-w-sm flex-col gap-3">
        <Attachment state="idle" className="w-full">
          <AttachmentMedia>
            <ClockIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>invoice-1207.pdf</AttachmentTitle>
            <AttachmentDescription>Ready to upload</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        <Attachment state="uploading" className="w-full">
          <AttachmentMedia>
            <Spinner />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>school-photos.zip</AttachmentTitle>
            <AttachmentDescription>Uploading · 64%</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        <Attachment state="processing" className="w-full">
          <AttachmentMedia>
            <FileCodeIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>tide-tables.json</AttachmentTitle>
            <AttachmentDescription>Reading tides</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        <Attachment state="error" className="w-full">
          <AttachmentMedia>
            <FileWarningIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>wetsuit-sizes.csv</AttachmentTitle>
            <AttachmentDescription>Upload failed. Try again.</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label="Retry wetsuit-sizes.csv">
              <RefreshCwIcon />
            </AttachmentAction>
            <AttachmentAction aria-label="Remove wetsuit-sizes.csv">
              <XIcon />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
        <Attachment state="done" className="w-full">
          <AttachmentMedia>
            <CheckIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>mare-2.4-notes.pdf</AttachmentTitle>
            <AttachmentDescription>Uploaded · 240 KB</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      </div>
    </Row>
    <Row label="Sizes">
      <div className="flex w-full max-w-sm flex-col gap-3">
        <Attachment size="default" className="w-full">
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>Default</AttachmentTitle>
            <AttachmentDescription>PDF · 240 KB</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        <Attachment size="sm" className="w-full">
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>Small</AttachmentTitle>
            <AttachmentDescription>PDF · 240 KB</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        <Attachment size="xs" className="w-full">
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>Extra small</AttachmentTitle>
          </AttachmentContent>
        </Attachment>
      </div>
    </Row>
    </>
  )
}

export { AttachmentDemo }
