# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""Start profiles are declared once and shipped with the published application."""
from pathlib import Path
import unittest

import yaml

APP = Path(__file__).resolve().parents[1]
CONFIG = yaml.safe_load((APP / '.wippy.yaml').read_text())
MANIFEST = yaml.safe_load((APP / 'wippy.yaml').read_text())


class ProfileTests(unittest.TestCase):
    def test_base_streams_the_log_to_the_event_bus(self):
        self.assertIs(CONFIG['logmanager']['stream_to_events'], True)

    def test_silent_profile_turns_event_streaming_off_and_nothing_else(self):
        silent = CONFIG['profiles']['silent']
        self.assertEqual(silent, {'logmanager': {'stream_to_events': False}})

    def test_every_profile_is_published_with_the_application(self):
        published = set(MANIFEST['publish']['profiles']['include'])
        declared = set(CONFIG['profiles']) - {'workspace'}
        self.assertEqual(published, declared)

    def test_published_runtime_sections_carry_the_logmanager(self):
        self.assertIn('logmanager', MANIFEST['publish']['runtime']['sections'])

    def test_local_public_url_defaults_empty_and_server_profiles_stay_untouched(self):
        self.assertEqual(CONFIG['vars']['local_port'], 8085)
        self.assertEqual(CONFIG['vars']['local_public_api_url'], '')
        for name in ('quickstart', 'local'):
            override = CONFIG['profiles'][name]['override']
            self.assertIn('${local_port}', override['app:gateway:addr'])
            self.assertEqual(override['app.env:defaults:values.PUBLIC_API_URL'], '${local_public_api_url}')
        for name in ('postgres', 'postgres_large', 'postgres_enterprise'):
            override = CONFIG['profiles'][name]['override']
            self.assertNotIn('app:gateway:addr', override)
            self.assertNotIn('app.env:defaults:values.PUBLIC_API_URL', override)


if __name__ == '__main__':
    unittest.main()
