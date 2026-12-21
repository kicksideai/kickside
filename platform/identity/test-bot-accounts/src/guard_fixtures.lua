return {
    refuse_false = function(): boolean return false end,
    empty_nil = function(): any? return nil end,
    malformed_table = function(): { [string]: any } return {} end,
}
