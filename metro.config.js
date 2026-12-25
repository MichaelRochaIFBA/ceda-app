// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Garante que o watcher do Metro observe estritamente a raiz do projeto CEDA
// evitando varredura de pastas pai ou metadados de nuvem (OneDrive)
config.watchFolders = [path.resolve(__dirname)];

module.exports = config;
