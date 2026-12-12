# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""Check catalog access against a fresh KickSide instance with the quickstart admin."""
import json
import sys
import unittest
from urllib.request import Request, urlopen
from uuid import uuid4


class Client:
    def __init__(self, base_url):
        self.base_url = base_url
        self.token = None

    def request(self, path, body=None, method=None):
        headers = {"Accept": "application/json"}
        if self.token:
            headers["Authorization"] = f"Bearer {self.token}"
        if body is not None:
            headers["Content-Type"] = "application/json"
        request = Request(
            self.base_url + path,
            data=json.dumps(body).encode() if body is not None else None,
            headers=headers,
            method=method,
        )
        with urlopen(request, timeout=30) as response:
            return json.load(response)

    def login(self, credentials):
        self.token = self.request("/api/public/user/token", credentials)["token"]

    def catalog(self, kind, query=""):
        result = self.request(f"/api/v1/views/{kind}/list{query}")
        if result["success"] is not True or result["count"] != len(result[kind]):
            raise AssertionError(f"Invalid {kind} catalog envelope")
        return {entry["id"]: entry for entry in result[kind]}


class CatalogAccessTest(unittest.TestCase):
    def test_catalogs_follow_user_module_grants(self):
        admin = Client(BASE_URL)
        admin.login({"email": "admin@kickside.local", "password": "kickside-admin"})
        suffix = uuid4().hex[:12]
        knowledge_role = f"catalog-knowledge-{suffix}"
        automation_role = f"catalog-automation-{suffix}"
        for slug, module in ((knowledge_role, "knowledge"), (automation_role, "automation")):
            response = admin.request("/api/v1/security/scopes", {
                "slug": slug,
                "label": slug,
                "policies": [f"kickside.{module}.security:module_access"],
            })
            self.assertTrue(response["success"])

        knowledge = f"kickside.security.scopes:{knowledge_role}"
        automation = f"kickside.security.scopes:{automation_role}"
        credentials = {"email": f"catalog-{suffix}@example.test", "password": uuid4().hex}
        user = admin.request("/api/v1/users", {
            **credentials,
            "full_name": "Catalog Access Test",
            "groups": [knowledge],
        })["user"]["user_id"]
        self.assertEqual(admin.request(f"/api/v1/users/{user}/groups")["groups"], [knowledge])

        caller = Client(BASE_URL)
        caller.login(credentials)
        all_components = admin.catalog("components")
        limited_components = caller.catalog("components")
        all_pages = admin.catalog("pages")
        limited_pages = caller.catalog("pages")
        response = admin.request(
            f"/api/v1/users/{user}/groups", {"groups": [knowledge, automation]}, method="PUT",
        )
        self.assertTrue(response["success"])
        caller.login(credentials)
        expanded_components = caller.catalog("components")
        auto_registered = caller.catalog("components", "?auto_register=true")

        with self.subTest(catalog="components"):
            knowledge_view = "kickside.knowledge:knowledge_view"
            automation_view = "kickside.automation:automations_view"
            admin_view = "kickside.users:users_view"
            shell_view = "app.views:managed_coordinator"
            for component in (knowledge_view, automation_view, admin_view, shell_view):
                self.assertIn(component, all_components.keys())
            self.assertIn(knowledge_view, limited_components.keys())
            self.assertTrue({
                shell_view,
                "kickside.sessions:chat_coordinator_view",
                "kickside.sessions:chat_empty_state_view",
            } <= auto_registered.keys())
            self.assertIn("kickside.widgets:schema_form_view", expanded_components.keys())
            self.assertNotIn(automation_view, limited_components.keys())
            self.assertNotIn(admin_view, limited_components.keys())
            self.assertIn(automation_view, expanded_components.keys())
            self.assertNotIn(admin_view, expanded_components.keys())
            self.assertEqual(
                expanded_components.keys() - limited_components.keys(),
                {key for key in all_components if key.split(":", 1)[0] in {
                    "kickside.automation", "kickside.automation.manual", "kickside.automation.recurring",
                }},
            )

        with self.subTest(catalog="pages"):
            self.assertTrue({"app.views:main", "keeper:main", "keeper.git:main"} <= all_pages.keys())
            self.assertEqual(limited_pages.keys(), {"app.views:main"})
            self.assertEqual(caller.catalog("pages").keys(), {"app.views:main"})


if __name__ == "__main__":
    BASE_URL = sys.argv.pop(1).rstrip("/")
    unittest.main()
