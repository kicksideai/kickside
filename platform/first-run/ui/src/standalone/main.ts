// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { createApp } from 'vue'
import '../styles/standalone.css'
import StandaloneApp from './StandaloneApp.vue'
import { readConfig } from '../config.ts'
import { loadIcons } from '../icons.ts'

const root = document.getElementById('setup-app')
if (root) {
  void loadIcons()
  createApp(StandaloneApp, { config: readConfig(root) }).mount(root)
}
