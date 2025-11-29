import { useMediaState, useMediaRemote } from '@vidstack/react';
import { PlayIcon, PauseIcon, SeekForward10Icon, SeekBackward10Icon } from '@vidstack/react/icons';

export function CenterControls() {
  const isPaused = useMediaState('paused');
  const currentTime = useMediaState('currentTime');
  const remote = useMediaRemote();

  const handlePlayPause = () => {
    if (isPaused) {
      remote.play();
    } else {
      remote.pause();
    }
  };

  const handleSeekForward = () => {
    remote.seek(currentTime + 10);
  };

  const handleSeekBackward = () => {
    remote.seek(currentTime - 10);
  };

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="flex items-center space-x-8 pointer-events-auto">
        <button
          className="p-3"
          onClick={handleSeekBackward}
        >
          <SeekBackward10Icon className="w-12 h-12 text-white" />
        </button>

        <button
          className="p-3"
          onClick={handlePlayPause}
        >
          {isPaused ? (
            <PlayIcon className="w-16 h-16 text-white" />
          ) : (
            <PauseIcon className="w-16 h-16 text-white" />
          )}
        </button>

        <button
          className="p-3"
          onClick={handleSeekForward}
        >
          <SeekForward10Icon className="w-12 h-12 text-white" />
        </button>
      </div>
    </div>
  );
}