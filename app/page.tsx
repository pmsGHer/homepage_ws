 "use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function TrackPlayer({ src, title }: { src: string; title: string }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.75);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
      return;
    }

    audio.pause();
    setIsPlaying(false);
  };

  const handleSeek = (nextTime: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleVolume = (nextVolume: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = nextVolume;
    setVolume(nextVolume);
  };

  return (
    <div className="dark-player" role="group" aria-label={`${title} 오디오 플레이어`}>
      <audio
        ref={audioRef}
        preload="none"
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 0)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime || 0)}
        onEnded={() => setIsPlaying(false)}
      >
        <source src={src} type="audio/wav" />
      </audio>

      <button type="button" className="player-btn" onClick={togglePlay} aria-label={isPlaying ? "일시정지" : "재생"}>
        {isPlaying ? "❚❚" : "▶"}
      </button>

      <div className="volume-wrap" aria-label="볼륨 조절">
        <span>VOL</span>
        <input
          className="volume"
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(event) => handleVolume(Number(event.target.value))}
          aria-label="볼륨"
        />
      </div>

      <div className="timeline-wrap">
        <input
          className="timeline"
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={Math.min(currentTime, duration || 0)}
          onChange={(event) => handleSeek(Number(event.target.value))}
          aria-label="재생 위치"
        />
        <p className="time-label">
          {formatTime(currentTime)} / {formatTime(duration)}
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const characters = [
    {
      name: "몰락한 기사 아르덴",
      title: "재를 걷는 서약자",
      imagePath: "/images/characters/arden.svg",
      description:
        "불이 꺼진 제단을 떠돌며 마지막 서약을 지키는 검사. 무너진 왕국의 죄를 홀로 짊어진 채 침묵 속에서 검을 뽑습니다.",
    },
    {
      name: "심연의 여사제 리스",
      title: "금지된 성가의 계승자",
      imagePath: "/images/characters/lys.svg",
      description:
        "치유와 저주를 동시에 다루는 성직자. 적의 영혼을 낭독해 빛과 어둠을 뒤집는 의식을 펼칩니다.",
    },
    {
      name: "추방자 베일",
      title: "검은 달의 사냥꾼",
      imagePath: "/images/characters/veil.svg",
      description:
        "어둠 속 흔적을 감지하는 추적자. 망자의 그림자를 쫓아 폐허 깊숙한 곳에서 단 한 번의 일격을 노립니다.",
    },
  ];

  const regions = [
    {
      name: "잿빛 성채",
      imagePath: "/images/regions/ashen-citadel.svg",
      description:
        "불타버린 왕좌와 뒤틀린 탑이 이어진 중심 도시. 무너진 회랑마다 과거 전쟁의 잔향이 메아리칩니다.",
    },
    {
      name: "침식의 늪",
      imagePath: "/images/regions/corroded-marsh.svg",
      description:
        "독안개와 침묵이 가득한 심연 지대. 발을 디딜 때마다 잠든 괴수와 잊힌 비석이 모습을 드러냅니다.",
    },
    {
      name: "월식 대성당",
      imagePath: "/images/regions/eclipse-cathedral.svg",
      description:
        "빛을 잃은 스테인드글라스가 늘어진 종말의 성소. 보스 전투가 시작되면 오르간 선율이 전장을 가릅니다.",
    },
  ];

  const tracks = [
    {
      title: "Embers of Oath",
      scene: "타이틀 / 서약의 제단",
      previewPath: "/audio/embers-of-oath.wav",
    },
    {
      title: "Drown in Hollow",
      scene: "침식의 늪 / 중간 보스",
      previewPath: "/audio/drown-in-hollow.wav",
    },
    {
      title: "Crownless Reverie",
      scene: "월식 대성당 / 최종 결전",
      previewPath: "/audio/crownless-reverie.wav",
    },
  ];

  const parallaxStyle = useMemo(
    () => ({
      transform: `translate3d(${pointer.x * 22}px, ${pointer.y * 14}px, 0)`,
    }),
    [pointer.x, pointer.y],
  );

  const fogStyle = useMemo(
    () => ({
      transform: `translate3d(${pointer.x * -14}px, ${pointer.y * -8}px, 0)`,
    }),
    [pointer.x, pointer.y],
  );

  const handleHeroPointerMove = (clientX: number, clientY: number, width: number, height: number) => {
    const x = (clientX / width - 0.5) * 2;
    const y = (clientY / height - 0.5) * 2;
    setPointer({ x, y });
  };

  return (
    <div className="site-shell">
      <header className="top-nav">
        <p className="brand">Eclipsed Path</p>
        <nav>
          <ul>
            <li>
              <a href="#game">게임 소개</a>
            </li>
            <li>
              <a href="#characters">캐릭터</a>
            </li>
            <li>
              <a href="#regions">배경 지역</a>
            </li>
            <li>
              <a href="#music">배경음악</a>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        <section
          className="hero section-panel"
          id="game"
          onMouseMove={(event) =>
            handleHeroPointerMove(
              event.nativeEvent.offsetX,
              event.nativeEvent.offsetY,
              event.currentTarget.clientWidth,
              event.currentTarget.clientHeight,
            )
          }
          onMouseLeave={() => setPointer({ x: 0, y: 0 })}
        >
          <div className="parallax-layer halo" style={parallaxStyle} aria-hidden />
          <div className="parallax-layer mist" style={fogStyle} aria-hidden />
          <p className="overline">THE FLAME HAS WITHERED</p>
          <h1>끝나지 않는 서약이, 어둠의 왕국을 다시 깨운다</h1>
          <p className="hero-copy">
            고대의 불꽃이 꺼진 후, 잿더미 아래 잠든 망자들이 깨어납니다. 플레이어는
            몰락한 왕국의 마지막 서약자가 되어, 심연의 군주와 타락한 기사단을
            넘어 잃어버린 불씨를 되찾아야 합니다.
          </p>
          <div className="hero-tags">
            <span>Action RPG</span>
            <span>Dark Fantasy</span>
            <span>Single Player</span>
          </div>
        </section>

        <section className="section-panel" id="characters">
          <h2>캐릭터 소개</h2>
          <div className="card-grid">
            {characters.map((character) => (
              <article key={character.name} className="lore-card">
                <div className="card-image">
                  <Image
                    src={character.imagePath}
                    alt={`${character.name} 아트워크`}
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                </div>
                <p className="card-eyebrow">{character.title}</p>
                <h3>{character.name}</h3>
                <p>{character.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-panel" id="regions">
          <h2>배경 지역 소개</h2>
          <div className="card-grid">
            {regions.map((region) => (
              <article key={region.name} className="lore-card">
                <div className="card-image">
                  <Image
                    src={region.imagePath}
                    alt={`${region.name} 배경 아트워크`}
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                </div>
                <h3>{region.name}</h3>
                <p>{region.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-panel" id="music">
          <h2>배경음악 소개</h2>
          <div className="track-list">
            {tracks.map((track) => (
              <article key={track.title} className="track-row">
                <div className="track-meta">
                  <h3>{track.title}</h3>
                  <span>{track.scene}</span>
                </div>
                <TrackPlayer src={track.previewPath} title={track.title} />
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
