local ingest = require("ingest_upload")
local function handler(args: any): any
    local result, err
    if type(args.delivery) == "table" then
        result, err = ingest.ingest_delivery(args.kb_id, {uuid = args.upload_id}, args.delivery)
    else
        result, err = ingest.ingest(args.kb_id, args.upload_id, args.file or {})
    end
    return { result = result, error = tostring(err), invalid = errors.is(err, errors.INVALID) }
end
return { handler = handler }
