local thread_ingest = require("thread_ingest")
local base = require("thread_ingest_base")

local function handle(args)
    args = args or {}
    if args.fence_probe then
        local exec, exec_err = base.current_executor()
        if exec_err or not exec then return nil, exec_err end
        return base.call_threads(exec, "append_event", {
            thread_id = args.kb_id,
            expect = args.expect_fence and {subject = "knowledge.upload-publication", version = 0} or nil,
            event = {
                type = args.tombstone and "kickside.knowledge.events:content.deleted"
                    or "kickside.knowledge.events:content.upserted",
                role = "system",
                subject = args.tombstone and "knowledge.upload-publication" or nil,
                body = {kb_id = args.kb_id, metadata = {}, source_ref = {kind = "upload", origin_id = args.key}},
                external = {external_source = "test.upload-fence", external_id = args.key, external_version = "1"},
            },
        })
    end
    if args.check_delivery then
        return thread_ingest.check_delivery(args.kb_id,args.external_id,args.delivery_key,args.content,args.sink_write)
    end
    return thread_ingest.append_content(args.kb_id, {
        content = args.content or "hello from agent",
        content_type = "text/plain",
        title = args.title or "Agent write",
        metadata = {
            source = "thread_ingest_identity_test",
        },
        source_ref = args.source_ref,
        external_id = args.external_id,
        external_version = args.external_version,
    }, nil, args.expected_head)
end

return { handle = handle }
