import { screen } from '@testing-library/react';
import { renderWithTheme } from '../../test/render.js';
import { TrueTimeThemeProvider } from '../../theme/TrueTimeThemeProvider.js';
import { VideoTile } from './VideoTile.js';

describe('VideoTile', () => {
  it('shows initials instead of video without a stream', () => {
    const { container } = renderWithTheme(<VideoTile stream={null} name="Ada Lovelace" />);
    expect(screen.getByText('AL')).toBeInTheDocument();
    expect(container.querySelector('video')).not.toBeVisible();
  });

  it('shows a person icon and no name label when the name is empty', () => {
    const { container } = renderWithTheme(<VideoTile stream={null} name="  " />);
    expect(container.querySelector('[data-avatar-icon]')).toBeInTheDocument();
    expect(container.querySelector('[data-tile-name]')).toBeNull();
  });

  it('shows a custom avatar instead of initials', () => {
    renderWithTheme(<VideoTile stream={null} name="Not connected" avatar={<span>?</span>} />);
    expect(screen.getByText('?')).toBeInTheDocument();
    expect(screen.queryByText('NC')).not.toBeInTheDocument();
  });

  it('renders a media element the caller manages, kept mounted while the camera is off', () => {
    const { container, rerender } = renderWithTheme(
      <VideoTile name="Ada" media={<video data-testid="sdk-video" />} />,
    );
    // Only the caller's element: no second <video> of the tile's own
    expect(container.querySelectorAll('video')).toHaveLength(1);
    expect(screen.getByTestId('sdk-video')).toBeVisible();
    expect(screen.queryByText('AD')).toBeNull();

    rerender(
      <TrueTimeThemeProvider>
        <VideoTile name="Ada" media={<video data-testid="sdk-video" />} videoEnabled={false} />
      </TrueTimeThemeProvider>,
    );
    expect(screen.getByTestId('sdk-video')).toBeInTheDocument();
    expect(screen.getByTestId('sdk-video')).not.toBeVisible();
    expect(screen.getByText('AD')).toBeInTheDocument();
  });

  it('attaches the stream muted and labels the tile', () => {
    const stream = {} as MediaStream;
    const { container } = renderWithTheme(
      <VideoTile stream={stream} name="Ada" audioEnabled={false} />,
    );
    const video = container.querySelector('video')!;
    expect(video.srcObject).toBe(stream);
    expect(video.muted).toBe(true);
    expect(screen.getByRole('group', { name: 'Ada' })).toBeInTheDocument();
    expect(screen.getByLabelText('Microphone off')).toBeInTheDocument();
  });

  it('drops the stream when the camera is off', () => {
    const { container } = renderWithTheme(
      <VideoTile stream={{} as MediaStream} name="Ada" videoEnabled={false} />,
    );
    expect(container.querySelector('video')!.srcObject).toBeNull();
  });

  it('sets the video element id for SDK lookups', () => {
    const { container } = renderWithTheme(
      <VideoTile stream={null} name="Me" videoId="red5pro-publisher" />,
    );
    expect(container.querySelector('video#red5pro-publisher')).toBeInTheDocument();
  });

  it('puts the indicator in the name row, so a long name truncates before it', () => {
    const { container } = renderWithTheme(
      <VideoTile stream={null} name="Ada Lovelace" indicator={<span>bars</span>} />,
    );
    const label = container.querySelector('[data-tile-name]');
    const indicator = container.querySelector('[data-tile-indicator]');
    expect(indicator).toHaveTextContent('bars');
    expect(label?.parentElement).toBe(indicator?.parentElement);
  });

  it('renders hover actions', () => {
    renderWithTheme(<VideoTile stream={null} name="Ada" actions={<button>Add to Room</button>} />);
    expect(screen.getByRole('button', { name: 'Add to Room' })).toBeInTheDocument();
  });

  it('fills the whole tile with the avatar when asked, instead of a circle in the middle', () => {
    const { rerender } = renderWithTheme(<VideoTile stream={null} name="Ada Lovelace" />);
    const circle = () => screen.getByText('AL').parentElement!;
    expect(getComputedStyle(circle()).width).toBe('28%');
    rerender(<VideoTile stream={null} name="Ada Lovelace" avatarFill />);
    expect(getComputedStyle(circle()).width).toBe('100%');
    expect(getComputedStyle(circle()).height).toBe('100%');
  });
});

it('marks a tally: program over preview, announced for screen readers', () => {
  const { rerender } = renderWithTheme(<VideoTile stream={null} name="Ana" tally="preview" />);
  expect(screen.getByText('PVW')).toBeInTheDocument();
  expect(screen.getByText('In the preview')).toBeInTheDocument();
  rerender(
    <TrueTimeThemeProvider>
      <VideoTile stream={null} name="Ana" tally="program" />
    </TrueTimeThemeProvider>,
  );
  expect(screen.getByText('PGM')).toBeInTheDocument();
  expect(screen.getByText('On the program')).toBeInTheDocument();
  rerender(
    <TrueTimeThemeProvider>
      <VideoTile stream={null} name="Ana" />
    </TrueTimeThemeProvider>,
  );
  expect(screen.queryByText('PGM')).toBeNull();
});
