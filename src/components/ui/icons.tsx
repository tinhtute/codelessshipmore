import { forwardRef, type ComponentPropsWithoutRef } from "react"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import {
  AlertTriangle,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  BellIcon,
  BracesIcon,
  Cancel01Icon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ClipboardIcon,
  CloudIcon,
  ComputerTerminal01Icon,
  CopyIcon,
  DatabaseIcon,
  Download01Icon,
  EyeIcon,
  EyeOffIcon,
  FileCodeIcon,
  FileTextIcon,
  FloppyDiskIcon,
  FolderIcon,
  GithubIcon,
  KeyIcon,
  Loading03Icon,
  MapPinOffIcon,
  MobileProgramming01Icon,
  PencilEdit01Icon,
  PlugZapIcon,
  PlusSignIcon,
  PreferenceHorizontalIcon,
  RefreshIcon,
  ServerIcon,
  Settings02Icon,
  SparklesIcon,
  StopIcon,
  TrashIcon,
  UserIcon,
  XIcon,
} from "@hugeicons/core-free-icons"

type AppIconProps = Omit<ComponentPropsWithoutRef<typeof HugeiconsIcon>, "icon">

function createIcon(icon: IconSvgElement, displayName: string) {
  const Component = forwardRef<SVGSVGElement, AppIconProps>((props, ref) => (
    <HugeiconsIcon ref={ref} icon={icon} {...props} />
  ))
  Component.displayName = displayName
  return Component
}

export const IconAdjustments = createIcon(PreferenceHorizontalIcon, "IconAdjustments")
export const IconAlertTriangle = createIcon(AlertTriangle, "IconAlertTriangle")
export const IconArrowLeft = createIcon(ArrowLeft01Icon, "IconArrowLeft")
export const IconArrowRight = createIcon(ArrowRight01Icon, "IconArrowRight")
export const IconBell = createIcon(BellIcon, "IconBell")
export const IconBraces = createIcon(BracesIcon, "IconBraces")
export const IconBrandGithub = createIcon(GithubIcon, "IconBrandGithub")
export const IconCheck = createIcon(CheckIcon, "IconCheck")
export const IconChevronDown = createIcon(ChevronDownIcon, "IconChevronDown")
export const IconChevronRight = createIcon(ChevronRightIcon, "IconChevronRight")
export const IconClipboard = createIcon(ClipboardIcon, "IconClipboard")
export const IconCloud = createIcon(CloudIcon, "IconCloud")
export const IconCopy = createIcon(CopyIcon, "IconCopy")
export const IconDatabase = createIcon(DatabaseIcon, "IconDatabase")
export const IconDeviceFloppy = createIcon(FloppyDiskIcon, "IconDeviceFloppy")
export const IconDeviceMobileCode = createIcon(MobileProgramming01Icon, "IconDeviceMobileCode")
export const IconDownload = createIcon(Download01Icon, "IconDownload")
export const IconEdit = createIcon(PencilEdit01Icon, "IconEdit")
export const IconEye = createIcon(EyeIcon, "IconEye")
export const IconEyeOff = createIcon(EyeOffIcon, "IconEyeOff")
export const IconFileCode = createIcon(FileCodeIcon, "IconFileCode")
export const IconFileDescription = createIcon(FileTextIcon, "IconFileDescription")
export const IconFileText = createIcon(FileTextIcon, "IconFileText")
export const IconFolder = createIcon(FolderIcon, "IconFolder")
export const IconKey = createIcon(KeyIcon, "IconKey")
export const IconLoader2 = createIcon(Loading03Icon, "IconLoader2")
export const IconMapPinOff = createIcon(MapPinOffIcon, "IconMapPinOff")
export const IconPlayerStop = createIcon(StopIcon, "IconPlayerStop")
export const IconPlugConnected = createIcon(PlugZapIcon, "IconPlugConnected")
export const IconPlus = createIcon(PlusSignIcon, "IconPlus")
export const IconRefresh = createIcon(RefreshIcon, "IconRefresh")
export const IconServer = createIcon(ServerIcon, "IconServer")
export const IconSettings = createIcon(Settings02Icon, "IconSettings")
export const IconSparkles = createIcon(SparklesIcon, "IconSparkles")
export const IconTerminal2 = createIcon(ComputerTerminal01Icon, "IconTerminal2")
export const IconTrash = createIcon(TrashIcon, "IconTrash")
export const IconUser = createIcon(UserIcon, "IconUser")
export const IconX = createIcon(Cancel01Icon, "IconX")
export const IconClose = createIcon(XIcon, "IconClose")
