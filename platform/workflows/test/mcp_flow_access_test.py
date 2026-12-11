# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""Exercise trait activation over HTTP on a local app with Workflows installed."""

import argparse
import json
import os
from time import time
from urllib.request import Request, urlopen

TRAIT = "kickside.workflows:flow_access_trait"


def request(base, path, payload=None, headers=None, method="POST"):
    body = None if payload is None else json.dumps(payload).encode()
    with urlopen(
        Request(base + path, body, {"Content-Type": "application/json", **(headers or {})}, method=method),
        timeout=20,
    ) as response:
        if response.status == 204:
            return None, response.headers
        return json.load(response), response.headers


def check(base):
    login, _ = request(base, "/api/public/user/token", {
        "email": os.environ["MCP_TEST_EMAIL"], "password": os.environ["MCP_TEST_PASSWORD"],
    })
    admin_headers = {"Authorization": "Bearer " + login["token"]}
    issued, _ = request(base, "/api/v1/keeper/mcp/tokens", {
        "label": "workflow-access regression",
        "access_mode": "traits",
        "scopes": ["mcp.introspect", "state.read"],
        "trait_filter": {"include_ids": [TRAIT]},
        "default_active": [],
        "expires_at": int(time()) + 300,
    }, admin_headers)
    credential = issued["token"]
    assert "mcp.root" not in credential["scopes"]
    headers = {"Authorization": "Bearer " + credential["token"]}

    def rpc(method, params):
        return request(base, "/keeper-mcp/", {
            "jsonrpc": "2.0", "id": 1, "method": method, "params": params,
        }, headers)

    try:
        init, response_headers = rpc("initialize", {"protocolVersion": "2025-03-26", "capabilities": {},
                                                    "clientInfo": {"name": "workflow-access-test", "version": "1"}})
        assert "result" in init, init
        headers["Mcp-Session-Id"] = response_headers["Mcp-Session-Id"]
        activated, _ = rpc("tools/call", {"name": "use_trait", "arguments": {"ids": [TRAIT]}})
        assert "error" not in activated and not activated["result"].get("isError"), activated
        result = json.loads(activated["result"]["content"][0]["text"])
        assert result["active_traits"] == [TRAIT], result

        listed, _ = rpc("tools/list", {})
        assert "error" not in listed, listed
        names = {tool["name"] for tool in listed["result"]["tools"]}
        assert "WorkflowsRead" in names, names
        read, _ = rpc("tools/call", {
            "name": "WorkflowsRead", "arguments": {"action": "list", "published": True},
        })
        assert "error" not in read and not read["result"].get("isError"), read
        result = json.loads(read["result"]["content"][0]["text"])
        assert result["success"] is True and "workflows" in result, result
        print("PASS: scoped credential activated the trait and read published workflows")
    finally:
        if "Mcp-Session-Id" in headers:
            request(base, "/keeper-mcp/", headers=headers, method="DELETE")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("base", help="Base URL of the local instance")
    check(parser.parse_args().base.rstrip("/"))
