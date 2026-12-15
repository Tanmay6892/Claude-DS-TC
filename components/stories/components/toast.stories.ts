import type { Meta, StoryObj } from '@storybook/angular';
import { componentWrapperDecorator, moduleMetadata } from '@storybook/angular';
import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { userEvent, within } from 'storybook/test';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmToastImports, HlmToastService, type ToastPosition } from '@ds/helm/toast';
import { ToastSetupExample } from '../../preview/examples/toast/setup';
import { ToastVariantsExample } from '../../preview/examples/toast/variants';
import { ToastActionExample } from '../../preview/examples/toast/action';
import { ToastStackingExample } from '../../preview/examples/toast/stacking';
import spec from '../../metadata/toast.json';
import { argTypesFor, componentDocs, describe, exampleStory, type ComponentMeta } from '../_helpers';

const m = spec as ComponentMeta;
type Variant = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

/** Story-only trigger: calls HlmToastService.show() with the options from the controls. */
@Component({
  selector: 'toast-story-trigger',
  imports: [HlmButtonImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<button hlmBtn variant="secondary" (click)="fire()">Show toast</button>`,
})
class ToastStoryTrigger {
  private readonly toast = inject(HlmToastService);
  readonly title = input('Ticket #4521 solved');
  readonly description = input('');
  readonly variant = input<Variant>('neutral');
  readonly duration = input(5000);
  readonly dismissible = input(true);
  readonly withAction = input(false);
  fire() {
    this.toast.show({
      title: this.title(), description: this.description() || undefined, variant: this.variant(), duration: this.duration(), dismissible: this.dismissible(),
      action: this.withAction() ? { label: 'Undo', onClick: () => { this.toast.neutral('Undone'); } } : undefined,
    });
  }
}

type Args = { title: string; description: string; variant: Variant; duration: number; dismissible: boolean; withAction: boolean; position: ToastPosition; max: number };

const meta: Meta<Args> = {
  title: 'Components/Feedback/Toast',
  decorators: [moduleMetadata({ imports: [HlmToastImports, ToastStoryTrigger] })],
  parameters: { docs: { description: { component: componentDocs(m) }, story: { inline: false, height: '320px' } } },
  argTypes: {
    ...argTypesFor(m, 'ToastOptions', ['title', 'description', 'variant', 'duration', 'dismissible']),
    withAction: { control: 'boolean', description: 'Adds an Undo action ({ label, onClick }).' },
    ...argTypesFor(m, 'hlm-toaster', ['position', 'max']),
  },
  args: { title: 'Ticket #4521 solved', description: '', variant: 'neutral', duration: 5000, dismissible: true, withAction: false, position: 'bottom-end', max: 3 },
  render: (args) => ({
    props: args,
    template: `
      <toast-story-trigger [title]="title" [description]="description" [variant]="variant" [duration]="duration" [dismissible]="dismissible" [withAction]="withAction" />
      <hlm-toaster [position]="position" [max]="max" />`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

// Each variant story shows its toast straight away, with a long duration so it stays visible.
const showOnLoad: Story['play'] = async ({ canvasElement }) => { await userEvent.click(within(canvasElement).getByRole('button', { name: 'Show toast' })); };
const variant = (v: Variant, title: string, description = ''): Story => ({ args: { variant: v, title, description, duration: 600000 }, parameters: describe(m, 'variants', v), play: showOnLoad });

export const Playground: Story = {};
export const Neutral = variant('neutral', 'Macro copied');
export const Info = variant('info', 'Export started', "We'll email you when the file is ready.");
export const Success = variant('success', 'Ticket #4521 solved');
export const Warning = variant('warning', 'Saved offline', "Changes will sync when you're back online.");
export const Danger = variant('danger', "Couldn't send reply", 'Check your connection and try again.');
export const WithAction: Story = { args: { title: '3 tickets archived', withAction: true, duration: 600000 }, play: showOnLoad };

const withToaster = { decorators: [componentWrapperDecorator((s) => `${s}<hlm-toaster />`)] };
export const Setup = exampleStory(m, 'toast-setup', ToastSetupExample, 'toast-setup-example');
export const AllVariants = exampleStory(m, 'toast-variants', ToastVariantsExample, 'toast-variants-example', withToaster);
export const Undo = exampleStory(m, 'toast-action', ToastActionExample, 'toast-action-example', withToaster);
export const Stacking = exampleStory(m, 'toast-stacking', ToastStackingExample, 'toast-stacking-example', withToaster);
