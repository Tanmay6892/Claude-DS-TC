// Icons that the live docs examples refer to by name (<hlm-icon name="trash" />). Registering only these
// keeps the docs bundle small. In your own app, register what you use the same way, or use [icon] with
// the imported constants and skip registration.
import { registerIcons, phArrowRight, phBell, phCaretDown, phCaretRight, phCopy, phDotsThree, phDownloadSimple, phGear, phInfo, phPlus, phSignOut, phTrash, phUser } from '@ds/helm/icon';

registerIcons(phArrowRight, phBell, phCaretDown, phCaretRight, phCopy, phDotsThree, phDownloadSimple, phGear, phInfo, phPlus, phSignOut, phTrash, phUser);
