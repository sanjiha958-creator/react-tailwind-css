import {
  useMediaState,
  Menu,
  Tooltip,
  useMediaRemote,
  type TooltipPlacement
} from '@vidstack/react';
import {
  ChevronDownIcon,
  CheckIcon
} from '@vidstack/react/icons';

export interface SubtitleButtonProps {
  tooltipPlacement: TooltipPlacement;
}

export function SubtitleMenu({ tooltipPlacement }: SubtitleButtonProps) {
  const remote = useMediaRemote();
  const textTracks = useMediaState('textTracks');
  const currentTrack = useMediaState('textTrack');

  const subtitleTracks = textTracks.filter(track => track.kind === 'subtitles');

  return (
    <Menu.Root>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <Menu.Button className="group ring-media-focus relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md outline-none ring-inset hover:bg-white/20 data-[focus]:ring-4">
            <SubtitlesIcon />
          </Menu.Button>
        </Tooltip.Trigger>
        <Tooltip.Content className="animate-out fade-out slide-out-to-bottom-2 data-[visible]:animate-in data-[visible]:fade-in data-[visible]:slide-in-from-bottom-4 z-10 rounded-sm bg-black/90 px-2 py-0.5 text-sm font-medium text-white parent-data-[open]:hidden" placement={tooltipPlacement}>
          Subtitles
        </Tooltip.Content>
      </Tooltip.Root>

      <Menu.Content className="animate-out fade-out slide-out-to-bottom-2 data-[open]:animate-in data-[open]:fade-in data-[open]:slide-in-from-bottom-4 z-20 flex h-[var(--menu-height)] max-h-[400px] min-w-[200px] flex-col rounded-md border border-white/10 bg-black/95 p-2.5 font-sans text-[15px] font-medium outline-none backdrop-blur-sm">
        <div className="flex items-center justify-between pb-2">
          <div className="text-sm font-medium">Subtitles</div>
          <ChevronDownIcon className="h-4 w-4 transition-transform transform group-data-[open]:rotate-180" />
        </div>

        <Menu.RadioGroup value={currentTrack?.id ?? 'off'} className="flex flex-col space-y-1 overflow-y-auto">
          {/* Off option */}
          <Menu.Radio
            value="off"
            className="group relative flex w-full cursor-pointer select-none items-center justify-start rounded-sm p-2.5 outline-none hover:bg-white/10 data-[checked]:bg-white/10"
            onSelect={() => remote.changeTextTrackMode(-1, 'disabled')}
          >
            <CheckIcon className="h-4 w-4 mr-2 hidden group-data-[checked]:block" />
            <div className="flex-1 text-left">Off</div>
          </Menu.Radio>

          {/* Available subtitle tracks */}
          {subtitleTracks.map((track) => (
            <Menu.Radio
              key={track.id}
              value={track.id}
              className="group relative flex w-full cursor-pointer select-none items-center justify-start rounded-sm p-2.5 outline-none hover:bg-white/10 data-[checked]:bg-white/10"
              onSelect={() => {
                const trackIndex = textTracks.findIndex(t => t.id === track.id);
                remote.changeTextTrackMode(trackIndex, 'showing');
              }}
            >
              <CheckIcon className="h-4 w-4 mr-2 hidden group-data-[checked]:block" />
              <div className="flex-1 text-left">{track.label}</div>
              {track.language && (
                <div className="text-sm text-white/60 ml-2">
                  {track.language}
                </div>
              )}
            </Menu.Radio>
          ))}
        </Menu.RadioGroup>
      </Menu.Content>
    </Menu.Root>
  );
}

function SubtitlesIcon() {
  return (
    <svg 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  );
}