// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";

const appRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../../../../");

const appManifest = readFileSync(
	join(appRoot, "src/app/_index.yaml"),
	"utf8",
);
const loginManifest = readFileSync(
	join(appRoot, "src/app/login/_index.yaml"),
	"utf8",
);
const dependencies = readFileSync(
	join(appRoot, "src/app/deps/_index.yaml"),
	"utf8",
);
const loginPage = readFileSync(
	join(appRoot, "src/app/login/login.jet"),
	"utf8",
);
const seoHandler = readFileSync(
	join(appRoot, "src/app/seo/serve.lua"),
	"utf8",
);

describe("login route contract", () => {
	it("serves the login page through a dedicated non-API router", () => {
		const webRouter = parse(appManifest).entries.find(
			(entry: { name: string }) => entry.name === "web",
		);
		const endpoint = parse(loginManifest).entries.find(
			(entry: { name: string }) => entry.name === "endpoint",
		);

		expect(webRouter).toMatchObject({ kind: "http.router", meta: { server: "gateway" } });
		expect(webRouter).not.toHaveProperty("prefix");
		expect(endpoint).toMatchObject({
			kind: "http.endpoint",
			meta: { router: "app:web" },
			method: "GET",
			path: "/login",
		});
		expect(parse(loginManifest).entries).not.toEqual(expect.arrayContaining([
			expect.objectContaining({ meta: expect.objectContaining({ router: "app:api.public" }) }),
		]));
	});

	it("uses the root login URL for redirects and links", () => {
		const facade = parse(dependencies).entries.find(
			(entry: { component?: string }) => entry.component === "wippy/facade",
		);
		expect(facade.parameters).toContainEqual({ name: "login_path", value: "/login" });
		expect(facade.parameters).toContainEqual({ name: "login_redirect_param", value: "next" });
		expect(loginPage).toContain('encodeURIComponent("/login")');
		expect(seoHandler).toContain("[Sign in](/login)");

		expect(`${dependencies}\n${loginPage}\n${seoHandler}`).not.toContain(
			"/api/public/login",
		);
	});
});
