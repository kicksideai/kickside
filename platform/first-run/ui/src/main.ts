// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { createApp } from 'vue'
import '@fontsource-variable/inter'
import '@fontsource-variable/outfit'
import './styles/setup.css'
import App from './App.vue'
import { readConfig } from './config.ts'
import { loadIcons } from './icons.ts'

const root = document.getElementById('setup-app')
if (root) {
  void loadIcons()
  createApp(App, { config: readConfig(root) }).mount(root)
}
