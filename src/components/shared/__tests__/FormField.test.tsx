import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { Checkbox } from '../../forms/Checkbox';
import FormField from '../FormField';

describe('FormField', () => {
  it('renders the label and associates it with the input via htmlFor/id', () => {
    render(
      <FormField label="Name">
        {(p) => <input {...p} type="text" defaultValue="x" />}
      </FormField>,
    );
    const input = screen.getByLabelText('Name');
    expect(input).toBeInTheDocument();
    expect(input.id).toBeTruthy();
  });

  it('renders a hint as aria-describedby', () => {
    render(
      <FormField label="Email" hint="we never share this">
        {(p) => <input {...p} type="email" defaultValue="" />}
      </FormField>,
    );
    const input = screen.getByLabelText('Email');
    const describedBy = input.getAttribute('aria-describedby');
    expect(describedBy).toBeTruthy();
    expect(screen.getByText('we never share this').id).toBe(describedBy);
    // Secondary ink, >= 4.5:1 on tinted panels too (the neutral grey read 4.2:1).
    expect(screen.getByText('we never share this').className).toContain('text-text-secondary');
  });

  it('renders an error message in place of hint and sets aria-invalid', () => {
    render(
      <FormField label="Email" hint="we never share this" error="required">
        {(p) => <input {...p} type="email" defaultValue="" />}
      </FormField>,
    );
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText('required')).toBeInTheDocument();
    expect(screen.queryByText('we never share this')).not.toBeInTheDocument();
  });

  it('marks the label with an asterisk when required', () => {
    render(
      <FormField label="Name" required>
        {(p) => <input {...p} type="text" defaultValue="" />}
      </FormField>,
    );
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('does not set aria-invalid when there is no error', () => {
    render(
      <FormField label="Name">
        {(p) => <input {...p} type="text" defaultValue="" />}
      </FormField>,
    );
    const input = screen.getByLabelText('Name');
    expect(input).not.toHaveAttribute('aria-invalid');
  });

  it('exposes labelId so non-htmlFor controls can wire aria-labelledby', () => {
    render(
      <FormField label="Enabled">
        {(p) => <button role="switch" aria-checked={false} aria-labelledby={p.labelId}>x</button>}
      </FormField>,
    );
    expect(screen.getByRole('switch')).toHaveAccessibleName('Enabled');
  });

  it('puts an inline hint with its label, not on the far side of the control', () => {
    // `inline` is a settings toggle row in every place it is used. It used to
    // lay out label → control → hint, which left the sentence explaining the
    // setting on the opposite side of the switch from the words it explains.
    render(
      <FormField label="Record my DM calls" hint="Both people must turn this on." layout="inline">
        {(p) => <input {...p} type="checkbox" />}
      </FormField>,
    );
    const label = screen.getByText('Record my DM calls');
    const hint = screen.getByText('Both people must turn this on.');
    const control = screen.getByRole('checkbox');
    // The hint shares a parent with the label; the control is elsewhere.
    expect(label.parentElement).toBe(hint.parentElement);
    expect(control.parentElement).not.toBe(hint.parentElement);
    // And the control is last, so it sits at the end of the row.
    const row = label.closest('[class*="justify-between"]')!;
    expect(row.lastElementChild!.contains(control)).toBe(true);
  });

  it('forwards data-testid to the wrapper', () => {
    render(
      <FormField label="x" data-testid="ff">
        {(p) => <input {...p} type="text" defaultValue="" />}
      </FormField>,
    );
    expect(screen.getByTestId('ff')).toBeInTheDocument();
  });

  it('does not leak labelId when the wiring bag is spread onto a DOM element', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(
      <FormField label="Name">
        {(p) => <input {...p} type="text" defaultValue="" />}
      </FormField>,
    );
    const warnedAboutLabelId = spy.mock.calls.some((args) =>
      args.some((a) => typeof a === 'string' && a.includes('labelId')),
    );
    expect(warnedAboutLabelId).toBe(false);
    spy.mockRestore();
  });

  it('keeps labelId directly accessible while excluding it from spread/Object.keys', () => {
    let captured: { labelId: string } | undefined;
    render(
      <FormField label="Name">
        {(p) => {
          captured = p;
          return <button role="switch" aria-checked={false} aria-labelledby={p.labelId}>x</button>;
        }}
      </FormField>,
    );
    expect(captured?.labelId).toBeTruthy();
    expect(Object.keys(captured!)).not.toContain('labelId');
    expect({ ...captured }).not.toHaveProperty('labelId');
  });

  it('does not render the description container when neither hint nor error is set', () => {
    render(
      <FormField label="x">
        {(p) => <input {...p} type="text" defaultValue="" />}
      </FormField>,
    );
    const input = screen.getByLabelText('x');
    expect(input).not.toHaveAttribute('aria-describedby');
  });

  it('accepts a ReactNode hint, not just a string', () => {
    render(
      <FormField
        label="Email"
        hint={<span>See the <a href="/docs">docs</a></span>}
      >
        {(p) => <input {...p} type="email" defaultValue="" />}
      </FormField>,
    );
    expect(screen.getByRole('link', { name: 'docs' })).toBeInTheDocument();
  });

  it('renders hintTestId as data-testid on the hint element', () => {
    render(
      <FormField label="Email" hint="we never share this" hintTestId="email-hint">
        {(p) => <input {...p} type="email" defaultValue="" />}
      </FormField>,
    );
    expect(screen.getByTestId('email-hint')).toHaveTextContent('we never share this');
  });

  it('renders hintTestId as data-testid on the error element too', () => {
    render(
      <FormField label="Email" hint="we never share this" error="required" hintTestId="email-hint">
        {(p) => <input {...p} type="email" defaultValue="" />}
      </FormField>,
    );
    expect(screen.getByTestId('email-hint')).toHaveTextContent('required');
  });

  it('omits data-testid on the hint element when hintTestId is not passed', () => {
    render(
      <FormField label="Email" hint="we never share this">
        {(p) => <input {...p} type="email" defaultValue="" />}
      </FormField>,
    );
    expect(screen.getByText('we never share this')).not.toHaveAttribute('data-testid');
  });
});

describe('FormField layout="inline-start" (2.549.0)', () => {
  it('puts the control first and its label right after it, associated and clickable', () => {
    const onChange = vi.fn();
    render(
      <FormField label="Interrupted the candidate" hint="More than twice" layout="inline-start" data-testid="flag">
        {(wiring) => <Checkbox {...wiring} checked={false} onChange={onChange} />}
      </FormField>,
    );
    const row = screen.getByTestId('flag');
    expect(row).toHaveAttribute('data-layout', 'inline-start');
    // Control, then label: the checkbox's cell comes before the label's in the row.
    const box = screen.getByRole('checkbox', { name: 'Interrupted the candidate' });
    const label = screen.getByText('Interrupted the candidate');
    expect(row.firstElementChild!.contains(box)).toBe(true);
    expect(row.lastElementChild!.contains(label)).toBe(true);
    // Not pushed to the far end of the row.
    expect(row.className).not.toContain('justify-between');
    expect(box).toHaveAccessibleDescription('More than twice');
    fireEvent.click(label);
    expect(onChange).toHaveBeenCalledWith(true, expect.anything());
  });

  it('leaves inline as it was: label first, control at the end', () => {
    render(
      <FormField label="Record calls" layout="inline" data-testid="setting">
        {(wiring) => <Checkbox {...wiring} checked={false} onChange={() => {}} />}
      </FormField>,
    );
    const row = screen.getByTestId('setting');
    expect(row.className).toContain('justify-between');
    expect(row.lastElementChild!.contains(screen.getByRole('checkbox'))).toBe(true);
  });
});
