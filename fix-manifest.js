const { withAndroidManifest } = require('@expo/config-plugins');

module.exports = function fixManifest(config) {
    return withAndroidManifest(config, async (config) => {
        const androidManifest = config.modResults.manifest;
        const app = androidManifest.application[0];

        androidManifest.$['xmlns:tools'] = 'http://schemas.android.com/tools';

        const existingReplace = app.$['tools:replace'] || '';
        if (!existingReplace.includes('android:appComponentFactory')) {
            app.$['tools:replace'] = existingReplace
                ? `${existingReplace},android:appComponentFactory`
                : 'android:appComponentFactory';
        }

        app.$['android:appComponentFactory'] = 'androidx.core.app.CoreComponentFactory';

        return config;
    });
};