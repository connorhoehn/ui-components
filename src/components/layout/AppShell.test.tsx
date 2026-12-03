import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { AppShell } from './AppShell';

describe('AppShell', () => {
  it('renders header and children', () => {
    render(
      <AppShell header={<div>My Header</div>}>
        <main>Page content</main>
      </AppShell>,
    );
    expect(screen.getByText('My Header')).toBeInTheDocument();
    expect(screen.getByText('Page content')).toBeInTheDocument();
  });

  it('renders sidebar slot when provided', () => {
    render(
      <AppShell header={<div>H</div>} sidebar={<nav>Sidebar nav</nav>}>
        <div>Content</div>
      </AppShell>,
    );
    expect(screen.getByText('Sidebar nav')).toBeInTheDocument();
  });

  it('does not render sidebar aside when not provided', () => {
    render(
      <AppShell header={<div>H</div>}>
        <div>Content</div>
      </AppShell>,
    );
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  });

  it('renders loading overlay when loading=true', () => {
    render(
      <AppShell header={<div>H</div>} loading>
        <div>Content</div>
      </AppShell>,
    );
    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument();
  });

  it('renders custom loading content', () => {
    render(
      <AppShell header={<div>H</div>} loading={<div>Custom spinner</div>}>
        <div>Content</div>
      </AppShell>,
    );
    expect(screen.getByText('Custom spinner')).toBeInTheDocument();
  });

  it('renders apiDegraded slot', () => {
    render(
      <AppShell header={<div>H</div>} apiDegraded={<div>API down</div>}>
        <div>Content</div>
      </AppShell>,
    );
    expect(screen.getByText('API down')).toBeInTheDocument();
  });

  it('does not show loading overlay when loading=false', () => {
    render(
      <AppShell header={<div>H</div>} loading={false}>
        <div>Content</div>
      </AppShell>,
    );
    expect(screen.queryByRole('status', { name: 'Loading' })).not.toBeInTheDocument();
  });

  it('renders commandPalette slot when provided', () => {
    render(
      <AppShell
        header={<div>H</div>}
        commandPalette={<div data-testid="cmd-palette">palette here</div>}
      >
        <div>Content</div>
      </AppShell>,
    );
    expect(screen.getByTestId('cmd-palette')).toBeInTheDocument();
  });

  it('main can shrink below its content (min-w-0) so a long line never widens the page', () => {
    const { container } = render(
      <AppShell header={<div>H</div>}>
        <div>Content</div>
      </AppShell>,
    );
    const main = container.querySelector('main');
    expect(main?.className).toContain('min-w-0');
    expect(main?.className).toContain('flex-1');
  });

  describe('rightPane', () => {
    it('is absent without the slot, and the content is the only column', () => {
      render(<AppShell header={<div>H</div>}><div>Content</div></AppShell>);
      expect(screen.queryByTestId('app-shell-right-pane')).not.toBeInTheDocument();
    });

    it('renders beside the content as a labelled landmark, not a dialog', () => {
      render(
        <AppShell header={<div>H</div>} rightPane={<div>Messages</div>} rightPaneLabel="Messages pane" rightPaneWidth={400}>
          <div>Content</div>
        </AppShell>,
      );
      const pane = screen.getByRole('complementary', { name: 'Messages pane' });
      expect(pane).toHaveTextContent('Messages');
      expect(pane.style.width).toBe('400px');
      expect(screen.getByTestId('app-shell-body')).toContainElement(pane);
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(screen.queryByRole('separator')).not.toBeInTheDocument();
    });

    it('collapses when the slot goes back to null', () => {
      const { rerender } = render(<AppShell header={<div>H</div>} rightPane={<div>Pane</div>}><div>C</div></AppShell>);
      expect(screen.getByTestId('app-shell-right-pane')).toBeInTheDocument();
      rerender(<AppShell header={<div>H</div>} rightPane={null}><div>C</div></AppShell>);
      expect(screen.queryByTestId('app-shell-right-pane')).not.toBeInTheDocument();
    });

    it('resizes from the keyboard within its clamp and reports the width', () => {
      const onWidth = vi.fn();
      render(
        <AppShell header={<div>H</div>} rightPane={<div>Pane</div>} rightPaneResizable rightPaneWidth={300}
          rightPaneMinWidth={280} rightPaneMaxWidth={340} onRightPaneWidthChange={onWidth}>
          <div>C</div>
        </AppShell>,
      );
      const handle = screen.getByRole('separator');
      fireEvent.keyDown(handle, { key: 'ArrowLeft' });
      expect(onWidth).toHaveBeenLastCalledWith(324);
      fireEvent.keyDown(handle, { key: 'ArrowLeft' });
      expect(onWidth).toHaveBeenLastCalledWith(340);
      fireEvent.keyDown(handle, { key: 'Home' });
      expect(onWidth).toHaveBeenLastCalledWith(280);
      expect(screen.getByTestId('app-shell-right-pane').style.width).toBe('280px');
    });

    it('keeps a fixed sidebar offset without forcing the content to full width', () => {
      const { container } = render(
        <AppShell header={<div>H</div>} sidebar={<div>S</div>} rightPane={<div>Pane</div>}><div>C</div></AppShell>,
      );
      const main = container.querySelector('main') as HTMLElement;
      expect(main.style.marginLeft).toBe('260px');
      expect(main.style.width).toBe('');
    });
  });
});
