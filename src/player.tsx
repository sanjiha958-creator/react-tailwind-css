import '@vidstack/react/player/styles/base.css';

import { useEffect, useRef, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';

import {
  isHLSProvider,
  MediaPlayer,
  MediaProvider,
  Track,
  AirPlayButton,
  GoogleCastButton,
  type MediaPlayerInstance,
  type MediaProviderAdapter,
} from '@vidstack/react';

import { VideoLayout } from './components/layouts/video-layout';

type PlayerParams = {
  id?: string;
  season?: string;
  episode?: string;
};

export function Player() {
  const player = useRef<MediaPlayerInstance>(null);
  const [source, setSource] = useState<string>('');
  const [subtitles, setSubtitles] = useState<Array<any>>([]);
  const [title, setTitle] = useState<string>('');

  // Get URL parameters
  const location = useLocation();
  const isTV = location.pathname.includes('/tv/');
  const params: PlayerParams = useParams();

  // Cache busting function
  const addCacheBuster = (url: string) => {
    const timestamp = new Date().getTime();
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}_=${timestamp}`;
  };

  useEffect(() => {
    if (!params.id) return;

    const { id, season, episode } = params;

    const loadMediaData = async () => {
      if (isTV && season && episode) {
        // TV episode with cache busting
        const videoSource = addCacheBuster(
          `https://cdn.infod.shop/${id}/${id}-${season}-${episode}/${id}-${season}-${episode}.m3u8`
        );
        
        setSource(videoSource);
        setSubtitles([
          {
            src: addCacheBuster(`https://sub.infod.shop/${id}/${id}-${season}-${episode}/en.vtt`),
            label: 'English',
            language: 'en-US',
            kind: 'subtitles',
            default: true,
          },
          {
            src: addCacheBuster(`https://sub.infod.shop/${id}/${id}-${season}-${episode}/es.vtt`),
            label: 'Spanish',
            language: 'es-ES',
            kind: 'subtitles',
          },
          {
            src: addCacheBuster(`https://sub.infod.shop/${id}/${id}-${season}-${episode}/fr.vtt`),
            label: 'French',
            language: 'fr-FR',
            kind: 'subtitles',
          },
          {
            src: addCacheBuster(`https://sub.infod.shop/${id}/${id}-${season}-${episode}/de.vtt`),
            label: 'German',
            language: 'de-DE',
            kind: 'subtitles',
          }
        ]);
        setTitle(`TV Show ${id} - S${season}E${episode}`);
      } else {
        // Movie with cache busting
        const videoSource = addCacheBuster(`https://cdn.infod.shop/${id}/playlist.m3u8`);
        
        setSource(videoSource);
        setSubtitles([
          {
            src: addCacheBuster(`https://sub.infod.shop/${id}/en.vtt`),
            label: 'English',
            language: 'en-US',
            kind: 'subtitles',
            default: true,
          },
          {
            src: addCacheBuster(`https://sub.infod.shop/${id}/es.vtt`),
            label: 'Spanish',
            language: 'es-ES',
            kind: 'subtitles',
          },
          {
            src: addCacheBuster(`https://sub.infod.shop/${id}/fr.vtt`),
            label: 'French',
            language: 'fr-FR',
            kind: 'subtitles',
          },
          {
            src: addCacheBuster(`https://sub.infod.shop/${id}/de.vtt`),
            label: 'German',
            language: 'de-DE',
            kind: 'subtitles',
          },
          {
            src: addCacheBuster(`https://sub.infod.shop/${id}/it.vtt`),
            label: 'Italian',
            language: 'it-IT',
            kind: 'subtitles',
          },
          {
            src: addCacheBuster(`https://sub.infod.shop/${id}/pt.vtt`),
            label: 'Portuguese',
            language: 'pt-PT',
            kind: 'subtitles',
          }
        ]);
        setTitle(`Movie ${id}`);
      }
    };

    loadMediaData();
  }, [params, isTV]);

  function onProviderChange(provider: MediaProviderAdapter | null) {
    if (isHLSProvider(provider)) {
      provider.config = {};
    }
  }

  // Set player reference globally for menu access
  useEffect(() => {
    if (player.current) {
      // Store the player instance directly
      (window as any).player = player.current;
    }
    
    return () => {
      (window as any).player = null;
    };
  }, []);

  if (!source) {
    return (
      <div className="w-full aspect-video bg-slate-900 rounded-md flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  return (
    <MediaPlayer
      className="w-full aspect-video bg-slate-900 text-white font-sans overflow-hidden rounded-md ring-media-focus data-[focus]:ring-4"
      title={title}
      src={source}
      crossOrigin
      playsInline
      onProviderChange={onProviderChange}
      ref={player}
      // Additional cache prevention
      key={source} // This forces re-render when source changes
    >
      <MediaProvider>
        {subtitles.map((track) => (
          <Track key={track.src} {...track} />
        ))}
      </MediaProvider>

      {/* Add AirPlayButton and Google Cast support */}
      <AirPlayButton />
      <GoogleCastButton />

      <VideoLayout />
    </MediaPlayer>
  );
}