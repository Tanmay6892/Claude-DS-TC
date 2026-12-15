import { BrnDialogClose, BrnDialogContent, BrnDialogTrigger } from '@ds/brain/dialog';
import { HlmDialog, HlmDialogBody, HlmDialogContent, HlmDialogDescription, HlmDialogFooter, HlmDialogHeader, HlmDialogTitle } from './hlm-dialog';
export * from './hlm-dialog';
export { BrnDialogClose, BrnDialogContent, BrnDialogTrigger } from '@ds/brain/dialog';
export const HlmDialogImports = [
  HlmDialog, HlmDialogContent, HlmDialogHeader, HlmDialogBody, HlmDialogFooter, HlmDialogTitle, HlmDialogDescription,
  BrnDialogTrigger, BrnDialogContent, BrnDialogClose,
] as const;
