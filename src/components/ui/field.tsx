'use client';

/**
 * Adapted from cloudflare/kumo (MIT), commit a5800aa3c484ebc58788dce6a0d5eabfd6c00dcf.
 */
import { Field as FieldBase } from '@base-ui/react/field';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

/**
 * Normalizes an error prop that may be a string or structured object
 * into the `{ message, match }` shape expected by `<Field>`.
 *
 * Returns `undefined` when the input is falsy.
 */
export function normalizeFieldError(
  error: string | { message: ReactNode; match: FieldErrorMatch } | undefined,
): { message: ReactNode; match: FieldErrorMatch } | undefined {
  if (!error) return undefined;
  if (typeof error === 'string') return { message: error, match: true };
  return error;
}

/** Field variant definitions (currently empty, reserved for future additions). */
export const KUMO_FIELD_VARIANTS = {
  // Field currently has no variant options but structure is ready for future additions
} as const;

export const KUMO_FIELD_DEFAULT_VARIANTS = {} as const;

// Derived types from KUMO_FIELD_VARIANTS
export interface KumoFieldVariantsProps {
  /**
   * When true, places the control (checkbox/switch) before the label visually.
   * When false (default), places the label before the control.
   * Used to support different layout patterns (e.g., iOS-style toggles on the right).
   */
  controlFirst?: boolean;
}

export function fieldVariants({ controlFirst = false }: KumoFieldVariantsProps = {}) {
  return cn(
    // Base styles - vertical layout (default)
    'grid gap-2',

    // Horizontal layout for checkbox and switch
    // Default: Grid auto-reverses in RTL (desired)
    'has-[input[type=checkbox]]:grid-cols-[auto_1fr] has-[input[type=checkbox]]:items-center',
    'has-[[role=switch]]:grid-cols-[auto_1fr] has-[[role=switch]]:items-center',

    // Control first: use flexbox with row-reverse to flip visual order without affecting text direction
    // flex-row-reverse in LTR: Control→Label, in RTL: Label→Control (opposite of grid default)
    controlFirst && [
      'has-[input[type=checkbox]]:flex has-[input[type=checkbox]]:flex-row-reverse has-[input[type=checkbox]]:flex-wrap has-[input[type=checkbox]]:items-center',
      'has-[[role=switch]]:flex has-[[role=switch]]:flex-row-reverse has-[[role=switch]]:flex-wrap has-[[role=switch]]:items-center',
      '[&>label]:flex-1',
    ],
  );
}

/**
 * Match type for field validation errors.
 * Can be a boolean or a key from the browser's ValidityState interface.
 * Source: BaseErrorProps["match"] (ComponentPropsWithoutRef<typeof FieldBase.Error>)
 */
export type FieldErrorMatch =
  | boolean
  | 'badInput'
  | 'customError'
  | 'patternMismatch'
  | 'rangeOverflow'
  | 'rangeUnderflow'
  | 'stepMismatch'
  | 'tooLong'
  | 'tooShort'
  | 'typeMismatch'
  | 'valid'
  | 'valueMissing';

/**
 * Field component props — wraps a form control with label, description, and error message.
 *
 * @example
 * ```tsx
 * <Field label="Email" required>
 *   <Input placeholder="you@example.com" />
 * </Field>
 *
 * <Field label="Phone" required={false} description="We'll only use this for account recovery.">
 *   <Input placeholder="+1 555-0000" />
 * </Field>
 * ```
 */
export interface FieldProps extends KumoFieldVariantsProps {
  /** The form control element(s) to wrap (Input, Select, Checkbox, etc.). */
  children: ReactNode;
  /** The label content — can be a string or any React node. Required for canonical usage; optional for compositional migration usage. */
  label?: ReactNode;
  /**
   * When explicitly `false`, shows gray "(optional)" text after the label.
   * When `true` or `undefined`, no indicator is shown.
   */
  required?: boolean | undefined;
  /** Tooltip content displayed next to the label via an info icon. */
  labelTooltip?: ReactNode | undefined;
  /** Validation error with a message and a browser `ValidityState` match key. */
  error?:
    | {
        message: ReactNode;
        match: FieldErrorMatch;
      }
    | undefined;
  /** Helper text displayed below the control (hidden when `error` is present). */
  description?: ReactNode | undefined;
  /** When `true`, places the control before the label (for checkbox/switch layouts). */
  controlFirst?: boolean;
  /**
   * When `true`, Field renders layout, description, and error but skips
   * the `<label>` element. Use when the child component provides its own
   * accessible label (e.g. Select uses Base UI's `Select.Label` to avoid
   * hover/focus coupling from native `<label>`).
   * @default false
   */
  hideLabel?: boolean;
  /** Additional CSS classes merged via `cn()`. */
  className?: string;
  /** shadcn compatibility: horizontal renders controls inline. */
  orientation?: 'vertical' | 'horizontal';
}

/**
 * Form field wrapper that provides a label, optional description, and error display
 * around any form control. Built on Base UI Field primitives.
 *
 * @example
 * ```tsx
 * <Field label="Username">
 *   <Input placeholder="Choose a username" />
 * </Field>
 * ```
 */
export function Field({
  children,
  label,
  required,
  labelTooltip,
  error,
  description,
  controlFirst = false,
  hideLabel = false,
  className,
  orientation = 'vertical',
}: FieldProps) {
  // Show "(optional)" when required is explicitly false
  const showOptional = required === false;

  return (
    <FieldBase.Root
      className={cn(
        fieldVariants({ controlFirst }),
        orientation === 'horizontal' && 'flex flex-wrap items-center gap-3',
        className,
      )}
    >
      {label && !hideLabel && (
        <FieldBase.Label className="m-0 text-sm font-medium text-kumo-default select-none">
          <Label showOptional={showOptional} tooltip={labelTooltip} asContent>
            {label}
          </Label>
        </FieldBase.Label>
      )}
      {children}
      {error ? (
        <FieldBase.Error
          className={cn(
            'text-sm leading-snug text-kumo-danger',
            // Span full width in horizontal layout
            'col-span-full',
          )}
          match={error.match}
        >
          {error.message}
        </FieldBase.Error>
      ) : (
        description && (
          <FieldBase.Description
            className={cn(
              'text-sm leading-snug text-kumo-subtle',
              // Span full width in horizontal layout
              'col-span-full',
            )}
          >
            {description}
          </FieldBase.Description>
        )
      )}
    </FieldBase.Root>
  );
}

/** shadcn-compatible grouping helper retained for migration call sites. */
export function FieldGroup({ className, ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={cn('flex flex-col gap-4', className)} {...props} />;
}

/** shadcn-compatible label helper backed by the design-system Label. */
export function FieldLabel({ className, ...props }: ComponentPropsWithoutRef<'label'>) {
  return <Label className={className} {...props} />;
}

/** shadcn-compatible helper text backed by the Kumo text ramp. */
export function FieldDescription({ className, ...props }: ComponentPropsWithoutRef<'p'>) {
  return <p className={cn('text-sm leading-snug text-kumo-subtle', className)} {...props} />;
}
