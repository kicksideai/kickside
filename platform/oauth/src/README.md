# kickside/oauth

OAuth 2.0 connection management with PKCE support, encrypted token storage, and
background refresh. Exposes the `kickside.oauth:connector` and
`kickside.oauth:oauth_connection` contracts that provider plugins bind to.

## Features

- OAuth 2.0 authorization flows
- PKCE support for public clients
- Token refresh handling
- Connection management

The connection's `get_access_token()` refreshes an expired access token through
its provider connector. After an API 401, a provider calls
`get_access_token({ rejected_access_token = token })` and retries the API request
once. A newer stored token satisfies this request without another refresh.
Scheduled refresh runs at 75% of the token lifetime through the same executor.

A connection has one refresh at a time, scheduled or on demand. Other callers wait
for it and read the token it stored; a temporary failure or a rejected grant is the
answer for all of them. When the refreshing process ends early, a waiting caller
takes over. The owner is a cluster-wide process name, so several nodes on one
database need the runtime's clustering, as the Jobs pool does.

`invalid_grant` and the OpenID Connect codes that need the person
(`interaction_required`, `login_required`, `consent_required`,
`account_selection_required`) set `needs_reauth`; public component metadata retains
`reauth_reason`, and `get_status()` includes that reason in its description.
Network failures and temporary HTTP failures retain the connection and refresh
credentials. Authorization and successful refresh clear the previous reason.

The shared authorization URL builder includes the provider's
`oauth_extra_auth_params` with percent encoding. Google declares
`access_type=offline` and `prompt=consent` to request a refresh token at consent.
Extra parameters cannot replace the generated state, PKCE or core grant fields.

## Provider token protocols

The base connector accepts `oauth_token_auth_method` (`client_secret_post`, the default; `client_secret_basic`; or `none`) and `oauth_token_body_encoding` (`form`, the default; or `json`). Both authorization-code exchange and refresh use the same setting. Basic credentials are excluded from the body. Token requests have a 15-second timeout and a 1 MiB response limit.

`oauth_token_fields` lists fields of the token answer a provider needs later, such as an instance address. They are stored encrypted with the connection, renewed when a refresh answer carries them, and read through the provider configuration. Every other field is dropped.

`oauth_callback_params` lists extra query parameter names on the OAuth callback redirect a provider needs later, such as QuickBooks Online's `realmId`. Only declared names are captured, only after state validation and token exchange succeed, and reserved OAuth protocol or secret-like names (`code`, `state`, `error`, `error_description`, `error_uri`, `iss`, `session_state`, `provider`, `access_token`, `refresh_token`, `id_token`, `client_secret`, `token`) are rejected. Duplicate non-reserved query parameters and excess parameter counts are rejected. Values must be non-empty strings up to 512 bytes with no control characters. Captured values are stored encrypted in `provider_specific`, read through the provider configuration (`kickside.oauth.runtime:connection:get_config`), preserved across token refreshes, and updated on re-authorization. If a name is declared in both `oauth_token_fields` and `oauth_callback_params`, the token response field takes precedence and is never overwritten by callback query parameters. Every undeclared query parameter is dropped.

`oauth_idle_lifetime_seconds` states after how many seconds an unused connection ends at the provider. The connection is then refreshed at 75% of that time, also when its access token has no expiry. Without it nothing is scheduled beyond the token's own expiry.

An endpoint may contain `{tenant}`; the value comes from `oauth_tenant_setting` (`namespace:key`) or `oauth_tenant_env`. Without a usable value the flow answers with the reason and sends nothing.

`oauth_error_texts` maps a provider's own error codes to the sentence a person reads. An answer without a declared code keeps the standard text. At a connection that needs a reconnect the person reads the declared text, else a plain sentence for `invalid_grant`, for the codes that ask for the person and for a missing refresh token; the provider's own answer goes to the log.

`oauth_scope_separator` defaults to a space; Linear uses a comma. PKCE remains configured with `oauth_use_pkce` and `oauth_pkce_method: S256`. Existing connector IDs and default request formats remain compatible.
