
let audioContext: AudioContext | null = null;
let isInitialized = false;

/**
 * Initializes the AudioContext. Must be called after a user gesture.
 */
const init = () => {
    if (isInitialized || typeof window === 'undefined') return;
    try {
        audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        isInitialized = true;
    } catch (e) {
        console.error("Web Audio API is not supported in this browser.", e);
    }
};

type SoundType = 'start' | 'choice' | 'turnResolve' | 'gameOverWin' | 'gameOverLose';

/**
 * Plays a single synthesized note.
 * @param frequency - The frequency of the note in Hz.
 * @param duration - The duration of the note in seconds.
 * @param delay - The delay before the note plays in seconds.
 */
const playNote = (frequency: number, duration: number, delay: number = 0) => {
    if (!audioContext) return;
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime + delay);

    // Simple envelope to avoid harsh clicks
    gainNode.gain.setValueAtTime(0.001, audioContext.currentTime + delay);
    gainNode.gain.exponentialRampToValueAtTime(0.3, audioContext.currentTime + delay + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + delay + duration);

    oscillator.start(audioContext.currentTime + delay);
    oscillator.stop(audioContext.currentTime + delay + duration);
};

/**
 * Plays a pre-defined sound effect based on its type.
 * @param sound - The type of sound to play.
 */
const play = (sound: SoundType) => {
    if (!audioContext || !isInitialized) return;

    // Browsers may suspend the AudioContext, it needs to be resumed.
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }

    switch (sound) {
        case 'start':
            playNote(440, 0.1, 0); // A4
            playNote(659.25, 0.2, 0.1); // E5
            break;
        case 'choice':
            playNote(880, 0.1); // A5
            break;
        case 'turnResolve':
            playNote(523.25, 0.15, 0); // C5
            playNote(659.25, 0.15, 0.15); // E5
            playNote(783.99, 0.2, 0.3); // G5
            break;
        case 'gameOverWin':
            playNote(523.25, 0.1, 0); // C5
            playNote(659.25, 0.1, 0.1); // E5
            playNote(783.99, 0.1, 0.2); // G5
            playNote(1046.50, 0.3, 0.3); // C6
            break;
        case 'gameOverLose':
            playNote(523.25, 0.2, 0); // C5
            playNote(392.00, 0.2, 0.2); // G4
            playNote(261.63, 0.4, 0.4); // C4
            break;
    }
};

export const soundService = {
    init,
    play,
};
