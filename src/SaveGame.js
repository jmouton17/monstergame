const SAVE_KEY = 'creatureRpgSaveData';

class SaveGame {
    static save(data) {
        try {
            localStorage.setItem(SAVE_KEY, JSON.stringify(data));
            console.log('Game saved!');
            return true;
        } catch (e) {
            console.error('Error saving game:', e);
            return false;
        }
    }

    static load() {
        try {
            const data = localStorage.getItem(SAVE_KEY);
            if (data) {
                console.log('Save data found!');
                return JSON.parse(data);
            }
            return null;
        } catch (e) {
            console.error('Error loading game:', e);
            return null;
        }
    }

    static hasSaveData() {
        return !!localStorage.getItem(SAVE_KEY);
    }
}

export default SaveGame;
