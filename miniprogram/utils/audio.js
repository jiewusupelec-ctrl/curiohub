/*
 * Copyright (C) 2026 Lenovo
 * All Rights Reserved.
 * Lenovo Confidential Restricted.
 */

const REMOTE_BASE_URL = "https://jiewusupelec-ctrl.github.io/curiohub";

class KidsKnowledgeAudioService {
  constructor() {
    this.innerAudio = null;
    this.playlist = [];
    this.currentIndex = 0;
    this.voice = "female";
    this.playing = false;
    this.paused = false;
    this.clipCurrentTime = 0;
    this.clipDuration = 0;
    this.currentSrc = "";
    this.listeners = new Set();
    this._initManager();
  }

  _initManager() {
    if (typeof wx !== "undefined" && typeof wx.createInnerAudioContext === "function") {
      this.innerAudio = wx.createInnerAudioContext();
      this.innerAudio.obeyMuteSwitch = false;
    }

    if (!this.innerAudio) return;
    this._bindAudioEvents();
  }

  _resetInnerContext() {
    if (typeof wx === "undefined" || typeof wx.createInnerAudioContext !== "function") return;
    try {
      if (this.innerAudio && typeof this.innerAudio.destroy === "function") {
        this.innerAudio.destroy();
      }
    } catch (_) {}
    this.innerAudio = wx.createInnerAudioContext();
    this.innerAudio.obeyMuteSwitch = false;
    this._bindAudioEvents();
  }

  _bindAudioEvents() {
    if (!this.innerAudio) return;

    if (typeof this.innerAudio.onPlay === "function") {
      this.innerAudio.onPlay(() => {
        this.playing = true;
        this.paused = false;
        this._emit("statechange", { event: "play" });
      });
    }

    if (typeof this.innerAudio.onPause === "function") {
      this.innerAudio.onPause(() => {
        this.playing = false;
        this.paused = true;
        this._emit("statechange", { event: "pause" });
      });
    }

    if (typeof this.innerAudio.onStop === "function") {
      this.innerAudio.onStop(() => {
        this.playing = false;
        this.paused = false;
        this.clipCurrentTime = 0;
        this._emit("statechange", { event: "stop" });
      });
    }

    if (typeof this.innerAudio.onEnded === "function") {
      this.innerAudio.onEnded(() => {
        this.next(true);
      });
    }

    if (typeof this.innerAudio.onTimeUpdate === "function") {
      this.innerAudio.onTimeUpdate(() => {
        this.clipCurrentTime = Number(this.innerAudio.currentTime) || 0;
        this.clipDuration = Number(this.innerAudio.duration) || this.getCurrentStoryDuration();
        this._emit("timeupdate", {
          clipCurrentTime: this.clipCurrentTime,
          clipDuration: this.clipDuration,
          totalElapsed: this.getTotalElapsedSeconds(),
          totalDuration: this.getTotalPlaylistSeconds()
        });
      });
    }

    if (typeof this.innerAudio.onError === "function") {
      this.innerAudio.onError((err) => {
        this.playing = false;
        this.paused = false;
        this._emit("error", { error: err, failedStory: this.getCurrentStory(), failedIndex: this.currentIndex });
      });
    }
  }

  subscribe(callback) {
    if (typeof callback === "function") {
      this.listeners.add(callback);
    }
    return () => {
      this.listeners.delete(callback);
    };
  }

  _emit(type, payload = {}) {
    const snapshot = this.getSnapshot();
    this.listeners.forEach((cb) => {
      try {
        cb(type, { ...snapshot, ...payload });
      } catch (e) {
        console.error("[AudioService] listener error:", e);
      }
    });
  }

  resolveClipUrl(story, voice = this.voice) {
    if (!story || !story.id) return "";
    const raw = story.audio && story.audio[voice] ? story.audio[voice] : "";
    if (/^https?:\/\//i.test(raw)) {
      return raw;
    }
    if (raw.startsWith("./")) {
      return `${REMOTE_BASE_URL}/${raw.slice(2)}`;
    }
    if (raw.startsWith("/")) {
      return `${REMOTE_BASE_URL}${raw}`;
    }
    return `${REMOTE_BASE_URL}/audio/clips/${voice}/${encodeURIComponent(story.id)}.mp3`;
  }

  getStoryDuration(story) {
    return Number(story && story.durationSec) || 75;
  }

  getCurrentStory() {
    return this.playlist[this.currentIndex] || null;
  }

  getCurrentStoryDuration() {
    return this.getStoryDuration(this.getCurrentStory());
  }

  getElapsedBeforeCurrent() {
    let sum = 0;
    for (let i = 0; i < this.currentIndex; i += 1) {
      sum += this.getStoryDuration(this.playlist[i]);
    }
    return sum;
  }

  getTotalPlaylistSeconds() {
    return this.playlist.reduce((sum, story) => sum + this.getStoryDuration(story), 0);
  }

  getTotalElapsedSeconds() {
    const before = this.getElapsedBeforeCurrent();
    const currentMax = this.getCurrentStoryDuration();
    const current = Math.min(currentMax, Math.max(0, this.clipCurrentTime || 0));
    return Math.min(this.getTotalPlaylistSeconds(), before + current);
  }

  setPlaylist(playlist, autoplay = false) {
    this.playlist = Array.isArray(playlist) ? playlist : [];
    this.currentIndex = 0;
    this.clipCurrentTime = 0;
    this.clipDuration = this.getCurrentStoryDuration();
    if (!autoplay) {
      this.stopSilent();
      this._emit("playlistchange");
    } else {
      this.playTrack(0, true);
    }
  }

  stopSilent() {
    this.playing = false;
    this.paused = false;
    this.clipCurrentTime = 0;
    this.currentSrc = "";
    if (this.innerAudio && typeof this.innerAudio.stop === "function") {
      try {
        this.innerAudio.stop();
      } catch (_) {
        // Ignore stop errors when idle
      }
    }
  }

  playTrack(index = this.currentIndex, autoplay = true, startOffsetSec = 0) {
    if (!this.playlist.length) return;
    const boundedIndex = Math.max(0, Math.min(this.playlist.length - 1, Number(index) || 0));
    this.currentIndex = boundedIndex;
    const story = this.playlist[this.currentIndex];
    if (!story) return;

    this.clipCurrentTime = Math.max(0, Number(startOffsetSec) || 0);
    this.clipDuration = this.getStoryDuration(story);
    const url = this.resolveClipUrl(story, this.voice);

    if (!autoplay) {
      this.playing = false;
      this.paused = false;
      this._emit("trackchange", { story, index: this.currentIndex });
      return;
    }

    if (!this.innerAudio) {
      this._initManager();
    }
    if (!this.innerAudio) return;

    try {
      this.innerAudio.stop();
    } catch (_) {}

    if (startOffsetSec > 0 && "startTime" in this.innerAudio) {
      this.innerAudio.startTime = Math.floor(startOffsetSec);
    } else if ("startTime" in this.innerAudio) {
      this.innerAudio.startTime = 0;
    }
    this.currentSrc = url;
    this.innerAudio.src = url;
    if (typeof this.innerAudio.play === "function") {
      try {
        this.innerAudio.play();
      } catch (_) {}
    }
    this.playing = true;
    this.paused = false;
    this._emit("trackchange", { story, index: this.currentIndex });
  }

  togglePlay() {
    if (!this.playlist.length) return;
    if (this.playing) {
      this.pause();
    } else if (this.paused && this.currentSrc) {
      this.resume();
    } else {
      this.playTrack(this.currentIndex, true, this.clipCurrentTime);
    }
  }

  pause() {
    if (!this.innerAudio) return;
    try {
      this.innerAudio.pause();
      this.playing = false;
      this.paused = true;
      this._emit("statechange", { event: "pause" });
    } catch (e) {
      console.error("[AudioService] pause error:", e);
    }
  }

  resume() {
    if (!this.innerAudio) return;
    const story = this.getCurrentStory();
    const expectedUrl = this.resolveClipUrl(story, this.voice);
    if (!this.currentSrc || this.currentSrc !== expectedUrl) {
      this.playTrack(this.currentIndex, true, this.clipCurrentTime);
      return;
    }
    try {
      this.innerAudio.play();
      this.playing = true;
      this.paused = false;
      this._emit("statechange", { event: "play" });
    } catch (e) {
      this.playTrack(this.currentIndex, true, this.clipCurrentTime);
    }
  }

  next(autoplay = true) {
    if (!this.playlist.length) return;
    if (this.currentIndex >= this.playlist.length - 1) {
      this.playing = false;
      this.paused = false;
      this.clipCurrentTime = this.getCurrentStoryDuration();
      this._emit("ended", { completed: true });
      return;
    }
    this.playTrack(this.currentIndex + 1, autoplay, 0);
  }

  prev(autoplay = true) {
    if (!this.playlist.length) return;
    if (this.clipCurrentTime > 5) {
      this.seekWithinCurrent(0);
      return;
    }
    const prevIdx = Math.max(0, this.currentIndex - 1);
    this.playTrack(prevIdx, autoplay, 0);
  }

  setVoice(voice) {
    if (voice !== "female" && voice !== "male") return;
    if (this.voice === voice) return;
    const wasPlaying = this.playing;
    const offset = this.clipCurrentTime;
    this.voice = voice;
    if (wasPlaying) {
      this.playTrack(this.currentIndex, true, offset);
    } else {
      this.currentSrc = "";
      this._emit("voicechange", { voice });
    }
  }

  seekWithinCurrent(seconds) {
    const story = this.getCurrentStory();
    if (!story) return;
    const maxSec = this.getStoryDuration(story);
    const target = Math.max(0, Math.min(maxSec - 1, Number(seconds) || 0));
    this.clipCurrentTime = target;
    if (this.innerAudio && this.currentSrc && typeof this.innerAudio.seek === "function") {
      try {
        this.innerAudio.seek(target);
      } catch (_) {
        // Ignore seek error when paused
      }
    }
    this._emit("timeupdate", {
      clipCurrentTime: this.clipCurrentTime,
      clipDuration: maxSec,
      totalElapsed: this.getTotalElapsedSeconds(),
      totalDuration: this.getTotalPlaylistSeconds()
    });
  }

  seekTotalSeconds(targetTotalSeconds) {
    if (!this.playlist.length) return;
    const total = this.getTotalPlaylistSeconds();
    const clamped = Math.max(0, Math.min(total - 1, Number(targetTotalSeconds) || 0));
    let acc = 0;
    for (let i = 0; i < this.playlist.length; i += 1) {
      const dur = this.getStoryDuration(this.playlist[i]);
      if (clamped < acc + dur || i === this.playlist.length - 1) {
        const offset = Math.max(0, clamped - acc);
        if (i === this.currentIndex && this.currentSrc) {
          this.seekWithinCurrent(offset);
        } else {
          this.playTrack(i, this.playing, offset);
        }
        return;
      }
      acc += dur;
    }
  }

  getSnapshot() {
    return {
      playlist: this.playlist,
      currentIndex: this.currentIndex,
      currentStory: this.getCurrentStory(),
      voice: this.voice,
      playing: this.playing,
      paused: this.paused,
      clipCurrentTime: this.clipCurrentTime,
      clipDuration: this.getCurrentStoryDuration(),
      totalElapsed: this.getTotalElapsedSeconds(),
      totalDuration: this.getTotalPlaylistSeconds()
    };
  }
}

const audioService = new KidsKnowledgeAudioService();

module.exports = {
  audioService,
  KidsKnowledgeAudioService
};
