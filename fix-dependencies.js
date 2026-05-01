const { withAppBuildGradle } = require('@expo/config-plugins');

module.exports = function fixDependencies(config) {
    return withAppBuildGradle(config, (config) => {
        if (config.modResults.language === 'groovy') {
            const fixBlock = `
android {
    packaging {
        pickFirst 'META-INF/androidx.customview_customview.version'
        pickFirst 'META-INF/androidx.*'
        pickFirst 'META-INF/*'
    }
}
configurations.all {
    exclude group: 'com.android.support', module: 'customview'
    exclude group: 'com.android.support', module: 'support-compat'
    exclude group: 'com.android.support', module: 'support-annotations'
    exclude group: 'com.android.support', module: 'support-core-utils'
    exclude group: 'com.android.support', module: 'animated-vector-drawable'
    exclude group: 'com.android.support', module: 'support-vector-drawable'
    exclude group: 'com.android.support', module: 'versionedparcelable'
}
`;
            if (!config.modResults.contents.includes("pickFirst 'META-INF")) {
                config.modResults.contents = config.modResults.contents + '\n' + fixBlock;
            }
        }
        return config;
    });
};