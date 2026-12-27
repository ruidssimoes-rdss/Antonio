import { CheckIcon, PlusIcon, UserIcon } from "@/components/icons"

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar"

import { FaceRingExample } from "./relatives"
import { Row } from "./row"

const avatarSizes = ["sm", "default", "lg"] as const

function AvatarDemo() {
  return (
    <>
    <Row label="Sizes">
      <div className="flex items-center gap-3">
        {avatarSizes.map((size) => (
          <Avatar key={size} size={size}>
            <AvatarFallback>TA</AvatarFallback>
          </Avatar>
        ))}
      </div>
    </Row>
    <Row label="With a badge">
      <div className="flex items-center gap-3">
        {avatarSizes.map((size) => (
          <Avatar key={size} size={size}>
            <AvatarFallback>TA</AvatarFallback>
            <AvatarBadge />
          </Avatar>
        ))}
      </div>
    </Row>
    <Row label="Badge with an icon">
      <div className="flex items-center gap-3">
        {avatarSizes.map((size) => (
          <Avatar key={size} size={size}>
            <AvatarFallback>TA</AvatarFallback>
            <AvatarBadge>
              <CheckIcon />
            </AvatarBadge>
          </Avatar>
        ))}
      </div>
    </Row>
    <Row label="Group with a count">
      <div className="flex flex-col gap-3">
        {avatarSizes.map((size) => (
          <AvatarGroup key={size}>
            <Avatar size={size}>
              <AvatarFallback>TA</AvatarFallback>
            </Avatar>
            <Avatar size={size}>
              <AvatarFallback>
                <UserIcon className="size-4" />
              </AvatarFallback>
            </Avatar>
            <Avatar size={size}>
              <AvatarFallback>
                <UserIcon className="size-4" />
              </AvatarFallback>
            </Avatar>
            <AvatarGroupCount>+3</AvatarGroupCount>
          </AvatarGroup>
        ))}
      </div>
    </Row>
    <Row label="Group with an icon count">
      <AvatarGroup>
        <Avatar>
          <AvatarFallback>TA</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>
            <UserIcon className="size-4" />
          </AvatarFallback>
        </Avatar>
        <AvatarGroupCount>
          <PlusIcon />
        </AvatarGroupCount>
      </AvatarGroup>
    </Row>
      <FaceRingExample />
    </>
  )
}

export { AvatarDemo }
