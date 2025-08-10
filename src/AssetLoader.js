class AssetLoader {
    constructor() {
        this.assets = {};
        this.assetCount = 0;
        this.loadedAssetCount = 0;
    }

    loadAsset(name, url) {
        this.assetCount++;
        // For now, we just simulate loading
        setTimeout(() => {
            this.assets[name] = `loaded:${url}`;
            this.loadedAssetCount++;
            console.log(`Loaded asset: ${name}`);
        }, 100);
    }

    isDone() {
        return this.assetCount === this.loadedAssetCount;
    }

    getAsset(name) {
        return this.assets[name];
    }
}

export default AssetLoader;
