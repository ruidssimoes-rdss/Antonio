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
  { name: "release-1.0-notes.pdf", meta: "PDF · 240 KB", Icon: FileTextIcon },
  { name: "tokens.json", meta: "JSON · 18 KB", Icon: FileCodeIcon },
  { name: "foundations.zip", meta: "ZIP · 4.2 MB", Icon: FileArchiveIcon },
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
            <AttachmentTitle>button-specs.pdf</AttachmentTitle>
            <AttachmentDescription>Ready to upload</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        <Attachment state="uploading" className="w-full">
          <AttachmentMedia>
            <Spinner />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>foundations.zip</AttachmentTitle>
            <AttachmentDescription>Uploading · 64%</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        <Attachment state="processing" className="w-full">
          <AttachmentMedia>
            <FileCodeIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>tokens.json</AttachmentTitle>
            <AttachmentDescription>Reading tokens</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        <Attachment state="error" className="w-full">
          <AttachmentMedia>
            <FileWarningIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>night-theme.css</AttachmentTitle>
            <AttachmentDescription>Upload failed. Try again.</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label="Retry night-theme.css">
              <RefreshCwIcon />
            </AttachmentAction>
            <AttachmentAction aria-label="Remove night-theme.css">
              <XIcon />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
        <Attachment state="done" className="w-full">
          <AttachmentMedia>
            <CheckIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>release-1.0-notes.pdf</AttachmentTitle>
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
