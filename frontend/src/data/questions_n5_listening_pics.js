import rawData from './n5_listening_pics.json';

const AUDIO_BASE_URL = process.env.REACT_APP_AUDIO_URL || "/assets/audio/n5_listening_pics/";

export const n5_listening_pics = rawData.map(item => ({
    ...item,
    audio: AUDIO_BASE_URL + item.id + ".mp3"
}));
