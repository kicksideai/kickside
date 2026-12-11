// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The setup wizard as a workspace page. Vue, Iconify and the host proxy come
// from the workspace host; the page registers the icon set it uses.
import { createApp } from 'vue'
import '@fontsource-variable/inter'
import '@fontsource-variable/outfit'
import '../styles/setup.css'
import WizardApp from './WizardApp.vue'
import { loadIcons } from '../icons.ts'

const root = document.getElementById('setup-app')
if (root) {
  void loadIcons()
  createApp(WizardApp).mount(root)
}
