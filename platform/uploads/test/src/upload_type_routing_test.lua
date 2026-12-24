local test = require("test")
local upload_type = require("upload_type")
local upload_mime = require("upload_mime")

local function define_tests()
    test.describe("declared upload routing", function()
        for _, case in ipairs({
            { "rb", "application/x-ruby", "kickside.uploads:types.text" },
            { "bat", "application/x-msdos-program", "kickside.uploads:types.text" },
            { "ps1", "application/octet-stream", "kickside.uploads:types.text" },
            { "sql", "application/sql", "kickside.uploads:types.text" },
            { "toml", "application/octet-stream", "kickside.uploads:types.text" },
            { "yaml", "application/yaml", "kickside.uploads:types.text" },
            { "yml", "application/octet-stream", "kickside.uploads:types.text" },
            { "dot", "application/msword", "kickside.uploads.documents:types.documents" },
            { "sav", "application/octet-stream", "kickside.uploads.documents:types.documents" },
            { "svg", "image/svg+xml", "kickside.uploads:types.images" },
            { "zip", "application/zip", "kickside.uploads.archive:types.archive" },
            { "bin", "application/octet-stream", "kickside.uploads:types.generic" },
            { "dxf", "image/vnd.dxf", "kickside.uploads:types.generic" },
            { "dwg", "image/vnd.dwg", "kickside.uploads:types.generic" },
            { "png", "image/png", "kickside.uploads:types.images" },
            { "jpg", "image/jpeg", "kickside.uploads:types.images" },
            { "gif", "image/gif", "kickside.uploads:types.images" },
            { "bmp", "image/bmp", "kickside.uploads:types.images" },
            { "webp", "image/webp", "kickside.uploads:types.images" },
            { "tif", "image/tiff", "kickside.uploads:types.images" },
            { "ico", "image/vnd.microsoft.icon", "kickside.uploads:types.images" },
            { "ico", "image/x-icon", "kickside.uploads:types.images" },
        }) do
            test.it("routes " .. case[1] .. " through its declared pipeline", function()
                local entry, err = upload_type.find_by_mime_or_ext(case[2], case[1])
                test.is_nil(err)
                test.not_nil(entry)
                test.eq(entry.id, case[3])
            end)
        end
        test.it("keeps an explicit Graphviz MIME distinct from a Word template", function()
            local entry, err = upload_type.find_by_mime_or_ext("text/vnd.graphviz", "dot")
            test.is_nil(err)
            test.eq(entry.id, "kickside.uploads:types.text")
        end)
        test.it("keeps concrete JSON as text with a table extension or stored table kind", function()
            test.eq(assert(upload_mime.describe("application/json", "data.tsv")).kind, "text")
            local artifact = {kind = "table", mime_type = "application/json", label = "data.json"}
            test.eq(assert(upload_mime.describe("text/plain", "data.txt", artifact)).kind, "text")
        end)
        test.it("describes a plain-text CSV or TSV whose stored artifact is text as an inline table", function()
            for _, filename in ipairs({ "inventory.csv", "inventory.tsv" }) do
                local artifact = {kind = "text", mime_type = "text/plain", label = filename}
                local described = assert(upload_mime.describe("text/plain", filename, artifact))
                test.eq(described.kind, "table")
                test.eq(described.mime_type, "text/plain")
                test.eq(described.text_available, true)
                test.eq(described.inline, true)
                local count = 0; for _ in pairs(described) do count = count + 1 end
                test.eq(count, 4)
                test.eq(artifact.kind, "text")
            end
        end)
        test.it("uses the original's MIME for an original-linked artifact and the artifact's MIME for derived bytes", function()
            local artifact = {kind = "table", mime_type = "text/tab-separated-values", label = "derived.tsv"}
            local derived = assert(upload_mime.describe("application/json", "data.json", artifact))
            test.eq(derived.mime_type, "text/tab-separated-values")
            test.eq(derived.kind, "table")

            artifact.locator = {type = "upload.original"}
            local original = assert(upload_mime.describe("application/json", "data.json", artifact))
            test.eq(original.mime_type, "application/json")
            test.eq(original.kind, "text")
        end)
    end)
end

return { run = test.run_cases(define_tests) }
