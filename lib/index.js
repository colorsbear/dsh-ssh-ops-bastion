import { createRequire as __dshCreateRequire } from 'node:module'; const require = __dshCreateRequire(import.meta.url);
import {
  DB_QUERY_TIMEOUT_MAX_MS,
  createConnectionDiagnostic,
  external_exports,
  featureSettingsSchema,
  profileSaveRequestSchema
} from "./chunks/chunk-6FAKCXJV.js";
import "./chunks/chunk-DUTPM34T.js";

// src/terminal-output.js
function createTerminalOutput(initial = "", maxBytes = 1024 * 1024) {
  let text = "";
  let end = 0;
  const limit = Number.isFinite(maxBytes) ? Math.max(0, maxBytes) : 1024 * 1024;
  const journal = {
    append(chunk) {
      end += chunk.length;
      const bytes = Buffer.from(text + chunk, "utf8");
      let start = Math.max(0, bytes.length - limit);
      while (start < bytes.length && (bytes[start] & 192) === 128) start++;
      text = bytes.subarray(start).toString("utf8");
    },
    read(after) {
      const start = end - text.length;
      let from = Number.isSafeInteger(after) ? Math.min(end, Math.max(start, after)) : start;
      const code = text.charCodeAt(from - start);
      if (code >= 56320 && code <= 57343) from++;
      return { data: text.slice(from - start), startOffset: from, offset: end };
    },
    readWindow(after, maxBytes2) {
      const start = end - text.length;
      const limit2 = Number.isSafeInteger(maxBytes2) ? Math.max(1, maxBytes2) : 24 * 1024;
      let from = Number.isSafeInteger(after) ? Math.min(end, Math.max(start, after)) : start;
      const wasClamped = Number.isSafeInteger(after) && after < start;
      const code = text.charCodeAt(from - start);
      if (code >= 56320 && code <= 57343) from++;
      let available = text.slice(from - start);
      let bytes = Buffer.from(available, "utf8");
      if (bytes.length > limit2) {
        if (after === void 0) {
          bytes = bytes.subarray(bytes.length - limit2);
          while (bytes.length > 0 && (bytes[0] & 192) === 128) bytes = bytes.subarray(1);
          available = bytes.toString("utf8");
          from = end - available.length;
        } else {
          bytes = bytes.subarray(0, limit2);
          while (bytes.length > 0 && (bytes[bytes.length - 1] & 192) === 128) bytes = bytes.subarray(0, bytes.length - 1);
          available = bytes.toString("utf8");
        }
      }
      const nextOffset = from + available.length;
      return { data: available, historyStart: start, historyEnd: end, offset: from, nextOffset, wasClamped, hasMore: nextOffset < end };
    }
  };
  journal.append(initial);
  return journal;
}
var STREAM_CHUNK_BYTES = 48 * 1024;
function* streamChunks(text, startOffset, maxBytes = STREAM_CHUNK_BYTES) {
  const limit = Number.isSafeInteger(maxBytes) ? Math.max(4, maxBytes) : STREAM_CHUNK_BYTES;
  let start = 0;
  let end = 0;
  let bytes = 0;
  for (const character of text) {
    const point = character.codePointAt(0);
    const width = point <= 127 ? 1 : point <= 2047 ? 2 : point <= 65535 ? 3 : 4;
    if (bytes + width > limit) {
      yield { data: text.slice(start, end), startOffset: startOffset + start, offset: startOffset + end };
      start = end;
      bytes = 0;
    }
    end += character.length;
    bytes += width;
  }
  if (end > start) {
    yield { data: text.slice(start), startOffset: startOffset + start, offset: startOffset + end };
  }
}

// src/i18n/messages.en.js
var en = {
  "\u65E0\u6CD5\u4FDD\u5B58\u6B64\u5BF9\u8BDD\u7684 SSH \u76EE\u6807\u3002": "Could not save this conversation\u2019s SSH target.",
  "\u5207\u6362\u5230\u539F\u670D\u52A1\u5668\u540E\u53EF\u7EED\u4F20": "Select the original server to resume",
  "\u5168\u90E8": "All",
  "\u914D\u7F6E\u4E0E\u51ED\u636E": "Configuration and credentials",
  "\u8DF3\u677F\u94FE": "Jump chain",
  "\u7F51\u7EDC\u8FDE\u63A5": "Network connection",
  "\u4E3B\u673A\u6307\u7EB9": "Host key",
  "SSH \u63E1\u624B": "SSH handshake",
  "\u8EAB\u4EFD\u8BA4\u8BC1": "Authentication",
  "\u7EC8\u7AEF\u901A\u9053": "Terminal channel",
  "SFTP \u901A\u9053": "SFTP channel",
  "\u901A\u8FC7": "Passed",
  "\u672A\u6267\u884C": "Not run",
  "\u9996\u6B21\u89C1\u5230\uFF0C\u672A\u4FDD\u5B58\u6307\u7EB9": "First seen, host key not saved",
  "SSH \u8FDE\u63A5\u8BCA\u65AD": "SSH connection diagnostics",
  "\u5DF2\u590D\u5236\u8BCA\u65AD\u7ED3\u679C": "Diagnostics copied",
  "\u65E0\u6CD5\u8BBF\u95EE\u526A\u8D34\u677F\uFF0C\u53EF\u9009\u62E9\u4E0B\u65B9\u6587\u672C\u590D\u5236\u3002": "Clipboard unavailable. Select and copy the report below.",
  "\u65E0\u6CD5\u8FD0\u884C\u8FDE\u63A5\u8BCA\u65AD\uFF0C\u8BF7\u786E\u8BA4\u5BBF\u4E3B\u5DF2\u52A0\u8F7D\u65B0\u7248\u63D2\u4EF6\u3002": "Unable to run diagnostics. Check that the host has loaded the updated plugin.",
  "\u6B63\u5728\u6D4B\u8BD5 SSH \u8FDE\u63A5\u2026": "Testing the SSH connection\u2026",
  "\u8BCA\u65AD\u7ED3\u679C": "Diagnostics report",
  "\u590D\u5236\u8BCA\u65AD\u7ED3\u679C": "Copy diagnostics",
  "\u6D4B\u8BD5\u8FDE\u63A5": "Test connection",
  "\u6B64\u5BF9\u8BDD\u5DF2\u56FA\u5B9A SSH \u76EE\u6807\u3002\u8BF7\u5728 SSH \u7EC8\u7AEF\u66F4\u6362\u6216\u53D6\u6D88\u56FA\u5B9A\u3002": "This conversation has a pinned SSH target. Change or unpin it in the SSH terminal.",
  "\u6B64\u5BF9\u8BDD\u56FA\u5B9A\u7684 SSH \u76EE\u6807\u5DF2\u79BB\u7EBF\u3002\u8BF7\u5728 SSH \u7EC8\u7AEF\u91CD\u65B0\u9009\u62E9\u3002": "The pinned SSH target is offline. Select a target in the SSH terminal.",
  "\u8BF7\u5148\u5728 SSH \u7EC8\u7AEF\u53D6\u6D88\u6B64\u5BF9\u8BDD\u7684\u76EE\u6807\u56FA\u5B9A\uFF0C\u518D\u5EFA\u7ACB\u5176\u4ED6\u8FDE\u63A5\u3002": "Unpin this conversation's target in the SSH terminal before opening another connection.",
  "\u6B64\u5BF9\u8BDD\u7684 Agent \u76EE\u6807\uFF1A${pinnedConnection.name || pinnedConnection.host}": "Agent target for this conversation: ${pinnedConnection.name || pinnedConnection.host}",
  "\u5C06\u5F53\u524D\u670D\u52A1\u5668\u56FA\u5B9A\u5230\u5BF9\u8BDD": "Pin current server to conversation",
  "\u7BA1\u7406\u5BF9\u8BDD\u56FA\u5B9A\u76EE\u6807": "Manage pinned SSH target",
  "\u53D6\u6D88\u56FA\u5B9A\u76EE\u6807": "Unpin target",
  "\u56FA\u5B9A\u540E\uFF0C\u672C\u5BF9\u8BDD\u4E2D\u7684 Agent \u4F1A\u7EE7\u7EED\u4F7F\u7528\u8FD9\u53F0\u670D\u52A1\u5668\uFF0C\u5373\u4F7F\u4F60\u5207\u6362\u7EC8\u7AEF\u6807\u7B7E\u3002": "The agent in this conversation keeps using this server when you switch terminal tabs.",
  "\u8FDE\u63A5\u670D\u52A1\u5668\u540E\u5373\u53EF\u56FA\u5B9A\u3002": "Connect to a server to pin it.",
  "\u4F20\u8F93": "Transfer",
  "\u4F20\u8F93\u65B9\u5411": "Transfer direction",
  "\u6E05\u9664\u6D4F\u89C8\u5668\u5DF2\u7ED3\u675F\u4EFB\u52A1": "Clear finished browser transfers",
  "\u4E0B\u8F7D\u7EED\u4F20": "Resumable download",
  "\u8FDE\u63A5\u539F\u670D\u52A1\u5668\u540E\u53EF\u7EE7\u7EED\u6B64\u4E0A\u4F20": "Reconnect to the original server to resume this upload",
  "\u5220\u9664\u6B64\u4E0A\u4F20\u7684\u8FDC\u7AEF\u6B8B\u7559\u6587\u4EF6\uFF1F": "Remove this upload's remote partial file?",
  "\u6682\u65E0\u4F20\u8F93\u4EFB\u52A1": "No transfers",
  "SSH \u8D44\u6E90\u8BBE\u7F6E": "SSH resource settings",
  "\u529F\u80FD\u5F00\u5173": "Features",
  "\u5BF9\u8BDD\u4E2D\u7684 AI \u5DE5\u5177": "AI tools in chat",
  "\u6570\u636E\u5E93\u5DE5\u5177": "Database tools",
  "\u7AEF\u53E3\u8F6C\u53D1\u5DE5\u5177": "Port forwarding tools",
  "\u4F1A\u8BDD\u65E5\u5FD7\u5DE5\u5177": "Session log tools",
  "\u5DE5\u5177\u8BBE\u7F6E\u5DF2\u4FDD\u5B58\uFF0C\u91CD\u542F DSH \u540E\u751F\u6548\u3002": "Tool settings saved. Restart DSH to apply them.",
  "\u4FEE\u6539 AI \u5DE5\u5177\u5F00\u5173\u540E\u9700\u91CD\u542F DSH\u3002": "Changes to AI tool availability require a DSH restart.",
  "\u6570\u636E\u5E93\u5DE5\u5177\u5DF2\u7531 DSH_SSH_OPS_REGISTER_DB_TOOLS \u73AF\u5883\u53D8\u91CF\u5173\u95ED\u3002": "Database tools are disabled by the DSH_SSH_OPS_REGISTER_DB_TOOLS environment variable.",
  "SSH \u9762\u677F\u5185\u7684\u53EF\u9009\u6807\u7B7E": "Optional tabs in the SSH panel",
  "\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u529F\u80FD\u5F00\u5173\uFF0C\u8BF7\u786E\u8BA4\u5BBF\u4E3B\u63D2\u4EF6\u5DF2\u91CD\u65B0\u52A0\u8F7D\u3002": "Could not load feature settings. Check that DSH has reloaded the plugin.",
  "\u63A7\u5236\u9762\u677F\u5185\u663E\u793A\u7684\u5B50\u6807\u7B7E\u3002\u7EC8\u7AEF\u59CB\u7EC8\u53EF\u7528\uFF0C\u4FDD\u5B58\u540E\u7ACB\u5373\u751F\u6548\u3002": "Choose which tabs appear inside the panel. The terminal is always available. Changes apply immediately.",
  "\u8FD8\u6CA1\u6709\u5171\u4EAB\u51ED\u636E\u3002": "No shared credentials yet.",
  "\u5141\u8BB8 AI \u6309\u540D\u79F0\u8FDE\u63A5\u5DF2\u4FDD\u5B58\u7684\u670D\u52A1\u5668\u3002": "Allow AI to connect to saved servers by name.",
  "AI \u8FDE\u4E0A\u670D\u52A1\u5668\u540E\u6253\u5F00\u53F3\u4FA7\u7EC8\u7AEF": "Open the right-side terminal after AI connects",
  "\u5173\u95ED\u540E\uFF0C\u53F3\u4FA7\u4E0D\u4F1A\u81EA\u52A8\u6253\u5F00\u3002AI \u4ECD\u53EF\u8FDE\u63A5\uFF0C\u4F60\u53EF\u4EE5\u4ECE\u4F1A\u8BDD\u9876\u90E8\u624B\u52A8\u6253\u5F00\u300CSSH \u7EC8\u7AEF\u300D\u3002": "When off, the sidebar stays as it is. AI can still connect, and you can open SSH Terminal from the conversation header.",
  "\u5DF2\u4FDD\u5B58\u7684\u670D\u52A1\u5668": "Saved servers",
  "\u7BA1\u7406\u5206\u7EC4": "Manage groups",
  "\u5206\u7EC4\u540D\u79F0": "Group name",
  "\u4E0A\u4F20\u6587\u4EF6\u8DEF\u5F84\u65E0\u6548": "Invalid upload path",
  "\u65E0\u6CD5\u5408\u5E76\u76EE\u5F55\uFF1A${next} \u5DF2\u5B58\u5728\u4E14\u4E0D\u662F\u666E\u901A\u76EE\u5F55": "Cannot merge folder: ${next} exists and is not a regular directory",
  "\u4E0A\u4F20\u76EE\u5F55\u5E76\u5408\u5E76\u5DF2\u6709\u76EE\u5F55": "Upload a folder and merge matching directories",
  "\u4E0A\u4F20\u76EE\u5F55": "Upload folder",
  "\u4E0A\u4F20\u9047\u5230\u540C\u540D\u9879": "Upload name conflict",
  "\u5BF9\u5269\u4F59\u540C\u540D\u9879\u5E94\u7528\u6B64\u9009\u62E9": "Apply this choice to remaining conflicts",
  "\u8DF3\u8FC7": "Skip",
  "\u4FDD\u7559\u4E24\u4EFD": "Keep both",
  "\u8986\u76D6": "Overwrite",
  "\u53D6\u6D88\u4E0A\u4F20": "Cancel upload",
  "\u5DF2\u8DF3\u8FC7 ${task.skipped} \u4E2A\u6587\u4EF6": "Skipped ${task.skipped} files",
  "\u547D\u4EE4\uFF0C\u4F8B\u5982\uFF1Asystemctl status {{service}}": "Command, e.g. systemctl status {{service}}",
  "\u53C2\u6570\u5360\u4F4D\u7B26\u5FC5\u987B\u653E\u5728\u5F15\u53F7\u5916\uFF0C\u547D\u4EE4\u548C\u53C2\u6570\u4E0D\u80FD\u5305\u542B\u63A7\u5236\u5B57\u7B26\u3002": "Keep placeholders outside quotes. Control characters are not allowed in commands or arguments.",
  "\u547D\u4EE4\u9884\u89C8": "Command preview",
  "\u586B\u5165\u7EC8\u7AEF": "Insert into terminal",
  "\u5907\u4EFD\u4E0D\u5305\u542B\u6570\u636E\u5E93\u8FDE\u63A5\u3001\u5168\u5C40 AI \u7B56\u7565\u6216\u672C\u673A\u5DE5\u4F5C\u533A\u7ED1\u5B9A\u3002": "Backups do not include database connections, global AI policy, or local workspace bindings.",
  "\u5BFC\u51FA\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u670D\u52A1\u5668\u8D44\u6E90\u548C\u51ED\u636E\u5E93\u3002": "Export failed; check server resources and the credential store.",
  "\u5BFC\u5165\u5931\u8D25\u4E14\u672A\u80FD\u5B8C\u5168\u56DE\u6EDA\uFF0C\u8BF7\u68C0\u67E5\u670D\u52A1\u5668\u8D44\u6E90\u548C\u51ED\u636E\u3002": "Import failed and rollback was incomplete; inspect the server resources and credentials.",
  "\u5907\u4EFD\u4E2D\u7684\u4E3B\u673A\u6307\u7EB9\u4E0E\u5DF2\u6709\u4FE1\u4EFB\u8BB0\u5F55\u51B2\u7A81\uFF0C\u672A\u5BFC\u5165\u4EFB\u4F55\u670D\u52A1\u5668\u3002": "A host fingerprint in the backup conflicts with an existing trust record; no servers were imported.",
  "\u5BFC\u5165\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u5907\u4EFD\u6587\u4EF6\u548C\u53E3\u4EE4\uFF1B\u73B0\u6709\u670D\u52A1\u5668\u672A\u88AB\u8986\u76D6\u3002": "Import failed; check the backup file and passphrase. Existing servers were not overwritten.",
  "\u5907\u4EFD\u53E3\u4EE4\u81F3\u5C11\u9700\u8981 12 \u4E2A\u5B57\u7B26\u3002": "The backup passphrase must be at least 12 characters.",
  "\u4E24\u6B21\u8F93\u5165\u7684\u5907\u4EFD\u53E3\u4EE4\u4E0D\u4E00\u81F4\u3002": "The passphrases do not match.",
  "\u8BF7\u9009\u62E9\u52A0\u5BC6\u5907\u4EFD\u6587\u4EF6\u3002": "Select an encrypted backup file.",
  "\u5907\u4EFD\u6587\u4EF6\u8D85\u8FC7 64 MB\u3002": "The backup file exceeds 64 MB.",
  "\u52A0\u5BC6\u5907\u4EFD\u5DF2\u751F\u6210\uFF0C\u8BF7\u59A5\u5584\u4FDD\u5B58\u6587\u4EF6\u548C\u53E3\u4EE4\u3002": "The encrypted backup is ready. Keep the file and passphrase safe.",
  "\u5DF2\u5BFC\u5165 ${result.profiles} \u53F0\u670D\u52A1\u5668\u3001${result.groups} \u4E2A\u5206\u7EC4\u548C ${result.credentials} \u4E2A\u5171\u4EAB\u51ED\u636E\u3002": "Imported ${result.profiles} servers, ${result.groups} groups, and ${result.credentials} shared credentials.",
  "\u5907\u4EFD\u64CD\u4F5C\u5931\u8D25\u3002": "Backup operation failed.",
  "\u5BFC\u51FA\u670D\u52A1\u5668": "Export servers",
  "\u4ECE SSH \u914D\u7F6E\u5BFC\u5165": "Import from SSH config",
  "\u8BFB\u53D6 DSH \u5BBF\u4E3B\u7684 ~/.ssh/config\u3002\u5BFC\u5165\u540E\u8BF7\u5728\u670D\u52A1\u5668\u8BBE\u7F6E\u4E2D\u8865\u586B\u5BC6\u7801\u6216\u79C1\u94A5\u3002": "Reads ~/.ssh/config on the DSH host. After importing, add the password or private key in the server settings.",
  "\u6CA1\u6709\u627E\u5230\u53EF\u5217\u51FA\u7684 SSH \u4E3B\u673A\u3002": "No SSH hosts found.",
  "\u5DF2\u5B58\u5728": "Already exists",
  "\u914D\u7F6E\u6682\u4E0D\u652F\u6301": "Unsupported configuration",
  "\u5DF2\u5BFC\u5165 ${result.created} \u53F0\u670D\u52A1\u5668\u3002": "Imported ${result.created} servers.",
  "\u4EE5\u4E0B\u670D\u52A1\u5668\u672A\u5BFC\u5165\uFF0C\u8BF7\u68C0\u67E5\u8DF3\u677F\u673A\u662F\u5426\u5DF2\u4FDD\u5B58\u6216\u4E00\u5E76\u9009\u4E2D\u3002": "These servers were not imported. Check that their jump hosts are saved or selected.",
  "SSH \u914D\u7F6E\u6B63\u5728\u5BFC\u5165\u3002": "An SSH config import is already running.",
  "SSH \u914D\u7F6E\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u5BFC\u5165\u9884\u89C8\u3002": "SSH config changed. Reopen the import preview.",
  "\u65E0\u6CD5\u8BFB\u53D6\u6216\u5BFC\u5165 SSH \u914D\u7F6E\u3002\u8BF7\u68C0\u67E5\u6587\u4EF6\u6743\u9650\u3001\u5927\u5C0F\u4EE5\u53CA\u662F\u5426\u5305\u542B\u6682\u4E0D\u652F\u6301\u7684 Match \u6216 Include \u89C4\u5219\u3002": "Could not read or import SSH config. Check file permissions, size, and unsupported Match or Include rules.",
  "\u9700\u8865\u586B\u79C1\u94A5": "Private key required",
  "\u9700\u8865\u586B\u5BC6\u7801": "Password required",
  "\u7F3A\u5C11\u53EF\u7528\u8DF3\u677F\uFF1A": "Unavailable jump hosts:",
  "\u5907\u4EFD\u5305\u542B ${preview.profiles} \u53F0\u670D\u52A1\u5668\u3001${preview.groups} \u4E2A\u5206\u7EC4\u548C ${preview.credentials} \u4E2A\u5171\u4EAB\u51ED\u636E\u3002": "The backup contains ${preview.profiles} servers, ${preview.groups} groups and ${preview.credentials} shared credentials.",
  "\u4EE5\u4E0B\u670D\u52A1\u5668\u53EF\u80FD\u91CD\u590D\uFF0C\u786E\u8BA4\u540E\u4ECD\u4F1A\u65B0\u589E\uFF1A": "These servers may be duplicates. Confirming will still add them:",
  "\u786E\u8BA4\u5BFC\u5165": "Confirm import",
  "\u9884\u89C8\u5907\u4EFD": "Preview backup",
  "\u641C\u7D22\u670D\u52A1\u5668": "Search servers",
  "\u6309\u540D\u79F0\u3001\u5730\u5740\u6216\u5206\u7EC4\u641C\u7D22\u670D\u52A1\u5668": "Search by server name, address or group",
  "\u6CA1\u6709\u5339\u914D\u7684\u670D\u52A1\u5668\u3002": "No matching servers.",
  "\u65E0\u6CD5\u9884\u89C8\u5907\u4EFD\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6\u3001\u53E3\u4EE4\u548C\u4E3B\u673A\u6307\u7EB9\u3002": "Could not preview the backup. Check the file, passphrase and host fingerprints.",
  "SSH \u5728\u6536\u5230\u547D\u4EE4\u7ED3\u679C\u524D\u65AD\u5F00\u3002\u6267\u884C\u7ED3\u679C\u672A\u77E5\uFF0C\u8BF7\u68C0\u67E5\u8FDC\u7AEF\u72B6\u6001\u540E\u518D\u51B3\u5B9A\u662F\u5426\u91CD\u8BD5\u3002": "SSH disconnected before the command result arrived. The outcome is unknown. Check the remote state before retrying.",
  "\u8DF3\u677F\u94FE\u5B58\u5728\u5FAA\u73AF": "Jump chain contains a cycle",
  "\u8DF3\u677F\u94FE\u5305\u542B\u91CD\u590D\u670D\u52A1\u5668": "Jump chain repeats a server",
  "\u4FDD\u5B58\u670D\u52A1\u5668\u5931\u8D25": "Could not save server",
  "\u5BFC\u5165\u4F1A\u65B0\u589E\u670D\u52A1\u5668\u548C\u51ED\u636E\uFF0C\u76F8\u540C\u540D\u79F0\u7684\u5206\u7EC4\u4F1A\u590D\u7528\uFF0C\u4E0D\u4F1A\u8986\u76D6\u73B0\u6709\u670D\u52A1\u5668\u3002\u53EF\u9009\u62E9\u8DF3\u8FC7\u91CD\u590D\u670D\u52A1\u5668\uFF1B\u4E3B\u673A\u6307\u7EB9\u51B2\u7A81\u65F6\u4F1A\u62D2\u7EDD\u5BFC\u5165\u3002": "Import adds servers and credentials, reuses groups with the same name, and does not overwrite existing servers. You can skip duplicate servers. Conflicting host fingerprints prevent import.",
  "\u4EE5\u4E0B\u670D\u52A1\u5668\u53EF\u80FD\u91CD\u590D\uFF1A": "Possible duplicate servers:",
  "\u8DF3\u8FC7\u91CD\u590D\u670D\u52A1\u5668": "Skip duplicate servers",
  "\u5DF2\u8DF3\u8FC7 ${importResult.skipped} \u53F0\u91CD\u590D\u670D\u52A1\u5668\u3002": "Skipped ${importResult.skipped} duplicate servers.",
  "\u4EE5\u4E0B\u8DF3\u677F\u65E0\u6CD5\u786E\u8BA4\u4E0E\u73B0\u6709\u8BB0\u5F55\u7B49\u540C\uFF0C\u5DF2\u4FDD\u7559\u5907\u4EFD\u4E2D\u7684\u7248\u672C\uFF1A": "Imported the backup versions of these jump hosts because the existing records could not be confirmed as equivalent:",
  "\u4FDD\u5B58\u540E\uFF0CAI \u53EF\u5728\u4F7F\u7528\u81EA\u5B9A\u4E49\u653E\u884C\u7B56\u7565\u7684\u8FDE\u63A5\u4E0A\u76F4\u63A5\u6267\u884C\u65B0\u589E\u7684\u7CBE\u786E\u547D\u4EE4\u3002\u7EE7\u7EED\u5417\uFF1F": "Saving lets AI run the new exact commands directly on connections using Custom release. Continue?",
  "\u653E\u884C\u52FE\u9009\u7684\u7C7B\u522B\u53CA\u7CBE\u786E\u5339\u914D\u7684\u547D\u4EE4": "Allow selected categories and exact command matches",
  "\u7CBE\u786E\u653E\u884C\u547D\u4EE4": "Exact commands to allow",
  "\u6BCF\u884C\u4E00\u6761\u5B8C\u6574\u547D\u4EE4\uFF0C\u6700\u591A 32 \u6761\u3002\u547D\u4EE4\u548C\u53C2\u6570\u987B\u5B8C\u5168\u5339\u914D\u3002\u89C4\u5219\u4F5C\u7528\u4E8E\u6240\u6709\u91C7\u7528\u300C\u81EA\u5B9A\u4E49\u653E\u884C\u300D\u7684\u8FDE\u63A5\u3002": "Enter one complete command per line, up to 32. The command and its arguments must match exactly. Rules apply to all connections using Custom release.",
  "\u4FDD\u5B58\u7CBE\u786E\u89C4\u5219": "Save exact rules",
  "\u7CBE\u786E\u653E\u884C\u89C4\u5219\u53EA\u63A5\u53D7\u5355\u6761\u5B57\u9762\u547D\u4EE4\uFF0C\u4E0D\u80FD\u5305\u542B\u5F15\u53F7\u3001\u7BA1\u9053\u3001\u91CD\u5B9A\u5411\u6216\u53D8\u91CF\u3002": "Exact rules accept a single literal command with no quotes, pipes, redirects or variables.",
  "SSH \u8FDE\u63A5\u4E2D\u65AD\uFF0C\u539F\u7EC8\u7AEF\u5DF2\u7ED3\u675F\u3002\u8BF7\u6253\u5F00\u65B0\u7EC8\u7AEF\u3002": "The SSH connection dropped and the terminal ended. Open a new terminal.",
  "\u7EC8\u7AEF\u901A\u9053\u5173\u95ED\uFF0C\u8FDC\u7AEF\u672A\u8FD4\u56DE\u9000\u51FA\u72B6\u6001\u3002": "The terminal channel closed without a remote exit status.",
  "\u7EC8\u7AEF\u5DF2\u5173\u95ED\u3002": "The terminal was closed.",
  "\u8FDC\u7AEF\u7EC8\u7AEF\u88AB\u4FE1\u53F7\u7EC8\u6B62\u3002": "A signal terminated the remote terminal.",
  "\u8FDC\u7AEF\u7EC8\u7AEF\u5DF2\u9000\u51FA\uFF08\u9000\u51FA\u7801 ${exit.code}\uFF09\u3002": "The remote terminal exited with code ${exit.code}.",
  "\u5C06\u5141\u8BB8 AI \u76F4\u63A5\u6267\u884C\u81EA\u5B9A\u4E49\u653E\u884C\u6E05\u5355\u4E2D\u7684 ${allowCount} \u7C7B\u547D\u4EE4\uFF0C\u4EE5\u53CA\u8BBE\u7F6E\u4E2D\u7CBE\u786E\u5339\u914D\u7684\u547D\u4EE4\u3002": "AI can directly run commands in the ${allowCount} selected categories and exact command matches from Settings.",
  "\u5BFC\u5165\u670D\u52A1\u5668": "Import servers",
  "\u5907\u4EFD\u5305\u542B\u670D\u52A1\u5668\u914D\u7F6E\u3001\u5206\u7EC4\u3001\u5171\u4EAB\u51ED\u636E\u3001\u5BC6\u7801\u3001\u79C1\u94A5\u548C\u5DF2\u4FE1\u4EFB\u7684\u4E3B\u673A\u6307\u7EB9\u3002\u6587\u4EF6\u4F7F\u7528\u53E3\u4EE4\u52A0\u5BC6\uFF1B\u5FD8\u8BB0\u53E3\u4EE4\u5C06\u65E0\u6CD5\u6062\u590D\u3002": "The backup includes server settings, groups, shared credentials, passwords, private keys, and trusted host fingerprints. The file is encrypted; it cannot be restored without the passphrase.",
  "\u5BFC\u5165\u4F1A\u65B0\u589E\u670D\u52A1\u5668\u548C\u51ED\u636E\uFF0C\u76F8\u540C\u540D\u79F0\u7684\u5206\u7EC4\u4F1A\u590D\u7528\uFF0C\u4E0D\u4F1A\u8986\u76D6\u73B0\u6709\u670D\u52A1\u5668\u3002\u91CD\u590D\u5BFC\u5165\u4F1A\u4EA7\u751F\u91CD\u590D\u670D\u52A1\u5668\uFF1B\u4E3B\u673A\u6307\u7EB9\u51B2\u7A81\u65F6\u4F1A\u62D2\u7EDD\u5BFC\u5165\u3002": "Import adds servers and credentials and reuses groups with the same name without replacing existing servers. Repeated imports create duplicates; conflicting host fingerprints are rejected.",
  "\u52A0\u5BC6\u5907\u4EFD\u6587\u4EF6": "Encrypted backup file",
  "\u5907\u4EFD\u53E3\u4EE4": "Backup passphrase",
  "\u518D\u6B21\u8F93\u5165\u53E3\u4EE4": "Confirm passphrase",
  "\u5904\u7406\u4E2D\u2026": "Processing\u2026",
  "\u5BFC\u51FA": "Export",
  "\u5BFC\u5165": "Import",
  "\u5BFC\u5165\u914D\u8272\u5907\u4EFD": "Import color scheme backup",
  "\u5DF2\u5BFC\u5165\u914D\u8272\u65B9\u6848\u3002": "Color scheme imported.",
  "\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684\u914D\u8272\u65B9\u6848\u5907\u4EFD\u3002": "Import failed: the file is not a valid color scheme backup.",
  "\u5BFC\u5165\u5C06\u8986\u76D6${name}\u7684\u914D\u8272\u548C\u80CC\u666F\uFF0C\u7EE7\u7EED\u5417\uFF1F": "Import will replace the colors and background for ${name}. Continue?",
  "\u66F4\u65B0\u6307\u5F15": "Update guidance",
  "\u63D2\u4EF6\u66F4\u65B0": "Plugin update",
  "\u5F53\u524D\u7248\u672C\uFF1Av${PLUGIN_VERSION}": "Current version: v${PLUGIN_VERSION}",
  "\u6B63\u5728\u8BFB\u53D6\u5B89\u88C5\u65B9\u5F0F\u2026": "Checking installation source\u2026",
  "\u5F53\u524D\u4E3A\u672C\u5730\u94FE\u63A5\u5B89\u88C5\uFF0C\u8BF7\u5728\u6E90\u7801\u76EE\u5F55\u66F4\u65B0\u3002\u63D2\u4EF6\u4E0D\u4F1A\u81EA\u52A8\u66FF\u6362\u6B64\u94FE\u63A5\u3002": "This is a local link. Update it in the source directory; the plugin will not replace the link.",
  "\u5F53\u524D\u901A\u8FC7 Git \u5B89\u88C5\uFF0C\u8BF7\u6309\u539F\u5B89\u88C5\u65B9\u5F0F\u66F4\u65B0\uFF1B\u66F4\u65B0\u524D\u8BF7\u786E\u8BA4\u6765\u6E90\u548C\u672C\u5730\u4FEE\u6539\u3002": "This is a Git installation. Update it using its original source after checking for local changes.",
  "\u8BF7\u6253\u5F00 DSH \u5DE6\u4FA7\u7684\u63D2\u4EF6\u7BA1\u7406\u9875\u9762\uFF0C\u627E\u5230 dsh-ssh-ops \u5E76\u68C0\u67E5\u53EF\u7528\u66F4\u65B0\u3002": "Open Plugins in the DSH sidebar, find dsh-ssh-ops, and check for updates.",
  "\u65E0\u6CD5\u786E\u8BA4\u5B89\u88C5\u6765\u6E90\uFF1B\u8BF7\u5148\u5728\u63D2\u4EF6\u7BA1\u7406\u9875\u9762\u786E\u8BA4\uFF0C\u907F\u514D\u8986\u76D6\u672C\u5730\u94FE\u63A5\u3002": "The installation source could not be determined. Check it in Plugins before updating to avoid replacing a local link.",
  "\u66F4\u65B0\u53EF\u80FD\u4E2D\u65AD SSH \u8FDE\u63A5\u548C\u6B63\u5728\u8FDB\u884C\u7684\u4F20\u8F93\uFF0C\u8BF7\u5148\u5B8C\u6210\u5F53\u524D\u64CD\u4F5C\u3002": "Updating may interrupt SSH connections and transfers. Finish current work first.",
  "\u6253\u5F00\u63D2\u4EF6\u7BA1\u7406": "Open Plugins",
  "\u65E7\u7248 DSH \u5982\u679C\u6CA1\u6709\u66F4\u65B0\u529F\u80FD\uFF0C\u8BF7\u53C2\u8003\u5B89\u88C5\u8BF4\u660E\u624B\u52A8\u66F4\u65B0\u3002": "If your DSH version does not offer updates, follow the installation guide to update manually.",
  "\u67E5\u770B\u5B89\u88C5\u8BF4\u660E": "View installation guide",
  "\u9012\u5F52\u641C\u7D22\u6587\u4EF6\u540D": "Search file names recursively",
  "\u641C\u7D22\u5F53\u524D\u76EE\u5F55\u4E0B\u7684\u6587\u4EF6\u540D": "Search names under this directory",
  "\u641C\u7D22\u4E2D\u2026": "Searching\u2026",
  "\u5DF2\u641C\u7D22 ${searchState.visited} \u4E2A\u76EE\u5F55\uFF0C\u627E\u5230 ${searchState.results.length} \u9879": "Searched ${searchState.visited} directories; found ${searchState.results.length} results",
  "\uFF08\u8FBE\u5230\u4E0A\u9650\uFF09": " (limit reached)",
  "\uFF08\u8D85\u65F6\uFF0C\u7ED3\u679C\u4E0D\u5B8C\u6574\uFF09": " (timed out; results incomplete)",
  "\uFF08\u5DF2\u53D6\u6D88\uFF09": " (cancelled)",
  "\u6709 ${searchState.errors.length} \u4E2A\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u7ED3\u679C\u53EF\u80FD\u4E0D\u5B8C\u6574": "Could not read ${searchState.errors.length} directories; results may be incomplete",
  "\u4F20\u8F93\u4EFB\u52A1": "Transfers",
  "AI \u4E0A\u4F20\u4EFB\u52A1": "AI upload tasks",
  "\u53EF\u4F7F\u7528\u4EFB\u52A1 ID \u7EED\u4F20": "Resume using task ID",
  "\u6E05\u7406\u6B8B\u7559": "Remove partial file",
  "\u6E05\u9664\u5DF2\u7ED3\u675F": "Clear finished",
  "\u8FDB\u884C\u4E2D": "In progress",
  "\u5DF2\u5B8C\u6210": "Completed",
  "\u5DF2\u53D6\u6D88": "Cancelled",
  "\u5931\u8D25": "Failed",
  "${files.length} \u4E2A\u6587\u4EF6": "${files.length} files",
  "\u6587\u4EF6\u8D85\u8FC7\u8BFB\u53D6\u4E0A\u9650\uFF08${value.bytes} \u5B57\u8282\uFF09\uFF0C\u672A\u4E0B\u8F7D": "File exceeds the read limit (${value.bytes} bytes); not downloaded",
  "\n[\u5230\u8FBE\u547D\u4E2D\u4E0A\u9650\uFF0C\u5DF2\u505C\u6B62]": "\n[hit limit reached; stopped]",
  " \xB7 \u542B\u65E0\u6CD5\u6309 UTF-8 \u89E3\u7801\u7684\u5B57\u8282\uFF08\u4FDD\u5B58\u4F1A\u6309 UTF-8 \u91CD\u5199\uFF09": " \xB7 contains bytes that do not decode as UTF-8 (saving rewrites it as UTF-8)",
  " \xB7 \u7559\u7A7A\u6CBF\u7528\u5DF2\u4FDD\u5B58\u914D\u7F6E": " \xB7 leave empty to keep the saved configuration",
  " \xB7 \u5DF2\u5230\u672B\u5C3E": " \xB7 end reached",
  " \xB7 \u5DF2\u622A\u65AD": " \xB7 truncated",
  " \xB7 \u5DF2\u4FEE\u6539": " \xB7 modified",
  "- ${entry.target}\uFF1A\u5907\u4EFD\u5931\u8D25\uFF08${entry.error}\uFF09": "- ${entry.target}: backup failed (${entry.error})",
  "\uFF0C${entry.bytes} \u5B57\u8282": ", ${entry.bytes} bytes",
  "\uFF0Cssh2 \u4E0D\u652F\u6301 SSH-1 \u534F\u8BAE": "; ssh2 does not support the SSH-1 protocol",
  "\uFF08${n}\uFF09": " (${n})",
  "\uFF08\u8868\u6570\u91CF\u8D85\u8FC7 ${BACKUP_TABLE_CAP}\uFF0C\u4EC5\u5907\u4EFD\u4E86\u524D ${BACKUP_TABLE_CAP} \u5F20\uFF09": "(more than ${BACKUP_TABLE_CAP} tables, so only the first ${BACKUP_TABLE_CAP} were backed up)",
  "\uFF08\u8D85\u8FC7\u884C\u6570\u4E0A\u9650\uFF0C\u5DF2\u622A\u65AD\uFF09": "(truncated: row limit exceeded)",
  "\uFF08\u542B schema\uFF1A${entry.schemaPath}\uFF09": "(includes schema: ${entry.schemaPath})",
  "\uFF08\u7A7A\uFF09": "(empty)",
  "(\u7A7A\u7ED3\u679C\u96C6)": "(empty result set)",
  "\uFF08\u7A7A\u76EE\u5F55\uFF0C\u53EF\u62D6\u5165\u6587\u4EF6\u4E0A\u4F20\uFF09": "(empty folder \u2014 drop files here to upload)",
  "\uFF08\u679A\u4E3E\u8868\u5931\u8D25\uFF0C\u672A\u80FD\u5907\u4EFD\uFF09": "(listing tables failed, so nothing could be backed up)",
  "(\u65E0\u5217\u4FE1\u606F)": "(no column information)",
  "\uFF08\u65E0\u5339\u914D\u9879\uFF09": "(no matches)",
  "(\u65E0\u8F93\u51FA)": "(no output)",
  "\uFF08\u65E0\u9700\uFF09": "(not required)",
  "\uFF08\u5DF2\u622A\u65AD 200 \u884C\uFF09": " (truncated at 200 rows)",
  "\uFF08Agent \u6B63\u5728\u4F7F\u7528\u6B64\u8FDE\u63A5\uFF09": " (the agent is using this connection)",
  "\uFF09": ")",
  "\x1B[90m[ssh_exec \xB7 \u672A\u786E\u8BA4\u4EA4\u4E92\u76EE\u5F55\uFF1B\u8BF7\u4EE5\u9000\u51FA\u7801\u548C\u9519\u8BEF\u4FE1\u606F\u786E\u8BA4\u662F\u5426\u6267\u884C\uFF0C\u672A\u63A2\u6D4B\u5230\u7EC8\u7AEF\u65F6\u4F7F\u7528\u767B\u5F55\u521D\u59CB\u76EE\u5F55]\x1B[0m": "\x1B[90m[ssh_exec \xB7 interactive directory not confirmed; check the exit code and error output to verify execution. When no terminal is detected, the initial login directory is used]\x1B[0m",
  "[DSH SSH \u5B89\u5168\u7B56\u7565]": "[DSH SSH safety policy]",
  "\\n[\u5DF2\u5230 offset ${value.nextOffset} / ${value.size}\uFF0C\u7EE7\u7EED\u8BFB\u53D6\u8BF7\u7528\u8BE5 offset]": "\\n[reached offset ${value.nextOffset} / ${value.size}; use that offset to keep reading]",
  "\\r\\n\\x1b[31m[\u7EC8\u7AEF\u4F1A\u8BDD\u5DF2\u5931\u6548\uFF1ADSH \u670D\u52A1\u5DF2\u91CD\u542F\u6216\u8BE5\u8FDE\u63A5\u5DF2\u5173\u95ED\u3002\u8BF7\u5230 \u8BBE\u7F6E \u2192 SSH \u8D44\u6E90 \u91CD\u65B0\u8FDE\u63A5]\\x1b[0m\\r\\n": "\\r\\n\\x1b[31m[Terminal session is no longer valid: the DSH service restarted or the connection was closed. Reconnect from Settings \u2192 SSH Resources]\\x1b[0m\\r\\n",
  "\uFF0B": "+",
  "\uFF0B \u8FDE\u63A5\u670D\u52A1\u5668": "+ Connect to a server",
  "\uFF0B \u6DFB\u52A0\u8DF3\u677F": "+ Add jump host",
  "\uFF0B \u6DFB\u52A0\u8DF3\u677F\u673A": "+ Add jump host",
  "\uFF0B \u81EA\u5B9A\u4E49": "+ Custom",
  "\u267B\uFE0F DROP \u5DF2\u8F6C\u6362\u4E3A\u9694\u79BB\u6539\u540D\uFF08\u6570\u636E\u672A\u5220\u9664\uFF0C\u53EF\u968F\u65F6\u6539\u56DE\uFF09\uFF1A${value.sql} \u2192 ${value.renamedTo}": "\u267B\uFE0F DROP was converted to a quarantine rename (no data deleted; it can be renamed back at any time): ${value.sql} \u2192 ${value.renamedTo}",
  "\u26A0\uFE0F \u5371\u9669\u547D\u4EE4\uFF1A${x}\u3002\u786E\u8BA4\u5C06\u5BF9\u52FE\u9009\u7684\u5168\u90E8\u670D\u52A1\u5668\u6267\u884C\u3002": "\u26A0\uFE0F Dangerous command: ${x}. Confirming runs it on every ticked server.",
  '\u26A0\uFE0F \u5DF2\u62E6\u622A\uFF1A${value.reason ?? ""}\\nSQL \u672A\u6267\u884C\uFF0C\u8BF7\u5728\u6570\u636E\u5E93\u9762\u677F SQL \u7F16\u8F91\u5668\u7C98\u8D34\u6267\u884C\uFF1A\\n\\`\\`\\`sql\\n${value.sql ?? ""}\\n\\`\\`\\`${backupNote}\\n\u8BF7\u52FF\u91CD\u8BD5/\u7ED5\u884C\uFF0C\u7531\u4EBA\u5DE5\u6267\u884C\u3002': '\u26A0\uFE0F Blocked: ${value.reason ?? ""}\\nThe SQL did not run; paste it into the SQL editor of the database panel to execute it:\\n\\`\\`\\`sql\\n${value.sql ?? ""}\\n\\`\\`\\`${backupNote}\\nDo not retry or work around it; a human must run it.',
  "\u26A1 ${n} \u4E2A\u6279\u91CF\u4EFB\u52A1\u5F85\u5904\u7406\uFF0C\u70B9\u51FB\u6253\u5F00": "\u26A1 ${n} batch tasks pending \u2014 click to open",
  "${assessment.reason}\u3002${why}\uFF0C\u5DF2\u81EA\u52A8\u5907\u4EFD\u540E\u62E6\u622A": "${assessment.reason}. ${why}; blocked after an automatic backup",
  "${assessment.reason}\u3002\u9694\u79BB\u6539\u540D\u5931\u8D25\uFF08${renamed.error}\uFF09\uFF0C\u5DF2\u81EA\u52A8\u5907\u4EFD\u540E\u62E6\u622A": "${assessment.reason}. The quarantine rename failed (${renamed.error}); blocked after an automatic backup",
  '${assessment.reason}\u3002\u76EE\u6807\u5E93\uFF08${target.identifier}\uFF09\u4E0E\u8FDE\u63A5\u6240\u6307\u5411\u7684\u5E93\uFF08${currentDb ?? "\u672A\u77E5"}\uFF09\u4E0D\u540C\uFF0C\u672A\u80FD\u81EA\u52A8\u5907\u4EFD': '${assessment.reason}. The target database (${target.identifier}) differs from the one the connection points at (${currentDb ?? "unknown"}), so no automatic backup was possible',
  "${assessment.reason}\u3002\u6574\u5E93\u5220\u9664\u65E0\u6CD5\u81EA\u52A8\u9694\u79BB${note}": "${assessment.reason}. A whole-database drop cannot be quarantined automatically${note}",
  "${entry.name}  (${entry.size} bytes\uFF0C\u53CC\u51FB\u4E0B\u8F7D)": "${entry.name}  (${entry.size} bytes, double-click to download)",
  "${entry.name}\uFF1A${decoded.reason}": "${entry.name}: ${decoded.reason}",
  "${entry.name}\uFF08\u53CC\u51FB\u6253\u5F00\uFF09": "${entry.name} (double-click to open)",
  "${message ?? assessment.reason}\u3002${backupSummary(backup)}\\nSQL \u672A\u6267\u884C\uFF1B\u8BF7\u52FF\u91CD\u8BD5/\u7ED5\u884C\uFF0C\u7531\u4EBA\u5DE5\u5728\u6570\u636E\u5E93\u9762\u677F\u6267\u884C\u3002": "${message ?? assessment.reason}. ${backupSummary(backup)}\\nThe SQL did not run; do not retry or work around it \u2014 a human must run it in the database panel.",
  "${s.table} \u2014 ${s.columns?.length ?? 0} \u5217": "${s.table} \u2014 ${s.columns?.length ?? 0} columns",
  "${type} connect \u9700\u8981\u586B\u5199\u4E3B\u673A\u5730\u5740": "${type} connect requires a host address",
  '${value.rowCount} \u884C${value.truncated ? "\uFF08\u5DF2\u622A\u65AD 200 \u884C\uFF09" : ""} \xB7 ${Date.now() - startedAt}ms': '${value.rowCount} rows${value.truncated ? " (truncated at 200 rows)" : ""} \xB7 ${Date.now() - startedAt}ms',
  "${verb} \u4E0D\u53EF\u6062\u590D\u6216\u4F1A\u505C\u5E93": "${verb} is irreversible or takes the database down",
  "${x} \xB7 \u9996\u6B21\u4FE1\u4EFB ${y}": "${x} \xB7 trusted first ${y}",
  "${x} \u4E0D\u53EF\u6062\u590D\u6216\u4F1A\u505C\u5E93\uFF08\u53CD\u659C\u6760\u5F15\u53F7\u4F7F\u8BED\u53E5\u8FB9\u754C\u968F\u65B9\u8A00\u800C\u53D8\uFF0C\u8BF7\u6539\u7528 '' \u5F15\u53F7\u8F6C\u4E49\u91CD\u5199\uFF09": "${x} is irreversible or takes the database down (backslash quoting makes statement boundaries dialect-dependent \u2014 rewrite with '' quote escaping)",
  "${x} \u8DF3\u677F\u673A\uFF08ProxyJump\uFF09${y}": "${x} Jump hosts (ProxyJump)${y}",
  "${x} \u672A\u5206\u7EC4": "${x} Ungrouped",
  "${x}\uFF08${y}\uFF09": "${x} (${y})",
  "127.0.0.1\uFF08\u4ECE SSH \u670D\u52A1\u5668\u770B\uFF09": "127.0.0.1 (as seen from the SSH server)",
  "\u963F\u91CC\u4E91\u751F\u4EA7\u73AF\u5883": "Production environment",
  "\u5B89\u5168\uFF1A\u6700\u8FD1\u767B\u5F55": "Security: recent logins",
  "\u5B89\u5168\u7B56\u7565\u5DF2\u963B\u6B62\uFF1A${category}\u3002\u8BF7\u52FF\u91CD\u8BD5/\u7ED5\u884C\uFF0C\u7531\u64CD\u4F5C\u8005\u5728\u53F3\u4FA7\u7EC8\u7AEF\u786E\u8BA4\u6267\u884C\u3002": "Blocked by the safety policy: ${category}. Do not retry or work around it; the operator must confirm execution in the terminal on the right.",
  "\u5B89\u5168\u7B56\u7565\u5DF2\u963B\u6B62\uFF1A\u65E0\u6CD5\u9A8C\u8BC1\u5386\u53F2\u547D\u4EE4\u6216\u81EA\u52A8\u8865\u5168\u540E\u7684\u5185\u5BB9\u3002\u8BF7\u624B\u52A8\u8F93\u5165\u53EA\u8BFB\u8BCA\u65AD\u547D\u4EE4\u3002": "Blocked by the safety policy: the command or its completion could not be verified. Type a read-only diagnostic command manually.",
  "\u6309\u300C\u6267\u884C\u300D\u6216 \u2318\u21B5 \u8FD0\u884C\uFF1B\u70B9\u5DE6\u4FA7\u8868\u540D\u53EF\u9884\u89C8\u6570\u636E": "Press \u201CRun\u201D or \u2318\u21B5 to execute; click a table name on the left to preview its data",
  "\u6309\u540D\u79F0\u8FC7\u6EE4\u5F53\u524D\u76EE\u5F55": "Filter this directory by name",
  "\u628A\u5F53\u524D SQL \u7684\u7ED3\u679C\u5199\u6210\u670D\u52A1\u5668\u4E0A\u7684\u6587\u4EF6\uFF08\u53EF\u7528\u53F3\u4FA7 SSH \u9762\u677F\u7684 SFTP \u4E0B\u8F7D\uFF09": "Write the current SQL result to a file on the server (download it with SFTP in the SSH panel on the right)",
  "\u628A\u8BE5\u670D\u52A1\u5668\u4FDD\u5B58\u4E3A SSH \u8D44\u6E90\uFF08\u53EF\u6539\u7528\u6237\u540D\u4E0E\u8BA4\u8BC1\u65B9\u5F0F\uFF09": "Save this server as an SSH resource (username and authentication can be changed)",
  "\u7ED1\u5B9A\u5730\u5740": "Bind address",
  "\u7ED1\u5B9A\u7AEF\u53E3 (0=\u968F\u673A)": "Bind port (0 = random)",
  "\u4FDD\u5B58": "Save",
  "\u4FDD\u5B58\u5E76\u8FDE\u63A5": "Save and connect",
  "\u4FDD\u5B58\u540E\u4EC5\u663E\u793A\u5DF2\u914D\u7F6E\u72B6\u6001": "After saving, only the configured state is shown",
  "\u4FDD\u5B58\u51ED\u636E": "Save credential",
  "\u4FDD\u5B58\u5931\u8D25\uFF1A${err?.message ?? String(err)}": "Save failed: ${err?.message ?? String(err)}",
  "\u4FDD\u5B58\u4E3A SSH \u8D44\u6E90\u5E76\u8FDE\u63A5\uFF08\u540D\u79F0\u3001\u4E3B\u673A\u3001\u8BA4\u8BC1\u4FE1\u606F\u5B58\u5165\u672C\u673A DSH \u51ED\u636E\u5E93\uFF09": "Save as an SSH resource and connect (name, host and credentials go into the local DSH credential store)",
  "\u4FDD\u5B58\u4E3A\u6570\u636E\u5E93\u8D44\u6E90\uFF08\u4E0B\u6B21\u4E00\u952E\u8FDE\u63A5\uFF09": "Save as a database resource (one-click connect next time)",
  "\u4FDD\u5B58\u4E3A\u8D44\u6E90": "Save as resource",
  "\u4FDD\u5B58\u4E2D\u2026": "Saving\u2026",
  "\u4FEE\u6539\u524D": "Before",
  "\u4FEE\u6539\u540E": "After",
  "\u8FD4\u56DE\u7F16\u8F91": "Back to editing",
  "\u9884\u89C8\u4FEE\u6539": "Preview changes",
  "\u5269\u4F59\u7EA6": "About remaining:",
  "\u6B63\u5728\u8BA1\u7B97\u8FDC\u7AEF\u6821\u9A8C\u503C\u2026": "Calculating remote checksum\u2026",
  "\u6B63\u5728\u9A8C\u8BC1\u5E76\u7EED\u4F20\u2026": "Verifying and resuming\u2026",
  "\u5141\u8BB8\u4E0B\u8F7D\u8DE8\u91CD\u542F\u7EED\u4F20": "Keep downloads for resuming after restart",
  "\u672A\u5B8C\u6210\u7684\u6587\u4EF6\u4F1A\u4EE5\u660E\u6587\u4FDD\u5B58\u5728\u6B64\u6D4F\u89C8\u5668\u7684\u672C\u5730\u5B58\u50A8\u4E2D\uFF0C\u5360\u7528\u78C1\u76D8\u7A7A\u95F4\uFF1B\u8BF7\u5728\u5B8C\u6210\u540E\u6216\u4E0D\u518D\u9700\u8981\u65F6\u6E05\u7406\u3002": "Incomplete files are stored unencrypted in this browser's local storage and use disk space; remove them when no longer needed.",
  "\u5220\u9664\u672C\u5730\u672A\u5B8C\u6210\u7684\u4E0B\u8F7D\uFF1F": "Delete the incomplete local download?",
  "\u8FDC\u7A0B\u6587\u4EF6\u5DF2\u53D8\u5316\u6216\u65E0\u6CD5\u7EED\u4F20": "The remote file changed or cannot be resumed",
  "\u65E0\u6CD5\u521B\u5EFA\u53EF\u6062\u590D\u7684\u4E0B\u8F7D\u4EFB\u52A1": "Cannot create a restartable download",
  "\u7EED\u4F20": "Resume",
  "\u6E05\u7406": "Remove",
  "\u6062\u590D ${lastSave.path} \u7684\u4E0A\u4E00\u4E2A\u7248\u672C\uFF1F\u5F53\u524D\u5185\u5BB9\u4F1A\u5148\u5907\u4EFD\u3002": "Restore the previous version of ${lastSave.path}? The current contents will be backed up first.",
  "\u6062\u590D\u5931\u8D25\uFF1A${err?.message ?? String(err)}": "Restore failed: ${err?.message ?? String(err)}",
  "\u5DF2\u4FDD\u5B58\u5907\u4EFD\uFF1A${lastSave.backup}": "Backup saved: ${lastSave.backup}",
  "\u6062\u590D\u4E0A\u4E00\u4E2A\u7248\u672C": "Restore previous version",
  "\u6062\u590D\u5907\u4EFD": "Restore backup",
  "\u6587\u4EF6\u8D85\u8FC7\u7F16\u8F91\u5668\u5927\u5C0F\u4E0A\u9650\uFF0C\u65E0\u6CD5\u6062\u590D": "The file exceeds the editor size limit and cannot be restored",
  "\u7528 ${entry.name} \u6062\u590D ${targetPath}\uFF1F\u5F53\u524D\u5185\u5BB9\u4F1A\u5148\u5907\u4EFD\u3002": "Restore ${targetPath} from ${entry.name}? The current contents will be backed up first.",
  "\u4FDD\u5B58\u8D44\u6E90": "Save resource",
  "\u4FDD\u5B58\u8D44\u6E90\u540E\u672A\u80FD\u53D6\u5F97 profileId": "Saving the resource did not return a profileId",
  "\u5907\u6CE8": "Note",
  "\u672C\u6B21\u672A\u751F\u6210\u81EA\u52A8\u5907\u4EFD\u3002": "No automatic backup was produced this time.",
  "\u672C\u5730": "Local",
  "\u672C\u5730\u8F6C\u53D1\uFF08\u672C\u673A \u2192 \u670D\u52A1\u5668\u53EF\u8FBE\u76EE\u6807\uFF09": "Local forward (this machine \u2192 a target reachable from the server)",
  "\u672C\u673A\u76EE\u6807\u7AEF\u53E3": "Local target port",
  "\u672C\u673A\u76EE\u6807\u4E3B\u673A": "Local target host",
  "\u7F16\u8F91": "Edit",
  "\u7F16\u8F91 ${profile.name}": "Edit ${profile.name}",
  "\u7F16\u8F91 SSH \u8D44\u6E90": "Edit SSH resource",
  "\u7F16\u8F91\uFF1A${path}": "Editing: ${path}",
  "\u7F16\u8F91\u670D\u52A1\u5668": "Edit server",
  "\u7F16\u8F91\u5171\u4EAB\u51ED\u636E": "Edit shared credential",
  "\u7F16\u8F91\u5171\u4EAB\u51ED\u636E ${item.name}": "Edit shared credential ${item.name}",
  "\u8868${n}": "Tables${n}",
  "\u8868\u4E0D\u5B58\u5728\uFF0C\u672A\u505A\u4EFB\u4F55\u53D8\u66F4\uFF08IF EXISTS \u8BED\u4E49\uFF09": "The table does not exist, so nothing was changed (IF EXISTS semantics)",
  "\u4E0D\u590D\u7528\uFF0C\u4E34\u65F6\u8F93\u5165${x}": "One-time ${x} \u2014 do not reuse",
  "\u4E0D\u4F1A\u4FDD\u5B58\u5230\u672C\u673A": "Not saved on this machine",
  "\u4E0D\u52A0\u5BC6": "No encryption",
  "\u4E0D\u53EF\u6062\u590D\u5730\u6E05\u7406\u4EE3\u7801\u5DE5\u4F5C\u533A": "Irreversibly clean the code workspace",
  "\u4E0D\u4F7F\u7528": "Do not use",
  "\u67E5\u770B ${h.host}:${h.port} \u7684\u4E3B\u673A\u6307\u7EB9": "View the host key for ${h.host}:${h.port}",
  'host key for ${where} changed (mode ${m.mode}). Expected SHA256:${m.expected}; presented SHA256:${m.got}. This may be a man-in-the-middle or a re-provisioned server. Verify it out of band; if legitimate, use "\u5FD8\u8BB0\u4E3B\u673A\u6307\u7EB9" and reconnect.': 'host key for ${where} changed (mode ${m.mode}). Expected SHA256:${m.expected}; presented SHA256:${m.got}. This may be a man-in-the-middle or a re-provisioned server. Verify it out of band; if legitimate, use "Forget host key" and reconnect.',
  "\u67E5\u770B ${profile.host}:${profile.port} \u7684\u4E3B\u673A\u6307\u7EB9": "View the host key for ${profile.host}:${profile.port}",
  "\u67E5\u770B Docker \u5BB9\u5668": "List Docker containers",
  "\u67E5\u770B Nginx \u65E5\u5FD7": "Nginx logs",
  "\u67E5\u770B Nginx \u72B6\u6001": "Nginx status",
  "\u67E5\u770B/\u590D\u5236/\u5FD8\u8BB0\u4E3B\u673A\u6307\u7EB9": "View / copy / forget host key",
  "\u67E5\u770B\u78C1\u76D8\u7A7A\u95F4": "Disk usage",
  "\u67E5\u770B\u76D1\u542C\u7AEF\u53E3": "Listening ports",
  "\u67E5\u770B\u5185\u5B58": "Memory usage",
  "\u67E5\u770B\u7CFB\u7EDF\u8D1F\u8F7D": "System load",
  "\u67E5\u8BE2\u5386\u53F2\uFF08\u672C\u8FDE\u63A5\u6700\u8FD1 50 \u6761\uFF09": "Query history (last 50 on this connection)",
  "\u67E5\u8BE2\u8D85\u65F6\uFF08\u79D2\uFF09": "Query timeout (s)",
  "\u67E5\u8BE2\u8D85\u65F6\u9700\u4E3A 0\u20131800 \u7684\u6574\u6570\u79D2\uFF080 \u4E0D\u9650\u5236\uFF0C\u7559\u7A7A\u9ED8\u8BA4 35 \u79D2\uFF09": "Query timeout must be an integer number of seconds in 0\u20131800 (0 = unlimited; empty = the 35s default)",
  "\u67E5\u8BE2\u4E2D\u7684\u53CD\u659C\u6760\u5F15\u53F7\uFF08\\' \u7B49\uFF09\u4F7F\u8BED\u53E5\u8FB9\u754C\u5728 MySQL \u4E0E PostgreSQL/SQLite \u95F4\u5B58\u5728\u6B67\u4E49\uFF1B\u8BF7\u6539\u7528 '' \u5F15\u53F7\u8F6C\u4E49\u91CD\u5199\u540E\u518D\u6267\u884C": "Backslash quoting in the query (\\' etc.) makes statement boundaries ambiguous between MySQL and PostgreSQL/SQLite; rewrite using '' quote escaping before executing",
  "\u5F7B\u5E95\u5220\u9664\u8BF7\u7531\u64CD\u4F5C\u8005\u5728\u6570\u636E\u5E93\u9762\u677F\u6267\u884C\u3002": "The final deletion must be performed by the operator in the database panel.",
  "\u521B\u5EFA": "Create",
  "\u521B\u5EFA\u4E2D\u2026": "Creating\u2026",
  "\u78C1\u76D8\uFF1A\u76EE\u5F55\u603B\u5927\u5C0F": "Disk: total size of a directory",
  "\u78C1\u76D8\uFF1A\u4E00\u7EA7\u76EE\u5F55\u5927\u5C0F": "Disk: first-level directory sizes",
  "\u6B64\u670D\u52A1\u5668\u4E13\u5C5E\u51ED\u636E": "Credential specific to this server",
  "\u6B64\u51ED\u636E\u4ECD\u88AB SSH \u8D44\u6E90\u6216\u8DF3\u677F\u673A\u5F15\u7528\uFF1B\u8BF7\u5148\u6539\u7528\u5176\u4ED6\u51ED\u636E": "This credential is still referenced by SSH resources or jump hosts; point them at another credential first",
  "\u6B64\u9875\u7B7E\u51FA\u9519\uFF1A${this.state.error?.message ?? String(this.state.error)}": "This tab hit an error: ${this.state.error?.message ?? String(this.state.error)}",
  "\u6253\u5F00\u5931\u8D25\uFF1A${err?.message ?? String(err)}": "Open failed: ${err?.message ?? String(err)}",
  "\u6253\u5F00\u7EC8\u7AEF": "Open terminal",
  "\u5F53\u524D Desktop Profile \u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u91CD\u542F\u540E\u91CD\u8BD5\u3002": "The current Desktop profile info is invalid; restart and retry.",
  "\u5F53\u524D DSH \u672A\u63D0\u4F9B\u51ED\u636E\u670D\u52A1\uFF0C\u4E0D\u80FD\u5B89\u5168\u4FDD\u5B58 SSH \u8BA4\u8BC1\u4FE1\u606F": "This DSH build provides no credential service, so SSH credentials cannot be stored safely",
  "\u5F53\u524D\u5B89\u88C5\u7684\u63D2\u4EF6\u7248\u672C": "Installed plugin version",
  "\u5F53\u524D\u63D2\u4EF6\u6B63\u5728\u66F4\u65B0\uFF0C\u8BF7\u7A0D\u5019\u3002": "An update is already running; please wait.",
  "\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u590D\u5236\u5230\u526A\u8D34\u677F": "This environment does not support copying to the clipboard",
  "\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u81EA\u52A8\u66F4\u65B0\uFF0C\u8BF7\u4F7F\u7528\u624B\u52A8\u66F4\u65B0\u547D\u4EE4\u3002": "This environment does not support auto-update; update manually.",
  "\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u81EA\u52A8\u66F4\u65B0\uFF0C\u8BF7\u4F7F\u7528\u624B\u5DE5\u66F4\u65B0\u3002": "Auto-update is unavailable in this environment; use the manual command.",
  "\u5F53\u524D\u8FDE\u63A5": "Current connection",
  "\u5F53\u524D\u5BBF\u4E3B\u4E0D\u63D0\u4F9B fetch\uFF0C\u65E0\u6CD5\u4F7F\u7528 ClickHouse HTTP \u63A5\u53E3": "This host provides no fetch, so the ClickHouse HTTP interface is unavailable",
  "\u5F53\u524D\u5BBF\u4E3B\u7684 Node.js \u4E0D\u63D0\u4F9B\u5185\u7F6E SQLite\uFF08node:sqlite\uFF09\uFF1A${error.message}": "This host's Node.js provides no built-in SQLite (node:sqlite): ${error.message}",
  "\u5BFC\u51FA CSV": "Export CSV",
  "\u5BFC\u51FA JSON": "Export JSON",
  "\u5BFC\u51FA\u5F53\u524D\u9875\u4E3A CSV": "Export this page as CSV",
  "\u5BFC\u51FA\u5230\u670D\u52A1\u5668": "Export to server",
  "\u5BFC\u51FA\u5230\u670D\u52A1\u5668\u4E0A\u7684\u54EA\u4E2A\u8DEF\u5F84\uFF1F\uFF08\u7559\u7A7A\u4F7F\u7528\u9ED8\u8BA4\u7684 /tmp/dsh-export-*.csv\uFF09": "Which path on the server? (leave empty for the default /tmp/dsh-export-*.csv)",
  "\u5BFC\u51FA\u7ED3\u679C\u4E3A CSV": "Export result as CSV",
  "\u5BFC\u51FA\u7ED3\u679C\u4E3A JSON": "Export result as JSON",
  "\u5BFC\u51FA\u5185\u5BB9 ${bytes} \u5B57\u8282\uFF0C\u8D85\u8FC7\u5185\u5D4C\u8FD4\u56DE\u4E0A\u9650 ${EXPORT_INLINE_LIMIT}\uFF1B\u8BF7\u628A\u5BFC\u51FA\u5199\u5230\u8FDC\u7AEF\uFF08\u4E3A\u8FDE\u63A5\u914D\u7F6E SSH \u901A\u9053\uFF09\u6216\u6536\u7A84\u67E5\u8BE2": "The export is ${bytes} bytes, over the ${EXPORT_INLINE_LIMIT} inline limit; write it to the remote side (give the connection an SSH channel) or narrow the query",
  "\u5BFC\u51FA\u4E2D\u2026": "Exporting\u2026",
  "\u5BFC\u5165 PEM / \u79C1\u94A5\u6587\u4EF6": "Import PEM / private key file",
  "\u7B49\u5F85\u8FDE\u63A5": "Waiting for a connection",
  "\u7B2C ${Math.floor(previewOffset / PREVIEW_PAGE_SIZE) + 1} \u9875 \xB7 ${previewData.rowCount} \u884C": "Page ${Math.floor(previewOffset / PREVIEW_PAGE_SIZE) + 1} \xB7 ${previewData.rowCount} rows",
  "\u7B2C\u4E8C\u56E0\u7D20\uFF1A\u5BC6\u7801\uFF08\u53EF\u9009\uFF09": "Second factor: password (optional)",
  "\u7B2C\u4E8C\u56E0\u7D20\uFF1A\u79C1\u94A5\uFF08\u53EF\u9009\uFF09": "Second factor: private key (optional)",
  "\u7B2C\u4E8C\u56E0\u7D20\uFF08\u53EF\u9009\uFF09": "Second factor (optional)",
  "\u70B9\u51FB\u4EC5\u586B\u5165\u7EC8\u7AEF\u8F93\u5165\u884C\uFF0C\u6309 Enter \u540E\u624D\u6267\u884C\u3002": "Clicking only fills the terminal input line; it runs after you press Enter.",
  "\u52A8\u6001 SOCKS5": "Dynamic SOCKS5",
  "\u52A8\u6001 SOCKS5\uFF08ssh -D\uFF0C\u672C\u673A\u505A\u4EE3\u7406\u51FA\u53E3\uFF09": "Dynamic SOCKS5 (ssh -D; this machine becomes a proxy exit)",
  "\u8BFB\u53D6\u6A2A\u5E45\u524D\u8FDE\u63A5\u5DF2\u88AB\u5BF9\u7AEF\u5173\u95ED": "The peer closed the connection before the banner was read",
  "\u7AEF\u53E3": "Port",
  "\u7AEF\u53E3\u8F6C\u53D1": "Port forwarding",
  "\u65AD\u5F00": "Disconnect",
  "\u65AD\u5F00 ${profile.name}": "Disconnect ${profile.name}",
  "\u65AD\u5F00\u670D\u52A1\u5668\u5931\u8D25\uFF1A${error?.message ?? String(error)}": "Disconnecting the server failed: ${error?.message ?? String(error)}",
  "\u65AD\u5F00\u8FDE\u63A5": "Disconnect",
  "\u5BF9\u7AEF SSH \u6A2A\u5E45\u65E0\u6CD5\u4F7F\u7528\uFF1A": "The peer's SSH banner cannot be used: ",
  '\u5BF9\u7AEF\u7684 SSH \u6A2A\u5E45\u4E0D\u7B26\u5408 RFC 4253\uFF0Cssh2 \u4F1A\u76F4\u63A5\u62D2\u7EDD\u8FD9\u6761\u8FDE\u63A5\uFF1B\u672C\u6B21\u5DF2\u6309\u89C4\u8303\u5316\u540E\u7684\u6A2A\u5E45\u5B8C\u6210\u63E1\u624B\u3002${record.bannerRepairNote ?? ""}': 'The peer\'s SSH banner does not comply with RFC 4253, which ssh2 rejects outright; this connection completed the handshake using the normalized banner. ${record.bannerRepairNote ?? ""}',
  "\u5BF9\u7AEF\u53D1\u6765\u7684\u6807\u8BED\u8FC7\u957F\uFF0C\u8BFB\u53D6\u6A2A\u5E45\u5DF2\u653E\u5F03": "The peer's banner line is too long; reading the banner was abandoned",
  "\u5BF9\u7AEF\u6A2A\u5E45\u4E0D\u89C4\u8303\uFF08\u539F\u6587 ": "The peer's banner is malformed (original: ",
  "\u5BF9\u7AEF\u6CA1\u6709\u53D1\u9001 SSH \u6A2A\u5E45\uFF08\u8BFB\u53D6\u8D85\u65F6\uFF09": "The peer sent no SSH banner (read timed out)",
  "\u5BF9\u7AEF\u53EA\u63D0\u4F9B SSH-": "The peer only offers SSH-",
  "\u53D1\u73B0\u65B0\u7248\u672C": "New version available",
  "\u8FD4\u56DE SQL \u7F16\u8F91": "Back to SQL editor",
  "\u9632\u706B\u5899/\u4EA4\u6362\u673A\u542F\u7528 AuthenticationMethods password+publickey \u53CC\u56E0\u7D20\u8BA4\u8BC1\u65F6\u586B\u5199\uFF1BPEM \u53EF\u76F4\u63A5\u7C98\u8D34\uFF0C\u8F93\u5165\u6846\u968F\u5185\u5BB9\u81EA\u52A8\u957F\u9AD8": "Fill in when the firewall/switch enforces AuthenticationMethods password+publickey dual-factor auth; paste the PEM directly \u2014 the box grows with its content",
  "\u9632\u706B\u5899/\u4EA4\u6362\u673A\u542F\u7528 AuthenticationMethods publickey,password \u53CC\u56E0\u7D20\u8BA4\u8BC1\u65F6\u586B\u5199": "Fill in when the firewall/switch enforces AuthenticationMethods publickey,password dual-factor auth",
  "\u5206\u7EC4": "Group",
  "\u670D\u52A1\uFF1A\u67E5\u770B\u72B6\u6001": "Service: status",
  "\u670D\u52A1\uFF1A\u67E5\u770B\u6700\u8FD1\u65E5\u5FD7": "Service: recent logs",
  "\u670D\u52A1\uFF1A\u91CD\u542F\uFF08\u4F1A\u53D8\u66F4\uFF09": "Service: restart (changes state)",
  "\u670D\u52A1\u5668\u4E0D\u80FD\u628A\u81EA\u5DF1\u8BBE\u4E3A\u8DF3\u677F\u673A": "A server cannot be its own jump host",
  "\u670D\u52A1\u5668\u5206\u7EC4": "Server groups",
  "\u670D\u52A1\u5668\u5206\u7EC4\u3001\u5171\u4EAB\u51ED\u636E\u4E0E\u6267\u884C\u7B56\u7565": "Server groups, shared credentials and execution policy",
  "\u670D\u52A1\u5668\u76D1\u542C\u7AEF\u53E3": "Server listen port",
  "\u670D\u52A1\u5668\u76D1\u542C\u4E3B\u673A": "Server listen host",
  "\u670D\u52A1\u5668\u4E0A\u7684\u6587\u4EF6\u5DF2\u88AB\u5176\u4ED6\u7A0B\u5E8F\u4FEE\u6539\uFF0C\u4ECD\u8981\u7528\u7F16\u8F91\u5668\u4E2D\u7684\u5185\u5BB9\u8986\u76D6\u5417\uFF1F": "The file on the server was changed by another program. Overwrite it with the editor contents?",
  "\u590D\u7528\u5171\u4EAB\u51ED\u636E\uFF08\u53EF\u9009\uFF09": "Reuse a shared credential (optional)",
  "\u590D\u7528\u4E86\u8BE5\u670D\u52A1\u5668\u5DF2\u6709\u7684\u8FDE\u63A5\u3002": " Reused the server's existing connection.",
  "\u590D\u7528\u5DF2\u6253\u5F00\u7684\u8FDE\u63A5": "Reuse the open connection",
  "\u590D\u5236\u547D\u4EE4": "Copy command",
  "\u590D\u5236\u6307\u7EB9": "Copy fingerprint",
  "\u6539\u540D": "Rename",
  "\u683C\u5F0F\u5316\u6216\u6539\u5199\u78C1\u76D8": "Format or overwrite a disk",
  "\u9694\u79BB\u8868\u7684\u6700\u7EC8\u5220\u9664\u5FC5\u987B\u7531\u64CD\u4F5C\u8005\u5728\u6570\u636E\u5E93\u9762\u677F\u6267\u884C\uFF08\u5F53\u524D\u8BF7\u6C42\u6765\u81EA Agent\uFF0C\u5DF2\u62E6\u622A\uFF09": "The final deletion of a quarantined table must be performed by the operator in the database panel (this request came from the agent and was blocked)",
  "\u9694\u79BB\u540D ${newIdentifier} \u4E0D\u662F\u5408\u6CD5\u6807\u8BC6\u7B26\uFF08\u8FC7\u957F\u6216\u542B\u7279\u6B8A\u5B57\u7B26\uFF09": "The quarantine name ${newIdentifier} is not a valid identifier (too long or contains special characters)",
  "\u66F4\u65B0\u8D85\u65F6\uFF0C\u8BF7\u6539\u7528\u624B\u52A8\u66F4\u65B0\u3002": "Update timed out; update manually.",
  "\u66F4\u65B0\u8FDB\u7A0B\u9000\u51FA\u7801 ${code}": "Update process exited with code ${code}",
  "\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u67E5\u770B\u670D\u52A1\u7AEF\u65E5\u5FD7\u3002": "Update failed; see the host logs.",
  "\u66F4\u65B0\u6682\u4E0D\u53EF\u7528\u3002": "Update is temporarily unavailable.",
  "\u5171\u4EAB SSH \u51ED\u636E": "Shared SSH credentials",
  "\u5171\u4EAB\u51ED\u636E": "Shared credential",
  "\u5173\u95ED": "Close",
  "\u5173\u95ED (Esc)": "Close (Esc)",
  "\u5173\u95ED\u6B64\u680F\u6807\u7B7E\uFF08\u4E24\u680F\u90FD\u5173\u95ED\u540E\u65AD\u5F00\u670D\u52A1\u5668\uFF09": "Close this pane's tab (the server disconnects once both panes are closed)",
  "\u5173\u95ED\u6B64\u680F\u7684 ${conn.name || conn.host} \u6807\u7B7E": "Close the ${conn.name || conn.host} tab in this pane",
  "\u5173\u95ED\u6821\u9A8C\uFF08\u4E0D\u63A8\u8350\uFF09": "Off (not recommended)",
  "\u8FC7\u6EE4": "Filter",
  "\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u670D\u52A1\u5668\u3002\u65B0\u589E\u540E\u53EF\u4E00\u952E\u8FDE\u63A5\u5E76\u6253\u5F00\u53F3\u4FA7\u7EC8\u7AEF\u3002": "No saved servers yet. Add one to connect in a single click and open the terminal on the right.",
  "\u8FD8\u6CA1\u6709\u8FDE\u63A5\u3002": "No connections yet.",
  "\u8FD8\u6CA1\u6709\u5F55\u5236\u7684\u4F1A\u8BDD\u3002\u6253\u5F00 SSH \u7EC8\u7AEF\u540E\u4F1A\u81EA\u52A8\u8BB0\u5F55\u3002": "No recorded sessions yet. They are captured automatically once you open an SSH terminal.",
  "\u8FD8\u6CA1\u6709\u5DF2\u5F55\u5236\u7684\u4F1A\u8BDD\u3002": "No sessions have been recorded yet.",
  "\u6A2A\u5E45\u6CA1\u6709 SSH-<\u534F\u8BAE\u7248\u672C>-<\u8F6F\u4EF6\u7248\u672C> \u7ED3\u6784": "The banner does not have the SSH-<protocol-version>-<software-version> structure",
  "\u4F1A\u8BDD\u5F55\u5236\u5DF2\u5173\u95ED\uFF08config.sessionLogEnabled = false\uFF09": "Session recording is off (config.sessionLogEnabled = false)",
  "\u4F1A\u8BDD\u5F55\u5236\u5DF2\u5173\u95ED\uFF08config.sessionLogEnabled = false\uFF09\u3002": "Session recording is off (config.sessionLogEnabled = false).",
  "\u4F1A\u8BDD\u65E5\u5FD7": "Session logs",
  "\u4F1A\u8BDD\u65E5\u5FD7\u4E0D\u5B58\u5728\uFF1A${request.sessionId}": "Session log does not exist: ${request.sessionId}",
  "\u4F1A\u8BDD\u5DF2\u5173\u95ED": "Session closed",
  "\u6D3B\u52A8\u8FDE\u63A5 ${t.connections}": "Active connections ${t.connections}",
  "\u8BA1\u5212\u4EFB\u52A1\uFF1A\u5F53\u524D\u7528\u6237": "Scheduled tasks: current user",
  "\u8BA1\u5212\u4EFB\u52A1\uFF1Asystemd \u5B9A\u65F6\u5668": "Scheduled tasks: systemd timers",
  "\u52A0\u5BC6 + \u9A8C\u8BC1 CA": "Encrypted + verify CA",
  "\u52A0\u5BC6\uFF08\u4E0D\u9A8C\u8BC1\uFF09": "Encrypted (no verification)",
  "\u52A0\u8F7D SSH \u8D44\u6E90\u4E2D\u2026": "Loading SSH resources\u2026",
  "\u52A0\u8F7D\u66F4\u591A": "Load more",
  "\u52A0\u8F7D\u4E2D\u2026": "Loading\u2026",
  "\u68C0\u67E5\u66F4\u65B0": "Check for updates",
  "\u68C0\u67E5\u5931\u8D25": "Check failed",
  "\u68C0\u67E5\u4E2D\u2026": "Checking\u2026",
  "\u7ED3\u6784": "Structure",
  "\u4EC5\u68C0\u67E5\u5E76\u66F4\u65B0\u5F53\u524D\u63D2\u4EF6\uFF0C\u4E0D\u4F1A\u8054\u52A8\u5B89\u88C5\u5176\u4ED6\u63D2\u4EF6\u3002": "Only checks and updates this plugin; no other plugins are touched.",
  "\u8FDB\u7A0B\uFF1A\u5185\u5B58\u5360\u7528\u524D\u5217": "Processes: top by memory",
  "\u8FDB\u5165 ${path}": "Open ${path}",
  "\u8FDB\u5165 ${profile.name} \u7684\u9879\u76EE\u76EE\u5F55": "Open the project directory of ${profile.name}",
  "\u8FDB\u5165\u9879\u76EE": "Open project",
  "\u8FDB\u5165\u9879\u76EE ${profile.defaultProjectPath}": "Open project ${profile.defaultProjectPath}",
  "\u65E7\u7248 CentOS\uFF1A\u5B89\u88C5 Nginx\uFF08\u4F1A\u53D8\u66F4\uFF09": "Legacy CentOS: install Nginx (changes state)",
  "\u65E7\u7248 CentOS\uFF1A\u66F4\u65B0\u8F6F\u4EF6\uFF08\u4F1A\u53D8\u66F4\uFF09": "Legacy CentOS: update software (changes state)",
  "\u5F00\u542F\u540E\uFF0C\u5BF9\u8BDD\u4E2D\u7684 AI \u53EF\u6309\u540D\u79F0\u81EA\u884C\u8FDE\u63A5\u8FD9\u91CC\u4FDD\u5B58\u7684\u670D\u52A1\u5668\u5E76\u5207\u6362\u5F53\u524D\u8FDE\u63A5\uFF08ssh_connect_profile\uFF09\uFF1B\u6BCF\u6B21\u8FDE\u63A5\u90FD\u4F1A\u5728\u53F3\u4FA7\u9762\u677F\u6253\u5F00\u7EC8\u7AEF\uFF0C\u64CD\u4F5C\u8005\u59CB\u7EC8\u53EF\u89C1\u3002\u5173\u95ED\u65F6 AI \u53EA\u80FD\u8BF7\u4F60\u624B\u52A8\u8FDE\u63A5\u3002\u9ED8\u8BA4\u5173\u95ED\u3002": "When enabled, the AI in a conversation may connect to a server saved here by name and switch the active connection (ssh_connect_profile). Every connection opens a terminal in the right-hand panel so the operator can always see it. When disabled, the AI can only ask you to connect. Off by default.",
  "\u770B\u8D77\u6765\u662F\u4E8C\u8FDB\u5236\u6587\u4EF6\uFF08\u524D 8 KB \u5185\u542B\u7A7A\u5B57\u8282\uFF09\uFF0C\u4E0D\u5728\u6587\u672C\u7F16\u8F91\u5668\u4E2D\u6253\u5F00": "This looks like a binary file (null byte within the first 8 KB); not opening it in the text editor",
  "\u53EF\u9009": "Optional",
  "\u53EF\u4E0E\u6B64\u670D\u52A1\u5668\u4E0A ssh-keygen -lf /etc/ssh/ssh_host_*_key.pub \u7684\u8F93\u51FA\u6BD4\u5BF9": "Compare with the output of ssh-keygen -lf /etc/ssh/ssh_host_*_key.pub on this server",
  "\u5BA2\u6237\u7AEF\u8FDE\u5230\u7ED1\u5B9A\u5730\u5740\u540E\u81EA\u884C\u9009\u62E9\u76EE\u6807\uFF0C\u6D41\u91CF\u90FD\u4ECE\u8FD9\u53F0\u670D\u52A1\u5668\u51FA\u53BB\uFF1B\u9700\u8981\u56FA\u5B9A\u7AEF\u53E3\u65F6\u628A\u7ED1\u5B9A\u7AEF\u53E3\u586B\u4E0A\u4E00\u4E2A\u975E 0 \u503C\u3002": "Clients pick their own destination after connecting to the bind address, and all traffic leaves through this server. For a fixed port, set the bind port to a non-zero value.",
  "\u5E93\u540D / \u7D22\u5F15": "Database / index",
  "\u5FEB\u6377\u547D\u4EE4": "Snippets",
  "\u7C7B\u578B": "Type",
  "\u5386\u53F2 (${n})": "History (${n})",
  "\u4F8B\u5982 /srv/apps/my-service": "e.g. /srv/apps/my-service",
  "\u4F8B\u5982\uFF1A\u751F\u4EA7\u73AF\u5883": "e.g. Production",
  "\u8FDE\u63A5": "Connect",
  "\u8FDE\u63A5 ${profile.name}": "Connect ${profile.name}",
  "\u8FDE\u63A5\u5E76\u6253\u5F00": "Connect and open",
  "\u8FDE\u63A5\u5E76\u6253\u5F00\u7EC8\u7AEF": "Connect and open terminal",
  "\u8FDE\u63A5\u540E\u53EF\u4ECE\u8FD9\u53F0\u670D\u52A1\u5668\u7684\u7EC8\u7AEF\u7528\u672C\u673A\u5BC6\u94A5\u7EE7\u7EED\u767B\u5F55\u66F4\u6DF1\u5C42\u7684\u673A\u5668": "Once connected, a terminal on this server can log in to deeper machines with your local keys",
  "\u8FDE\u63A5\u670D\u52A1\u5668": "Connect to a server",
  "\u8FDE\u63A5\u65B0\u670D\u52A1\u5668": "Connect to a new server",
  "\u8FDE\u63A5\u4E2D": "Connecting",
  "\u8FDE\u63A5\u4E2D\u2026": "Connecting\u2026",
  "\u4E34\u65F6\u8FDE\u63A5": "Temporary connection",
  "\u4E34\u65F6\u8FDE\u63A5\uFF08\u4E0D\u4F1A\u4FDD\u5B58\uFF09": "Temporary connection (not saved)",
  "\u5F55\u5236\u5DF2\u5173\u95ED\uFF08config.sessionLogEnabled = false\uFF09": "Recording is off (config.sessionLogEnabled = false)",
  "\u5F55\u5236\u4E2D": "Recording",
  "\u5FD9\u2026": "Busy\u2026",
  "\u6CA1\u6709\u8FDE\u63A5": "No connections",
  "\u6CA1\u6709\u5339\u914D\u7684\u5FEB\u6377\u547D\u4EE4\u3002\u70B9\u51FB\u53F3\u4E0A\u89D2\u201C\uFF0B \u81EA\u5B9A\u4E49\u201D\u5373\u53EF\u6DFB\u52A0\u3002": "No matching snippets. Click \u201C+ Custom\u201D in the top right to add one.",
  "\u6CA1\u6709\u5339\u914D\u884C": "No matching lines",
  "\u6CA1\u6709\u5339\u914D\u884C\u3002": "No matching lines.",
  "\u5BC6\u7801": "Password",
  "\u540D\u79F0": "Name",
  "\u540D\u79F0\uFF08\u53EF\u9009\uFF09": "Name (optional)",
  "\u547D\u4EE4\uFF0C\u4F8B\u5982\uFF1Asystemctl status nginx": "command, e.g. systemctl status nginx",
  "\u547D\u4EE4\u4E0D\u662F\u6587\u672C": "The command is not text",
  "\u9ED8\u8BA4\uFF08\u9996\u6B21\u4FE1\u4EFB\uFF0C\u53D8\u5316\u624D\u62D2\uFF09": "Default (trust on first use, reject on change)",
  "\u9ED8\u8BA4 35\uFF1B0 \u4E0D\u9650\u5236": "35 by default; 0 = unlimited",
  "\u5355\u6761\u8BED\u53E5\u7684\u6B7B\u7EBF\u3002\u6162\u5E93\u8DD1\u5927\u67E5\u8BE2/\u5927\u5BFC\u51FA\u65F6\u8C03\u5927\uFF1B0 \u8868\u793A\u4E0D\u9650\u5236\u5355\u6761\u8BED\u53E5\uFF08\u4ECD\u53D7\u6574\u4F53\u8C03\u7528\u9884\u7B97\u7EA6\u675F\uFF09": "Deadline for one statement. Raise it for big queries/exports on slow databases; 0 removes the per-statement ceiling (the overall call budget still applies).",
  "\u9ED8\u8BA4\u5404\u81EA\u4E00\u6761\u72EC\u7ACB\u901A\u9053\uFF1B\u52FE\u9009\u540E\u672C\u680F\u5C06\u52A0\u5165\u5DF2\u6253\u5F00\u7684\u90A3\u6761\u8FDE\u63A5\uFF0C\u4E0E\u53E6\u4E00\u680F\u5171\u7528\u540C\u4E00\u4E2A\u7EC8\u7AEF": "Each pane gets its own channel by default; tick this to join the connection already open in this pane and share one terminal",
  "\u9ED8\u8BA4\u9879\u76EE\u76EE\u5F55": "Default project directory",
  "\u767B\u5F55\u547D\u4EE4\uFF08\u53EF\u9009\uFF09": "Login command (optional)",
  "\u8BBE\u7F6E\u540E\u7EC8\u7AEF\u4EE5\u8BE5\u547D\u4EE4\u4F5C\u4E3A\u767B\u5F55\u4F1A\u8BDD\u6253\u5F00\uFF0C\u66FF\u4EE3\u670D\u52A1\u5668\u9ED8\u8BA4 shell": "When set, the terminal opens with this command as the login session instead of the server's default shell",
  "\u4F8B\u5982 bash -l": "e.g. bash -l",
  "\u8BE5\u8BBE\u5907\u4E0D\u652F\u6301 exec \u901A\u9053\uFF08\u7F51\u7EDC CLI \u8BBE\u5907\uFF0C\u5982\u534E\u4E3A VRP / \u534E\u4E09 Comware\uFF09\uFF0C\u4E14\u5F53\u524D\u6CA1\u6709\u6253\u5F00\u7684\u4EA4\u4E92\u7EC8\u7AEF\u3002\u8BF7\u5148\u5728\u53F3\u4FA7 SSH \u9762\u677F\u6253\u5F00\u8BE5\u8BBE\u5907\u7684\u7EC8\u7AEF\uFF0C\u518D\u91CD\u8BD5 ssh_exec\uFF1B\u6216\u5728\u7EC8\u7AEF\u624B\u52A8\u6267\u884C\u547D\u4EE4\u3002": "This device has no exec channel (network-CLI devices such as Huawei VRP / H3C Comware), and there is no open interactive terminal. Open the device's terminal in the right-side SSH panel and retry ssh_exec, or run the command manually in the terminal.",
  "\u8BE5\u7F51\u7EDC\u8BBE\u5907\u7684\u4E0A\u4E00\u6761\u67E5\u8BE2\u5C1A\u672A\u5B8C\u6210\uFF0C\u8BF7\u7A0D\u5019\u518D\u8BD5": "The previous query on this network device has not finished yet; try again shortly.",
  "\u65E0\u6CD5\u5728\u7EC8\u7AEF\u6267\u884C\u8BE5\u547D\u4EE4\uFF1A${screened.reason}": "Cannot run this command in the terminal: ${screened.reason}",
  "\u672A\u80FD\u5728\u7EC8\u7AEF\u5C3E\u90E8\u8BC6\u522B\u7F51\u7EDC CLI \u63D0\u793A\u7B26\uFF08\u652F\u6301 VRP/Comware \u7684 <\u4E3B\u673A\u540D> \u4E0E [\u89C6\u56FE\u540D]\uFF0CCisco \u7684 \u4E3B\u673A\u540D> \u4E0E \u4E3B\u673A\u540D#\uFF09\u3002\u8BF7\u786E\u8BA4\u7EC8\u7AEF\u7A7A\u95F2\u5E76\u505C\u5728\u63D0\u793A\u7B26\u4E0A\u540E\u91CD\u8BD5\u3002": "Could not recognise a network-CLI prompt at the end of the terminal (supported: VRP/Comware <hostname> and [view], Cisco hostname> and hostname#). Make sure the terminal is idle at a prompt and retry.",
  "\u7EC8\u7AEF\u5206\u9875\u8BF7\u6C42\u8D85\u8FC7 200 \u6B21\uFF0C\u67E5\u8BE2\u5DF2\u4E2D\u6B62": "The terminal requested more than 200 pages; the query was aborted.",
  "\u547D\u4EE4\u4E3A\u7A7A": "The command is empty",
  "\u547D\u4EE4\u8D85\u8FC7 512 \u5B57\u7B26": "The command exceeds 512 characters",
  "\u547D\u4EE4\u5305\u542B\u63A7\u5236\u5B57\u7B26\u6216\u6362\u884C": "The command contains control characters or line breaks",
  "\u5728\u9ED8\u8BA4 shell \u4E0D\u517C\u5BB9\u7684\u670D\u52A1\u5668\uFF08\u5982 zsh\uFF09\u4E0A\u586B bash -l \u53EF\u4E34\u65F6\u6539\u7528 bash\uFF1B\u547D\u4EE4\u5373\u6574\u4E2A\u767B\u5F55\u4F1A\u8BDD\uFF0C\u60F3\u8981\u6B63\u5E38 profile \u52A0\u8F7D\u8BF7\u5E26 -l\uFF1B\u7559\u7A7A\u6309\u670D\u52A1\u5668\u9ED8\u8BA4\u3002": "On servers whose default shell is incompatible (e.g. zsh), enter bash -l to use bash temporarily. The command IS the whole login session \u2014 include -l for normal profile loading. Leave empty for the server default.",
  "\u76EE\u6807\u670D\u52A1\u5668\uFF08\u6BCF\u6B21\u624B\u52A8\u52FE\u9009\uFF09": "Target servers (ticked manually each time)",
  "\u76EE\u5F55\u5FC5\u987B\u662F\u7EDD\u5BF9\u8DEF\u5F84\uFF0C\u4E14\u4E0D\u80FD\u5305\u542B\u63A7\u5236\u5B57\u7B26": "The directory must be an absolute path and must not contain control characters",
  '\u6279\u91CF\u4EFB\u52A1 "${request.batchId}" \u4E0D\u5B58\u5728\u6216\u5DF2\u6267\u884C': 'Batch task "${request.batchId}" does not exist or has already run',
  "\u6279\u91CF\u5220\u9664\u6587\u4EF6": "Delete files in bulk",
  "\u6279\u91CF\u6267\u884C": "Run in batch",
  "\u542F\u52A8": "Start",
  "\u542F\u52A8\u4E2D\u2026": "Starting\u2026",
  "\u542F\u7528\u5931\u8D25\u3002": "Enabling failed.",
  "\u5207\u6362 Agent \u76EE\u6807\u5931\u8D25\uFF1A${message}": "Could not switch the agent's target: ${message}",
  "\u5207\u6362 Agent \u76EE\u6807\u5931\u8D25\uFF1A\u5BBF\u4E3B\u7AEF\u4ECD\u662F\u65E7\u7248\u672C\uFF08\u6CA1\u6709 selectConnection \u63A5\u53E3\uFF09\uFF0C\u91CD\u542F dsh web / DSH.app \u540E\u5373\u53EF\u751F\u6548": "Could not switch the agent's target: the host half is still an older version (no selectConnection interface). Restart dsh web / DSH.app to pick it up.",
  "\u6E05\u9664": "Clear",
  "\u6E05\u9664\u5DF2\u4FDD\u5B58\u7684\u7B2C\u4E8C\u56E0\u7D20": "Clear the saved second factor",
  "\u6E05\u9664\u5DF2\u4FDD\u5B58\u7684\u8BA4\u8BC1\u4FE1\u606F": "Clear the saved credentials",
  "\u6E05\u9664\u5DF2\u4FDD\u5B58\u7684\u79C1\u94A5\u53E3\u4EE4": "Clear the saved private key passphrase",
  "\u6E05\u7406\u7A7A\u65E5\u5FD7": "Clean up empty logs",
  "\u8BF7\u8FDE\u63A5\u670D\u52A1\u5668": "Connect to a server first",
  "\u8BF7\u53BB\u6389\u8BED\u53E5\u672B\u5C3E\u7684 FORMAT \u5B50\u53E5\uFF1A\u5BFC\u51FA\u683C\u5F0F\u7531 db_query/db_export \u81EA\u884C\u6307\u5B9A": "Remove the trailing FORMAT clause: db_query/db_export choose the export format themselves",
  "\u8BF7\u586B\u5199 collection": "Enter a collection",
  "\u8BF7\u586B\u5199\u5FEB\u6377\u547D\u4EE4\u7684\u540D\u79F0\u548C\u547D\u4EE4\u5185\u5BB9": "Enter a name and a command for the snippet",
  "\u8BF7\u586B\u5199\u540D\u79F0\u3001\u4E3B\u673A\u548C\u7528\u6237\u540D": "Enter a name, host and username",
  "\u8BF7\u586B\u5199\u540D\u79F0\u3001\u4E3B\u673A\u548C\u7528\u6237\u540D\uFF08\u540D\u79F0\u4F1A\u7528\u4E8E\u4FDD\u5B58\u7684\u8D44\u6E90\uFF09": "Enter a name, host and username (the name is used for the saved resource)",
  "\u8BF7\u8F93\u5165\u5BC6\u7801\u540E\u518D\u4FDD\u5B58\u5E76\u8FDE\u63A5": "Enter a password before saving and connecting",
  "\u8BF7\u586B\u5199\u51ED\u636E\u540D\u79F0": "Enter a credential name",
  "\u8BF7\u5148\u6253\u5F00\u5F53\u524D\u670D\u52A1\u5668\u7684\u7EC8\u7AEF\uFF0C\u518D\u4F7F\u7528 cd": "Open a terminal for the current server first, then use cd",
  "\u8BF7\u5148\u6253\u5F00\u5F53\u524D\u670D\u52A1\u5668\u7684\u7EC8\u7AEF\uFF0C\u518D\u586B\u5165\u5FEB\u6377\u547D\u4EE4": "Open a terminal for the current server first, then fill in the snippet",
  "\u8BF7\u5148\u7ED3\u675F\u524D\u53F0\u7A0B\u5E8F\u3001\u6E05\u7A7A\u672A\u63D0\u4EA4\u8F93\u5165\uFF0C\u5E76\u4EC5\u4FDD\u7559\u4E00\u4E2A\u4EA4\u4E92\u7EC8\u7AEF": "Finish the foreground program, clear unsubmitted input, and keep exactly one interactive terminal",
  "\u8BF7\u5148\u8FDE\u63A5\u670D\u52A1\u5668\uFF1B\u4F60\u4ECD\u53EF\u6D4F\u89C8\u548C\u641C\u7D22\u5185\u7F6E\u547D\u4EE4\u3002": "Connect to a server first; you can still browse and search the built-in commands.",
  "\u8BF7\u9009\u62E9\u6BCF\u53F0\u8DF3\u677F\u670D\u52A1\u5668": "Choose a server for every jump hop",
  "\u8BF7\u9009\u62E9\u547D\u4EE4\u9002\u7528\u7684\u5206\u7EC4\u6216\u670D\u52A1\u5668": "Choose the group or server the command applies to",
  "\u53D6\u6D88": "Cancel",
  "\u53D6\u6D88 (Esc)": "Cancel (Esc)",
  "\u53D6\u6D88\u8FDE\u63A5": "Cancel connect",
  "\u53D6\u6D88\u8FDE\u63A5 ${x}": "Cancel connecting to ${x}",
  "\u53D6\u6D88\u6536\u85CF ${path}": "Remove ${path} from favorites",
  "\u53D6\u6D88\u6536\u85CF\u5F53\u524D\u76EE\u5F55": "Remove this directory from favorites",
  "\u5168\u9009": "Select all",
  "\u5168\u9009 / \u53D6\u6D88\u5168\u9009": "Select all / deselect all",
  "\u786E\u5B9A\u5220\u9664\u8FDC\u7A0B\u8DEF\u5F84 ${joinPath(cwd, entry.name)} \uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002": "Delete the remote path ${joinPath(cwd, entry.name)}? This cannot be undone.",
  "\u8BA4\u8BC1\u65B9\u5F0F": "Authentication",
  "\u65E5\u5FD7": "Logs",
  "\u65E5\u5FD7\uFF1A\u67E5\u770B\u672B\u5C3E 100 \u884C": "Logs: last 100 lines",
  "\u65E5\u5FD7\uFF1A\u6301\u7EED\u8DDF\u8E2A": "Logs: follow",
  "\u65E5\u5FD7\uFF1A\u7B5B\u9009\u9519\u8BEF": "Logs: filter errors",
  "\u5220\u9664 ${empty.length} \u6761 0 \u5B57\u8282\u7684\u4F1A\u8BDD\u65E5\u5FD7\uFF1F": "Delete ${empty.length} empty (0-byte) session logs?",
  "\u5220\u9664 ${item.name}": "Delete ${item.name}",
  "\u5220\u9664 ${log.sessionId}": "Delete ${log.sessionId}",
  "\u5220\u9664 ${profile.name}": "Delete ${profile.name}",
  "\u5220\u9664 ${x}:${y} \u7684\u4FE1\u4EFB\u8BB0\u5F55": "Delete the trust record for ${x}:${y}",
  "\u5220\u9664 ${x}:${y} \u7684\u4FE1\u4EFB\u8BB0\u5F55\uFF1F\u6B64\u4E3B\u673A\u672A\u4FDD\u5B58\u4E3A\u8D44\u6E90\uFF0C\u5220\u9664\u540E\u5C06\u4ECE\u300C\u5DF2\u4FE1\u4EFB\u4E3B\u673A\u300D\u5217\u8868\u79FB\u9664\uFF1B\u4E0B\u6B21\u8FDE\u63A5\u5C06\u91CD\u65B0\u4FE1\u4EFB\u5176\u5F53\u524D\u6307\u7EB9\u3002": "Delete the trust record for ${x}:${y}? This host is not saved as a resource; deleting removes it from the trusted-hosts list, and the next connect will re-trust its current key.",
  "\u5220\u9664 SSH \u8D44\u6E90\u201C${profile.name}\u201D\uFF1F\u8FD9\u4F1A\u5220\u9664\u8BE5\u8D44\u6E90\u4FDD\u5B58\u7684\u51ED\u636E\uFF0C\u4F46\u4E0D\u4F1A\u65AD\u5F00\u5DF2\u7ECF\u5EFA\u7ACB\u7684\u8FDE\u63A5\u3002": "Delete the SSH resource \u201C${profile.name}\u201D? This deletes the credentials saved for it but does not close connections that are already open.",
  "\u5220\u9664\u5206\u7EC4 ${group.name}": "Delete group ${group.name}",
  "\u5220\u9664\u5206\u7EC4\u201C${group.name}\u201D\uFF1F\u5176\u4E2D ${group.profileCount} \u53F0\u670D\u52A1\u5668\u4F1A\u79FB\u5230\u201C\u672A\u5206\u7EC4\u201D\uFF0C\u4E0D\u4F1A\u65AD\u5F00\u5DF2\u5EFA\u7ACB\u7684\u8FDE\u63A5\u3002": "Delete the group \u201C${group.name}\u201D? Its ${group.profileCount} servers move to \u201CUngrouped\u201D, and open connections stay up.",
  "\u5220\u9664\u670D\u52A1\u5668": "Delete server",
  "\u5220\u9664\u5171\u4EAB\u51ED\u636E ${item.name}": "Delete shared credential ${item.name}",
  "\u5220\u9664\u5171\u4EAB\u51ED\u636E\u201C${item.name}\u201D\uFF1F\u4ECD\u88AB\u670D\u52A1\u5668\u6216\u8DF3\u677F\u673A\u5F15\u7528\u65F6\u4E0D\u4F1A\u5220\u9664\u3002": "Delete the shared credential \u201C${item.name}\u201D? It will not be deleted while servers or jump hosts still reference it.",
  "\u5220\u9664\u4F1A\u8BDD\u65E5\u5FD7 ${log.sessionId}\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002": "Delete session log ${log.sessionId}? This cannot be undone.",
  "\u5220\u9664\u5BB9\u5668\u3001\u955C\u50CF\u6216\u5377": "Delete containers, images or volumes",
  "\u5220\u9664\u6570\u636E\u5E93\u6570\u636E\u6216\u5BF9\u8C61": "Delete database data or objects",
  "\u5220\u9664\u6570\u636E\u5E93\u8D44\u6E90\u300C${profile.name}\u300D\uFF1F": "Delete the database resource \u201C${profile.name}\u201D?",
  "\u5220\u9664\u6240\u9009 ${n} \u6761\u4F1A\u8BDD\u65E5\u5FD7": "Delete the ${n} selected session logs",
  "\u5220\u9664\u6240\u9009 ${n} \u6761\u4F1A\u8BDD\u65E5\u5FD7\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002": "Delete the ${n} selected session logs? This cannot be undone.",
  "\u5220\u9664\u6240\u9009\uFF08${n}\uFF09": "Delete selected (${n})",
  "\u5220\u9664\u6240\u6709 0 \u5B57\u8282\u7684\u4F1A\u8BDD\u65E5\u5FD7": "Delete all empty (0-byte) session logs",
  "\u5220\u9664\u6587\u4EF6\u6216\u76EE\u5F55": "Delete files or directories",
  "\u5220\u9664\u6587\u4EF6\u6216\u76EE\u5F55\uFF08SFTP\uFF09": "Delete files or directories (SFTP)",
  "\u5220\u9664\u8FD9\u6761\u4FE1\u4EFB\u8BB0\u5F55\uFF08\u4EC5\u6E05\u7406\u4E34\u65F6\u4F7F\u7528\u8FC7\u7684\u4E3B\u673A\uFF09": "Delete this trust record (only cleans up hosts used temporarily)",
  "\u5220\u9664\u81EA\u5B9A\u4E49\u5FEB\u6377\u547D\u4EE4\u201C${item.name}\u201D\uFF1F": "Delete the custom snippet \u201C${item.name}\u201D?",
  "\u4E0A\u4F20": "Upload",
  "\u4E0A\u4F20\u5B8C\u6210": "Upload complete",
  "\u6B63\u5728\u4E0A\u4F20": "Uploading",
  "\u8FDC\u7AEF\u5199\u5165\u4E2D": "Finishing on remote server",
  "\u4E0A\u4F20\u5931\u8D25\uFF1A${err?.message ?? String(err)}": "Upload failed: ${err?.message ?? String(err)}",
  "\u4E0A\u4F20\u6587\u4EF6": "Upload file",
  "\u4E0A\u4F20\u6587\u4EF6\uFF08\u53EF\u591A\u9009\uFF09": "Upload files (multi-select)",
  "\u4E0A\u7EA7\u76EE\u5F55": "Parent directory",
  "\u4E0A\u4E00\u4E2A\u5339\u914D (Shift+Enter)": "Previous match (Shift+Enter)",
  "\u4E0A\u4E00\u9875": "Previous page",
  "\u5C1A\u672A\u4FE1\u4EFB\u8BE5\u4E3B\u673A\u6307\u7EB9": "This host key is not trusted yet",
  "\u5C1A\u672A\u4FE1\u4EFB\u4E3B\u673A\u6307\u7EB9": "Host key not trusted yet",
  "\u751F\u4EA7\u73AF\u5883\u8FD0\u7EF4\u79C1\u94A5": "Production ops private key",
  "\u6536\u85CF\u5F53\u524D\u76EE\u5F55": "Favorite this directory",
  "\u6536\u8D77": "Collapse",
  "\u624B\u5DE5\u66F4\u65B0": "Manual update",
  "\u9996\u6B21\u4FE1\u4EFB ${x} \xB7 \u6700\u8FD1 ${y}": "Trusted first ${x} \xB7 last seen ${y}",
  "\u6570\u636E\u5E93": "Database",
  "\u6570\u636E\u5E93\u5730\u5740": "Database host",
  "\u6570\u636E\u5E93\u8FDE\u63A5": "Database connections",
  "\u6570\u636E\u5E93\u8FDE\u63A5\u4E0E\u67E5\u8BE2": "Database connections and queries",
  "\u6570\u636E\u5E93\u540D": "Database name",
  "\u6570\u636E\u5E93\u6587\u4EF6": "Database file",
  "\u5237\u65B0": "Refresh",
  "\u5237\u65B0\u8868\u5217\u8868": "Refresh table list",
  "\u5237\u65B0\u5217\u8868": "Refresh list",
  "\u53CC\u56E0\u7D20\u8BBE\u5907\uFF08AuthenticationMethods password+publickey\uFF09\u624D\u9700\u8981\u586B\u5199": "Only needed for dual-factor devices (AuthenticationMethods password+publickey)",
  "\u53CC\u56E0\u7D20\u8BBE\u5907\u624D\u9700\u8981\u586B\u5199": "Only needed for dual-factor devices",
  "\u79C1\u94A5": "Private key",
  "\u79C1\u94A5\uFF08PEM / .key\uFF09": "Private key (PEM / .key)",
  "\u79C1\u94A5\u53E3\u4EE4": "Private key passphrase",
  "\u79C1\u94A5\u53E3\u4EE4\u4E0D\u6B63\u786E\uFF1A\u7528\u5F53\u524D\u4FDD\u5B58\u7684\u53E3\u4EE4\u89E3\u4E0D\u5F00\u8FD9\u628A\u79C1\u94A5": "Wrong key passphrase: the saved passphrase cannot decrypt this private key.",
  "\u79C1\u94A5\u662F\u52A0\u5BC6\u7684\uFF0C\u4F46\u300C\u79C1\u94A5\u53E3\u4EE4\u300D\u662F\u7A7A\u7684\u2014\u2014\u53E3\u4EE4\u6CA1\u6709\u968F\u8FDE\u63A5\u9001\u51FA\uFF0C\u8FD9\u628A\u79C1\u94A5\u89E3\u4E0D\u5F00": "The private key is encrypted but the key passphrase is empty \u2014 no passphrase was sent with the connection, so the key cannot be decrypted.",
  "\u8FD9\u628A\u79C1\u94A5\u662F\u52A0\u5BC6\u7684\uFF1A\u8BF7\u5728\u300C\u79C1\u94A5\u53E3\u4EE4\u300D\u4E2D\u586B\u5199\u751F\u6210\u5B83\u65F6\u8BBE\u7F6E\u7684\u53E3\u4EE4\u540E\u518D\u4FDD\u5B58\u2014\u2014\u300C\u5BC6\u7801\u300D/\u300C\u7B2C\u4E8C\u56E0\u7D20\u300D\u5B57\u6BB5\u4E0D\u4F1A\u7528\u6765\u89E3\u5BC6\u79C1\u94A5": 'This private key is encrypted: fill in the passphrase you set when generating it under "Key passphrase" before saving \u2014 the "Password" / "Second factor" fields are never used to decrypt the key.',
  "\u6253\u5F00\u8BE5\u670D\u52A1\u5668\uFF08\u6216\u5171\u4EAB\u51ED\u636E\uFF09\u7684\u7F16\u8F91\u8868\u5355\uFF0C\u5728\u300C\u79C1\u94A5\u53E3\u4EE4\u300D\u4E00\u680F\u586B\u5199\u751F\u6210\u79C1\u94A5\u65F6\u8BBE\u7F6E\u7684\u53E3\u4EE4\uFF0C\u4FDD\u5B58\u540E\u91CD\u8FDE": `Open this server's (or the shared credential's) edit form, enter the passphrase set when the key was generated under "Key passphrase", save, and connect again.`,
  "\u53E3\u4EE4\u586B\u5728\u300C\u5BC6\u7801\u300D\u6216\u300C\u7B2C\u4E8C\u56E0\u7D20\uFF1A\u5BC6\u7801\u300D\u91CC\u4E0D\u4F1A\u751F\u6548\uFF1A\u90A3\u662F\u767B\u5F55\u670D\u52A1\u5668\u7528\u7684\u5BC6\u7801\u69FD\uFF0C\u4E0D\u662F\u89E3\u5BC6\u79C1\u94A5\u7684\u53E3\u4EE4\u69FD": 'A passphrase typed into "Password" or "Second factor: password" has no effect: that is the login-password slot, not the key-decryption slot.',
  "\u5728\u7F16\u8F91\u8868\u5355\u7684\u300C\u79C1\u94A5\u53E3\u4EE4\u300D\u91CC\u91CD\u65B0\u8F93\u5165\u6B63\u786E\u7684\u53E3\u4EE4\u540E\u4FDD\u5B58\uFF08\u7559\u7A7A\u8868\u793A\u4FDD\u6301\u539F\u503C\uFF09": 'Re-enter the correct passphrase under "Key passphrase" in the edit form and save (leaving it blank keeps the stored value).',
  "\u65E0\u6CD5\u89E3\u6790\u8FD9\u628A\u79C1\u94A5\u7684\u683C\u5F0F": "This private key's format cannot be parsed.",
  "\u786E\u8BA4\u7C98\u8D34\u7684\u662F\u5B8C\u6574\u79C1\u94A5\uFF08\u542B\u9996\u5C3E BEGIN/END \u884C\uFF09\uFF0COpenSSH \u6216 PEM \u683C\u5F0F\uFF1B.pub \u516C\u94A5\u4E0D\u80FD\u7528\u4E8E\u767B\u5F55": "Make sure you pasted the complete key (including the BEGIN/END lines) in OpenSSH or PEM format; a .pub public key cannot be used to log in.",
  "\u79C1\u94A5\u5185\u5BB9\u4E0D\u5B8C\u6574\uFF1A\u5E94\u4EE5 -----BEGIN \u2026 PRIVATE KEY----- \u5F00\u5934\u3001-----END \u2026 PRIVATE KEY----- \u7ED3\u5C3E\uFF0C\u8BF7\u68C0\u67E5\u662F\u5426\u62F7\u8D1D\u5B8C\u6574": "The private key is incomplete: it must start with -----BEGIN \u2026 PRIVATE KEY----- and end with -----END \u2026 PRIVATE KEY-----. Check that you copied it in full.",
  "\u79C1\u94A5\u9996\u5C3E\u884C\u4E0D\u5339\u914D\uFF1ABEGIN \u662F ${begin[1]}\uFF0CEND \u662F ${end[1]}\uFF0C\u8BF7\u68C0\u67E5\u662F\u5426\u62F7\u8D1D\u5B8C\u6574": "The private key's BEGIN/END labels do not match: BEGIN is ${begin[1]}, END is ${end[1]}. Check that you copied it in full.",
  "\u79C1\u94A5\u6587\u4EF6\uFF08PEM / .key\uFF0C\u7C98\u8D34\u6216\u5BFC\u5165\uFF09": "Private key file (PEM / .key, paste or import)",
  "\u79C1\u94A5\u6587\u4EF6\u4E0D\u80FD\u8D85\u8FC7 1 MB": "The private key file must not exceed 1 MB",
  "\u79C1\u94A5\u4E3B\u4F53\u5305\u542B\u975E\u6CD5\u5B57\u7B26\uFF0C\u8BF7\u68C0\u67E5\u662F\u5426\u62F7\u8D1D\u4E86\u5B8C\u6574\u7684 PEM \u5185\u5BB9": "The private key body contains invalid characters. Check that you copied the complete PEM contents.",
  "\u79C1\u94A5\u4E3B\u4F53\u4E3A\u7A7A\uFF1A\u53EA\u6709 BEGIN/END \u9996\u5C3E\u884C\uFF0C\u8BF7\u68C0\u67E5\u662F\u5426\u62F7\u8D1D\u5B8C\u6574": "The private key body is empty: it contains only the BEGIN/END lines. Check that you copied it in full.",
  "\u677E\u5F00\u9F20\u6807\uFF1A\u4E0A\u4F20\u5230 ${cwd}": "Release to upload to ${cwd}",
  "\u641C\u7D22": "Search",
  "\u641C\u7D22\u2026": "Search\u2026",
  "\u641C\u7D22\u540D\u79F0\u6216\u547D\u4EE4\uFF0C\u4F8B\u5982\uFF1Anginx\u3001\u65E5\u5FD7\u3001docker\u2026": "Search names or commands, e.g. nginx, logs, docker\u2026",
  "\u6240\u9009\u5171\u4EAB\u51ED\u636E\u7684\u8BA4\u8BC1\u65B9\u5F0F\u4E0E\u670D\u52A1\u5668\u4E0D\u4E00\u81F4": "The selected shared credential uses a different authentication method than the server",
  "\u6240\u9009\u79C1\u94A5\u6587\u4EF6\u4E3A\u7A7A": "The chosen private key file is empty",
  "\u6240\u6709\u670D\u52A1\u5668": "All servers",
  "\u586B\u5165\u5FEB\u6377\u547D\u4EE4\u5931\u8D25\uFF1A${error?.message ?? String(error)}": "Filling in the snippet failed: ${error?.message ?? String(error)}",
  "\u8DF3\u677F\u673A\uFF08ProxyJump\uFF09": "Jump host (ProxyJump)",
  "\u8DF3\u677F\u94FE\u4E0D\u80FD\u5305\u542B\u5F53\u524D\u670D\u52A1\u5668\u6216\u91CD\u590D\u670D\u52A1\u5668": "The jump chain cannot contain the current server or duplicate servers",
  "\u8DF3\u5230 offset ${hit.offset}": "Jump to offset ${hit.offset}",
  "\u505C\u6B62": "Stop",
  "\u901A\u8FC7\u811A\u672C\u89E3\u91CA\u5668\u5220\u9664\u6587\u4EF6": "Delete files through a script interpreter",
  "\u540C\u4E00\u6761\u8DF3\u677F\u94FE\u4E0D\u80FD\u91CD\u590D\u9009\u62E9\u540C\u4E00\u53F0\u670D\u52A1\u5668": "The same server cannot appear twice in one jump chain",
  "\u9000\u51FA\u7801 ${log.exitCode}": "Exit code ${log.exitCode}",
  "\u62D6\u52A8\u8C03\u6574\u5BBD\u5EA6": "Drag to resize",
  "\u7F51\u7EDC\uFF1A\u5065\u5EB7\u68C0\u67E5": "Network: health check",
  "\u7F51\u7EDC\uFF1A\u8FDE\u901A\u6027\u6D4B\u8BD5": "Network: connectivity test",
  "\u7F51\u7EDC\uFF1A\u8DEF\u7531\u8868": "Network: routing table",
  "\u7F51\u7EDC\uFF1A\u7F51\u5361\u5730\u5740": "Network: interface addresses",
  "\u7F51\u7EDC\uFF1ADNS \u67E5\u8BE2": "Network: DNS lookup",
  "\u5FD8\u8BB0 ${host}:${port} \u7684\u4E3B\u673A\u6307\u7EB9\uFF1F\u4E0B\u6B21\u8FDE\u63A5\u5C06\u91CD\u65B0\u4FE1\u4EFB\u8BE5\u670D\u52A1\u5668\u5F53\u524D\u6307\u7EB9\u3002\u4EC5\u5F53\u670D\u52A1\u5668\u88AB\u5408\u6CD5\u91CD\u88C5/\u66F4\u6362\u65F6\u624D\u5E94\u64CD\u4F5C\u3002": "Forget the host key for ${host}:${port}? The next connection will trust whatever key the server presents. Only do this if the server was legitimately reinstalled or replaced.",
  "\u5FD8\u8BB0\u6307\u7EB9": "Forget host key",
  "\u5FD8\u8BB0\u4E2D\u2026": "Forgetting\u2026",
  "\u5371\u9669\u64CD\u4F5C": "Dangerous operation",
  "\u672A\u5206\u7EC4": "Ungrouped",
  "\u672A\u8FDE\u63A5": "Not connected",
  "\u672A\u914D\u7F6E": "Not configured",
  "\u672A\u786E\u8BA4\u7A7A\u95F2\u4EA4\u4E92 shell\uFF0C\u8BF7\u7ED3\u675F\u524D\u53F0\u7A0B\u5E8F\u540E\u91CD\u8BD5": "The interactive shell was not confirmed idle; finish the foreground program and try again",
  "\u672A\u786E\u8BA4\u7A7A\u95F2\u4EA4\u4E92 shell\uFF0C\u8BF7\u7ED3\u675F\u524D\u53F0\u7A0B\u5E8F\u540E\u91CD\u8BD5\u6216\u624B\u52A8 cd": "The interactive shell was not confirmed idle; finish the foreground program and try again, or cd manually",
  "\u672A\u9009\u62E9\u4EFB\u4F55\u670D\u52A1\u5668": "No servers selected",
  "\u672A\u77E5": "unknown",
  "\u672A\u77E5\u9519\u8BEF": "unknown error",
  "\u672A\u77E5\u4E3B\u673A": "Unknown host",
  "\u6587\u4EF6": "Files",
  "\u6587\u4EF6 ${bytes.length} \u5B57\u8282\uFF0C\u8D85\u8FC7 ${Math.round(MAX_EDITABLE_BYTES / 1024 / 1024)} MB \u7684\u7F16\u8F91\u4E0A\u9650\uFF1B\u8BF7\u4E0B\u8F7D\u540E\u7F16\u8F91\u6216\u6539\u7528\u547D\u4EE4\u884C\u5DE5\u5177": "The file is ${bytes.length} bytes, over the ${Math.round(MAX_EDITABLE_BYTES / 1024 / 1024)} MB editing limit; download it and edit locally, or use a command-line tool",
  "\u6587\u4EF6 ${formatSize(stat.size)} \u8D85\u8FC7 ${MAX_EDITABLE_BYTES / 1024 / 1024} MB \u7684\u7F16\u8F91\u4E0A\u9650\uFF0C\u8BF7\u4E0B\u8F7D\u540E\u7F16\u8F91": "The file ${formatSize(stat.size)} exceeds the ${MAX_EDITABLE_BYTES / 1024 / 1024} MB editing limit; download it and edit locally",
  "\u6587\u4EF6\uFF1A\u67E5\u627E 30 \u5929\u524D\u6587\u4EF6": "Files: find files older than 30 days",
  "\u6587\u4EF6\uFF1A\u8BE6\u7EC6\u5217\u51FA\u76EE\u5F55": "Files: long listing of a directory",
  "\u6587\u4EF6\u8D85\u8FC7\u8BFB\u53D6\u4E0A\u9650\uFF08${value.bytes} \u5B57\u8282\uFF09\uFF0C\u672A\u4E0B\u8F7D\u3002": "The file exceeds the read limit (${value.bytes} bytes); not downloaded.",
  "\u6587\u4EF6\u8D85\u8FC7\u8BFB\u53D6\u4E0A\u9650\uFF08${value.bytes} \u5B57\u8282\uFF09\uFF0C\u5DF2\u622A\u65AD\u2014\u2014\u8BF7\u7528\u5BF9\u8BDD\u91CC\u7684 sftp_read \u6307\u5B9A\u66F4\u5927 max_bytes": "The file exceeds the read limit (${value.bytes} bytes) and was truncated \u2014 use sftp_read in the conversation with a larger max_bytes",
  "\u65E0\u6CD5\u4FDD\u5B58\u51ED\u636E": "Could not save the credentials",
  "\u65E0\u6CD5\u4FDD\u5B58\u79C1\u94A5\u53E3\u4EE4": "Could not save the private key passphrase",
  "\u65E0\u6CD5\u8BFB\u53D6\u5F53\u524D\u63D2\u4EF6\u7248\u672C\u3002": "Cannot read the installed plugin version.",
  "\u65E0\u6CD5\u8BFB\u53D6\u79C1\u94A5\u6587\u4EF6": "Could not read the private key file",
  "\u65E0\u6CD5\u590D\u5236\u4E3B\u673A\u6307\u7EB9": "Could not copy the host key",
  "\u65E0\u6CD5\u6E05\u9664\u51ED\u636E": "Could not clear the credentials",
  "\u65E0\u6CD5\u786E\u8BA4\u6B64 shell \u7684\u7A7A\u95F2\u72B6\u6001\uFF0C\u8BF7\u5728\u7EC8\u7AEF\u624B\u52A8\u542F\u7528": "Could not confirm that this shell is idle; enable it manually in the terminal",
  "\u65E0\u6CD5\u786E\u8BA4\u6B64 shell \u7684\u7A7A\u95F2\u72B6\u6001\uFF0C\u8BF7\u5728\u7EC8\u7AEF\u624B\u52A8\u5207\u6362\u76EE\u5F55": "Could not confirm that this shell is idle; change directory manually in the terminal",
  "\u65E0\u6CD5\u5237\u65B0 SSH \u8FDE\u63A5\u5217\u8868\uFF1A${error?.message ?? String(error)}": "Could not refresh the SSH connection list: ${error?.message ?? String(error)}",
  "\u65E0\u5339\u914D": "no match",
  "\u7CFB\u7EDF\uFF1A\u53D1\u884C\u7248\u4FE1\u606F": "System: distribution info",
  "\u7CFB\u7EDF\uFF1A\u5185\u6838\u4FE1\u606F": "System: kernel info",
  "\u4E0B\u4E00\u4E2A\u5339\u914D (Enter)": "Next match (Enter)",
  "\u4E0B\u4E00\u9875": "Next page",
  "\u4E0B\u8F7D": "Download",
  "\u4E0B\u8F7D\u6587\u4EF6": "Download file",
  "\u9879\u76EE\uFF1A${x}": "Project: ${x}",
  "\u9500\u6BC1\u5DF2\u90E8\u7F72\u8D44\u6E90": "Destroy deployed resources",
  '\u5199\u5165 ${target} \u5931\u8D25\uFF1A${written?.error?.message ?? "\u672A\u77E5\u9519\u8BEF"}': 'Writing ${target} failed: ${written?.error?.message ?? "unknown error"}',
  "\u65B0\u5EFA\u8FDE\u63A5": "New connection",
  "\u65B0\u5EFA\u76EE\u5F55": "New folder",
  "\u65B0\u5EFA\u6570\u636E\u5E93\u8FDE\u63A5": "New database connection",
  "\u65B0\u5EFA\u8F6C\u53D1": "New tunnel",
  "\u65B0\u76EE\u5F55\u540D": "New folder name",
  "\u65B0\u589E SSH \u8D44\u6E90": "Add SSH resource",
  "\u65B0\u589E\u670D\u52A1\u5668": "Add server",
  "\u65B0\u589E\u5171\u4EAB\u51ED\u636E": "Add shared credential",
  "\u9009\u62E9\u6B64\u65E5\u5FD7\u4EE5\u4FBF\u6279\u91CF\u5220\u9664": "Select this log for batch delete",
  "\u9009\u62E9\u5206\u7EC4": "Select a group",
  "\u9009\u62E9\u670D\u52A1\u5668": "Select a server",
  "\u9009\u62E9\u79C1\u94A5\u6587\u4EF6": "Choose a private key file",
  "\u9009\u62E9\u8981\u4E0A\u4F20\u7684\u6587\u672C\u6587\u4EF6\u2026": "Choose a text file to upload\u2026",
  "\u9009\u62E9\u4E00\u53F0\u670D\u52A1\u5668\u2026": "Choose a server\u2026",
  "\u9009\u62E9\u5DF2\u4FDD\u5B58\u670D\u52A1\u5668": "Choose a saved server",
  "\u9009\u62E9\u5DE6\u4FA7\u8FDE\u63A5\uFF0C\u6216\u70B9\u300C\uFF0B\u300D\u65B0\u5EFA": "Select a connection on the left, or click \u201C+\u201D to add one",
  "\u9009\u62E9\u5DE6\u4FA7\u4E00\u6761\u4F1A\u8BDD\u67E5\u770B\u5185\u5BB9": "Select a session on the left to view it",
  "\u4E25\u683C\uFF08\u62D2\u7EDD\u672A\u77E5\u4E3B\u673A\uFF09": "Strict (reject unknown hosts)",
  "\u4E5F\u53EF\u5C06 PEM / \u79C1\u94A5\u6587\u4EF6\u62D6\u5165\u6B64\u7A97\u53E3\u3002": "You can also drag a PEM / private key file into this window.",
  "\u79FB\u9664": "Remove",
  "\u5DF2\u5F00\u542F SSH Agent \u8F6C\u53D1\uFF0C\u4F46\u672C\u673A\u6CA1\u6709\u8FD0\u884C ssh-agent\uFF08SSH_AUTH_SOCK \u672A\u8BBE\u7F6E\uFF09\uFF1B\u542F\u52A8\u7CFB\u7EDF\u7684 ssh-agent \u5E76\u52A0\u8F7D\u5BC6\u94A5\u540E\u91CD\u8BD5": "SSH agent forwarding is enabled, but no local ssh-agent is running (SSH_AUTH_SOCK is unset); start the system ssh-agent, load your keys, and retry",
  "\u5DF2\u4FDD\u5B58": "Saved",
  "\u5DF2\u4FDD\u5B58\uFF1B\u7559\u7A7A\u4FDD\u6301\u4E0D\u53D8": "Saved; leave empty to keep it unchanged",
  "\u5DF2\u4FDD\u5B58\u7684\u670D\u52A1\u5668\uFF08\u5355\u9009\u8FDE\u63A5\uFF09": "Saved servers (pick one to connect)",
  "\u5DF2\u521B\u5EFA\u6279\u91CF\u4EFB\u52A1\uFF0C\u8BF7\u5728\u53F3\u4FA7 SSH \u9762\u677F\u52FE\u9009\u670D\u52A1\u5668\u540E\u6267\u884C\uFF1A${value.command}\uFF08\u4EFB\u52A1 ${value.batchId}\uFF09": "Batch task created; tick the servers in the SSH panel on the right and run it: ${value.command} (task ${value.batchId})",
  "\u5DF2\u521B\u5EFA\u6279\u91CF\u4EFB\u52A1\uFF08\u5371\u9669\u547D\u4EE4\uFF0C\u7B49\u5F85\u64CD\u4F5C\u8005\u5728\u9762\u677F\u786E\u8BA4\uFF09\uFF1A${value.command}": "Batch task created (dangerous command; waiting for the operator to confirm it in the panel): ${value.command}",
  "\u5DF2\u5BFC\u51FA ${value.rows} \u884C\u5230\u670D\u52A1\u5668\u6587\u4EF6\uFF1A\\n${value.path}\\n\\n\u53EF\u5728\u53F3\u4FA7 SSH \u9762\u677F\u7684 SFTP \u4E2D\u4E0B\u8F7D\u3002": "Exported ${value.rows}  rows to the server file: \\n${value.path}\\n\\nDownload it with SFTP in the SSH panel on the right.",
  "\u5DF2\u5BFC\u5165\uFF1A${keyFileName}": "Imported: ${keyFileName}",
  "\u5DF2\u590D\u5236": "Copied",
  "\u5DF2\u9694\u79BB\u6539\u540D\uFF08\u6570\u636E\u672A\u5220\u9664\uFF0C\u53EF\u968F\u65F6\u6539\u56DE\uFF09\u3002\u5F7B\u5E95\u5220\u9664\u8BF7\u7531\u64CD\u4F5C\u8005\u5728\u6570\u636E\u5E93\u9762\u677F\u6267\u884C\uFF1ADROP TABLE ${renamed.renamedTo}": "Quarantined by renaming (no data was deleted; it can be renamed back at any time). For a real deletion the operator must run this in the database panel: DROP TABLE ${renamed.renamedTo}",
  "\u5DF2\u66F4\u65B0\u5230 v${v}\uFF0C\u91CD\u542F DSH \u540E\u751F\u6548\u3002": "Updated to v${v}; restart DSH to apply.",
  "\u5DF2\u7ED3\u675F": "Finished",
  "\u5DF2\u62D2\u7EDD\u975E\u672C\u673A\u540C\u6E90\u66F4\u65B0\u8BF7\u6C42\u3002": "Rejected a non-local, non-same-origin update request.",
  "\u5DF2\u8FDE\u63A5": "Connected",
  "\u5DF2\u8FDE\u63A5\uFF0C\u4F46\u65E0\u6CD5\u81EA\u52A8\u6253\u5F00\u7EC8\u7AEF\uFF1A${sessionError?.message ?? String(sessionError)}": "Connected, but the terminal could not be opened automatically: ${sessionError?.message ?? String(sessionError)}",
  '\u5DF2\u8FDE\u63A5\u4FDD\u5B58\u7684\u670D\u52A1\u5668\u300C${value.name}\u300D\uFF08${value.username}@${value.host}:${value.port}\uFF0Cid: ${value.connectionId}\uFF09\uFF0C\u5E76\u5DF2\u8BBE\u4E3A\u5F53\u524D SSH \u8FDE\u63A5\uFF0C\u540E\u7EED ssh_exec \u7B49\u5DE5\u5177\u9ED8\u8BA4\u4F5C\u7528\u4E8E\u8FD9\u53F0\u673A\u5668\u3002${value.reused ? "\u590D\u7528\u4E86\u8BE5\u670D\u52A1\u5668\u5DF2\u6709\u7684\u8FDE\u63A5\u3002" : ""}${value.terminalOpened ? "\u5DF2\u4E3A\u5B83\u6253\u5F00\u7EC8\u7AEF\u4F1A\u8BDD\uFF08\u53EF\u5728\u53F3\u4FA7 SSH \u9762\u677F\u67E5\u770B\u8BE5\u673A\u5668\uFF09\u3002" : ""}': 'Connected to the saved server \u201C${value.name}\u201D (${value.username}@${value.host}:${value.port}, id: ${value.connectionId}) and made it the active SSH connection, so ssh_exec and similar tools act on this machine by default.${value.reused ? " Reused the server\'s existing connection." : ""}${value.terminalOpened ? " A terminal session was opened for it (see the machine in the SSH panel on the right)." : ""}',
  "\u5DF2\u5F55\u5236\u7684\u4F1A\u8BDD\u65E5\u5FD7\uFF08\u53EF\u641C\u7D22\u3001\u4E0B\u8F7D\uFF09": "Recorded session logs (searchable, downloadable)",
  "\u5DF2\u662F\u6700\u65B0\u7248\u672C": "Up to date",
  "\u5DF2\u4E3A\u5B83\u6253\u5F00\u7EC8\u7AEF\u4F1A\u8BDD\uFF08\u53EF\u5728\u53F3\u4FA7 SSH \u9762\u677F\u67E5\u770B\u8BE5\u673A\u5668\uFF09\u3002": " A terminal session was opened for it (see the machine in the SSH panel on the right).",
  "\u5DF2\u4FE1\u4EFB\u4E3B\u673A\uFF08\u672A\u4FDD\u5B58\u4E3A\u8D44\u6E90\uFF09": "Trusted hosts (not saved as resources)",
  "\u5DF2\u4FE1\u4EFB\u4E3B\u673A\u6307\u7EB9\uFF08${kh.algorithm}\uFF09\xB7 \u70B9\u51FB\u67E5\u770B/\u590D\u5236/\u5FD8\u8BB0": "Host key trusted (${kh.algorithm}) \xB7 click to view / copy / forget",
  "\u5DF2\u5728\u4F1A\u8BDD ${value.sessionId} \u542F\u7528 shell integration\uFF1B\u6B64\u540E ssh_terminal_context \u4F1A\u5E26\u4E0A cwd/\u9000\u51FA\u7801/\u63D0\u793A\u7B26\u72B6\u6001\u3002": "Shell integration is enabled in session ${value.sessionId}; from now on ssh_terminal_context reports cwd, exit code and prompt state.",
  '\u5DF2\u81EA\u52A8\u5907\u4EFD\uFF08\u8BEF\u5220\u53EF\u4ECE\u4E0B\u5217\u6587\u4EF6\u6062\u590D\uFF09\uFF1A\\n${backup.map(describeBackupEntry).join("\\n")}': 'Automatically backed up (recover from these files if something is deleted by mistake):\\n${backup.map(describeBackupEntry).join("\\n")}',
  "\u5F15\u64CE ${record.type} \u4E0D\u652F\u6301\u9694\u79BB\u6539\u540D": "The ${record.type} engine does not support quarantine renaming",
  "\u9690\u85CF\u7ED3\u6784": "Hide structure",
  '\u5F71\u54CD ${value.affectedRows} \u884C${value.insertId !== undefined ? ` \xB7 insertId=${value.insertId}` : ""} \xB7 ${Date.now() - startedAt}ms': 'Affected ${value.affectedRows} rows${value.insertId !== undefined ? ` \xB7 insertId=${value.insertId}` : ""} \xB7 ${Date.now() - startedAt}ms',
  "\u7528\u6237\u540D": "Username",
  "\u9884\u89C8 ${name}": "Preview ${name}",
  "\u8FDC\u7A0B": "Remote",
  "\u8FDC\u7A0B\u76EE\u6807\u7AEF\u53E3": "Remote target port",
  "\u8FDC\u7A0B\u76EE\u6807\u4E3B\u673A": "Remote target host",
  "\u8FDC\u7A0B\u8F6C\u53D1\uFF08\u670D\u52A1\u5668 \u2192 \u672C\u673A\uFF09": "Remote forward (server \u2192 this machine)",
  "\u8FDC\u7AEF\u5B8C\u6574\u76EE\u6807\u8DEF\u5F84\uFF0C\u4F8B\u5982 /tmp/report.zip": "Full remote destination path, e.g. /tmp/report.zip",
  "\u8FDC\u7AEF\u5B8C\u6574\u6587\u4EF6\u8DEF\u5F84\uFF0C\u4F8B\u5982 /var/log/app.log": "Full remote file path, e.g. /var/log/app.log",
  "\u7EA6 ${n} \u884C": "~ ${n} rows",
  "\u8FD0\u884C\u7248\u672C": "Running version",
  "\u5728\u6587\u672C\u7F16\u8F91\u5668\u4E2D\u6253\u5F00\uFF08\u4E0A\u9650 10 MB\uFF09": "Open in the text editor (10 MB limit)",
  "\u5728\u53F3\u4FA7\u7EC8\u7AEF cd \u5230\u6B64\u76EE\u5F55": "cd to this directory in the terminal on the right",
  "\u5728\u7EC8\u7AEF cd \u5230 ${joinPath(cwd, entry.name)}": "cd to ${joinPath(cwd, entry.name)} in the terminal",
  "\u5728\u7EC8\u7AEF\u91CC\u67E5\u627E": "Find in terminal",
  "\u6EDA\u52A8\u5230\u9876\u90E8": "Scroll to top",
  "\u6EDA\u52A8\u5230\u5E95\u90E8\uFF08\u6700\u65B0\u8F93\u51FA\uFF09": "Scroll to bottom (latest output)",
  "\u5728\u7EC8\u7AEF\u91CC\u67E5\u627E\u2026": "Find in terminal\u2026",
  "\u5728\u7EC8\u7AEF\u91CC\u67E5\u627E\uFF08${searchShortcutLabel(isMacPlatform(globalThis.navigator?.platform ?? globalThis.navigator?.userAgent))}\uFF09": "Find in terminal (${searchShortcutLabel(isMacPlatform(globalThis.navigator?.platform ?? globalThis.navigator?.userAgent))})",
  "\u6682\u65F6\u65E0\u6CD5\u83B7\u53D6\u6700\u65B0\u7248\u672C\u3002": "Cannot fetch the latest version right now.",
  "\u6682\u65E0\u8F6C\u53D1\u3002\u70B9\u300C\uFF0B\u300D\u65B0\u5EFA\uFF0C\u6216\u5728\u5BF9\u8BDD\u91CC\u8BA9\u6211\u7528 tunnel_start \u5EFA\u7ACB\u3002": "No tunnels yet. Click \u201C+\u201D to add one, or ask me in the conversation to create one with tunnel_start.",
  "\u5C55\u5F00": "Expand",
  "\u6298\u53E0": "Collapse",
  "\u8FD9\u4E2A\u5206\u7EC4\u8FD8\u6CA1\u6709\u670D\u52A1\u5668\u3002": "This group has no servers yet.",
  "\u6B63\u5728\u4FDD\u5B58\u5E76\u8FDE\u63A5\u2026": "Saving and connecting\u2026",
  "\u6B63\u5728\u8FDE\u63A5\u670D\u52A1\u5668\uFF0C\u6700\u591A\u9700\u8981 20 \u79D2\u2026": "Connecting to the server; this can take up to 20 seconds\u2026",
  "\u6267\u884C": "Run",
  "\u6267\u884C\uFF08${Object.values(selected).filter(Boolean).length} \u53F0\uFF09": "Run (${Object.values(selected).filter(Boolean).length} servers)",
  "\u6267\u884C\u4E2D\u2026": "Running\u2026",
  "\u53EA\u8BFB\u67E5\u8BE2\u4E0D\u5141\u8BB8\u4EE5 \u201C${verb}\u201D \u5F00\u5934\u7684\u8BED\u53E5\uFF08\u4EC5\u5141\u8BB8 SELECT/SHOW/DESCRIBE/EXPLAIN/WITH\uFF09": "A read-only query may not start with \u201C${verb}\u201D (only SELECT/SHOW/DESCRIBE/EXPLAIN/WITH are allowed)",
  "\u53EA\u8BFB\u67E5\u8BE2\u4E2D\u4E0D\u5141\u8BB8\u51FA\u73B0 ${token.word}\uFF1B\u5982\u9700\u53D8\u66F4\u8BF7\u8D70 db_execute\uFF08\u9AD8\u5371\u4F1A\u8F6C\u4EBA\u5DE5\u786E\u8BA4\uFF09\u6216\u6570\u636E\u5E93\u9762\u677F": "A read-only query may not contain ${token.word}; to make changes use db_execute (high-risk ones go to human confirmation) or the database panel",
  "\u6307\u5B9A\u5206\u7EC4": "Specific group",
  "\u6307\u5B9A\u670D\u52A1\u5668": "Specific server",
  "\u7EC8\u7AEF": "Terminal",
  "\u7EC8\u7AEF\u8F93\u5165\u5DF2\u53D8\u5316\uFF0C\u8BF7\u68C0\u67E5\u540E\u91CD\u8BD5": "The terminal input changed; review it and retry",
  "\u7EC8\u7AEF\u72B6\u6001\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u8BD5": "The terminal state changed; try again",
  "\u91CD\u547D\u540D": "Rename",
  "\u91CD\u547D\u540D\u6570\u636E\u5E93\u8D44\u6E90": "Rename database resource",
  "\u7F16\u8F91\u8FDE\u63A5": "Edit connection",
  "\u7F16\u8F91\u8FDE\u63A5 ${p.name}": "Edit connection ${p.name}",
  "\u7F16\u8F91\u6570\u636E\u5E93\u8FDE\u63A5": "Edit database connection",
  "\u4FDD\u5B58\u540E\u5BF9\u4E0B\u6B21\u8FDE\u63A5\u751F\u6548\uFF0C\u5F53\u524D\u8FDE\u63A5\u4E0D\u53D7\u5F71\u54CD\u3002": "Changes apply on the next connection; the current connection is unaffected.",
  "\u7559\u7A7A\u4FDD\u7559\u539F\u5BC6\u7801": "Leave blank to keep the existing password",
  "\u91CD\u542F\u6216\u5173\u95ED\u670D\u52A1\u5668": "Reboot or shut down the server",
  "\u91CD\u65B0\u68C0\u67E5": "Re-check",
  "\u4E3B\u673A": "Host",
  "\u4E3B\u673A\u6307\u7EB9 \xB7 ${x}:${y}": "Host key \xB7 ${x}:${y}",
  "\u4E3B\u673A\u6307\u7EB9\u6821\u9A8C": "Host key checking",
  "\u8F6C\u53D1": "Tunnels",
  "\u8F6C\u53D1\u672C\u673A ssh-agent\uFF08\u9700\u672C\u673A\u5DF2\u8FD0\u884C\uFF09": "Forward the local ssh-agent (the agent must be running)",
  "\u81EA\u5B9A\u4E49": "Custom",
  "\u81EA\u52A8\u66F4\u65B0": "Auto-update",
  "\u81EA\u52A8\u66F4\u65B0\u5931\u8D25\u65F6\uFF0C\u53EF\u5728\u5F53\u524D DSH \u7EC8\u7AEF\u6267\u884C\u4EE5\u4E0B\u547D\u4EE4\uFF0C\u5B8C\u6210\u540E\u91CD\u542F DSH\u3002": "If auto-update fails, run the command below in a DSH terminal, then restart DSH.",
  "\u6700\u65B0\u7248\u672C": "Latest version",
  "Agent \u7684 ssh_exec / sftp_* / tunnel_* \u9ED8\u8BA4\u4F5C\u7528\u4E8E\u6B64\u8FDE\u63A5\uFF1B\u70B9\u51FB\u5176\u4ED6\u680F\u53EF\u5207\u6362": "The agent's ssh_exec / sftp_* / tunnel_* act on this connection by default; click another pane to switch",
  "Agent \u6B63\u5728\u4F7F\u7528\u6B64\u8FDE\u63A5": "The agent is using this connection",
  "AI \u81EA\u52A8\u8FDE\u63A5": "AI auto-connect",
  "\uFF08\u6279\u51C6\u540E\u5B9E\u9645\u6267\u884C\u7684\u662F\u79FB\u5165\u56DE\u6536\u7AD9\u7684\u53EF\u9006\u64CD\u4F5C\uFF0C\u4E0D\u4F1A\u771F\u5220\uFF09": "(on approval the reversible move to trash is what actually runs \u2014 nothing is really deleted)",
  "\u5371\u9669\u547D\u4EE4\u7684\u786E\u8BA4\u88AB\u53D6\u6D88\uFF0C\u547D\u4EE4\u672A\u6267\u884C\u3002\u8BF7\u52FF\u91CD\u8BD5\uFF1B\u5982\u786E\u9700\u6267\u884C\u8BF7\u4E0E\u64CD\u4F5C\u8005\u786E\u8BA4\u3002": "The dangerous-command confirmation was cancelled; the command did not run. Do not retry; confirm with the operator first.",
  "\u5220\u9664\u64CD\u4F5C\u7684\u786E\u8BA4\u88AB\u53D6\u6D88\uFF0C\u672A\u5220\u9664\u4EFB\u4F55\u5185\u5BB9\u3002\u8BF7\u52FF\u91CD\u8BD5\uFF1B\u786E\u9700\u5220\u9664\u8BF7\u4E0E\u64CD\u4F5C\u8005\u786E\u8BA4\u3002": "The delete confirmation was cancelled; nothing was deleted. Do not retry; confirm with the operator first.",
  "AI \u8BF7\u6C42\u5220\u9664 ${host} \u4E0A\u7684\uFF1A\\n${preview.path}\\n\u6279\u51C6\u540E\u4F18\u5148\u6267\u884C\u79FB\u5165\u56DE\u6536\u7AD9\u7684\u53EF\u9006\u5220\u9664\uFF1B\u62D2\u7EDD\u5219\u4E0D\u4F1A\u5220\u9664\u4EFB\u4F55\u5185\u5BB9\u3002": "The AI asks to delete the following on ${host}:\\n${preview.path}\\nApproving performs a reversible move to trash when possible; rejecting deletes nothing.",
  "\u64CD\u4F5C\u8005\u62D2\u7EDD\u4E86\u5220\u9664 ${preview.path}\u3002\u8BF7\u52FF\u91CD\u8BD5\u6216\u6362\u8DEF\u5F84\u7ED5\u884C\uFF1B\u786E\u9700\u5220\u9664\u8BF7\u8BA9\u64CD\u4F5C\u8005\u81EA\u884C\u5904\u7406\u3002": "The operator rejected deleting ${preview.path}. Do not retry or work around it with another path; if it must be deleted, let the operator handle it.",
  "\u5220\u9664 ${preview.path} \u5FC5\u987B\u7531\u64CD\u4F5C\u8005\u786E\u8BA4\uFF0C\u4F46\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u7528\u7684\u5BA1\u6279\u901A\u9053\uFF0C\u672A\u5220\u9664\u4EFB\u4F55\u5185\u5BB9\u3002\u8BF7\u8BA9\u64CD\u4F5C\u8005\u81EA\u884C\u5220\u9664\u3002": "Deleting ${preview.path} requires operator confirmation, but the host has no approval channel available; nothing was deleted. Ask the operator to delete it themselves.",
  '\u26A0\uFE0F \u5DF2\u62E6\u622A\uFF1A${value.reason ?? ""}\\n\u672A\u5220\u9664\u4EFB\u4F55\u5185\u5BB9\u3002\u5220\u9664\u5FC5\u987B\u7531\u64CD\u4F5C\u8005\u786E\u8BA4\uFF0C\u672C\u6B21\u8C03\u7528\u6CA1\u6709\u83B7\u5F97\u6279\u51C6\uFF08\u64CD\u4F5C\u8005\u62D2\u7EDD\uFF0C\u6216\u5BBF\u4E3B\u6CA1\u6709\u53EF\u7528\u7684\u5BA1\u6279\u901A\u9053\uFF09\u3002\\n\\`\\`\\`bash\\n${value.command ?? ""}\\n\\`\\`\\`\\n\u8BF7\u52FF\u91CD\u8BD5\u6216\u6362\u8DEF\u5F84\u7ED5\u884C\uFF1B\u628A\u5220\u9664\u4EA4\u7ED9\u64CD\u4F5C\u8005\u81EA\u884C\u5904\u7406\u3002': '\u26A0\uFE0F Blocked: ${value.reason ?? ""}\\nNothing was deleted. Deletion requires operator confirmation and this call was not approved (the operator rejected it, or the host has no approval channel).\\n\\`\\`\\`bash\\n${value.command ?? ""}\\n\\`\\`\\`\\nDo not retry or work around it with another path; leave the deletion to the operator.',
  "AI \u8BF7\u6C42\u5728 ${host} \u4E0A\u6267\u884C\u5371\u9669\u547D\u4EE4\uFF0C\u5DF2\u88AB\u6267\u884C\u7B56\u7565\uFF08${execPolicyLabel(policy.mode)}\uFF09\u62E6\u622A\uFF1A\\n${command}\\n\u98CE\u9669\u7C7B\u522B\uFF1A${t(decision.category ?? decision.reason)}${trashNote}\\n\u6279\u51C6=\u672C\u6B21\u6267\u884C\uFF1B\u62D2\u7EDD=\u547D\u4EE4\u4E0D\u4F1A\u8FD0\u884C\u3002": "The AI asks to run a dangerous command on ${host}, blocked by the execution policy (${execPolicyLabel(policy.mode)}):\\n${command}\\nRisk category: ${t(decision.category ?? decision.reason)}${trashNote}\\nApprove = run it once; reject = the command will not run.",
  "\u64CD\u4F5C\u8005\u62D2\u7EDD\u4E86\u8BE5\u5371\u9669\u547D\u4EE4\uFF08${command}\uFF09\u3002\u8BF7\u52FF\u91CD\u8BD5\u6216\u6362\u5199\u6CD5\u7ED5\u884C\uFF1B\u5982\u786E\u9700\u6267\u884C\uFF0C\u8BF7\u8BA9\u64CD\u4F5C\u8005\u81EA\u884C\u5728\u7EC8\u7AEF\u8FD0\u884C\uFF0C\u6216\u8BF7\u5176\u8C03\u6574\u53F3\u4FA7\u9762\u677F\u7684\u6267\u884C\u7B56\u7565\u3002": "The operator rejected the dangerous command (${command}). Do not retry or work around it with a different spelling; if it must run, let the operator run it in the terminal themselves, or have them adjust the execution policy in the right-side panel.",
  "\u8BE5\u547D\u4EE4\u5C5E\u4E8E\u5371\u9669\u64CD\u4F5C\uFF08${t(decision.category ?? decision.reason)}\uFF09\uFF0C\u5FC5\u987B\u7531\u64CD\u4F5C\u8005\u786E\u8BA4\uFF0C\u4F46\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u7528\u7684\u5BA1\u6279\u901A\u9053\uFF0C\u547D\u4EE4\u672A\u6267\u884C\u3002\u8BF7\u52FF\u91CD\u8BD5\u6216\u7ED5\u884C\uFF1B\u8BF7\u64CD\u4F5C\u8005\u76F4\u63A5\u5728\u7EC8\u7AEF\u624B\u52A8\u6267\u884C\u3002": "This command is a dangerous operation (${t(decision.category ?? decision.reason)}) and requires operator confirmation, but the host has no approval channel available, so the command did not run. Do not retry or work around it; ask the operator to run it in the terminal directly.",
  '\u26A0\uFE0F \u5DF2\u62E6\u622A\uFF1A${value.reason ?? ""}\\n\u547D\u4EE4\u672A\u6267\u884C\u3002\u5371\u9669\u547D\u4EE4\u5FC5\u987B\u7531\u64CD\u4F5C\u8005\u786E\u8BA4\uFF0C\u672C\u6B21\u8C03\u7528\u6CA1\u6709\u83B7\u5F97\u6279\u51C6\uFF08\u64CD\u4F5C\u8005\u62D2\u7EDD\uFF0C\u6216\u5BBF\u4E3B\u6CA1\u6709\u53EF\u7528\u7684\u5BA1\u6279\u901A\u9053\uFF09\u3002\\n\\`\\`\\`bash\\n${value.command ?? ""}\\n\\`\\`\\`\\n\u8BF7\u52FF\u91CD\u8BD5\u6216\u6362\u5199\u6CD5\u7ED5\u884C\uFF1B\u628A\u547D\u4EE4\u4EA4\u7ED9\u64CD\u4F5C\u8005\u81EA\u884C\u6267\u884C\uFF0C\u6216\u8BF7\u5176\u8C03\u6574\u6267\u884C\u7B56\u7565\u3002': '\u26A0\uFE0F Blocked: ${value.reason ?? ""}\\nThe command did not run. Dangerous commands require operator confirmation and this call was not approved (the operator rejected it, or the host has no approval channel).\\n\\`\\`\\`bash\\n${value.command ?? ""}\\n\\`\\`\\`\\nDo not retry or work around it with a different spelling; hand the command to the operator to run themselves, or have them adjust the execution policy.',
  "AI \u81EA\u52A8\u8FDE\u63A5\u5DF2\u4FDD\u5B58\u670D\u52A1\u5668\u672A\u5F00\u542F\u3002\u8BF7\u64CD\u4F5C\u8005\u5728 \u8BBE\u7F6E \u2192 SSH \u8D44\u6E90 \u2192 \u300C\u5141\u8BB8 AI \u81EA\u52A8\u8FDE\u63A5\u5DF2\u4FDD\u5B58\u670D\u52A1\u5668\u300D\u6253\u5F00\u5F00\u5173\uFF0C\u6216\u7531\u64CD\u4F5C\u8005\u5728 SSH \u9762\u677F\u624B\u52A8\u8FDE\u63A5\u76EE\u6807\u670D\u52A1\u5668\u3002": "AI auto-connect to saved servers is off. The operator can turn on \u201CAllow the AI to connect saved servers automatically\u201D in Settings \u2192 SSH Resources, or connect the target server manually in the SSH panel.",
  "cd \u5931\u8D25\uFF1A${error?.message ?? String(error)}": "cd failed: ${error?.message ?? String(error)}",
  "ClickHouse \u53C2\u6570\u4E2A\u6570\uFF08${values.length}\uFF09\u4E0E SQL \u5360\u4F4D\u7B26\uFF08${index}\uFF09\u4E0D\u4E00\u81F4": "The ClickHouse parameter count (${values.length}) does not match the SQL placeholders (${index})",
  "ClickHouse \u53C2\u6570\u4E2A\u6570\u591A\u4E8E SQL \u4E2D\u7684 ? \u5360\u4F4D\u7B26": "More ClickHouse parameters than ? placeholders in the SQL",
  "ClickHouse \u8FD4\u56DE\u4E86\u975E JSON \u7ED3\u679C\uFF1A${text.slice(0, 200)}": "ClickHouse returned a non-JSON result: ${text.slice(0, 200)}",
  "collection \u540D": "collection name",
  "curl -fsS http://127.0.0.1:<\u7AEF\u53E3>/health": "curl -fsS http://127.0.0.1:<port>/health",
  "db_explain \u4EC5\u652F\u6301 SELECT/WITH \u67E5\u8BE2\u8BA1\u5212": "db_explain only supports query plans for SELECT/WITH",
  "dig <\u57DF\u540D>": "dig <domain>",
  "docker compose logs --tail=100 <\u670D\u52A1>": "docker compose logs --tail=100 <service>",
  "Docker Compose\uFF1A\u670D\u52A1\u72B6\u6001": "Docker Compose: service status",
  "Docker Compose\uFF1A\u6700\u8FD1\u65E5\u5FD7": "Docker Compose: recent logs",
  "Docker\uFF1A\u67E5\u770B\u5168\u90E8\u5BB9\u5668": "Docker: list all containers",
  "Docker\uFF1A\u6E05\u7406\u672A\u4F7F\u7528\u955C\u50CF\uFF08\u4F1A\u53D8\u66F4\uFF09": "Docker: prune unused images (changes state)",
  "dsh-ssh-ops \u66F4\u65B0": "dsh-ssh-ops update",
  "du -sh <\u76EE\u5F55>": "du -sh <directory>",
  "du -xh <\u76EE\u5F55> --max-depth=1 | sort -h": "du -xh <directory> --max-depth=1 | sort -h",
  "example.com \u6216 IP \u5730\u5740": "example.com or an IP address",
  "filter \u4E0D\u662F\u5408\u6CD5 JSON": "filter is not valid JSON",
  "find <\u76EE\u5F55> -type f -mtime +30": "find <directory> -type f -mtime +30",
  "grep -n 'error' <\u65E5\u5FD7\u8DEF\u5F84> | tail -n 50": "grep -n 'error' <log-path> | tail -n 50",
  "journalctl -u <\u670D\u52A1> -n 100 --no-pager": "journalctl -u <service> -n 100 --no-pager",
  "ls -lah <\u76EE\u5F55>": "ls -lah <directory>",
  "PEM / \u79C1\u94A5": "PEM / private key",
  "ping -c 4 <\u4E3B\u673A>": "ping -c 4 <host>",
  "RHEL\uFF1A\u5B89\u88C5 Nginx\uFF08\u4F1A\u53D8\u66F4\uFF09": "RHEL: install Nginx (changes state)",
  "RHEL\uFF1A\u5347\u7EA7\u5DF2\u88C5\u8F6F\u4EF6\uFF08\u4F1A\u53D8\u66F4\uFF09": "RHEL: upgrade installed packages (changes state)",
  "RHEL\uFF1A\u5237\u65B0 DNF \u7F13\u5B58\uFF08\u4F1A\u53D8\u66F4\uFF09": "RHEL: refresh DNF cache (changes state)",
  "Saved SSH resources: none saved yet \u2014 the operator can add servers in \u8BBE\u7F6E \u2192 SSH \u8D44\u6E90.": "Saved SSH resources: none saved yet \u2014 the operator can add servers in Settings \u2192 SSH Resources.",
  "SCP \u4E0A\u4F20\u5931\u8D25\uFF1A${err?.message ?? String(err)}": "SCP upload failed: ${err?.message ?? String(err)}",
  "SCP \u4E0B\u8F7D\u5931\u8D25\uFF1A${err?.message ?? String(err)}": "SCP download failed: ${err?.message ?? String(err)}",
  "SFTP \u5B50\u7CFB\u7EDF\u4E0D\u53EF\u7528": "SFTP subsystem unavailable",
  "SFTP \u5B50\u7CFB\u7EDF\u4E0D\u53EF\u7528\uFF0C\u5DF2\u5207\u6362\u5230 SCP \u517C\u5BB9\u6A21\u5F0F\u3002\u4EC5\u652F\u6301\u5355\u6587\u4EF6\u4E0A\u4F20\u548C\u4E0B\u8F7D\uFF0C\u9700\u586B\u5199\u8FDC\u7AEF\u5B8C\u6574\u8DEF\u5F84\u3002": "The SFTP subsystem is unavailable, so SCP compatibility mode is active. Only single-file upload and download are supported, and the full remote path is required.",
  "SHA-256 \u6307\u7EB9": "SHA-256 fingerprint",
  "SQLite \u8FDE\u63A5\u9700\u8981\u586B\u5199\u6570\u636E\u5E93\u6587\u4EF6\u8DEF\u5F84\uFF08database \u5B57\u6BB5\uFF09": "A SQLite connection needs the database file path (the database field)",
  "SSH \u8FDE\u63A5\u5931\u8D25: ${e.message}": "SSH connection failed: ${e.message}",
  "\u4E0B\u8F7D\u6821\u9A8C": "Download verification",
  "\u4EC5\u5728 SSH \u547D\u4EE4\u4E0E SFTP \u4F7F\u7528\u540C\u4E00\u6587\u4EF6\u7CFB\u7EDF\u4E14\u76F8\u540C\u8DEF\u5F84\u6307\u5411\u540C\u4E00\u6587\u4EF6\u65F6\u5F00\u542F\u3002": "Enable only when SSH commands and SFTP use the same filesystem and resolve paths to the same files.",
  "\u5728\u670D\u52A1\u5668\u4E0A\u8BA1\u7B97 SHA-256\uFF0C\u907F\u514D\u91CD\u590D\u4F20\u8F93": "Compute SHA-256 on the server to avoid transferring the file twice",
  "SSH Agent \u8F6C\u53D1": "SSH agent forwarding",
  "SSH \u96A7\u9053": "SSH tunnel",
  "SSH \u8D44\u6E90": "SSH Resources",
  "SSH-1.99 \u4E4B\u540E\u7F3A\u5C11\u8F6F\u4EF6\u7248\u672C": "Missing software version after SSH-1.99",
  "SSH-2.0 \u4E4B\u540E\u7F3A\u5C11\u8F6F\u4EF6\u7248\u672C": "Missing software version after SSH-2.0",
  "sudo systemctl restart <\u670D\u52A1>": "sudo systemctl restart <service>",
  "systemctl status <\u670D\u52A1> --no-pager": "systemctl status <service> --no-pager",
  "tail -f <\u65E5\u5FD7\u8DEF\u5F84>": "tail -f <log-path>",
  "tail -n 100 <\u65E5\u5FD7\u8DEF\u5F84>": "tail -n 100 <log-path>",
  "TRUNCATE \u65E0\u6CD5\u9694\u79BB\u6539\u540D": "TRUNCATE cannot be quarantined by renaming",
  "Ubuntu\uFF1A\u5B89\u88C5 Nginx\uFF08\u4F1A\u53D8\u66F4\uFF09": "Ubuntu: install Nginx (changes state)",
  "Ubuntu\uFF1A\u5347\u7EA7\u5DF2\u88C5\u8F6F\u4EF6\uFF08\u4F1A\u53D8\u66F4\uFF09": "Ubuntu: upgrade installed packages (changes state)",
  "Ubuntu\uFF1A\u5237\u65B0\u8F6F\u4EF6\u7D22\u5F15\uFF08\u4F1A\u53D8\u66F4\uFF09": "Ubuntu: refresh package index (changes state)",
  // execution policy tiers (operator control + agent-facing notices)
  "\u6807\u51C6": "Standard",
  "\u81EA\u5B9A\u4E49\u653E\u884C": "Custom release",
  "\u5168\u90E8\u653E\u884C": "Allow all",
  "\u6267\u884C\u7B56\u7565": "Execution policy",
  "\uFF08\u64CD\u4F5C\u8005\u672C\u6B21\u4F1A\u8BDD\u5185\u5207\u6362\uFF09": " (switched by the operator for this session)",
  "\u5F53\u524D\u8FDE\u63A5\u6267\u884C\u7B56\u7565\uFF1A${x}${y}\u3002\u82E5\u64CD\u4F5C\u8005\u5E0C\u671B\u653E\u5F00\u6B64\u7C7B\u547D\u4EE4\uFF0C\u8BF7\u5176\u81EA\u884C\u5728\u53F3\u4FA7\u9762\u677F\u7684\u7B56\u7565\u5F00\u5173\u4E2D\u8C03\u6574\uFF1B\u8BF7\u52FF\u91CD\u8BD5\u3002": "Current execution policy for this connection: ${x}${y}. If the operator wants this category released, they can adjust the policy control in the right-side panel themselves; do not retry.",
  // execution policy: panel pill, menus, confirm dialog, settings section
  "\uFF08\u4F1A\u8BDD\uFF09": " (session)",
  "\uFF08\u5F53\u524D\uFF09": " (current)",
  "AI \u547D\u4EE4\u6267\u884C\u7B56\u7565\uFF08\u4EC5\u64CD\u4F5C\u8005\u53EF\u5207\u6362\uFF0C\u672C\u6B21\u4F1A\u8BDD\u5185\u751F\u6548\uFF09": "AI command execution policy (operator-only switch, applies to this session)",
  "\u7834\u574F\u6027\u547D\u4EE4\u4E00\u5F8B\u62E6\u622A\uFF0C\u7531\u64CD\u4F5C\u8005\u5728\u4F1A\u8BDD\u5185\u5BA1\u6279\u540E\u624D\u6267\u884C": "Destructive commands are always held for the operator's in-conversation approval",
  "\u4EC5\u653E\u884C\u52FE\u9009\u7684\u7C7B\u522B\uFF0C\u5176\u4F59\u7167\u5E38\u62E6\u622A": "Only the checked categories run directly; everything else stays gated",
  "AI \u53EF\u76F4\u63A5\u6267\u884C\u4EFB\u4F55\u547D\u4EE4\uFF0C\u542B\u4E0D\u53EF\u9006\u5220\u9664\uFF08\u4E0D\u8FDB\u56DE\u6536\u7AD9\uFF09": "The AI can run any command directly, including irreversible deletions (no trash)",
  "\u5207\u6362\u4EC5\u5BF9\u672C\u6B21\u4F1A\u8BDD\u751F\u6548\uFF1B\u65AD\u5F00\u6216\u91CD\u8FDE\u540E\u6062\u590D\u8D44\u6E90/\u5168\u5C40\u8BBE\u7F6E\u3002": "The switch applies to this session only; on reconnect the resource/global policy returns.",
  "\u653E\u5BBD\u6267\u884C\u7B56\u7565": "Relax execution policy",
  "\u786E\u8BA4\u653E\u5BBD\u4E3A\u300C${x}\u300D\uFF1F": "Relax to \u201C${x}\u201D?",
  "\u5C06\u5141\u8BB8 AI \u76F4\u63A5\u6267\u884C\u81EA\u5B9A\u4E49\u653E\u884C\u6E05\u5355\u4E2D\u7684 ${x} \u7C7B\u547D\u4EE4\uFF08\u53EF\u5728\u8BBE\u7F6E\u4E2D\u8C03\u6574\u6E05\u5355\uFF09\uFF0C\u5176\u4F59\u7C7B\u522B\u7167\u5E38\u62E6\u622A\u3002": "The AI will be able to run the ${x} categories on the custom release list (editable in settings) directly; everything else stays gated.",
  "\u5C06\u5141\u8BB8 AI \u76F4\u63A5\u6267\u884C\u4EFB\u4F55\u547D\u4EE4\u2014\u2014\u5305\u62EC\u4E0D\u53EF\u9006\u5220\u9664\u3001\u683C\u5F0F\u5316\u78C1\u76D8\u3001\u91CD\u542F\u5173\u673A\uFF1B\u5220\u9664\u4E0D\u518D\u8FDB\u56DE\u6536\u7AD9\u3002\u4EC5\u5EFA\u8BAE\u7528\u4E8E\u6D4B\u8BD5\u6216\u53EF\u4E22\u5F03\u7684\u73AF\u5883\u3002": "The AI will be able to run any command directly \u2014 including irreversible deletions, disk formatting, reboots and shutdowns; deletions no longer go to the trash. Recommended only for test or disposable environments.",
  "\u786E\u8BA4\u653E\u5BBD": "Relax",
  "\u65E0\u6CD5\u5207\u6362\u6267\u884C\u7B56\u7565\uFF1A${x}": "Could not switch the execution policy: ${x}",
  "AI \u547D\u4EE4\u6267\u884C\u7B56\u7565": "AI command execution policy",
  "\u63A7\u5236 AI\uFF08agent\uFF09\u53D1\u8D77\u7684\u7834\u574F\u6027\u547D\u4EE4\u62E6\u622A\u5F3A\u5EA6\u3002\u4F60\u5728\u53F3\u4FA7\u7EC8\u7AEF\u4EB2\u624B\u6572\u7684\u547D\u4EE4\u4E0D\u53D7\u5F71\u54CD\u3002": "Controls how strongly commands issued by the AI agent are gated. Commands you type yourself in the right-side terminal are never affected.",
  "\u5C1A\u672A\u52FE\u9009\u4EFB\u4F55\u7C7B\u522B\uFF1A\u884C\u4E3A\u4E0E\u300C\u6807\u51C6\u300D\u76F8\u540C\u3002": "No categories checked: behaves like \u201CStandard\u201D.",
  "\u5168\u90E8\u653E\u884C\u540E\uFF0CAI \u5220\u9664\u6587\u4EF6\u4E0D\u8FDB\u56DE\u6536\u7AD9\u3001\u53EF\u76F4\u63A5\u683C\u5F0F\u5316\u78C1\u76D8\u6216\u91CD\u542F\u5173\u673A\u3002\u4EC5\u5EFA\u8BAE\u7528\u4E8E\u6D4B\u8BD5\u6216\u53EF\u4E22\u5F03\u7684\u73AF\u5883\u3002": "With \u201CAllow all\u201D, AI deletions bypass the trash and can format disks or reboot the machine. Recommended only for test or disposable environments.",
  "\u8DDF\u968F\u5168\u5C40\u8BBE\u7F6E": "Follow the global setting",
  "\u8986\u76D6\u5168\u5C40 AI \u547D\u4EE4\u62E6\u622A\u6863\u4F4D\uFF1B\u751F\u4EA7\u673A\u4FDD\u6301\u300C\u8DDF\u968F\u5168\u5C40\u8BBE\u7F6E\u300D\u5373\u53EF": "Overrides the global AI command gate tier; keep \u201CFollow the global setting\u201D for production machines",
  "\u8FDC\u7A0B\u5DE5\u4F5C\u533A": "Remote workspace",
  "\u8BE5\u5DE5\u4F5C\u533A\u5DF2\u7ED1\u5B9A\u5230\u5176\u4ED6 SSH \u8D44\u6E90\uFF1A${x}\uFF1B\u8BF7\u5148\u5728\u539F\u8D44\u6E90\u4E2D\u89E3\u9664\u7ED1\u5B9A": "This workspace is already bound to another SSH resource: ${x}; unbind it there first",
  "\u5DF2\u7ED1\u5B9A\u5230\u5176\u4ED6 SSH \u8D44\u6E90\uFF1A${x}": "Bound to another SSH resource: ${x}",
  "sftp_* \u9ED8\u8BA4\u843D\u5728\u8FD9\u4E2A\u76EE\u5F55\uFF1B\u539F\u751F read/write/glob/grep \u4E0E\u672C\u5730 bash \u4E0D\u53D8": "sftp_* lands in this directory; the native read/write/glob/grep and the local bash are unchanged",
  "\u8FDC\u7AEF\u7EDD\u5BF9\u8DEF\u5F84\uFF0C\u4F8B\u5982 /srv/app": "Absolute remote path, e.g. /srv/app",
  "\u8FDC\u7AEF\u7EDD\u5BF9\u8DEF\u5F84": "Absolute remote path",
  "\u9009\u62E9 DSH \u5DE5\u4F5C\u533A": "Choose a DSH workspace",
  "\u9009\u62E9\u5DE5\u4F5C\u533A\u2026": "Choose a workspace\u2026",
  "\u7ED1\u5B9A": "Bind",
  "\u6587\u4EF6\u64CD\u4F5C\u65F6\u81EA\u52A8\u8FDE\u63A5\uFF08\u53D7\u8BBE\u7F6E\u91CC\u7684\u603B\u5F00\u5173\u7EA6\u675F\uFF09": "Connect automatically for file operations (subject to the master switch in settings)",
  "\u7528\u8FD9\u53F0\u670D\u52A1\u5668\u7684\u9ED8\u8BA4\u9879\u76EE\u76EE\u5F55\u4F5C\u4E3A\u8FDC\u7AEF\u6839": "Use this server's default project directory as the remote root",
  "\u586B\u5165\u9ED8\u8BA4\u9879\u76EE\u76EE\u5F55\uFF1A${suggestion}": "Use the default project directory: ${suggestion}",
  "\u81EA\u52A8\u8FDE\u63A5": "auto-connect",
  "\u4FEE\u6539": "Edit",
  "\u89E3\u9664": "Unbind",
  "\u57FA\u672C": "Basics",
  "\u9AD8\u7EA7\u9009\u9879": "Advanced",
  "\u8D44\u6E90\u4FE1\u606F\u4E0E\u9AD8\u7EA7\u9009\u9879": "Resource details and advanced options",
  "\u8FDC\u7A0B\u5DE5\u4F5C\u533A\u9700\u8981\u5148\u4FDD\u5B58\u8FD9\u53F0\u670D\u52A1\u5668\u2014\u2014\u4FDD\u5B58\u540E\u56DE\u5230\u300C\u9AD8\u7EA7\u9009\u9879\u300D\u5373\u53EF\u628A\u5DE5\u4F5C\u533A\u7ED1\u5B9A\u5230\u5B83\u7684\u76EE\u5F55\u3002": "A remote workspace needs this server saved first \u2014 save it, then come back to \u201CAdvanced\u201D to bind a workspace to one of its directories.",
  "\u7EC8\u7AEF\u663E\u793A": "Terminal display",
  "\u9002\u7528\u4E8E\u6240\u6709 SSH \u7EC8\u7AEF\uFF0C\u4FEE\u6539\u540E\u81EA\u52A8\u4FDD\u5B58\u3002": "Applies to all SSH terminals. Changes are saved automatically.",
  "\u542F\u7528\u8BED\u4E49\u9AD8\u4EAE": "Enable semantic highlighting",
  "\u6309\u5173\u952E\u8BCD\u3001\u5730\u5740\u3001\u65F6\u95F4\u7B49\u7C7B\u578B\u7740\u8272\uFF0C\u4FDD\u7559\u670D\u52A1\u5668\u539F\u6709\u6837\u5F0F\u3002": "Color keywords, addresses and times while preserving server-provided styles.",
  "\u7EC8\u7AEF\u4E3B\u9898": "Terminal theme",
  "\u7EC8\u7AEF\u80CC\u666F": "Terminal background",
  "\u6062\u590D DSH \u9ED8\u8BA4\u80CC\u666F": "Restore DSH default background",
  "\u6DF1\u8272": "Dark",
  "\u6D45\u8272": "Light",
  "\u914D\u8272\u9884\u89C8": "Color preview",
  "\u8BBE\u7F6E": "Settings",
  "\u9AD8\u4EAE\u989C\u8272": "Highlight colors",
  "\u6062\u590D\u5F53\u524D\u4E3B\u9898\u9ED8\u8BA4\u989C\u8272": "Restore default colors for this theme",
  "\u652F\u6301\u989C\u8272\u9009\u62E9\u5668\u6216 #RRGGBB\uFF0C\u6309\u4E3B\u9898\u5206\u522B\u4FDD\u5B58\u3002": "Use the color picker or #RRGGBB. Colors are saved separately for each theme.",
  "\u9519\u8BEF\u4E0E\u5426\u5B9A": "Errors and negatives",
  "\u6210\u529F\u4E0E\u80AF\u5B9A": "Success and positives",
  "\u8B66\u793A\u72B6\u6001": "Warning states",
  "\u4FE1\u606F\u5173\u952E\u8BCD": "Information keywords",
  "\u5730\u5740\u3001\u65F6\u95F4\u4E0E\u7B26\u53F7": "Addresses, time and symbols",
  "\u6570\u5B57": "Numbers",
  "\u5B57\u7B26\u4E32\u4E0E\u8DEF\u5F84": "Strings and paths",
  "\u547D\u4EE4\u9009\u9879": "Command options",
  "\u547D\u4EE4\u540D\u79F0": "Command names",
  "\u6587\u4EF6\u7C7B\u578B": "File types",
  "\u63D0\u793A\u7B26": "Prompt",
  "\u8BF7\u8F93\u5165\u6709\u6548\u6587\u672C\uFF0C\u6700\u591A 128 \u4E2A\u5B57\u7B26\uFF1B\u6700\u591A\u4FDD\u5B58 32 \u6761\u89C4\u5219\u3002": "Enter valid text (up to 128 characters). You can save up to 32 rules.",
  "\u81EA\u5B9A\u4E49\u89C4\u5219": "Custom rules",
  "\u6309\u5B57\u9762\u6587\u672C\u5339\u914D\uFF0C\u81EA\u5B9A\u4E49\u89C4\u5219\u4F18\u5148\u4E8E\u5185\u7F6E\u89C4\u5219\uFF0C\u5217\u8868\u9760\u524D\u7684\u89C4\u5219\u4F18\u5148\u3002\u4FDD\u5B58\u540E\u5E94\u7528\u4E8E\u6240\u6709\u7EC8\u7AEF\u548C\u4E24\u5957\u4E3B\u9898\u3002": "Match literal text. Custom rules take priority over built-in rules; earlier rules win. Saved rules apply to all terminals and both themes.",
  "\u4F7F\u7528\u5185\u7F6E\u9AD8\u4EAE\u89C4\u5219": "Use built-in highlight rules",
  "\u542F\u7528\u89C4\u5219 ${rule.text}": "Enable rule ${rule.text}",
  "\u5B8C\u6574\u8BCD": "Whole word",
  "\u5305\u542B\u6587\u672C": "Contains text",
  "\u5FFD\u7565\u5927\u5C0F\u5199": "Ignore case",
  "\u4E0A\u79FB\u89C4\u5219 ${rule.text}": "Move rule ${rule.text} up",
  "\u4E0B\u79FB\u89C4\u5219 ${rule.text}": "Move rule ${rule.text} down",
  "\u7F16\u8F91\u89C4\u5219 ${rule.text}": "Edit rule ${rule.text}",
  "\u5220\u9664\u89C4\u5219 ${rule.text}": "Delete rule ${rule.text}",
  "\u6DFB\u52A0\u89C4\u5219": "Add rule",
  "\u5339\u914D\u6587\u672C": "Match text",
  "\u4F8B\u5982\uFF1Atimeout\u3001WARN\u3001\u4E1A\u52A1\u5173\u952E\u8BCD": "For example: timeout, WARN, or a business keyword",
  "\u5339\u914D\u65B9\u5F0F": "Match mode",
  "\u989C\u8272\u7C7B\u522B": "Color category",
  "\u4FDD\u5B58\u89C4\u5219": "Save rule",
  "\u7EC8\u7AEF\u5916\u89C2": "Terminal appearance",
  "\u5173\u95ED\u5916\u89C2\u8BBE\u7F6E": "Close appearance settings",
  "\u8DDF\u968F DSH": "Follow DSH",
  "\u81EA\u5B9A\u4E49\u989C\u8272": "Custom colors",
  "\u7F16\u8F91\u9884\u89C8\u6587\u672C": "Edit preview text",
  "\u9884\u89C8\u6587\u672C": "Preview text",
  "\u542F\u7528 ${label}": "Enable ${label}",
  "\u914D\u8272\u9879\u540D\u79F0": "Color entry name",
  "\u81EA\u5B9A\u4E49\u914D\u8272\u9879": "Custom color entry",
  "${label} \u5339\u914D\u6587\u672C": "${label} match text",
  "\u81EA\u52A8\u8BC6\u522B\uFF1B\u53EF\u8865\u5145\u5339\u914D\u6587\u672C\uFF0C\u6BCF\u884C\u4E00\u9879": "Automatic detection; add optional text, one entry per line",
  "\u5339\u914D\u6587\u672C\uFF0C\u6BCF\u884C\u4E00\u9879": "Match text, one entry per line",
  "${label} \u5339\u914D\u65B9\u5F0F": "${label} match mode",
  "\u81EA\u52A8\u8BC6\u522B": "Automatic detection",
  "\u4E0A\u79FB\u914D\u8272\u9879 ${label}": "Move ${label} up",
  "\u4E0B\u79FB\u914D\u8272\u9879 ${label}": "Move ${label} down",
  "\u5220\u9664\u914D\u8272\u9879 ${label}": "Delete ${label}",
  "\u5DF2\u5BFC\u51FA\u5F53\u524D\u4E3B\u9898\u914D\u8272\u65B9\u6848\uFF08JSON\uFF09\u3002": "Exported the current theme color scheme (JSON).",
  "\u914D\u8272\u65B9\u6848": "Color scheme",
  "\u6DF1\u8272\u4E3B\u9898": "Dark theme",
  "\u6D45\u8272\u4E3B\u9898": "Light theme",
  "\u6062\u590D\u5F53\u524D\u4E3B\u9898\u9ED8\u8BA4\u914D\u8272\u65B9\u6848": "Restore this theme\u2019s default scheme",
  "\u5907\u4EFD\u5F53\u524D\u914D\u8272\u65B9\u6848": "Back up current scheme",
  "\u6BCF\u884C\u586B\u5199\u4E00\u4E2A\u5339\u914D\u6587\u672C\uFF0C\u9760\u524D\u7684\u914D\u8272\u9879\u4F18\u5148\u3002\u81EA\u52A8\u8BC6\u522B\u53EF\u8865\u5145\u6587\u672C\uFF1B\u5176\u4ED6\u65B9\u5F0F\u53EA\u5339\u914D\u586B\u5199\u7684\u5185\u5BB9\u3002": "Enter one match text per line. Earlier entries take priority. Automatic detection accepts extra text; other modes only match the text you enter.",
  "\u6DFB\u52A0\u914D\u8272\u9879": "Add color entry",
  "\u6B63\u5219\u5339\u914D\u8D85\u65F6\uFF0C\u8BF7\u4FEE\u6539\u8868\u8FBE\u5F0F\uFF1B\u7EC8\u7AEF\u8F93\u5165\u4E0D\u53D7\u5F71\u54CD\u3002": "Regex matching timed out. Edit the expression; terminal input remains available.",
  "\u540E\u53F0\u9AD8\u4EAE\u6682\u4E0D\u53EF\u7528\uFF0C\u7EC8\u7AEF\u8F93\u5165\u4E0D\u53D7\u5F71\u54CD\u3002": "Background highlighting is unavailable; terminal input remains available.",
  "\u6BCF\u6761\u6B63\u5219\u6700\u591A 512 \u4E2A\u5B57\u7B26\u3002": "Each expression supports up to 512 characters.",
  "\u6B63\u5219\u8868\u8FBE\u5F0F\u65E0\u6548\uFF0C\u8BF7\u68C0\u67E5\u62EC\u53F7\u548C\u8F6C\u4E49\u3002": "Invalid regular expression. Check brackets and escaping.",
  "\u6BCF\u9879\u6700\u591A 64 \u4E2A\u6807\u7B7E\u3002": "Each entry supports up to 64 tags.",
  "\u6BCF\u9879\u6700\u591A 64 \u4E2A\u6807\u7B7E\uFF0C\u603B\u957F\u5EA6\u6700\u591A 8192 \u4E2A\u5B57\u7B26\u3002": "Each entry supports up to 64 tags and 8192 characters in total.",
  "\u7F16\u8F91 ${label} \u6807\u7B7E ${source}": "Edit ${label} tag ${source}",
  "\u5220\u9664 ${label} \u6807\u7B7E ${source}": "Delete ${label} tag ${source}",
  "${label} \u6807\u7B7E\u8F93\u5165": "${label} tag input",
  "\u5173\u952E\u8BCD\u6216\u6B63\u5219\uFF0CEnter \u6DFB\u52A0": "Keyword or regex; Enter to add",
  "\u5B58\u5728\u65E0\u6548\u6B63\u5219\uFF0C\u8BF7\u70B9\u51FB\u6807\u7B7E\u4FEE\u6539\u3002": "An expression is invalid. Click its tag to edit.",
  "\u62D6\u52A8\u5DE6\u4FA7\u624B\u67C4\u6392\u5E8F\uFF0C\u70B9\u51FB\u6807\u7B7E\u7F16\u8F91\u3002": "Drag the left handle to reorder; click a tag to edit.",
  "\u9F20\u6807\u62D6\u52A8\u6216\u952E\u76D8\u805A\u7126\u540E Alt+\u2191/\u2193 \u6392\u5E8F": "Drag with the mouse, or focus the handle and press Alt+\u2191/\u2193 to reorder",
  "\u62D6\u52A8\u6392\u5E8F ${label}": "Drag to reorder ${label}",
  "${label} \u533A\u5206\u5927\u5C0F\u5199": "${label} case sensitivity",
  "\u6062\u590D\u9ED8\u8BA4\u914D\u8272\u65B9\u6848\u786E\u8BA4": "Confirm restoring the default color scheme",
  "\u5C06\u6062\u590D\u5F53\u524D\u4E3B\u9898\u7684\u9ED8\u8BA4\u914D\u8272\u65B9\u6848\uFF0C\u5F53\u524D\u4FEE\u6539\u4F1A\u88AB\u8986\u76D6\u3002\u5EFA\u8BAE\u5148\u5907\u4EFD\u3002": "Restore this theme's default color scheme? Current edits will be overwritten \u2014 back up first if you want to keep them.",
  "\u5148\u5907\u4EFD": "Back up first",
  "\u5148\u586B\u5199\u65B0\u5EFA\u7684\u914D\u8272\u9879": "Finish the new color entry first",
  "\u5220\u9664": "Delete",
  "\u533A\u5206\u5927\u5C0F\u5199\uFF1A\u5DF2\u5F00\u542F": "Case sensitive: on",
  "\u533A\u5206\u5927\u5C0F\u5199\uFF1A\u5DF2\u5173\u95ED": "Case sensitive: off",
  "\u6062\u590D\u9ED8\u8BA4": "Restore defaults"
};

// src/i18n/core.js
var LANGUAGES = ["zh", "en"];
var DEFAULT_LANGUAGE = "zh";
var language = DEFAULT_LANGUAGE;
var listeners = /* @__PURE__ */ new Set();
function normalizeLanguage(value) {
  return LANGUAGES.includes(value) ? value : DEFAULT_LANGUAGE;
}
function setLanguage(next) {
  const normalized = normalizeLanguage(next);
  if (normalized === language) return language;
  language = normalized;
  clearMemo();
  for (const listener of [...listeners]) {
    try {
      listener(language);
    } catch (error) {
      console.error("[dsh-ssh-ops] language listener failed:", error);
    }
  }
  return language;
}
function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function splitTemplate(pattern) {
  const parts = [];
  let literal = "";
  let index = 0;
  while (index < pattern.length) {
    const start = pattern.indexOf("${", index);
    if (start === -1) {
      literal += pattern.slice(index);
      break;
    }
    literal += pattern.slice(index, start);
    let depth = 0;
    let cursor = start + 1;
    for (; cursor < pattern.length; cursor++) {
      if (pattern[cursor] === "{") depth++;
      else if (pattern[cursor] === "}") {
        depth--;
        if (depth === 0) break;
      }
    }
    parts.push(literal);
    literal = "";
    index = cursor + 1;
  }
  parts.push(literal);
  return parts;
}
function bucketKey(pattern) {
  const head = pattern.split("${")[0].trim();
  if (!head) return "";
  return head.slice(0, 1);
}
var compiled = null;
function compileCatalog() {
  if (compiled !== null) return compiled;
  const byBucket = /* @__PURE__ */ new Map();
  for (const [key, value] of Object.entries(en)) {
    if (!key.includes("${")) continue;
    const zhParts = splitTemplate(key);
    const enParts = splitTemplate(value);
    if (zhParts.length !== enParts.length) continue;
    const entry = {
      regexp: new RegExp(`^${zhParts.map(escapeRegExp).join("([\\s\\S]*?)")}$`),
      enParts,
      // Specificity: a pattern with more literal segments and longer literal
      // text is tighter and must be tested before a loose one-word pattern
      // that would otherwise shadow it (删除 ${x} vs 删除 ${x}:${y} 的信任记录).
      literalSegments: zhParts.length,
      literalLength: zhParts.join("").length
    };
    const key12 = bucketKey(key);
    const bucket = byBucket.get(key12);
    if (bucket === void 0) byBucket.set(key12, [entry]);
    else bucket.push(entry);
  }
  for (const bucket of byBucket.values()) {
    bucket.sort((a, b) => b.literalSegments - a.literalSegments || b.literalLength - a.literalLength);
  }
  compiled = byBucket;
  return compiled;
}
var memo = /* @__PURE__ */ new Map();
var MEMO_LIMIT = 4e3;
function clearMemo() {
  memo.clear();
}
function translate(text) {
  const exact = en[text];
  if (exact !== void 0) return exact;
  const cached = memo.get(text);
  if (cached !== void 0) return cached;
  const byBucket = compileCatalog();
  const candidates = [
    ...byBucket.get(bucketKey(text)) ?? [],
    ...byBucket.get("") ?? []
  ];
  for (const entry of candidates) {
    const match = entry.regexp.exec(text);
    if (match === null) continue;
    let out = entry.enParts[0];
    for (let i = 1; i < entry.enParts.length; i++) out += (match[i] ?? "") + entry.enParts[i];
    if (memo.size >= MEMO_LIMIT) memo.clear();
    memo.set(text, out);
    return out;
  }
  if (memo.size >= MEMO_LIMIT) memo.clear();
  memo.set(text, text);
  return text;
}
function t(text) {
  if (typeof text !== "string" || text === "") return text;
  if (language !== "en") return text;
  return translate(text);
}

// src/network-cli.js
function stripAnsiCodes(text) {
  return String(text ?? "").replace(/\x1b\[[0-9;?]*[ -/]*[@-~]/g, "").replace(/\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)/g, "");
}
function lastNonEmptyLine(text) {
  const lines = String(text ?? "").split("\n");
  for (let i = lines.length - 1; i >= 0; i--) {
    const line = lines[i].replace(/\r/g, "").trim();
    if (line !== "") return line;
  }
  return "";
}
function extractCliPrompt(tail) {
  const line = lastNonEmptyLine(stripAnsiCodes(tail));
  if (/^(?:<[^<>\s]{1,63}>|\[[^\s[\]]{1,63}\]|[\w.:-]{1,63}(?:\([\w. -]+\))*[>#])$/.test(line)) {
    return line;
  }
  return null;
}
function promptReturned(collected, promptLine) {
  return lastNonEmptyLine(stripAnsiCodes(collected)) === promptLine;
}
function cliPageRequested(collected) {
  return stripAnsiCodes(collected).slice(-60).includes("---- More ----");
}
function stripCliOutput(collected, promptLine, command, { timedOut = false } = {}) {
  let lines = stripAnsiCodes(collected).split("\n").map((line) => line.replace(/\r/g, "")).filter((line) => !line.includes("---- More ----"));
  if (lines.length > 0 && lines[0].trimEnd().endsWith(command.trim())) lines = lines.slice(1);
  if (!timedOut) {
    while (lines.length > 0 && lines[lines.length - 1].trim() === "") lines.pop();
    if (lines.length > 0 && lines[lines.length - 1].trim() === promptLine) lines.pop();
  }
  while (lines.length > 0 && lines[0].trim() === "") lines.shift();
  while (lines.length > 0 && lines[lines.length - 1].trim() === "") lines.pop();
  return lines.join("\n");
}
function sanitizeCliCommand(command) {
  if (typeof command !== "string") return { ok: false, reason: t("\u547D\u4EE4\u4E0D\u662F\u6587\u672C") };
  const value = command.trim();
  if (value === "") return { ok: false, reason: t("\u547D\u4EE4\u4E3A\u7A7A") };
  if (value.length > 512) return { ok: false, reason: t("\u547D\u4EE4\u8D85\u8FC7 512 \u5B57\u7B26") };
  if (/[\x00-\x1f\x7f]/.test(value)) return { ok: false, reason: t("\u547D\u4EE4\u5305\u542B\u63A7\u5236\u5B57\u7B26\u6216\u6362\u884C") };
  return { ok: true, value };
}

// src/index.js
import { createHash as createHash3, randomUUID as randomUUID5 } from "node:crypto";

// src/profile-connection.js
function findReusableProfileConnection(connections, profileId, { reuseExisting = false, hasProxyJumpOverride = false, target } = {}) {
  if (!reuseExisting || hasProxyJumpOverride) return null;
  return connections.find((connection) => connection.profileId === profileId && (target === void 0 || connection.host === target.host && connection.port === target.port && connection.username === target.username) && !connection.closing && !connection.connecting && !connection.dead) ?? null;
}

// src/agent-connect.js
function formatSavedResources(names) {
  return names.length > 0 ? names.join(", ") : "(none)";
}
function resolveProfileRef(entries, query) {
  const text = String(query ?? "").trim();
  const names = entries.map((entry) => entry.name).sort((left, right) => left.localeCompare(right, "zh-Hans-CN"));
  if (text === "") {
    return { ok: false, code: "no-profile", message: `no saved SSH resource was given. Available resources: ${formatSavedResources(names)}.` };
  }
  const byId = entries.find((entry) => entry.profileId === text);
  if (byId !== void 0) return { ok: true, profileId: byId.profileId, name: byId.name };
  const reference = /^ssh-profile:([0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})$/i.exec(text);
  if (reference) {
    const selected = entries.find((entry) => entry.profileId === reference[1]);
    return selected ? { ok: true, profileId: selected.profileId, name: selected.name } : { ok: false, code: "no-profile", message: "The referenced SSH resource no longer exists." };
  }
  const lowered = text.toLowerCase();
  const byName = entries.filter((entry) => entry.name.toLowerCase() === lowered);
  if (byName.length === 1) return { ok: true, profileId: byName[0].profileId, name: byName[0].name };
  if (byName.length > 1) {
    return { ok: false, code: "profile-ambiguous", message: `resource name "${text}" matches multiple saved SSH resources (${formatSavedResources(byName.map((entry) => entry.name))}); use the full name or the resource id from ssh_list.` };
  }
  const partial = entries.filter((entry) => entry.name.toLowerCase().includes(lowered));
  if (partial.length === 1) return { ok: true, profileId: partial[0].profileId, name: partial[0].name };
  if (partial.length > 1) {
    return { ok: false, code: "profile-ambiguous", message: `resource "${text}" matches multiple saved SSH resources (${formatSavedResources(partial.map((entry) => entry.name))}); use a longer name.` };
  }
  return { ok: false, code: "no-profile", message: `no saved SSH resource named "${text}". Available resources: ${formatSavedResources(names)}.` };
}
function noConnectionGuidance(requestedId, resourceNames, autoConnectEnabled) {
  const named = requestedId !== void 0 && requestedId !== null && String(requestedId) !== "";
  const listed = !autoConnectEnabled ? "" : resourceNames.length > 0 ? ` Saved SSH resources: ${formatSavedResources(resourceNames)}.` : " The operator has no saved SSH resources yet.";
  if (named) {
    const head2 = `connection "${requestedId}" does not exist.${listed}`;
    return autoConnectEnabled ? `${head2} Call ssh_connect_profile with one of those resource names to connect it.` : `${head2} Ask the operator to connect the server in the SSH panel.`;
  }
  const head = `no active SSH connection.${listed}`;
  return autoConnectEnabled ? `${head} Call ssh_connect_profile with one of those resource names to connect it, or ask the operator.` : `${head} Ask the operator to connect a server in the SSH panel.`;
}
var AUTO_CONNECT_DISABLED_MESSAGE = "AI \u81EA\u52A8\u8FDE\u63A5\u5DF2\u4FDD\u5B58\u670D\u52A1\u5668\u672A\u5F00\u542F\u3002\u8BF7\u64CD\u4F5C\u8005\u5728 \u8BBE\u7F6E \u2192 SSH \u8D44\u6E90 \u2192 \u300C\u5141\u8BB8 AI \u81EA\u52A8\u8FDE\u63A5\u5DF2\u4FDD\u5B58\u670D\u52A1\u5668\u300D\u6253\u5F00\u5F00\u5173\uFF0C\u6216\u7531\u64CD\u4F5C\u8005\u5728 SSH \u9762\u677F\u624B\u52A8\u8FDE\u63A5\u76EE\u6807\u670D\u52A1\u5668\u3002";

// src/index.js
import net2 from "node:net";
import ssh2 from "ssh2";
import { Service } from "@deepseek-ai/cordis";
import { credentialRef as credentialRef2 } from "@deepseek-ai/dsh-credentials";
import { defineDomain as defineDomain2, domainTable as domainTable2 } from "@deepseek-ai/dsh-storage-domain";
import { TypertRemoteService } from "@deepseek-ai/dsh-typert-protocol";

// src/policy-messages.js
function policyBlockedReason(category) {
  return t(`\u5B89\u5168\u7B56\u7565\u5DF2\u963B\u6B62\uFF1A${t(category)}\u3002\u8BF7\u52FF\u91CD\u8BD5/\u7ED5\u884C\uFF0C\u7531\u64CD\u4F5C\u8005\u5728\u53F3\u4FA7\u7EC8\u7AEF\u786E\u8BA4\u6267\u884C\u3002`);
}
var UNVERIFIED_LINE_REASON = "\u5B89\u5168\u7B56\u7565\u5DF2\u963B\u6B62\uFF1A\u65E0\u6CD5\u9A8C\u8BC1\u5386\u53F2\u547D\u4EE4\u6216\u81EA\u52A8\u8865\u5168\u540E\u7684\u5185\u5BB9\u3002\u8BF7\u624B\u52A8\u8F93\u5165\u53EA\u8BFB\u8BCA\u65AD\u547D\u4EE4\u3002";
var POLICY_NOTICE_PREFIX = "[DSH SSH \u5B89\u5168\u7B56\u7565]";

// src/safety.js
var CATEGORY_DELETE_FILES = "\u5220\u9664\u6587\u4EF6\u6216\u76EE\u5F55";
var ALL_CATEGORY_KEYS = Object.freeze([
  "delete-files",
  "bulk-delete",
  "db-destroy",
  "disk-format",
  "docker-destroy",
  "deploy-destroy",
  "git-destructive",
  "reboot-shutdown"
]);
var CATEGORY_LABELS = Object.freeze({
  "delete-files": "\u5220\u9664\u6587\u4EF6\u6216\u76EE\u5F55",
  "bulk-delete": "\u6279\u91CF\u5220\u9664\u6587\u4EF6",
  "db-destroy": "\u5220\u9664\u6570\u636E\u5E93\u6570\u636E\u6216\u5BF9\u8C61",
  "disk-format": "\u683C\u5F0F\u5316\u6216\u6539\u5199\u78C1\u76D8",
  "docker-destroy": "\u5220\u9664\u5BB9\u5668\u3001\u955C\u50CF\u6216\u5377",
  "deploy-destroy": "\u9500\u6BC1\u5DF2\u90E8\u7F72\u8D44\u6E90",
  "git-destructive": "\u4E0D\u53EF\u6062\u590D\u5730\u6E05\u7406\u4EE3\u7801\u5DE5\u4F5C\u533A",
  "reboot-shutdown": "\u91CD\u542F\u6216\u5173\u95ED\u670D\u52A1\u5668"
});
var IRREVERSIBLE_BLOCK_LIST = [
  [/(?:^|\s)(?:rm|unlink|shred|rmdir)\b/i, "delete-files", CATEGORY_DELETE_FILES],
  // Deny-list evasion is a real, observed failure mode: an agent whose `rm`
  // was blocked once re-issued the deletion through an equivalent form. These
  // entries cover the high-frequency vectors — batch deletion disguised as
  // find/xargs, and interpreter one-liners that call unlink/rmtree from
  // python/perl/ruby/php/node. A deny-list can never be exhaustive (any
  // script or pipeline can hide a deletion); the recoverable-trash and
  // backup layers are the consequence backstop, this list only narrows it.
  [/\bfind\b[\s\S]*\s-delete\b/i, "bulk-delete", "\u6279\u91CF\u5220\u9664\u6587\u4EF6"],
  [/\bfind\b[\s\S]*\s-exec(?:dir)?\b[\s\S]*\b(?:rm|unlink)\b/i, "bulk-delete", "\u6279\u91CF\u5220\u9664\u6587\u4EF6"],
  [/\bxargs\b[^|;&]*\b(?:rm|unlink)\b/i, "bulk-delete", "\u6279\u91CF\u5220\u9664\u6587\u4EF6"],
  [/\brimraf\b/i, "delete-files", CATEGORY_DELETE_FILES],
  [/\b(?:python3?|perl|ruby|php|node)\b[\s\S]*\b(?:unlink(?:Sync)?|rmtree|rmSync|rimraf|os\.remove|shutil\.rmtree|fs\.rm(?:Sync)?|fs\.unlink(?:Sync)?)\b/i, "bulk-delete", "\u901A\u8FC7\u811A\u672C\u89E3\u91CA\u5668\u5220\u9664\u6587\u4EF6"],
  [/\b(?:drop\s+(?:database|schema|table|view|user)|truncate\b|delete\s+from\b)\b/i, "db-destroy", "\u5220\u9664\u6570\u636E\u5E93\u6570\u636E\u6216\u5BF9\u8C61"],
  [/\b(?:mkfs(?:\.|\b)|dd\b|wipefs\b|fdisk\b|parted\b|sgdisk\b)\b/i, "disk-format", "\u683C\u5F0F\u5316\u6216\u6539\u5199\u78C1\u76D8"],
  [/\b(?:docker\s+(?:system\s+prune|container\s+prune|image\s+prune|volume\s+prune)|docker\s+(?:rm|rmi|volume\s+rm))\b/i, "docker-destroy", "\u5220\u9664\u5BB9\u5668\u3001\u955C\u50CF\u6216\u5377"],
  [/\b(?:kubectl\s+delete|helm\s+uninstall|terraform\s+destroy)\b/i, "deploy-destroy", "\u9500\u6BC1\u5DF2\u90E8\u7F72\u8D44\u6E90"],
  // `-[a-z]*f\b` missed the everyday `-fd` form (the \b demands f be last),
  // so the group matches any short-flag cluster containing f, or --force.
  [/\bgit\s+(?:reset\s+--hard|clean\s+(?:-[a-z]*f|--force))/i, "git-destructive", "\u4E0D\u53EF\u6062\u590D\u5730\u6E05\u7406\u4EE3\u7801\u5DE5\u4F5C\u533A"],
  [/\b(?:reboot|shutdown|poweroff|halt)\b/i, "reboot-shutdown", "\u91CD\u542F\u6216\u5173\u95ED\u670D\u52A1\u5668"]
];
var EXEC_POLICY_MODES = Object.freeze(["standard", "custom", "allowAll"]);
var STANDARD_POLICY = Object.freeze({ mode: "standard", allow: Object.freeze([]) });
function normalizeAllowList(list) {
  if (!Array.isArray(list)) return [];
  return [...new Set(list.filter((key) => ALL_CATEGORY_KEYS.includes(key)))];
}
function normalizeExactRules(rules) {
  if (!Array.isArray(rules)) return [];
  return [...new Set(rules.filter((rule) => typeof rule === "string" && rule.length <= 512 && /^[a-zA-Z0-9_./:-]+(?: +[a-zA-Z0-9_./:=,@%+-]+)*$/.test(rule.trim())).map((rule) => rule.trim()))].slice(0, 32);
}
function normalizePolicy(policy) {
  if (typeof policy === "string") {
    return EXEC_POLICY_MODES.includes(policy) ? { mode: policy, allow: [] } : { mode: "standard", allow: [] };
  }
  if (policy === null || policy === void 0) return { mode: "standard", allow: [] };
  const mode = EXEC_POLICY_MODES.includes(policy.mode) ? policy.mode : "standard";
  if (mode !== "custom") return { mode, allow: [] };
  return { mode, allow: normalizeAllowList(policy.allow) };
}
function blocked(category, categoryKey) {
  return {
    ok: false,
    category,
    categoryKey,
    // Short reason: surfaced on the ssh_write path (Enter was blocked) and as
    // the card title on ssh_exec/sftp_delete. Kept terse so the key advice
    // (don't retry, don't bypass, a human confirms) is visible at a glance.
    reason: policyBlockedReason(category)
  };
}
function assessShellCommand(command, policy = STANDARD_POLICY) {
  if (typeof command !== "string") return blocked(t("\u547D\u4EE4\u4E0D\u662F\u6587\u672C"), null);
  const value = command.trim();
  if (!value) return { ok: true };
  const tier = normalizePolicy(policy);
  if (tier.mode === "allowAll") return { ok: true };
  const released = tier.mode === "custom" ? new Set(tier.allow) : null;
  if (released && normalizeExactRules(policy.exact).includes(value)) return { ok: true };
  for (const [pattern, categoryKey, category] of IRREVERSIBLE_BLOCK_LIST) {
    if (!pattern.test(value)) continue;
    if (released !== null && released.has(categoryKey)) continue;
    return blocked(category, categoryKey);
  }
  return { ok: true };
}
function shellQuote(arg) {
  const text = typeof arg === "string" ? arg : String(arg ?? "");
  return `'${text.replace(/'/g, "'\\''")}'`;
}

// src/exec-cwd.js
var EXEC_CWD_MARKER = "__DSH_SSH_OPS_CWD_V2__";
var EXEC_CWD_ERROR_PREFIX = "ssh_exec:";
var POSIX_SHELLS = /* @__PURE__ */ new Set(["bash", "zsh", "sh", "dash", "ash", "ksh", "mksh"]);
function posixLoginShell(name) {
  return typeof name === "string" && POSIX_SHELLS.has(name.toLowerCase());
}
function quote(text) {
  return `'${text.replace(/'/g, `'\\''`)}'`;
}
function buildCwdResolverPrefix({ procRoot = "/proc" } = {}) {
  return `
__dsh_find_shell() {
  __dsh_count=0; __dsh_seen=0; __dsh_busy=0; __dsh_nonint=0; __dsh_pid=''; __dsh_detail=''
  [ -n "$SSH_CONNECTION" ] || return 1
  for __dsh_p in ${quote(procRoot)}/[0-9]*; do
    __dsh_n=\${__dsh_p##*/}
    case $__dsh_n in ''|*[!0-9]*) continue ;; esac
    __dsh_t=$(readlink "$__dsh_p/fd/0" 2>/dev/null) || continue
    case $__dsh_t in /dev/pts/*|/dev/tty[0-9]*|/dev/ttys[0-9]*) ;; *) continue ;; esac
    __dsh_c=$(cat "$__dsh_p/comm" 2>/dev/null) || continue
    case $__dsh_c in bash|zsh|sh|dash|ash|ksh|mksh) ;; *) continue ;; esac
    tr '\\0' '\\n' < "$__dsh_p/environ" 2>/dev/null | grep -Fxq "SSH_CONNECTION=$SSH_CONNECTION" || continue
    __dsh_seen=$((__dsh_seen + 1))
    __dsh_stat=$(cat "$__dsh_p/stat" 2>/dev/null) || continue
    __dsh_stat=\${__dsh_stat##*) }
    # Field-split through read, not through unquoted expansion: zsh keeps
    # SH_WORD_SPLIT off by default, so \`set -- $__dsh_stat\` yields one word
    # there and every field below reads back empty. read splits on IFS in
    # every shell this resolver may be handed to.
    __dsh_st=''; __dsh_ppid=''; __dsh_pgrp=''; __dsh_sid=''; __dsh_tty=''; __dsh_tpgid=''
    read -r __dsh_st __dsh_ppid __dsh_pgrp __dsh_sid __dsh_tty __dsh_tpgid __dsh_rest <<EOF
$__dsh_stat
EOF
    [ -n "$__dsh_tpgid" ] && [ "$__dsh_pgrp" = "$__dsh_tpgid" ] && [ "$__dsh_tty" != 0 ] || {
      __dsh_busy=$((__dsh_busy + 1))
      # Status 3 names up to three rejected candidates, so a "terminal busy"
      # report can be told apart from a resolver-side mismatch in the field.
      [ "$__dsh_busy" -le 3 ] && __dsh_detail="$__dsh_detail $__dsh_c($__dsh_n pgrp=$__dsh_pgrp tpgid=$__dsh_tpgid)"
      continue
    }
    # Foreground is necessary but not sufficient: bash -c/script jobs are
    # noninteractive, even when they inherit the terminal and SSH environment.
    __dsh_args=$(tr '\\0' '\\n' < "$__dsh_p/cmdline" 2>/dev/null | sed '1d')
    __dsh_valid=yes
    while IFS= read -r __dsh_arg; do
      case $__dsh_arg in ''|-i|-l|-il|-li|-|--|-s|--login|--noprofile|--norc) ;; *) __dsh_valid=no ;; esac
    done <<EOF
$__dsh_args
EOF
    [ "$__dsh_valid" = yes ] || {
      __dsh_nonint=$((__dsh_nonint + 1))
      [ "$__dsh_nonint" -le 3 ] && __dsh_detail="$__dsh_detail $__dsh_c($__dsh_n non-interactive)"
      continue
    }
    __dsh_count=$((__dsh_count + 1)); __dsh_pid=$__dsh_n
  done
  if [ "$__dsh_count" -eq 1 ]; then printf '%s' "$__dsh_pid"; return 0; fi
  [ "$__dsh_count" -gt 1 ] && return 2
  [ "$__dsh_seen" -eq 0 ] && return 1
  # Status 3 carries the rejected-candidate summary on stdout: the function
  # runs inside command substitution, so plain variables cannot cross back.
  printf '%s' "$__dsh_detail"
  return 3
}
__dsh_out=$(__dsh_find_shell); __dsh_status=$?
__dsh_pid=''; __dsh_encoded=''
if [ "$__dsh_status" -eq 0 ]; then
  __dsh_pid=$__dsh_out
  if ! cd -- ${quote(procRoot)}/"$__dsh_pid"/cwd 2>/dev/null || ! pwd -P >/dev/null 2>&1; then
    printf '${EXEC_CWD_MARKER}\\n'
    printf '%s\\n' '${EXEC_CWD_ERROR_PREFIX} interactive directory is unavailable; command was not executed' >&2
    exit 125
  fi
  __dsh_encoded=$(pwd -P | base64 | tr -d '\\r\\n')
elif [ "$__dsh_status" -eq 2 ]; then
  printf '%s\\n' '${EXEC_CWD_ERROR_PREFIX} multiple interactive shells match this connection; continuing from the login directory' >&2
elif [ "$__dsh_status" -eq 3 ]; then
  __dsh_msg='${EXEC_CWD_ERROR_PREFIX} interactive shell is busy or non-interactive; continuing from the login directory'\${__dsh_out:+ candidates:$__dsh_out}
  printf '%s\\n' "$__dsh_msg" >&2
fi
printf '${EXEC_CWD_MARKER}%s\\n' "$__dsh_encoded"
`.trim();
}
function buildCwdAwareCommand(command, options) {
  return `${buildCwdResolverPrefix(options)}
${command}`;
}
function extractExecCwd(stdout) {
  const text = String(stdout ?? "");
  if (!text.startsWith(EXEC_CWD_MARKER)) return { cwd: null, stdout: text };
  const newline = text.indexOf("\n");
  if (newline === -1) return { cwd: null, stdout: "" };
  const encoded = text.slice(EXEC_CWD_MARKER.length, newline);
  const decoded = /^[A-Za-z0-9+/]*={0,2}$/.test(encoded) ? Buffer.from(encoded, "base64").toString("utf8") : "";
  const cwd = decoded.endsWith("\n") ? decoded.slice(0, -1) : "";
  return { cwd: cwd.startsWith("/") && !cwd.includes("\0") ? cwd : null, stdout: text.slice(newline + 1) };
}
function execEchoWarning(cwd) {
  if (cwd !== null) return null;
  return t("\x1B[90m[ssh_exec \xB7 \u672A\u786E\u8BA4\u4EA4\u4E92\u76EE\u5F55\uFF1B\u8BF7\u4EE5\u9000\u51FA\u7801\u548C\u9519\u8BEF\u4FE1\u606F\u786E\u8BA4\u662F\u5426\u6267\u884C\uFF0C\u672A\u63A2\u6D4B\u5230\u7EC8\u7AEF\u65F6\u4F7F\u7528\u767B\u5F55\u521D\u59CB\u76EE\u5F55]\x1B[0m");
}

// src/trash.js
var TRASH_MARKER = "__DSH_TRASH_V1__";
var TRASH_RETENTION_MS = 24 * 60 * 60 * 1e3;
var DELETE_PROGRAMS = /* @__PURE__ */ new Set(["rm", "unlink", "rmdir"]);
var RM_FLAGS = /* @__PURE__ */ new Set(["r", "R", "f", "v", "d", "i"]);
var RMDIR_FLAGS = /* @__PURE__ */ new Set(["v"]);
var UNSAFE_CHARS = /* @__PURE__ */ new Set([";", "&", "|", "<", ">", "`", "$", "*", "?", "[", "]", "(", ")", "{", "}", "#", "	", "\n", "\r"]);
function tokenizeLiteralCommand(command) {
  const tokens = [];
  let current = "";
  let hasToken = false;
  let firstQuoted = false;
  let i = 0;
  const n = command.length;
  const startToken = (fromQuote) => {
    if (!hasToken) {
      hasToken = true;
      firstQuoted = fromQuote;
    }
  };
  const endToken = () => {
    if (hasToken) {
      tokens.push({ text: current, quoted: firstQuoted });
      current = "";
      hasToken = false;
    }
  };
  while (i < n) {
    const ch = command[i];
    if (ch === "'") {
      const end = command.indexOf("'", i + 1);
      if (end === -1) return null;
      startToken(true);
      current += command.slice(i + 1, end);
      i = end + 1;
      continue;
    }
    if (ch === '"') {
      let j = i + 1;
      let part = "";
      let closed = false;
      while (j < n) {
        const c = command[j];
        if (c === "\\") {
          const next = command[j + 1];
          if (next === '"' || next === "\\" || next === "$" || next === "`") {
            part += next;
            j += 2;
            continue;
          }
          return null;
        }
        if (c === '"') {
          closed = true;
          j++;
          break;
        }
        if (c === "$" || c === "`") return null;
        part += c;
        j++;
      }
      if (!closed) return null;
      startToken(true);
      current += part;
      i = j;
      continue;
    }
    if (ch === "\\") {
      const next = command[i + 1];
      if (next === void 0 || next === "\n") return null;
      startToken(false);
      current += next;
      i += 2;
      continue;
    }
    if (ch === " " || ch === "	") {
      endToken();
      i++;
      continue;
    }
    if (UNSAFE_CHARS.has(ch)) return null;
    if (ch.charCodeAt(0) < 32 || ch.charCodeAt(0) === 127) return null;
    startToken(false);
    current += ch;
    i++;
  }
  endToken();
  return tokens;
}
function parseSimpleDeleteCommand(command) {
  if (typeof command !== "string") return null;
  const tokens = tokenizeLiteralCommand(command.trim());
  if (tokens === null || tokens.length < 2) return null;
  const program = tokens[0].text;
  if (!DELETE_PROGRAMS.has(program)) return null;
  const targets = [];
  let noMoreFlags = false;
  for (let i = 1; i < tokens.length; i++) {
    const token = tokens[i].text;
    if (!noMoreFlags && token === "--") {
      noMoreFlags = true;
      continue;
    }
    if (!noMoreFlags && token.startsWith("-") && token.length > 1) {
      if (token.startsWith("--")) return null;
      for (const flag of token.slice(1)) {
        const allowed = program === "rmdir" ? RMDIR_FLAGS : RM_FLAGS;
        if (!allowed.has(flag)) return null;
      }
      continue;
    }
    if (token === "-" || token.length === 0) return null;
    if (/[\t\n\r\0]/.test(token)) return null;
    if (token === "/" || token === "." || token === "..") return null;
    if (token.startsWith("~")) {
      if (tokens[i].quoted) {
        targets.push({ kind: "plain", path: token });
      } else if (token === "~" || !token.startsWith("~/")) {
        return null;
      } else if (token.length === 2) {
        return null;
      } else {
        targets.push({ kind: "home", path: token.slice(2) });
      }
    } else {
      targets.push({ kind: "plain", path: token });
    }
  }
  if (targets.length === 0) return null;
  return { program, targets };
}
function quoteTarget(target) {
  if (target.kind === "home") {
    return `"$HOME/${target.path}"`;
  }
  return shellSingleQuote(target.path);
}
function buildTrashCommand(targets, { retentionMs = TRASH_RETENTION_MS } = {}) {
  const retentionSec = Math.max(1, Math.floor(retentionMs / 1e3));
  const list = targets.map(quoteTarget).join(" ");
  return [
    '__dsh_t="$HOME/.dsh-trash"',
    `mkdir -p "$__dsh_t" || { printf '__DSH_TRASH_V1__\\terror\\ttrash-dir\\n'; exit 0; }`,
    "__dsh_n=$(date +%s)",
    '__dsh_m="$__dsh_t/manifest.tsv"',
    'if [ -f "$__dsh_m" ]; then',
    `  __dsh_cut=$((__dsh_n - ${retentionSec}))`,
    '  __dsh_tmp="$__dsh_t/.purge.$$"',
    `  awk -F'\\t' -v c="$__dsh_cut" '$3+0 > 0 && $3+0 < c { print $1 }' "$__dsh_m" > "$__dsh_tmp" 2>/dev/null || : > "$__dsh_tmp"`,
    "  __dsh_purged=0",
    "  while IFS= read -r __dsh_x; do",
    '    case "$__dsh_x" in ""|"."|".."|*/*) continue ;; esac',
    '    if rm -rf "$__dsh_t/$__dsh_x"; then __dsh_purged=$((__dsh_purged + 1)); fi',
    '  done < "$__dsh_tmp"',
    '  if [ "$__dsh_purged" -gt 0 ]; then',
    `    awk -F'\\t' -v c="$__dsh_cut" '!($3+0 > 0 && $3+0 < c)' "$__dsh_m" > "$__dsh_tmp" 2>/dev/null && cat "$__dsh_tmp" > "$__dsh_m"`,
    "  fi",
    '  rm -f "$__dsh_tmp"',
    `  printf '${TRASH_MARKER}\\tpurged\\t%d\\n' "$__dsh_purged"`,
    "fi",
    "__dsh_i=0",
    `for __dsh_p in ${list}; do`,
    '  case "$__dsh_p" in /*) : ;; *) __dsh_p="./$__dsh_p" ;; esac',
    "  __dsh_q=$__dsh_p",
    '  while : ; do case "$__dsh_q" in */) __dsh_q="${__dsh_q%/}" ;; *) break ;; esac; done',
    '  case "$__dsh_q" in /*) __dsh_abs=$__dsh_q ;; *) __dsh_abs="$(pwd -P 2>/dev/null || pwd)/${__dsh_q#./}" ;; esac',
    '  if [ ! -e "$__dsh_q" ] && [ ! -L "$__dsh_q" ]; then',
    `    printf '${TRASH_MARKER}\\tmissing\\t%s\\n' "$__dsh_abs"`,
    "    continue",
    "  fi",
    "  __dsh_b=${__dsh_q##*/}",
    '  __dsh_name="$__dsh_n-$__dsh_b"',
    '  __dsh_d="$__dsh_t/$__dsh_name"',
    '  while [ -e "$__dsh_d" ] || [ -L "$__dsh_d" ]; do',
    "    __dsh_i=$((__dsh_i + 1))",
    '    __dsh_name="$__dsh_n-$__dsh_i-$__dsh_b"',
    '    __dsh_d="$__dsh_t/$__dsh_name"',
    "  done",
    '  if mv "$__dsh_q" "$__dsh_d"; then',
    `    printf '%s\\t%s\\t%s\\t%s\\n' "$__dsh_name" "$__dsh_abs" "$__dsh_n" "$(date -u +%Y%m%dT%H%M%SZ)" >> "$__dsh_m"`,
    `    printf '${TRASH_MARKER}\\tmoved\\t%s\\t%s\\n' "$__dsh_abs" "$__dsh_d"`,
    "  else",
    `    printf '${TRASH_MARKER}\\tfailed\\t%s\\n' "$__dsh_abs"`,
    "  fi",
    "done",
    "exit 0"
  ].join("\n");
}
function parseTrashOutput(stdout) {
  const events = [];
  const kept = [];
  for (const line of String(stdout ?? "").split("\n")) {
    if (!line.startsWith(TRASH_MARKER)) {
      kept.push(line);
      continue;
    }
    const parts = line.split("	");
    if (parts[1] === "moved" && parts.length >= 4) {
      events.push({ event: "moved", original: parts[2], trashPath: parts[3] });
    } else if ((parts[1] === "missing" || parts[1] === "failed" || parts[1] === "error") && parts.length >= 3) {
      events.push({ event: parts[1], original: parts[2] });
    } else if (parts[1] === "purged" && parts.length >= 3) {
      events.push({ event: "purged", count: Number(parts[2]) || 0 });
    }
  }
  return { events, stdout: kept.join("\n") };
}
function shellSingleQuote(text) {
  return `'${String(text).replace(/'/g, "'\\''")}'`;
}

// src/scp.js
var CONTROL_CHAR_RE = /[\0\r\n]/;
function scpCommand(direction, remotePath) {
  if (typeof remotePath !== "string" || remotePath.length === 0 || CONTROL_CHAR_RE.test(remotePath)) {
    throw new Error("SCP remote path must be non-empty and contain no NUL or line breaks");
  }
  if (direction !== "f" && direction !== "t") throw new Error(`unsupported SCP direction: ${direction}`);
  return `scp -${direction} -- ${shellQuote(remotePath)}`;
}
function scpFileName(remotePath) {
  const name = remotePath.replace(/\/+$/, "").split("/").at(-1);
  if (!name || name === "." || name === ".." || CONTROL_CHAR_RE.test(name)) {
    throw new Error("SCP upload requires a complete remote file path");
  }
  return name;
}
var ScpReader = class {
  constructor(stream, timeoutMs = 3e4) {
    this.chunks = [];
    this.waiters = [];
    this.failure = null;
    this.closed = false;
    this.timer = setTimeout(() => this.finish(new Error("SCP transfer timed out")), timeoutMs);
    stream.on("data", (chunk) => this.push(Buffer.from(chunk)));
    stream.on("error", (error) => this.finish(error));
    stream.on("close", () => this.finish());
  }
  push(chunk) {
    if (this.closed || chunk.length === 0) return;
    this.chunks.push(chunk);
    this.flush();
  }
  finish(error = null) {
    if (this.closed) return;
    this.closed = true;
    this.failure = error;
    clearTimeout(this.timer);
    this.flush();
  }
  available() {
    return this.chunks.reduce((total, chunk) => total + chunk.length, 0);
  }
  take(count) {
    if (this.available() < count) return null;
    const out = Buffer.allocUnsafe(count);
    let offset = 0;
    while (offset < count) {
      const chunk = this.chunks[0];
      const use = Math.min(chunk.length, count - offset);
      chunk.copy(out, offset, 0, use);
      offset += use;
      if (use === chunk.length) this.chunks.shift();
      else this.chunks[0] = chunk.subarray(use);
    }
    return out;
  }
  read(count) {
    return new Promise((resolve2, reject) => {
      const waiter = { count, resolve: resolve2, reject };
      this.waiters.push(waiter);
      this.flush();
    });
  }
  async line() {
    const bytes = [];
    while (true) {
      const byte = await this.read(1);
      if (byte[0] === 10) return Buffer.concat(bytes).toString("utf8");
      bytes.push(byte);
      if (bytes.length > 8192) throw new Error("SCP protocol line is too long");
    }
  }
  flush() {
    while (this.waiters.length > 0) {
      const waiter = this.waiters[0];
      const data = this.take(waiter.count);
      if (data) {
        this.waiters.shift();
        waiter.resolve(data);
        continue;
      }
      if (this.closed) {
        this.waiters.shift();
        waiter.reject(this.failure ?? new Error("SCP channel closed unexpectedly"));
        continue;
      }
      break;
    }
  }
};
async function expectAck(reader) {
  const code = (await reader.read(1))[0];
  if (code === 0) return;
  if (code === 1 || code === 2) throw new Error((await reader.line()).trim() || "remote SCP rejected the transfer");
  throw new Error(`invalid SCP acknowledgement byte: ${code}`);
}
async function readFileHeader(reader, stream) {
  while (true) {
    const line = await reader.line();
    if (line.startsWith("T")) {
      stream.write(Buffer.from([0]));
      continue;
    }
    const match = /^C([0-7]{4}) ([0-9]+) ([^\r\n]+)$/.exec(line);
    if (!match) throw new Error(`unsupported SCP file header: ${line}`);
    return { size: Number(match[2]), name: match[3] };
  }
}
async function scpUpload(stream, remotePath, data) {
  const reader = new ScpReader(stream);
  try {
    await expectAck(reader);
    const name = scpFileName(remotePath);
    stream.write(Buffer.from(`C0644 ${data.length} ${name}
`, "utf8"));
    await expectAck(reader);
    stream.write(data);
    stream.write(Buffer.from([0]));
    await expectAck(reader);
    return { bytes: data.length };
  } finally {
    reader.finish();
  }
}
async function scpDownload(stream, maxBytes) {
  const reader = new ScpReader(stream);
  try {
    stream.write(Buffer.from([0]));
    const header = await readFileHeader(reader, stream);
    if (!Number.isSafeInteger(header.size)) throw new Error("SCP file size is invalid");
    if (header.size > maxBytes) {
      stream.write(Buffer.from("file exceeds configured download limit\n", "utf8"));
      try {
        stream.close();
      } catch {
      }
      return { bytes: header.size, data: Buffer.alloc(0), truncated: true };
    }
    stream.write(Buffer.from([0]));
    const data = await reader.read(header.size);
    await expectAck(reader);
    stream.write(Buffer.from([0]));
    return { bytes: header.size, data, truncated: false };
  } finally {
    reader.finish();
  }
}

// src/redact.js
var RULES = [
  [/-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----[\s\S]*?(?:-----END [A-Z0-9 ]*PRIVATE KEY-----|$)/gi, "*** private key redacted ***"],
  [/(authorization\s*[:=]\s*bearer\s+)\S+/gi, "$1***"],
  [/\b(AWS_SECRET_ACCESS_KEY|API_KEY|API_TOKEN|ACCESS_TOKEN|SECRET|PASSWORD|PASSWD)\s*[=:]\s*(?:"[^"\r\n]*(?:"|(?=\r|\n|$))|'[^'\r\n]*(?:'|(?=\r|\n|$))|[^\s'"]+)/gi, "$1=***"],
  [/(mysql|postgres(?:ql)?|redis):\/\/[^\s:@/]+:[^@\s/]+(?:@|(?=\s|\/|$))/gi, "$1://***@"],
  [/\bsk-[A-Za-z0-9_-]{12,}\b/g, "sk-***"]
];
function redactForModel(text) {
  let value = String(text ?? "");
  let redacted = false;
  for (const [pattern, replacement] of RULES) {
    pattern.lastIndex = 0;
    if (pattern.test(value)) redacted = true;
    pattern.lastIndex = 0;
    value = value.replace(pattern, replacement);
  }
  return { text: value, redacted };
}

// src/net-errors.js
var TRANSIENT_CODES = /* @__PURE__ */ new Set([
  "ECONNRESET",
  "ECONNREFUSED",
  "ETIMEDOUT",
  "EHOSTUNREACH",
  "ENETUNREACH",
  "EAI_AGAIN",
  "EPIPE"
]);
var PERMANENT_MESSAGE_RE = /authenticat|permission|denied/i;
var TRANSIENT_MESSAGE_RE = /reset|timeout|timed out|kex|handshake|socket/i;
function isTransientConnectError(error) {
  const code = error?.code === void 0 ? "" : String(error.code);
  if (code !== "" && !TRANSIENT_CODES.has(code)) return false;
  const message = String(error?.message ?? error);
  if (PERMANENT_MESSAGE_RE.test(message)) return false;
  return TRANSIENT_CODES.has(code) || TRANSIENT_MESSAGE_RE.test(message);
}

// src/ssh-banner.js
import { Duplex } from "node:stream";
var SOFTWARE_RE = /^[ \t]*([^ \t]+)(?:[ \t]+(.*))?$/;
var IDENT_RE = /^SSH-(\d+)\.(\d+)-(.*)$/;
var PROTOCOL_199 = "1.99";
var PROTOCOL_2 = "2.0";
var CRLF = "\r\n";
function identLineEnd(buf) {
  let start = 0;
  for (let i = 0; i < buf.length; i += 1) {
    if (buf[i] !== 10) continue;
    const isIdent = i - start >= 4 && buf[start] === 83 && buf[start + 1] === 83 && buf[start + 2] === 72 && buf[start + 3] === 45;
    if (isIdent) return { start, end: i + 1 };
    start = i + 1;
  }
  return null;
}
var buildLine = (protocol, software, trailing) => "SSH-" + protocol + "-" + software + trailing;
var malformed = (text) => t("\u5BF9\u7AEF\u6A2A\u5E45\u4E0D\u89C4\u8303\uFF08\u539F\u6587 ") + JSON.stringify(text) + t("\uFF09");
function planBannerRepair(line) {
  const text = String(line).replace(/[\r\n]+$/, "");
  const match = text.match(IDENT_RE);
  if (match === null) {
    return { action: "reject", reason: t("\u6A2A\u5E45\u6CA1\u6709 SSH-<\u534F\u8BAE\u7248\u672C>-<\u8F6F\u4EF6\u7248\u672C> \u7ED3\u6784") };
  }
  const [, major, minor, rest] = match;
  const token = rest.match(SOFTWARE_RE);
  const software = token === null ? "" : token[1].replace(/[\s\0]+$/, "");
  const comments = token === null || token[2] === void 0 ? "" : token[2];
  const trailing = comments === "" ? "" : " " + comments;
  if (major === "1" && minor === "99") {
    if (software === "") return { action: "reject", reason: t("SSH-1.99 \u4E4B\u540E\u7F3A\u5C11\u8F6F\u4EF6\u7248\u672C") };
    const rebuilt2 = buildLine(PROTOCOL_199, software, trailing);
    return {
      action: rebuilt2 === text ? "keep" : "rewrite",
      next: rebuilt2 + CRLF,
      reason: rebuilt2 === text ? "" : malformed(text)
    };
  }
  if (major !== "2") {
    return { action: "reject", reason: t("\u5BF9\u7AEF\u53EA\u63D0\u4F9B SSH-") + major + "." + minor + t("\uFF0Cssh2 \u4E0D\u652F\u6301 SSH-1 \u534F\u8BAE") };
  }
  if (software === "") return { action: "reject", reason: t("SSH-2.0 \u4E4B\u540E\u7F3A\u5C11\u8F6F\u4EF6\u7248\u672C") };
  const rebuilt = buildLine(PROTOCOL_2, software, trailing);
  return {
    action: rebuilt === text ? "keep" : "rewrite",
    next: rebuilt + CRLF,
    reason: rebuilt === text ? "" : malformed(text)
  };
}
function isIdentMismatchError(error) {
  return /invalid identification string/i.test(String(error?.message ?? error ?? ""));
}
function readBanner(sock, { timeoutMs, maxBytes }) {
  return new Promise((resolve2, reject) => {
    let buf = Buffer.alloc(0);
    const settle = (fn, arg) => {
      clearTimeout(timer);
      sock.pause();
      sock.off("data", onData);
      sock.off("error", onError);
      sock.off("close", onClose);
      fn(arg);
    };
    const onData = (chunk) => {
      buf = Buffer.concat([buf, chunk]);
      const found = identLineEnd(buf);
      if (found !== null) settle(resolve2, { buf, found });
      else if (buf.length > maxBytes) settle(reject, new Error(t("\u5BF9\u7AEF\u53D1\u6765\u7684\u6807\u8BED\u8FC7\u957F\uFF0C\u8BFB\u53D6\u6A2A\u5E45\u5DF2\u653E\u5F03")));
    };
    const onError = (error) => settle(reject, error);
    const onClose = () => settle(reject, new Error(t("\u8BFB\u53D6\u6A2A\u5E45\u524D\u8FDE\u63A5\u5DF2\u88AB\u5BF9\u7AEF\u5173\u95ED")));
    const timer = setTimeout(
      () => settle(reject, new Error(t("\u5BF9\u7AEF\u6CA1\u6709\u53D1\u9001 SSH \u6A2A\u5E45\uFF08\u8BFB\u53D6\u8D85\u65F6\uFF09"))),
      timeoutMs
    );
    sock.on("data", onData);
    sock.on("error", onError);
    sock.on("close", onClose);
  });
}
async function withRepairedBanner(sock, { timeoutMs = 1e4, maxBytes = 8192 } = {}) {
  const { buf, found } = await readBanner(sock, { timeoutMs, maxBytes });
  const banner = buf.subarray(found.start, found.end).toString("latin1");
  const plan = planBannerRepair(banner);
  if (plan.action === "reject") {
    sock.destroy();
    const error = new Error(t("\u5BF9\u7AEF SSH \u6A2A\u5E45\u65E0\u6CD5\u4F7F\u7528\uFF1A") + plan.reason);
    error.banner = banner.replace(/[\r\n]+$/, "");
    throw error;
  }
  const head = Buffer.concat([
    buf.subarray(0, found.start),
    Buffer.from(plan.next, "latin1"),
    buf.subarray(found.end)
  ]);
  const duplex = new Duplex({
    read() {
      sock.resume();
    },
    write(chunk, encoding, callback) {
      sock.write(chunk, encoding, callback);
    },
    final(callback) {
      sock.end(callback);
    },
    destroy(error, callback) {
      sock.destroy();
      callback(error);
    },
    // ssh2 calls this on its transport behind a typeof guard; forwarding it
    // keeps TCP_NODELAY working even though ssh2 no longer owns the socket.
    setNoDelay(noDelay) {
      if (typeof sock.setNoDelay === "function") sock.setNoDelay(noDelay);
    }
  });
  duplex.on("error", () => {
  });
  sock.on("data", (chunk) => {
    if (!duplex.push(chunk)) sock.pause();
  });
  sock.on("error", (error) => duplex.destroy(error));
  sock.on("end", () => duplex.push(null));
  sock.on("close", () => {
    if (!duplex.writableEnded) duplex.destroy();
  });
  duplex.push(head);
  sock.resume();
  return { stream: duplex, plan, banner: banner.replace(/[\r\n]+$/, "") };
}

// src/ssh-auth.js
var AUTH_METHOD_ORDER = ["none", "password", "publickey", "agent", "keyboard-interactive"];
function createAuthTracker() {
  return {
    /** Method names actually offered, in order. */
    attempts: [],
    /** Last USERAUTH_FAILURE `methods left` list (what the server still accepts). */
    lastMethodsLeft: null,
    /** Any server-allowed list seen — the most informative failure detail. */
    sawFailure: false,
    /** A keyboard-interactive prompt round-trip happened. */
    kbdSeen: false,
    /** The round-trip asked for a one-time code (2FA), not just the password. */
    mfaSeen: false,
    /** ...and a code was actually supplied for it. */
    mfaAnswered: false
  };
}
function makeAuthHandler(tracker, { hasPassword, hasPrivateKey, hasAgent, tryKeyboard }) {
  const available = AUTH_METHOD_ORDER.filter((method) => {
    if (method === "password") return hasPassword === true;
    if (method === "publickey") return hasPrivateKey === true;
    if (method === "agent") return hasAgent === true;
    if (method === "keyboard-interactive") return tryKeyboard === true;
    return true;
  });
  let next = 0;
  return (methodsLeft, partialSuccess, _cb) => {
    if (Array.isArray(methodsLeft) && methodsLeft.length > 0) {
      tracker.lastMethodsLeft = [...methodsLeft];
      tracker.sawFailure = true;
    }
    if (partialSuccess === true) {
      tracker.partialSuccesses = (tracker.partialSuccesses ?? 0) + 1;
      if (tracker.partialSuccesses <= available.length) {
        next = available[0] === "none" ? 1 : 0;
      }
    }
    if (next >= available.length) return false;
    const method = available[next];
    next += 1;
    tracker.attempts.push(method);
    return method;
  };
}
var TRANSPORT_CUT_RE = /connection closed before handshake|Connection lost before handshake|keepalive timeout|ECONNRESET|EPIPE|read ECONNRESET/i;
var AUTH_REJECTED_RE = /All configured authentication methods failed/;
function isServerDisconnect(error) {
  return error instanceof Error && Number.isInteger(error.code) && error.code >= 1 && error.code <= 15;
}
var DISCONNECT_REASON_NAMES = {
  1: "HOST_NOT_ALLOWED_TO_CONNECT",
  2: "PROTOCOL_ERROR",
  3: "KEY_EXCHANGE_FAILED",
  4: "RESERVED",
  5: "MAC_ERROR",
  6: "COMPRESSION_ERROR",
  7: "SERVICE_NOT_AVAILABLE",
  8: "PROTOCOL_VERSION_NOT_SUPPORTED",
  9: "HOST_KEY_NOT_VERIFIABLE",
  10: "CONNECTION_LOST",
  12: "TOO_MANY_CONNECTIONS",
  13: "AUTH_CANCELED_BY_USER",
  14: "NO_MORE_AUTH_METHODS_AVAILABLE",
  15: "ILLEGAL_USER_NAME"
};
var DISCONNECT_CODE_HINTS = {
  1: "the host refused the connection by policy (hosts.allow/deny or an allowlist on the device)",
  3: "the key exchange failed on the device side \u2014 a legacy device may need the legacy algorithms option",
  7: "the device's SSH service is unavailable \u2014 it may be overloaded or sshd is not fully up; retry later",
  12: "the device hit its connection/VTY limit \u2014 wait for other sessions to free up or raise the device limit",
  14: "the device saw every offered auth method rejected \u2014 verify the credentials and the account's allowed methods",
  15: "the username is not known to the device or not allowed to log in"
};
var DISCONNECT_TEXT_HINTS = [
  { re: /already (?:been )?(?:logged|connected)|logged (?:in|on) (?:elsewhere|on another)/i, hint: "the account is already logged in elsewhere \u2014 many devices allow only one active session per account" },
  { re: /RADIUS|TACACS|LDAP|AAA (?:server|backend)/i, hint: "the device cannot reach its authentication backend (RADIUS/TACACS/LDAP) \u2014 logins fail until it recovers" },
  { re: /VTY|virtual terminal/i, hint: "the device's VTY lines are exhausted or misconfigured" },
  { re: /auth\w*[ ?]?timed? ?out|timed? ?out (?:during|waiting for) auth/i, hint: "the device's authentication timeout is shorter than the login round trip \u2014 check network latency or the device timeout" },
  { re: /\blocked\b|\bdisabled\b|deactivated/i, hint: "the account appears locked or disabled on the device" }
];
var CONNECT_FAILURE_STAGES = Object.freeze({
  AUTH: "auth",
  TRANSPORT: "transport",
  PROTOCOL: "protocol",
  // Local credential problem (an encrypted key saved without its passphrase,
  // an unparseable key): the server never saw an authentication attempt.
  CREDENTIAL: "credential",
  UNKNOWN: "unknown"
});
function keyParseDiagnosis(message) {
  if (!/Cannot parse privateKey|no passphrase given|Private key is encrypted|integrity check failed|bad passphrase/i.test(message)) {
    return void 0;
  }
  if (/no passphrase given|Private key is encrypted/i.test(message)) {
    return {
      stage: CONNECT_FAILURE_STAGES.CREDENTIAL,
      reason: "key-encrypted-without-passphrase",
      message: t("\u79C1\u94A5\u662F\u52A0\u5BC6\u7684\uFF0C\u4F46\u300C\u79C1\u94A5\u53E3\u4EE4\u300D\u662F\u7A7A\u7684\u2014\u2014\u53E3\u4EE4\u6CA1\u6709\u968F\u8FDE\u63A5\u9001\u51FA\uFF0C\u8FD9\u628A\u79C1\u94A5\u89E3\u4E0D\u5F00"),
      hints: [
        t("\u6253\u5F00\u8BE5\u670D\u52A1\u5668\uFF08\u6216\u5171\u4EAB\u51ED\u636E\uFF09\u7684\u7F16\u8F91\u8868\u5355\uFF0C\u5728\u300C\u79C1\u94A5\u53E3\u4EE4\u300D\u4E00\u680F\u586B\u5199\u751F\u6210\u79C1\u94A5\u65F6\u8BBE\u7F6E\u7684\u53E3\u4EE4\uFF0C\u4FDD\u5B58\u540E\u91CD\u8FDE"),
        t("\u53E3\u4EE4\u586B\u5728\u300C\u5BC6\u7801\u300D\u6216\u300C\u7B2C\u4E8C\u56E0\u7D20\uFF1A\u5BC6\u7801\u300D\u91CC\u4E0D\u4F1A\u751F\u6548\uFF1A\u90A3\u662F\u767B\u5F55\u670D\u52A1\u5668\u7528\u7684\u5BC6\u7801\u69FD\uFF0C\u4E0D\u662F\u89E3\u5BC6\u79C1\u94A5\u7684\u53E3\u4EE4\u69FD")
      ]
    };
  }
  if (/integrity check failed|bad passphrase/i.test(message)) {
    return {
      stage: CONNECT_FAILURE_STAGES.CREDENTIAL,
      reason: "key-bad-passphrase",
      message: t("\u79C1\u94A5\u53E3\u4EE4\u4E0D\u6B63\u786E\uFF1A\u7528\u5F53\u524D\u4FDD\u5B58\u7684\u53E3\u4EE4\u89E3\u4E0D\u5F00\u8FD9\u628A\u79C1\u94A5"),
      hints: [t("\u5728\u7F16\u8F91\u8868\u5355\u7684\u300C\u79C1\u94A5\u53E3\u4EE4\u300D\u91CC\u91CD\u65B0\u8F93\u5165\u6B63\u786E\u7684\u53E3\u4EE4\u540E\u4FDD\u5B58\uFF08\u7559\u7A7A\u8868\u793A\u4FDD\u6301\u539F\u503C\uFF09")]
    };
  }
  return {
    stage: CONNECT_FAILURE_STAGES.CREDENTIAL,
    reason: "key-unparseable",
    message: t("\u65E0\u6CD5\u89E3\u6790\u8FD9\u628A\u79C1\u94A5\u7684\u683C\u5F0F"),
    hints: [message, t("\u786E\u8BA4\u7C98\u8D34\u7684\u662F\u5B8C\u6574\u79C1\u94A5\uFF08\u542B\u9996\u5C3E BEGIN/END \u884C\uFF09\uFF0COpenSSH \u6216 PEM \u683C\u5F0F\uFF1B.pub \u516C\u94A5\u4E0D\u80FD\u7528\u4E8E\u767B\u5F55")]
  };
}
function wasAuthCut(tracker, error) {
  if (!tracker) return false;
  const authStarted = tracker.sawFailure || tracker.kbdSeen || tracker.attempts.length > 1;
  if (!authStarted) return false;
  if (error instanceof Error && TRANSPORT_CUT_RE.test(error.message)) return true;
  if (error instanceof Error && error.level === "handshake" && tracker.kbdSeen) return true;
  return isServerDisconnect(error) && tracker.kbdSeen;
}
function authHints(tracker, { hasPassword, hasPrivateKey }) {
  const hints = [];
  const tried = tracker?.attempts ?? [];
  if (tried.includes("password")) hints.push("the password may be wrong, or this account is not allowed to log in with a password");
  if (tried.includes("publickey")) hints.push("the private key may not be authorized on the server (missing from authorized_keys), unreadable, or need a passphrase");
  if (tried.includes("agent")) hints.push("none of the keys in the local ssh-agent is authorized for this account (check ssh-add -l on this machine)");
  const left = tracker?.lastMethodsLeft;
  if (Array.isArray(left) && left.length > 0) {
    hints.push(`the server still accepts: ${left.join(", ")}`);
    if (!left.includes("password") && left.includes("keyboard-interactive") && hasPassword) {
      if (tracker?.mfaSeen === true && tracker?.mfaAnswered !== true) {
        hints.push("the server asked for a one-time code; enable \u300C\u4E8C\u6B21\u9A8C\u8BC1\u300D in the plugin settings and enter the code when connecting");
      } else {
        hints.push("the server requires keyboard-interactive (MFA/one-time code); the plugin answered prompts with the saved password \u2014 if the code is dynamic, authenticate manually in the SSH panel instead");
      }
    }
    if (!left.includes("password") && !left.includes("keyboard-interactive") && !left.includes("publickey") && hasPrivateKey) {
      hints.push("the server rejected the key's algorithm or type; check which host key/signature algorithms the device enables");
    }
  }
  hints.push("verify the account is not expired or locked, and that the server permits logins from this source");
  return hints;
}
var TRANSPORT_HINTS = {
  "connection closed before handshake": "the device or a firewall closed the TCP/SSH transport \u2014 common with rate limiting, fail2ban, or devices that drop unauthenticated sessions",
  "Connection lost before handshake": "the device or a firewall closed the TCP/SSH transport \u2014 common with rate limiting, fail2ban, or devices that drop unauthenticated sessions",
  keepalive: "the peer stopped responding while the handshake was in flight (network drop or device overload)",
  ECONNRESET: "the TCP connection was reset \u2014 a firewall, VPN, or the server itself dropped the session",
  EPIPE: "the TCP connection was reset \u2014 a firewall, VPN, or the server itself dropped the session"
};
var PROTOCOL_HINTS = [
  { re: /signature verification failed/i, hint: "the server's host-key signature did not verify \u2014 the device's key encoding or signature algorithm may be off-spec, or the key changed" },
  { re: /no matching (key exchange|host key|cipher|MAC)|protocol negotiation|Couldn't agree/i, hint: "no shared SSH algorithm \u2014 this is usually a legacy device; retry the connection with the legacy algorithms option enabled" },
  { re: /Invalid identification string/i, hint: "the device's SSH banner is malformed; the plugin retries such handshakes with the banner normalized \u2014 a persistent failure means the device speaks a non-SSH protocol on this port" },
  { re: /Host key (does not match|verification failed|denied)/i, hint: "the presented host key did not match the negotiated type or the stored fingerprint \u2014 confirm the server identity before changing the host-key policy" }
];
function classifyConnectFailure(error, tracker, creds = {}) {
  if (!(error instanceof Error)) {
    return { stage: CONNECT_FAILURE_STAGES.UNKNOWN, reason: "unknown", message: String(error ?? "connection failed"), hints: [] };
  }
  const message = error.message ?? String(error);
  const keyParse = keyParseDiagnosis(message);
  if (keyParse !== void 0) return keyParse;
  if (error.level === "client-authentication" || AUTH_REJECTED_RE.test(message)) {
    const hints = authHints(tracker, creds);
    const tried = tracker?.attempts?.join(", ") || "none";
    return {
      stage: CONNECT_FAILURE_STAGES.AUTH,
      reason: "auth-rejected",
      message: `authentication rejected by the server (tried: ${tried})`,
      hints
    };
  }
  if (isServerDisconnect(error)) {
    const name = DISCONNECT_REASON_NAMES[error.code] ?? `reason ${error.code}`;
    const desc = message.trim();
    const hints = [];
    const codeHint = DISCONNECT_CODE_HINTS[error.code];
    if (codeHint) hints.push(codeHint);
    for (const { re, hint } of DISCONNECT_TEXT_HINTS) {
      if (re.test(desc)) hints.push(hint);
    }
    if (hints.length === 0) {
      hints.push("the device closed the connection itself with the reason above; its own log will say what triggered it");
    }
    return {
      stage: CONNECT_FAILURE_STAGES.TRANSPORT,
      reason: "server-disconnect",
      message: `the server disconnected (code ${error.code} ${name})${desc !== "" && desc !== name ? `: ${desc}` : ""}`,
      hints
    };
  }
  if (TRANSPORT_CUT_RE.test(message)) {
    const matched = Object.entries(TRANSPORT_HINTS).find(([key]) => key === message.toLowerCase().trim() || message.toLowerCase().includes(key.toLowerCase()));
    return {
      stage: CONNECT_FAILURE_STAGES.TRANSPORT,
      reason: "transport-cut",
      message,
      hints: [matched ? matched[1] : "the SSH transport died mid-handshake; retry, and check firewalls/rate limits between here and the device"]
    };
  }
  if (error.level === "handshake" || error.level === "protocol") {
    const hint = PROTOCOL_HINTS.find(({ re }) => re.test(message));
    return {
      stage: CONNECT_FAILURE_STAGES.PROTOCOL,
      reason: "handshake-failed",
      message,
      hints: hint ? [hint.hint] : ["the SSH handshake violated the protocol; capture the device's SSH version output if this persists"]
    };
  }
  return { stage: CONNECT_FAILURE_STAGES.UNKNOWN, reason: "unknown", message, hints: [] };
}
function formatConnectFailure(diagnosis, target) {
  const lines = [`${target}: ${diagnosis.message}`];
  if (diagnosis.hints.length > 0) {
    lines.push("Likely causes / next steps:");
    for (const hint of diagnosis.hints) lines.push(`- ${hint}`);
  }
  return lines.join("\n");
}

// src/ssh-agent.js
function applyAgentForwarding(connectConfig, enabled, env = process.env) {
  if (enabled !== true) return { ok: true };
  const agentSocket = env.SSH_AUTH_SOCK;
  if (typeof agentSocket !== "string" || agentSocket === "") {
    return {
      ok: false,
      error: {
        code: "agent-unavailable",
        message: t("\u5DF2\u5F00\u542F SSH Agent \u8F6C\u53D1\uFF0C\u4F46\u672C\u673A\u6CA1\u6709\u8FD0\u884C ssh-agent\uFF08SSH_AUTH_SOCK \u672A\u8BBE\u7F6E\uFF09\uFF1B\u542F\u52A8\u7CFB\u7EDF\u7684 ssh-agent \u5E76\u52A0\u8F7D\u5BC6\u94A5\u540E\u91CD\u8BD5")
      }
    };
  }
  connectConfig.agent = agentSocket;
  connectConfig.agentForward = true;
  return { ok: true };
}

// src/terminal-input.js
var MAX_INPUT_LINE_LENGTH = 8192;
function processTerminalInput(state, text, decide) {
  let forwarded = "";
  let blockedReason = null;
  for (const char of text) {
    if (char === "\r" || char === "\n") {
      if (decide !== null) {
        const decision = state.inputKnown ? decide(state.inputLine) : { ok: false, reason: t(UNVERIFIED_LINE_REASON) };
        if (decision.ok) {
          forwarded += char;
        } else {
          forwarded += "";
          blockedReason ??= decision.reason;
        }
      } else {
        forwarded += char;
      }
      state.inputLine = "";
      state.inputKnown = true;
      continue;
    }
    if (char === "") {
      state.inputLine = "";
      state.inputKnown = true;
      forwarded += char;
      continue;
    }
    if (char === "\b" || char === "\x7F") {
      if (state.inputKnown) state.inputLine = state.inputLine.slice(0, -1);
      forwarded += char;
      continue;
    }
    if (char === "\x1B" || char === "	") {
      state.inputKnown = false;
      forwarded += char;
      continue;
    }
    if (char.codePointAt(0) < 32) {
      forwarded += char;
      continue;
    }
    if (state.inputKnown) {
      state.inputLine += char;
      if (state.inputLine.length > MAX_INPUT_LINE_LENGTH) state.inputKnown = false;
    }
    forwarded += char;
  }
  return { forwarded, blockedReason };
}

// src/envelope.js
function fail(code, message) {
  return { code, message };
}
function failResult(code, message) {
  return { ok: false, error: { code, message } };
}

// src/mfa.js
// Servers that front SSH with a bastion or 2FA often ask for the one-time code
// through keyboard-interactive instead of (or in addition to) a password. The
// prompt wording differs per vendor, so match the vocabulary every common
// token/OTP UI uses rather than a single fixed phrase.
const MFA_PROMPT_PATTERN = /verification code|one[- ]?time|pass\s*code|passcode|\botp\b|\btotp\b|authenticator|security code|\btoken\b|动态|验证码|二次|口令|\bcode\b/i;
function isMfaPrompt(prompt) {
  return MFA_PROMPT_PATTERN.test(typeof prompt === "string" ? prompt : "");
}

// src/db-ops.js
import net from "node:net";
import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

// src/db-safety.js
var DESTRUCTIVE_VERBS = /* @__PURE__ */ new Set(["DROP", "TRUNCATE", "SHUTDOWN"]);
var WHITESPACE = /* @__PURE__ */ new Set([" ", "	", "\n", "\r", "\f", "\v"]);
var IDENT_START = /[A-Za-z_]/;
var IDENT_PART = /[A-Za-z0-9_$]/;
function isEscapeStringPrefix(sql, quoteIndex) {
  const e = quoteIndex - 1;
  if (e < 0 || sql[e] !== "e" && sql[e] !== "E") return false;
  return e === 0 || !IDENT_PART.test(sql[e - 1]);
}
function statementVerbs(sql) {
  return scanTokens(sql).map((stmt) => stmt.tokens[0] && stmt.tokens[0].depth === 0 ? stmt.tokens[0].word : null).filter((verb) => verb !== null);
}
function assessSqlStatement(sql) {
  if (typeof sql !== "string" || sql.trim() === "") return { blocked: false };
  for (const verb of statementVerbs(sql)) {
    if (DESTRUCTIVE_VERBS.has(verb)) {
      return { blocked: true, reason: t(`${verb} \u4E0D\u53EF\u6062\u590D\u6216\u4F1A\u505C\u5E93`), verb };
    }
  }
  const { literal, diverges } = scanTokensBoth(sql);
  if (diverges) {
    for (const stmt of literal) {
      const first = stmt.tokens[0];
      if (first && first.depth === 0 && DESTRUCTIVE_VERBS.has(first.word)) {
        return { blocked: true, reason: t(`${first.word} \u4E0D\u53EF\u6062\u590D\u6216\u4F1A\u505C\u5E93\uFF08\u53CD\u659C\u6760\u5F15\u53F7\u4F7F\u8BED\u53E5\u8FB9\u754C\u968F\u65B9\u8A00\u800C\u53D8\uFF0C\u8BF7\u6539\u7528 '' \u5F15\u53F7\u8F6C\u4E49\u91CD\u5199\uFF09`), verb: first.word };
      }
    }
  }
  return { blocked: false };
}
var READONLY_VERBS = /* @__PURE__ */ new Set(["SELECT", "SHOW", "DESCRIBE", "DESC", "EXPLAIN", "WITH"]);
var WRITE_KEYWORDS = /* @__PURE__ */ new Set([
  "INSERT",
  "UPDATE",
  "DELETE",
  "MERGE",
  "TRUNCATE",
  "REPLACE",
  "CREATE",
  "ALTER",
  "DROP",
  "RENAME",
  "GRANT",
  "REVOKE",
  "CALL",
  "DO",
  "SET",
  "LOAD",
  "HANDLER",
  "INTO",
  "LOCK",
  "UNLOCK",
  "SHARE",
  "OPTIMIZE",
  "PURGE",
  "FLUSH",
  "RESET",
  "KILL",
  "SHUTDOWN",
  "PREPARE",
  "EXECUTE",
  "DEALLOCATE",
  "START",
  "STOP",
  "BEGIN",
  "COMMIT",
  "ROLLBACK",
  "SAVEPOINT",
  "ANALYZE"
]);
function scanTokens(sql, { escapes = true } = {}) {
  const statements = [];
  let current = null;
  const n = sql.length;
  let i = 0;
  let depth = 0;
  const closeStatement = () => {
    if (current && current.tokens.length > 0) statements.push(current);
    current = null;
    depth = 0;
  };
  while (i < n) {
    const ch = sql[i];
    if (WHITESPACE.has(ch)) {
      i++;
      continue;
    }
    if (ch === "-" && sql[i + 1] === "-" || ch === "#") {
      i += ch === "#" ? 1 : 2;
      while (i < n && sql[i] !== "\n") i++;
      continue;
    }
    if (ch === "/" && sql[i + 1] === "*") {
      if (sql[i + 2] === "!") {
        i += 3;
        while (i < n && sql[i] >= "0" && sql[i] <= "9") i++;
        continue;
      }
      i += 2;
      while (i < n && !(sql[i] === "*" && sql[i + 1] === "/")) i++;
      i += 2;
      continue;
    }
    if (ch === "$") {
      const opener = /^\$([A-Za-z_][A-Za-z0-9_]*)?\$/.exec(sql.slice(i));
      if (opener !== null) {
        const close = sql.indexOf(opener[0], i + opener[0].length);
        i = close === -1 ? n : close + opener[0].length;
        continue;
      }
    }
    if (ch === "'" || ch === '"' || ch === "`") {
      const quote2 = ch;
      const stringEscapes = escapes || quote2 === "'" && isEscapeStringPrefix(sql, i);
      i++;
      while (i < n) {
        const c = sql[i];
        if (stringEscapes && c === "\\") {
          i += 2;
          continue;
        }
        if (c === quote2) {
          if (sql[i + 1] === quote2) {
            i += 2;
            continue;
          }
          i++;
          break;
        }
        i++;
      }
      continue;
    }
    if (ch === ";") {
      closeStatement();
      i++;
      continue;
    }
    if (ch === "(") {
      depth++;
      i++;
      continue;
    }
    if (ch === ")") {
      depth = Math.max(0, depth - 1);
      i++;
      continue;
    }
    if (ch === "." || ch === ",") {
      if (!current) current = { tokens: [] };
      current.tokens.push({ word: ch, raw: ch, depth, isCall: false });
      i++;
      continue;
    }
    if (IDENT_START.test(ch)) {
      if (!current) current = { tokens: [] };
      let j = i;
      while (j < n && IDENT_PART.test(sql[j])) j++;
      let k = j;
      while (k < n && WHITESPACE.has(sql[k])) k++;
      const isCall = sql[k] === "(";
      current.tokens.push({ word: sql.slice(i, j).toUpperCase(), raw: sql.slice(i, j), depth, isCall });
      i = j;
      continue;
    }
    i++;
  }
  closeStatement();
  return statements;
}
function scanTokensBoth(sql) {
  const primary = scanTokens(sql);
  if (!sql.includes("\\")) return { primary, literal: primary, diverges: false };
  const literal = scanTokens(sql, { escapes: false });
  return { primary, literal, diverges: JSON.stringify(primary) !== JSON.stringify(literal) };
}
function assessReadOnlySql(sql) {
  if (typeof sql !== "string" || sql.trim() === "") return { ok: true, verbs: [] };
  const { primary: statements, diverges } = scanTokensBoth(sql);
  if (diverges) {
    return { ok: false, reason: t("\u67E5\u8BE2\u4E2D\u7684\u53CD\u659C\u6760\u5F15\u53F7\uFF08\\' \u7B49\uFF09\u4F7F\u8BED\u53E5\u8FB9\u754C\u5728 MySQL \u4E0E PostgreSQL/SQLite \u95F4\u5B58\u5728\u6B67\u4E49\uFF1B\u8BF7\u6539\u7528 '' \u5F15\u53F7\u8F6C\u4E49\u91CD\u5199\u540E\u518D\u6267\u884C"), verbs: statements.map((stmt) => stmt.tokens[0].word) };
  }
  const verbs = statements.map((stmt) => stmt.tokens[0].word);
  for (const stmt of statements) {
    const verb = stmt.tokens[0].word;
    if (!READONLY_VERBS.has(verb)) {
      return { ok: false, reason: t(`\u53EA\u8BFB\u67E5\u8BE2\u4E0D\u5141\u8BB8\u4EE5 \u201C${verb}\u201D \u5F00\u5934\u7684\u8BED\u53E5\uFF08\u4EC5\u5141\u8BB8 SELECT/SHOW/DESCRIBE/EXPLAIN/WITH\uFF09`), verbs };
    }
    for (const token of stmt.tokens) {
      if (token.word === "CREATE" && verb === "SHOW") continue;
      if (token.word === "REPLACE" && token.isCall) continue;
      if (WRITE_KEYWORDS.has(token.word)) {
        return { ok: false, reason: t(`\u53EA\u8BFB\u67E5\u8BE2\u4E2D\u4E0D\u5141\u8BB8\u51FA\u73B0 ${token.word}\uFF1B\u5982\u9700\u53D8\u66F4\u8BF7\u8D70 db_execute\uFF08\u9AD8\u5371\u4F1A\u8F6C\u4EBA\u5DE5\u786E\u8BA4\uFF09\u6216\u6570\u636E\u5E93\u9762\u677F`), verbs };
      }
    }
  }
  return { ok: true, verbs };
}
var QUARANTINE_SUFFIX_RE = /_to_be_dropped_\d{8}(_\d+)?$/;
function parseDestructiveTarget(sql) {
  if (typeof sql !== "string" || sql.trim() === "") return null;
  if (scanTokensBoth(sql).diverges) return null;
  for (const stmt of scanTokens(sql)) {
    const tokens = stmt.tokens;
    if (tokens.length === 0 || tokens[0].depth !== 0) continue;
    const verb = tokens[0].word;
    if (!DESTRUCTIVE_VERBS.has(verb)) continue;
    if (verb === "SHUTDOWN") return { verb, kind: null, identifier: null };
    let i = 1;
    let kind;
    const kindWord = tokens[i]?.word;
    if (verb === "TRUNCATE") {
      kind = "table";
      if (kindWord === "TABLE") i++;
    } else if (kindWord === "TABLE") {
      kind = "table";
      i++;
    } else if (kindWord === "DATABASE") {
      kind = "database";
      i++;
    } else if (kindWord === "SCHEMA") {
      kind = "schema";
      i++;
    } else return { verb, kind: null, identifier: null };
    if (tokens[i]?.word === "IF" && tokens[i + 1]?.word === "EXISTS") i += 2;
    const parts = [];
    let expectPart = true;
    for (; i < tokens.length && tokens[i].depth === 0; i++) {
      const word = tokens[i].word;
      if (word === ".") {
        if (expectPart || parts.length === 0) break;
        parts.push(".");
        expectPart = true;
        continue;
      }
      if (word === ",") break;
      if (!expectPart) break;
      parts.push(tokens[i].raw);
      expectPart = false;
    }
    const identifier = parts.join("").replace(/\.$/, "");
    return { verb, kind, identifier: identifier.length > 0 ? identifier : null };
  }
  return null;
}

// src/db-drivers.js
var DB_TYPE_DEFAULTS = Object.freeze({
  mysql: 3306,
  postgresql: 5432,
  opengauss: 5432,
  clickhouse: 8123,
  redis: 6379,
  mongodb: 27017
});
function defaultDbPort(type) {
  return DB_TYPE_DEFAULTS[type] ?? 0;
}
function isPgFamily(type) {
  return type === "postgresql" || type === "opengauss";
}
function isSqlType(type) {
  return type === "mysql" || isPgFamily(type) || type === "sqlite" || type === "clickhouse";
}
function needsNetwork(type) {
  return type !== "sqlite";
}
async function openSqlite(database) {
  if (typeof database !== "string" || database.trim() === "") {
    throw new Error(t("SQLite \u8FDE\u63A5\u9700\u8981\u586B\u5199\u6570\u636E\u5E93\u6587\u4EF6\u8DEF\u5F84\uFF08database \u5B57\u6BB5\uFF09"));
  }
  let sqlite;
  try {
    sqlite = await import("node:sqlite");
  } catch (error) {
    throw new Error(t(`\u5F53\u524D\u5BBF\u4E3B\u7684 Node.js \u4E0D\u63D0\u4F9B\u5185\u7F6E SQLite\uFF08node:sqlite\uFF09\uFF1A${error.message}`));
  }
  const db = new sqlite.DatabaseSync(database, { enableForeignKeyConstraints: true });
  return db;
}
function sqliteColumns(stmt, rows) {
  if (typeof stmt.columns === "function") {
    const columns = stmt.columns();
    if (Array.isArray(columns) && columns.length > 0) {
      return columns.map((column) => column.name ?? column.column ?? String(column));
    }
  }
  return rows.length > 0 ? Object.keys(rows[0]) : [];
}
function sqliteQuery(db, statement, bindings = [], maxRows = 200) {
  const stmt = db.prepare(statement);
  const rows = stmt.all(...bindings).map((row) => ({ ...row }));
  const truncated = rows.length > maxRows;
  return {
    // Same shape as the mysql/pg paged results (fieldNames), so the shared
    // query/export consumers stay driver-agnostic.
    fieldNames: sqliteColumns(stmt, rows),
    rows: truncated ? rows.slice(0, maxRows) : rows,
    truncated
  };
}
function sqliteExecute(db, statement, bindings = []) {
  const stmt = db.prepare(statement);
  const result = stmt.run(...bindings);
  return { affectedRows: Number(result.changes ?? 0), insertId: result.lastInsertRowid ?? null };
}
function sqliteListTables(db) {
  const rows = db.prepare(
    "SELECT name FROM sqlite_master WHERE type IN ('table','view') AND name NOT LIKE 'sqlite_%' ORDER BY name"
  ).all();
  return rows.map((row) => row.name);
}
function sqliteDescribeTable(db, table) {
  const quoted = `"${String(table).replaceAll('"', '""')}"`;
  const rows = db.prepare(`PRAGMA table_info(${quoted})`).all().map((row) => ({ ...row }));
  return rows.map((row) => ({
    name: row.name,
    type: String(row.type ?? "").length > 0 ? String(row.type) : "ANY",
    nullable: Number(row.notnull ?? 0) === 0,
    key: Number(row.pk ?? 0) > 0 ? "PRI" : void 0,
    default: row.dflt_value ?? void 0,
    extra: null
  }));
}
function clickhouseParamType(value) {
  if (typeof value === "boolean") return "UInt8";
  if (typeof value === "number" && Number.isFinite(value)) {
    return Number.isInteger(value) ? value < 0 ? "Int64" : "UInt64" : "Float64";
  }
  if (typeof value === "bigint") return "Int64";
  return "String";
}
function translateClickHouseParams(statement, params) {
  const values = Array.isArray(params) ? params : [];
  let sql = "";
  let index = 0;
  let i = 0;
  const take = (count) => {
    sql += statement.slice(i, i + count);
    i += count;
  };
  const searchParams = [];
  while (i < statement.length) {
    const ch = statement[i];
    if (ch === "'" || ch === '"' || ch === "`") {
      const quote2 = ch;
      const start = i;
      take(1);
      while (i < statement.length) {
        if (statement[i] === "\\" && quote2 === "'") {
          take(2);
          continue;
        }
        if (statement[i] === quote2) {
          take(1);
          if (statement[i] === quote2) {
            take(1);
            continue;
          }
          break;
        }
        take(1);
      }
      void start;
    } else if (ch === "-" && statement[i + 1] === "-") {
      while (i < statement.length && statement[i] !== "\n") take(1);
    } else if (ch === "/" && statement[i + 1] === "*") {
      take(2);
      while (i < statement.length && !(statement[i] === "*" && statement[i + 1] === "/")) take(1);
      take(2);
    } else if (ch === "?") {
      if (index >= values.length) throw new Error(t("ClickHouse \u53C2\u6570\u4E2A\u6570\u591A\u4E8E SQL \u4E2D\u7684 ? \u5360\u4F4D\u7B26"));
      index += 1;
      const value = values[index - 1];
      sql += `{p${index}:${clickhouseParamType(value)}}`;
      searchParams.push([`param_p${index}`, value === null || value === void 0 ? "" : String(value)]);
      i += 1;
    } else {
      take(1);
    }
  }
  if (index !== values.length) throw new Error(t(`ClickHouse \u53C2\u6570\u4E2A\u6570\uFF08${values.length}\uFF09\u4E0E SQL \u5360\u4F4D\u7B26\uFF08${index}\uFF09\u4E0D\u4E00\u81F4`));
  return { sql, searchParams };
}
function clickhouseEndpoint(record) {
  const { host, port, username, password, database, ssl } = record.config;
  const secure = ssl === "preferred" || ssl === "verify";
  const scheme = secure ? "https" : "http";
  return {
    url: `${scheme}://${host}:${port}/`,
    headers: {
      ...username ? { "X-ClickHouse-User": username } : {},
      ...password ? { "X-ClickHouse-Key": password } : {},
      ...database ? { "X-ClickHouse-Database": database } : {}
    },
    secure
  };
}
function clickhouseError(status, body) {
  const text = String(body ?? "").trim();
  const match = text.match(/DB::Exception:\s*([^\n]+)/);
  return `ClickHouse HTTP ${status}: ${match ? match[1] : text.slice(0, 300)}`;
}
async function clickhouseRequest(record, statement, options = {}) {
  const fetchImpl = options.fetchImpl ?? globalThis.fetch;
  if (typeof fetchImpl !== "function") throw new Error(t("\u5F53\u524D\u5BBF\u4E3B\u4E0D\u63D0\u4F9B fetch\uFF0C\u65E0\u6CD5\u4F7F\u7528 ClickHouse HTTP \u63A5\u53E3"));
  const { url, headers } = clickhouseEndpoint(record);
  const search = new URLSearchParams(options.searchParams ?? []);
  const response = await fetchImpl(`${url}?${search.toString()}`, {
    method: "POST",
    headers: { ...headers, "Content-Type": "text/plain; charset=utf-8" },
    body: options.body ?? statement,
    signal: options.signal
  });
  const text = await response.text();
  if (!response.ok) throw new Error(clickhouseError(response.status, text));
  return text;
}
async function clickhouseQuery(record, statement, bindings = [], options = {}) {
  const maxRows = options.maxRows ?? 200;
  if (/\bFORMAT\s+\w+\s*$/i.test(statement.trim())) {
    throw new Error(t("\u8BF7\u53BB\u6389\u8BED\u53E5\u672B\u5C3E\u7684 FORMAT \u5B50\u53E5\uFF1A\u5BFC\u51FA\u683C\u5F0F\u7531 db_query/db_export \u81EA\u884C\u6307\u5B9A"));
  }
  const { sql, searchParams } = translateClickHouseParams(statement, bindings);
  const text = await clickhouseRequest(record, `${sql}
FORMAT JSONCompact`, {
    signal: options.signal,
    fetchImpl: options.fetchImpl,
    searchParams: [
      ...searchParams,
      ["max_result_rows", String(maxRows + 1)],
      ["result_overflow_mode", "break"]
    ]
  });
  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    throw new Error(t(`ClickHouse \u8FD4\u56DE\u4E86\u975E JSON \u7ED3\u679C\uFF1A${text.slice(0, 200)}`));
  }
  const columns = (payload.meta ?? []).map((field) => field.name);
  const rows = (payload.data ?? []).map((tuple) => {
    const row = {};
    columns.forEach((name, index) => {
      row[name] = tuple[index];
    });
    return row;
  });
  const truncated = rows.length > maxRows;
  return { fieldNames: columns, rows: truncated ? rows.slice(0, maxRows) : rows, truncated };
}
async function clickhouseExecute(record, statement, bindings = [], options = {}) {
  const { sql, searchParams } = translateClickHouseParams(statement, bindings);
  await clickhouseRequest(record, sql, { signal: options.signal, fetchImpl: options.fetchImpl, searchParams });
  return { affectedRows: 0, insertId: null };
}
async function clickhouseListTables(record, options = {}) {
  const text = await clickhouseRequest(record, "SHOW TABLES FORMAT JSONCompact", { signal: options.signal, fetchImpl: options.fetchImpl });
  const payload = JSON.parse(text);
  return (payload.data ?? []).map((tuple) => String(tuple[0]));
}
async function clickhouseDescribeTable(record, table, options = {}) {
  const quoted = `\`${String(table).replaceAll("`", "``")}\``;
  const text = await clickhouseRequest(record, `DESCRIBE TABLE ${quoted} FORMAT JSONCompact`, { signal: options.signal, fetchImpl: options.fetchImpl });
  const payload = JSON.parse(text);
  const rows = (payload.data ?? []).map((tuple) => {
    const row = {};
    (payload.meta ?? []).forEach((field, index) => {
      row[field.name] = tuple[index];
    });
    return row;
  });
  return rows.map((row) => ({
    name: row.name,
    type: String(row.type ?? ""),
    // DESCRIBE reports Nullable(T) wrapping; surface the wrapped nullability.
    nullable: /^Nullable\(/.test(String(row.type ?? "")),
    key: row.is_in_primary_key === 1 || row.is_in_primary_key === "1" ? "PRI" : void 0,
    default: row.default_expression ? String(row.default_expression) : void 0,
    extra: row.default_type ?? null
  }));
}
var EXPORT_DELIMITERS = Object.freeze({ comma: ",", tab: "	", semicolon: ";", pipe: "|" });
function toCsv(columns, rows, { delimiter = ",", header = true } = {}) {
  const escape = (value) => {
    if (value === null || value === void 0) return "";
    const text = typeof value === "object" ? JSON.stringify(value) : String(value);
    return /["\n\r\u2028\u2029]/.test(text) || text.includes(delimiter) ? `"${text.replaceAll('"', '""')}"` : text;
  };
  const lines = [];
  if (header) lines.push(columns.map(escape).join(delimiter));
  for (const row of rows) lines.push(columns.map((column) => escape(row[column])).join(delimiter));
  return `${lines.join("\r\n")}\r
`;
}
function toJson(columns, rows) {
  const projected = rows.map((row) => {
    const item = {};
    for (const column of columns) item[column] = row[column] ?? null;
    return item;
  });
  return `${JSON.stringify(projected, null, 2)}
`;
}

// src/db-ops.js
function normalizeQueryTimeoutMs(value) {
  if (value === 0) return 0;
  if (Number.isInteger(value) && value >= 1e3 && value <= DB_QUERY_TIMEOUT_MAX_MS) return value;
  return void 0;
}
var EXPORT_DEFAULT_ROWS = 5e4;
var EXPORT_MAX_ROWS = 2e5;
var EXPORT_INLINE_LIMIT = 256 * 1024;
var DB_TX_IDLE_MS = 5 * 60 * 1e3;
var DB_TCP_KEEPALIVE_MS = 3e4;
var DB_PING_AFTER_IDLE_MS = 3e4;
var DB_DEADLINES = Object.freeze({
  /** One statement round-trip (server statement_timeout is 30s, plus grace). */
  op: 35e3,
  /** Acquiring a pooled connection (pg pool.connect / mysql getConnection). */
  checkout: 12e3,
  /** Best-effort cleanup round-trips: RESET statement_timeout, cursor close. */
  reset: 2e3,
  /** Liveness ping of a pooled connection before reuse after an idle period. */
  ping: 1e4,
  /** Whole db_connect handshake + validation checkout. */
  connect: 2e4,
  /** Driver-level connect timeout (pg connectionTimeoutMillis, mysql connectTimeout). */
  poolConnection: 1e4,
  /** Teardown: pool.end()/quit()/close() and transaction disposal. */
  end: 5e3
});
function raceDeadline(work, { signal, timeoutMs, label, onLose }) {
  return new Promise((resolve2, reject) => {
    let settled = false;
    let timer = null;
    const cleanup = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      if (signal) signal.removeEventListener("abort", onAbort);
    };
    const lose = (error) => {
      if (settled) return;
      settled = true;
      cleanup();
      try {
        onLose?.(error);
      } catch {
      }
      reject(error);
    };
    function onAbort() {
      lose(new Error(`${label} cancelled`));
    }
    work.then(
      (value) => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve2(value);
      },
      (error) => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(error);
      }
    );
    if (signal) {
      if (signal.aborted) {
        onAbort();
        return;
      }
      signal.addEventListener("abort", onAbort, { once: true });
    }
    if (Number.isFinite(timeoutMs)) {
      timer = setTimeout(() => lose(new Error(`${label} timed out after ${timeoutMs}ms`)), timeoutMs);
    }
  });
}
function buildMysqlSsl(ssl) {
  if (!ssl || ssl === "disabled") return void 0;
  return { rejectUnauthorized: ssl === "verify" };
}
function buildPgSsl(ssl) {
  if (!ssl || ssl === "disabled") return false;
  return { rejectUnauthorized: ssl === "verify" };
}
function buildRedisSocket(ssl, host, port) {
  const socket = { host, port };
  if (ssl && ssl !== "disabled") {
    socket.tls = true;
    socket.rejectUnauthorized = ssl === "verify";
  }
  return socket;
}
function buildMongoOptions(ssl) {
  if (!ssl || ssl === "disabled") return {};
  return { tls: true, tlsAllowInvalidCertificates: ssl === "preferred" };
}
var LOOPBACK_RE = /^(127\.\d{1,3}\.\d{1,3}\.\d{1,3}|localhost|::1)$/i;
function isLoopbackHost(host) {
  return LOOPBACK_RE.test(String(host ?? ""));
}
function pickSshConnectionId({ sshConnectionId, viaSsh, host, resolveActive }) {
  if (sshConnectionId !== void 0) return { sshConnectionId };
  const mode = viaSsh ?? "auto";
  if (mode === "no") return { sshConnectionId: void 0 };
  const resolved = resolveActive();
  if (!resolved.ok) {
    if (mode === "yes") return { error: resolved.error };
    return { sshConnectionId: void 0 };
  }
  if (mode === "yes" || isLoopbackHost(host)) {
    return { sshConnectionId: resolved.connectionId };
  }
  return { sshConnectionId: void 0 };
}
var DB_IDENTIFIER_RE = /^[A-Za-z_][A-Za-z0-9_$]*(\.[A-Za-z_][A-Za-z0-9_$]*)?$/;
function validateDbIdentifier(name) {
  if (typeof name !== "string" || name.length > 128 || !DB_IDENTIFIER_RE.test(name)) return { ok: false };
  return { ok: true };
}
function quotePgIdentifier(name) {
  return name.split(".").map((part) => `"${part.replace(/"/g, '""')}"`).join(".");
}
function defaultExportName(connectionName, format) {
  const stem = String(connectionName ?? "query").replace(/[^A-Za-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "query";
  const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, 19);
  return `dsh-export-${stem}-${stamp}.${format}`;
}
function buildPreviewSql(dialect, table, limit, offset) {
  if (!validateDbIdentifier(table).ok) return { ok: false, error: `illegal table name: ${String(table)}` };
  if (dialect === "mysql") {
    return { ok: true, sql: "SELECT * FROM ?? LIMIT ? OFFSET ?", params: [table, limit, offset] };
  }
  if (dialect === "sqlite") {
    const quoted = `"${String(table).replaceAll('"', '""')}"`;
    return { ok: true, sql: `SELECT * FROM ${quoted} LIMIT ? OFFSET ?`, params: [limit, offset] };
  }
  if (dialect === "clickhouse") {
    const quoted = `\`${String(table).replaceAll("`", "``")}\``;
    return { ok: true, sql: `SELECT * FROM ${quoted} LIMIT ? OFFSET ?`, params: [limit, offset] };
  }
  return { ok: true, sql: `SELECT * FROM ${quotePgIdentifier(table)} LIMIT $1 OFFSET $2`, params: [limit, offset] };
}
var QUARANTINE_CAPABLE_TYPES = /* @__PURE__ */ new Set(["mysql", "postgresql", "opengauss", "sqlite"]);
var BACKUP_TABLE_CAP = 20;
function backupFileNameStem(record, target) {
  const sanitize = (text) => String(text).replace(/[^A-Za-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "x";
  const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, 19);
  return `dsh-backup-${sanitize(record.name)}-${sanitize(target)}-${stamp}`;
}
function describeBackupEntry(entry) {
  if (entry.error) return t(`- ${entry.target}\uFF1A\u5907\u4EFD\u5931\u8D25\uFF08${entry.error}\uFF09`);
  const bits = [`- ${entry.target} \u2192 ${entry.path}`];
  if (entry.schemaPath) bits.push(t(`\uFF08\u542B schema\uFF1A${entry.schemaPath}\uFF09`));
  if (entry.truncated) bits.push(t("\uFF08\u8D85\u8FC7\u884C\u6570\u4E0A\u9650\uFF0C\u5DF2\u622A\u65AD\uFF09"));
  bits.push(t(`\uFF0C${entry.bytes} \u5B57\u8282`));
  return bits.join("");
}
function backupSummary(backup) {
  if (!Array.isArray(backup) || backup.length === 0) return t("\u672C\u6B21\u672A\u751F\u6210\u81EA\u52A8\u5907\u4EFD\u3002");
  return t(`\u5DF2\u81EA\u52A8\u5907\u4EFD\uFF08\u8BEF\u5220\u53EF\u4ECE\u4E0B\u5217\u6587\u4EF6\u6062\u590D\uFF09\uFF1A
${backup.map(describeBackupEntry).join("\n")}`);
}
function serializeDbValue(value) {
  const walk = (val) => {
    if (val === void 0) return null;
    if (typeof val === "bigint") return val.toString();
    if (Buffer.isBuffer(val)) return val.toString("utf8");
    if (val instanceof Date) return val.toISOString();
    if (val && typeof val === "object") {
      if (typeof val.toHexString === "function") return val.toHexString();
      if (typeof val.toString === "function" && val.constructor?.name === "Decimal128") return val.toString();
      if (Array.isArray(val)) return val.map(walk);
      const out = {};
      for (const [key, entry] of Object.entries(val)) out[key] = walk(entry);
      return out;
    }
    return val;
  };
  return walk(value);
}
var DbOpsManager = class {
  /** @param {import("./index.js").default} sshOpsService */
  constructor(sshOpsService, maxDbRows = 200) {
    this.sshOpsService = sshOpsService;
    this.maxDbRows = maxDbRows;
    this.dbConnections = /* @__PURE__ */ new Map();
    this.dbTransactions = /* @__PURE__ */ new Map();
    this.fetchImpl = void 0;
  }
  /**
   * Open a local TCP listener that forwards each accepted socket through an
   * existing ssh2 connection to dbHost:dbPort. Returns { server, port }.
   */
  async createTunnel(sshConnectionId, dbHost, dbPort) {
    const conn = this.sshOpsService.connections.get(sshConnectionId);
    if (!conn) throw new Error(`SSH connection ${sshConnectionId} not found`);
    if (conn.dead) throw new Error(`SSH connection ${sshConnectionId} is dead`);
    return new Promise((resolve2, reject) => {
      const server = net.createServer((socket) => {
        try {
          conn.client.forwardOut("127.0.0.1", 0, dbHost, dbPort, (error, stream) => {
            if (error || socket.destroyed) {
              socket.destroy();
              stream?.destroy?.();
              return;
            }
            stream.on("error", () => socket.destroy());
            socket.on("error", () => stream.destroy());
            socket.pipe(stream);
            stream.pipe(socket);
          });
        } catch {
          socket.destroy();
        }
      });
      server.once("error", reject);
      server.listen(0, "127.0.0.1", () => {
        server.removeListener("error", reject);
        server.on("error", () => {
        });
        const { port } = server.address();
        resolve2({ server, port });
      });
    });
  }
  async connect(request) {
    const { type, host, database, username, password, ssl, sshConnectionId, name } = request;
    const port = request.port || defaultDbPort(type);
    const queryTimeoutMs = normalizeQueryTimeoutMs(request.queryTimeoutMs);
    if (needsNetwork(type) && !host) {
      return failResult("db-connect-failed", t(`${type} connect \u9700\u8981\u586B\u5199\u4E3B\u673A\u5730\u5740`));
    }
    let tunnel = null;
    let connectHost = host;
    let connectPort = port;
    if (sshConnectionId && needsNetwork(type)) {
      try {
        tunnel = await this.createTunnel(sshConnectionId, host, port);
        connectHost = "127.0.0.1";
        connectPort = tunnel.port;
      } catch (error) {
        return failResult("db-tunnel-failed", `SSH tunnel to ${host}:${port} via ${sshConnectionId}: ${error.message}`);
      }
    }
    const id = `db-${randomUUID().slice(0, 8)}`;
    const signal = request.signal;
    let client;
    try {
      if (type === "mysql") {
        const { default: mysql } = await import("mysql2/promise.js");
        client = mysql.createPool({
          host: connectHost,
          port: connectPort,
          user: username,
          password,
          database,
          ssl: buildMysqlSsl(ssl),
          connectionLimit: 4,
          supportBigNumbers: true,
          // TCP-level keepalive so an idle NAT/firewall drop surfaces as a
          // socket error instead of a silent half-open connection.
          enableKeepAlive: true,
          keepAliveInitialDelay: DB_TCP_KEEPALIVE_MS,
          connectTimeout: this.dl("poolConnection")
        });
        const c = await this.mysqlCheckout({ client }, { signal, label: "db_connect", timeoutMs: this.dl("connect") });
        c.release();
      } else if (isPgFamily(type)) {
        const { default: pg } = await import("pg");
        client = new pg.Pool({
          host: connectHost,
          port: connectPort,
          user: username,
          password,
          database,
          ssl: buildPgSsl(ssl),
          max: 4,
          // Same TCP keepalive rationale as the MySQL pool above.
          keepAlive: true,
          keepAliveInitialDelay: DB_TCP_KEEPALIVE_MS,
          // Without this pg-pool waits forever — both on new TCP connects and
          // on the waiter queue of an exhausted pool (the half-open state).
          connectionTimeoutMillis: this.dl("poolConnection")
        });
        const c = await this.pgCheckout({ client }, { signal, label: "db_connect", timeoutMs: this.dl("connect") });
        c.release();
      } else if (type === "redis") {
        const { createClient: createRedisClient } = await import("redis");
        client = createRedisClient({
          socket: { ...buildRedisSocket(ssl, connectHost, connectPort), connectTimeout: this.dl("poolConnection") },
          password,
          database: database ? Number(database) : void 0
        });
        await raceDeadline(client.connect(), {
          signal,
          timeoutMs: this.dl("connect"),
          label: "db_connect",
          onLose: () => {
            try {
              client.disconnect();
            } catch {
            }
          }
        });
      } else if (type === "mongodb") {
        const mongodb = await import("./chunks/lib-7HC5AQXF.js");
        const MongoClient = mongodb.MongoClient ?? mongodb.default?.MongoClient;
        const cred = username ? `${encodeURIComponent(username)}:${encodeURIComponent(password ?? "")}@` : "";
        const uri = `mongodb://${cred}${connectHost}:${connectPort}/${database ?? ""}`;
        client = new MongoClient(uri, {
          ...buildMongoOptions(ssl),
          serverSelectionTimeoutMS: this.dl("connect"),
          connectTimeoutMS: this.dl("poolConnection")
        });
        await raceDeadline(client.connect(), {
          signal,
          timeoutMs: this.dl("connect"),
          label: "db_connect",
          onLose: () => {
            try {
              client.close(true);
            } catch {
            }
          }
        });
      } else if (type === "sqlite") {
        client = await openSqlite(database);
        sqliteQuery(client, "SELECT 1 AS ok", [], 1);
      } else if (type === "clickhouse") {
        const probe = { config: { host: connectHost, port: connectPort, database, username, password, ssl } };
        await clickhouseQuery(probe, "SELECT 1 AS ok", [], {
          signal,
          fetchImpl: this.fetchImpl,
          maxRows: 1
        });
        client = { kind: "clickhouse" };
      } else {
        throw new Error(`unsupported database type: ${type}`);
      }
    } catch (error) {
      if (client) {
        try {
          if (type === "sqlite" && typeof client.close === "function") client.close();
          else if (type === "redis" && typeof client.disconnect === "function") client.disconnect();
          else if (type === "mongodb" && typeof client.close === "function") client.close(true).catch(() => {
          });
          else if (typeof client.end === "function") client.end()?.catch?.(() => {
          });
        } catch {
        }
      }
      if (tunnel) {
        try {
          tunnel.server.close();
        } catch {
        }
      }
      const target = needsNetwork(type) ? tunnel ? `${connectHost}:${connectPort} (tunneled to ${host}:${port})` : `${connectHost}:${connectPort}` : String(database ?? "");
      return failResult("db-connect-failed", `${type} connect to ${target}: ${error.message}`);
    }
    const record = {
      id,
      type,
      name: name ?? `${type}:${host ?? database}:${port}`,
      config: { host: host ?? "", port, database, username, ssl: ssl ?? "disabled", sshConnectionId: sshConnectionId ?? null },
      client,
      tunnel,
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      // Connect-time statement-deadline override (absent = class default).
      ...queryTimeoutMs !== void 0 ? { queryTimeoutMs } : {}
    };
    this.dbConnections.set(id, record);
    this.attachDbTransportHandlers(record);
    return { ok: true, value: { dbConnectionId: id, name: record.name, type } };
  }
  /**
   * Wire transport-loss handling onto a DB client so an unexpected socket
   * drop (idle NAT, SSH-tunnel reset, server restart) can never surface as an
   * unhandled 'error' that crashes the whole web process. The dead record is
   * removed from the map (and its tunnel closed); a later db_run / db_query on
   * the same id then fails loudly with "not found" so the agent reconnects.
   */
  attachDbTransportHandlers(record) {
    const { id, client } = record;
    if (!client || typeof client.on !== "function") return;
    const onLoss = (error) => this.handleDbTransportLoss(id, client, error);
    client.on("error", onLoss);
  }
  handleDbTransportLoss(id, client, error) {
    const record = this.dbConnections.get(id);
    if (!record || record.client !== client || record.dead) return;
    record.dead = true;
    this.dbConnections.delete(id);
    this.abandonTransactionsFor(id);
    if (record.tunnel) {
      try {
        record.tunnel.server.close();
      } catch {
      }
    }
    if (record.type === "redis" && typeof client.disconnect === "function") {
      try {
        client.disconnect();
      } catch {
      }
    } else if (record.type === "mongodb" && typeof client.close === "function") {
      try {
        client.close(true).catch(() => {
        });
      } catch {
      }
    }
    const target = `${record.config.host}:${record.config.port}`;
    this.warn(`database connection ${id} (${record.type} ${target}) dropped: ${error?.message ?? error}`);
  }
  /**
   * Retire every database connection routed through an SSH connection that is
   * going away. Their local listeners are independent of `conn.tunnels`, so
   * leaving them behind would let a stale DB tunnel accept after its SSH
   * transport has disappeared (or reconnected as a different client).
   */
  closeForSshConnection(sshConnectionId) {
    for (const [id, record] of [...this.dbConnections.entries()]) {
      if (record.config?.sshConnectionId !== sshConnectionId) continue;
      this.handleDbTransportLoss(id, record.client, new Error(`SSH connection ${sshConnectionId} closed`));
    }
  }
  warn(...args) {
    try {
      this.sshOpsService?.ctx?.logger?.warn?.(...args);
    } catch {
    }
    try {
      console.warn("[dsh-ssh-ops] db transport lost:", ...args);
    } catch {
    }
  }
  getRecord(dbConnectionId) {
    const record = this.dbConnections.get(dbConnectionId);
    if (!record) throw new Error(`database connection ${dbConnectionId} not found`);
    return record;
  }
  // ── bounded driver primitives (half-open transport self-healing) ──────────
  /** Deadline lookup; `this.deadlines` is an instance override used by tests. */
  dl(key) {
    return this.deadlines?.[key] ?? DB_DEADLINES[key];
  }
  /**
   * Per-connection statement ceiling: the record's connect-time override
   * (0 = none) beats the class default. Every race around ONE driver
   * statement goes through here, so a slow-database connection can outlive
   * the 35s default without loosening it for every other connection.
   */
  opDeadlineFor(record) {
    const override = record?.queryTimeoutMs;
    if (override === 0) return Infinity;
    if (Number.isFinite(override)) return override;
    return this.dl("op");
  }
  /**
   * Server/driver-side statement_timeout for one connection: the client-side
   * ceiling minus a 5s grace (the default pair is 30s server / 35s client),
   * so the server's specific "statement timeout" error wins over the generic
   * client race. 0 disables the server-side guard — only reachable through
   * an explicit unlimited override.
   */
  statementTimeoutFor(record) {
    const ceiling = this.opDeadlineFor(record);
    return Number.isFinite(ceiling) ? Math.max(0, ceiling - 5e3) : 0;
  }
  /**
   * pool.connect() with cancellation and a deadline. Without
   * connectionTimeoutMillis pg-pool queues waiters forever; a late-arriving
   * client after we gave up is destroyed on arrival (release(err)) so it can
   * neither leak a slot nor hand a suspect connection to the next caller.
   */
  async pgCheckout(record, { signal, label, timeoutMs } = {}) {
    const checkout = record.client.connect();
    try {
      return await raceDeadline(checkout, {
        signal,
        timeoutMs: timeoutMs ?? this.dl("checkout"),
        label: `${label} checkout`
      });
    } catch (error) {
      checkout.then(
        (client) => {
          try {
            client.release(error instanceof Error ? error : new Error(String(error)));
          } catch {
          }
        },
        () => {
        }
      );
      throw error;
    }
  }
  /**
   * mysql2 counterpart of pgCheckout; mysql2 pools have no acquire timeout.
   * Pools created before this change (and test doubles) may expose only
   * query(), which manages its own pooled connection internally — then there
   * is no slot to hand back and the statement itself is the unit of work.
   */
  async mysqlCheckout(record, { signal, label, timeoutMs } = {}) {
    if (typeof record.client.getConnection !== "function") {
      return { kind: "pool", pool: record.client, release() {
      }, destroy() {
      } };
    }
    const checkout = record.client.getConnection();
    try {
      return await raceDeadline(checkout, {
        signal,
        timeoutMs: timeoutMs ?? this.dl("checkout"),
        label: `${label} checkout`
      });
    } catch (error) {
      checkout.then(
        (conn) => {
          try {
            conn.destroy();
          } catch {
          }
        },
        () => {
        }
      );
      throw error;
    }
  }
  /** One statement on a dedicated checked-out pg client; kill-safe. */
  async pgQueryOnce(record, sql, params, opts) {
    return this.pgWithClient(record, opts, (run) => run(sql, params));
  }
  /** One statement on a dedicated checked-out mysql connection; kill-safe. */
  async mysqlQueryOnce(record, sql, params, opts) {
    return this.mysqlWithConn(record, opts, (run) => run(sql, params));
  }
  /**
   * Run `fn(run)` against one checked-out pg client. Every statement is
   * raced; a lost race marks the client dead so it is released WITH an error
   * — pg-pool then removes it synchronously and its end() force-destroys the
   * socket of a hung query, returning the slot to the pool.
   *
   * Before the caller's statements run, a connection that has been idle for
   * DB_PING_AFTER_IDLE_MS is verified with a bounded `SELECT 1`: a half-open
   * transport otherwise turns the NEXT real query into a 35s stall. One fresh
   * reconnect attempt is made transparently before giving up.
   */
  async pgWithClient(record, opts, fn) {
    return await this.withAliveRetry(record, opts, () => this.pgWithClientOnce(record, opts, fn));
  }
  async pgWithClientOnce(record, opts, fn) {
    const label = opts?.label ?? "db statement";
    const client = await this.pgCheckout(record, { signal: opts?.signal, label, timeoutMs: this.dl("checkout") });
    let dead = false;
    const run = (sql, params) => raceDeadline(client.query(sql, params), {
      signal: opts?.signal,
      timeoutMs: this.opDeadlineFor(record),
      label,
      onLose: () => {
        dead = true;
      }
    });
    try {
      try {
        await this.ensureIdleAlive(record, () => raceDeadline(client.query("SELECT 1"), {
          signal: opts?.signal,
          timeoutMs: this.dl("ping"),
          label: `${label} ping`,
          onLose: () => {
            dead = true;
          }
        }));
      } catch (error) {
        dead = true;
        throw error;
      }
      const result = await fn(run);
      record.lastUsedAt = Date.now();
      return result;
    } finally {
      if (dead) client.release(new Error(`${label}: connection killed after cancel/timeout`));
      else client.release();
    }
  }
  /**
   * mysql counterpart of pgWithClient. A pool-shaped handle (no
   * getConnection) issues the statement through pool.query(); pg has no such
   * shape because pg.Pool.query() checks out and releases internally, which
   * would bypass the kill path, so pg always goes through a checked-out client.
   */
  async mysqlWithConn(record, opts, fn) {
    return await this.withAliveRetry(record, opts, () => this.mysqlWithConnOnce(record, opts, fn));
  }
  async mysqlWithConnOnce(record, opts, fn) {
    const label = opts?.label ?? "db statement";
    const conn = await this.mysqlCheckout(record, { signal: opts?.signal, label, timeoutMs: this.dl("checkout") });
    const target = conn.kind === "pool" ? conn.pool : conn;
    let killed = false;
    const run = (sql, params) => raceDeadline(target.query(sql, params), {
      signal: opts?.signal,
      timeoutMs: this.opDeadlineFor(record),
      label,
      onLose: () => {
        killed = true;
      }
    }).catch((error) => {
      if (error?.code === "PROTOCOL_SEQUENCE_TIMEOUT" || error?.fatal === true) killed = true;
      throw error;
    });
    try {
      try {
        await this.ensureIdleAlive(record, () => raceDeadline(target.query("SELECT 1"), {
          signal: opts?.signal,
          timeoutMs: this.dl("ping"),
          label: `${label} ping`,
          onLose: () => {
            killed = true;
          }
        }));
      } catch (error) {
        killed = true;
        throw error;
      }
      const result = await fn(run);
      record.lastUsedAt = Date.now();
      return result;
    } finally {
      if (killed) {
        try {
          conn.destroy();
        } catch {
        }
      } else conn.release();
    }
  }
  /**
   * One transparent retry after an idle-liveness failure: the dead pooled
   * connection was already reclaimed by the inner finally, so the second
   * attempt checks out a (likely fresh) connection and pings again. Only a
   * ping failure triggers this — ordinary statement errors never retry here.
   */
  async withAliveRetry(record, opts, run) {
    try {
      return await run();
    } catch (error) {
      if (error?.transportDead !== true) throw error;
      return await run();
    }
  }
  /**
   * Ping a pooled connection before reuse when it has been idle longer than
   * DB_PING_AFTER_IDLE_MS. Failure (including the bounded race timing out)
   * throws an error marked `transportDead`, which drives the one reconnect
   * retry above; the suspect connection itself is reclaimed by the caller's
   * finally via the dead/killed flags.
   */
  async ensureIdleAlive(record, ping) {
    const lastUsed = record.lastUsedAt ?? Date.parse(record.createdAt ?? "") ?? 0;
    if (Number.isFinite(lastUsed) && Date.now() - lastUsed < DB_PING_AFTER_IDLE_MS) return;
    try {
      await ping();
    } catch (error) {
      const wrapped = new Error(`pooled connection idle over ${DB_PING_AFTER_IDLE_MS / 1e3}s no longer responds to a liveness ping (${error.message})`);
      wrapped.transportDead = true;
      throw wrapped;
    }
  }
  async disconnect(request) {
    const record = this.dbConnections.get(request.dbConnectionId);
    if (!record) return failResult("no-db-connection", `database connection ${request.dbConnectionId} not found`);
    await raceDeadline(this.disposeDbTransactionsFor(request.dbConnectionId), {
      timeoutMs: this.dl("end"),
      label: "db_disconnect tx cleanup"
    }).catch(() => {
    });
    this.dbConnections.delete(request.dbConnectionId);
    const teardown = (async () => {
      if (record.type === "mysql" || isPgFamily(record.type)) await record.client.end();
      else if (record.type === "sqlite") record.client.close();
      else if (record.type === "clickhouse") {
      } else if (record.type === "redis") await record.client.quit();
      else if (record.type === "mongodb") await record.client.close();
    })();
    await raceDeadline(teardown, {
      signal: request.signal,
      timeoutMs: this.dl("end"),
      label: "db_disconnect",
      // A pool whose end() never returns keeps its half-open sockets (and, for
      // pg, its waiter queue) alive for the life of the process. Force-destroy
      // the checked-out clients; pg's pool.end() then completes on its own.
      onLose: () => this.forceClosePool(record)
    }).catch(() => {
    });
    if (record.tunnel) {
      try {
        record.tunnel.server.close();
      } catch {
      }
    }
    return { ok: true, value: { dbConnectionId: request.dbConnectionId, disconnected: true } };
  }
  /**
   * Best-effort force teardown of a pool whose graceful end() hung on a dead
   * transport: destroy every checked-out and idle client so no socket survives
   * disconnect. Idempotent — clients already destroyed are skipped by the
   * driver, and a missing internal array (test doubles) is simply ignored.
   */
  forceClosePool(record) {
    const client = record.client;
    for (const bucket of ["_clients", "clients"]) {
      const list = client?.[bucket];
      if (!Array.isArray(list)) continue;
      for (const entry of [...list]) {
        try {
          entry?.connection?.stream?.destroy?.();
        } catch {
        }
        try {
          entry?.end?.();
        } catch {
        }
      }
    }
  }
  /** Close every database connection (called from sshOps cleanup/disconnect). */
  async closeAll() {
    const ids = [...this.dbConnections.keys()];
    for (const id of ids) {
      await this.disconnect({ dbConnectionId: id }).catch(() => {
      });
    }
  }
  list() {
    const connections = [...this.dbConnections.values()].map((r) => ({
      dbConnectionId: r.id,
      name: r.name,
      type: r.type,
      host: r.config.host,
      port: r.config.port,
      database: r.config.database ?? null,
      username: r.config.username ?? null,
      ssl: r.config.ssl,
      sshConnectionId: r.config.sshConnectionId ?? null,
      ...r.queryTimeoutMs !== void 0 ? { queryTimeoutMs: r.queryTimeoutMs } : {},
      createdAt: r.createdAt
    }));
    return { ok: true, value: { connections } };
  }
  async query(request) {
    let record;
    try {
      record = this.getRecord(request.dbConnectionId);
    } catch (error) {
      return failResult("no-db-connection", error.message);
    }
    if (!isSqlType(record.type)) {
      return failResult("unsupported-op", `db_query only supports SQL databases (mysql/postgresql/opengauss/sqlite/clickhouse), use db_run for ${record.type}`);
    }
    const gate = assessReadOnlySql(request.sql);
    if (!gate.ok) return failResult("readonly-sql", gate.reason);
    try {
      const paged = await this.queryPaged(record, request);
      const columns = paged.fieldNames.length > 0 ? paged.fieldNames : paged.rows[0] ? Object.keys(paged.rows[0]) : [];
      return {
        ok: true,
        value: { columns, rows: paged.rows.map(serializeDbValue), rowCount: paged.rows.length, truncated: paged.truncated }
      };
    } catch (error) {
      return failResult("db-query-failed", error.message);
    }
  }
  /**
   * Dialect dispatch for the read path. The statement already passed the
   * read-only lexical gate in query() and its values always travel as
   * driver-bound placeholders; the caller's cancellation signal rides along
   * so a half-open transport cannot pin the call forever.
   */
  queryPaged(record, request) {
    const opts = {
      signal: request.signal,
      label: request.label ?? "db_query",
      ...request.maxRows !== void 0 ? { maxRows: request.maxRows } : {}
    };
    const { sql: statement, params: bindings } = request;
    if (record.type === "mysql") return this.mysqlQueryPaged(record, statement, bindings ?? [], opts);
    const cap = opts.maxRows ?? this.maxDbRows;
    if (record.type === "sqlite") {
      const result = sqliteQuery(record.client, statement, bindings ?? [], cap);
      return Promise.resolve(result);
    }
    if (record.type === "clickhouse") {
      return clickhouseQuery(record, statement, bindings ?? [], {
        signal: opts.signal,
        fetchImpl: this.fetchImpl,
        maxRows: cap
      });
    }
    return this.pgQueryPaged(record, statement, bindings ?? [], opts);
  }
  /**
   * Stream a MySQL query row by row and stop as soon as one row past the cap
   * arrives, so a huge table never reaches memory in full. Uses a dedicated
   * pooled connection: the per-query `timeout` aborts long-running statements,
   * and an early stop destroys the connection (its protocol state is not
   * reusable after a mid-stream abort). The stream additionally races the
   * caller's cancellation and the client-side op deadline: the per-query
   * timeout is itself a protocol timer, and a half-open socket never fires it.
   */
  async mysqlQueryPaged(record, statement, bindings, opts = {}) {
    const label = opts.label ?? "db_query";
    const conn = await this.mysqlCheckout(record, { signal: opts.signal, label });
    const rows = [];
    let fieldNames = [];
    let truncated = false;
    let settled = false;
    let killed = false;
    try {
      const stream = conn.connection.query({ sql: statement, values: bindings, timeout: this.statementTimeoutFor(record) }).stream();
      const streamed = new Promise((resolve2, reject) => {
        const once = (fn) => {
          if (settled) return;
          settled = true;
          fn();
        };
        stream.on("fields", (fields) => {
          if (fields?.length) fieldNames = fields.map((f) => f.name);
        });
        stream.on("result", (row) => {
          if (rows.length >= (opts.maxRows ?? this.maxDbRows)) {
            truncated = true;
            killed = true;
            once(resolve2);
            try {
              stream.destroy();
            } catch {
            }
            return;
          }
          rows.push(row);
        });
        stream.on("error", (err) => {
          if (err?.code === "PROTOCOL_SEQUENCE_TIMEOUT" || err?.fatal === true) killed = true;
          once(() => reject(err));
        });
        stream.on("end", () => once(resolve2));
        stream.resume();
      });
      await raceDeadline(streamed, {
        signal: opts.signal,
        timeoutMs: this.opDeadlineFor(record),
        label,
        onLose: () => {
          killed = true;
          try {
            stream.destroy();
          } catch {
          }
        }
      });
    } finally {
      if (killed) {
        try {
          conn.destroy();
        } catch {
        }
      } else {
        conn.release();
      }
    }
    return { rows, fieldNames, truncated };
  }
  /**
   * pg counterpart: a cursor portal fetches rows in batches and is closed just
   * past the cap. statement_timeout guards runaway statements on the checked
   * out client and is reset before release so pooled writes are unaffected.
   * The timeout itself is bound as a parameter via set_config (pg cannot
   * parameterize SET, and SQL must never be assembled by interpolation).
   *
   * Every await here is bounded: on a half-open transport (SSH tunnel silently
   * dead) the statement, the portal fetch AND the trailing reset all wait
   * forever, because none of those guards is client-side. Losing any race
   * marks the client dead so it is released WITH an error and pg-pool destroys
   * it — the alternative is leaking one pool slot (max 4) per hung query until
   * the whole connection is unusable.
   */
  async pgQueryPaged(record, statement, bindings, opts = {}) {
    const label = opts.label ?? "db_query";
    const cap = opts.maxRows ?? this.maxDbRows;
    const client = await this.pgCheckout(record, { signal: opts.signal, label });
    const rows = [];
    let fieldNames = [];
    let truncated = false;
    let dead = false;
    const run = (text, params) => raceDeadline(client.query(text, params), {
      signal: opts.signal,
      timeoutMs: this.opDeadlineFor(record),
      label,
      onLose: () => {
        dead = true;
      }
    });
    try {
      await run("SELECT set_config('statement_timeout', $1, false)", [String(this.statementTimeoutFor(record))]);
      const pgCursorModule = await import("pg-cursor");
      const Cursor = pgCursorModule.default ?? pgCursorModule;
      const cursor = client.query(new Cursor(statement, bindings));
      try {
        await raceDeadline(new Promise((resolve2, reject) => {
          const readBatch = () => {
            cursor.read(cap + 1 - rows.length, (err, batch) => {
              if (err) {
                reject(err);
                return;
              }
              if (batch.length === 0) {
                resolve2();
                return;
              }
              rows.push(...batch);
              if (rows.length > cap) {
                truncated = true;
                rows.length = cap;
                resolve2();
                return;
              }
              readBatch();
            });
          };
          readBatch();
        }), {
          signal: opts.signal,
          timeoutMs: this.opDeadlineFor(record),
          label,
          // The portal is mid-fetch: the client must not return to the pool.
          onLose: () => {
            dead = true;
          }
        });
      } finally {
        await raceDeadline(cursor.close().catch(() => {
        }), {
          timeoutMs: this.dl("reset"),
          label: "db_query cursor close",
          onLose: () => {
            dead = true;
          }
        }).catch(() => {
        });
      }
      const fields = cursor.rowDescription?.fields;
      if (fields?.length) fieldNames = fields.map((f) => f.name);
    } finally {
      await raceDeadline(client.query("RESET statement_timeout"), {
        timeoutMs: this.dl("reset"),
        label: "db_query reset",
        onLose: () => {
          dead = true;
        }
      }).catch(() => {
      });
      if (dead) client.release(new Error(`${label}: connection killed after cancel/timeout`));
      else client.release();
    }
    return { rows, fieldNames, truncated };
  }
  async execute(request) {
    let record;
    try {
      record = this.getRecord(request.dbConnectionId);
    } catch (error) {
      return failResult("no-db-connection", error.message);
    }
    const assessment = assessSqlStatement(request.sql);
    if (assessment.blocked) {
      return this.guardDestructiveSql(record, request, assessment);
    }
    if (!isSqlType(record.type)) {
      return failResult("unsupported-op", `db_execute only supports SQL databases (mysql/postgresql/opengauss/sqlite/clickhouse), use db_run for ${record.type}`);
    }
    try {
      const opts = { signal: request.signal, label: "db_execute" };
      let affectedRows, insertId;
      if (record.type === "mysql") {
        const r = await this.mysqlQueryOnce(record, request.sql, request.params ?? [], opts);
        const [rows] = r;
        if (Array.isArray(rows)) {
          affectedRows = rows.length;
        } else {
          affectedRows = rows.affectedRows ?? 0;
          if (rows.insertId) insertId = rows.insertId;
        }
      } else if (record.type === "sqlite") {
        const r = sqliteExecute(record.client, request.sql, request.params ?? []);
        affectedRows = r.affectedRows;
        if (r.insertId !== null && r.insertId !== void 0) insertId = r.insertId;
      } else if (record.type === "clickhouse") {
        const r = await clickhouseExecute(record, request.sql, request.params ?? [], {
          signal: opts.signal,
          fetchImpl: this.fetchImpl
        });
        affectedRows = r.affectedRows;
      } else {
        const r = await this.pgQueryOnce(record, request.sql, request.params ?? [], opts);
        affectedRows = r.rowCount ?? r.rows?.length ?? 0;
      }
      const value = { affectedRows, truncated: false };
      if (insertId !== void 0) value.insertId = insertId;
      return { ok: true, value };
    } catch (error) {
      return failResult("db-execute-failed", error.message);
    }
  }
  /**
   * Destructive SQL (DROP/TRUNCATE/SHUTDOWN) never executes. Depending on the
   * target it instead:
   *   - backs the table up (rows + DDL where the dialect provides it) and
   *     returns the blocked envelope with the backup list attached;
   *   - for DROP TABLE on a rename-capable engine, quarantines the table by
   *     renaming it to `<name>_to_be_dropped_<date>` after the backup. The
   *     agent can never finalize the deletion: purging a quarantined table is
   *     an operator-only action (panel-executed DROP on the renamed table).
   * The agent path (request.origin === "agent") gets structured backup data on
   * the error envelope; panel requests keep the wire-safe {code,message} form.
   */
  async guardDestructiveSql(record, request, assessment) {
    const agentOrigin = request.origin === "agent";
    if (!isSqlType(record.type)) return failResult("unsafe-sql", assessment.reason);
    const blocked2 = (backup2, message) => {
      const text = t(`${message ?? assessment.reason}\u3002${backupSummary(backup2)}
SQL \u672A\u6267\u884C\uFF1B\u8BF7\u52FF\u91CD\u8BD5/\u7ED5\u884C\uFF0C\u7531\u4EBA\u5DE5\u5728\u6570\u636E\u5E93\u9762\u677F\u6267\u884C\u3002`);
      return agentOrigin ? { ok: false, error: { code: "unsafe-sql", message: text, ...backup2.length > 0 ? { backup: backup2 } : {} } } : { ok: false, error: { code: "unsafe-sql", message: text } };
    };
    const target = parseDestructiveTarget(request.sql);
    if (target === null || target.kind === null || target.identifier === null) {
      return blocked2([]);
    }
    if (target.kind === "database" || target.kind === "schema") {
      const currentDb = record.config.database;
      if (record.type !== "sqlite" && target.identifier !== currentDb) {
        return blocked2([], t(`${assessment.reason}\u3002\u76EE\u6807\u5E93\uFF08${target.identifier}\uFF09\u4E0E\u8FDE\u63A5\u6240\u6307\u5411\u7684\u5E93\uFF08${currentDb ?? t("\u672A\u77E5")}\uFF09\u4E0D\u540C\uFF0C\u672A\u80FD\u81EA\u52A8\u5907\u4EFD`));
      }
      const backup2 = [];
      let partial = false;
      const listed = await this.listTables({ dbConnectionId: record.id, signal: request.signal }).catch(() => ({ ok: false, error: { message: "listTables failed" } }));
      if (listed.ok) {
        const tables = listed.value.tables;
        if (tables.length > BACKUP_TABLE_CAP) partial = true;
        for (const table of tables.slice(0, BACKUP_TABLE_CAP)) {
          backup2.push(await this.backupTableSnapshot(record, table, request.signal));
        }
      }
      const note = partial ? t(`\uFF08\u8868\u6570\u91CF\u8D85\u8FC7 ${BACKUP_TABLE_CAP}\uFF0C\u4EC5\u5907\u4EFD\u4E86\u524D ${BACKUP_TABLE_CAP} \u5F20\uFF09`) : listed.ok ? "" : t("\uFF08\u679A\u4E3E\u8868\u5931\u8D25\uFF0C\u672A\u80FD\u5907\u4EFD\uFF09");
      return blocked2(backup2, t(`${assessment.reason}\u3002\u6574\u5E93\u5220\u9664\u65E0\u6CD5\u81EA\u52A8\u9694\u79BB${note}`));
    }
    const bareName = target.identifier.split(".").pop();
    if (QUARANTINE_SUFFIX_RE.test(bareName)) {
      if (!validateDbIdentifier(target.identifier).ok) return blocked2([]);
      if (agentOrigin) {
        return blocked2([], t(`\u9694\u79BB\u8868\u7684\u6700\u7EC8\u5220\u9664\u5FC5\u987B\u7531\u64CD\u4F5C\u8005\u5728\u6570\u636E\u5E93\u9762\u677F\u6267\u884C\uFF08\u5F53\u524D\u8BF7\u6C42\u6765\u81EA Agent\uFF0C\u5DF2\u62E6\u622A\uFF09`));
      }
      try {
        await this.runQuarantineSql(record, `DROP TABLE ${target.identifier}`, request.signal);
      } catch (error) {
        return failResult("db-execute-failed", error.message);
      }
      return { ok: true, value: { affectedRows: 0, truncated: false } };
    }
    const backup = [await this.backupTableSnapshot(record, target.identifier, request.signal)];
    if (target.verb === "TRUNCATE" || !QUARANTINE_CAPABLE_TYPES.has(record.type)) {
      const why = target.verb === "TRUNCATE" ? t("TRUNCATE \u65E0\u6CD5\u9694\u79BB\u6539\u540D") : t(`\u5F15\u64CE ${record.type} \u4E0D\u652F\u6301\u9694\u79BB\u6539\u540D`);
      return blocked2(backup, t(`${assessment.reason}\u3002${why}\uFF0C\u5DF2\u81EA\u52A8\u5907\u4EFD\u540E\u62E6\u622A`));
    }
    const renamed = await this.quarantineRename(record, target.identifier, request.signal);
    if (!renamed.ok) {
      return blocked2(backup, t(`${assessment.reason}\u3002\u9694\u79BB\u6539\u540D\u5931\u8D25\uFF08${renamed.error}\uFF09\uFF0C\u5DF2\u81EA\u52A8\u5907\u4EFD\u540E\u62E6\u622A`));
    }
    if (renamed.renamedTo === null) {
      return { ok: true, value: { affectedRows: 0, truncated: false, quarantined: false, notice: t("\u8868\u4E0D\u5B58\u5728\uFF0C\u672A\u505A\u4EFB\u4F55\u53D8\u66F4\uFF08IF EXISTS \u8BED\u4E49\uFF09"), backup } };
    }
    const notice = t(`\u5DF2\u9694\u79BB\u6539\u540D\uFF08\u6570\u636E\u672A\u5220\u9664\uFF0C\u53EF\u968F\u65F6\u6539\u56DE\uFF09\u3002\u5F7B\u5E95\u5220\u9664\u8BF7\u7531\u64CD\u4F5C\u8005\u5728\u6570\u636E\u5E93\u9762\u677F\u6267\u884C\uFF1ADROP TABLE ${renamed.renamedTo}`);
    if (agentOrigin) {
      return { ok: true, value: { affectedRows: 0, truncated: false, quarantined: true, renamedTo: renamed.renamedTo, backup, notice } };
    }
    return blocked2(backup, notice);
  }
  /**
   * Best-effort backup of one table: rows via the read-only export channel
   * (SSH-connected databases land on the remote /tmp, direct ones on the DSH
   * host's temp dir), DDL alongside when the dialect can produce it. Never
   * throws; failures land on the entry so the operator sees exactly what is
   * and is not recoverable.
   */
  async backupTableSnapshot(record, table, signal) {
    const entry = { target: table, path: null, schemaPath: null, bytes: 0, truncated: false, error: null };
    const preview = buildPreviewSql(record.type, table, EXPORT_MAX_ROWS, 0);
    if (!preview.ok) {
      entry.error = preview.error;
      return entry;
    }
    try {
      const exported = await this.exportRows({
        dbConnectionId: record.id,
        sql: preview.sql,
        params: preview.params,
        format: "csv",
        maxRows: EXPORT_MAX_ROWS,
        path: record.config.sshConnectionId ? `/tmp/${backupFileNameStem(record, table)}.csv` : void 0,
        signal
      });
      if (!exported.ok) {
        entry.error = exported.error.message;
        return entry;
      }
      entry.bytes = exported.value.bytes;
      entry.truncated = exported.value.truncated;
      if (exported.value.path) {
        entry.path = exported.value.path;
      } else if (typeof exported.value.content === "string") {
        const dir = join(tmpdir(), "dsh-db-backups");
        await mkdir(dir, { recursive: true });
        entry.path = join(dir, `${backupFileNameStem(record, table)}.csv`);
        await writeFile(entry.path, exported.value.content, "utf8");
      } else {
        entry.error = "export returned no destination";
        return entry;
      }
      const described = await this.describeTable({ dbConnectionId: record.id, table, signal });
      if (described.ok && described.value.ddl) {
        const ddl = String(described.value.ddl);
        const schemaPath = `${entry.path}.schema.sql`;
        if (record.config.sshConnectionId) {
          const written = await this.sshOpsService.sftpWriteFile({
            connectionId: record.config.sshConnectionId,
            path: schemaPath,
            data: Buffer.from(ddl, "utf8").toString("base64")
          });
          if (written && written.ok === true) entry.schemaPath = schemaPath;
        } else {
          await writeFile(schemaPath, ddl, "utf8");
          entry.schemaPath = schemaPath;
        }
      }
      return entry;
    } catch (error) {
      entry.error = entry.error ?? error.message;
      return entry;
    }
  }
  /**
   * Rename `identifier` to `<bare>_to_be_dropped_<YYYYMMDD>` (suffixed _2, _3
   * … on collision). Returns {renamedTo: null} when the table does not exist
   * (IF EXISTS semantics). The rename keeps the data on the server — only the
   * operator can finalize a real DROP afterwards.
   */
  async quarantineRename(record, identifier, signal) {
    const bare = identifier.split(".").pop();
    const listed = await this.listTables({ dbConnectionId: record.id, signal }).catch(() => ({ ok: false, error: { message: "listTables failed" } }));
    if (!listed.ok) return { ok: false, error: listed.error.message };
    const names = listed.value.tables;
    if (!names.includes(bare)) return { ok: true, renamedTo: null };
    const stamp = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10).replace(/-/g, "");
    let candidate = `${bare}_to_be_dropped_${stamp}`;
    let n = 2;
    while (names.includes(candidate)) {
      candidate = `${bare}_to_be_dropped_${stamp}_${n}`;
      n++;
    }
    const qualified = identifier.includes(".");
    const newIdentifier = qualified ? `${identifier.slice(0, identifier.length - bare.length)}${candidate}` : candidate;
    if (!validateDbIdentifier(newIdentifier).ok) {
      return { ok: false, error: t(`\u9694\u79BB\u540D ${newIdentifier} \u4E0D\u662F\u5408\u6CD5\u6807\u8BC6\u7B26\uFF08\u8FC7\u957F\u6216\u542B\u7279\u6B8A\u5B57\u7B26\uFF09`) };
    }
    try {
      if (record.type === "mysql") {
        await this.mysqlQueryOnce(record, "RENAME TABLE ?? TO ??", [identifier, newIdentifier], { signal, label: "db_quarantine_rename" });
      } else if (record.type === "sqlite") {
        sqliteExecute(record.client, `ALTER TABLE "${bare.replace(/"/g, '""')}" RENAME TO "${candidate.replace(/"/g, '""')}"`, []);
      } else {
        await this.pgQueryOnce(record, `ALTER TABLE ${quotePgIdentifier(identifier)} RENAME TO ${quotePgIdentifier(candidate)}`, [], { signal, label: "db_quarantine_rename" });
      }
    } catch (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true, renamedTo: newIdentifier };
  }
  /** Run the operator-only final DROP of a quarantined table (panel path). */
  async runQuarantineSql(record, sql, signal) {
    const opts = { signal, label: "db_quarantine_drop" };
    if (record.type === "mysql") {
      await this.mysqlQueryOnce(record, sql, [], opts);
    } else if (record.type === "sqlite") {
      sqliteExecute(record.client, sql, []);
    } else {
      await this.pgQueryOnce(record, sql, [], opts);
    }
  }
  async listTables(request) {
    let record;
    try {
      record = this.getRecord(request.dbConnectionId);
    } catch (error) {
      return failResult("no-db-connection", error.message);
    }
    if (!isSqlType(record.type)) {
      return failResult("unsupported-op", `db_list_tables only supports SQL databases (mysql/postgresql/opengauss/sqlite/clickhouse), use db_run for ${record.type}`);
    }
    try {
      const opts = { signal: request.signal, label: "db_list_tables" };
      let tables;
      if (record.type === "mysql") {
        const [rows] = await this.mysqlQueryOnce(record, "SHOW TABLES", [], opts);
        tables = rows.map((row) => Object.values(row)[0]);
      } else if (record.type === "sqlite") {
        tables = sqliteListTables(record.client);
      } else if (record.type === "clickhouse") {
        tables = await clickhouseListTables(record, { signal: opts.signal, fetchImpl: this.fetchImpl });
      } else {
        const r = await this.pgQueryOnce(record, "SELECT table_name FROM information_schema.tables WHERE table_schema = current_schema() ORDER BY table_name", [], opts);
        tables = r.rows.map((row) => Object.values(row)[0]);
      }
      return { ok: true, value: { tables } };
    } catch (error) {
      return failResult("db-list-tables-failed", error.message);
    }
  }
  async describeTable(request) {
    let record;
    try {
      record = this.getRecord(request.dbConnectionId);
    } catch (error) {
      return failResult("no-db-connection", error.message);
    }
    if (!isSqlType(record.type)) {
      return failResult("unsupported-op", `db_describe_table only supports SQL databases (mysql/postgresql/opengauss/sqlite/clickhouse), use db_run for ${record.type}`);
    }
    if (!validateDbIdentifier(request.table).ok) {
      return failResult("bad-request", `illegal table name: ${String(request.table)}`);
    }
    const bareTable = request.table.split(".").pop();
    const opts = { signal: request.signal, label: "db_describe_table" };
    try {
      let columns;
      let indexes = [];
      let foreignKeys = [];
      let ddl = null;
      let stats = null;
      if (record.type === "mysql") {
        const [r] = await this.mysqlQueryOnce(record, "SHOW COLUMNS FROM ??", [request.table], opts);
        columns = r.map((c) => ({
          name: c.Field,
          type: c.Type,
          nullable: c.Null === "YES",
          key: c.Key,
          default: c.Default,
          extra: c.Extra
        }));
        const [idxRows] = await this.mysqlQueryOnce(record, "SHOW INDEX FROM ??", [request.table], opts);
        const byName = /* @__PURE__ */ new Map();
        for (const row of idxRows) {
          const entry = byName.get(row.Key_name) ?? { name: row.Key_name, unique: row.Non_unique === 0, columns: [], definition: null };
          entry.columns.push(row.Column_name);
          byName.set(row.Key_name, entry);
        }
        indexes = [...byName.values()];
        const [createRows] = await this.mysqlQueryOnce(record, "SHOW CREATE TABLE ??", [request.table], opts);
        ddl = createRows?.[0]?.["Create Table"] ?? createRows?.[0]?.["Create View"] ?? null;
        const [statRows] = await this.mysqlQueryOnce(
          record,
          "SELECT TABLE_ROWS, DATA_LENGTH, INDEX_LENGTH FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?",
          [bareTable],
          opts
        );
        const s = statRows?.[0];
        if (s) {
          stats = {
            estimatedRows: s.TABLE_ROWS == null ? null : Number(s.TABLE_ROWS),
            dataBytes: s.DATA_LENGTH == null ? null : Number(s.DATA_LENGTH),
            indexBytes: s.INDEX_LENGTH == null ? null : Number(s.INDEX_LENGTH)
          };
        }
        const [fkRows] = await this.mysqlQueryOnce(
          record,
          "SELECT CONSTRAINT_NAME, COLUMN_NAME, REFERENCED_TABLE_NAME, REFERENCED_COLUMN_NAME FROM information_schema.KEY_COLUMN_USAGE WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND REFERENCED_TABLE_NAME IS NOT NULL",
          [bareTable],
          opts
        );
        foreignKeys = fkRows.map((row) => ({
          name: row.CONSTRAINT_NAME,
          column: row.COLUMN_NAME,
          foreignTable: row.REFERENCED_TABLE_NAME,
          foreignColumn: row.REFERENCED_COLUMN_NAME
        }));
      } else if (record.type === "sqlite") {
        columns = sqliteDescribeTable(record.client, bareTable);
        const idx = sqliteQuery(
          record.client,
          "SELECT name, sql FROM sqlite_master WHERE type = 'index' AND tbl_name = ? AND sql IS NOT NULL ORDER BY name",
          [bareTable],
          200
        );
        indexes = idx.rows.map((row) => ({
          name: row.name,
          definition: row.sql,
          unique: /CREATE\s+UNIQUE/i.test(String(row.sql)),
          columns: []
        }));
        const ddlRow = sqliteQuery(
          record.client,
          "SELECT sql FROM sqlite_master WHERE name = ? AND type IN ('table','view')",
          [bareTable],
          1
        );
        ddl = ddlRow.rows?.[0]?.sql ?? null;
      } else if (record.type === "clickhouse") {
        columns = await clickhouseDescribeTable(record, bareTable, { signal: opts.signal, fetchImpl: this.fetchImpl });
        const ddlRows = await clickhouseQuery(record, `SHOW CREATE TABLE \`${bareTable.replaceAll("`", "``")}\``, [], {
          signal: opts.signal,
          fetchImpl: this.fetchImpl,
          maxRows: 1
        }).catch(() => null);
        ddl = ddlRows?.rows?.[0]?.statement ?? ddlRows?.rows?.[0]?.create_table_query ?? null;
        const statsRows = await clickhouseQuery(
          record,
          "SELECT total_rows, total_bytes FROM system.tables WHERE database = currentDatabase() AND name = ?",
          [bareTable],
          { signal: opts.signal, fetchImpl: this.fetchImpl, maxRows: 1 }
        ).catch(() => null);
        const s = statsRows?.rows?.[0];
        if (s) {
          stats = {
            estimatedRows: s.total_rows == null ? null : Number(s.total_rows),
            dataBytes: s.total_bytes == null ? null : Number(s.total_bytes),
            indexBytes: null
          };
        }
      } else {
        const r = await this.pgQueryOnce(
          record,
          "SELECT column_name, data_type, is_nullable, column_default FROM information_schema.columns WHERE table_name = $1 AND table_schema = current_schema() ORDER BY ordinal_position",
          [bareTable],
          opts
        );
        columns = r.rows.map((c) => ({
          name: c.column_name,
          type: c.data_type,
          nullable: c.is_nullable === "YES",
          default: c.column_default,
          extra: null
        }));
        const idx = await this.pgQueryOnce(
          record,
          "SELECT indexname, indexdef FROM pg_indexes WHERE tablename = $1 AND schemaname = current_schema() ORDER BY indexname",
          [bareTable],
          opts
        );
        indexes = idx.rows.map((row) => ({
          name: row.indexname,
          definition: row.indexdef,
          unique: /CREATE\s+UNIQUE/i.test(row.indexdef),
          columns: []
        }));
        const fks = await this.pgQueryOnce(
          record,
          `SELECT kcu.column_name, kcu.constraint_name, ccu.table_name AS foreign_table, ccu.column_name AS foreign_column
           FROM information_schema.key_column_usage kcu
           JOIN information_schema.table_constraints tc
             ON tc.constraint_name = kcu.constraint_name AND tc.table_schema = kcu.table_schema
           JOIN information_schema.constraint_column_usage ccu
             ON ccu.constraint_name = kcu.constraint_name AND ccu.table_schema = kcu.table_schema
           WHERE kcu.table_name = $1 AND kcu.table_schema = current_schema() AND tc.constraint_type = 'FOREIGN KEY'`,
          [bareTable],
          opts
        );
        foreignKeys = fks.rows.map((row) => ({
          name: row.constraint_name,
          column: row.column_name,
          foreignTable: row.foreign_table,
          foreignColumn: row.foreign_column
        }));
        const st = await this.pgQueryOnce(
          record,
          "SELECT reltuples::bigint AS estimate, pg_total_relation_size(c.oid) AS total_bytes FROM pg_class c WHERE c.relname = $1",
          [bareTable],
          opts
        );
        const s = st.rows?.[0];
        if (s) {
          stats = {
            estimatedRows: s.estimate == null ? null : Number(s.estimate),
            dataBytes: s.total_bytes == null ? null : Number(s.total_bytes),
            indexBytes: null
          };
        }
      }
      return { ok: true, value: { table: request.table, columns, indexes, foreignKeys, ddl, stats } };
    } catch (error) {
      return failResult("db-describe-failed", error.message);
    }
  }
  /**
   * Paginated table preview: `SELECT * FROM <table> LIMIT ? OFFSET ?` with the
   * identifier validated/quoted by buildPreviewSql and limit/offset bound as
   * values. estimatedTotal comes from planner statistics (information_schema /
   * pg_class), never from a COUNT(*) over the whole table.
   */
  async preview(request) {
    let record;
    try {
      record = this.getRecord(request.dbConnectionId);
    } catch (error) {
      return failResult("no-db-connection", error.message);
    }
    if (!isSqlType(record.type)) {
      return failResult("unsupported-op", `db_preview only supports SQL databases (mysql/postgresql/opengauss/sqlite/clickhouse), use db_run for ${record.type}`);
    }
    const requestedLimit = Math.floor(Number(request.limit) || 50);
    if (requestedLimit > this.maxDbRows) return failResult("db-limit-too-high", `requested limit ${requestedLimit} exceeds configured max ${this.maxDbRows}`);
    const limit = Math.max(1, requestedLimit);
    const offset = Math.max(0, Math.floor(Number(request.offset) || 0));
    const built = buildPreviewSql(record.type, request.table, limit, offset);
    if (!built.ok) return failResult("bad-request", built.error);
    const bareTable = request.table.split(".").pop();
    let estimatedTotal = null;
    const opts = { signal: request.signal, label: "db_preview estimate" };
    try {
      if (record.type === "mysql") {
        const [statsRows] = await this.mysqlQueryOnce(
          record,
          "SELECT TABLE_ROWS AS est FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?",
          [bareTable],
          opts
        );
        estimatedTotal = statsRows?.[0]?.est == null ? null : Number(statsRows[0].est);
      } else if (record.type === "clickhouse") {
        const statsRows = await clickhouseQuery(
          record,
          "SELECT total_rows AS est FROM system.tables WHERE database = currentDatabase() AND name = ?",
          [bareTable],
          { signal: opts.signal, fetchImpl: this.fetchImpl, maxRows: 1 }
        );
        estimatedTotal = statsRows.rows?.[0]?.est == null ? null : Number(statsRows.rows[0].est);
      } else if (isPgFamily(record.type)) {
        const estimate = await this.pgQueryOnce(record, "SELECT reltuples::bigint AS est FROM pg_class WHERE relname = $1", [bareTable], opts);
        estimatedTotal = estimate.rows?.[0]?.est == null ? null : Number(estimate.rows[0].est);
      }
      if (estimatedTotal != null && estimatedTotal < 0) estimatedTotal = null;
    } catch (error) {
      if (request.signal?.aborted) return failResult("db-query-cancelled", `db_preview cancelled: ${error.message}`);
    }
    const result = await this.query({ dbConnectionId: request.dbConnectionId, sql: built.sql, params: built.params, signal: request.signal });
    if (!result.ok) return result;
    return { ok: true, value: { ...result.value, table: request.table, limit, offset, estimatedTotal } };
  }
  /**
   * Export one read-only query as CSV or JSON.
   *
   * Rows come from the same lexically read-only, placeholder-bound dispatch as
   * db_query — export is never a second write channel. The destination follows
   * the connection: a database reached through an SSH connection writes the
   * file onto that server (ready for the SFTP panel to pull), while a direct
   * connection returns the content inline for the browser to download, up to
   * the inline ceiling.
   */
  async exportRows(request) {
    let record;
    try {
      record = this.getRecord(request.dbConnectionId);
    } catch (error) {
      return failResult("no-db-connection", error.message);
    }
    if (!isSqlType(record.type)) {
      return failResult("unsupported-op", `db_export only supports SQL databases (mysql/postgresql/opengauss/sqlite/clickhouse), use db_run for ${record.type}`);
    }
    const gate = assessReadOnlySql(request.sql);
    if (!gate.ok) return failResult("readonly-sql", gate.reason);
    const format = request.format ?? "csv";
    if (format !== "csv" && format !== "json") return failResult("bad-request", `unsupported export format: ${format}`);
    const delimiter = EXPORT_DELIMITERS[request.delimiter ?? "comma"];
    if (delimiter === void 0) return failResult("bad-request", `unsupported delimiter: ${String(request.delimiter)}`);
    const requested = Math.floor(Number(request.maxRows) || EXPORT_DEFAULT_ROWS);
    const maxRows = Math.min(Math.max(requested, 1), EXPORT_MAX_ROWS);
    try {
      const paged = await this.queryPaged(record, {
        sql: request.sql,
        params: request.params,
        signal: request.signal,
        maxRows,
        label: "db_export"
      });
      const rows = paged.rows.map(serializeDbValue);
      const columns = paged.fieldNames.length > 0 ? paged.fieldNames : rows[0] ? Object.keys(rows[0]) : [];
      const content = format === "csv" ? toCsv(columns, rows, { delimiter, header: request.header !== false }) : toJson(columns, rows);
      const bytes = Buffer.byteLength(content, "utf8");
      const value = { format, columns, rows: rows.length, bytes, truncated: paged.truncated, path: null };
      const sshConnectionId = record.config.sshConnectionId;
      if (sshConnectionId) {
        const trimmed = typeof request.path === "string" ? request.path.trim() : "";
        const target = trimmed.length > 0 ? trimmed : `/tmp/${defaultExportName(record.name, format)}`;
        const written = await this.sshOpsService.sftpWriteFile({
          connectionId: sshConnectionId,
          path: target,
          data: Buffer.from(content, "utf8").toString("base64")
        });
        if (!written || written.ok !== true) {
          return failResult("export-write-failed", t(`\u5199\u5165 ${target} \u5931\u8D25\uFF1A${written?.error?.message ?? t("\u672A\u77E5\u9519\u8BEF")}`));
        }
        value.path = target;
        return { ok: true, value };
      }
      if (bytes > EXPORT_INLINE_LIMIT) {
        return failResult(
          "export-too-large",
          t(`\u5BFC\u51FA\u5185\u5BB9 ${bytes} \u5B57\u8282\uFF0C\u8D85\u8FC7\u5185\u5D4C\u8FD4\u56DE\u4E0A\u9650 ${EXPORT_INLINE_LIMIT}\uFF1B\u8BF7\u628A\u5BFC\u51FA\u5199\u5230\u8FDC\u7AEF\uFF08\u4E3A\u8FDE\u63A5\u914D\u7F6E SSH \u901A\u9053\uFF09\u6216\u6536\u7A84\u67E5\u8BE2`)
        );
      }
      value.content = content;
      return { ok: true, value };
    } catch (error) {
      return failResult("db-export-failed", error.message);
    }
  }
  // ── interactive transactions (operator-verified change workflow) ───────────
  /**
   * Begin a transaction on a dedicated pooled connection so the agent can
   * execute, verify with SELECTs, and only then commit or roll back. An idle
   * transaction is rolled back automatically after DB_TX_IDLE_MS.
   */
  async dbTxBegin(request) {
    let record;
    try {
      record = this.getRecord(request.dbConnectionId);
    } catch (error) {
      return failResult("no-db-connection", error.message);
    }
    if (record.type !== "mysql" && record.type !== "postgresql") {
      return failResult("unsupported-op", "transactions only support mysql/postgresql");
    }
    const txId = `tx-${randomUUID().slice(0, 8)}`;
    const signal = request.signal;
    let handle;
    try {
      if (record.type === "mysql") {
        const conn = await this.mysqlCheckout(record, { signal, label: "db_tx_begin" });
        let lost = false;
        try {
          await raceDeadline(conn.query("START TRANSACTION"), {
            signal,
            timeoutMs: this.opDeadlineFor(record),
            label: "db_tx_begin",
            onLose: () => {
              lost = true;
              try {
                conn.destroy();
              } catch {
              }
            }
          });
        } catch (error) {
          if (!lost) {
            try {
              conn.destroy();
            } catch {
            }
          }
          throw error;
        }
        handle = { kind: "mysql", conn, signal, opTimeoutMs: this.opDeadlineFor(record) };
      } else {
        const client = await this.pgCheckout(record, { signal, label: "db_tx_begin" });
        let lost = false;
        try {
          await raceDeadline(client.query("BEGIN"), {
            signal,
            timeoutMs: this.opDeadlineFor(record),
            label: "db_tx_begin",
            onLose: () => {
              lost = true;
              try {
                client.release(new Error("db_tx_begin: connection killed"));
              } catch {
              }
            }
          });
        } catch (error) {
          if (!lost) {
            try {
              client.release(new Error("db_tx_begin failed"));
            } catch {
            }
          }
          throw error;
        }
        handle = { kind: "pg", client, signal, opTimeoutMs: this.opDeadlineFor(record) };
      }
    } catch (error) {
      return failResult("db-tx-begin-failed", error.message);
    }
    const tx = { txId, dbId: record.id, handle, createdAt: (/* @__PURE__ */ new Date()).toISOString(), timer: null };
    this.dbTransactions.set(txId, tx);
    this.touchTransaction(tx);
    return { ok: true, value: { txId, dbConnectionId: record.id } };
  }
  touchTransaction(tx) {
    if (tx.timer) clearTimeout(tx.timer);
    tx.timer = setTimeout(() => {
      this.warn(`transaction ${tx.txId} idle for over ${DB_TX_IDLE_MS / 1e3}s \u2014 rolling back automatically`);
      this.disposeTransaction(tx.txId, "ROLLBACK").catch(() => {
      });
    }, DB_TX_IDLE_MS);
  }
  /** Execute one statement inside the transaction (still gated for DROP/TRUNCATE/SHUTDOWN). */
  async dbTxExecute(request) {
    const tx = this.dbTransactions.get(request.txId);
    if (!tx) return failResult("tx-missing", `transaction ${request.txId} not found or already finished`);
    const assessment = assessSqlStatement(request.sql);
    if (assessment.blocked) return failResult("unsafe-sql", assessment.reason);
    const statement = request.sql;
    const bindings = request.params ?? [];
    const signal = request.signal ?? tx.handle.signal;
    try {
      let value;
      if (tx.handle.kind === "mysql") {
        const [r] = await raceDeadline(tx.handle.conn.query(statement, bindings), {
          signal,
          timeoutMs: tx.handle.opTimeoutMs ?? this.dl("op"),
          label: "db_tx_execute",
          onLose: () => this.killTransaction(tx)
        });
        if (Array.isArray(r)) {
          const truncated = r.length > this.maxDbRows;
          const rows = truncated ? r.slice(0, this.maxDbRows) : r;
          value = { affectedRows: 0, rowCount: rows.length, truncated, rows: rows.map(serializeDbValue) };
        } else {
          value = { affectedRows: r.affectedRows ?? 0, rowCount: 0, truncated: false, rows: [] };
          if (r.insertId) value.insertId = r.insertId;
        }
      } else {
        const r = await raceDeadline(tx.handle.client.query(statement, bindings), {
          signal,
          timeoutMs: tx.handle.opTimeoutMs ?? this.dl("op"),
          label: "db_tx_execute",
          onLose: () => this.killTransaction(tx)
        });
        const allRows = r.rows ?? [];
        const truncated = allRows.length > this.maxDbRows;
        const rows = truncated ? allRows.slice(0, this.maxDbRows) : allRows;
        value = { affectedRows: r.rowCount ?? allRows.length, rowCount: rows.length, truncated, rows: rows.map(serializeDbValue) };
      }
      this.touchTransaction(tx);
      return { ok: true, value };
    } catch (error) {
      return failResult("db-tx-execute-failed", error.message);
    }
  }
  /**
   * Abandon a transaction whose statement lost a race (cancel/deadline) while
   * it was in flight on a half-open transport: the dedicated connection is
   * mid-protocol, so it is destroyed rather than released, and the bookmark is
   * dropped so the agent reconnects instead of reusing a poisoned transaction.
   */
  killTransaction(tx) {
    if (!tx || tx.finished) return;
    tx.finished = true;
    if (tx.timer) clearTimeout(tx.timer);
    this.dbTransactions.delete(tx.txId);
    try {
      if (tx.handle.kind === "mysql") tx.handle.conn.destroy();
      else tx.handle.client.release(new Error(`transaction ${tx.txId}: connection killed after cancel/timeout`));
    } catch {
    }
  }
  async dbTxCommit(request) {
    return await this.finishTransaction(request.txId, "COMMIT", "db-tx-commit-failed", request.signal);
  }
  async dbTxRollback(request) {
    return await this.finishTransaction(request.txId, "ROLLBACK", "db-tx-rollback-failed", request.signal);
  }
  async finishTransaction(txId, action, errorCode, signal) {
    const tx = this.dbTransactions.get(txId);
    if (!tx) return failResult("tx-missing", `transaction ${txId} not found or already finished`);
    const label = action === "COMMIT" ? "db_tx_commit" : "db_tx_rollback";
    const opBudget = tx.handle.opTimeoutMs ?? this.dl("op");
    let killed = false;
    try {
      const settled = tx.handle.kind === "mysql" ? await raceDeadline(tx.handle.conn.query(action), {
        signal,
        timeoutMs: opBudget,
        label,
        onLose: () => {
          killed = true;
        }
      }) : await raceDeadline(tx.handle.client.query(action), {
        signal,
        timeoutMs: opBudget,
        label,
        onLose: () => {
          killed = true;
        }
      });
      void settled;
      if (killed) {
        if (tx.handle.kind === "mysql") tx.handle.conn.destroy();
        else tx.handle.client.release(new Error(`${label}: connection killed after timeout`));
        this.dbTransactions.delete(txId);
        if (tx.timer) clearTimeout(tx.timer);
        return failResult(errorCode, `${label} timed out after ${opBudget}ms: the transaction outcome is unknown \u2014 verify the data before retrying`);
      }
      if (tx.handle.kind === "mysql") tx.handle.conn.release();
      else tx.handle.client.release();
      if (tx.timer) clearTimeout(tx.timer);
      this.dbTransactions.delete(txId);
      const value = { txId, finished: true };
      value[action === "COMMIT" ? "committed" : "rolledBack"] = true;
      return { ok: true, value };
    } catch (error) {
      this.dbTransactions.delete(txId);
      if (tx.timer) clearTimeout(tx.timer);
      try {
        if (tx.handle.kind === "mysql") tx.handle.conn.destroy();
        else tx.handle.client.release(killed ? new Error(`${label}: connection killed after cancel/timeout`) : void 0);
      } catch {
      }
      return failResult(errorCode, error.message);
    }
  }
  /** Timer/transport-driven cleanup: rolls back and releases the connection. */
  async disposeTransaction(txId, action) {
    const tx = this.dbTransactions.get(txId);
    if (!tx) return;
    this.dbTransactions.delete(txId);
    if (tx.timer) clearTimeout(tx.timer);
    let killed = false;
    try {
      if (tx.handle.kind === "mysql") {
        await raceDeadline(tx.handle.conn.query(action), {
          timeoutMs: this.dl("end"),
          label: "transaction cleanup",
          onLose: () => {
            killed = true;
          }
        });
        if (killed) tx.handle.conn.destroy();
        else tx.handle.conn.release();
      } else {
        await raceDeadline(tx.handle.client.query(action), {
          timeoutMs: this.dl("end"),
          label: "transaction cleanup",
          onLose: () => {
            killed = true;
          }
        });
        if (killed) tx.handle.client.release(new Error("transaction cleanup: connection killed after timeout"));
        else tx.handle.client.release();
      }
    } catch {
      try {
        if (tx.handle.kind === "mysql") tx.handle.conn.destroy();
        else tx.handle.client.release();
      } catch {
      }
    }
  }
  /** Roll back every transaction of a connection (used by explicit disconnect). */
  async disposeDbTransactionsFor(dbConnectionId) {
    const ids = [...this.dbTransactions.keys()].filter((id) => this.dbTransactions.get(id)?.dbId === dbConnectionId);
    for (const id of ids) {
      await this.disposeTransaction(id, "ROLLBACK").catch(() => {
      });
    }
  }
  /** Drop transaction bookkeeping without touching the (already dead) pool. */
  dropTransactionsFor(dbConnectionId) {
    if (!this.dbTransactions) return;
    for (const [txId, tx] of [...this.dbTransactions.entries()]) {
      if (tx.dbId === dbConnectionId) {
        if (tx.timer) clearTimeout(tx.timer);
        this.dbTransactions.delete(txId);
      }
    }
  }
  /**
   * Transport-loss counterpart of disposeDbTransactionsFor: per open
   * transaction, attempt a bounded ROLLBACK (the wire may still be half-alive)
   * and always end with destroy/release-with-error so the dedicated pooled
   * connection is reclaimed even when the transport is gone. Fire-and-forget —
   * the loss handler must not wait on a dead transport.
   */
  abandonTransactionsFor(dbConnectionId) {
    if (!this.dbTransactions) return;
    for (const [txId, tx] of [...this.dbTransactions.entries()]) {
      if (tx.dbId !== dbConnectionId) continue;
      if (tx.timer) clearTimeout(tx.timer);
      void this.disposeTransaction(txId, "ROLLBACK").catch(() => {
      });
    }
  }
  // ── performance diagnostics ─────────────────────────────────────────────────
  /**
   * EXPLAIN a caller-supplied SELECT/WITH query. The statement is gated by the
   * read-only lexer first; the EXPLAIN prefix is prepended as a plain string
   * (the only permitted leading verbs make it impossible to smuggle a write
   * past the gate) and values stay bound as driver placeholders.
   */
  async explain(request) {
    let record;
    try {
      record = this.getRecord(request.dbConnectionId);
    } catch (error) {
      return failResult("no-db-connection", error.message);
    }
    if (!isSqlType(record.type)) {
      return failResult("unsupported-op", `db_explain only supports SQL databases (mysql/postgresql/opengauss/sqlite/clickhouse)`);
    }
    const gate = assessReadOnlySql(request.sql);
    if (!gate.ok) return failResult("readonly-sql", gate.reason);
    if (!gate.verbs?.length || !["SELECT", "WITH"].includes(gate.verbs[0])) {
      return failResult("unsupported-op", t("db_explain \u4EC5\u652F\u6301 SELECT/WITH \u67E5\u8BE2\u8BA1\u5212"));
    }
    const opts = { signal: request.signal, label: "db_explain" };
    try {
      let plan;
      if (record.type === "mysql") {
        const [r] = await this.mysqlQueryOnce(record, "EXPLAIN FORMAT=JSON " + request.sql, request.params ?? [], opts);
        const raw = r?.[0]?.EXPLAIN ?? null;
        plan = typeof raw === "string" ? JSON.parse(raw) : raw;
      } else if (record.type === "sqlite") {
        plan = sqliteQuery(record.client, "EXPLAIN QUERY PLAN " + request.sql, request.params ?? [], this.maxDbRows).rows;
      } else if (record.type === "clickhouse") {
        const json = await clickhouseQuery(record, "EXPLAIN json = 1 " + request.sql, request.params ?? [], {
          signal: opts.signal,
          fetchImpl: this.fetchImpl,
          maxRows: 50
        }).catch(() => null);
        const raw = json?.rows?.[0]?.explain ?? null;
        plan = raw === null || raw === void 0 ? (await clickhouseQuery(record, "EXPLAIN " + request.sql, request.params ?? [], {
          signal: opts.signal,
          fetchImpl: this.fetchImpl,
          maxRows: 200
        })).rows : typeof raw === "string" ? JSON.parse(raw) : raw;
      } else {
        const r = await this.pgQueryOnce(record, "EXPLAIN (FORMAT JSON) " + request.sql, request.params ?? [], opts);
        const raw = r.rows?.[0]?.["QUERY PLAN"] ?? null;
        plan = typeof raw === "string" ? JSON.parse(raw) : raw;
      }
      return { ok: true, value: { plan: serializeDbValue(plan) } };
    } catch (error) {
      return failResult("db-explain-failed", error.message);
    }
  }
  async run(request) {
    let record;
    try {
      record = this.getRecord(request.dbConnectionId);
    } catch (error) {
      return failResult("no-db-connection", error.message);
    }
    try {
      if (record.type === "redis") {
        const { command, args } = request;
        if (!command) return failResult("bad-request", "redis run requires { command, args }");
        const result = await raceDeadline(record.client.sendCommand([command, ...args ?? []]), {
          signal: request.signal,
          timeoutMs: this.opDeadlineFor(record),
          label: "db_run",
          onLose: (error) => {
            this.handleDbTransportLoss(record.id, record.client, error);
          }
        });
        return { ok: true, value: { result: serializeDbValue(result) } };
      }
      if (record.type === "mongodb") {
        const { collection, operation, filter, document, update, options } = request;
        if (!collection || !operation) return failResult("bad-request", "mongodb run requires { collection, operation }");
        const col = record.client.db(record.config.database).collection(collection);
        const mongoRun = async () => {
          switch (operation) {
            case "find":
              return await col.find(filter ?? {}).limit(100).toArray();
            case "findOne":
              return await col.findOne(filter ?? {});
            case "insertOne":
              return await col.insertOne(document);
            case "updateOne":
              return await col.updateOne(filter ?? {}, update, options);
            case "deleteOne":
              return await col.deleteOne(filter ?? {});
            case "countDocuments":
              return await col.countDocuments(filter ?? {});
            default:
              throw new Error(`unsupported mongo operation: ${operation}`);
          }
        };
        const result = await raceDeadline(mongoRun(), {
          signal: request.signal,
          timeoutMs: this.opDeadlineFor(record),
          label: "db_run",
          onLose: (error) => {
            try {
              record.client.close(true).catch(() => {
              });
            } catch {
            }
            this.handleDbTransportLoss(record.id, record.client, error);
          }
        });
        return { ok: true, value: { result: serializeDbValue(result) } };
      }
      return failResult("unsupported-op", `db_run only supports redis/mongodb, use db_query for ${record.type}`);
    } catch (error) {
      return failResult("db-run-failed", error.message);
    }
  }
};

// src/socks5.js
var SOCKS_REPLY = Object.freeze({
  SUCCEEDED: 0,
  GENERAL_FAILURE: 1,
  NETWORK_UNREACHABLE: 3,
  HOST_UNREACHABLE: 4,
  CONNECTION_REFUSED: 5,
  COMMAND_NOT_SUPPORTED: 7,
  ADDRESS_NOT_SUPPORTED: 8
});
function replyCodeForError(error) {
  const message = String(error?.message ?? error ?? "").toLowerCase();
  if (message.includes("refused")) return SOCKS_REPLY.CONNECTION_REFUSED;
  if (message.includes("unreachable") || message.includes("no route")) return SOCKS_REPLY.NETWORK_UNREACHABLE;
  if (message.includes("unknown") || message.includes("not found") || message.includes("enotfound") || message.includes("resolve")) return SOCKS_REPLY.HOST_UNREACHABLE;
  return SOCKS_REPLY.GENERAL_FAILURE;
}
function parseGreeting(bytes) {
  if (bytes.length < 2) return null;
  if (bytes[0] !== 5) return { ok: false, reason: `unsupported SOCKS version ${bytes[0]}` };
  const count = bytes[1];
  if (bytes.length < 2 + count) return null;
  const methods = bytes.subarray(2, 2 + count);
  return { ok: true, wantsNoAuth: methods.includes(0) };
}
function parseRequest(bytes) {
  if (bytes.length < 4) return null;
  if (bytes[0] !== 5) return { ok: false, reason: `unsupported SOCKS version ${bytes[0]}` };
  const cmd = bytes[1];
  const atyp = bytes[3];
  if (cmd !== 1) return { cmd, unsupportedCommand: true };
  if (atyp === 1) {
    if (bytes.length < 10) return null;
    const host = `${bytes[4]}.${bytes[5]}.${bytes[6]}.${bytes[7]}`;
    return { cmd, host, port: bytes.readUInt16BE(8), bytes: 10 };
  }
  if (atyp === 3) {
    if (bytes.length < 5) return null;
    const length = bytes[4];
    if (bytes.length < 5 + length + 2) return null;
    const host = bytes.subarray(5, 5 + length).toString("utf8");
    return { cmd, host, port: bytes.readUInt16BE(5 + length), bytes: 5 + length + 2 };
  }
  if (atyp === 4) {
    if (bytes.length < 22) return null;
    const groups = [];
    for (let offset = 4; offset < 20; offset += 2) groups.push(bytes.readUInt16BE(offset).toString(16));
    return { cmd, host: groups.join(":"), port: bytes.readUInt16BE(20), bytes: 22 };
  }
  return { ok: false, reason: `unsupported address type ${atyp}` };
}
function replyBytes(code) {
  return Buffer.from([5, code, 0, 1, 0, 0, 0, 0, 0, 0]);
}
function attachSocks5(socket, { forwardOut, onClose }) {
  let buffer = Buffer.alloc(0);
  let state = "greeting";
  let closeNotified = false;
  const closed = () => {
    if (closeNotified) return;
    closeNotified = true;
    try {
      onClose?.();
    } catch {
    }
  };
  const fail2 = (code) => {
    try {
      socket.write(replyBytes(code));
    } catch {
    }
    socket.destroy();
  };
  const onData = (chunk) => {
    buffer = Buffer.concat([buffer, chunk]);
    for (; ; ) {
      if (state === "greeting") {
        const greeting = parseGreeting(buffer);
        if (greeting === null) return;
        if (greeting.ok === false || !greeting.wantsNoAuth) {
          try {
            socket.write(Buffer.from([5, 255]));
          } catch {
          }
          socket.destroy();
          return;
        }
        buffer = buffer.subarray(2 + buffer[1]);
        state = "request";
        socket.write(Buffer.from([5, 0]));
        continue;
      }
      if (state === "request") {
        const request = parseRequest(buffer);
        if (request === null) return;
        if (request.ok === false) {
          fail2(SOCKS_REPLY.ADDRESS_NOT_SUPPORTED);
          return;
        }
        if (request.unsupportedCommand) {
          fail2(SOCKS_REPLY.COMMAND_NOT_SUPPORTED);
          return;
        }
        buffer = buffer.subarray(request.bytes);
        state = "open";
        forwardOut(request.host, request.port, (error, stream) => {
          if (error || !stream) {
            fail2(replyCodeForError(error));
            return;
          }
          socket.write(replyBytes(SOCKS_REPLY.SUCCEEDED));
          socket.removeListener("data", onData);
          if (buffer.length > 0) stream.write(buffer);
          buffer = Buffer.alloc(0);
          stream.on("error", () => socket.destroy());
          socket.on("error", () => stream.destroy());
          socket.on("close", () => stream.destroy());
          socket.pipe(stream);
          stream.pipe(socket);
        });
        return;
      }
      return;
    }
  };
  socket.on("data", onData);
  socket.on("error", () => socket.destroy());
  socket.on("close", closed);
  socket.on("end", () => socket.destroy());
  return () => {
    socket.removeListener("data", onData);
    socket.destroy();
  };
}

// src/session-log.js
import { createReadStream, createWriteStream } from "node:fs";
import { mkdir as mkdir2, open, readFile, readdir, rm, stat, writeFile as writeFile2 } from "node:fs/promises";
import { join as join2 } from "node:path";
import { StringDecoder } from "node:string_decoder";
var SESSION_LOG_LIMITS = Object.freeze({
  maxSessionBytes: 8 * 1024 * 1024,
  maxTotalBytes: 256 * 1024 * 1024,
  /** Longest prefix of a session that search scans, so one huge log cannot stall the panel. */
  maxSearchBytes: 32 * 1024 * 1024,
  maxSearchHits: 200
});
var META_SUFFIX = ".json";
var LOG_SUFFIX = ".log";
function safeId(sessionId) {
  return String(sessionId).replace(/[^A-Za-z0-9._-]/g, "_").slice(0, 96);
}
var SessionLogStore = class {
  /**
   * @param options - `{ dir, limits? }`; the directory is created lazily.
   */
  constructor({ dir, limits = {} } = {}) {
    this.dir = dir;
    this.limits = { ...SESSION_LOG_LIMITS, ...limits };
    this.entries = /* @__PURE__ */ new Map();
    this.streams = /* @__PURE__ */ new Map();
    this.pending = /* @__PURE__ */ new Map();
    this.ready = null;
  }
  async init() {
    this.ready ??= mkdir2(this.dir, { recursive: true }).catch(() => {
    });
    await this.ready;
  }
  metaPath(sessionId) {
    return join2(this.dir, `${safeId(sessionId)}${META_SUFFIX}`);
  }
  logPath(sessionId) {
    return join2(this.dir, `${safeId(sessionId)}${LOG_SUFFIX}`);
  }
  /** Is this session already being recorded (its entry exists)? */
  has(sessionId) {
    return this.entries.has(sessionId);
  }
  /**
   * Open a log for one session. The entry exists as soon as this returns
   * (before the directory or stream is ready), so an append that arrives in
   * the same tick is buffered rather than dropped — callers that record
   * lazily call begin() and append() back to back.
   */
  async begin({ sessionId, connectionId, name, host, port, openedBy, startedAt = (/* @__PURE__ */ new Date()).toISOString() }) {
    const entry = {
      sessionId,
      connectionId: connectionId ?? null,
      name: name ?? null,
      host: host ?? null,
      port: port ?? null,
      openedBy: openedBy ?? null,
      startedAt,
      endedAt: null,
      exitCode: null,
      bytes: 0,
      truncated: false,
      /** Chunks that arrived before the write stream existed. */
      pending: []
    };
    this.entries.set(sessionId, entry);
    await this.init();
    const stream = createWriteStream(this.logPath(sessionId), { flags: "a" });
    stream.on("error", () => {
    });
    this.streams.set(sessionId, stream);
    const buffered = entry.pending;
    entry.pending = [];
    if (buffered.length > 0) {
      this.pending.set(sessionId, new Promise((resolve2) => {
        let done = 0;
        const onDone = () => {
          if (++done >= buffered.length) resolve2();
        };
        for (const chunk of buffered) {
          try {
            stream.write(chunk, onDone);
          } catch {
            onDone();
          }
        }
      }));
    }
    await this.writeMeta(entry).catch(() => {
    });
    return entry;
  }
  /** Append session output; past the per-session cap the rest is dropped, once. */
  append(sessionId, text) {
    const entry = this.entries.get(sessionId);
    if (entry === void 0) return;
    const stream = this.streams.get(sessionId);
    if (entry.truncated) return;
    const chunk = String(text ?? "");
    if (chunk.length === 0) return;
    const remaining = this.limits.maxSessionBytes - entry.bytes;
    if (remaining <= 0) {
      entry.truncated = true;
      return;
    }
    const slice = Buffer.byteLength(chunk, "utf8") > remaining ? Buffer.from(chunk, "utf8").subarray(0, remaining).toString("utf8") : chunk;
    entry.bytes += Buffer.byteLength(slice, "utf8");
    if (entry.bytes >= this.limits.maxSessionBytes) entry.truncated = true;
    if (stream === void 0) {
      entry.pending.push(slice);
      return;
    }
    try {
      this.pending.set(sessionId, new Promise((resolve2) => stream.write(slice, resolve2)));
    } catch {
    }
  }
  /** Close one session's log and persist its final metadata. */
  async end(sessionId, { exitCode = null, reason } = {}) {
    const entry = this.entries.get(sessionId);
    const stream = this.streams.get(sessionId);
    this.streams.delete(sessionId);
    if (stream !== void 0) {
      await new Promise((resolve2) => stream.end(resolve2));
    }
    this.pending.delete(sessionId);
    if (entry === void 0) return null;
    entry.endedAt = (/* @__PURE__ */ new Date()).toISOString();
    entry.exitCode = exitCode;
    if (reason) entry.exitReason = reason;
    this.entries.delete(sessionId);
    await this.writeMeta(entry).catch(() => {
    });
    return entry;
  }
  async writeMeta(entry) {
    await writeFile2(this.metaPath(entry.sessionId), JSON.stringify(entry), "utf8");
  }
  /** All recorded sessions, newest first (metadata only; the log stays a file). */
  async list() {
    await this.init();
    let names;
    try {
      names = await readdir(this.dir);
    } catch {
      names = [];
    }
    const byId = /* @__PURE__ */ new Map();
    for (const name of names) {
      if (!name.endsWith(META_SUFFIX)) continue;
      try {
        const meta = JSON.parse(await readFile(join2(this.dir, name), "utf8"));
        if (meta?.sessionId === void 0) continue;
        const { exitReason, ...exposed } = meta;
        void exitReason;
        byId.set(meta.sessionId, {
          ...exposed,
          startedAt: meta.startedAt ?? null,
          endedAt: meta.endedAt ?? null,
          bytes: Number(meta.bytes ?? 0),
          truncated: meta.truncated === true
        });
      } catch {
      }
    }
    for (const [sessionId, live] of this.entries) {
      const { pending, ...exposed } = live;
      void pending;
      byId.set(sessionId, { ...exposed });
    }
    return [...byId.values()].sort((left, right) => String(right.startedAt ?? "").localeCompare(String(left.startedAt ?? "")));
  }
  /** Wait for the session's most recent append to hit the file. */
  async flush(sessionId) {
    await this.pending.get(sessionId)?.catch(() => {
    });
  }
  /** Read one bounded byte snapshot without splitting a UTF-8 sequence. */
  async snapshot(sessionId, maxBytes) {
    await this.flush(sessionId);
    await this.init();
    let file;
    try {
      file = await open(this.logPath(sessionId), "r");
      const { size } = await file.stat();
      if (size > maxBytes) return { ok: false, reason: "too-large" };
      const data = Buffer.alloc(size);
      let offset = 0;
      while (offset < size) {
        const result = await file.read(data, offset, size - offset, offset);
        if (result.bytesRead === 0) return { ok: false, reason: "changed" };
        offset += result.bytesRead;
      }
      return { ok: true, data };
    } catch (error) {
      return { ok: false, reason: error.code === "ENOENT" ? "no-such-log" : "read-failed" };
    } finally {
      await file?.close();
    }
  }
  /** Read a byte range of one log; callers page with `nextOffset`. */
  async read(sessionId, { offset = 0, maxBytes = 65536 } = {}) {
    await this.flush(sessionId);
    await this.init();
    const path = this.logPath(sessionId);
    let size;
    try {
      size = (await stat(path)).size;
    } catch {
      return { ok: false, reason: "no-such-log" };
    }
    const start = Math.max(0, Math.min(Number(offset) || 0, size));
    const length = Math.max(1, Math.min(Number(maxBytes) || 65536, 4 * 1024 * 1024));
    if (start >= size) {
      return { ok: true, data: "", startOffset: start, nextOffset: start, eof: true, size };
    }
    const chunks = [];
    let read = 0;
    await new Promise((resolve2) => {
      const stream = createReadStream(path, { start, end: Math.min(size, start + length) - 1 });
      stream.on("data", (chunk) => {
        chunks.push(chunk);
        read += chunk.length;
      });
      stream.on("error", () => resolve2());
      stream.on("end", resolve2);
    });
    return {
      ok: true,
      data: Buffer.concat(chunks).toString("utf8"),
      startOffset: start,
      nextOffset: start + read,
      eof: start + read >= size,
      size
    };
  }
  /**
   * Case-insensitive substring search over the first `maxSearchBytes` of a log.
   * Line-oriented: a hit reports the line (bounded) and the byte offset of the
   * line's start, so the panel can jump with read().
   */
  async search(sessionId, { query, maxHits = this.limits.maxSearchHits } = {}) {
    const needle = String(query ?? "").toLowerCase();
    if (needle === "") return { ok: true, hits: [], scannedBytes: 0, stoppedEarly: false };
    await this.flush(sessionId);
    await this.init();
    const path = this.logPath(sessionId);
    let size;
    try {
      size = (await stat(path)).size;
    } catch {
      return { ok: false, reason: "no-such-log" };
    }
    const limit = Math.min(size, this.limits.maxSearchBytes);
    if (limit === 0) return { ok: true, hits: [], scannedBytes: 0, stoppedEarly: false };
    const hits = [];
    let scanned = 0;
    let pending = "";
    let pendingOffset = 0;
    let stoppedEarly = false;
    const decoder = new StringDecoder("utf8");
    await new Promise((resolve2) => {
      const stream = createReadStream(path, { start: 0, end: limit - 1 });
      stream.on("data", (chunk) => {
        scanned += chunk.length;
        pending += decoder.write(chunk);
        let index;
        while ((index = pending.indexOf("\n")) >= 0) {
          const line = pending.slice(0, index);
          if (line.toLowerCase().includes(needle)) {
            hits.push({ offset: pendingOffset, line: line.slice(0, 500) });
          }
          pendingOffset += Buffer.byteLength(pending.slice(0, index + 1), "utf8");
          pending = pending.slice(index + 1);
          if (hits.length >= maxHits) {
            stoppedEarly = true;
            stream.destroy();
            resolve2();
            return;
          }
        }
      });
      stream.on("error", () => resolve2());
      stream.on("close", resolve2);
      stream.on("end", () => {
        pending += decoder.end();
        if (pending !== "" && pending.toLowerCase().includes(needle)) {
          hits.push({ offset: pendingOffset, line: pending.slice(0, 500) });
        }
        resolve2();
      });
    });
    return { ok: true, hits, scannedBytes: scanned, stoppedEarly };
  }
  /** Delete one log (and its sidecar). */
  async remove(sessionId) {
    this.streams.get(sessionId)?.destroy();
    this.streams.delete(sessionId);
    this.entries.delete(sessionId);
    await rm(this.logPath(sessionId), { force: true }).catch(() => {
    });
    await rm(this.metaPath(sessionId), { force: true }).catch(() => {
    });
    return { ok: true, deleted: true };
  }
  /** Delete every recorded session. */
  async removeAll() {
    const entries = await this.list();
    for (const entry of entries) await this.remove(entry.sessionId);
    return { ok: true, deleted: entries.length };
  }
  /**
   * Keep the directory under its total budget by dropping the oldest logs —
   * the most recent recording is always kept, even if it alone exceeds it.
   */
  async prune() {
    const entries = await this.list();
    const total = entries.reduce((sum, entry) => sum + (Number(entry.bytes) || 0), 0);
    let remaining = total;
    const removed = [];
    for (const entry of entries.slice(1)) {
      if (remaining <= this.limits.maxTotalBytes) break;
      remaining -= Number(entry.bytes) || 0;
      await this.remove(entry.sessionId);
      removed.push(entry.sessionId);
    }
    return { ok: true, removed, totalBefore: total, totalAfter: Math.max(0, remaining) };
  }
};

// src/shell-integration.js
var OSC_START = "\x1B]";
var BEL = "\x07";
var ST = "\x1B\\";
var MAX_CARRY = 512;
var SHELL_INTEGRATION_BASH_COMMAND = [
  `__dsh_osc133(){ printf '\\033]133;D;%s\\007\\033]133;A\\007\\033]633;P;Cwd=%s\\007' "$?" "$PWD"; }`,
  'PROMPT_COMMAND="__dsh_osc133${PROMPT_COMMAND:+;$PROMPT_COMMAND}"',
  `PS1='\\[\\033]133;B\\007\\]'"$PS1"`
].join("; ");
var SHELL_INTEGRATION_ZSH_COMMAND = [
  `__dsh_osc133(){ printf '\\033]133;D;%s\\007\\033]133;A\\007\\033]633;P;Cwd=%s\\007' "$?" "$PWD"; }`,
  "precmd_functions+=(__dsh_osc133)",
  `PS1=$'%{\\033]133;B\\007%}'"$PS1"`
].join("; ");
var SHELL_FAMILY_PROBE = `printf 'DSHSHELL:%s:END' "\${ZSH_VERSION-}"`;
function parseShellFamilyProbe(stdout) {
  const match = /[\s\S]*DSHSHELL:([\s\S]*?):END/.exec(String(stdout ?? ""));
  return match === null ? "" : match[1].trim();
}
function shellIntegrationCommand(zshVersion) {
  return String(zshVersion ?? "").trim() === "" ? SHELL_INTEGRATION_BASH_COMMAND : SHELL_INTEGRATION_ZSH_COMMAND;
}
function readSequence(buffer) {
  if (!buffer.startsWith(OSC_START)) return null;
  const bel = buffer.indexOf(BEL, OSC_START.length);
  const st = buffer.indexOf(ST, OSC_START.length);
  let end = -1;
  let terminatorLength = 1;
  if (bel >= 0 && (st < 0 || bel < st)) {
    end = bel;
  } else if (st >= 0) {
    end = st;
    terminatorLength = 2;
  }
  if (end < 0) {
    return buffer.length > MAX_CARRY ? { skip: true } : { incomplete: true };
  }
  const payload = buffer.slice(OSC_START.length, end);
  return { payload, consumed: end + terminatorLength };
}
var ShellIntegrationTracker = class {
  constructor() {
    this.state = {
      /** True between the prompt marker (A) and the input marker (B). */
      atPrompt: false,
      /** Exit status of the last finished command (OSC 133;D;<code>). */
      lastExitCode: null,
      /** Directory the shell reported last (OSC 633;P;Cwd=<path>). */
      cwd: null,
      /** ISO timestamp of the last command-finished marker. */
      lastCommandAt: null,
      /** How many command-finished markers have been seen. */
      commands: 0
    };
    this.carry = "";
  }
  /**
   * Feed one output chunk; returns the tracker itself so callers can chain.
   * Unknown OSC payloads are ignored, and a malformed escape is dropped rather
   * than poisoning the carry buffer.
   */
  feed(chunk) {
    let buffer = this.carry + String(chunk ?? "");
    this.carry = "";
    for (; ; ) {
      const escapeAt = buffer.indexOf("\x1B");
      if (escapeAt < 0) return this;
      const next = buffer.slice(escapeAt);
      if (next === "\x1B") {
        this.carry = next;
        return this;
      }
      if (!next.startsWith(OSC_START)) {
        buffer = buffer.slice(escapeAt + 1);
        continue;
      }
      const sequence = readSequence(next);
      if (sequence === null) {
        buffer = buffer.slice(escapeAt + 2);
        continue;
      }
      if (sequence.incomplete) {
        this.carry = next.slice(0, MAX_CARRY);
        return this;
      }
      if (sequence.skip) {
        buffer = buffer.slice(escapeAt + 1);
        continue;
      }
      buffer = buffer.slice(escapeAt + sequence.consumed);
      this.apply(sequence.payload);
    }
  }
  /** Apply one OSC payload ("133;D;0", "633;P;Cwd=/srv", …). */
  apply(payload) {
    const separator = payload.indexOf(";");
    const code = separator < 0 ? payload : payload.slice(0, separator);
    const rest = separator < 0 ? "" : payload.slice(separator + 1);
    if (code === "133") {
      const kind = rest.slice(0, 1);
      if (kind === "A") {
        this.state.atPrompt = true;
        return;
      }
      if (kind === "B") {
        this.state.atPrompt = false;
        return;
      }
      if (kind === "C") {
        this.state.atPrompt = false;
        return;
      }
      if (kind === "D") {
        this.state.atPrompt = false;
        this.state.commands += 1;
        this.state.lastCommandAt = (/* @__PURE__ */ new Date()).toISOString();
        const value = rest.slice(2);
        const code2 = Number.parseInt(value, 10);
        if (Number.isFinite(code2)) this.state.lastExitCode = code2;
        return;
      }
      return;
    }
    if (code === "633" && rest.startsWith("P;Cwd=")) {
      this.state.cwd = rest.slice("P;Cwd=".length);
    }
  }
  /** Immutable snapshot for API results. */
  snapshot() {
    return { ...this.state };
  }
};

// src/index.js
import { homedir as homedir2 } from "node:os";
import { join as joinPath, dirname as dirnamePath, relative as relativePath, posix as posix2 } from "node:path";
import { mkdir as fsMkdir, readdir as fsReaddir, stat as fsStat, unlink as fsUnlink } from "node:fs/promises";
import { createReadStream as createReadStream2, createWriteStream as createWriteStream2 } from "node:fs";
import { pipeline as streamPipeline } from "node:stream/promises";

// src/sftp-dir.js
var SFTP_DIR_SMALL_CONCURRENCY = 6;
var SFTP_DIR_BIG_FILE_BYTES = 512 * 1024;
async function runTransferTasks(tasks, {
  smallConcurrency = SFTP_DIR_SMALL_CONCURRENCY,
  bigFileBytes = SFTP_DIR_BIG_FILE_BYTES,
  signal
} = {}) {
  const small = [];
  const big = [];
  let files = 0;
  let bytes = 0;
  const failures = [];
  const throwIfAborted = () => {
    if (!signal?.aborted) return;
    const error = signal.reason instanceof Error ? signal.reason : new Error("SFTP directory transfer cancelled");
    if (!(signal.reason instanceof Error)) error.name = "AbortError";
    throw error;
  };
  const runOne = async (task) => {
    throwIfAborted();
    try {
      await task.run(signal);
      files += 1;
      bytes += task.size;
    } catch (error) {
      failures.push({ path: task.path, error: error?.message ?? String(error) });
    }
  };
  for (const task of tasks) {
    if (task.size > bigFileBytes) big.push(task);
    else small.push(task);
  }
  const bigLane = (async () => {
    for (const task of big) await runOne(task);
  })();
  const smallLane = (async () => {
    let index = 0;
    const workerCount = Math.max(1, Math.min(smallConcurrency, small.length));
    const workers = Array.from({ length: workerCount }, async () => {
      for (; ; ) {
        const current = index;
        index += 1;
        if (current >= small.length) return;
        await runOne(small[current]);
      }
    });
    await Promise.all(workers);
  })();
  const laneResults = await Promise.allSettled([bigLane, smallLane]);
  const rejectedLane = laneResults.find((result) => result.status === "rejected");
  if (rejectedLane !== void 0) throw rejectedLane.reason;
  throwIfAborted();
  return { files, bytes, failures };
}
function joinRemotePath(base, name) {
  if (base === "/" || base === "") return `/${name}`;
  return `${base.replace(/\/+$/, "")}/${name}`;
}
function splitRemotePath(path) {
  const normalized = path.replace(/\/+$/, "") || "/";
  const index = normalized.lastIndexOf("/");
  if (index <= 0) return { parent: "/", name: normalized.slice(index + 1) };
  return { parent: normalized.slice(0, index), name: normalized.slice(index + 1) };
}

// src/sftp-pipeline.js
import { open as open2 } from "node:fs/promises";
var CHUNK_BYTES = 32 * 1024;
var WINDOW = 64;
var IDLE_MS = 3e4;
async function uploadPipeline(sftp, localPath, remotePath, { signal, onProgress, start = 0, chunkBytes = CHUNK_BYTES, window = WINDOW, idleMs = IDLE_MS, scheduleWrite = (write2) => write2() } = {}) {
  const local = await open2(localPath, "r");
  let remote;
  let timer;
  let abortListener;
  let stopped = false;
  let finished = false;
  let firstError;
  const pending = /* @__PURE__ */ new Set();
  try {
    const size = (await local.stat()).size;
    if (!Number.isSafeInteger(start) || start < 0 || start > size) throw new Error("Invalid upload checkpoint");
    if (!Number.isSafeInteger(chunkBytes) || chunkBytes < 4096 || chunkBytes > 256 * 1024 || !Number.isSafeInteger(window) || window < 1 || window > 64) throw new Error("Invalid upload window");
    const cancelled = new Promise((_, reject) => {
      abortListener = () => reject(signal.reason ?? new Error("SFTP upload cancelled"));
      if (signal?.aborted) abortListener();
      else signal?.addEventListener("abort", abortListener, { once: true });
    });
    cancelled.catch(() => {
    });
    const call = (method, ...args) => new Promise((resolve2, reject) => {
      try {
        sftp[method](...args, (error, value) => error ? reject(error) : resolve2(value));
      } catch (error) {
        reject(error);
      }
    });
    const bounded = async (promise) => {
      const deadline = new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error("SFTP upload stalled")), idleMs);
      });
      try {
        return await Promise.race([promise, cancelled, deadline]);
      } finally {
        clearTimeout(timer);
      }
    };
    const opening = call("open", remotePath, start > 0 ? "r+" : "w");
    try {
      remote = await bounded(opening);
    } catch (error) {
      void opening.then((handle) => {
        try {
          sftp.close(handle, () => {
          });
        } catch {
        }
      }, () => {
      });
      throw error;
    }
    let next = start;
    let committed = start;
    const completed = /* @__PURE__ */ new Map();
    while (committed < size) {
      while (!stopped && next < size && pending.size < window) {
        const offset = next;
        const length = Math.min(chunkBytes, size - offset);
        next += length;
        const work = (async () => {
          const buffer = Buffer.allocUnsafe(length);
          const result = await local.read(buffer, 0, length, offset);
          if (result.bytesRead !== length) throw new Error("Local file changed during upload");
          if (finished || stopped) return;
          if (signal?.aborted) throw signal.reason ?? new Error("SFTP upload cancelled");
          await scheduleWrite(() => {
            if (finished || stopped) return;
            signal?.throwIfAborted();
            return call("write", remote, buffer, 0, length, offset);
          });
          if (finished || stopped) return;
          completed.set(offset, length);
          while (completed.has(committed)) {
            const written = completed.get(committed);
            completed.delete(committed);
            committed += written;
          }
          onProgress?.(committed, size);
        })().catch((error) => {
          stopped = true;
          firstError ??= error;
        }).finally(() => pending.delete(work));
        pending.add(work);
      }
      if (pending.size) await bounded(Promise.race(pending));
      if (firstError) throw firstError;
    }
    await bounded(Promise.all(pending));
    return { bytes: size };
  } finally {
    finished = true;
    clearTimeout(timer);
    signal?.removeEventListener("abort", abortListener);
    if (remote !== void 0) await new Promise((resolve2) => {
      const timeout = setTimeout(resolve2, 2e3);
      try {
        sftp.close(remote, () => {
          clearTimeout(timeout);
          resolve2();
        });
      } catch {
        clearTimeout(timeout);
        resolve2();
      }
    });
    await local.close();
  }
}

// src/sftp-remote-digest.js
var MAX_DIGEST_OUTPUT_BYTES = 256;
function readRemoteDigest(client, sftp, path, { signal, timeoutMs, canonicalize = false }) {
  signal.throwIfAborted();
  if (typeof client?.exec !== "function") return Promise.resolve(null);
  return new Promise((resolve2, reject) => {
    let channel;
    let settled = false;
    const finish = (digest) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      signal.removeEventListener("abort", stop);
      if (signal.aborted) reject(signal.reason);
      else resolve2(digest);
    };
    const close = (stream) => {
      try {
        stream?.close();
      } catch {
      }
    };
    const stop = () => {
      if (settled) return;
      finish(null);
      close(channel);
    };
    const timer = setTimeout(stop, timeoutMs);
    signal.addEventListener("abort", stop, { once: true });
    const start = (absolutePath) => {
      if (settled) return;
      if (typeof absolutePath !== "string" || !absolutePath.startsWith("/") || absolutePath.includes("\0")) {
        finish(null);
        return;
      }
      const input = shellQuote(absolutePath);
      const script = `[ -f ${input} ] || exit 1
if command -v sha256sum >/dev/null 2>&1; then
  exec sha256sum < ${input}
else
  exec shasum -a 256 < ${input}
fi
`;
      try {
        client.exec("sh -s", { pty: false }, (error, stream) => {
          if (error) {
            finish(null);
            return;
          }
          channel = stream;
          stream.on("error", stop);
          stream.stderr.on("data", () => {
          });
          if (settled) {
            close(stream);
            return;
          }
          let stdout = "";
          stream.on("data", (chunk) => {
            if (settled) return;
            if (stdout.length + chunk.length > MAX_DIGEST_OUTPUT_BYTES) {
              stop();
              return;
            }
            stdout += chunk.toString("latin1");
          });
          stream.on("close", (code) => {
            const match = code === 0 && /^([a-f0-9]{64}) [ *]-\r?\n$/i.exec(stdout);
            finish(match ? match[1].toLowerCase() : null);
          });
          try {
            stream.end(script);
          } catch {
            stop();
          }
        });
      } catch {
        stop();
      }
    };
    try {
      if (!canonicalize && path.startsWith("/")) start(path);
      else if (typeof sftp.realpath === "function") {
        sftp.realpath(path, (error, absolutePath) => {
          if (error) finish(null);
          else start(absolutePath);
        });
      } else finish(null);
    } catch {
      stop();
    }
  });
}

// src/ssh-upload-scheduling.js
import { setTimeout as setTimeout2 } from "node:timers/promises";
var INTERACTIVE_UPLOAD_CHUNK_BYTES = 32 * 1024;
var INPUT_QUIET_MS = 75;
var MAX_YIELD_MS = 250;
var writes = /* @__PURE__ */ new WeakMap();
var lastInput = /* @__PURE__ */ new WeakMap();
function noteTerminalInput(connection) {
  if (connection) lastInput.set(connection, performance.now());
}
function hasInteractiveTerminal(connection) {
  return (connection?.sessions?.size ?? 0) > 0;
}
async function scheduleUploadWrite(connection, signal, write2) {
  signal?.throwIfAborted();
  if (!hasInteractiveTerminal(connection)) return write2();
  const previous = writes.get(connection);
  let release;
  const current = new Promise((resolve2) => {
    release = resolve2;
  });
  writes.set(connection, current);
  try {
    await previous;
    const deadline = performance.now() + MAX_YIELD_MS;
    for (; ; ) {
      signal?.throwIfAborted();
      const now = performance.now();
      const wait = Math.min(deadline - now, (lastInput.get(connection) ?? -Infinity) + INPUT_QUIET_MS - now);
      if (wait < 1) break;
      await setTimeout2(Math.ceil(wait), void 0, { signal });
    }
    return await write2();
  } finally {
    release();
    if (writes.get(connection) === current) writes.delete(connection);
  }
}

// src/sftp-editor-save.js
import { randomUUID as randomUUID2 } from "node:crypto";
var LIMIT = 10 * 1024 * 1024;
async function readBounded(sftp, path) {
  const stream = sftp.createReadStream(path);
  const chunks = [];
  let size = 0;
  for await (const chunk of stream) {
    size += chunk.length;
    if (size > LIMIT) {
      stream.destroy();
      throw new Error("Remote file exceeds the editor size limit");
    }
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}
async function write(sftp, path, bytes, options) {
  await new Promise((resolve2, reject) => {
    const stream = sftp.createWriteStream(path, options);
    stream.once("error", reject);
    stream.once("close", resolve2);
    stream.end(bytes);
  });
}
async function saveEditorFile(sftp, path, expected, replacement) {
  if (expected.length > LIMIT || replacement.length > LIMIT) throw new Error("File exceeds the editor size limit");
  const current = await readBounded(sftp, path);
  if (!current.equals(expected)) throw new Error("Remote file changed since it was opened; reload before saving");
  const backup = `${path}.dsh-backup-${randomUUID2()}`;
  await write(sftp, backup, current, { flags: "wx", mode: 384 });
  try {
    const attrs = await new Promise((resolve2, reject) => sftp.stat(backup, (error, value) => error ? reject(error) : resolve2(value)));
    if (!Number.isInteger(attrs?.mode) || (attrs.mode & 63) !== 0) throw new Error("Backup permissions are not private");
    const backupBytes = await readBounded(sftp, backup);
    if (!backupBytes.equals(current)) throw new Error("Backup verification failed");
    const again = await readBounded(sftp, path);
    if (!again.equals(current)) throw new Error("Remote file changed during save; reload before saving");
    await write(sftp, path, replacement);
    return { backup, bytes: replacement.length };
  } catch (error) {
    throw new Error(`${error.message}; backup: ${backup}`);
  }
}

// src/resource-backup-crypto.js
import { createCipheriv, createDecipheriv, randomBytes, scrypt as scryptCallback } from "node:crypto";
import { promisify } from "node:util";
var scrypt = promisify(scryptCallback);
var AAD = Buffer.from("dsh-ssh-ops/ssh-resource-backup/v1", "utf8");
var MAX_ARCHIVE_BYTES = 32 * 1024 * 1024;
var SCRYPT = Object.freeze({ N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });
function checkPassword(password) {
  if (typeof password !== "string" || password.length < 12 || Buffer.byteLength(password, "utf8") > 1024) {
    throw new Error("Backup password must contain at least 12 characters");
  }
}
function decode(value, length) {
  if (typeof value !== "string" || !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value)) throw new Error("Invalid backup format");
  const result = Buffer.from(value, "base64");
  if (length !== void 0 && result.length !== length || result.toString("base64") !== value) throw new Error("Invalid backup format");
  return result;
}
async function encryptResourceBackup(payload, password) {
  checkPassword(password);
  const plain = Buffer.from(JSON.stringify(payload), "utf8");
  if (plain.length > MAX_ARCHIVE_BYTES) throw new Error("Backup exceeds size limit");
  const salt = randomBytes(16), iv = randomBytes(12);
  const key = await scrypt(password, salt, 32, SCRYPT);
  try {
    const cipher = createCipheriv("aes-256-gcm", key, iv);
    cipher.setAAD(AAD);
    const ciphertext = Buffer.concat([cipher.update(plain), cipher.final()]);
    return JSON.stringify({ format: "dsh-ssh-ops-resource-backup", version: 1, kdf: "scrypt-32768-8-1", cipher: "aes-256-gcm", salt: salt.toString("base64"), iv: iv.toString("base64"), tag: cipher.getAuthTag().toString("base64"), ciphertext: ciphertext.toString("base64") });
  } finally {
    key.fill(0);
    plain.fill(0);
  }
}
async function decryptResourceBackup(archive, password) {
  checkPassword(password);
  if (typeof archive !== "string" || Buffer.byteLength(archive, "utf8") > MAX_ARCHIVE_BYTES * 2) throw new Error("Invalid backup format");
  let data;
  try {
    data = JSON.parse(archive);
  } catch {
    throw new Error("Invalid backup format");
  }
  if (!data || data.format !== "dsh-ssh-ops-resource-backup" || data.version !== 1 || data.kdf !== "scrypt-32768-8-1" || data.cipher !== "aes-256-gcm") throw new Error("Invalid backup format");
  const salt = decode(data.salt, 16), iv = decode(data.iv, 12), tag = decode(data.tag, 16), ciphertext = decode(data.ciphertext);
  if (ciphertext.length > MAX_ARCHIVE_BYTES) throw new Error("Invalid backup format");
  const key = await scrypt(password, salt, 32, SCRYPT);
  let plain;
  try {
    const decipher = createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAAD(AAD);
    decipher.setAuthTag(tag);
    plain = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
    return JSON.parse(plain.toString("utf8"));
  } catch {
    throw new Error("Wrong password or damaged backup");
  } finally {
    key.fill(0);
    plain?.fill(0);
  }
}

// src/openssh-import.js
import { constants } from "node:fs";
import { open as open3, readdir as readdir2 } from "node:fs/promises";
import { homedir, userInfo } from "node:os";
import { basename, dirname, join as join3, resolve } from "node:path";
var SSH_IMPORT_LIMIT = 500;
var CONFIG_BYTES = 1024 * 1024;
function matcher(pattern) {
  const rule = pattern.toLowerCase();
  return {
    test(value) {
      const name = value.toLowerCase();
      let at = 0;
      let next = 0;
      let star = -1;
      let retry = 0;
      while (at < name.length) {
        if (rule[next] === "*") {
          star = next++;
          retry = at;
        } else if (rule[next] === "?" || rule[next] === name[at]) {
          at++;
          next++;
        } else if (star !== -1) {
          next = star + 1;
          at = ++retry;
        } else {
          return false;
        }
      }
      return /^\**$/.test(rule.slice(next));
    }
  };
}
async function readConfig(file, state, depth = 0) {
  if (depth > 8 || ++state.files > 128) throw new Error("SSH configuration includes too many files");
  const handle = await open3(file, constants.O_RDONLY | (constants.O_NONBLOCK ?? 0));
  let text;
  try {
    const info = await handle.stat();
    if (!info.isFile() || info.size > state.remaining) throw new Error("SSH configuration exceeds the input limit");
    const buffer = Buffer.alloc(info.size + 1);
    const { bytesRead } = await handle.read(buffer, 0, buffer.length, 0);
    if (bytesRead > info.size) throw new Error("SSH configuration changed while reading");
    state.remaining -= bytesRead;
    text = buffer.toString("utf8", 0, bytesRead);
  } finally {
    await handle.close();
  }
  let hostSection = false;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    const option = /^([a-z][a-z0-9]*)\s*(?:=\s*|\s+)(.+)$/i.exec(line);
    if (!option) continue;
    const key = option[1].toLowerCase();
    const args = option[2].match(/"(?:[^"\\]|\\.)*"|[^\s"#]+|#/g) ?? [];
    const comment = args.indexOf("#");
    if (comment !== -1) args.length = comment;
    const values = args.map((value) => value.replace(/^"(.*)"$/, "$1"));
    if (key === "host") hostSection = true;
    if (key === "match") throw new Error("SSH configurations containing Match are not supported");
    if (key !== "include") {
      if (key === "host") {
        const positive = values.filter((value) => !value.startsWith("!")).map(matcher);
        const negative = values.filter((value) => value.startsWith("!")).map((value) => matcher(value.slice(1)));
        state.options.push({ key, values, matches: (name) => positive.some((rule) => rule.test(name)) && !negative.some((rule) => rule.test(name)) });
      } else {
        state.options.push({ key, values });
      }
      continue;
    }
    if (hostSection) throw new Error("Conditional SSH Include is not supported");
    for (const value of values) {
      const path = resolve(state.directory, value.replace(/^~[/\\]/, state.home + "/"));
      const folder = dirname(path);
      const pattern = basename(path);
      if (/[*?[\]]/.test(folder) || /[[\]]/.test(pattern)) throw new Error("Unsupported SSH Include pattern");
      const paths = /[*?]/.test(pattern) ? (await readdir2(folder).catch((error) => {
        if (error.code === "ENOENT") return [];
        throw error;
      })).filter((name) => (!name.startsWith(".") || pattern.startsWith(".")) && matcher(pattern).test(name)).sort().map((name) => join3(folder, name)) : [path];
      for (const included of paths) {
        state.options.push({ key: "include-start", values: [] });
        try {
          await readConfig(included, state, depth + 1);
        } catch (error) {
          if (error.code !== "ENOENT") throw error;
        }
        state.options.push({ key: "include-end", values: [] });
      }
    }
  }
}
async function scanOpenSshConfig({ home = homedir(), username = userInfo().username } = {}) {
  const directory = join3(home, ".ssh");
  const state = { home, directory, files: 0, remaining: CONFIG_BYTES, options: [] };
  try {
    await readConfig(join3(directory, "config"), state);
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
  const aliases = /* @__PURE__ */ new Map();
  for (const { key, values } of state.options) {
    if (key !== "host") continue;
    for (const name of values) {
      if (/^[\w.:@-]{1,120}$/.test(name) && !aliases.has(name.toLowerCase())) aliases.set(name.toLowerCase(), name);
    }
  }
  if (aliases.size > SSH_IMPORT_LIMIT) throw new Error("SSH configuration contains more than 500 hosts");
  return [...aliases.values()].map((name) => {
    const settings = /* @__PURE__ */ new Map();
    let active = true;
    const includeScopes = [];
    for (const { key, values, matches } of state.options) {
      if (key === "include-start") {
        includeScopes.push(active);
      } else if (key === "include-end") {
        active = includeScopes.pop();
      } else if (key === "host") {
        active = matches(name);
      } else if (active && values.length && !settings.has(key)) {
        settings.set(key, values[0]);
      }
    }
    const host = (settings.get("hostname") ?? name).replaceAll("%h", name);
    const user = settings.get("user") ?? username;
    const rawPort = settings.get("port") ?? "22";
    const port = /^\d+$/.test(rawPort) ? Number(rawPort) : 0;
    const validPort = Number.isInteger(port) && port >= 1 && port <= 65535;
    const jump = settings.get("proxyjump") ?? "none";
    const hops = jump.toLowerCase() === "none" ? [] : jump.split(",");
    const proxy = settings.get("proxycommand");
    const issues = [];
    if (!host || host.length > 255 || /[%\s]/.test(host)) issues.push("HostName");
    if (!user || user.length > 128 || /[%\s]/.test(user)) issues.push("User");
    if (!validPort) issues.push("Port");
    if (proxy && proxy.toLowerCase() !== "none") issues.push("ProxyCommand");
    if (settings.get("canonicalizehostname") && settings.get("canonicalizehostname").toLowerCase() !== "no") issues.push("CanonicalizeHostname");
    if (hops.length > 8 || hops.some((hop) => !/^[\w.-]+$/.test(hop))) issues.push("ProxyJump");
    return { name, host, username: user, port: validPort ? port : 22, hops, issues, unsupported: issues.length > 0, authKind: settings.has("identityfile") ? "key" : "password" };
  });
}

// src/resource-backup-store.js
import { isDeepStrictEqual } from "node:util";
import { randomUUID as randomUUID3 } from "node:crypto";
import { credentialRef } from "@deepseek-ai/dsh-credentials";

// src/hostkey.js
import { createHash } from "node:crypto";
var DEFAULT_HOST_KEY_MODE = "accept-new";
function blobAlgorithm(blob) {
  if (!Buffer.isBuffer(blob) || blob.length < 4) return "";
  try {
    const len = blob.readUInt32BE(0);
    return blob.toString("utf8", 4, 4 + len);
  } catch {
    return "";
  }
}
function keyFingerprint(key) {
  const blob = Buffer.isBuffer(key) ? key : key && key.hash;
  if (!blob) throw new Error("host key missing (hostVerifier received no key blob)");
  return createHash("sha256").update(blob).digest("base64");
}
function knownHostKey(host, port) {
  return `${host}:${port ?? 22}`;
}
function decideHostKey({ mode, known, presentedFingerprint, algorithm }) {
  if (mode === "off") return { accept: true };
  if (mode === "verify") {
    if (!known) return { accept: false, reason: "unseen-host" };
    if (known.fingerprint !== presentedFingerprint) {
      return { accept: false, reason: "host-key-mismatch", expected: known.fingerprint, got: presentedFingerprint };
    }
    return { accept: true };
  }
  if (!known) return { accept: true, record: { fingerprint: presentedFingerprint, algorithm } };
  if (known.fingerprint !== presentedFingerprint) {
    return { accept: false, reason: "host-key-mismatch", expected: known.fingerprint, got: presentedFingerprint };
  }
  return { accept: true };
}
var KnownHosts = class {
  constructor(table) {
    this.table = table;
  }
  get(host, port) {
    return this.table.get(knownHostKey(host, port));
  }
  async record(host, port, { fingerprint, algorithm }) {
    const key = knownHostKey(host, port);
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const previous = this.table.get(key);
    await this.table.put(key, {
      host,
      port: port ?? 22,
      algorithm,
      fingerprint,
      firstSeenAt: previous?.firstSeenAt ?? now,
      lastSeenAt: now
    });
  }
  forget(host, port) {
    return this.table.delete(knownHostKey(host, port));
  }
  list() {
    return [...this.table.entries()].map(([key, value]) => ({ key, ...value }));
  }
};

// src/resource-backup-store.js
var uuid = external_exports.string().uuid();
var secretsSchema = external_exports.object({
  password: external_exports.string().max(1024 * 1024).optional(),
  privateKey: external_exports.string().max(1024 * 1024).optional(),
  passphrase: external_exports.string().max(1024 * 1024).optional()
}).strict();
var savedSchema = external_exports.object({
  version: external_exports.literal(1),
  knownHosts: external_exports.array(external_exports.object({ host: external_exports.string().min(1).max(255), port: external_exports.number().int().min(1).max(65535), algorithm: external_exports.string().min(1).max(200), fingerprint: external_exports.string().min(1).max(200), firstSeenAt: external_exports.string().max(80), lastSeenAt: external_exports.string().max(80) }).strict()).max(1e4),
  groups: external_exports.array(external_exports.object({ id: uuid, name: external_exports.string().min(1).max(80) }).strict()).max(5e3),
  credentials: external_exports.array(external_exports.object({ id: uuid, name: external_exports.string().min(1).max(120), authKind: external_exports.enum(["key", "password"]), secrets: secretsSchema }).strict()).max(5e3),
  profiles: external_exports.array(external_exports.object({ id: uuid, record: profileSaveRequestSchema, secrets: secretsSchema, jumps: external_exports.array(secretsSchema).max(8) }).strict()).max(5e3)
}).strict();
function refs(id, shared = false, jump) {
  const stem = id.replaceAll("-", "").toUpperCase();
  const prefix = `DSH_SSH_OPS_${shared ? "SHARED_" : ""}${stem}${jump === void 0 ? "" : `_JUMP_${jump}`}`;
  return { password: `${prefix}_PASSWORD`, privateKey: `${prefix}_PRIVATE_KEY`, passphrase: `${prefix}_PASSPHRASE` };
}
async function readSecrets(credentials, names) {
  const out = {};
  for (const [key, name] of Object.entries(names)) {
    const described = await credentials.describe(credentialRef(name));
    const result = await credentials.resolve(credentialRef(name));
    if (described?.configured && result?.value === void 0) throw new Error("A configured credential could not be read");
    if (result?.value !== void 0) {
      if (typeof result.value !== "string") throw new Error("Unsupported credential value");
      out[key] = result.value;
    }
  }
  return out;
}
async function collectResourceBackup(service) {
  const knownHosts = [...service.requireKnownHostTable().entries()].map(([, item]) => item);
  const groups = [...service.requireGroupTable().entries()].map(([id, item]) => ({ id, name: item.name }));
  const credentials = [];
  for (const [id, item] of service.requireCredentialTable().entries()) {
    credentials.push({ id, name: item.name, authKind: item.authKind, secrets: await readSecrets(service.ctx.credentials, refs(id, true)) });
  }
  const profiles = [];
  for (const [id, record] of service.requireProfileTable().entries()) {
    const jumps = [];
    for (let index = 0; index < (record.proxyJump?.length ?? 0); index++) jumps.push(await readSecrets(service.ctx.credentials, refs(id, false, index)));
    profiles.push({ id, record: profileSaveRequestSchema.parse(record), secrets: await readSecrets(service.ctx.credentials, refs(id)), jumps });
  }
  return validateBackup(savedSchema.parse({ version: 1, knownHosts, groups, credentials, profiles }));
}
function unique(items) {
  return new Set(items.map((item) => item.id)).size === items.length;
}
function validateBackup(data) {
  if (!unique(data.groups) || !unique(data.credentials) || !unique(data.profiles)) throw new Error("Backup contains duplicate identifiers");
  const groupIds = new Set(data.groups.map((item) => item.id));
  const credentialIds = new Set(data.credentials.map((item) => item.id));
  const profileIds = new Set(data.profiles.map((item) => item.id));
  const credentialsById = new Map(data.credentials.map((item) => [item.id, item]));
  const sortedGroups = [...data.groups].sort((a, b) => a.name.localeCompare(b.name, "zh-Hans-CN", { sensitivity: "accent" }));
  for (let index = 1; index < sortedGroups.length; index++) {
    if (sortedGroups[index - 1].name.localeCompare(sortedGroups[index].name, "zh-Hans-CN", { sensitivity: "accent" }) === 0) throw new Error("Backup contains duplicate group names");
  }
  for (const { id, record, jumps } of data.profiles) {
    if (record.groupId && !groupIds.has(record.groupId)) throw new Error("Backup references a missing group");
    if (record.credentialId && !credentialIds.has(record.credentialId)) throw new Error("Backup references a missing credential");
    if (record.credentialId && credentialsById.get(record.credentialId).authKind !== record.authKind) throw new Error("Backup credential type does not match server");
    if (jumps.length !== (record.proxyJump?.length ?? 0)) throw new Error("Backup has invalid jump credentials");
    const seen = /* @__PURE__ */ new Set();
    for (const hop of record.proxyJump ?? []) {
      if (hop.profileId && (!profileIds.has(hop.profileId) || hop.profileId === id)) throw new Error("Backup references an invalid jump server");
      if (hop.profileId && seen.has(hop.profileId)) throw new Error("Backup repeats a jump server");
      if (hop.profileId) seen.add(hop.profileId);
      if (hop.credentialId && !credentialIds.has(hop.credentialId)) throw new Error("Backup references a missing jump credential");
    }
  }
  const seenHosts = /* @__PURE__ */ new Set();
  for (const host of data.knownHosts) {
    const key = knownHostKey(host.host, host.port);
    if (seenHosts.has(key)) throw new Error("Backup repeats a known host");
    seenHosts.add(key);
  }
  return data;
}
function assertCompatibleFingerprints(data, knownHosts) {
  for (const host of data.knownHosts) {
    const key = knownHostKey(host.host, host.port), existing = knownHosts.get(key);
    if (existing && (existing.fingerprint !== host.fingerprint || existing.algorithm !== host.algorithm)) throw new Error("Backup host fingerprint conflicts with an existing trusted host");
  }
}
var identity = (profile) => JSON.stringify([profile.name.trim().toLowerCase(), profile.host.trim().toLowerCase(), profile.port ?? 22, profile.username]);
function previewResourceBackup(service, input) {
  const data = validateBackup(savedSchema.parse(input));
  assertCompatibleFingerprints(data, service.requireKnownHostTable());
  const existing = new Set([...service.requireProfileTable().entries()].map(([, record]) => identity(record)));
  return {
    profiles: data.profiles.length,
    groups: data.groups.length,
    credentials: data.credentials.length,
    duplicates: data.profiles.filter(({ record }) => existing.has(identity(record))).map(({ record }) => record.name)
  };
}
async function equivalentJump(service, credentials, archivedCredentials, match, item) {
  const current = match.record;
  const incoming = item.record;
  if (current.authKind !== incoming.authKind || (current.hostKeyMode ?? "accept-new") !== incoming.hostKeyMode) return false;
  if ((current.proxyJump?.length ?? 0) || (incoming.proxyJump?.length ?? 0)) return false;
  if (Boolean(current.credentialId) !== Boolean(incoming.credentialId)) return false;
  const archived = incoming.credentialId ? archivedCredentials.find(({ id }) => id === incoming.credentialId) : null;
  if (current.credentialId && (!archived || credentials.get(current.credentialId)?.authKind !== archived.authKind)) return false;
  const currentRefs = current.credentialId ? refs(current.credentialId, true) : refs(match.id);
  const saved = await readSecrets(service.ctx.credentials, currentRefs);
  return isDeepStrictEqual(saved, archived?.secrets ?? item.secrets);
}
async function restoreResourceBackup(service, input, { skipDuplicates = false } = {}) {
  const data = validateBackup(savedSchema.parse(input));
  const groups = service.requireGroupTable(), credentials = service.requireCredentialTable(), profiles = service.requireProfileTable(), knownHosts = service.requireKnownHostTable();
  assertCompatibleFingerprints(data, knownHosts);
  const maps = { groups: /* @__PURE__ */ new Map(), credentials: /* @__PURE__ */ new Map(), profiles: /* @__PURE__ */ new Map() };
  for (const item of data.groups) {
    const same = [...groups.entries()].find(([, record]) => record.name.localeCompare(item.name, "zh-Hans-CN", { sensitivity: "accent" }) === 0);
    maps.groups.set(item.id, same?.[0] ?? randomUUID3());
  }
  for (const item of data.credentials) maps.credentials.set(item.id, randomUUID3());
  const skipped = /* @__PURE__ */ new Set();
  const retained = [];
  const jumpIds = new Set(data.profiles.flatMap(({ record }) => (record.proxyJump ?? []).map((hop) => hop.profileId).filter(Boolean)));
  const existing = /* @__PURE__ */ new Map();
  if (skipDuplicates) {
    for (const [id, record] of profiles.entries()) {
      const key = identity(record);
      const matches = existing.get(key) ?? [];
      matches.push({ id, record });
      existing.set(key, matches);
    }
  }
  for (const item of data.profiles) {
    const matches = existing.get(identity(item.record));
    if (matches?.length) {
      if (!jumpIds.has(item.id)) {
        skipped.add(item.id);
        continue;
      }
      const match = matches.length === 1 ? matches[0] : null;
      if (match && await equivalentJump(service, credentials, data.credentials, match, item)) {
        maps.profiles.set(item.id, match.id);
        skipped.add(item.id);
        continue;
      }
      retained.push(item.record.name);
    }
    maps.profiles.set(item.id, randomUUID3());
  }
  const imported = data.profiles.filter((item) => !skipped.has(item.id));
  const usedCredentials = (items) => new Set(items.flatMap(({ record }) => [record.credentialId, ...(record.proxyJump ?? []).map((hop) => hop.credentialId)].filter(Boolean)));
  const originallyUsed = usedCredentials(data.profiles);
  const stillUsed = usedCredentials(imported);
  const importedCredentials = data.credentials.filter(({ id }) => !originallyUsed.has(id) || stillUsed.has(id));
  const created = [], writtenRefs = [];
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const saveSecrets = async (names, values) => {
    for (const [key, value] of Object.entries(values)) {
      const ref = credentialRef(names[key]);
      writtenRefs.push(ref);
      const result = await service.ctx.credentials.set(ref, value);
      if (result?.ok === false) throw new Error("Credential write failed");
    }
  };
  try {
    for (const host of data.knownHosts) {
      const id = knownHostKey(host.host, host.port);
      if (knownHosts.get(id) !== void 0) continue;
      created.push([knownHosts, id]);
      await knownHosts.put(id, host);
    }
    for (const item of data.groups) {
      const id = maps.groups.get(item.id);
      if (groups.get(id) !== void 0) continue;
      created.push([groups, id]);
      await groups.put(id, { name: item.name, createdAt: now, updatedAt: now });
    }
    for (const item of importedCredentials) {
      const id = maps.credentials.get(item.id);
      created.push([credentials, id]);
      await credentials.put(id, { name: item.name, authKind: item.authKind, createdAt: now, updatedAt: now });
      await saveSecrets(refs(id, true), item.secrets);
    }
    for (const item of imported) {
      const id = maps.profiles.get(item.id), record = item.record;
      const proxyJump = (record.proxyJump ?? []).map((hop) => hop.profileId ? { profileId: maps.profiles.get(hop.profileId) } : { ...hop, ...hop.credentialId ? { credentialId: maps.credentials.get(hop.credentialId) } : {} });
      const restored = { ...record, groupId: record.groupId ? maps.groups.get(record.groupId) : null, credentialId: record.credentialId ? maps.credentials.get(record.credentialId) : null, proxyJump, createdAt: now, updatedAt: now };
      created.push([profiles, id]);
      await profiles.put(id, restored);
      await saveSecrets(refs(id), item.secrets);
      for (let index = 0; index < item.jumps.length; index++) await saveSecrets(refs(id, false, index), item.jumps[index]);
    }
    return { profiles: imported.length, groups: data.groups.length, credentials: importedCredentials.length, ...skipDuplicates ? { skipped: skipped.size, retained } : {} };
  } catch {
    const failures = [];
    for (const ref of writtenRefs.reverse()) {
      try {
        const result = await service.ctx.credentials.unset(ref);
        if (result?.ok === false) failures.push("credential");
      } catch {
        failures.push("credential");
      }
    }
    for (const [table, id] of created.reverse()) {
      try {
        await table.delete(id);
      } catch {
        failures.push("record");
      }
    }
    if (failures.length) throw new Error("Import failed and rollback was incomplete; inspect SSH resources and credentials");
    throw new Error("Import failed; new records were rolled back");
  }
}

// src/transfer-tasks.js
import { createHash as createHash2, randomUUID as randomUUID4 } from "node:crypto";
import { mkdir as mkdir3, readFile as readFile2, rename, rm as rm2, writeFile as writeFile3 } from "node:fs/promises";
import { dirname as dirname2 } from "node:path";
var activeOwners = /* @__PURE__ */ new Set();
function ownerIsActive(record) {
  if (record.status !== "running" || !Number.isSafeInteger(record.ownerPid) || typeof record.ownerToken !== "string") return false;
  if (record.ownerPid === process.pid) return activeOwners.has(record.ownerToken);
  try {
    process.kill(record.ownerPid, 0);
    return true;
  } catch (error) {
    return error.code !== "ESRCH";
  }
}
function transferConnectionIdentity(connection) {
  if (typeof connection?.host !== "string" || !connection.host || typeof connection.username !== "string" || !connection.username) return null;
  const hops = connection.proxyJump ?? [];
  if (!Array.isArray(hops) || hops.some((hop) => typeof hop?.host !== "string" || !hop.host || typeof hop.username !== "string" || !hop.username)) return null;
  return JSON.stringify([connection.host.toLowerCase(), connection.port ?? 22, connection.username, connection.profileId ?? null, hops.map((hop) => [hop.host.toLowerCase(), hop.port ?? 22, hop.username])]);
}
var TransferTasks = class {
  entries = /* @__PURE__ */ new Map();
  constructor({ journalPath = null } = {}) {
    this.journalPath = journalPath;
    this.loading = null;
    this.writeQueue = Promise.resolve();
    this.ownedIds = /* @__PURE__ */ new Set();
    this.removedIds = /* @__PURE__ */ new Set();
    this.ownerToken = randomUUID4();
    this.closing = false;
    if (journalPath) activeOwners.add(this.ownerToken);
  }
  close() {
    this.closing = true;
    this.releaseIfIdle();
  }
  releaseIfIdle() {
    if (this.closing && ![...this.entries.values()].some((task) => task.status === "running")) activeOwners.delete(this.ownerToken);
  }
  async load() {
    if (!this.journalPath) return;
    this.loading ??= (async () => {
      let content;
      try {
        content = await readFile2(this.journalPath, "utf8");
      } catch (error) {
        if (error.code === "ENOENT") return;
        throw error;
      }
      if (Buffer.byteLength(content) > 4 * 1024 * 1024) throw new Error("Transfer journal is too large; inspect it before starting uploads");
      let records;
      try {
        records = JSON.parse(content);
      } catch {
        throw new Error("Transfer journal is invalid; inspect it before starting uploads");
      }
      if (!Array.isArray(records) || records.length > 5e3) throw new Error("Transfer journal has an invalid format");
      for (const item of records) {
        if (!item || typeof item.id !== "string" || typeof item.identity !== "string" || typeof item.source !== "string" || typeof item.target !== "string" || typeof item.partial !== "string" || !Number.isSafeInteger(item.checkpoint) || item.checkpoint < 0 || !Number.isSafeInteger(item.total) || item.total < item.checkpoint || typeof item.digest !== "string") throw new Error("Transfer journal contains an invalid entry");
        if (this.entries.has(item.id) || item.ownerToken !== this.ownerToken && ownerIsActive(item)) continue;
        this.entries.set(item.id, { ...item, connectionId: null, status: "failed", sent: item.checkpoint, error: "Upload was interrupted; resume or remove its partial file", controller: new AbortController() });
      }
    })();
    return this.loading;
  }
  async persist() {
    if (!this.journalPath) return;
    this.writeQueue = this.writeQueue.catch(() => {
    }).then(async () => {
      await mkdir3(dirname2(this.journalPath), { recursive: true });
      const lock = `${this.journalPath}.lock`;
      let acquired = false;
      for (let attempt = 0; attempt < 60; attempt += 1) {
        try {
          await writeFile3(lock, String(process.pid), { mode: 384, flag: "wx" });
          acquired = true;
          break;
        } catch (error) {
          if (error.code !== "EEXIST") throw error;
          await new Promise((resolve2) => setTimeout(resolve2, 50));
        }
      }
      if (!acquired) throw new Error(`Transfer journal is locked; check for another DSH process or a stale lock at ${lock}`);
      try {
        let records = [];
        try {
          records = JSON.parse(await readFile2(this.journalPath, "utf8"));
        } catch (error) {
          if (error.code !== "ENOENT") throw error;
        }
        if (!Array.isArray(records)) throw new Error("Transfer journal has an invalid format");
        const merged = new Map(records.map((record) => [record.id, record]));
        for (const id of [...this.removedIds, ...this.ownedIds]) {
          const existing = merged.get(id);
          if (existing?.ownerToken !== this.ownerToken && ownerIsActive(existing ?? {})) throw new Error("Transfer is active in another DSH process");
        }
        for (const id of this.removedIds) merged.delete(id);
        for (const id of this.ownedIds) {
          const task = this.entries.get(id);
          if (!task || task.status === "done") {
            merged.delete(id);
            continue;
          }
          if (task.identity && task.partial) {
            const { identity: identity2, source, target, partial, total, digest, checkpoint } = task;
            merged.set(id, { id, identity: identity2, source, target, partial, total, digest, checkpoint, status: task.status, ownerPid: process.pid, ownerToken: this.ownerToken });
          }
        }
        if (merged.size > 5e3) throw new Error("Too many unfinished transfers; remove old partial files first");
        const temp = `${this.journalPath}.${randomUUID4()}.tmp`;
        try {
          await writeFile3(temp, JSON.stringify([...merged.values()]), { mode: 384, flag: "wx" });
          await rename(temp, this.journalPath);
        } finally {
          await rm2(temp, { force: true }).catch(() => {
          });
        }
        this.removedIds.clear();
        for (const id of this.ownedIds) {
          const task = this.entries.get(id);
          if (!task || task.status !== "running") this.ownedIds.delete(id);
        }
      } finally {
        await rm2(lock, { force: true });
      }
    });
    return this.writeQueue;
  }
  attach(connectionId, connection) {
    const identity2 = transferConnectionIdentity(connection);
    if (!identity2) return;
    for (const task of this.entries.values()) {
      if (task.status !== "running" && task.identity === identity2) task.connectionId = connectionId;
    }
  }
  start(values) {
    const task = { ...values, id: randomUUID4(), status: "running", sent: 0, error: "", controller: new AbortController() };
    this.entries.set(task.id, task);
    this.ownedIds.add(task.id);
    this.prune();
    return task;
  }
  prune() {
    const completed = [...this.entries.values()].filter((task) => task.status === "done");
    for (const task of completed.slice(0, Math.max(0, completed.length - 50))) this.entries.delete(task.id);
  }
  list(connectionId) {
    return [...this.entries.values()].filter((task) => connectionId === void 0 || task.connectionId === connectionId).reverse().map(({ id, connectionId: connectionId2, source, target, status, total, sent, error }) => ({ id, connectionId: connectionId2, source, target, status, total, sent, error }));
  }
  cancel(id, connectionId) {
    const task = this.entries.get(id);
    if (!task || task.connectionId !== connectionId || task.status !== "running") return false;
    task.controller.abort(new Error("Upload cancelled"));
    return true;
  }
};
async function hashTransferStream(stream, signal, idleMs = 3e4, onProgress) {
  const hash = createHash2("sha256");
  let timer;
  const abort = () => stream.destroy(signal?.reason instanceof Error ? signal.reason : new Error("Upload cancelled"));
  const tick = () => {
    clearTimeout(timer);
    timer = setTimeout(() => stream.destroy(new Error("Transfer verification stalled")), idleMs);
    timer.unref?.();
  };
  signal?.addEventListener("abort", abort, { once: true });
  if (signal?.aborted) abort();
  tick();
  try {
    let bytes = 0;
    for await (const chunk of stream) {
      hash.update(chunk);
      tick();
      bytes += chunk.length;
      onProgress?.(bytes);
    }
    return hash.digest("hex");
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", abort);
    stream.destroy();
  }
}

// src/remote-workspace.js
import { isAbsolute, relative as hostRelative, sep } from "node:path";
import { posix } from "node:path";
import { defineDomain, domainTable } from "@deepseek-ai/dsh-storage-domain";
var REMOTE_WORKSPACE_OUTSIDE = "remote-workspace-outside";
var REMOTE_WORKSPACE_OFFLINE = "remote-workspace-offline";
var remoteWorkspaceRecordSchema = external_exports.object({
  workspacePath: external_exports.string(),
  profileId: external_exports.string().uuid(),
  // Absolute POSIX root on the server, e.g. "/srv/app". Never host-ish.
  remotePath: external_exports.string(),
  // Whether this workspace may bring its resource up by itself. Still gated by
  // the operator-wide agentAutoConnect switch in the service.
  autoConnect: external_exports.boolean().optional(),
  createdAt: external_exports.string(),
  updatedAt: external_exports.string()
});
var remoteWorkspaceDomainSpec = defineDomain({
  name: "ssh_ops_workspaces",
  version: 1,
  tables: { workspaces: domainTable(remoteWorkspaceRecordSchema) }
});
var RemoteWorkspacePathError = class extends Error {
  constructor(message, code) {
    super(message);
    this.name = "RemoteWorkspacePathError";
    this.code = code;
  }
};
function assertNoControlCharacters(value) {
  if (/[\x00-\x1f\x7f]/.test(value)) {
    throw new RemoteWorkspacePathError("remote path must not contain control characters", REMOTE_WORKSPACE_OUTSIDE);
  }
}
function normalizeRemoteRoot(input) {
  if (typeof input !== "string") throw new RemoteWorkspacePathError("remote path must be a string", REMOTE_WORKSPACE_OUTSIDE);
  assertNoControlCharacters(input);
  const raw = input.trim();
  if (raw.length === 0) throw new RemoteWorkspacePathError("remote path must not be empty", REMOTE_WORKSPACE_OUTSIDE);
  if (!raw.startsWith("/")) throw new RemoteWorkspacePathError(`remote path must be absolute: ${JSON.stringify(raw)}`, REMOTE_WORKSPACE_OUTSIDE);
  const normalized = posix.normalize(raw);
  return normalized.length > 1 && normalized.endsWith("/") ? normalized.slice(0, -1) : normalized;
}
function isRemotePathInside(root, candidate) {
  const base = normalizeRemoteRoot(root);
  const target = normalizeRemoteRoot(candidate);
  if (base === "/") return true;
  return target === base || target.startsWith(`${base}/`);
}
function resolveRemotePath(basePath, input, workspaceRoot = basePath) {
  const base = normalizeRemoteRoot(basePath);
  const boundary = normalizeRemoteRoot(workspaceRoot);
  if (typeof input !== "string" || input.trim().length === 0) {
    throw new RemoteWorkspacePathError("path must not be empty", REMOTE_WORKSPACE_OUTSIDE);
  }
  assertNoControlCharacters(input);
  const raw = input.trim();
  const joined = raw.startsWith("/") ? raw : posix.join(base, raw);
  const normalized = posix.normalize(joined);
  if (!isRemotePathInside(boundary, normalized)) {
    throw new RemoteWorkspacePathError(`path escapes the remote workspace root ${JSON.stringify(boundary)}: ${JSON.stringify(raw)}`, REMOTE_WORKSPACE_OUTSIDE);
  }
  return normalized;
}
function workspaceRelativePart(workspacePath, candidatePath) {
  if (typeof workspacePath !== "string" || typeof candidatePath !== "string") return null;
  const rel = hostRelative(workspacePath, candidatePath);
  if (rel === "") return "";
  if (rel === ".." || rel.startsWith(`..${sep}`) || isAbsolute(rel)) return null;
  return rel.split(sep).join("/");
}
function remoteWorkspacePromptText(fact) {
  if (fact === void 0 || fact === null) return "";
  const { workspacePath, remotePath, resourceName, username, host, port, relative } = fact;
  if (typeof workspacePath !== "string" || typeof remotePath !== "string") return "";
  const where = relative === void 0 || relative === "" ? remotePath : posix.join(remotePath, relative);
  const lines = [
    `Remote workspace (dsh-ssh-ops): the working directory ${JSON.stringify(workspacePath)} is a workspace identity only.`,
    `- The project's files live on ${resourceName} (${username}@${host}:${port}) under ${JSON.stringify(remotePath)}; the current directory there is ${JSON.stringify(where)}.`,
    `- Read, write, list, create and rename files with the sftp_* tools. A relative path resolves under ${JSON.stringify(remotePath)}; an absolute path must also stay inside it, and the sftp_* tools default to this server when connection_id is omitted.`,
    `- Run commands with ssh_exec (or the SSH panel terminal). The native bash/terminal tools run on the operator's machine, not on ${host}.`,
    `- The native read/write/edit/glob/grep tools address the local filesystem (this workspace directory is essentially empty), so they do not see this project. Do not use them for it, and do not report "file not found" from them as a missing remote file.`,
    `- Writes outside ${JSON.stringify(remotePath)} are refused; sftp_delete moves files to ~/.dsh-trash on the server and stays recoverable.`
  ];
  return lines.join("\n");
}
var RemoteWorkspaceStore = class {
  /** @param {{get:Function, put:Function, delete:Function, entries:Function}} table - storage table. */
  constructor(table) {
    this.table = table;
  }
  /**
   * Every binding in workspace-path order. Read-only snapshots, never live rows.
   * @returns {object[]} records including `workspacePath`.
   */
  list() {
    return [...this.table.entries()].map(([workspacePath, record]) => ({ ...record, workspacePath })).sort((left, right) => left.workspacePath.localeCompare(right.workspacePath));
  }
  /**
   * One binding by canonical workspace path.
   * @param {string} workspacePath - canonical host workspace directory.
   * @returns {object|undefined} the record, or undefined when unbound.
   */
  get(workspacePath) {
    const record = this.table.get(workspacePath);
    return record === void 0 ? void 0 : { ...record, workspacePath };
  }
  /**
   * The binding whose workspace contains `candidatePath`, deepest win. Nested
   * workspaces are legal in DSH, so the longest matching root is the only
   * answer that keeps a sub-workspace from inheriting its parent's server.
   * @param {string} candidatePath - canonical host path (a session cwd).
   * @returns {{record: object, relative: string}|undefined} binding and relative part.
   */
  findForPath(candidatePath) {
    let best;
    for (const record of this.list()) {
      const relative = workspaceRelativePart(record.workspacePath, candidatePath);
      if (relative === null) continue;
      if (best === void 0 || record.workspacePath.length > best.record.workspacePath.length) {
        best = { record, relative };
      }
    }
    return best;
  }
  /**
   * Insert or replace one binding.
   * @param {object} input - validated request fields.
   * @returns {Promise<object>} the stored record.
   */
  async save(input) {
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const previous = this.table.get(input.workspacePath);
    const record = {
      workspacePath: input.workspacePath,
      profileId: input.profileId,
      remotePath: normalizeRemoteRoot(input.remotePath),
      autoConnect: input.autoConnect === true,
      createdAt: previous?.createdAt ?? now,
      updatedAt: now
    };
    await this.table.put(input.workspacePath, record);
    return record;
  }
  /**
   * Drop one binding. Unknown paths are an idempotent no-op.
   * @param {string} workspacePath - canonical host workspace directory.
   * @returns {Promise<boolean>} whether a row was removed.
   */
  async remove(workspacePath) {
    if (this.table.get(workspacePath) === void 0) return false;
    await this.table.delete(workspacePath);
    return true;
  }
};

// src/tools/conversation.js
import { AsyncLocalStorage } from "node:async_hooks";
import { defineTool } from "@deepseek-ai/dsh-tools";
var conversation = new AsyncLocalStorage();
function toolConversationId(execution) {
  const id = execution?.agent?.session?.id;
  return typeof id === "string" && id !== "" ? id : void 0;
}
function currentToolConversationId() {
  return conversation.getStore();
}
function defineConversationTool(options) {
  return defineTool({
    ...options,
    execute(args, execution) {
      return conversation.run(toolConversationId(execution), () => options.execute(args, execution));
    }
  });
}

// src/tools/ssh-session.js
function execPolicyLabel(mode) {
  if (mode === "custom") return t("\u81EA\u5B9A\u4E49\u653E\u884C");
  if (mode === "allowAll") return t("\u5168\u90E8\u653E\u884C");
  return t("\u6807\u51C6");
}
async function askOperatorApproval(ctx, execution, reason) {
  let approval;
  try {
    approval = ctx.get("approval");
  } catch {
    approval = void 0;
  }
  if (approval === void 0 || execution?.agent === void 0 || execution?.callId === void 0) {
    return { outcome: "unavailable" };
  }
  try {
    const outcome = await approval.request({
      agent: execution.agent,
      toolName: execution.name,
      callId: execution.callId,
      reason,
      signal: execution.signal
    });
    return { outcome: typeof outcome === "string" ? outcome : "unavailable" };
  } catch {
    return { outcome: "unavailable" };
  }
}
function registerSshSessionTools(ctx, service) {
  if (typeof ctx.on === "function") ctx.on("tools/pre-execute", (execution, next) => {
    if (execution?.name !== "ssh_exec") return typeof next === "function" ? next() : void 0;
    return (async () => {
      const command = typeof execution.arguments?.command === "string" ? execution.arguments.command : "";
      const selected = service.resolveConnection(execution.arguments?.connection_id, toolConversationId(execution));
      if (!selected.ok) return typeof next === "function" ? next() : void 0;
      const policy = service.resolveExecPolicy(selected.connectionId);
      const decision = assessShellCommand(command, policy);
      if (decision.ok) return typeof next === "function" ? next() : void 0;
      let trashNote = "";
      if (decision.category === CATEGORY_DELETE_FILES && parseSimpleDeleteCommand(command)) {
        trashNote = t("\uFF08\u6279\u51C6\u540E\u5B9E\u9645\u6267\u884C\u7684\u662F\u79FB\u5165\u56DE\u6536\u7AD9\u7684\u53EF\u9006\u64CD\u4F5C\uFF0C\u4E0D\u4F1A\u771F\u5220\uFF09");
      }
      const host = selected.connection.host ?? "";
      const reason = t(`AI \u8BF7\u6C42\u5728 ${host} \u4E0A\u6267\u884C\u5371\u9669\u547D\u4EE4\uFF0C\u5DF2\u88AB\u6267\u884C\u7B56\u7565\uFF08${execPolicyLabel(policy.mode)}\uFF09\u62E6\u622A\uFF1A
${command}
\u98CE\u9669\u7C7B\u522B\uFF1A${t(decision.category ?? decision.reason)}${trashNote}
\u6279\u51C6=\u672C\u6B21\u6267\u884C\uFF1B\u62D2\u7EDD=\u547D\u4EE4\u4E0D\u4F1A\u8FD0\u884C\u3002`);
      const { outcome } = await askOperatorApproval(ctx, execution, reason);
      if (outcome === "allowed-once") {
        service.recordOperatorApproval(execution.callId, selected.connectionId, command);
        return typeof next === "function" ? next() : void 0;
      }
      if (outcome === "rejected") {
        return { kind: "deny", reason: t(`\u64CD\u4F5C\u8005\u62D2\u7EDD\u4E86\u8BE5\u5371\u9669\u547D\u4EE4\uFF08${command}\uFF09\u3002\u8BF7\u52FF\u91CD\u8BD5\u6216\u6362\u5199\u6CD5\u7ED5\u884C\uFF1B\u5982\u786E\u9700\u6267\u884C\uFF0C\u8BF7\u8BA9\u64CD\u4F5C\u8005\u81EA\u884C\u5728\u7EC8\u7AEF\u8FD0\u884C\uFF0C\u6216\u8BF7\u5176\u8C03\u6574\u53F3\u4FA7\u9762\u677F\u7684\u6267\u884C\u7B56\u7565\u3002`) };
      }
      if (outcome === "cancelled") {
        return { kind: "deny", reason: t("\u5371\u9669\u547D\u4EE4\u7684\u786E\u8BA4\u88AB\u53D6\u6D88\uFF0C\u547D\u4EE4\u672A\u6267\u884C\u3002\u8BF7\u52FF\u91CD\u8BD5\uFF1B\u5982\u786E\u9700\u6267\u884C\u8BF7\u4E0E\u64CD\u4F5C\u8005\u786E\u8BA4\u3002") };
      }
      return { kind: "deny", reason: t(`\u8BE5\u547D\u4EE4\u5C5E\u4E8E\u5371\u9669\u64CD\u4F5C\uFF08${t(decision.category ?? decision.reason)}\uFF09\uFF0C\u5FC5\u987B\u7531\u64CD\u4F5C\u8005\u786E\u8BA4\uFF0C\u4F46\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u7528\u7684\u5BA1\u6279\u901A\u9053\uFF0C\u547D\u4EE4\u672A\u6267\u884C\u3002\u8BF7\u52FF\u91CD\u8BD5\u6216\u7ED5\u884C\uFF1B\u8BF7\u64CD\u4F5C\u8005\u76F4\u63A5\u5728\u7EC8\u7AEF\u624B\u52A8\u6267\u884C\u3002`) };
    })();
  });
  ctx.tools.register(defineConversationTool({
    name: "ssh_shell_integration",
    description: "Enable shell integration (OSC 133 markers) in an open SSH terminal's bash/zsh shell. Afterwards ssh_terminal_context reports the shell's current directory, the last command's exit code and whether it sits at a prompt \u2014 far more reliable than guessing from output text. Requires an idle, single interactive shell; the session must be one from ssh_terminal_sessions.",
    parameters: { session_id: { type: "string", required: true, description: "Session id from ssh_terminal_sessions." } },
    output: {
      schema: { type: "object", additionalProperties: false, properties: { sessionId: { type: "string", required: true }, enabled: { type: "boolean", required: true } } },
      render(_args, value) {
        return [{ type: "text", text: value.enabled ? t(`\u5DF2\u5728\u4F1A\u8BDD ${value.sessionId} \u542F\u7528 shell integration\uFF1B\u6B64\u540E ssh_terminal_context \u4F1A\u5E26\u4E0A cwd/\u9000\u51FA\u7801/\u63D0\u793A\u7B26\u72B6\u6001\u3002`) : t("\u542F\u7528\u5931\u8D25\u3002") }];
      }
    },
    async execute(args) {
      const result = await service.enableShellIntegration({ sessionId: args.session_id });
      if (!result.ok) throw new Error(`ssh_shell_integration failed: ${result.error.message}`);
      return result.value;
    }
  }));
  ctx.tools.register(defineConversationTool({
    name: "ssh_terminal_sessions",
    description: "List user-operated SSH terminals, with metadata and history cursors only.",
    parameters: {},
    output: {
      schema: { type: "object", additionalProperties: false, properties: { sessions: { type: "array", required: true, items: { type: "object", additionalProperties: true } } } },
      render(_args, value) {
        return [{ type: "text", text: JSON.stringify(value, null, 2) }];
      }
    },
    async execute() {
      const result = service.listTerminalContexts();
      if (!result.ok) throw new Error(`ssh_terminal_sessions failed: ${result.error.message}`);
      return result.value;
    }
  }));
  ctx.tools.register(defineConversationTool({
    name: "ssh_terminal_context",
    description: "Read a bounded, redacted range from a user-operated SSH terminal after approval. Use ssh_terminal_sessions first to select a session. This does not consume or alter the visible terminal history.",
    parameters: { session_id: { type: "string", required: true }, after: { type: "integer", description: "Optional cursor from a previous read." }, max_bytes: { type: "integer", description: "1024..98304 bytes; defaults to 24576." } },
    output: {
      schema: { type: "object", additionalProperties: true },
      render(_args, value) {
        return [{ type: "text", text: JSON.stringify(value, null, 2) }];
      }
    },
    async execute(args) {
      const result = service.readTerminalContext({ sessionId: args.session_id, after: args.after, maxBytes: args.max_bytes });
      if (!result.ok) throw new Error(`ssh_terminal_context failed: ${result.error.message}`);
      return result.value;
    }
  }));
  if (typeof ctx.on === "function") ctx.on("tools/pre-execute", (execution, next) => {
    if (execution?.name !== "ssh_terminal_context") return typeof next === "function" ? next() : void 0;
    return { kind: "ask", reason: "Agent requests recent manual SSH terminal activity, which may contain sensitive output." };
  });
  ctx.tools.register(defineConversationTool({
    name: "ssh_list",
    description: "List open SSH connections and the active server, without credentials. If AI auto-connect is enabled, also list saved servers for ssh_connect_profile. Skip this when targeting the active server.",
    parameters: {},
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          pinnedConnectionId: { type: "string" },
          activeConnectionId: { oneOf: [{ type: "string" }, { type: "null" }], required: true },
          connections: {
            type: "array",
            required: true,
            items: {
              type: "object",
              additionalProperties: false,
              properties: {
                connectionId: { type: "string", required: true },
                name: { type: "string" },
                host: { type: "string", required: true },
                port: { type: "integer", required: true },
                username: { type: "string", required: true },
                connected: { type: "boolean", required: true },
                sessions: { type: "array", required: true, items: { type: "string" } },
                agentSession: { type: "boolean" },
                agentRevealId: { type: "string" }
              }
            }
          },
          resources: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: false,
              properties: {
                profileId: { type: "string", required: true },
                name: { type: "string", required: true },
                host: { type: "string", required: true },
                port: { type: "integer", required: true },
                username: { type: "string", required: true },
                connected: { type: "boolean", required: true }
              }
            }
          }
        }
      },
      render(_args, value) {
        const lines = [];
        if (value.connections.length === 0) lines.push("No SSH connection is currently open.");
        else lines.push(...value.connections.map((connection) => `${connection.connectionId === value.activeConnectionId ? "* " : "- "}${connection.name ?? connection.host}: ${connection.username}@${connection.host}:${connection.port}${connection.sessions.length ? " (terminal open)" : ""}`));
        if (value.pinnedConnectionId !== void 0) {
          lines.push(value.connections.some((item) => item.connectionId === value.pinnedConnectionId && item.connected) ? "This conversation is pinned to the marked SSH connection." : "This conversation's pinned SSH connection is offline. Ask the operator to change or unpin it.");
        }
        if (value.resources !== void 0) {
          lines.push("");
          lines.push(value.resources.length === 0 ? t("Saved SSH resources: none saved yet \u2014 the operator can add servers in \u8BBE\u7F6E \u2192 SSH \u8D44\u6E90.") : `Saved SSH resources (connectable via ssh_connect_profile): ${value.resources.map((resource) => `${resource.name} \u2192 ${resource.username}@${resource.host}:${resource.port}${resource.connected ? " [connected]" : ""}`).join("; ")}`);
        }
        return [{ type: "text", text: lines.join("\n") }];
      }
    },
    async execute() {
      const result = await service.list();
      if (!result.ok) throw new Error(`ssh_list failed: ${result.error.message}`);
      return result.value;
    }
  }));
  ctx.tools.register(defineConversationTool({
    name: "ssh_connect",
    description: "Open an SSH connection in the right-side terminal and make it the default target for later SSH tools.",
    parameters: {
      host: { type: "string", required: true, description: "Remote hostname or IP address." },
      port: { type: "integer", description: "SSH port, defaults to 22." },
      username: { type: "string", required: true, description: "SSH username." },
      auth: {
        type: "object",
        required: true,
        additionalProperties: false,
        description: "Authentication. Either {kind: 'password', password} or {kind: 'key', privateKey, passphrase?}.",
        properties: {
          kind: { type: "string", enum: ["password", "key"], required: true },
          password: { type: "string" },
          privateKey: { type: "string" },
          passphrase: { type: "string" }
        }
      },
      legacy: { type: "boolean", description: "Only for old network devices (Huawei legacy VRP e.g. S12712, some old IOS/Comware) that offer no modern SSH key exchange. Omit it and the plugin retries automatically once if the handshake fails on key-exchange selection, returning legacyFallback. Pass true to use the legacy algorithm set immediately, or false to forbid the automatic retry." },
      name: { type: "string", description: "Optional display name for this connection." },
mfa_code: { type: "string", description: "One-time verification code (MFA/OTP) when the server requires it. Never ask for it twice; if the connection reports mfa-required, ask the operator for the current code." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          connectionId: { type: "string", required: true },
          name: { type: "string" },
          host: { type: "string", required: true },
          port: { type: "integer", required: true },
          username: { type: "string", required: true },
          legacyFallback: { type: "boolean" },
          bannerRepair: { type: "boolean" },
          warning: { type: "string" }
        }
      },
      render(args, value) {
        const conn = value ?? {};
        const base = `Connected ${args.username}@${args.host} (id: ${conn.connectionId ?? "?"})`;
        return [{ type: "text", text: conn.warning ? `${base}
\u26A0\uFE0F ${conn.warning}` : base }];
      }
    },
    async execute(args) {
      if (service.pinnedTarget?.()) throw new Error(t("\u8BF7\u5148\u5728 SSH \u7EC8\u7AEF\u53D6\u6D88\u6B64\u5BF9\u8BDD\u7684\u76EE\u6807\u56FA\u5B9A\uFF0C\u518D\u5EFA\u7ACB\u5176\u4ED6\u8FDE\u63A5\u3002"));
      const result = await service.connect({
        host: args.host,
        port: args.port,
        username: args.username,
        auth: args.auth,
        legacy: args.legacy,
        name: args.name,
        mfaCode: args.mfa_code
      });
      if (!result.ok) throw new Error(`ssh_connect failed: ${result.error.message}`);
      return result.value;
    }
  }));
  ctx.tools.register(defineConversationTool({
    name: "ssh_connect_profile",
    description: "Open a saved server by name and make it active in the right-side terminal. Reuses an open connection. Requires AI auto-connect. If disabled, ask the operator to connect. Never fall back to ssh_connect with credentials from chat.",
    parameters: {
      resource: { type: "string", required: true, description: "The saved resource's name as shown by ssh_list (e.g. 'dev', 'prod'), or its profile id. A unique partial name is accepted; unknown or ambiguous names fail with the list of available resources." },
      mfa_code: { type: "string", description: "One-time verification code (MFA/OTP) when this saved resource requires it. If the connection reports mfa-required, ask the operator for the current code." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          connectionId: { type: "string", required: true },
          profileId: { type: "string", required: true },
          name: { type: "string", required: true },
          host: { type: "string", required: true },
          port: { type: "integer", required: true },
          username: { type: "string", required: true },
          reused: { type: "boolean", required: true },
          terminalOpened: { type: "boolean", required: true },
          warning: { type: "string" }
        }
      },
      render(_args, value) {
        const base = t(`\u5DF2\u8FDE\u63A5\u4FDD\u5B58\u7684\u670D\u52A1\u5668\u300C${value.name}\u300D\uFF08${value.username}@${value.host}:${value.port}\uFF0Cid: ${value.connectionId}\uFF09\uFF0C\u5E76\u5DF2\u8BBE\u4E3A\u5F53\u524D SSH \u8FDE\u63A5\uFF0C\u540E\u7EED ssh_exec \u7B49\u5DE5\u5177\u9ED8\u8BA4\u4F5C\u7528\u4E8E\u8FD9\u53F0\u673A\u5668\u3002${value.reused ? t("\u590D\u7528\u4E86\u8BE5\u670D\u52A1\u5668\u5DF2\u6709\u7684\u8FDE\u63A5\u3002") : ""}${value.terminalOpened ? t("\u5DF2\u4E3A\u5B83\u6253\u5F00\u7EC8\u7AEF\u4F1A\u8BDD\uFF08\u53EF\u5728\u53F3\u4FA7 SSH \u9762\u677F\u67E5\u770B\u8BE5\u673A\u5668\uFF09\u3002") : ""}`);
        return [{ type: "text", text: value.warning ? `${base}
\u26A0\uFE0F ${value.warning}` : base }];
      }
    },
    async execute(args) {
      if (service.pinnedTarget?.()) throw new Error(t("\u8BF7\u5148\u5728 SSH \u7EC8\u7AEF\u53D6\u6D88\u6B64\u5BF9\u8BDD\u7684\u76EE\u6807\u56FA\u5B9A\uFF0C\u518D\u5EFA\u7ACB\u5176\u4ED6\u8FDE\u63A5\u3002"));
      const result = await service.agentConnectProfile({ resource: args.resource, mfaCode: args.mfa_code });
      if (!result.ok) throw new Error(`ssh_connect_profile failed: ${result.error.message}`);
      return result.value;
    }
  }));
  ctx.tools.register(defineConversationTool({
    name: "ssh_exec",
    description: "Run one non-interactive SSH command. Omit connection_id for the active server, without ssh_list. Use ssh_write for interactive shells, containers or onward SSH. On Linux, starts in the verified CWD of one idle terminal shell, or login CWD if no shell is detected. Busy, ambiguous or inaccessible CWD fails. DSH permissions apply. Destructive commands require operator approval to run once. Never retry or bypass rejection. The terminal also shows the command and output.",
    parameters: {
      connection_id: { type: "string", description: "SSH ID. Default: active connection." },
      command: { type: "string", required: true, description: "The shell command to execute." },
      timeout_ms: { type: "integer", description: "Timeout in milliseconds, defaults to 30000." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          connectionId: { type: "string", required: true },
          host: { type: "string", required: true },
          exitCode: { oneOf: [{ type: "integer" }, { type: "null" }], required: true },
          stdout: { type: "string", required: true },
          stderr: { type: "string", required: true },
          cwd: { oneOf: [{ type: "string" }, { type: "null" }], required: true },
          commandId: { type: "string", required: true },
          startedAt: { type: "string", required: true },
          finishedAt: { type: "string", required: true },
          durationMs: { type: "integer", required: true },
          truncated: { type: "boolean", required: true },
          timedOut: { type: "boolean", required: true },
          redacted: { type: "boolean", required: true },
          blocked: { type: "boolean" },
          reason: { type: "string" },
          command: { type: "string" },
          policy: { type: "string" },
          policySource: { type: "string" }
        }
      },
      render(args, value) {
        if (value.blocked) {
          const tierNote = value.policy ? "\n" + t(`\u5F53\u524D\u8FDE\u63A5\u6267\u884C\u7B56\u7565\uFF1A${execPolicyLabel(value.policy)}${value.policySource === "session" ? t("\uFF08\u64CD\u4F5C\u8005\u672C\u6B21\u4F1A\u8BDD\u5185\u5207\u6362\uFF09") : ""}\u3002\u82E5\u64CD\u4F5C\u8005\u5E0C\u671B\u653E\u5F00\u6B64\u7C7B\u547D\u4EE4\uFF0C\u8BF7\u5176\u81EA\u884C\u5728\u53F3\u4FA7\u9762\u677F\u7684\u7B56\u7565\u5F00\u5173\u4E2D\u8C03\u6574\uFF1B\u8BF7\u52FF\u91CD\u8BD5\u3002`) : "";
          return [{ type: "text", text: t(`\u26A0\uFE0F \u5DF2\u62E6\u622A\uFF1A${value.reason ?? ""}
\u547D\u4EE4\u672A\u6267\u884C\u3002\u5371\u9669\u547D\u4EE4\u5FC5\u987B\u7531\u64CD\u4F5C\u8005\u786E\u8BA4\uFF0C\u672C\u6B21\u8C03\u7528\u6CA1\u6709\u83B7\u5F97\u6279\u51C6\uFF08\u64CD\u4F5C\u8005\u62D2\u7EDD\uFF0C\u6216\u5BBF\u4E3B\u6CA1\u6709\u53EF\u7528\u7684\u5BA1\u6279\u901A\u9053\uFF09\u3002
\`\`\`bash
${value.command ?? ""}
\`\`\`
\u8BF7\u52FF\u91CD\u8BD5\u6216\u6362\u5199\u6CD5\u7ED5\u884C\uFF1B\u628A\u547D\u4EE4\u4EA4\u7ED9\u64CD\u4F5C\u8005\u81EA\u884C\u6267\u884C\uFF0C\u6216\u8BF7\u5176\u8C03\u6574\u6267\u884C\u7B56\u7565\u3002`) + tierNote }];
        }
        const out = value.stdout ?? "";
        const err = value.stderr ?? "";
        let body = out;
        if (err.length > 0) {
          if (body.length > 0 && !body.endsWith("\n")) body += "\n";
          body += `[stderr]
${err}`;
        }
        if (body.length === 0) body = "(no output)";
        if (value.exitCode !== null && value.exitCode !== 0) body += `
[exit code: ${value.exitCode}]`;
        if (value.timedOut) body += "\n[command timed out]";
        if (value.truncated) body += "\n[output truncated for safe model context]";
        if (value.redacted) body += "\n[sensitive values redacted]";
        const cwdNote = value.cwd ? `[cwd: ${value.cwd}]` : "[cwd: login directory \u2014 no interactive shell directory detected]";
        return [{ type: "text", text: `${cwdNote}
${body}` }];
      }
    },
    async execute(args, exec) {
      const result = await service.executeCommand({
        connectionId: args.connection_id,
        command: args.command,
        timeoutMs: args.timeout_ms ?? 3e4,
        // The pre-execute gate records its voucher under the execution id;
        // the inner gate consumes it so an operator-approved command runs.
        approvalToken: exec?.callId
      });
      if (!result.ok) throw new Error(`ssh_exec failed: ${result.error.message}`);
      return result.value;
    }
  }));
  ctx.tools.register(defineConversationTool({
    name: "ssh_read",
    description: "Read active SSH terminal output, including manual input results. No ssh_list needed. Use after ssh_write for new output, or mode=tail for the full recent capture.",
    parameters: {
      connection_id: { type: "string", description: "SSH ID. Default: active connection." },
      mode: { type: "string", enum: ["new", "tail"], description: "'new' (default): since the previous read. 'tail': full recent capture, may repeat output." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          connectionId: { type: "string", required: true },
          host: { type: "string", required: true },
          data: { type: "string", required: true },
          hasSession: { type: "boolean", required: true },
          truncated: { type: "boolean", required: true },
          redacted: { type: "boolean", required: true }
        }
      },
      render(args, value) {
        const body = !value.hasSession ? "(no open shell session on this connection)" : value.data || (args.mode === "tail" ? "(no output yet)" : "(no new output since the previous read)");
        const notes = [
          value.truncated ? "[terminal capture truncated]" : "",
          value.redacted ? "[sensitive values redacted]" : ""
        ].filter(Boolean);
        return [{ type: "text", text: notes.length > 0 ? `${body}
${notes.join("\n")}` : body }];
      }
    },
    async execute(args) {
      const result = service.readCurrentConnection({ connectionId: args.connection_id, mode: args.mode });
      if (!result.ok) throw new Error(`ssh_read failed: ${result.error.message}`);
      return result.value;
    }
  }));
  ctx.tools.register(defineConversationTool({
    name: "ssh_write",
    description: "Send input to the active or specified SSH terminal, opening it if needed. Use Ctrl-C to interrupt. DSH permissions apply and agent-issued destructive or irreversible commands are blocked.",
    parameters: {
      connection_id: { type: "string", description: "SSH ID from ssh_connect or ssh_list. Default: active terminal." },
      input: { type: "string", required: true, description: "The input to send, e.g. 'y' to answer a prompt, or 'ls -la' to run a command." },
      press_enter: { type: "boolean", description: "Default true: append Enter unless input ends with a newline. False: send raw input." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          written: { type: "integer", required: true }
        }
      },
      render(args, value) {
        return [{ type: "text", text: `Sent ${value.written} bytes to the terminal session.` }];
      }
    },
    async execute(args) {
      let input = typeof args.input === "string" ? args.input : String(args.input ?? "");
      if (args.press_enter !== false && !/[\r\n]$/.test(input)) input += "\r";
      const ensure = await service.ensureSessionForWrite(args.connection_id);
      if (!ensure.ok) throw new Error(`ssh_write failed: ${ensure.error.message}`);
      const result = service.writeCurrentConnection({ connectionId: ensure.connectionId, input });
      if (!result.ok) throw new Error(`ssh_write failed: ${result.error.message}`);
      return result.value;
    }
  }));
  ctx.tools.register(defineConversationTool({
    name: "ssh_disconnect",
    description: "Close the active or specified SSH connection and its terminal sessions.",
    parameters: {
      connection_id: { type: "string", description: "SSH ID. Default: active connection." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          disconnected: { type: "boolean", required: true }
        }
      },
      render(args, value) {
        return [{ type: "text", text: value.disconnected ? "Disconnected." : "Connection not found." }];
      }
    },
    async execute(args) {
      const result = await service.disconnectCurrentConnection({ connectionId: args.connection_id });
      if (!result.ok) throw new Error(`ssh_disconnect failed: ${result.error.message}`);
      return result.value;
    }
  }));
}

// src/tools/sftp.js
var SSH_TARGET_DESCRIPTION = "SSH ID. In a bound workspace, use its server. Otherwise defaults to the active connection.";
function registerSftpTools(ctx, service) {
  const resolveTarget = (exec, connectionId, path) => service.resolveRemoteToolPath({ connectionId, path }, exec);
  const target = (resolved, connectionId) => connectionId ?? resolved.connectionId;
  if (typeof ctx.on === "function") ctx.on("tools/pre-execute", (execution, next) => {
    if (execution?.name !== "sftp_delete") return typeof next === "function" ? next() : void 0;
    return (async () => {
      let preview;
      try {
        preview = await resolveTarget(execution, execution.arguments?.connection_id, execution.arguments?.path);
      } catch {
        return typeof next === "function" ? next() : void 0;
      }
      const selected = service.resolveConnection(preview.connectionId, toolConversationId(execution));
      if (!selected.ok) return { kind: "deny", reason: selected.error.message };
      const connectionId = selected.connectionId;
      const host = selected.connection?.host ?? connectionId;
      const command = `rm -rf ${shellQuote(preview.path)}`;
      const reason = t(`AI \u8BF7\u6C42\u5220\u9664 ${host} \u4E0A\u7684\uFF1A
${preview.path}
\u6279\u51C6\u540E\u4F18\u5148\u6267\u884C\u79FB\u5165\u56DE\u6536\u7AD9\u7684\u53EF\u9006\u5220\u9664\uFF1B\u62D2\u7EDD\u5219\u4E0D\u4F1A\u5220\u9664\u4EFB\u4F55\u5185\u5BB9\u3002`);
      const { outcome } = await askOperatorApproval(ctx, execution, reason);
      if (outcome === "allowed-once") {
        service.recordOperatorApproval(execution.callId, connectionId, command);
        return typeof next === "function" ? next() : void 0;
      }
      const denied = outcome === "rejected" ? t(`\u64CD\u4F5C\u8005\u62D2\u7EDD\u4E86\u5220\u9664 ${preview.path}\u3002\u8BF7\u52FF\u91CD\u8BD5\u6216\u6362\u8DEF\u5F84\u7ED5\u884C\uFF1B\u786E\u9700\u5220\u9664\u8BF7\u8BA9\u64CD\u4F5C\u8005\u81EA\u884C\u5904\u7406\u3002`) : outcome === "cancelled" ? t("\u5220\u9664\u64CD\u4F5C\u7684\u786E\u8BA4\u88AB\u53D6\u6D88\uFF0C\u672A\u5220\u9664\u4EFB\u4F55\u5185\u5BB9\u3002\u8BF7\u52FF\u91CD\u8BD5\uFF1B\u786E\u9700\u5220\u9664\u8BF7\u4E0E\u64CD\u4F5C\u8005\u786E\u8BA4\u3002") : t(`\u5220\u9664 ${preview.path} \u5FC5\u987B\u7531\u64CD\u4F5C\u8005\u786E\u8BA4\uFF0C\u4F46\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u7528\u7684\u5BA1\u6279\u901A\u9053\uFF0C\u672A\u5220\u9664\u4EFB\u4F55\u5185\u5BB9\u3002\u8BF7\u8BA9\u64CD\u4F5C\u8005\u81EA\u884C\u5220\u9664\u3002`);
      return { kind: "deny", reason: denied };
    })();
  });
  ctx.tools.register(defineConversationTool({
    name: "sftp_list",
    description: "List remote directory entries with sizes and modification times.",
    parameters: {
      connection_id: { type: "string", description: SSH_TARGET_DESCRIPTION },
      path: { type: "string", required: true, description: "Directory path. Relative to the current remote workspace directory." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          path: { type: "string", required: true },
          entries: { type: "array", required: true, items: { type: "object", additionalProperties: false, properties: {
            name: { type: "string", required: true },
            isDirectory: { type: "boolean", required: true },
            size: { type: "number", required: true },
            mtime: { type: "number", required: true },
            mode: { type: "number", required: true }
          } } }
        }
      },
      render(args, value) {
        if (!value.entries.length) return [{ type: "text", text: `(empty directory ${value.path})` }];
        const lines = value.entries.map((e) => `${e.isDirectory ? "d" : "-"} ${e.isDirectory ? "" : String(e.size).padStart(10)}  ${new Date(e.mtime).toISOString().slice(0, 16).replace("T", " ")}  ${e.name}`);
        return [{ type: "text", text: `Directory ${value.path} (${value.entries.length} entries):
` + lines.join("\n") }];
      }
    },
    async execute(args, exec) {
      const target2 = await resolveTarget(exec, args.connection_id, args.path);
      const result = await service.sftpList({ connectionId: target2.connectionId, path: target2.path });
      if (!result.ok) throw new Error(`sftp_list failed: ${result.error.message}`);
      return result.value;
    }
  }));
  ctx.tools.register(defineConversationTool({
    name: "sftp_read",
    description: "Read a remote file. The data field is base64; decode it to inspect text.",
    parameters: {
      connection_id: { type: "string", description: SSH_TARGET_DESCRIPTION },
      path: { type: "string", required: true, description: "File path. Relative to the current remote workspace directory." },
      max_bytes: { type: "integer", description: "Maximum bytes to read, defaults to 4 MiB." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          path: { type: "string", required: true },
          data: { type: "string", required: true },
          truncated: { type: "boolean", required: true },
          bytes: { type: "number", required: true }
        }
      },
      render(args, value) {
        const body = value.data || "(empty file)";
        const returnedBytes = Buffer.from(value.data || "", "base64").length;
        return [{ type: "text", text: value.truncated ? `${body}
[output truncated after ${returnedBytes} of ${value.bytes} bytes]` : body }];
      }
    },
    async execute(args, exec) {
      const target2 = await resolveTarget(exec, args.connection_id, args.path);
      const result = await service.sftpReadFile({ connectionId: target2.connectionId, path: target2.path, maxBytes: args.max_bytes });
      if (!result.ok) throw new Error(`sftp_read failed: ${result.error.message}`);
      return result.value;
    }
  }));
  ctx.tools.register(defineConversationTool({
    name: "sftp_write",
    description: "Create or overwrite a remote file with text.",
    parameters: {
      connection_id: { type: "string", description: SSH_TARGET_DESCRIPTION },
      path: { type: "string", required: true, description: "Destination file path. Relative to the current remote workspace directory." },
      content: { type: "string", required: true, description: "File content to write." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          path: { type: "string", required: true },
          bytes: { type: "number", required: true }
        }
      },
      render(args, value) {
        return [{ type: "text", text: `Wrote ${value.bytes} bytes to ${value.path}` }];
      }
    },
    async execute(args, exec) {
      const target2 = await resolveTarget(exec, args.connection_id, args.path);
      const result = await service.sftpWriteFile({ connectionId: target2.connectionId, path: target2.path, data: Buffer.from(args.content, "utf8").toString("base64") });
      if (!result.ok) throw new Error(`sftp_write failed: ${result.error.message}`);
      return result.value;
    }
  }));
  ctx.tools.register(defineConversationTool({
    name: "sftp_mkdir",
    description: "Create a remote directory.",
    parameters: {
      connection_id: { type: "string", description: SSH_TARGET_DESCRIPTION },
      path: { type: "string", required: true, description: "New directory path. Relative to the current remote workspace directory." }
    },
    output: {
      schema: { type: "object", additionalProperties: false, properties: { path: { type: "string", required: true } } },
      render(args, value) {
        return [{ type: "text", text: `Created directory ${value.path}` }];
      }
    },
    async execute(args, exec) {
      const target2 = await resolveTarget(exec, args.connection_id, args.path);
      const result = await service.sftpMkdir({ connectionId: target2.connectionId, path: target2.path });
      if (!result.ok) throw new Error(`sftp_mkdir failed: ${result.error.message}`);
      return result.value;
    }
  }));
  ctx.tools.register(defineConversationTool({
    name: "sftp_delete",
    description: "Delete a remote file or directory after operator approval. A simple literal path moves to server trash; otherwise deletion is permanent. Rejection leaves files intact. Never retry or bypass rejection.",
    parameters: {
      connection_id: { type: "string", description: SSH_TARGET_DESCRIPTION },
      path: { type: "string", required: true, description: "Path to delete. Relative to the current remote workspace directory." }
    },
    output: {
      schema: { type: "object", additionalProperties: false, properties: { path: { type: "string", required: true }, isDirectory: { type: "boolean" }, trashPath: { type: "string" }, blocked: { type: "boolean" }, reason: { type: "string" }, command: { type: "string" } } },
      render(args, value) {
        if (value.blocked) {
          return [{ type: "text", text: t(`\u26A0\uFE0F \u5DF2\u62E6\u622A\uFF1A${value.reason ?? ""}
\u672A\u5220\u9664\u4EFB\u4F55\u5185\u5BB9\u3002\u5220\u9664\u5FC5\u987B\u7531\u64CD\u4F5C\u8005\u786E\u8BA4\uFF0C\u672C\u6B21\u8C03\u7528\u6CA1\u6709\u83B7\u5F97\u6279\u51C6\uFF08\u64CD\u4F5C\u8005\u62D2\u7EDD\uFF0C\u6216\u5BBF\u4E3B\u6CA1\u6709\u53EF\u7528\u7684\u5BA1\u6279\u901A\u9053\uFF09\u3002
\`\`\`bash
${value.command ?? ""}
\`\`\`
\u8BF7\u52FF\u91CD\u8BD5\u6216\u6362\u8DEF\u5F84\u7ED5\u884C\uFF1B\u628A\u5220\u9664\u4EA4\u7ED9\u64CD\u4F5C\u8005\u81EA\u884C\u5904\u7406\u3002`) }];
        }
        return [{ type: "text", text: value.trashPath ? `Moved ${value.path} to remote trash: ${value.trashPath}` : `Deleted ${value.path}` }];
      }
    },
    async execute(args, exec) {
      const resolved = await resolveTarget(exec, args.connection_id, args.path);
      const selected = service.resolveConnection(resolved.connectionId);
      if (!selected.ok) throw new Error(`sftp_delete failed: ${selected.error.message}`);
      const connectionId = selected.connectionId;
      const command = `rm -rf ${shellQuote(resolved.path)}`;
      const parsed = parseSimpleDeleteCommand(command);
      const trashScript = parsed ? buildTrashCommand(parsed.targets) : null;
      if (!(exec?.callId !== void 0 && service.consumeOperatorApproval(exec.callId, connectionId, command))) {
        return { path: resolved.path, blocked: true, reason: t("\u5220\u9664\u6587\u4EF6\u6216\u76EE\u5F55\uFF08SFTP\uFF09"), command };
      }
      const shell = await service.resolveLoginShell(selected.connection);
      if (!posixLoginShell(shell)) {
        const moved = await service.moveSftpToTrash(connectionId, resolved.path);
        if (!moved.ok) throw new Error(`sftp_delete failed: ${moved.error.message}`);
        return { path: resolved.path, trashPath: moved.value.trashPath };
      }
      const result = await service.runPreparedExec(connectionId, trashScript ?? command, command, true, 3e4, false, false);
      if (!result.ok) throw new Error(`sftp_delete failed: ${result.error.message}`);
      if (result.value.timedOut || result.value.exitCode !== 0) {
        const detail = result.value.stderr?.trim() || `exit code ${result.value.exitCode ?? "unknown"}`;
        throw new Error(`sftp_delete outcome is not successful: ${detail}`);
      }
      return { path: resolved.path };
    }
  }));
  ctx.tools.register(defineConversationTool({
    name: "sftp_rename",
    description: "Rename or move a remote file or directory.",
    parameters: {
      connection_id: { type: "string", description: SSH_TARGET_DESCRIPTION },
      from: { type: "string", required: true, description: "Source path. Relative to the current remote workspace directory." },
      to: { type: "string", required: true, description: "Destination path. Relative to the current remote workspace directory." }
    },
    output: {
      schema: { type: "object", additionalProperties: false, properties: { from: { type: "string", required: true }, to: { type: "string", required: true } } },
      render(args, value) {
        return [{ type: "text", text: `Renamed ${value.from} -> ${value.to}` }];
      }
    },
    async execute(args, exec) {
      const file = await resolveTarget(exec, args.connection_id, args.from);
      const destination = await resolveTarget(exec, target(file, args.connection_id), args.to);
      const result = await service.sftpRename({ connectionId: file.connectionId, from: file.path, to: destination.path });
      if (!result.ok) throw new Error(`sftp_rename failed: ${result.error.message}`);
      return result.value;
    }
  }));
  ctx.tools.register(defineConversationTool({
    name: "sftp_upload_file",
    description: "Upload one local file. Resume a failed or cancelled upload by task ID on the same server. Verifies source and remote prefix before resuming. Replaces the destination only on completion.",
    parameters: {
      connection_id: { type: "string", description: SSH_TARGET_DESCRIPTION },
      local_path: { type: "string", required: true, description: "Local source file path." },
      remote_path: { type: "string", required: true, description: "Remote destination file, relative to the current workspace directory when bound." },
      resume_id: { type: "string", description: "ID of a failed or cancelled upload to resume on the same server." }
    },
    output: {
      schema: { type: "object", additionalProperties: false, properties: {
        taskId: { type: "string", required: true },
        source: { type: "string", required: true },
        target: { type: "string", required: true },
        bytes: { type: "number", required: true },
        resumed: { type: "boolean", required: true },
        startOffset: { type: "number", required: true }
      } },
      render(_args, value) {
        return [{ type: "text", text: `Uploaded ${value.bytes} bytes to ${value.target}${value.resumed ? ` (resumed at ${value.startOffset} bytes)` : ""}. Task: ${value.taskId}` }];
      }
    },
    async execute(args, exec) {
      const target2 = await resolveTarget(exec, args.connection_id, args.remote_path);
      const result = await service.sftpUploadLocalFile({ connectionId: target2.connectionId, localPath: args.local_path, remotePath: target2.path, resumeId: args.resume_id, signal: exec?.signal, ...target2.bound ? { remoteWorkspaceRoot: target2.workspaceRoot } : {} });
      if (!result.ok) throw new Error(`sftp_upload_file failed: ${result.error.message}`);
      return result.value;
    }
  }));
  ctx.tools.register(defineConversationTool({
    name: "sftp_upload_dir",
    description: "Upload a directory tree, creating remote directories. Small files transfer in parallel, large files serially. Reports individual failures and continues.",
    parameters: {
      connection_id: { type: "string", description: SSH_TARGET_DESCRIPTION },
      local_path: { type: "string", required: true, description: "Local directory to upload." },
      remote_path: { type: "string", required: true, description: "Remote destination directory, created if missing. Relative to the current workspace directory when bound." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          source: { type: "string", required: true },
          target: { type: "string", required: true },
          directories: { type: "number", required: true },
          files: { type: "number", required: true },
          bytes: { type: "number", required: true },
          failed: { type: "array", required: true, items: { type: "object", additionalProperties: false, properties: { path: { type: "string", required: true }, error: { type: "string", required: true } } } }
        }
      },
      render(args, value) {
        const head = `Uploaded ${value.files} files (${value.bytes} bytes, ${value.directories} directories) to ${value.target}`;
        if (!value.failed.length) return [{ type: "text", text: head }];
        const lines = value.failed.map((f) => `- ${f.path}: ${f.error}`);
        return [{ type: "text", text: `${head}
${value.failed.length} failures:
${lines.join("\n")}` }];
      }
    },
    async execute(args, exec) {
      const target2 = await resolveTarget(exec, args.connection_id, args.remote_path);
      const result = await service.sftpUploadDir({
        connectionId: target2.connectionId,
        localPath: args.local_path,
        remotePath: target2.path,
        signal: exec?.signal,
        ...target2.bound ? { remoteWorkspaceRoot: target2.workspaceRoot } : {}
      });
      if (!result.ok) throw new Error(`sftp_upload_dir failed: ${result.error.message}`);
      return result.value;
    }
  }));
  ctx.tools.register(defineConversationTool({
    name: "sftp_download_dir",
    description: "Download a directory tree, creating local directories. Small files transfer in parallel, large files serially. Reports individual failures and continues.",
    parameters: {
      connection_id: { type: "string", description: SSH_TARGET_DESCRIPTION },
      remote_path: { type: "string", required: true, description: "Remote source directory. Relative to the current workspace directory when bound." },
      local_path: { type: "string", required: true, description: "Local destination directory (created when missing)." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          source: { type: "string", required: true },
          target: { type: "string", required: true },
          directories: { type: "number", required: true },
          files: { type: "number", required: true },
          bytes: { type: "number", required: true },
          failed: { type: "array", required: true, items: { type: "object", additionalProperties: false, properties: { path: { type: "string", required: true }, error: { type: "string", required: true } } } }
        }
      },
      render(args, value) {
        const head = `Downloaded ${value.files} files (${value.bytes} bytes, ${value.directories} directories) to ${value.target}`;
        if (!value.failed.length) return [{ type: "text", text: head }];
        const lines = value.failed.map((f) => `- ${f.path}: ${f.error}`);
        return [{ type: "text", text: `${head}
${value.failed.length} failures:
${lines.join("\n")}` }];
      }
    },
    async execute(args, exec) {
      const target2 = await resolveTarget(exec, args.connection_id, args.remote_path);
      const result = await service.sftpDownloadDir({
        connectionId: target2.connectionId,
        remotePath: target2.path,
        localPath: args.local_path,
        signal: exec?.signal
      });
      if (!result.ok) throw new Error(`sftp_download_dir failed: ${result.error.message}`);
      return result.value;
    }
  }));
}

// src/tools/tunnel.js
function registerTunnelTools(ctx, service) {
  ctx.tools.register(defineConversationTool({
    name: "tunnel_start",
    description: "Start SSH forwarding and return a tunnel_id. Local (default): bind_addr:bind_port on DSH to remote_host:remote_port from the server. Remote: server listens on remote_host:remote_port and forwards to target_host:target_port on DSH. Dynamic: local SOCKS5 on bind_addr:bind_port, with destinations reached from the server.",
    parameters: {
      connection_id: { type: "string", description: "SSH ID from ssh_connect. Default: active connection." },
      kind: { type: "string", enum: ["local", "remote", "dynamic"], description: "Forward direction: 'local' (default), 'remote', or 'dynamic' (SOCKS5 proxy)." },
      bind_addr: { type: "string", description: "Local bind address (local kind), defaults to 127.0.0.1." },
      bind_port: { type: "integer", description: "Local bind port (local kind); 0 picks a free port." },
      remote_host: { type: "string", description: "The remote host to reach (local kind) or to listen on (remote kind); not used by dynamic." },
      remote_port: { type: "integer", description: "The remote port to reach (local kind) or to listen on (remote kind); not used by dynamic." },
      target_host: { type: "string", description: "Local target host for remote kind, defaults to 127.0.0.1." },
      target_port: { type: "integer", description: "Local target port for remote kind (required when kind='remote')." }
    },
    output: {
      // The three kinds return different shapes: local/remote always carry the
      // remote endpoint they forward to, while dynamic carries none — a SOCKS5
      // proxy has no fixed destination, the client picks one per CONNECT.
      schema: {
        oneOf: [
          {
            type: "object",
            additionalProperties: false,
            properties: {
              tunnelId: { type: "string", required: true },
              kind: { type: "string", const: "dynamic", required: true },
              bindAddr: { type: "string", required: true },
              bindPort: { type: "number", required: true }
            }
          },
          {
            type: "object",
            additionalProperties: false,
            properties: {
              tunnelId: { type: "string", required: true },
              kind: { type: "string", const: "local", required: true },
              bindAddr: { type: "string", required: true },
              bindPort: { type: "number", required: true },
              remoteHost: { type: "string", required: true },
              remotePort: { type: "number", required: true }
            }
          },
          {
            type: "object",
            additionalProperties: false,
            properties: {
              tunnelId: { type: "string", required: true },
              kind: { type: "string", const: "remote", required: true },
              bindAddr: { type: "string", required: true },
              bindPort: { type: "number", required: true },
              remoteHost: { type: "string", required: true },
              remotePort: { type: "number", required: true },
              targetHost: { type: "string", required: true },
              targetPort: { type: "number", required: true }
            }
          }
        ]
      },
      render(args, value) {
        const text = value.kind === "dynamic" ? `SOCKS5 proxy started on ${value.bindAddr}:${value.bindPort} (id: ${value.tunnelId})` : value.kind === "local" ? `Tunnel started: ${value.bindAddr}:${value.bindPort} -> ${value.remoteHost}:${value.remotePort} (id: ${value.tunnelId})` : `Remote forward started: ${value.remoteHost}:${value.remotePort} -> ${value.bindAddr}:${value.bindPort} (id: ${value.tunnelId})`;
        return [{ type: "text", text }];
      }
    },
    async execute(args) {
      let result;
      if (args.kind === "dynamic") {
        result = await service.tunnelStartDynamic({ connectionId: args.connection_id, bindAddr: args.bind_addr, bindPort: args.bind_port });
      } else if (args.kind === "remote") {
        result = await service.tunnelStartRemote({ connectionId: args.connection_id, bindAddr: args.bind_addr, bindPort: args.bind_port, remoteHost: args.remote_host, remotePort: args.remote_port, targetHost: args.target_host ?? "127.0.0.1", targetPort: args.target_port });
      } else {
        if (args.remote_host === void 0 || args.remote_port === void 0) {
          throw new Error("tunnel_start failed: remote_host and remote_port are required for the local kind");
        }
        result = await service.tunnelStartLocal({ connectionId: args.connection_id, bindAddr: args.bind_addr, bindPort: args.bind_port, remoteHost: args.remote_host, remotePort: args.remote_port });
      }
      if (!result.ok) throw new Error(`tunnel_start failed: ${result.error.message}`);
      return result.value;
    }
  }));
  ctx.tools.register(defineConversationTool({
    name: "tunnel_list",
    description: "List active forwards on the active or specified SSH connection.",
    parameters: {
      connection_id: { type: "string", description: "SSH ID from ssh_connect. Default: active connection." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          tunnels: { type: "array", required: true, items: { type: "object", additionalProperties: false, properties: {
            tunnelId: { type: "string", required: true },
            kind: { type: "string", required: true },
            bindAddr: { type: "string", required: true },
            bindPort: { type: "number", required: true },
            remoteHost: { type: "string" },
            remotePort: { type: "number" },
            targetHost: { type: "string" },
            targetPort: { type: "number" },
            // Dynamic records report their live client count.
            connections: { type: "number" },
            active: { type: "boolean", required: true }
          } } }
        }
      },
      render(args, value) {
        if (!value.tunnels.length) return [{ type: "text", text: "(no active tunnels)" }];
        return [{ type: "text", text: value.tunnels.map((t2) => {
          if (t2.kind === "dynamic") {
            const active = typeof t2.connections === "number" && t2.connections > 0 ? `, ${t2.connections} active connection${t2.connections === 1 ? "" : "s"}` : "";
            return `dynamic(SOCKS5): ${t2.bindAddr}:${t2.bindPort}${active} (${t2.tunnelId})`;
          }
          return `${t2.kind}: ${t2.bindAddr}:${t2.bindPort} -> ${t2.remoteHost}:${t2.remotePort} (${t2.tunnelId})`;
        }).join("\n") }];
      }
    },
    async execute(args) {
      const result = await service.tunnelList({ connectionId: args.connection_id });
      if (!result.ok) throw new Error(`tunnel_list failed: ${result.error.message}`);
      return result.value;
    }
  }));
  ctx.tools.register(defineConversationTool({
    name: "tunnel_stop",
    description: "Stop a forward by tunnel_id from tunnel_list or tunnel_start.",
    parameters: {
      connection_id: { type: "string", description: "SSH ID from ssh_connect. Default: active connection." },
      tunnel_id: { type: "string", required: true, description: "The tunnel id returned by tunnel_start." }
    },
    output: {
      schema: { type: "object", additionalProperties: false, properties: { tunnelId: { type: "string", required: true }, stopped: { type: "boolean", required: true } } },
      render(args, value) {
        return [{ type: "text", text: `Stopped tunnel ${value.tunnelId}` }];
      }
    },
    async execute(args) {
      const result = await service.tunnelStop({ connectionId: args.connection_id, tunnelId: args.tunnel_id });
      if (!result.ok) throw new Error(`tunnel_stop failed: ${result.error.message}`);
      return result.value;
    }
  }));
}

// src/tools/batch.js
import { defineTool as defineTool2 } from "@deepseek-ai/dsh-tools";
function registerBatchTools(ctx, service) {
  ctx.tools.register(defineTool2({
    name: "ssh_batch",
    description: "Prepare one command for multiple saved servers. The operator selects targets and confirms in the right-side SSH panel. The tool returns the task without running it. Dangerous commands require operator confirmation.",
    parameters: {
      command: { type: "string", required: true, description: "The shell command to run on each selected server." },
      timeout_ms: { type: "integer", description: "Per-server timeout in milliseconds, defaults to 30000." }
    },
    output: {
      schema: { type: "object", additionalProperties: false, properties: {
        batchId: { type: "string", required: true },
        command: { type: "string", required: true },
        dangerous: { type: "boolean", required: true },
        reason: { oneOf: [{ type: "string" }, { type: "null" }], required: true }
      } },
      render(_args, value) {
        return [{ type: "text", text: value.dangerous ? t(`\u5DF2\u521B\u5EFA\u6279\u91CF\u4EFB\u52A1\uFF08\u5371\u9669\u547D\u4EE4\uFF0C\u7B49\u5F85\u64CD\u4F5C\u8005\u5728\u9762\u677F\u786E\u8BA4\uFF09\uFF1A${value.command}`) : t(`\u5DF2\u521B\u5EFA\u6279\u91CF\u4EFB\u52A1\uFF0C\u8BF7\u5728\u53F3\u4FA7 SSH \u9762\u677F\u52FE\u9009\u670D\u52A1\u5668\u540E\u6267\u884C\uFF1A${value.command}\uFF08\u4EFB\u52A1 ${value.batchId}\uFF09`) }];
      }
    },
    async execute(args) {
      const result = await service.batchPlan({ command: args.command, timeoutMs: args.timeout_ms });
      if (!result.ok) throw new Error(`ssh_batch failed: ${result.error.message}`);
      return { batchId: result.value.task.batchId, command: result.value.task.command, dangerous: result.value.task.dangerous, reason: result.value.task.reason };
    }
  }));
}

// src/tools/db.js
var DB_TOOL_TIMEOUT_MS = 186e4;
function registerDbTools(ctx, service, { onDemand = false } = {}) {
  const registryAdmission = onDemand && typeof ctx.tools.include === "function" && typeof ctx.tools.get === "function" && typeof ctx.on === "function";
  const stepAdmission = onDemand && !registryAdmission && typeof ctx.tools.resolve === "function" && typeof ctx.tools.executable === "function" && typeof ctx.tools.get === "function" && typeof ctx.on === "function";
  const conditional = registryAdmission || stepAdmission;
  const activated = /* @__PURE__ */ new WeakSet();
  const deferred = /* @__PURE__ */ new Map();
  const previouslyAdmitted = (agent) => activated.has(agent) || agent?.session?.requestHeader?.()?.tools?.some(({ name }) => deferred.has(name)) === true;
  if (conditional) {
    ctx.on("tools/result", ({ agent, name }, result) => {
      if (agent && !result.isError && (name === "db_connect" || name === "db_list_connections")) {
        activated.add(agent);
      }
    });
  }
  const admittedSteps = /* @__PURE__ */ new WeakMap();
  const when = (step) => {
    if (!admittedSteps.has(step)) {
      admittedSteps.set(step, previouslyAdmitted(step.agent) || ctx.tools.get("db_list_connections", step.agent) === void 0);
    }
    return admittedSteps.get(step);
  };
  const registerOperation = (options) => {
    const definition = defineConversationTool(options);
    if (conditional) deferred.set(definition.name, definition);
    if (registryAdmission) return;
    if (stepAdmission) return ctx.tools.register(definition, { when });
    return ctx.tools.register(definition);
  };
  ctx.tools.register(defineConversationTool({
    name: "db_connect",
    timeoutMs: DB_TOOL_TIMEOUT_MS,
    description: "Connect to a database and return its ID for later database tools. See via_ssh for loopback routing and ssl for TLS." + (conditional ? " On success, database operations become available next step." : ""),
    parameters: {
      type: { type: "string", enum: ["mysql", "postgresql", "opengauss", "sqlite", "clickhouse", "redis", "mongodb"], required: true, description: "Database type." },
      host: { type: "string", description: "Database host (required for every type except sqlite). When reached via SSH, this is the address as seen from the SSH server (127.0.0.1 if the DB runs on that server)." },
      port: { type: "integer", description: "Database port; defaults per type (3306 MySQL, 5432 PostgreSQL/openGauss, 8123 ClickHouse, 6379 Redis, 27017 MongoDB). Not used by sqlite." },
      database: { type: "string", description: "Database/schema name (MySQL/PostgreSQL/openGauss/ClickHouse, optional), the SQLite file path (required for sqlite), or numeric DB index (Redis)." },
      username: { type: "string", description: "Database username (not needed for Redis)." },
      password: { type: "string", description: "Database password." },
      ssl: { type: "string", enum: ["disabled", "preferred", "verify"], description: "'disabled' (default): plain TCP. 'preferred': TLS without certificate verification. 'verify': TLS with CA verification." },
      ssh_connection_id: { type: "string", description: "Tunnel via this SSH ID. Overrides via_ssh." },
      via_ssh: { type: "string", enum: ["auto", "yes", "no"], description: "Without an SSH ID: 'auto' (default) tunnels localhost/127.0.0.1 via the active server if connected; 'yes' requires that tunnel; 'no' connects directly." },
      query_timeout_ms: { type: "integer", description: "Statement deadline in ms: default 35000, range 1000\u20131800000. 0 disables it, subject to the tool-call limit." },
      name: { type: "string", description: "Optional display name." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          dbConnectionId: { type: "string", required: true },
          name: { type: "string", required: true },
          type: { type: "string", required: true }
        }
      },
      render(args, value) {
        return [{ type: "text", text: `Connected ${value.type} ${args.host}:${args.port} (id: ${value.dbConnectionId})` }];
      }
    },
    async execute(args, exec) {
      const routed = pickSshConnectionId({
        sshConnectionId: args.ssh_connection_id,
        viaSsh: args.via_ssh,
        host: args.host,
        resolveActive: () => service.resolveConnection(void 0)
      });
      if (routed.error) throw new Error(`db_connect failed: ${routed.error.message}`);
      if (routed.sshConnectionId && service.pinnedTarget?.()) {
        const selection = service.resolveConnection(routed.sshConnectionId);
        if (!selection.ok) throw new Error(`db_connect failed: ${selection.error.message}`);
      }
      const result = await service.dbConnect({
        type: args.type,
        host: args.host,
        port: args.port,
        database: args.database,
        username: args.username,
        password: args.password,
        ssl: args.ssl,
        sshConnectionId: routed.sshConnectionId,
        name: args.name,
        signal: exec?.signal,
        ...args.query_timeout_ms !== void 0 ? { queryTimeoutMs: args.query_timeout_ms } : {}
      });
      if (!result.ok) throw new Error(`db_connect failed: ${result.error.message}`);
      return result.value;
    }
  }));
  ctx.tools.register(defineConversationTool({
    name: "db_list_connections",
    timeoutMs: DB_TOOL_TIMEOUT_MS,
    description: "List open database connections with IDs, endpoints and accounts." + (conditional ? " Call this before using an existing connection, even with a known ID, to enable query, write, export and transaction tools next step." : ""),
    parameters: {},
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          connections: { type: "array", required: true, items: {
            type: "object",
            additionalProperties: false,
            properties: {
              dbConnectionId: { type: "string", required: true },
              name: { type: "string", required: true },
              type: { type: "string", required: true },
              host: { type: "string", required: true },
              port: { type: "integer", required: true },
              database: { oneOf: [{ type: "string" }, { type: "null" }], required: true },
              username: { oneOf: [{ type: "string" }, { type: "null" }], required: true },
              ssl: { type: "string", required: true },
              sshConnectionId: { oneOf: [{ type: "string" }, { type: "null" }], required: true },
              createdAt: { type: "string", required: true }
            }
          } }
        }
      },
      render(_args, value) {
        if (!value.connections.length) return [{ type: "text", text: "No database connection is currently open." }];
        const lines = value.connections.map((c) => {
          const endpoint = c.type === "sqlite" ? c.database ?? "(no file)" : `${c.host}:${c.port}`;
          const metadata = [
            c.type !== "sqlite" && c.database ? `db: ${c.database}` : null,
            c.username ? `user: ${c.username}` : null,
            c.ssl && c.ssl !== "disabled" ? `TLS: ${c.ssl}` : null,
            c.sshConnectionId ? "via SSH" : null,
            c.queryTimeoutMs !== void 0 ? `query timeout: ${c.queryTimeoutMs === 0 ? "none" : `${Math.round(c.queryTimeoutMs / 1e3)}s`}` : null
          ].filter(Boolean);
          return `- ${c.name} (${c.type}): ${endpoint}${metadata.length ? ` \xB7 ${metadata.join(" \xB7 ")}` : ""} (id: ${c.dbConnectionId})`;
        });
        return [{ type: "text", text: lines.join("\n") }];
      }
    },
    async execute(_args, exec) {
      const result = await service.dbListConnections({ signal: exec?.signal });
      if (!result.ok) throw new Error(`db_list_connections failed: ${result.error.message}`);
      return result.value;
    }
  }));
  registerOperation({
    name: "db_query",
    timeoutMs: DB_TOOL_TIMEOUT_MS,
    description: "Run read-only SQL on MySQL/PostgreSQL. Allows SELECT, SHOW, DESCRIBE, EXPLAIN and read-only WITH. Rejects writes, SELECT INTO, locking reads and modifying CTEs. Streams up to 200 rows. Use db_execute or db_tx_* for writes, db_run for Redis/MongoDB.",
    parameters: {
      db_connection_id: { type: "string", required: true, description: "A db_connection_id from db_connect." },
      sql: { type: "string", required: true, description: "SELECT statement. MySQL uses ? placeholders, PostgreSQL uses $1 placeholders." },
      params: { type: "array", description: "Placeholder values." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          columns: { type: "array", required: true, items: { type: "string" } },
          rows: { type: "array", required: true, items: { type: "object", additionalProperties: true } },
          rowCount: { type: "integer", required: true },
          truncated: { type: "boolean", required: true }
        }
      },
      render(args, value) {
        const header = value.columns.join("	");
        const body = value.rows.map((r) => value.columns.map((c) => r[c] ?? "").join("	")).join("\n");
        let text = header.length > 0 ? `${header}
${body}` : "(empty)";
        if (value.truncated) text += "\n[truncated to 200 rows]";
        return [{ type: "text", text }];
      }
    },
    async execute(args, exec) {
      const result = await service.dbQuery({ dbConnectionId: args.db_connection_id, sql: args.sql, params: args.params, signal: exec?.signal });
      if (!result.ok) throw new Error(`db_query failed: ${result.error.message}`);
      return result.value;
    }
  });
  registerOperation({
    name: "db_execute",
    timeoutMs: DB_TOOL_TIMEOUT_MS,
    description: "Write SQL on MySQL/PostgreSQL. DROP TABLE backs up and quarantines by rename. DROP DATABASE, TRUNCATE and SHUTDOWN are blocked after backup. Never retry or bypass those protections. Only the operator can finalize deletion in the database panel. Use db_run for Redis/MongoDB.",
    parameters: {
      db_connection_id: { type: "string", required: true },
      sql: { type: "string", required: true, description: "Write statement. MySQL uses ? placeholders, PostgreSQL uses $1 placeholders." },
      params: { type: "array", description: "Optional parameter values." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          affectedRows: { type: "integer", required: true },
          insertId: { oneOf: [{ type: "integer" }, { type: "string" }] },
          truncated: { type: "boolean", required: true },
          blocked: { type: "boolean" },
          reason: { type: "string" },
          sql: { type: "string" },
          quarantined: { type: "boolean" },
          renamedTo: { type: "string" },
          notice: { type: "string" },
          backup: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: false,
              properties: {
                target: { type: "string", required: true },
                path: { type: "string" },
                schemaPath: { type: "string" },
                bytes: { type: "integer" },
                truncated: { type: "boolean" },
                error: { type: "string" }
              }
            }
          }
        }
      },
      render(_args, value) {
        if (value.quarantined) {
          const lines = [t(`\u267B\uFE0F DROP \u5DF2\u8F6C\u6362\u4E3A\u9694\u79BB\u6539\u540D\uFF08\u6570\u636E\u672A\u5220\u9664\uFF0C\u53EF\u968F\u65F6\u6539\u56DE\uFF09\uFF1A${value.sql} \u2192 ${value.renamedTo}`)];
          if (Array.isArray(value.backup) && value.backup.length > 0) {
            lines.push(backupSummary(value.backup));
          }
          lines.push(value.notice ?? t("\u5F7B\u5E95\u5220\u9664\u8BF7\u7531\u64CD\u4F5C\u8005\u5728\u6570\u636E\u5E93\u9762\u677F\u6267\u884C\u3002"));
          return [{ type: "text", text: lines.join("\n") }];
        }
        if (value.blocked) {
          const backupNote = Array.isArray(value.backup) && value.backup.length > 0 ? `
${backupSummary(value.backup)}` : "";
          return [{ type: "text", text: t(`\u26A0\uFE0F \u5DF2\u62E6\u622A\uFF1A${value.reason ?? ""}
SQL \u672A\u6267\u884C\uFF0C\u8BF7\u5728\u6570\u636E\u5E93\u9762\u677F SQL \u7F16\u8F91\u5668\u7C98\u8D34\u6267\u884C\uFF1A
\`\`\`sql
${value.sql ?? ""}
\`\`\`${backupNote}
\u8BF7\u52FF\u91CD\u8BD5/\u7ED5\u884C\uFF0C\u7531\u4EBA\u5DE5\u6267\u884C\u3002`) }];
        }
        let text = `Affected ${value.affectedRows} row(s).`;
        if (value.insertId !== void 0) text += ` Insert id: ${value.insertId}.`;
        return [{ type: "text", text }];
      }
    },
    async execute(args, exec) {
      const result = await service.dbExecute({ dbConnectionId: args.db_connection_id, sql: args.sql, params: args.params, signal: exec?.signal, origin: "agent" });
      if (!result.ok) {
        if (result.error.code === "unsafe-sql") {
          const hasBackup = Array.isArray(result.error.backup) && result.error.backup.length > 0;
          return {
            affectedRows: 0,
            truncated: false,
            blocked: true,
            reason: result.error.message,
            sql: args.sql,
            ...hasBackup ? { backup: result.error.backup } : {}
          };
        }
        throw new Error(`db_execute failed: ${result.error.message}`);
      }
      return result.value;
    }
  });
  registerOperation({
    name: "db_list_tables",
    timeoutMs: DB_TOOL_TIMEOUT_MS,
    description: "List tables in the current MySQL/PostgreSQL schema. For MongoDB collection counts use db_run with countDocuments.",
    parameters: {
      db_connection_id: { type: "string", required: true }
    },
    output: {
      schema: { type: "object", additionalProperties: false, properties: { tables: { type: "array", required: true, items: { type: "string" } } } },
      render(_args, value) {
        return [{ type: "text", text: value.tables.length ? value.tables.join("\n") : "(no tables)" }];
      }
    },
    async execute(args, exec) {
      const result = await service.dbListTables({ dbConnectionId: args.db_connection_id, signal: exec?.signal });
      if (!result.ok) throw new Error(`db_list_tables failed: ${result.error.message}`);
      return result.value;
    }
  });
  registerOperation({
    name: "db_describe_table",
    timeoutMs: DB_TOOL_TIMEOUT_MS,
    description: "Describe a MySQL/PostgreSQL table: columns, indexes, foreign keys, estimated rows/size and MySQL CREATE TABLE DDL.",
    parameters: {
      db_connection_id: { type: "string", required: true },
      table: { type: "string", required: true, description: "Table name." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          table: { type: "string", required: true },
          columns: { type: "array", required: true, items: {
            type: "object",
            additionalProperties: false,
            properties: {
              name: { type: "string", required: true },
              type: { type: "string", required: true },
              nullable: { type: "boolean", required: true },
              key: { type: "string" },
              default: { oneOf: [{ type: "string" }, { type: "null" }, { type: "number" }] },
              extra: { oneOf: [{ type: "string" }, { type: "null" }] }
            }
          } },
          indexes: { type: "array", required: true, items: {
            type: "object",
            additionalProperties: false,
            properties: {
              name: { type: "string", required: true },
              unique: { type: "boolean", required: true },
              columns: { type: "array", required: true, items: { type: "string" } },
              definition: { oneOf: [{ type: "string" }, { type: "null" }], required: true }
            }
          } },
          foreignKeys: { type: "array", required: true, items: {
            type: "object",
            additionalProperties: false,
            properties: {
              name: { type: "string", required: true },
              column: { type: "string", required: true },
              foreignTable: { type: "string", required: true },
              foreignColumn: { type: "string", required: true }
            }
          } },
          ddl: { oneOf: [{ type: "string" }, { type: "null" }], required: true },
          stats: {
            oneOf: [
              { type: "object", additionalProperties: false, properties: {
                estimatedRows: { oneOf: [{ type: "integer" }, { type: "null" }], required: true },
                dataBytes: { oneOf: [{ type: "integer" }, { type: "null" }], required: true },
                indexBytes: { oneOf: [{ type: "integer" }, { type: "null" }], required: true }
              } },
              { type: "null" }
            ],
            required: true
          }
        }
      },
      render(args, value) {
        const lines = [`${args.table}:`];
        lines.push(value.columns.map((c) => `${c.name}	${c.type}	${c.nullable ? "NULL" : "NOT NULL"}${c.default !== void 0 && c.default !== null ? `	DEFAULT ${c.default}` : ""}`).join("\n"));
        if (value.indexes?.length) {
          lines.push("", "indexes:");
          for (const idx of value.indexes) {
            const cols = idx.columns?.length ? ` (${idx.columns.join(", ")})` : "";
            const def = idx.definition ? ` \u2014 ${idx.definition}` : "";
            lines.push(`  ${idx.name}${idx.unique ? " UNIQUE" : ""}${cols}${def}`);
          }
        }
        if (value.foreignKeys?.length) {
          lines.push("", "foreign keys:");
          for (const fk of value.foreignKeys) lines.push(`  ${fk.column} \u2192 ${fk.foreignTable}.${fk.foreignColumn} (${fk.name})`);
        }
        if (value.stats) {
          const bits = [];
          if (value.stats.estimatedRows != null) bits.push(`~${value.stats.estimatedRows} rows`);
          if (value.stats.dataBytes != null) bits.push(`data ${(value.stats.dataBytes / 1048576).toFixed(2)}MB`);
          if (value.stats.indexBytes != null) bits.push(`index ${(value.stats.indexBytes / 1048576).toFixed(2)}MB`);
          if (bits.length) lines.push("", `stats: ${bits.join(", ")}`);
        }
        if (value.ddl) lines.push("", "DDL:", value.ddl);
        return [{ type: "text", text: lines.join("\n") }];
      }
    },
    async execute(args, exec) {
      const result = await service.dbDescribeTable({ dbConnectionId: args.db_connection_id, table: args.table, signal: exec?.signal });
      if (!result.ok) throw new Error(`db_describe_table failed: ${result.error.message}`);
      return result.value;
    }
  });
  registerOperation({
    name: "db_preview",
    timeoutMs: DB_TOOL_TIMEOUT_MS,
    description: "Sample MySQL/PostgreSQL table rows with pagination. Returns columns, rows and a planner row-count estimate.",
    parameters: {
      db_connection_id: { type: "string", required: true },
      table: { type: "string", required: true, description: "Table name, optionally schema-qualified (e.g. public.users)." },
      limit: { type: "integer", description: "Rows per page, 1-200, default 50." },
      offset: { type: "integer", description: "Rows to skip, default 0 (use for pagination)." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          table: { type: "string", required: true },
          columns: { type: "array", required: true, items: { type: "string" } },
          rows: { type: "array", required: true, items: { type: "object", additionalProperties: true } },
          rowCount: { type: "integer", required: true },
          truncated: { type: "boolean", required: true },
          limit: { type: "integer", required: true },
          offset: { type: "integer", required: true },
          estimatedTotal: { oneOf: [{ type: "integer" }, { type: "null" }], required: true }
        }
      },
      render(_args, value) {
        const header = value.columns.join("	");
        const body = value.rows.map((r) => value.columns.map((c) => r[c] ?? "").join("	")).join("\n");
        const range = value.rowCount > 0 ? `${value.offset + 1}-${value.offset + value.rowCount}` : "0";
        const est = value.estimatedTotal != null ? ` (estimate ~${value.estimatedTotal})` : "";
        let text = `${value.table} rows ${range}${est}:
${header.length > 0 ? `${header}
${body}` : "(empty)"}`;
        if (value.truncated) text += "\n[truncated to 200 rows]";
        return [{ type: "text", text }];
      }
    },
    async execute(args, exec) {
      const result = await service.dbPreview({ dbConnectionId: args.db_connection_id, table: args.table, limit: args.limit, offset: args.offset, signal: exec?.signal });
      if (!result.ok) throw new Error(`db_preview failed: ${result.error.message}`);
      return result.value;
    }
  });
  registerOperation({
    name: "db_explain",
    timeoutMs: DB_TOOL_TIMEOUT_MS,
    description: "Get a MySQL/PostgreSQL JSON execution plan for SELECT/WITH. Applies the db_query read-only gate.",
    parameters: {
      db_connection_id: { type: "string", required: true },
      sql: { type: "string", required: true, description: "SELECT or WITH ... SELECT statement to explain." },
      params: { type: "array", description: "Placeholder values." }
    },
    output: {
      schema: { type: "object", additionalProperties: false, properties: { plan: { type: "json", required: true } } },
      render(_args, value) {
        return [{ type: "text", text: JSON.stringify(value.plan, null, 2) }];
      }
    },
    async execute(args, exec) {
      const result = await service.dbExplain({ dbConnectionId: args.db_connection_id, sql: args.sql, params: args.params, signal: exec?.signal });
      if (!result.ok) throw new Error(`db_explain failed: ${result.error.message}`);
      return result.value;
    }
  });
  registerOperation({
    name: "db_export",
    timeoutMs: DB_TOOL_TIMEOUT_MS,
    description: "Export read-only SELECT/WITH rows to CSV or JSON. Over SSH, writes a remote file retrievable by SFTP. Direct connections return small results inline.",
    parameters: {
      db_connection_id: { type: "string", required: true },
      sql: { type: "string", required: true, description: "SELECT or WITH ... SELECT statement whose rows are exported." },
      format: { type: "string", enum: ["csv", "json"], description: "Export format; defaults to csv." },
      delimiter: { type: "string", enum: ["comma", "tab", "semicolon", "pipe"], description: "CSV field delimiter; defaults to comma." },
      header: { type: "boolean", description: "Include a header row in CSV output; defaults to true." },
      path: { type: "string", description: "Remote path to write to when the connection runs through SSH; defaults to /tmp/dsh-export-<connection>-<timestamp>.<ext>." },
      max_rows: { type: "integer", description: "Row cap for the export; defaults to 50000, maximum 200000." },
      params: { type: "array", description: "Placeholder values." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          format: { type: "string", required: true },
          columns: { type: "array", required: true, items: { type: "string" } },
          rows: { type: "integer", required: true },
          bytes: { type: "integer", required: true },
          truncated: { type: "boolean", required: true },
          path: { oneOf: [{ type: "string" }, { type: "null" }], required: true },
          content: { type: "string" }
        }
      },
      render(_args, value) {
        const where = value.path !== null ? `written to ${value.path} (pull it with the SFTP tools)` : "returned inline";
        const more = value.truncated ? " [truncated at the row cap]" : "";
        return [{ type: "text", text: `db_export ${value.format}: ${value.rows} row(s), ${value.bytes} bytes ${where}${more}` }];
      }
    },
    async execute(args, exec) {
      const result = await service.dbExport({
        dbConnectionId: args.db_connection_id,
        sql: args.sql,
        format: args.format,
        delimiter: args.delimiter,
        header: args.header,
        path: args.path,
        maxRows: args.max_rows,
        params: args.params,
        signal: exec?.signal
      });
      if (!result.ok) throw new Error(`db_export failed: ${result.error.message}`);
      return result.value;
    }
  });
  registerOperation({
    name: "db_tx_begin",
    timeoutMs: DB_TOOL_TIMEOUT_MS,
    description: "Start a dedicated MySQL/PostgreSQL transaction. Write and verify with db_tx_execute, then commit or roll back. Rolls back after 5 minutes idle.",
    parameters: {
      db_connection_id: { type: "string", required: true }
    },
    output: {
      schema: { type: "object", additionalProperties: false, properties: { txId: { type: "string", required: true }, dbConnectionId: { type: "string", required: true } } },
      render(_args, value) {
        return [{ type: "text", text: `Transaction ${value.txId} started on ${value.dbConnectionId}. Run db_tx_execute next; finish with db_tx_commit or db_tx_rollback.` }];
      }
    },
    async execute(args, exec) {
      const result = await service.dbTxBegin({ dbConnectionId: args.db_connection_id, signal: exec?.signal });
      if (!result.ok) throw new Error(`db_tx_begin failed: ${result.error.message}`);
      return result.value;
    }
  });
  registerOperation({
    name: "db_tx_execute",
    timeoutMs: DB_TOOL_TIMEOUT_MS,
    description: "Run one statement in an open transaction. Verify changes with SELECT before committing. Blocks DROP, TRUNCATE and SHUTDOWN.",
    parameters: {
      tx_id: { type: "string", required: true },
      sql: { type: "string", required: true },
      params: { type: "array", description: "Placeholder values." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          affectedRows: { type: "integer", required: true },
          rowCount: { type: "integer", required: true },
          truncated: { type: "boolean", required: true },
          rows: { type: "array", required: true, items: { type: "object", additionalProperties: true } },
          insertId: { oneOf: [{ type: "integer" }, { type: "string" }] }
        }
      },
      render(_args, value) {
        if (value.rowCount > 0) {
          const columns = value.rows[0] ? Object.keys(value.rows[0]) : [];
          const body = value.rows.map((r) => columns.map((c) => r[c] ?? "").join("	")).join("\n");
          const header = columns.length > 0 ? `${columns.join("	")}
${body}` : "(empty)";
          const suffix = value.truncated ? "\n[truncated to 200 rows]" : "";
          return [{ type: "text", text: `${header}${suffix}` }];
        }
        let text = `Affected ${value.affectedRows} row(s).`;
        if (value.insertId !== void 0) text += ` Insert id: ${value.insertId}.`;
        return [{ type: "text", text }];
      }
    },
    async execute(args, exec) {
      const result = await service.dbTxExecute({ txId: args.tx_id, sql: args.sql, params: args.params, signal: exec?.signal });
      if (!result.ok) throw new Error(`db_tx_execute failed: ${result.error.message}`);
      return result.value;
    }
  });
  registerOperation({
    name: "db_tx_commit",
    timeoutMs: DB_TOOL_TIMEOUT_MS,
    description: "Commit an open transaction only after verifying changes with db_tx_execute.",
    parameters: { tx_id: { type: "string", required: true } },
    output: {
      schema: { type: "object", additionalProperties: false, properties: { txId: { type: "string", required: true }, finished: { type: "boolean", required: true }, committed: { type: "boolean", required: true } } },
      render(_args, value) {
        return [{ type: "text", text: `Transaction ${value.txId} committed.` }];
      }
    },
    async execute(args, exec) {
      const result = await service.dbTxCommit({ txId: args.tx_id, signal: exec?.signal });
      if (!result.ok) throw new Error(`db_tx_commit failed: ${result.error.message}`);
      return result.value;
    }
  });
  registerOperation({
    name: "db_tx_rollback",
    timeoutMs: DB_TOOL_TIMEOUT_MS,
    description: "Roll back an open transaction and undo its changes.",
    parameters: { tx_id: { type: "string", required: true } },
    output: {
      schema: { type: "object", additionalProperties: false, properties: { txId: { type: "string", required: true }, finished: { type: "boolean", required: true }, rolledBack: { type: "boolean", required: true } } },
      render(_args, value) {
        return [{ type: "text", text: `Transaction ${value.txId} rolled back.` }];
      }
    },
    async execute(args, exec) {
      const result = await service.dbTxRollback({ txId: args.tx_id, signal: exec?.signal });
      if (!result.ok) throw new Error(`db_tx_rollback failed: ${result.error.message}`);
      return result.value;
    }
  });
  registerOperation({
    name: "db_run",
    timeoutMs: DB_TOOL_TIMEOUT_MS,
    description: "Run Redis commands ({command,args}) or MongoDB collection operations ({collection,operation,filter,document,update,options}). For SQL use db_query or db_execute.",
    parameters: {
      db_connection_id: { type: "string", required: true },
      command: { type: "string", description: "Redis command name (e.g. GET, SET, KEYS, HGETALL)." },
      args: { type: "array", description: "Redis command arguments (as strings)." },
      collection: { type: "string", description: "MongoDB collection name." },
      operation: { type: "string", enum: ["find", "findOne", "insertOne", "updateOne", "deleteOne", "countDocuments"], description: "MongoDB operation." },
      filter: { type: "object", additionalProperties: true, description: "MongoDB query filter (for find/findOne/updateOne/deleteOne/countDocuments)." },
      document: { type: "object", additionalProperties: true, description: "MongoDB document to insert (insertOne)." },
      update: { type: "object", additionalProperties: true, description: "MongoDB update spec (updateOne)." },
      options: { type: "object", additionalProperties: true, description: "MongoDB update options (updateOne)." }
    },
    output: {
      schema: { type: "object", additionalProperties: false, properties: { result: { type: "json" } } },
      render(_args, value) {
        const text = typeof value.result === "string" ? value.result : JSON.stringify(value.result, null, 2);
        return [{ type: "text", text }];
      }
    },
    async execute(args, exec) {
      const result = await service.dbRun({
        dbConnectionId: args.db_connection_id,
        command: args.command,
        args: args.args,
        collection: args.collection,
        operation: args.operation,
        filter: args.filter,
        document: args.document,
        update: args.update,
        options: args.options,
        signal: exec?.signal
      });
      if (!result.ok) throw new Error(`db_run failed: ${result.error.message}`);
      return result.value;
    }
  });
  registerOperation({
    name: "db_disconnect",
    timeoutMs: DB_TOOL_TIMEOUT_MS,
    description: "Close an open database connection when finished.",
    parameters: {
      db_connection_id: { type: "string", required: true }
    },
    output: {
      schema: { type: "object", additionalProperties: false, properties: { dbConnectionId: { type: "string", required: true }, disconnected: { type: "boolean", required: true } } },
      render(args) {
        return [{ type: "text", text: `Disconnected ${args.db_connection_id}` }];
      }
    },
    async execute(args, exec) {
      const result = await service.dbDisconnect({ dbConnectionId: args.db_connection_id, signal: exec?.signal });
      if (!result.ok) throw new Error(`db_disconnect failed: ${result.error.message}`);
      return result.value;
    }
  });
  if (registryAdmission) {
    const agents = /* @__PURE__ */ new Set();
    const bypass = /* @__PURE__ */ new WeakSet();
    const refresh = (agent) => {
      try {
        if (ctx.tools.get("db_list_connections", agent)) bypass.delete(agent);
        else bypass.add(agent);
      } catch (error) {
        if (error?.code !== "TOOL_REGISTRY_UNAVAILABLE") throw error;
      }
    };
    const track = ({ agent }) => {
      agents.add(agent);
      refresh(agent);
    };
    ctx.on("agent/created", track);
    ctx.on("agent/status", track);
    ctx.on("agent/disposed", ({ agent }) => {
      agents.delete(agent);
    });
    ctx.on("tools/change", () => {
      for (const agent of agents) refresh(agent);
    });
    const admitted = (scope) => scope === void 0 || bypass.has(scope) || previouslyAdmitted(scope);
    ctx.tools.include({
      get: (name, scope) => admitted(scope) ? deferred.get(name) : void 0,
      getAll: (scope) => admitted(scope) ? [...deferred.values()] : []
    });
  }
}

// src/tools/session-log.js
import { defineTool as defineTool3 } from "@deepseek-ai/dsh-tools";

// src/terminal-text.js
var CSI = /\u001b\[([0-?]*)([ -/]*)([@-~])/y;
var OSC = /\u001b\][^\u0007\u001b]*(?:\u0007|\u001b\\)?/y;
var SHORT_ESCAPE = /\u001b[@-Z\\-_]|\u001b\([0-9A-Za-z]/y;
var LineBuffer = class {
  constructor() {
    this.lines = [];
    this.chars = [];
    this.cursor = 0;
  }
  /** Write text at the cursor, appending and overwriting like a terminal row. */
  write(text) {
    for (const char of Array.from(text)) {
      if (this.cursor >= this.chars.length) {
        while (this.chars.length < this.cursor) this.chars.push(" ");
        this.chars.push(char);
      } else {
        this.chars[this.cursor] = char;
      }
      this.cursor += 1;
    }
  }
  carriageReturn() {
    this.cursor = 0;
  }
  backspace() {
    this.cursor = Math.max(0, this.cursor - 1);
  }
  tab() {
    const next = (Math.floor(this.cursor / 8) + 1) * 8;
    this.write(" ".repeat(next - this.cursor));
  }
  /** CSI n K — 0 (or absent): cursor→end, 1: start→cursor, 2: whole line. */
  eraseInLine(mode) {
    if (mode === 2) {
      this.chars = [];
      this.cursor = 0;
    } else if (mode === 1) {
      this.chars = this.chars.map((char, index) => index < this.cursor ? " " : char);
    } else {
      this.chars.length = Math.min(this.chars.length, this.cursor);
    }
  }
  /** CSI n G — park the cursor at column n (1-based). */
  column(n) {
    this.cursor = Math.max(0, (Number(n) || 1) - 1);
  }
  newline() {
    this.lines.push(this.chars.join("").replace(/\s+$/, ""));
    this.chars = [];
    this.cursor = 0;
  }
  finish() {
    if (this.chars.length > 0 || this.cursor > 0) this.newline();
    return this.lines.join("\n");
  }
};
function toReadableText(raw) {
  const buffer = new LineBuffer();
  const input = String(raw ?? "");
  let index = 0;
  while (index < input.length) {
    if (input[index] === "\x1B") {
      const rest = input.slice(index);
      OSC.lastIndex = 0;
      const osc = OSC.exec(rest);
      if (osc !== null && osc.index === 0) {
        index += osc[0].length;
        continue;
      }
      CSI.lastIndex = 0;
      const csi = CSI.exec(rest);
      if (csi !== null && csi.index === 0) {
        const first = Number.parseInt(String(csi[1] ?? "").replace(/^[?>!]/, ""), 10);
        const final = csi[3];
        if (final === "K") buffer.eraseInLine(Number.isFinite(first) ? first : 0);
        else if (final === "G") buffer.column(Number.isFinite(first) ? first : 1);
        index += csi[0].length;
        continue;
      }
      SHORT_ESCAPE.lastIndex = 0;
      const short = SHORT_ESCAPE.exec(rest);
      if (short !== null && short.index === 0) {
        index += short[0].length;
        continue;
      }
      index += 1;
      continue;
    }
    const char = input[index];
    if (char === "\n") {
      buffer.newline();
      index += 1;
      continue;
    }
    if (char === "\r") {
      buffer.carriageReturn();
      index += 1;
      continue;
    }
    if (char === "\b") {
      buffer.backspace();
      index += 1;
      continue;
    }
    if (char === "	") {
      buffer.tab();
      index += 1;
      continue;
    }
    const code = char.codePointAt(0);
    if (code < 32 || code === 127) {
      index += 1;
      continue;
    }
    let end = index;
    while (end < input.length) {
      const next = input[end];
      if (next === "\n" || next === "\r" || next === "\b" || next === "	" || next === "\x1B") break;
      const nextCode = next.codePointAt(0);
      if (nextCode < 32 || nextCode === 127) break;
      end += 1;
    }
    buffer.write(input.slice(index, end));
    index = end;
  }
  return buffer.finish();
}

// src/tools/session-log.js
var MAX_READ_BYTES = 48 * 1024;
var MAX_MODEL_LOG_BYTES = 8 * 1024 * 1024;
async function modelLogView(service, sessionId) {
  const result = await service.sessionLogSnapshot(sessionId, MAX_MODEL_LOG_BYTES);
  if (!result.ok) throw new Error(`ssh_session_log_read failed: ${result.error.message}`);
  return Buffer.from(redactForModel(toReadableText(result.value.toString("utf8"))).text, "utf8");
}
function registerSessionLogTools(ctx, service) {
  ctx.tools.register(defineTool3({
    name: "ssh_session_log_list",
    description: "List recorded SSH sessions with IDs, host, user, times, size and truncation metadata.",
    parameters: { limit: { type: "integer", description: "How many of the newest sessions to return; defaults to 20." } },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          enabled: { type: "boolean", required: true },
          logs: { type: "array", required: true, items: { type: "object", additionalProperties: true } }
        }
      },
      render(_args, value) {
        if (!value.enabled) return [{ type: "text", text: t("\u4F1A\u8BDD\u5F55\u5236\u5DF2\u5173\u95ED\uFF08config.sessionLogEnabled = false\uFF09\u3002") }];
        if (value.logs.length === 0) return [{ type: "text", text: t("\u8FD8\u6CA1\u6709\u5DF2\u5F55\u5236\u7684\u4F1A\u8BDD\u3002") }];
        const lines = value.logs.map((log) => {
          const state = log.endedAt === null ? "recording" : `ended${log.exitCode === null ? "" : ` (exit ${log.exitCode})`}`;
          const where = [log.name, log.host].filter(Boolean).join(" @ ") || "unknown host";
          return `${log.sessionId}  ${log.startedAt}  ${where}  ${Math.round((log.bytes ?? 0) / 1024)}KB${log.truncated ? " [truncated]" : ""}  ${state}`;
        });
        return [{ type: "text", text: lines.join("\n") }];
      }
    },
    async execute(args) {
      const result = await service.sessionLogList();
      if (!result.ok) throw new Error(`ssh_session_log_list failed: ${result.error.message}`);
      const limit = Math.min(Math.max(Number(args.limit) || 20, 1), 100);
      return { enabled: result.value.enabled, logs: result.value.logs.slice(0, limit) };
    }
  }));
  ctx.tools.register(defineTool3({
    name: "ssh_session_log_search",
    description: "Search a redacted SSH session log by case-insensitive substring. Pass returned offsets to ssh_session_log_read for context.",
    parameters: {
      session_id: { type: "string", required: true, description: "A session id from ssh_session_log_list." },
      query: { type: "string", required: true, description: "Text to look for (case-insensitive)." },
      max_hits: { type: "integer", description: "Stop after this many hits; defaults to 50." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          hits: { type: "array", required: true, items: { type: "object", additionalProperties: true } },
          scannedBytes: { type: "number", required: true },
          stoppedEarly: { type: "boolean", required: true }
        }
      },
      render(_args, value) {
        if (value.hits.length === 0) return [{ type: "text", text: t("\u6CA1\u6709\u5339\u914D\u884C\u3002") }];
        const lines = value.hits.map((hit) => `@${hit.offset}  ${hit.line}`);
        return [{ type: "text", text: lines.join("\n") + (value.stoppedEarly ? t("\n[\u5230\u8FBE\u547D\u4E2D\u4E0A\u9650\uFF0C\u5DF2\u505C\u6B62]") : "") }];
      }
    },
    async execute(args) {
      const data = await modelLogView(service, args.session_id);
      const query = String(args.query ?? "").toLowerCase();
      const maxHits = Math.min(Math.max(Number(args.max_hits) || 50, 1), 200);
      const hits = [];
      let offset = 0;
      let stoppedEarly = false;
      if (query) for (const line of data.toString("utf8").split("\n")) {
        if (line.toLowerCase().includes(query)) {
          hits.push({ offset, line: line.slice(0, 500) });
          if (hits.length >= maxHits) {
            stoppedEarly = true;
            break;
          }
        }
        offset += Buffer.byteLength(line, "utf8") + 1;
      }
      return { hits, scannedBytes: data.length, stoppedEarly };
    }
  }));
  ctx.tools.register(defineTool3({
    name: "ssh_session_log_read",
    description: "Read a bounded range of a redacted SSH session log. Continue at nextOffset.",
    parameters: {
      session_id: { type: "string", required: true },
      offset: { type: "integer", description: "Byte offset to start at; defaults to 0 (or use an offset from a search hit)." },
      max_bytes: { type: "integer", description: `Bytes to return; defaults to 24576, capped at ${MAX_READ_BYTES}.` }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          data: { type: "string", required: true },
          startOffset: { type: "number", required: true },
          nextOffset: { type: "number", required: true },
          eof: { type: "boolean", required: true },
          size: { type: "number", required: true }
        }
      },
      render(_args, value) {
        const tail = value.eof ? "" : t(`
[\u5DF2\u5230 offset ${value.nextOffset} / ${value.size}\uFF0C\u7EE7\u7EED\u8BFB\u53D6\u8BF7\u7528\u8BE5 offset]`);
        return [{ type: "text", text: value.data + tail }];
      }
    },
    async execute(args) {
      const data = await modelLogView(service, args.session_id);
      let startOffset = Math.max(0, Math.min(Number(args.offset) || 0, data.length));
      while (startOffset < data.length && (data[startOffset] & 192) === 128) startOffset += 1;
      const length = Math.min(Math.max(Number(args.max_bytes) || 24576, 1024), MAX_READ_BYTES);
      let nextOffset = Math.min(data.length, startOffset + length);
      while (nextOffset < data.length && nextOffset > startOffset && (data[nextOffset] & 192) === 128) nextOffset -= 1;
      return { data: data.subarray(startOffset, nextOffset).toString("utf8"), startOffset, nextOffset, eof: nextOffset === data.length, size: data.length };
    }
  }));
  if (typeof ctx.on === "function") ctx.on("tools/pre-execute", (execution, next) => {
    if (execution?.name !== "ssh_session_log_read" && execution?.name !== "ssh_session_log_search") {
      return typeof next === "function" ? next() : void 0;
    }
    return { kind: "ask", reason: "Agent requests recorded SSH session content, which may contain sensitive output." };
  });
}

// src/index.js
var MAX_BUFFER_BYTES = 2 * 1024 * 1024;
var STREAM_ATTACH_TAIL_BYTES = 512 * 1024;
var MAX_COMMAND_OUTPUT_BYTES = 64 * 1024;
var MAX_CAPTURE_BYTES = 128 * 1024;
var READ_TIMEOUT_MS = 300;
var MAX_SESSIONS = 64;
var OPERATOR_APPROVAL_TTL_MS = 5 * 60 * 1e3;
var SFTP_DIR_FILE_IDLE_TIMEOUT_MS = 60 * 1e3;
var KEEPALIVE_INTERVAL_MS = 2e4;
var KEEPALIVE_COUNT_MAX = 3;
var CONNECT_RETRIES = 3;
var LEGACY_VRP_ALGORITHMS = Object.freeze({
  kex: { append: ["diffie-hellman-group14-sha1"] }
});
function isKexMismatchError(error) {
  const message = String(error?.message ?? error ?? "");
  return /no matching key exchange|no matching kex|key exchange algorithm/i.test(message);
}
var { Client } = ssh2;
var RECONNECT_BASE_DELAY_MS = 1e3;
var RECONNECT_MAX_DELAY_MS = 3e4;
var RECONNECT_WAIT_MS = 3e4;
var STREAM_HEARTBEAT_MS = 15e3;
var STREAM_ROUTE_PREFIX = "/ssh-ops/stream";
var DOWNLOAD_REMOTE_HASH_TIMEOUT_MS = 5 * 6e4;
var STREAM_HIGH_WATER_MARK = 256 * 1024;
var STREAM_IDLE_TIMEOUT_MS = 3e4;
var BATCH_MAX_CONCURRENCY = 4;
var MAX_FILE_READ_BYTES = 4 * 1024 * 1024;
var MAX_EXIT_TOMBSTONES = 64;
var DEFAULT_DB_ROWS = 200;
var HARD_MAX_DB_ROWS = 5e3;
function parseDbRows(raw = process.env.DSH_SSH_OPS_MAX_DB_ROWS) {
  if (raw === void 0) return DEFAULT_DB_ROWS;
  if (!/^[1-9][0-9]*$/.test(raw)) throw new Error("DSH_SSH_OPS_MAX_DB_ROWS must be a positive integer <= 5000");
  const value = Number(raw);
  if (!Number.isSafeInteger(value) || value > HARD_MAX_DB_ROWS) throw new Error("DSH_SSH_OPS_MAX_DB_ROWS must be a positive integer <= 5000");
  return value;
}
function parseDbToolRegistration(raw = process.env.DSH_SSH_OPS_REGISTER_DB_TOOLS) {
  if (raw === void 0 || raw === "1" || raw?.toLowerCase() === "true") return true;
  if (raw === "0" || raw?.toLowerCase() === "false") return false;
  throw new Error("DSH_SSH_OPS_REGISTER_DB_TOOLS must be 0, 1, true, or false");
}
var profileRecordSchema = external_exports.object({
  name: external_exports.string(),
  host: external_exports.string(),
  port: external_exports.number().int(),
  username: external_exports.string(),
  authKind: external_exports.enum(["password", "key"]),
  groupId: external_exports.string().uuid().nullable(),
  // Host-key TOFU mode persisted per saved server; optional so records saved
  // before this feature existed still load (treated as the accept-new default).
  hostKeyMode: external_exports.string().optional(),
  agentForward: external_exports.boolean().optional(),
  requireMfa: external_exports.boolean().optional(),
  downloadRemoteHash: external_exports.boolean().optional(),
  // Optional shared credential and jump chain.  Both are optional so the
  // domain can read every pre-0.3.3 resource without migration.
  credentialId: external_exports.string().uuid().nullable().optional(),
  // Optional so already-saved resources load without a storage migration.
  // Nullable because profileSave persists `null` for "no project directory"
  // (the request schema accepts an explicit null to clear the entry) and DSH
  // re-validates every stored record when it reopens the domain at boot.
  // This is metadata only; it never contains credentials or shell syntax.
  defaultProjectPath: external_exports.string().nullable().optional(),
  // Optional so pre-0.3.x resources load without a migration. Unlike
  // defaultProjectPath this IS shell syntax: it replaces the login shell of
  // terminal sessions (exec + pty) and runs with the resource's own authority,
  // so it is operator-authored config, never agent-writable mid-session.
  loginCommand: external_exports.string().nullable().optional(),
  // Resource-level execution policy tier; null/absent follows the global
  // setting. Only the tier lives here — the custom tier's released-category
  // set is one operator-maintained global list.
  execPolicy: external_exports.string().nullable().optional(),
  proxyJump: external_exports.array(external_exports.union([external_exports.object({ profileId: external_exports.string().uuid() }), external_exports.object({
    host: external_exports.string(),
    port: external_exports.number().int(),
    username: external_exports.string(),
    authKind: external_exports.enum(["credential", "password", "key"]).optional(),
    credentialId: external_exports.string().uuid().optional(),
    hostKeyMode: external_exports.string().optional()
  })])).optional(),
  createdAt: external_exports.string(),
  updatedAt: external_exports.string()
});
var credentialRecordSchema = external_exports.object({
  name: external_exports.string(),
  authKind: external_exports.enum(["password", "key"]),
  createdAt: external_exports.string(),
  updatedAt: external_exports.string()
});
var groupRecordSchema = external_exports.object({
  name: external_exports.string(),
  createdAt: external_exports.string(),
  updatedAt: external_exports.string()
});
var profileDomainSpec = defineDomain2({
  name: "ssh_ops_profiles",
  version: 1,
  tables: {
    profiles: domainTable2(profileRecordSchema),
    groups: domainTable2(groupRecordSchema)
  }
});
var credentialDomainSpec = defineDomain2({
  name: "ssh_ops_credentials",
  version: 1,
  tables: { credentials: domainTable2(credentialRecordSchema) }
});
var dbProfileRecordSchema = external_exports.object({
  name: external_exports.string(),
  type: external_exports.enum(["mysql", "postgresql", "opengauss", "sqlite", "clickhouse", "redis", "mongodb"]),
  // SQLite records carry their file path in `database` and leave these empty.
  host: external_exports.string(),
  port: external_exports.number().int(),
  database: external_exports.string().nullable(),
  username: external_exports.string().nullable(),
  ssl: external_exports.string(),
  sshProfileId: external_exports.string().uuid().nullable(),
  // Connect-time statement deadline (0 = unlimited; null/absent = default).
  // Optional so records written by older builds keep loading.
  queryTimeoutMs: external_exports.number().int().nullable().optional(),
  createdAt: external_exports.string(),
  updatedAt: external_exports.string()
});
var dbProfileDomainSpec = defineDomain2({
  name: "db_ops_profiles",
  version: 1,
  tables: {
    profiles: domainTable2(dbProfileRecordSchema)
  }
});
var knownHostRecordSchema = external_exports.object({
  host: external_exports.string(),
  port: external_exports.number().int(),
  algorithm: external_exports.string(),
  fingerprint: external_exports.string(),
  firstSeenAt: external_exports.string(),
  lastSeenAt: external_exports.string()
});
var knownHostDomainSpec = defineDomain2({
  name: "ssh_ops_known_hosts",
  version: 1,
  tables: {
    known_hosts: domainTable2(knownHostRecordSchema)
  }
});
var settingsRecordSchema = external_exports.object({
  agentAutoConnect: external_exports.boolean().optional(),
  features: featureSettingsSchema.optional(),
  conversationTargets: external_exports.record(external_exports.string().min(1).max(256), external_exports.string().min(1)).optional(),
  // Interface language chosen by the operator ("zh" | "en"). Absent means
  // "never chosen explicitly", so the settings page adopts whatever DSH
  // Settings → Language is showing and writes that back.
  language: external_exports.enum(["zh", "en"]).optional(),
  // When false, the host language is never followed or written back: the
  // stored `language` value is authoritative. Absent means "true" so first
  // installs behave exactly as before this flag existed.
  autoApplySystemLanguage: external_exports.boolean().optional(),
  // Global default execution policy (standard | custom | allowAll) and, for
  // the custom tier, the released deny-list category keys. Optional so records
  // written by older builds keep loading; invalid values fall back to the
  // standard tier at read time, never widen it.
  execPolicy: external_exports.string().optional(),
  execPolicyAllow: external_exports.array(external_exports.string()).optional(),
  execPolicyExact: external_exports.array(external_exports.string()).optional(),
  // Username the panel prefills into its new-server form; auto-remembered
  // from the last profileSave (issue #36). Empty/absent falls back to "root".
  defaultUsername: external_exports.string().max(128).optional(),
  updatedAt: external_exports.string().optional()
});
var settingsDomainSpec = defineDomain2({
  name: "ssh_ops_settings",
  version: 1,
  tables: {
    settings: domainTable2(settingsRecordSchema)
  }
});
var SETTINGS_ROW_ID = "main";
function normalizeDefaultUsername(value) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed.slice(0, 128);
}
function loadSettingsRecord(record = {}) {
  return {
    agentAutoConnect: record.agentAutoConnect === true,
    language: record.language === "zh" || record.language === "en" ? record.language : null,
    autoApplySystemLanguage: record.autoApplySystemLanguage !== false,
    // normalizePolicy hardens the tier (unknown values land on standard) and
    // normalizeAllowList hardens the checklist (unknown keys dropped). The two
    // are read independently on purpose: a record whose tier is not "custom"
    // still carries the operator's ticks, so switching tiers back and forth
    // never empties the checklist.
    execPolicy: normalizePolicy({ mode: record.execPolicy }).mode,
    execPolicyAllow: normalizeAllowList(record.execPolicyAllow),
    execPolicyExact: normalizeExactRules(record.execPolicyExact),
    defaultUsername: normalizeDefaultUsername(record.defaultUsername)
  };
}
function profileCredentialRefs(profileId) {
  const stem = profileId.replaceAll("-", "").toUpperCase();
  return {
    password: `DSH_SSH_OPS_${stem}_PASSWORD`,
    privateKey: `DSH_SSH_OPS_${stem}_PRIVATE_KEY`,
    passphrase: `DSH_SSH_OPS_${stem}_PASSPHRASE`
  };
}
function sharedCredentialRefs(credentialId) {
  const stem = credentialId.replaceAll("-", "").toUpperCase();
  return {
    password: `DSH_SSH_OPS_SHARED_${stem}_PASSWORD`,
    privateKey: `DSH_SSH_OPS_SHARED_${stem}_PRIVATE_KEY`,
    passphrase: `DSH_SSH_OPS_SHARED_${stem}_PASSPHRASE`
  };
}
function assembleAuth(authKind, primaryValue, { secondaryValue, passphraseValue, secondaryPassphraseValue } = {}) {
  const primary = authKind === "password" ? { kind: "password", password: primaryValue } : { kind: "key", privateKey: primaryValue, ...passphraseValue === void 0 ? {} : { passphrase: passphraseValue } };
  if (secondaryValue === void 0) return primary;
  const secondary = authKind === "password" ? { kind: "key", privateKey: secondaryValue, ...secondaryPassphraseValue === void 0 ? {} : { passphrase: secondaryPassphraseValue } } : { kind: "password", password: secondaryValue };
  return { ...primary, secondary };
}
function profileJumpPasswordRef(profileId, index) {
  return `DSH_SSH_OPS_${profileId.replaceAll("-", "").toUpperCase()}_JUMP_${index}_PASSWORD`;
}
function profileJumpPrivateKeyRef(profileId, index) {
  return `DSH_SSH_OPS_${profileId.replaceAll("-", "").toUpperCase()}_JUMP_${index}_PRIVATE_KEY`;
}
function profileJumpPassphraseRef(profileId, index) {
  return `DSH_SSH_OPS_${profileId.replaceAll("-", "").toUpperCase()}_JUMP_${index}_PASSPHRASE`;
}
function dbProfileCredentialRefs(dbProfileId) {
  const stem = dbProfileId.replaceAll("-", "").toUpperCase();
  return { password: `DSH_DB_OPS_${stem}_PASSWORD` };
}
function decodeData(data) {
  return Buffer.from(data, "base64").toString("utf8");
}
function encodeData(text) {
  return Buffer.from(text, "utf8").toString("base64");
}
function appendCapped(current, next, maxBytes) {
  const existing = Buffer.byteLength(current, "utf8");
  const incoming = Buffer.from(next, "utf8");
  if (existing >= maxBytes) return { text: current, truncated: incoming.length > 0 };
  const remaining = maxBytes - existing;
  if (incoming.length <= remaining) return { text: current + next, truncated: false };
  return { text: current + incoming.subarray(0, remaining).toString("utf8"), truncated: true };
}
function tailCapped(text, maxBytes) {
  const bytes = Buffer.from(text, "utf8");
  return bytes.length <= maxBytes ? text : bytes.subarray(bytes.length - maxBytes).toString("utf8");
}
function promptFromTerminalData(text) {
  const visible = String(text).replace(/\x1b\][^\x07]*(?:\x07|\x1b\\)/g, "").replace(/\x1b\[[0-?]*[ -/]*[@-~]/g, "");
  const match = visible.match(/(?:^|[\r\n])([^\r\n]*[#$] )$/);
  return match?.[1] ?? null;
}
function normalizeTerminalEol(text) {
  return String(text ?? "").replace(/\r\n|\r|\n/g, "\r\n");
}
var SshOpsService = class extends TypertRemoteService {
  /** Host-owned profiles and secrets never cross the agent tool boundary. */
  static inject = ["tools", "storageDomain", "credentials"];
  /** connectionId -> live connection record */
  connections = /* @__PURE__ */ new Map();
  /** sessionId -> live PTY shell session record */
  sessions = /* @__PURE__ */ new Map();
  /** sessionId -> tombstoned exit records for late reads */
  exitedSessions = /* @__PURE__ */ new Map();
  /**
   * callId -> operator approval voucher for one agent-originated dangerous
   * command. The tools/pre-execute gate asks through the host's approval
   * channel and records the grant here; the tool body consumes it exactly
   * once (and only for the same connection/command) to proceed past the
   * inner safety gate. TTL-bounded so an aborted execution cannot leak a
   * live grant. This replaced the 0.3.x confirmation-card queue: the ask
   * suspends the tool call itself, so nothing waits in a panel-side queue
   * anymore.
   */
  operatorApprovals = /* @__PURE__ */ new Map();
  /** batchId -> operator-selected batch exec task awaiting selection/execution. */
  batchTasks = /* @__PURE__ */ new Map();
  transferTasks = new TransferTasks({ journalPath: joinPath(homedir2(), ".dsh", "ssh-ops-transfer-journal.json") });
  /** The connection currently represented by the right-side terminal panel. */
  activeConnectionId = null;
  /**
   * Agent auto-connect switch (issue #25): when true the agent may connect
   * saved SSH resources itself (ssh_connect_profile, and ssh_list shows the
   * saved resources). Persisted in ssh_ops_settings; default OFF.
   */
  agentAutoConnect = false;
  /**
   * Global default execution policy ("standard" | "custom" | "allowAll") and
   * the custom tier's released deny-list category keys. Persisted in
   * ssh_ops_settings; the default keeps the historical behavior where every
   * destructive pattern is held for the operator. Resource records may
   * override the tier per server; a session switch (execPolicySet) overrides
   * both in memory for one connection and never persists.
   */
  execPolicy = "standard";
  execPolicyAllow = [];
  execPolicyExact = [];
  /**
   * Last username the operator saved a server with; the panel prefills its
   * new-server form with it (issue #36 feedback — no manual knob). Persisted
   * in ssh_ops_settings on every profileSave; null falls back to "root".
   */
  defaultUsername = null;
  /**
   * Interface language last resolved from DSH's own Settings → Language by
   * the browser half ("zh" | "en"), or null before the first write-back.
   * There is no manual language switch: the plugin always follows the host,
   * and this stored value lets the host half (agent-visible messages) speak
   * the same language from the first message built after boot.
   */
  language = null;
  /**
   * Whether the plugin follows DSH's own Settings → Language ("true", the
   * default) or is pinned to the stored `language` value ("false", operator
   * edit of ssh_ops_settings.json). When false the host language is neither
   * followed nor written back by the browser half.
   */
  autoApplySystemLanguage = true;
  profileTable = null;
  groupTable = null;
  credentialTable = null;
  /** known_hosts table (host:port → fingerprint record); null until [Service.init]. */
  knownHostTable = null;
  /** KnownHosts adapter over `knownHostTable`; null until [Service.init]. */
  knownHosts = null;
  /** Operator settings table; null until [Service.init]. */
  settingsTable = null;
  /** Remote-workspace bindings table and its adapter; null until [Service.init]. */
  remoteWorkspaceTable = null;
  remoteWorkspaces = null;
  constructor(ctx, config = {}) {
    super(ctx, "sshOps");
    this.config = {
      defaultReadTimeoutMs: READ_TIMEOUT_MS,
      maxBufferBytes: MAX_BUFFER_BYTES,
      maxCommandOutputBytes: MAX_COMMAND_OUTPUT_BYTES,
      maxCaptureBytes: MAX_CAPTURE_BYTES,
      streamHeartbeatMs: STREAM_HEARTBEAT_MS,
      streamAttachTailBytes: STREAM_ATTACH_TAIL_BYTES,
      streamChunkBytes: STREAM_CHUNK_BYTES,
      registerDbAgentTools: parseDbToolRegistration(),
      dbToolsOnDemand: !/^(0|false)$/i.test(process.env.DSH_SSH_OPS_DB_TOOLS_ON_DEMAND ?? ""),
      maxDbRows: parseDbRows(),
      // Session recording is on by default; the directory defaults to
      // ~/.dsh/ssh-ops-logs and is resolved lazily on first use.
      sessionLogEnabled: true,
      sessionLogDir: void 0,
      ...config
    };
    ctx.effect(() => () => {
      for (const task of this.transferTasks.entries.values()) task.controller.abort(new Error("Plugin unloaded"));
      this.transferTasks.close();
      for (const conn of this.connections.values()) {
        conn.closing = true;
        if (conn.reconnectTimer !== null) clearTimeout(conn.reconnectTimer);
        this.closeConnectionTunnels(conn);
        try {
          conn.client?.end();
        } catch {
        }
        for (const hop of conn.hops ?? []) {
          try {
            hop.end();
          } catch {
          }
        }
      }
      this.connections.clear();
      this.sessions.clear();
      this.exitedSessions.clear();
      for (const voucher of this.operatorApprovals.values()) {
        if (voucher.timer !== void 0) clearTimeout(voucher.timer);
      }
      this.operatorApprovals.clear();
      this.activeConnectionId = null;
      try {
        this.dbOps?.closeAll().catch(() => {
        });
      } catch {
      }
    }, "ssh-ops: cleanup");
    this.dbOps = new DbOpsManager(this, this.config.maxDbRows);
    ctx.inject(["connection", "webServer"], (hostCtx) => {
      hostCtx.effect(() => hostCtx.webServer.register({
        kind: "prefix",
        path: STREAM_ROUTE_PREFIX,
        auth: "required",
        handler: (req, res, peer) => {
          this.handleStreamRoute(req, res, hostCtx.connection, peer);
        }
      }), "ssh-ops: streaming file routes");
    });
  }
  async [Service.init]() {
    const domain = await this.ctx.storageDomain.open(profileDomainSpec);
    this.profileTable = domain.table("profiles");
    this.groupTable = domain.table("groups");
    this.ctx.effect(() => () => domain.close(), "ssh-ops: profile domain close");
    const credentialDomain = await this.ctx.storageDomain.open(credentialDomainSpec);
    this.credentialTable = credentialDomain.table("credentials");
    this.ctx.effect(() => () => credentialDomain.close(), "ssh-ops: credential domain close");
    const dbDomain = await this.ctx.storageDomain.open(dbProfileDomainSpec);
    this.dbProfileTable = dbDomain.table("profiles");
    this.ctx.effect(() => () => dbDomain.close(), "ssh-ops: db profile domain close");
    const knownHostDomain = await this.ctx.storageDomain.open(knownHostDomainSpec);
    this.knownHostTable = knownHostDomain.table("known_hosts");
    this.knownHosts = new KnownHosts(this.knownHostTable);
    this.ctx.effect(() => () => knownHostDomain.close(), "ssh-ops: known-host domain close");
    const settingsDomain = await this.ctx.storageDomain.open(settingsDomainSpec);
    this.settingsTable = settingsDomain.table("settings");
    this.ctx.effect(() => () => settingsDomain.close(), "ssh-ops: settings domain close");
    try {
      const settingsRecord = this.settingsTable.get(SETTINGS_ROW_ID) ?? {};
      const loaded = loadSettingsRecord(settingsRecord);
      this.agentAutoConnect = loaded.agentAutoConnect;
      this.featureSettings = settingsRecord.features;
      this.execPolicy = loaded.execPolicy;
      this.execPolicyAllow = loaded.execPolicyAllow;
      this.execPolicyExact = loaded.execPolicyExact;
      this.defaultUsername = loaded.defaultUsername;
      this.language = loaded.language;
      this.autoApplySystemLanguage = loaded.autoApplySystemLanguage;
      if (settingsRecord.autoApplySystemLanguage === void 0) {
        await this.settingsTable.put(SETTINGS_ROW_ID, {
          ...settingsRecord,
          autoApplySystemLanguage: true,
          updatedAt: (/* @__PURE__ */ new Date()).toISOString()
        });
      }
      if (this.language !== null) setLanguage(this.language);
    } catch {
    }
    const workspaceDomain = await this.ctx.storageDomain.open(remoteWorkspaceDomainSpec);
    this.remoteWorkspaceTable = workspaceDomain.table("workspaces");
    this.remoteWorkspaces = new RemoteWorkspaceStore(this.remoteWorkspaceTable);
    this.ctx.effect(() => () => workspaceDomain.close(), "ssh-ops: remote workspace domain close");
    this.registerTools(this.ctx);
    this.ctx.inject(["systemPrompt"], (promptCtx) => {
      promptCtx.effect(() => promptCtx.systemPrompt.context({
        name: "ssh-ops:remote-workspace",
        order: promptCtx.systemPrompt.getContextOrder("WORKING_DIRECTORY") + 1,
        required: false,
        interpolate: false,
        text: (context) => {
          try {
            return this.remoteWorkspacePromptFor(context?.agent?.session);
          } catch {
            return "";
          }
        }
      }), "ssh-ops: remote workspace prompt");
    });
  }
  // ── Remote workspaces (issue #38) ──────────────────────────────────────────
  /**
   * The binding that governs one host directory, deepest workspace wins.
   * @param {string|undefined} directory - canonical host path.
   * @returns {{record: object, relative: string}|undefined} binding, if any.
   */
  remoteBindingFor(directory) {
    if (this.remoteWorkspaces === null || typeof directory !== "string") return void 0;
    try {
      return this.remoteWorkspaces.findForPath(directory);
    } catch {
      return void 0;
    }
  }
  /**
   * The committed working directory of one Agent Session. New hosts expose the
   * live projection through `workingDirectory`; older supported hosts only
   * carry the original directory in `session.header.cwd`. Prefer the projection
   * and fall back to the header so a remote workspace never becomes a silent
   * no-op on DSH 0.2.0 or a profile that omits the optional service.
   * @param {object|undefined} session - Agent Session.
   * @returns {string|undefined} absolute host directory.
   */
  sessionDirectory(session) {
    if (session === void 0 || session === null) return void 0;
    const directories = this.ctx.get("workingDirectory");
    if (typeof directories?.get === "function") {
      try {
        const current = directories.get(session);
        if (typeof current === "string" && current !== "") return current;
      } catch {
      }
    }
    return typeof session.header?.cwd === "string" && session.header.cwd !== "" ? session.header.cwd : void 0;
  }
  /**
   * The committed working directory of the Agent that issued a tool call.
   * Reading a projection (when available) keeps this a pure lookup.
   * @param {object|undefined} exec - tool execution context.
   * @returns {string|undefined} absolute host directory.
   */
  sessionDirectoryOf(exec) {
    return this.sessionDirectory(exec?.agent?.session);
  }
  /**
   * Resolve the nearest existing SFTP path through `realpath`, appending any
   * missing suffix. This closes the symbolic-link escape left by lexical
   * containment: `/root/link/new-file` is checked against the real target of
   * `link`, not the visible spelling under the bound root.
   * @param {object} sftp - raw ssh2 SFTP subsystem.
   * @param {string} target - absolute POSIX path.
   * @returns {Promise<string>} canonical absolute path with the missing suffix.
   */
  async canonicalRemotePath(sftp, target) {
    const suffix = [];
    let candidate = target;
    for (; ; ) {
      try {
        const resolved = await this.sftpCall(sftp, (cb) => sftp.realpath(candidate, cb));
        return posix2.join(resolved, ...suffix.reverse());
      } catch (error) {
        if (suffix.length === 0) {
          const attrs = await this.sftpCall(sftp, (cb) => sftp.lstat(target, cb)).catch(() => void 0);
          if (attrs !== void 0 && (attrs.mode & 61440) === 40960) {
            throw new RemoteWorkspacePathError(
              `refusing to operate through an unresolved symbolic link: ${JSON.stringify(target)}`,
              REMOTE_WORKSPACE_OUTSIDE
            );
          }
        }
        const parent = posix2.dirname(candidate);
        if (parent === candidate) throw error;
        suffix.push(posix2.basename(candidate));
        candidate = parent;
      }
    }
  }
  /**
   * Verify that the path's real target stays under the binding's real root.
   * The operation still uses the operator-visible spelling; this check only
   * decides whether that spelling is safe to follow.
   * @param {object} connection - live SSH connection record.
   * @param {string} root - bound remote root.
   * @param {string} target - resolved remote path.
   * @returns {Promise<void>} rejects on symlink escape or verification failure.
   */
  async assertRemoteWorkspaceTarget(connection, root, target) {
    const sftp = await this.requireSftp(connection);
    if (!sftp.ok) {
      throw new RemoteWorkspacePathError(
        `remote workspace path could not be verified: ${sftp.error.message}`,
        REMOTE_WORKSPACE_OFFLINE
      );
    }
    let canonicalRoot;
    let canonicalTarget;
    try {
      canonicalRoot = await this.canonicalRemotePath(sftp.sftp, root);
      canonicalTarget = await this.canonicalRemotePath(sftp.sftp, target);
    } catch (error) {
      if (error instanceof RemoteWorkspacePathError) throw error;
      throw new RemoteWorkspacePathError(
        `remote workspace path could not be verified: ${error.message}`,
        REMOTE_WORKSPACE_OFFLINE
      );
    }
    if (!isRemotePathInside(canonicalRoot, canonicalTarget)) {
      throw new RemoteWorkspacePathError(
        `path resolves outside the remote workspace root ${JSON.stringify(root)} through a symbolic link: ${JSON.stringify(target)}`,
        REMOTE_WORKSPACE_OUTSIDE
      );
    }
  }
  /**
   * Resolve one SFTP tool request for the calling session. Unbound sessions
   * keep the historical behaviour (absolute path, current/omitted connection).
   * A bound session resolves relative paths under its remote root, defaults to
   * the bound server, refuses escapes, and never silently talks to another
   * server than the one the binding names. A session that sits in a
   * subdirectory of the workspace maps that subdirectory under the remote
   * root, so `.` means the same place on both sides.
   * @param {{connectionId?: string, path: string}} request - tool arguments.
   * @param {object|undefined} exec - tool execution context.
   * @returns {Promise<{connectionId: string|undefined, path: string, bound: boolean}>} resolved target.
   * @throws {RemoteWorkspacePathError} on an escape or an offline binding.
   */
  async resolveRemoteToolPath(request, exec) {
    const pinned = this.pinnedTarget(toolConversationId(exec));
    if (pinned !== void 0) {
      const selected = this.resolveConnection(request.connectionId, toolConversationId(exec));
      if (!selected.ok) throw new RemoteWorkspacePathError(selected.error.message, REMOTE_WORKSPACE_OFFLINE);
      request = { ...request, connectionId: selected.connectionId };
    }
    const sessionDirectory = this.sessionDirectoryOf(exec);
    const binding = this.remoteBindingFor(sessionDirectory);
    if (binding === void 0) return { connectionId: request.connectionId, path: request.path, bound: false };
    const record = binding.record;
    const subdirectory = binding.relative === void 0 ? workspaceRelativePart(record.workspacePath, sessionDirectory) : binding.relative;
    const base = subdirectory === null || subdirectory === "" ? record.remotePath : `${record.remotePath}/${subdirectory}`;
    let resolvedPath;
    try {
      resolvedPath = resolveRemotePath(base, request.path, record.remotePath);
    } catch (error) {
      throw new RemoteWorkspacePathError(error.message, REMOTE_WORKSPACE_OUTSIDE);
    }
    let connection;
    if (request.connectionId === void 0) {
      connection = await this.requireRemoteWorkspaceConnection(record);
    } else {
      const selected = this.connections.get(request.connectionId);
      const reusable = selected === void 0 ? null : findReusableProfileConnection([selected], record.profileId, { reuseExisting: true });
      if (reusable === null) {
        throw new RemoteWorkspacePathError(
          `this workspace is bound to ${record.remotePath} on another server; omit connection_id or pass a live connection to its saved SSH resource`,
          REMOTE_WORKSPACE_OFFLINE
        );
      }
      connection = await this.revealRemoteWorkspaceConnection(reusable, {
        reused: true,
        previousActiveConnectionId: this.activeConnectionId
      });
    }
    await this.assertRemoteWorkspaceTarget(connection, record.remotePath, resolvedPath);
    return { connectionId: connection.id ?? connection.connectionId, path: resolvedPath, bound: true, workspaceRoot: record.remotePath };
  }
  /**
   * Make a workspace connection visibly usable in the right-side panel. A
   * healthy transport without a live PTY is not enough: the operator must see
   * the server the agent is reading or writing.
   * @param {object} connection - live connection record.
   * @param {{reused: boolean, previousActiveConnectionId: string|null}} state - rollback context.
   * @returns {Promise<object>} the same connection after its terminal is open.
   */
  async revealRemoteWorkspaceConnection(connection, state) {
    const connectionId = connection.id ?? connection.connectionId;
    let openedSessionId = null;
    const liveSession = [...connection.sessions].some((sessionId) => {
      const session = this.sessions.get(sessionId);
      return session !== void 0 && session.exited === null && session.stream !== null;
    });
    const rollback = async (error) => {
      if (!state.reused) await this.disconnect({ connectionId }).catch(() => {
      });
      else if (openedSessionId !== null) await this.closeSession({ sessionId: openedSessionId }).catch(() => {
      });
      this.activeConnectionId = state.previousActiveConnectionId;
      throw new RemoteWorkspacePathError(error.message, REMOTE_WORKSPACE_OFFLINE);
    };
    if (!liveSession) {
      const opened = await this.openSession({ connectionId, openedBy: "agent" });
      if (!opened.ok) return rollback(opened.error);
      openedSessionId = opened.value.sessionId;
    }
    const selected = await this.selectConnection({ connectionId });
    if (!selected.ok) return rollback(selected.error);
    connection.agentRevealId = randomUUID5();
    return connection;
  }
  /**
   * The live connection a binding works through: reuse one that is already up,
   * otherwise honor the binding's auto-connect flag — still inside the
   * operator-wide agentAutoConnect switch, exactly like ssh_connect_profile.
   * Either way the server becomes visible in the right-side panel, so the
   * operator can always see whose files the agent is editing.
   * @param {object} record - binding record.
   * @returns {Promise<object>} live connection record.
   * @throws {RemoteWorkspacePathError} when it cannot be brought up.
   */
  async requireRemoteWorkspaceConnection(record) {
    const previousActiveConnectionId = this.activeConnectionId;
    const reusable = findReusableProfileConnection([...this.connections.values()], record.profileId, { reuseExisting: true });
    if (reusable !== null) {
      return this.revealRemoteWorkspaceConnection(reusable, { reused: true, previousActiveConnectionId });
    }
    const profile = this.requireProfileTable().get(record.profileId);
    if (profile === void 0) {
      throw new RemoteWorkspacePathError(`the SSH resource bound to this workspace no longer exists`, REMOTE_WORKSPACE_OFFLINE);
    }
    if (record.autoConnect !== true) {
      throw new RemoteWorkspacePathError(`remote workspace is offline: connect ${JSON.stringify(profile.name)} in the SSH panel, or enable auto-connect for this workspace`, REMOTE_WORKSPACE_OFFLINE);
    }
    if (!this.agentAutoConnect) {
      throw new RemoteWorkspacePathError(t(AUTO_CONNECT_DISABLED_MESSAGE), REMOTE_WORKSPACE_OFFLINE);
    }
    const knownConnectionIds = new Set(this.connections.keys());
    const connected = await this.profileConnect({ profileId: record.profileId, reuseExisting: true });
    if (!connected.ok) {
      throw new RemoteWorkspacePathError(`remote workspace is offline: ${connected.error.message}`, REMOTE_WORKSPACE_OFFLINE);
    }
    const connection = this.connections.get(connected.value.connectionId);
    if (connection === void 0) {
      throw new RemoteWorkspacePathError("remote workspace connection disappeared while connecting", REMOTE_WORKSPACE_OFFLINE);
    }
    return this.revealRemoteWorkspaceConnection(connection, {
      reused: knownConnectionIds.has(connection.connectionId),
      previousActiveConnectionId
    });
  }
  /**
   * The prompt paragraph for one Session, empty unless its directory is bound.
   * @param {object|undefined} session - Session whose prompt is assembled.
   * @returns {string} declaration of the remote root and the tools that reach it.
   */
  remoteWorkspacePromptFor(session) {
    if (session === void 0 || session === null || this.remoteWorkspaces === null) return "";
    const directory = this.sessionDirectory(session);
    const binding = this.remoteBindingFor(directory);
    if (binding === void 0) return "";
    const profile = this.requireProfileTable().get(binding.record.profileId);
    if (profile === void 0) return "";
    return remoteWorkspacePromptText({
      workspacePath: binding.record.workspacePath,
      remotePath: binding.record.remotePath,
      resourceName: profile.name,
      username: profile.username,
      host: profile.host,
      port: profile.port,
      relative: binding.relative
    });
  }
  /**
   * Bindings the operator may edit, plus the workspace and resource choices to
   * bind them to. Workspace candidates come from DSH's own registry, so the
   * browser never guesses a canonical path.
   */
  async remoteWorkspaceList() {
    if (this.remoteWorkspaces === null) return { ok: false, error: fail("storage-not-ready", "remote workspace storage is not ready") };
    try {
      const connectedProfileIds = new Set([...this.connections.values()].map((connection) => connection.profileId).filter(Boolean));
      const bindings = [];
      for (const record of this.remoteWorkspaces.list()) {
        const profile = this.requireProfileTable().get(record.profileId);
        bindings.push({
          workspacePath: record.workspacePath,
          remotePath: record.remotePath,
          profileId: record.profileId,
          profileName: profile?.name ?? "",
          host: profile?.host ?? "",
          port: profile?.port ?? 22,
          username: profile?.username ?? "",
          autoConnect: record.autoConnect === true,
          connected: connectedProfileIds.has(record.profileId),
          ...profile === void 0 ? { missingResource: true } : {}
        });
      }
      const registry = this.ctx.get("workspaceRegistry");
      const workspaces = (registry?.list?.() ?? []).map((workspace) => ({
        path: workspace.path,
        title: workspace.title ?? workspace.path
      }));
      return { ok: true, value: { bindings, workspaces } };
    } catch (error) {
      return { ok: false, error: fail("remote-workspace-list-failed", error.message) };
    }
  }
  /**
   * Create or replace one binding. The workspace path must be one DSH itself
   * registered (a typo would otherwise bind a directory no session ever uses)
   * and the resource must still exist.
   */
  async remoteWorkspaceSave(request) {
    if (this.remoteWorkspaces === null) return { ok: false, error: fail("storage-not-ready", "remote workspace storage is not ready") };
    try {
      const profile = this.requireProfileTable().get(request.profileId);
      if (profile === void 0) return { ok: false, error: fail("no-profile", `SSH resource "${request.profileId}" does not exist`) };
      const registry = this.ctx.get("workspaceRegistry");
      const known = new Set((registry?.list?.() ?? []).map((workspace) => workspace.path));
      if (known.size > 0 && !known.has(request.workspacePath)) {
        return { ok: false, error: fail("no-workspace", `workspace "${request.workspacePath}" is not registered in DSH`) };
      }
      let remotePath;
      try {
        remotePath = normalizeRemoteRoot(request.remotePath);
      } catch (error) {
        return { ok: false, error: fail(REMOTE_WORKSPACE_OUTSIDE, error.message) };
      }
      const record = await this.remoteWorkspaces.save({
        workspacePath: request.workspacePath,
        profileId: request.profileId,
        remotePath,
        autoConnect: request.autoConnect === true
      });
      return { ok: true, value: { binding: {
        workspacePath: record.workspacePath,
        remotePath: record.remotePath,
        profileId: record.profileId,
        profileName: profile.name,
        host: profile.host,
        port: profile.port,
        username: profile.username,
        autoConnect: record.autoConnect === true,
        connected: [...this.connections.values()].some((connection) => connection.profileId === record.profileId)
      } } };
    } catch (error) {
      return { ok: false, error: fail("remote-workspace-save-failed", error.message) };
    }
  }
  /** Unbind one workspace. Unknown paths are an idempotent no-op. */
  async remoteWorkspaceDelete(request) {
    if (this.remoteWorkspaces === null) return { ok: false, error: fail("storage-not-ready", "remote workspace storage is not ready") };
    try {
      const removed = await this.remoteWorkspaces.remove(request.workspacePath);
      return { ok: true, value: { removed } };
    } catch (error) {
      return { ok: false, error: fail("remote-workspace-delete-failed", error.message) };
    }
  }
  // ── Remote methods ─────────────────────────────────────────────────────────
  async list(request = {}) {
    const connections = [];
    for (const [connectionId, c] of this.connections) {
      const connection = {
        connectionId,
        host: c.host,
        port: c.port,
        username: c.username,
        connected: !c.dead && !c.closing,
        sessions: [...c.sessions]
      };
      if (c.name !== void 0) connection.name = c.name;
      if ([...c.sessions].some((sessionId) => this.sessions?.get(sessionId)?.openedBy === "agent")) connection.agentSession = true;
      if (c.agentRevealId !== void 0) connection.agentRevealId = c.agentRevealId;
      connections.push(connection);
    }
    const pinnedConnectionId = this.pinnedTarget(request.conversationId);
    const value = { connections, activeConnectionId: pinnedConnectionId ?? this.activeConnectionId };
    if (pinnedConnectionId !== void 0) value.pinnedConnectionId = pinnedConnectionId;
    if (request.includeSidebarPreference === true) {
      value.autoRevealSidebar = this.featureSettings?.autoRevealSidebar !== false;
    }
    if (this.agentAutoConnect) {
      try {
        value.resources = this.savedResourceSummaries();
      } catch {
      }
    }
    return { ok: true, value };
  }
  /**
   * Saved SSH resources as the agent may see them: coordinates only. The
   * caller gates on `agentAutoConnect`; a storage failure must not take
   * `list()` down, so callers wrap this in try/catch.
   */
  savedResourceSummaries() {
    const connectedProfileIds = new Set(
      [...this.connections.values()].map((connection) => connection.profileId).filter(Boolean)
    );
    return [...this.requireProfileTable().entries()].map(([profileId, record]) => ({
      profileId,
      name: record.name,
      host: record.host,
      port: record.port,
      username: record.username,
      connected: connectedProfileIds.has(profileId)
    })).sort((left, right) => left.name.localeCompare(right.name, "zh-Hans-CN"));
  }
  /** Saved resource names for error guidance; failures degrade to an empty list. */
  savedResourceNameList() {
    if (!this.agentAutoConnect) return [];
    try {
      return [...this.requireProfileTable().values()].map((record) => record.name).sort((left, right) => left.localeCompare(right, "zh-Hans-CN"));
    } catch {
      return [];
    }
  }
  /**
   * Point the agent at one connection. Split panes are independent, so the
   * operator's click is what decides which of them an agent tool call targets:
   * tools that omit `connection_id` resolve `activeConnectionId` at call time.
   * A refused switch leaves the previous binding intact — clearing it would
   * strand the agent with no target while the panel still shows one.
   */
  pinnedTarget(conversationId = currentToolConversationId()) {
    if (conversationId === void 0) return void 0;
    const targets = this.settingsTable?.get(SETTINGS_ROW_ID)?.conversationTargets;
    return targets && Object.hasOwn(targets, conversationId) ? targets[conversationId] : void 0;
  }
  async selectConnection(request) {
    if (request.conversationId !== void 0) {
      if (request.connectionId !== null) {
        const connection2 = this.connections.get(request.connectionId);
        if (connection2 === void 0 || connection2.dead || connection2.closing) {
          return { ok: false, error: fail("connection-lost", t("\u6B64\u5BF9\u8BDD\u56FA\u5B9A\u7684 SSH \u76EE\u6807\u5DF2\u79BB\u7EBF\u3002\u8BF7\u5728 SSH \u7EC8\u7AEF\u91CD\u65B0\u9009\u62E9\u3002")) };
        }
      }
      try {
        await this.patchSettingsRecord((previous) => {
          const conversationTargets = { ...previous.conversationTargets, [request.conversationId]: request.connectionId };
          if (request.connectionId === null) delete conversationTargets[request.conversationId];
          return { ...previous, conversationTargets };
        });
      } catch {
        return { ok: false, error: fail("conversation-target-save", t("\u65E0\u6CD5\u4FDD\u5B58\u6B64\u5BF9\u8BDD\u7684 SSH \u76EE\u6807\u3002")) };
      }
      return { ok: true, value: { activeConnectionId: request.connectionId ?? this.activeConnectionId } };
    }
    const connection = this.connections.get(request.connectionId);
    if (connection === void 0) {
      return { ok: false, error: fail("no-connection", noConnectionGuidance(request.connectionId, this.savedResourceNameList(), this.agentAutoConnect)) };
    }
    if (connection.dead || connection.closing) {
      return { ok: false, error: fail("connection-lost", `connection "${request.connectionId}" is not usable`) };
    }
    this.activeConnectionId = request.connectionId;
    return { ok: true, value: { activeConnectionId: this.activeConnectionId } };
  }
  /**
   * Resolve a credential's primary factor plus its optional opposite-kind
   * secondary (dual-factor auth) from a refs triple. The passphrase slot is
   * shared: it holds the primary key's passphrase for key-primary records
   * and the secondary key's passphrase for password-primary records. The
   * secondary is optional — an unconfigured slot yields a single-factor auth.
   */
  async resolveCredentialAuth(refs2, authKind) {
    const primary = await this.ctx.credentials.resolve(credentialRef2(authKind === "password" ? refs2.password : refs2.privateKey));
    if (primary === void 0) return void 0;
    const passphrase = authKind === "key" ? await this.ctx.credentials.resolve(credentialRef2(refs2.passphrase)) : void 0;
    const secondary = await this.ctx.credentials.resolve(credentialRef2(authKind === "password" ? refs2.privateKey : refs2.password));
    const secondaryPassphrase = authKind === "password" ? await this.ctx.credentials.resolve(credentialRef2(refs2.passphrase)) : void 0;
    return assembleAuth(authKind, primary.value, {
      passphraseValue: passphrase?.value,
      secondaryValue: secondary?.value,
      secondaryPassphraseValue: secondaryPassphrase?.value
    });
  }
  async connect(request) {
    let resolvedRequest = request;
    if (request.credentialId !== void 0) {
      try {
        const credential = this.requireCredentialTable().get(request.credentialId);
        if (credential === void 0) return { ok: false, error: fail("no-credential", `SSH credential "${request.credentialId}" does not exist`) };
        const refs2 = sharedCredentialRefs(request.credentialId);
        const auth = await this.resolveCredentialAuth(refs2, credential.authKind);
        if (auth === void 0) return { ok: false, error: fail("credential-missing", `shared credential "${credential.name}" has no saved ${credential.authKind === "password" ? "password" : "private key"}`) };
        resolvedRequest = { ...request, auth };
      } catch (error) {
        return { ok: false, error: fail("credential-connect-failed", error.message) };
      }
    }
    if (Array.isArray(resolvedRequest.proxyJumpProfileIds) && resolvedRequest.proxyJumpProfileIds.length > 0) {
      try {
        const seen = /* @__PURE__ */ new Set();
        const proxyJump = [];
        for (const profileId of request.proxyJumpProfileIds) {
          if (seen.has(profileId)) return { ok: false, error: fail("jump-duplicate", t("\u540C\u4E00\u6761\u8DF3\u677F\u94FE\u4E0D\u80FD\u91CD\u590D\u9009\u62E9\u540C\u4E00\u53F0\u670D\u52A1\u5668")) };
          seen.add(profileId);
          const profile = this.requireProfileTable().get(profileId);
          if (profile === void 0) return { ok: false, error: fail("no-profile", `jump-host profile "${profileId}" does not exist`) };
          const refs2 = profile.credentialId ? sharedCredentialRefs(profile.credentialId) : profileCredentialRefs(profileId);
          const auth = await this.resolveCredentialAuth(refs2, profile.authKind);
          if (auth === void 0) return { ok: false, error: fail("credential-missing", `jump host "${profile.name}" has no saved credential`) };
          proxyJump.push({ host: profile.host, port: profile.port, username: profile.username, hostKeyMode: profile.hostKeyMode, auth });
        }
        return await this.connectInternal({ ...resolvedRequest, proxyJump });
      } catch (error) {
        return { ok: false, error: fail("profile-jump-connect-failed", error.message) };
      }
    }
    return this.connectInternal(resolvedRequest);
  }
  async connectInternal(request, profileId = void 0, diagnostic) {
    const id = request.name ? `${request.name}-${randomUUID5().slice(0, 8)}` : randomUUID5();
    const connectConfig = {
      host: request.host,
      port: request.port ?? 22,
      username: request.username,
      readyTimeout: request.readyTimeout ?? 2e4,
      keepaliveInterval: request.keepaliveInterval ?? KEEPALIVE_INTERVAL_MS,
      keepaliveCountMax: request.keepaliveCountMax ?? KEEPALIVE_COUNT_MAX
    };
    if (request.auth.password !== void 0) connectConfig.password = request.auth.password;
    if (request.auth.privateKey !== void 0) connectConfig.privateKey = request.auth.privateKey;
    if (request.auth.passphrase !== void 0) connectConfig.passphrase = request.auth.passphrase;
    if (request.auth.secondary?.kind === "key") {
      connectConfig.privateKey = request.auth.secondary.privateKey;
      if (request.auth.secondary.passphrase !== void 0) connectConfig.passphrase = request.auth.secondary.passphrase;
    } else if (request.auth.secondary?.kind === "password") {
      connectConfig.password = request.auth.secondary.password;
    }
    const mfaCode = typeof request.mfaCode === "string" ? request.mfaCode.trim() : "";
    const agentApplied = applyAgentForwarding(connectConfig, request.agentForward === true);
    if (!agentApplied.ok) {
      return { ok: false, error: fail(agentApplied.error.code, agentApplied.error.message) };
    }
    const record = {
      id,
      client: null,
      hops: [],
      host: connectConfig.host,
      port: connectConfig.port,
      username: connectConfig.username,
      name: request.name,
      profileId,
      sessions: /* @__PURE__ */ new Set(),
      sftp: null,
      tunnels: /* @__PURE__ */ new Map(),
      // Transport health / self-healing state: keep the auth config around so
      // a dropped transport can be re-established transparently instead of
      // forcing the user to open a brand-new session.
      connectConfig,
      // Legacy-KEX policy for this connection: an explicit request disables
      // the automatic retry, because the user already told us what to use.
      legacyAlgorithms: request.legacy === true,
      legacyFallback: false,
      // Identification-string repair: ssh2's parser refuses a few banners that
      // OpenSSH accepts, reporting them as a bare "Invalid identification
      // string". Set only after such a real rejection, so a healthy peer never
      // takes that path; `bannerRepairNote` explains what was rewritten.
      bannerRepair: false,
      bannerRepairNote: null,
      // `legacy: false` is an explicit "modern only, do NOT downgrade" — the
      // automatic retry is opt-out, not merely opt-in.
      allowLegacyDowngrade: request.legacy === void 0,
      // Authentication-stage telemetry: which methods were offered, what the
      // server still accepts, whether a keyboard-interactive prompt was
      // served. Feeds the structured connect-failure diagnosis and the
      // one-shot keyboard-interactive → plain-password fallback.
      authTracker: createAuthTracker(),
      kbdFallbackTried: false,
      // One-time code the user typed for this connect (never persisted). It is
      // consumed by the keyboard-interactive prompt that asks for it, so a
      // transparent reconnect never replays an expired code.
      mfaCode: typeof request.mfaCode === "string" && request.mfaCode.trim().length > 0 ? request.mfaCode.trim() : void 0,
      // Whether this server needs a one-time code: a reconnect keeps honouring
      // the same policy instead of silently downgrading.
      requireMfa: request.requireMfa === true,
      proxyJump: Array.isArray(request.proxyJump) ? request.proxyJump : [],
      // Host-key TOFU mode for this connection (undefined → accept-new default
      // resolved in attachHostVerifier). Persisted on the record so transparent
      // reconnects re-check with the same policy.
      hostKeyMode: request.hostKeyMode,
      dead: true,
      closing: false,
      connecting: true,
      reconnectTimer: null,
      reconnectAttempts: 0,
      reconnectWaiters: []
    };
    if (diagnostic === void 0) this.connections.set(id, record);
    else diagnostic.record = record;
    let connected;
    try {
      connected = await this.connectClient(record, request.retries ?? CONNECT_RETRIES, diagnostic);
    } catch (error) {
      try {
        record.client?.end();
      } catch {
      }
      for (const hop of record.hops) {
        try {
          hop.end();
        } catch {
        }
      }
      this.connections.delete(id);
      return { ok: false, error: fail("connect-failed", error?.message ?? String(error)) };
    } finally {
      record.connecting = false;
    }
    if (!connected.ok) {
      this.connections.delete(id);
      return connected;
    }
    if (diagnostic === void 0) this.attachTransportHandlers(record);
    const value = {
      connectionId: id,
      host: connectConfig.host,
      port: connectConfig.port,
      username: connectConfig.username
    };
    if (request.name !== void 0) value.name = request.name;
    const warnings = [];
    if (record.legacyFallback) {
      value.legacyFallback = true;
      warnings.push("This server offered no modern SSH key exchange; connected with the legacy diffie-hellman-group14-sha1 algorithm. The transport is weaker than the default \u2014 upgrade the device firmware when possible.");
    }
    if (record.bannerRepair) {
      value.bannerRepair = true;
      warnings.push(t(`\u5BF9\u7AEF\u7684 SSH \u6A2A\u5E45\u4E0D\u7B26\u5408 RFC 4253\uFF0Cssh2 \u4F1A\u76F4\u63A5\u62D2\u7EDD\u8FD9\u6761\u8FDE\u63A5\uFF1B\u672C\u6B21\u5DF2\u6309\u89C4\u8303\u5316\u540E\u7684\u6A2A\u5E45\u5B8C\u6210\u63E1\u624B\u3002${record.bannerRepairNote ?? ""}`));
    }
    if (warnings.length > 0) value.warning = warnings.join("\n");
    if (diagnostic === void 0) this.activeConnectionId = id;
    return {
      ok: true,
      value
    };
  }
  // ── host-key TOFU ──────────────────────────────────────────────────────────
  /**
   * Build an ssh2 `hostVerifier` (key, verify) => boolean for a host:port.
   * Decides accept/record/reject against the known_hosts store; on rejection
   * stashes a verdict on `state` so the caller surfaces a non-retriable error,
   * and on first-seen acceptance stashes a record-to-persist after `ready`.
   */
  makeHostVerifier(state, host, port, mode) {
    return (key) => {
      try {
        const algorithm = blobAlgorithm(key);
        const presented = keyFingerprint(key);
        const known = this.knownHosts?.get(host, port);
        const verdict = decideHostKey({ mode, known, presentedFingerprint: presented, algorithm });
        if (!verdict.accept) {
          state.hostKeyMismatch = { reason: verdict.reason, host, port, mode, expected: verdict.expected, got: verdict.got ?? presented };
          return false;
        }
        if (verdict.record) {
          state.hostKeyToRecord = { host, port, fingerprint: verdict.record.fingerprint, algorithm: verdict.record.algorithm };
        }
        return true;
      } catch (error) {
        state.hostKeyMismatch = { reason: "verifier-error", host, port, mode, message: error.message };
        return false;
      }
    };
  }
  /** Attach a TOFU verifier to an ssh2 connect config (no-op when off or store not ready). */
  attachHostVerifier(config, state, host, port, mode) {
    const effective = mode ?? DEFAULT_HOST_KEY_MODE;
    if (this.knownHosts === null || effective === "off") return;
    config.hostVerifier = this.makeHostVerifier(state, host, port, effective);
  }
  /** Persist a first-seen host key after a successful handshake. */
  async persistFirstSeenHostKey(state) {
    const pending = state.hostKeyToRecord;
    if (!pending) return;
    state.hostKeyToRecord = null;
    if (this.knownHosts !== null) {
      await this.knownHosts.record(pending.host, pending.port, { fingerprint: pending.fingerprint, algorithm: pending.algorithm });
    }
  }
  /** Turn a stashed host-key verdict into a non-retriable result error. */
  hostKeyError(m) {
    const where = `${m.host}:${m.port}`;
    if (m.reason === "unseen-host") {
      return fail("host-key-unseen", `host key for ${where} is not previously trusted (mode ${m.mode}). Presented SHA256:${m.got}; verify it out of band. Strict mode will not create a trust record; follow your approved process before changing the profile policy.`);
    }
    if (m.reason === "host-key-mismatch") {
      return fail("host-key-mismatch", t(`host key for ${where} changed (mode ${m.mode}). Expected SHA256:${m.expected}; presented SHA256:${m.got}. This may be a man-in-the-middle or a re-provisioned server. Verify it out of band; if legitimate, use "\u5FD8\u8BB0\u4E3B\u673A\u6307\u7EB9" and reconnect.`));
    }
    return fail("host-key-error", `host key verification error for ${where} (mode ${m.mode}): ${m.message ?? m.reason}`);
  }
  /**
   * Establish (or re-establish) the ssh2 transport of a connection record.
   * Transient network failures are retried with backoff; authentication
   * failures are not.
   */
  async connectClient(record, retries = CONNECT_RETRIES, diagnostic) {
    let lastError = null;
    for (let attempt = 0; attempt <= retries; attempt += 1) {
      if (record.closing) {
        return { ok: false, error: fail("connect-cancelled", `connection "${record.id}" was closed`) };
      }
      let sock;
      if (record.proxyJump.length > 0) {
        try {
          if (diagnostic) diagnostic.stage = "jump";
          const chain = await this.connectChain(record.proxyJump, record.connectConfig.host, record.connectConfig.port, diagnostic !== void 0);
          diagnostic?.mark("jump");
          record.hops = chain.hops;
          sock = chain.sock;
        } catch (error) {
          lastError = error;
          if (error?.code === "host-key-mismatch" || error?.code === "host-key-unseen" || error?.code === "host-key-error") {
            return { ok: false, error: fail(error.code, error.message) };
          }
          if (attempt >= retries) break;
          await this.sleep(Math.min(2e3, 500 * 2 ** attempt));
          continue;
        }
      }
      if (diagnostic) {
        if (sock !== void 0) diagnostic.mark("network");
        diagnostic.stage = sock === void 0 ? "network" : "handshake";
      }
      if (record.bannerRepair) {
        try {
          sock = await this.openRepairedSock(record, sock);
        } catch (error) {
          lastError = error;
          for (const hop of record.hops) {
            try {
              hop.end();
            } catch {
            }
          }
          record.hops = [];
          if (record.closing || attempt >= retries) break;
          await this.sleep(Math.min(2e3, 500 * 2 ** attempt));
          continue;
        }
      }
      const client = new Client();
      record.client = client;
      try {
        await new Promise((resolve2, reject) => {
          let settled = false;
          const onReady = () => {
            if (!settled) {
              settled = true;
              resolve2();
            }
          };
          const onError = (cause) => {
            if (!settled) {
              settled = true;
              reject(cause);
            }
          };
          const onClose = () => {
            if (!settled) {
              settled = true;
              reject(new Error("connection closed before handshake completed"));
            }
          };
          client.once("ready", onReady);
          if (diagnostic) {
            client.once("connect", () => {
              diagnostic.mark("network");
              diagnostic.stage = "handshake";
            });
            client.on("handshake", () => {
              diagnostic.mark("handshake");
              diagnostic.stage = "authentication";
            });
          }
          client.on("error", onError);
          client.once("close", onClose);
          const config = { ...record.connectConfig };
          if (record.legacyAlgorithms) {
            config.algorithms = { ...config.algorithms ?? {}, ...LEGACY_VRP_ALGORITHMS };
          }
          const hasPassword = record.connectConfig.password !== void 0;
          config.tryKeyboard = (hasPassword || record.mfaCode !== void 0 || record.requireMfa === true) && !record.kbdFallbackTried;
          if (config.tryKeyboard) {
            client.on("keyboard-interactive", (name, instructions, instructionsLang, prompts, finish) => {
              record.authTracker.kbdSeen = true;
              const answers = prompts.map((prompt) => {
                if (isMfaPrompt(prompt?.prompt)) {
                  record.authTracker.mfaSeen = true;
                  if (record.mfaCode !== void 0) {
                    record.authTracker.mfaAnswered = true;
                    return record.mfaCode;
                  }
                  return "";
                }
                return record.connectConfig.password ?? "";
              });
              finish(answers);
            });
          }
          config.authHandler = makeAuthHandler(record.authTracker, {
            hasPassword,
            hasPrivateKey: record.connectConfig.privateKey !== void 0,
            // A forwarded agent doubles as an auth source (ssh2's separate
            // "agent" method), so a keyless resource can still log in.
            hasAgent: typeof record.connectConfig.agent === "string",
            tryKeyboard: config.tryKeyboard
          });
          if (sock !== void 0) config.sock = sock;
          this.attachHostVerifier(config, record, record.host, record.port, record.hostKeyMode);
          if (diagnostic && config.hostVerifier) {
            const verify = config.hostVerifier;
            config.hostVerifier = (key) => {
              const accepted = verify(key);
              if (!accepted) diagnostic.stage = "fingerprint";
              else diagnostic.mark("fingerprint", record.hostKeyToRecord ? "unrecorded" : "ok");
              return accepted;
            };
          }
          client.connect(config);
        });
        record.dead = false;
        record.reconnectAttempts = 0;
        if (diagnostic) diagnostic.mark("authentication");
        else await this.persistFirstSeenHostKey(record);
        return { ok: true };
      } catch (error) {
        if (record.hostKeyMismatch) {
          for (const hop of record.hops) {
            try {
              hop.end();
            } catch {
            }
          }
          record.hops = [];
          return { ok: false, error: this.hostKeyError(record.hostKeyMismatch) };
        }
        lastError = error;
        if (record.closing) break;
        for (const hop of record.hops) {
          try {
            hop.end();
          } catch {
          }
        }
        record.hops = [];
        if (!record.bannerRepair && isIdentMismatchError(error)) {
          record.bannerRepair = true;
          this.log(`SSH ${record.host}:${record.port} returned an identification string ssh2 refuses; retrying once with that line normalized so the handshake can proceed.`);
          if (attempt >= retries) retries += 1;
          continue;
        }
        if (!record.legacyAlgorithms && record.allowLegacyDowngrade && isKexMismatchError(error)) {
          record.legacyAlgorithms = true;
          record.legacyFallback = true;
          this.log(`SSH ${record.host}:${record.port} offered no modern key exchange; retrying with legacy algorithms (diffie-hellman-group14-sha1). The transport is weaker than the default \u2014 reachable, but prefer upgrading the device if you can.`);
          if (attempt >= retries) retries += 1;
          continue;
        }
        if (!record.kbdFallbackTried && record.authTracker.mfaSeen !== true && wasAuthCut(record.authTracker, error)) {
          record.kbdFallbackTried = true;
          this.log(`SSH ${record.host}:${record.port} dropped the transport during authentication; retrying once with the plain password method only.`);
          if (attempt >= retries) retries += 1;
          continue;
        }
        if (!isTransientConnectError(error) || attempt >= retries) break;
        await this.sleep(Math.min(2e3, 500 * 2 ** attempt));
      }
    }
    if (record.closing) {
      return { ok: false, error: fail("connect-cancelled", `connection "${record.id}" was closed`) };
    }
    if (record.authTracker.mfaSeen && record.authTracker.mfaAnswered !== true) {
      return {
        ok: false,
        error: fail("mfa-required", t("\u670D\u52A1\u5668\u8981\u6C42\u4E8C\u6B21\u9A8C\u8BC1\u7801\uFF0C\u8BF7\u5728\u300C\u52A8\u6001\u9A8C\u8BC1\u7801\u300D\u4E2D\u8F93\u5165\u540E\u91CD\u8FDE"))
      };
    }
    const diagnosis = classifyConnectFailure(lastError, record.authTracker, {
      hasPassword: record.connectConfig.password !== void 0,
      hasPrivateKey: record.connectConfig.privateKey !== void 0
    });
    return {
      ok: false,
      error: fail("connect-failed", formatConnectFailure(diagnosis, `${record.username}@${record.host}:${record.port}`))
    };
  }
  /**
   * Obtain the transport for a banner-repaired attempt: the peer's
   * identification line has to be read and normalized before ssh2 ever sees it,
   * which means the plugin owns the byte stream instead of ssh2.
   *
   * `upstream` is the jump chain's forwarded stream when there is one — it is
   * spliced the same way, because a hop stream is just as opaque as a socket to
   * whatever the final host writes on it. Otherwise the TCP connection is ours,
   * and a failure here is an ordinary connect failure the caller's retry policy
   * already knows how to classify.
   */
  async openRepairedSock(record, upstream) {
    let sock = upstream;
    if (sock === void 0) {
      const { host, port } = record.connectConfig;
      sock = net2.createConnection({ host, port });
      sock.on("error", () => {
      });
      await new Promise((resolve2, reject) => {
        const onConnect = () => {
          sock.off("error", onReject);
          resolve2();
        };
        const onReject = (error) => reject(error);
        sock.once("connect", onConnect);
        sock.once("error", onReject);
      });
    }
    const { stream, plan } = await withRepairedBanner(sock, {
      // Never outlast the handshake budget the user set for this connection.
      timeoutMs: Math.min(record.connectConfig.readyTimeout ?? 2e4, 1e4)
    });
    record.bannerRepairNote = plan.reason === "" ? null : plan.reason;
    return stream;
  }
  /**
   * Build one full jump chain: hop clients connected through in order, each
   * forwarding a stream to the next destination, ending with a stream usable
   * as the `sock` of the target connection. Returns the final stream and the
   * list of hop clients (for teardown). Each hop config is an inline object
   * {host, port, username, auth, readyTimeout}.
   */
  async connectChain(proxyJump, targetHost, targetPort, diagnostic = false) {
    const hops = [];
    let sock;
    for (let index = 0; index < proxyJump.length; index += 1) {
      const hopConfig = proxyJump[index];
      const hopConnectConfig = {
        host: hopConfig.host,
        port: hopConfig.port ?? 22,
        username: hopConfig.username,
        // Jump hosts are ordinary SSH servers; legacy KEX is NOT forced on
        // them, so an old switch as a jump host would need its own explicit
        // `legacy` support. The legacy downgrade applies to the target
        // connection (the one that terminates at the device).
        readyTimeout: hopConfig.readyTimeout ?? (diagnostic ? 7e3 : 2e4)
      };
      if (hopConfig.auth?.password !== void 0) hopConnectConfig.password = hopConfig.auth.password;
      if (hopConfig.auth?.privateKey !== void 0) {
        hopConnectConfig.privateKey = hopConfig.auth.privateKey;
        if (hopConfig.auth.passphrase !== void 0) hopConnectConfig.passphrase = hopConfig.auth.passphrase;
      }
      if (hopConfig.auth?.secondary?.kind === "key") {
        hopConnectConfig.privateKey = hopConfig.auth.secondary.privateKey;
        if (hopConfig.auth.secondary.passphrase !== void 0) hopConnectConfig.passphrase = hopConfig.auth.secondary.passphrase;
      } else if (hopConfig.auth?.secondary?.kind === "password") {
        hopConnectConfig.password = hopConfig.auth.secondary.password;
      }
      const hopTracker = createAuthTracker();
      if (hopConnectConfig.password !== void 0) {
        hopConnectConfig.tryKeyboard = true;
        hopConnectConfig.authHandler = makeAuthHandler(hopTracker, {
          hasPassword: true,
          hasPrivateKey: hopConnectConfig.privateKey !== void 0,
          tryKeyboard: true
        });
      }
      if (sock !== void 0) hopConnectConfig.sock = sock;
      const hopState = { hostKeyMismatch: null, hostKeyToRecord: null };
      this.attachHostVerifier(hopConnectConfig, hopState, hopConnectConfig.host, hopConnectConfig.port, hopConfig.hostKeyMode);
      const hopClient = new Client();
      try {
        await new Promise((resolve2, reject) => {
          let settled = false;
          if (hopConnectConfig.tryKeyboard) {
            hopClient.on("keyboard-interactive", (name, instructions, instructionsLang, prompts, finish) => {
              hopTracker.kbdSeen = true;
              finish(prompts.map(() => hopConnectConfig.password));
            });
          }
          hopClient.once("ready", () => {
            if (!settled) {
              settled = true;
              resolve2();
            }
          });
          hopClient.on("error", (cause) => {
            if (!settled) {
              settled = true;
              reject(cause);
            }
          });
          hopClient.connect(hopConnectConfig);
        });
        if (!diagnostic) await this.persistFirstSeenHostKey(hopState);
      } catch (error) {
        for (const h of hops) {
          try {
            h.end();
          } catch {
          }
        }
        if (hopState.hostKeyMismatch) {
          const m = hopState.hostKeyMismatch;
          const hostKeyFailure = this.hostKeyError(m);
          const hopError = new Error(`proxyJump hop ${index + 1} (${hopConnectConfig.username}@${hopConnectConfig.host}:${hopConnectConfig.port}): ${hostKeyFailure.message}`);
          hopError.code = hostKeyFailure.code;
          throw hopError;
        }
        throw new Error(`proxyJump hop ${index + 1} (${hopConnectConfig.username}@${hopConnectConfig.host}:${hopConnectConfig.port}): ${error.message}`);
      }
      hops.push(hopClient);
      const next = index + 1 < proxyJump.length ? proxyJump[index + 1] : null;
      const nextHost = next !== null ? next.host : targetHost;
      const nextPort = next !== null ? next.port ?? 22 : targetPort;
      sock = await new Promise((resolve2, reject) => {
        hopClient.forwardOut("127.0.0.1", 0, nextHost, nextPort, (error, stream) => {
          if (error) {
            for (const h of hops) {
              try {
                h.end();
              } catch {
              }
            }
            reject(new Error(`proxyJump hop ${index + 1} forwardOut to ${nextHost}:${nextPort}: ${error.message}`));
          } else {
            resolve2(stream);
          }
        });
      });
    }
    return { hops, sock };
  }
  sleep(ms) {
    return new Promise((resolve2) => setTimeout(resolve2, ms));
  }
  /** Wire transport-loss handlers to the record's current client. */
  /**
   * Defensive logging: ctx.logger is not wired in the DSH host, so console
   * output is what reaches ~/.dsh/web.log. Without this, a security-relevant
   * decision (a downgraded SSH handshake) would leave no trace anywhere.
   */
  log(message) {
    try {
      this.ctx?.logger?.warn?.(message);
    } catch {
    }
    try {
      console.warn("[dsh-ssh-ops]", message);
    } catch {
    }
  }
  attachTransportHandlers(record) {
    const client = record.client;
    client.on("error", (error) => this.handleTransportLoss(record, client, error));
    client.on("close", () => this.handleTransportLoss(record, client, null));
  }
  /**
   * The transport died under us (idle NAT drop, network blip, server reset).
   * Mark the record dead, retire its shell sessions and SFTP channel, then
   * schedule a transparent reconnect so later operations self-heal instead of
   * forcing a brand-new session every time.
   */
  /**
   * Stop every listener routed through this SSH connection. Closing a
   * net.Server stops accepting new connections without touching sockets
   * already piped to channels (those die with the SSH client); remote-forward
   * tunnels have no listener — the server side dies with the transport — so
   * only the tcp-connection bridge is detached. DB tunnel listeners live in
   * DbOpsManager rather than conn.tunnels and need the same lifecycle.
   */
  closeConnectionTunnels(conn) {
    for (const tunnel of conn.tunnels.values()) {
      tunnel.active = false;
      if (tunnel.bridgeInfo?.bridge) {
        try {
          conn.client?.removeListener("tcp connection", tunnel.bridgeInfo.bridge);
        } catch {
        }
      }
      if (tunnel.server) {
        try {
          tunnel.server.close(() => {
          });
        } catch {
        }
        try {
          tunnel.server.on("error", () => {
          });
        } catch {
        }
      }
    }
    conn.tunnels.clear();
    try {
      this.dbOps?.closeForSshConnection?.(conn.id);
    } catch {
    }
  }
  handleTransportLoss(record, client, error) {
    if (record.closing || record.client !== client || record.dead) return;
    record.dead = true;
    const transportCode = typeof error?.code === "string" && /^[A-Z0-9_]{1,40}$/.test(error.code) ? error.code : error?.level === "client-timeout" ? "timeout" : error ? "error" : "close";
    this.log(`SSH transport lost: connection=${record.id}, reason=${transportCode}, sessions=${record.sessions.size}`);
    record.execPolicyOverride = void 0;
    record.sftp = null;
    for (const sessionId of [...record.sessions]) {
      const session = this.sessions.get(sessionId);
      if (session) {
        this.recordExit(session, { code: 1, reason: "transport-lost" });
        session.stream = null;
        this.rememberExit(sessionId, session.exited);
      }
      this.sessions.delete(sessionId);
    }
    record.sessions.clear();
    this.closeConnectionTunnels(record);
    this.scheduleReconnect(record);
  }
  /** Auto-reconnect a dead record with capped exponential backoff. */
  scheduleReconnect(record) {
    if (record.closing || !record.dead || record.reconnectTimer !== null) return;
    const delay = Math.min(
      RECONNECT_MAX_DELAY_MS,
      RECONNECT_BASE_DELAY_MS * 2 ** Math.min(record.reconnectAttempts, 5)
    );
    record.reconnectAttempts += 1;
    record.reconnectTimer = setTimeout(async () => {
      try {
        record.reconnectTimer = null;
        if (record.closing || !record.dead) return;
        record.mfaCode = void 0;
        const connected = await this.connectClient(record, 0);
        if (!connected.ok) {
          const code = connected.error?.code;
          if (code === "host-key-mismatch" || code === "host-key-unseen" || code === "host-key-error") {
            for (const waiter of record.reconnectWaiters.splice(0)) waiter(false);
            return;
          }
          this.scheduleReconnect(record);
          return;
        }
        this.attachTransportHandlers(record);
        this.log(`SSH transport restored: connection=${record.id}`);
        for (const tunnel of record.tunnels.values()) {
          if (tunnel.kind === "remote" && tunnel.bridgeInfo?.bridge) {
            record.client.prependListener("tcp connection", tunnel.bridgeInfo.bridge);
          }
          tunnel.active = true;
        }
        const waiters = record.reconnectWaiters.splice(0);
        for (const waiter of waiters) waiter(true);
      } catch (error) {
        record.dead = true;
        try {
          record.client?.end();
        } catch {
        }
        for (const hop of record.hops ?? []) {
          try {
            hop.end();
          } catch {
          }
        }
        record.hops = [];
        for (const waiter of record.reconnectWaiters.splice(0)) {
          try {
            waiter(false);
          } catch {
          }
        }
        try {
          console.warn("[dsh-ssh-ops] Automatic reconnect stopped after an unexpected error:", error);
        } catch {
        }
      }
    }, delay);
  }
  /**
   * Wait until the record's transport is usable. If it is dead, waits for the
   * in-flight reconnect (bounded). Resolves false only when the connection was
   * explicitly closed or reconnect did not complete in time.
   */
  ensureAlive(record, timeoutMs = RECONNECT_WAIT_MS) {
    if (record.closing) return Promise.resolve(false);
    if (!record.dead) return Promise.resolve(true);
    return new Promise((resolve2) => {
      const waiter = (alive) => {
        clearTimeout(timer);
        resolve2(alive);
      };
      const timer = setTimeout(() => {
        const index = record.reconnectWaiters.indexOf(waiter);
        if (index !== -1) record.reconnectWaiters.splice(index, 1);
        resolve2(false);
      }, timeoutMs);
      record.reconnectWaiters.push(waiter);
    });
  }
  requireProfileTable() {
    if (this.profileTable === null) throw new Error("SSH resource storage is not ready");
    return this.profileTable;
  }
  requireKnownHostTable() {
    if (this.knownHostTable === null) throw new Error("known-host storage is not ready");
    return this.knownHostTable;
  }
  requireGroupTable() {
    if (this.groupTable === null) throw new Error("SSH resource storage is not ready");
    return this.groupTable;
  }
  requireCredentialTable() {
    if (this.credentialTable === null) throw new Error("SSH credential storage is not ready");
    return this.credentialTable;
  }
  async credentialPublic(credentialId, record) {
    const refs2 = sharedCredentialRefs(credentialId);
    const primaryRef = record.authKind === "password" ? refs2.password : refs2.privateKey;
    const secondaryRef = record.authKind === "password" ? refs2.privateKey : refs2.password;
    const [primary, passphrase, secondary] = await Promise.all([
      this.ctx.credentials.describe(credentialRef2(primaryRef)),
      this.ctx.credentials.describe(credentialRef2(refs2.passphrase)),
      this.ctx.credentials.describe(credentialRef2(secondaryRef))
    ]);
    return { credentialId, name: record.name, authKind: record.authKind, credentialConfigured: primary.configured, passphraseConfigured: passphrase.configured, secondaryConfigured: secondary.configured };
  }
  async credentialList() {
    try {
      const credentials = await Promise.all([...this.requireCredentialTable().entries()].map(async ([id, record]) => await this.credentialPublic(id, record)));
      credentials.sort((a, b) => a.name.localeCompare(b.name, "zh-Hans-CN"));
      return { ok: true, value: { credentials } };
    } catch (error) {
      return { ok: false, error: fail("credential-list-failed", error.message) };
    }
  }
  async credentialSave(request) {
    try {
      const table = this.requireCredentialTable();
      const credentialId = request.credentialId ?? randomUUID5();
      const previous = table.get(credentialId);
      if (request.credentialId !== void 0 && previous === void 0) return { ok: false, error: fail("no-credential", `SSH credential "${credentialId}" does not exist`) };
      const now = (/* @__PURE__ */ new Date()).toISOString();
      const record = { name: request.name.trim(), authKind: request.authKind, createdAt: previous?.createdAt ?? now, updatedAt: now };
      await table.put(credentialId, record);
      return { ok: true, value: { credential: await this.credentialPublic(credentialId, record), credentialRefs: sharedCredentialRefs(credentialId) } };
    } catch (error) {
      return { ok: false, error: fail("credential-save-failed", error.message) };
    }
  }
  async credentialDelete(request) {
    try {
      const table = this.requireCredentialTable();
      if (table.get(request.credentialId) === void 0) return { ok: true, value: { deleted: false } };
      const usedBy = [...this.requireProfileTable().entries()].find(([, profile]) => profile.credentialId === request.credentialId || profile.proxyJump?.some((hop) => hop.credentialId === request.credentialId));
      if (usedBy) return { ok: false, error: fail("credential-in-use", t("\u6B64\u51ED\u636E\u4ECD\u88AB SSH \u8D44\u6E90\u6216\u8DF3\u677F\u673A\u5F15\u7528\uFF1B\u8BF7\u5148\u6539\u7528\u5176\u4ED6\u51ED\u636E")) };
      await Promise.all(Object.values(sharedCredentialRefs(request.credentialId)).map(async (ref) => await this.ctx.credentials.unset(credentialRef2(ref))));
      await table.delete(request.credentialId);
      return { ok: true, value: { deleted: true } };
    } catch (error) {
      return { ok: false, error: fail("credential-delete-failed", error.message) };
    }
  }
  groupPublic(groupId, record) {
    const profileCount = [...this.requireProfileTable().entries()].filter(([, profile]) => profile.groupId === groupId).length;
    return { groupId, name: record.name, profileCount };
  }
  async profilePublic(profileId, record) {
    const shared = record.credentialId ? this.requireCredentialTable().get(record.credentialId) : void 0;
    const refs2 = shared ? sharedCredentialRefs(record.credentialId) : profileCredentialRefs(profileId);
    const primaryRef = record.authKind === "password" ? refs2.password : refs2.privateKey;
    const secondaryRef = record.authKind === "password" ? refs2.privateKey : refs2.password;
    const [primary, passphrase, secondary] = await Promise.all([
      this.ctx.credentials.describe(credentialRef2(primaryRef)),
      this.ctx.credentials.describe(credentialRef2(refs2.passphrase)),
      this.ctx.credentials.describe(credentialRef2(secondaryRef))
    ]);
    const connected = [...this.connections.values()].some((connection) => connection.profileId === profileId);
    const group = record.groupId === null ? void 0 : this.requireGroupTable().get(record.groupId);
    return {
      profileId,
      name: record.name,
      host: record.host,
      port: record.port,
      username: record.username,
      authKind: record.authKind,
      hostKeyMode: record.hostKeyMode ?? DEFAULT_HOST_KEY_MODE,
      agentForward: record.agentForward === true,
      requireMfa: record.requireMfa === true,
      ...record.downloadRemoteHash === true ? { downloadRemoteHash: true } : {},
      credentialId: shared ? record.credentialId : null,
      credentialName: shared?.name ?? null,
      proxyJump: record.proxyJump ?? [],
      defaultProjectPath: record.defaultProjectPath ?? null,
      loginCommand: record.loginCommand ?? null,
      execPolicy: ["standard", "custom", "allowAll"].includes(record.execPolicy) ? record.execPolicy : null,
      groupId: group === void 0 ? null : record.groupId,
      groupName: group?.name ?? null,
      credentialConfigured: primary.configured,
      passphraseConfigured: passphrase.configured,
      secondaryConfigured: secondary.configured,
      connected
    };
  }
  async profileMentionList() {
    try {
      const live = /* @__PURE__ */ new Map();
      for (const connection of this.connections.values()) {
        if (!connection.profileId) continue;
        const group = live.get(connection.profileId) ?? [];
        group.push(connection);
        live.set(connection.profileId, group);
      }
      const profiles = [...this.requireProfileTable().entries()].map(([profileId, record]) => {
        const connection = findReusableProfileConnection(live.get(profileId) ?? [], profileId, { reuseExisting: true, target: record });
        const { name, host, port, username } = record;
        return { profileId, name, host, port, username, connectionId: connection?.id ?? null };
      });
      return { ok: true, value: { profiles } };
    } catch (error) {
      return { ok: false, error: fail("profile-list-failed", error.message) };
    }
  }
  async profileConnectionStatus() {
    const ids = /* @__PURE__ */ new Set();
    for (const connection of this.connections.values()) {
      if (connection.profileId && !connection.dead) ids.add(connection.profileId);
    }
    return { ok: true, value: { profileIds: [...ids] } };
  }
  async profileList() {
    try {
      const profiles = await Promise.all(
        [...this.requireProfileTable().entries()].map(async ([profileId, record]) => await this.profilePublic(profileId, record))
      );
      profiles.sort((left, right) => left.name.localeCompare(right.name, "zh-Hans-CN"));
      return { ok: true, value: { profiles } };
    } catch (error) {
      return { ok: false, error: fail("profile-list-failed", error.message) };
    }
  }
  async resourceBackupExport(request) {
    try {
      const data = await collectResourceBackup(this);
      return { ok: true, value: { archive: await encryptResourceBackup(data, request.password) } };
    } catch {
      return { ok: false, error: fail("backup-export-failed", t("\u5BFC\u51FA\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u670D\u52A1\u5668\u8D44\u6E90\u548C\u51ED\u636E\u5E93\u3002")) };
    }
  }
  async openSshImport(request) {
    const importing = request.selection !== void 0;
    if (importing && this.openSshImportBusy) {
      return { ok: false, error: fail("ssh-config-busy", t("SSH \u914D\u7F6E\u6B63\u5728\u5BFC\u5165\u3002")) };
    }
    if (importing) this.openSshImportBusy = true;
    try {
      const entries = await scanOpenSshConfig();
      const fingerprint = createHash3("sha256").update(JSON.stringify(entries)).digest("hex");
      const key = (name) => name.toLowerCase();
      const existing = new Map([...this.requireProfileTable().entries()].map(([profileId, profile]) => [key(profile.name), { ...profile, profileId }]));
      if (!importing) {
        return { ok: true, value: { preview: {
          fingerprint,
          entries: entries.map((entry) => ({ ...entry, existing: existing.has(key(entry.name)) }))
        } } };
      }
      if (request.selection.fingerprint !== fingerprint) {
        return { ok: false, error: fail("ssh-config-changed", t("SSH \u914D\u7F6E\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u5BFC\u5165\u9884\u89C8\u3002")) };
      }
      const byName = new Map(entries.map((entry) => [key(entry.name), entry]));
      const available = /* @__PURE__ */ new Map();
      for (const [name, profile] of existing) {
        const entry = byName.get(name);
        if (entry && !entry.unsupported && profile.host === entry.host && profile.port === entry.port && profile.username === entry.username) {
          available.set(name, profile.profileId);
        }
      }
      const selected = new Set(request.selection.names.map(key));
      const pending = entries.filter((entry) => selected.has(key(entry.name)) && !existing.has(key(entry.name)));
      const skipped = entries.filter((entry) => selected.has(key(entry.name)) && existing.has(key(entry.name))).map((entry) => entry.name);
      const failed = [];
      const details = [];
      let created = 0;
      while (pending.length) {
        const index = pending.findIndex((entry2) => !entry2.unsupported && new Set(entry2.hops.map(key)).size === entry2.hops.length && entry2.hops.every((hop) => key(hop) !== key(entry2.name) && available.has(key(hop))));
        if (index < 0) {
          const remaining = new Map(pending.map((entry2) => [key(entry2.name), entry2]));
          for (const entry2 of pending) {
            const visited = /* @__PURE__ */ new Set();
            const visiting = /* @__PURE__ */ new Set();
            const hasCycle = (alias) => {
              if (visiting.has(alias)) return true;
              if (visited.has(alias) || !remaining.has(alias)) return false;
              visiting.add(alias);
              const cycle = remaining.get(alias).hops.some((hop) => hasCycle(key(hop)));
              visiting.delete(alias);
              visited.add(alias);
              return cycle;
            };
            const missing = entry2.hops.filter((hop) => !available.has(key(hop)));
            const repeated = new Set(entry2.hops.map(key)).size !== entry2.hops.length;
            const reason = entry2.unsupported ? "unsupported" : repeated ? "repeated" : hasCycle(key(entry2.name)) ? "cycle" : "missing";
            details.push({ name: entry2.name, reason, items: entry2.unsupported ? entry2.issues : missing });
            failed.push(entry2.name);
          }
          break;
        }
        const [entry] = pending.splice(index, 1);
        const result = await this.profileSave({
          name: entry.name,
          host: entry.host,
          port: entry.port,
          username: entry.username,
          authKind: entry.authKind,
          groupId: request.selection.groupId,
          proxyJump: entry.hops.map((hop) => ({ profileId: available.get(key(hop)) }))
        });
        if (result.ok) {
          available.set(key(entry.name), result.value.profile.profileId);
          created += 1;
        } else {
          failed.push(entry.name);
          details.push({ name: entry.name, reason: "save", items: [result.error.message.slice(0, 500)] });
        }
      }
      return { ok: true, value: { imported: { created, skipped, failed, details } } };
    } catch {
      return { ok: false, error: fail("ssh-config-import", t("\u65E0\u6CD5\u8BFB\u53D6\u6216\u5BFC\u5165 SSH \u914D\u7F6E\u3002\u8BF7\u68C0\u67E5\u6587\u4EF6\u6743\u9650\u3001\u5927\u5C0F\u4EE5\u53CA\u662F\u5426\u5305\u542B\u6682\u4E0D\u652F\u6301\u7684 Match \u6216 Include \u89C4\u5219\u3002")) };
    } finally {
      if (importing) this.openSshImportBusy = false;
    }
  }
  async resourceBackupPreview(request) {
    try {
      const data = await decryptResourceBackup(request.archive, request.password);
      return { ok: true, value: previewResourceBackup(this, data) };
    } catch {
      return { ok: false, error: fail("backup-preview-failed", t("\u65E0\u6CD5\u9884\u89C8\u5907\u4EFD\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6\u3001\u53E3\u4EE4\u548C\u4E3B\u673A\u6307\u7EB9\u3002")) };
    }
  }
  async resourceBackupImport(request) {
    try {
      const data = await decryptResourceBackup(request.archive, request.password);
      return { ok: true, value: await restoreResourceBackup(this, data, { skipDuplicates: request.skipDuplicates }) };
    } catch (error) {
      const message = error?.message === "Import failed and rollback was incomplete; inspect SSH resources and credentials" ? t("\u5BFC\u5165\u5931\u8D25\u4E14\u672A\u80FD\u5B8C\u5168\u56DE\u6EDA\uFF0C\u8BF7\u68C0\u67E5\u670D\u52A1\u5668\u8D44\u6E90\u548C\u51ED\u636E\u3002") : error?.message === "Backup host fingerprint conflicts with an existing trusted host" ? t("\u5907\u4EFD\u4E2D\u7684\u4E3B\u673A\u6307\u7EB9\u4E0E\u5DF2\u6709\u4FE1\u4EFB\u8BB0\u5F55\u51B2\u7A81\uFF0C\u672A\u5BFC\u5165\u4EFB\u4F55\u670D\u52A1\u5668\u3002") : t("\u5BFC\u5165\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u5907\u4EFD\u6587\u4EF6\u548C\u53E3\u4EE4\uFF1B\u73B0\u6709\u670D\u52A1\u5668\u672A\u88AB\u8986\u76D6\u3002");
      return { ok: false, error: fail("backup-import-failed", message) };
    }
  }
  async profileSave(request) {
    try {
      const table = this.requireProfileTable();
      const profileId = request.profileId ?? randomUUID5();
      const previous = table.get(profileId);
      if (request.profileId !== void 0 && previous === void 0) {
        return { ok: false, error: fail("no-profile", `SSH resource "${profileId}" does not exist`) };
      }
      const now = (/* @__PURE__ */ new Date()).toISOString();
      const groupId = request.groupId ?? null;
      if (groupId !== null && this.requireGroupTable().get(groupId) === void 0) {
        return { ok: false, error: fail("no-group", `SSH group "${groupId}" does not exist`) };
      }
      if (request.credentialId !== null && request.credentialId !== void 0) {
        const credential = this.requireCredentialTable().get(request.credentialId);
        if (credential === void 0) return { ok: false, error: fail("no-credential", `SSH credential "${request.credentialId}" does not exist`) };
        if (credential.authKind !== request.authKind) return { ok: false, error: fail("credential-auth-mismatch", t("\u6240\u9009\u5171\u4EAB\u51ED\u636E\u7684\u8BA4\u8BC1\u65B9\u5F0F\u4E0E\u670D\u52A1\u5668\u4E0D\u4E00\u81F4")) };
      }
      const proxyJump = request.proxyJump ?? previous?.proxyJump ?? [];
      const defaultProjectPath = Object.hasOwn(request, "defaultProjectPath") ? request.defaultProjectPath : previous?.defaultProjectPath ?? null;
      const loginCommand = Object.hasOwn(request, "loginCommand") ? request.loginCommand : previous?.loginCommand ?? null;
      const execPolicy = Object.hasOwn(request, "execPolicy") ? request.execPolicy : previous?.execPolicy ?? null;
      const seenJumpProfiles = /* @__PURE__ */ new Set();
      for (const hop of proxyJump) {
        if (hop.profileId) {
          if (hop.profileId === profileId) return { ok: false, error: fail("jump-cycle", t("\u670D\u52A1\u5668\u4E0D\u80FD\u628A\u81EA\u5DF1\u8BBE\u4E3A\u8DF3\u677F\u673A")) };
          if (seenJumpProfiles.has(hop.profileId)) return { ok: false, error: fail("jump-duplicate", t("\u540C\u4E00\u6761\u8DF3\u677F\u94FE\u4E0D\u80FD\u91CD\u590D\u9009\u62E9\u540C\u4E00\u53F0\u670D\u52A1\u5668")) };
          seenJumpProfiles.add(hop.profileId);
          if (this.requireProfileTable().get(hop.profileId) === void 0) return { ok: false, error: fail("no-profile", `jump-host profile "${hop.profileId}" does not exist`) };
          continue;
        }
        if ((hop.authKind ?? "credential") !== "password" && this.requireCredentialTable().get(hop.credentialId) === void 0) return { ok: false, error: fail("no-credential", `jump-host credential "${hop.credentialId}" does not exist`) };
      }
      const record = {
        name: request.name.trim(),
        host: request.host.trim(),
        port: request.port ?? 22,
        username: request.username.trim(),
        authKind: request.authKind,
        hostKeyMode: request.hostKeyMode ?? DEFAULT_HOST_KEY_MODE,
        agentForward: request.agentForward === true,
        requireMfa: request.requireMfa === true,
        // An explicit null detaches a shared credential and restores the
        // server's legacy dedicated credential slot; only an omitted field
        // preserves old records for backwards-compatible callers.
        credentialId: Object.hasOwn(request, "credentialId") ? request.credentialId : previous?.credentialId ?? null,
        defaultProjectPath,
        loginCommand,
        execPolicy: ["standard", "custom", "allowAll"].includes(execPolicy) ? execPolicy : null,
        proxyJump,
        groupId,
        createdAt: previous?.createdAt ?? now,
        updatedAt: now
      };
      const sameEndpoint = previous?.host === record.host && previous.port === record.port && previous.username === record.username;
      if (request.downloadRemoteHash ?? (sameEndpoint && previous.downloadRemoteHash === true)) {
        record.downloadRemoteHash = true;
      }
      await table.put(profileId, record);
      try {
        this.defaultUsername = record.username;
        await this.patchSettingsRecord((previous2) => ({ ...previous2, defaultUsername: record.username }));
      } catch {
      }
      return {
        ok: true,
        value: {
          profile: await this.profilePublic(profileId, record),
          credentialRefs: { ...record.credentialId ? sharedCredentialRefs(record.credentialId) : profileCredentialRefs(profileId), proxyJumpPasswords: (record.proxyJump ?? []).map((_, index) => profileJumpPasswordRef(profileId, index)), proxyJumpPrivateKeys: (record.proxyJump ?? []).map((_, index) => profileJumpPrivateKeyRef(profileId, index)), proxyJumpPassphrases: (record.proxyJump ?? []).map((_, index) => profileJumpPassphraseRef(profileId, index)) }
        }
      };
    } catch (error) {
      return { ok: false, error: fail("profile-save-failed", error.message) };
    }
  }
  async profileDelete(request) {
    try {
      const table = this.requireProfileTable();
      const record = table.get(request.profileId);
      if (record === void 0) return { ok: true, value: { deleted: false } };
      const refs2 = profileCredentialRefs(request.profileId);
      await Promise.all([...Object.values(refs2), ...Array.from({ length: 8 }, (_, index) => [profileJumpPasswordRef(request.profileId, index), profileJumpPrivateKeyRef(request.profileId, index), profileJumpPassphraseRef(request.profileId, index)]).flat()].map(async (ref) => await this.ctx.credentials.unset(credentialRef2(ref))));
      await table.delete(request.profileId);
      if (this.remoteWorkspaces !== null) {
        try {
          for (const binding of this.remoteWorkspaces.list()) {
            if (binding.profileId === request.profileId) await this.remoteWorkspaces.remove(binding.workspacePath);
          }
        } catch {
        }
      }
      return { ok: true, value: { deleted: true } };
    } catch (error) {
      return { ok: false, error: fail("profile-delete-failed", error.message) };
    }
  }
  /**
   * Disconnect every live connection opened for a saved profile. The
   * resources page owns this path so a "已连接" badge always has a matching
   * operator control, including connections re-adopted after a page reload.
   */
  async profileDisconnect(request) {
    try {
      const targets = [...this.connections.values()].filter((connection) => connection.profileId === request.profileId);
      for (const record of targets) await this.disconnect({ connectionId: record.id });
      return { ok: true, value: { disconnected: targets.length } };
    } catch (error) {
      return { ok: false, error: fail("profile-disconnect-failed", error.message) };
    }
  }
  async profileConnect(request, diagnostic) {
    try {
      const record = this.requireProfileTable().get(request.profileId);
      if (record === void 0) return { ok: false, error: fail("no-profile", `SSH resource "${request.profileId}" does not exist`) };
      const reusable = findReusableProfileConnection([...this.connections.values()], request.profileId, {
        reuseExisting: request.reuseExisting,
        target: record,
        hasProxyJumpOverride: request.proxyJumpProfileIds?.length > 0
      });
      if (reusable) {
        const value = { connectionId: reusable.id, host: reusable.host, port: reusable.port, username: reusable.username };
        if (reusable.name !== void 0) value.name = reusable.name;
        return { ok: true, value };
      }
      const refs2 = record.credentialId ? sharedCredentialRefs(record.credentialId) : profileCredentialRefs(request.profileId);
      const targetAuth = await this.resolveCredentialAuth(refs2, record.authKind);
      if (targetAuth === void 0) {
        return { ok: false, error: fail("credential-missing", `SSH resource "${record.name}" has no saved ${record.authKind === "password" ? "password" : "private key"}`) };
      }
      const proxyJump = [];
      const configuredHops = request.proxyJumpProfileIds?.map((profileId) => ({ profileId })) ?? record.proxyJump ?? [];
      const seenHops = /* @__PURE__ */ new Set();
      for (const [index, hop] of configuredHops.entries()) {
        if (hop.profileId) {
          if (hop.profileId === request.profileId || seenHops.has(hop.profileId)) return { ok: false, error: fail("jump-cycle", t("\u8DF3\u677F\u94FE\u4E0D\u80FD\u5305\u542B\u5F53\u524D\u670D\u52A1\u5668\u6216\u91CD\u590D\u670D\u52A1\u5668")) };
          seenHops.add(hop.profileId);
          const jump = this.requireProfileTable().get(hop.profileId);
          if (jump === void 0) return { ok: false, error: fail("no-profile", `jump-host profile "${hop.profileId}" does not exist`) };
          const jumpRefs = jump.credentialId ? sharedCredentialRefs(jump.credentialId) : profileCredentialRefs(hop.profileId);
          const auth2 = await this.resolveCredentialAuth(jumpRefs, jump.authKind);
          if (auth2 === void 0) return { ok: false, error: fail("credential-missing", `jump host "${jump.name}" has no saved credential`) };
          proxyJump.push({ host: jump.host, port: jump.port, username: jump.username, hostKeyMode: jump.hostKeyMode, auth: auth2 });
          continue;
        }
        if ((hop.authKind ?? "credential") === "password") {
          const secret = await this.ctx.credentials.resolve(credentialRef2(profileJumpPasswordRef(request.profileId, index)));
          if (secret === void 0) return { ok: false, error: fail("credential-missing", `jump host "${hop.host}" has no saved password`) };
          proxyJump.push({ host: hop.host, port: hop.port, username: hop.username, hostKeyMode: hop.hostKeyMode, auth: { kind: "password", password: secret.value } });
          continue;
        }
        if (hop.authKind === "key") {
          const privateKey = await this.ctx.credentials.resolve(credentialRef2(profileJumpPrivateKeyRef(request.profileId, index)));
          if (privateKey === void 0) return { ok: false, error: fail("credential-missing", `jump host "${hop.host}" has no saved private key`) };
          const passphrase = await this.ctx.credentials.resolve(credentialRef2(profileJumpPassphraseRef(request.profileId, index)));
          proxyJump.push({ host: hop.host, port: hop.port, username: hop.username, hostKeyMode: hop.hostKeyMode, auth: { kind: "key", privateKey: privateKey.value, ...passphrase === void 0 ? {} : { passphrase: passphrase.value } } });
          continue;
        }
        const credential = this.requireCredentialTable().get(hop.credentialId);
        const hopRefs = sharedCredentialRefs(hop.credentialId);
        const auth = await this.resolveCredentialAuth(hopRefs, credential.authKind);
        if (auth === void 0) return { ok: false, error: fail("credential-missing", `jump host "${hop.host}" has no saved credential`) };
        proxyJump.push({ host: hop.host, port: hop.port, username: hop.username, hostKeyMode: hop.hostKeyMode, auth });
      }
      diagnostic?.mark("configuration");
      return await this.connectInternal({
        name: record.name,
        host: record.host,
        port: record.port,
        username: record.username,
        hostKeyMode: record.hostKeyMode,
        agentForward: record.agentForward === true,
        requireMfa: record.requireMfa === true,
        readyTimeout: request.readyTimeout,
        retries: request.retries,
        auth: targetAuth,
        ...typeof request.mfaCode === "string" && request.mfaCode.trim().length > 0 ? { mfaCode: request.mfaCode.trim() } : {},
        ...proxyJump.length > 0 ? { proxyJump } : {}
      }, request.profileId, diagnostic);
    } catch (error) {
      return { ok: false, error: fail("profile-connect-failed", error.message) };
    }
  }
  /** Probe a saved resource with a separate transport and no trust-store writes. */
  async profileDiagnose({ profileId }) {
    const diagnostic = createConnectionDiagnostic();
    try {
      const connected = await this.profileConnect({ profileId, readyTimeout: 7e3, retries: 0 }, diagnostic);
      if (!connected.ok) {
        const knownCode = ["no-profile", "credential-missing", "jump-cycle", "host-key-mismatch", "host-key-unseen", "host-key-error", "mfa-required"].includes(connected.error.code) ? connected.error.code : "connect-failed";
        diagnostic.mark(diagnostic.stage, "failed", knownCode);
      } else {
        const client = diagnostic.record.client;
        const check = async (stage, open4) => {
          let timer;
          try {
            await Promise.race([
              new Promise((resolve2, reject) => open4((error, channel) => {
                if (error) reject(error);
                else {
                  try {
                    channel.on("error", () => {
                    });
                    channel.end();
                    resolve2();
                  } catch (closeError) {
                    reject(closeError);
                  }
                }
              })),
              new Promise((_, reject) => {
                timer = setTimeout(() => reject(new Error("timeout")), 5e3);
              })
            ]);
            diagnostic.mark(stage);
          } catch (error) {
            diagnostic.mark(stage, "failed", error.message === "timeout" ? "timeout" : "channel-unavailable");
          } finally {
            clearTimeout(timer);
          }
        };
        await Promise.all([
          check("terminal", (callback) => client.shell({ term: "xterm", cols: 80, rows: 24 }, callback)),
          check("sftp", (callback) => client.sftp(callback))
        ]);
      }
    } finally {
      try {
        diagnostic.record?.client?.end();
      } catch {
      }
      for (const hop of diagnostic.record?.hops ?? []) {
        try {
          hop.end();
        } catch {
        }
      }
    }
    return { ok: true, value: diagnostic.report() };
  }
  /**
   * Abort an in-flight profile connect. Safe to call after the connect
   * settled (then it is a no-op); while the handshake is pending, ending the
   * socket breaks the wait immediately.
   */
  async cancelProfileConnect(request) {
    try {
      let cancelled = 0;
      for (const record of this.connections.values()) {
        if (!record.connecting) continue;
        if (request?.profileId !== void 0 && record.profileId !== request.profileId) continue;
        record.closing = true;
        cancelled += 1;
        try {
          for (const hop of record.hops) {
            hop.end();
          }
        } catch {
        }
        record.hops = [];
        try {
          record.client?.end();
        } catch {
        }
      }
      return { ok: true, value: { cancelled } };
    } catch (error) {
      return { ok: false, error: fail("cancel-connect-failed", error.message) };
    }
  }
  // ── agent auto-connect (issue #25) + operator-level switches ───────────────
  async patchSettingsRecord(patch) {
    const table = this.settingsTable;
    const previous = table.get(SETTINGS_ROW_ID);
    if (previous !== void 0 && typeof table.update === "function") {
      return table.update(SETTINGS_ROW_ID, patch);
    }
    const next = patch(previous ?? {});
    await table.put(SETTINGS_ROW_ID, next);
    return next;
  }
  async agentSettingsGet() {
    const policy = this.globalExecPolicy();
    const toolGroups = this.configuredToolGroups();
    const registered = this.registeredToolGroups ?? toolGroups;
    return {
      ok: true,
      value: {
        agentAutoConnect: this.agentAutoConnect,
        features: {
          ...toolGroups,
          showDatabase: this.featureSettings?.showDatabase !== false,
          showTunnels: this.featureSettings?.showTunnels !== false,
          showSnippets: this.featureSettings?.showSnippets !== false,
          showLogs: this.featureSettings?.showLogs !== false,
          autoRevealSidebar: this.featureSettings?.autoRevealSidebar !== false
        },
        toolRestartRequired: Object.keys(toolGroups).some((key) => registered[key] !== toolGroups[key]),
        dbToolsLocked: this.config?.registerDbAgentTools === false,
        execPolicy: policy.mode,
        // The STORED checklist, not the tier-normalized one: the panel loads
        // its checkboxes from here, and a tier of standard/allowAll must not
        // hand it an empty list that it would then save back over.
        execPolicyAllow: normalizeAllowList(this.execPolicyAllow),
        execPolicyExact: normalizeExactRules(this.execPolicyExact),
        // Username the panel prefills into its new-server form (null = "root").
        defaultUsername: this.defaultUsername ?? null,
        // The category checklist the custom tier releases from, with its
        // display labels (i18n identifiers; the panel translates them).
        categories: ALL_CATEGORY_KEYS.map((key) => ({ key, label: CATEGORY_LABELS[key] }))
      }
    };
  }
  async agentSettingsSave(request) {
    const agentAutoConnect = request.agentAutoConnect ?? this.agentAutoConnect === true;
    const mode = normalizePolicy({ mode: request.execPolicy ?? this.execPolicy }).mode;
    const allow = normalizeAllowList(request.execPolicyAllow ?? this.execPolicyAllow);
    const exact = normalizeExactRules(request.execPolicyExact ?? this.execPolicyExact);
    if (request.execPolicyExact?.some((rule) => !exact.includes(rule.trim()))) {
      return { ok: false, error: fail("invalid-exact-rule", t("\u7CBE\u786E\u653E\u884C\u89C4\u5219\u53EA\u63A5\u53D7\u5355\u6761\u5B57\u9762\u547D\u4EE4\uFF0C\u4E0D\u80FD\u5305\u542B\u5F15\u53F7\u3001\u7BA1\u9053\u3001\u91CD\u5B9A\u5411\u6216\u53D8\u91CF\u3002")) };
    }
    const defaultUsername = request.defaultUsername === void 0 ? this.defaultUsername ?? null : normalizeDefaultUsername(request.defaultUsername);
    let saved;
    try {
      saved = await this.patchSettingsRecord((previous) => ({
        ...previous,
        ...request.features ? { features: { ...previous.features, ...request.features } } : {},
        agentAutoConnect: request.agentAutoConnect ?? previous.agentAutoConnect ?? agentAutoConnect,
        execPolicy: request.execPolicy === void 0 ? previous.execPolicy ?? mode : mode,
        execPolicyAllow: request.execPolicyAllow === void 0 ? previous.execPolicyAllow ?? allow : allow,
        execPolicyExact: request.execPolicyExact === void 0 ? previous.execPolicyExact ?? exact : exact,
        defaultUsername: request.defaultUsername === void 0 ? previous.defaultUsername ?? defaultUsername ?? void 0 : defaultUsername ?? void 0,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString()
      }));
    } catch (error) {
      return { ok: false, error: fail("agent-settings-save-failed", error.message) };
    }
    const loaded = loadSettingsRecord(saved);
    this.agentAutoConnect = loaded.agentAutoConnect;
    this.featureSettings = saved.features;
    this.execPolicy = loaded.execPolicy;
    this.execPolicyAllow = loaded.execPolicyAllow;
    this.execPolicyExact = loaded.execPolicyExact;
    this.defaultUsername = loaded.defaultUsername;
    return this.agentSettingsGet();
  }
  // ── execution policy (operator-only; NEVER registered as an agent tool) ────
  /**
   * The global policy, normalized. Defensive against prototype-stub service
   * instances (tests) where class fields never initialized.
   *
   * The checklist is returned independently of the tier: it is one
   * operator-maintained list, and a session or resource switch to the custom
   * tier must release exactly what the operator ticked — not an empty set
   * produced by the global tier happening to sit on standard.
   */
  globalExecPolicy() {
    return {
      mode: normalizePolicy({ mode: this.execPolicy }).mode,
      allow: normalizeAllowList(this.execPolicyAllow)
    };
  }
  /**
   * Resolve the tier in force for one connection:
   * session switch > resource field > global setting > built-in standard.
   * Reads the resource record live (not a connect-time snapshot) so saving a
   * profile's policy applies to already-connected sessions. Storage that is
   * not ready fails safe to the global setting / standard.
   *
   * The released-category list travels WITH the result on every branch: only
   * the tier is layered (one operator-maintained checklist serves every
   * layer), but the decision function reads the list from this object. Leaving
   * it off made the custom tier a silent no-op — the panel said "released",
   * the gate kept blocking.
   */
  resolveExecPolicy(connectionId) {
    const global = this.globalExecPolicy();
    const exact = normalizeExactRules(this.execPolicyExact);
    const rules = exact.length ? { exact } : {};
    const conn = this.connections.get(connectionId);
    if (conn !== void 0 && conn.execPolicyOverride !== void 0) {
      return { mode: conn.execPolicyOverride, source: "session", allow: global.allow, ...rules };
    }
    let profileOverride;
    if (conn !== void 0 && conn.profileId && this.profileTable) {
      try {
        const record = this.profileTable.get(conn.profileId);
        if (record && record.execPolicy !== null && record.execPolicy !== void 0) profileOverride = record.execPolicy;
      } catch {
      }
    }
    if (profileOverride !== void 0) return { mode: profileOverride, source: "profile", allow: global.allow, ...rules };
    if (global.mode !== "standard") return { mode: global.mode, source: "global", allow: global.allow, ...rules };
    return {
      mode: "standard",
      source: this.profileTable === null && conn === void 0 ? "default" : "global",
      allow: global.allow,
      ...rules
    };
  }
  /**
   * Policy snapshot for the panel's pill. Also the single source the UI uses
   * to render where each layer points. Never exposed to the agent as a tool.
   */
  execPolicyGet(request) {
    const connectionId = request?.connectionId ?? this.activeConnectionId;
    const resolved = this.resolveExecPolicy(connectionId);
    const global = this.globalExecPolicy();
    const conn = this.connections.get(connectionId);
    let profileOverride = null;
    if (conn !== void 0 && conn.profileId && this.profileTable) {
      try {
        const record = this.profileTable.get(conn.profileId);
        if (record && record.execPolicy !== null && record.execPolicy !== void 0) profileOverride = record.execPolicy;
      } catch {
      }
    }
    return {
      ok: true,
      value: {
        effective: resolved.mode,
        source: resolved.source,
        allow: global.allow,
        global: { policy: global.mode, allow: global.allow },
        profileOverride
      }
    };
  }
  /**
   * Switch the tier for one connection. Session-scoped by design: it mutates
   * the in-memory connection record only, so a reconnect or panel reload
   * falls back to the resource/global policy. This method must stay out of
   * the agent tool surface — an agent able to call it could lift its own gate
   * after a rejection.
   */
  execPolicySet(request) {
    const policy = normalizePolicy(request.policy);
    if (request.policy !== policy.mode) {
      return { ok: false, error: fail("exec-policy-unsupported", `the execution policy supports ${["standard", "custom", "allowAll"].join(", ")}, not "${request.policy}"`) };
    }
    const conn = this.connections.get(request.connectionId);
    if (conn === void 0) return { ok: false, error: fail("no-connection", `connection "${request.connectionId}" does not exist`) };
    conn.execPolicyOverride = policy.mode;
    return this.execPolicyGet({ connectionId: request.connectionId });
  }
  // ── interface language ─────────────────────────────────────────────────────
  /**
   * The stored language, or null when the operator never chose one (meaning:
   * follow DSH's own Settings → Language). The host half applies the choice
   * at boot; agent-visible tool messages and safety-policy notices follow the
   * same language as the panel.
   */
  async languageGet() {
    return { ok: true, value: { language: this.language, autoApplySystemLanguage: this.autoApplySystemLanguage } };
  }
  /**
   * Persist the interface language and apply it to the host half immediately.
   * `null` clears an explicit choice, so the next settings-page load goes back
   * to adopting DSH's own language.
   */
  async languageSave(request) {
    const requested = request.language === null || request.language === void 0 ? null : request.language === "zh" || request.language === "en" ? request.language : void 0;
    if (requested === void 0) {
      return { ok: false, error: fail("language-unsupported", `the plugin supports "zh" and "en", not "${request.language}"`) };
    }
    try {
      await this.patchSettingsRecord((previous) => ({
        ...previous,
        language: requested ?? void 0,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString()
      }));
    } catch (error) {
      return { ok: false, error: fail("language-save-failed", error.message) };
    }
    this.language = requested;
    if (requested !== null) setLanguage(requested);
    return { ok: true, value: { language: this.language } };
  }
  /**
   * Connect a saved SSH resource by name/id at the agent's request. The
   * operator's switch gates the whole verb (the risk is waking a machine, not
   * switching between live ones). A live connection for the same profile is
   * reused, the result becomes the active connection so later ssh_exec calls
   * land on it, and a terminal is opened so the operator can always see which
   * machine the agent moved to in the right-side panel.
   */
  async agentConnectProfile(request) {
    if (!this.agentAutoConnect) {
      return { ok: false, error: fail("auto-connect-disabled", t(AUTO_CONNECT_DISABLED_MESSAGE)) };
    }
    let resolved;
    try {
      resolved = resolveProfileRef(
        [...this.requireProfileTable().entries()].map(([profileId, record]) => ({ profileId, name: record.name })),
        request.resource
      );
    } catch (error) {
      return { ok: false, error: fail("profile-list-failed", error.message) };
    }
    if (!resolved.ok) return { ok: false, error: fail(resolved.code, resolved.message) };
    const knownConnectionIds = new Set(this.connections.keys());
    const previousActiveConnectionId = this.activeConnectionId;
    const connected = await this.profileConnect({
      profileId: resolved.profileId,
      reuseExisting: true,
      ...typeof request.mfaCode === "string" && request.mfaCode.trim().length > 0 ? { mfaCode: request.mfaCode.trim() } : {}
    });
    if (!connected.ok) return connected;
    const connectionId = connected.value.connectionId;
    const reused = knownConnectionIds.has(connectionId);
    const rollback = async (error, openedSessionId2 = null) => {
      if (!reused) await this.disconnect({ connectionId }).catch(() => {
      });
      else if (openedSessionId2 !== null) await this.closeSession({ sessionId: openedSessionId2 }).catch(() => {
      });
      this.activeConnectionId = previousActiveConnectionId;
      return { ok: false, error };
    };
    let terminalOpened = false;
    const connection = this.connections.get(connectionId);
    if (connection === void 0) return rollback(fail("no-connection", `connection "${connectionId}" disappeared before its terminal opened`));
    let openedSessionId = null;
    if (connection.sessions.size === 0) {
      const opened = await this.openSession({ connectionId, openedBy: "agent" });
      if (!opened.ok) return rollback(opened.error);
      openedSessionId = opened.value.sessionId;
      terminalOpened = true;
    }
    const selected = await this.selectConnection({ connectionId });
    if (!selected.ok) return rollback(selected.error, openedSessionId);
    connection.agentRevealId = randomUUID5();
    return {
      ok: true,
      value: {
        connectionId,
        profileId: resolved.profileId,
        name: resolved.name,
        host: connected.value.host,
        port: connected.value.port,
        username: connected.value.username,
        reused,
        terminalOpened,
        ...connected.value.warning !== void 0 ? { warning: connected.value.warning } : {}
      }
    };
  }
  /** Connect a saved profile, run one command, then disconnect. Batch channel only. */
  async runCommandOnProfile(profileId, command, timeoutMs = 3e4) {
    const record = this.requireProfileTable().get(profileId);
    if (record === void 0) return { ok: false, error: fail("no-profile", `SSH resource "${profileId}" does not exist`) };
    const connect = await this.profileConnect({ profileId });
    if (!connect.ok) return connect;
    const connectionId = connect.value.connectionId;
    try {
      const raw = await this.execRawOnClient(this.connections.get(connectionId).client, command, timeoutMs);
      if (!raw.ok) return raw;
      return { ok: true, value: { ...raw.value, profileId, name: record.name, host: record.host } };
    } catch (error) {
      return { ok: false, error: fail("exec-failed", error.message) };
    } finally {
      await this.disconnect({ connectionId }).catch(() => {
      });
    }
  }
  async groupList() {
    try {
      const groups = [...this.requireGroupTable().entries()].map(([groupId, record]) => this.groupPublic(groupId, record)).sort((left, right) => left.name.localeCompare(right.name, "zh-Hans-CN"));
      return { ok: true, value: { groups } };
    } catch (error) {
      return { ok: false, error: fail("group-list-failed", error.message) };
    }
  }
  async groupSave(request) {
    try {
      const table = this.requireGroupTable();
      const groupId = request.groupId ?? randomUUID5();
      const previous = table.get(groupId);
      if (request.groupId !== void 0 && previous === void 0) {
        return { ok: false, error: fail("no-group", `SSH group "${groupId}" does not exist`) };
      }
      const name = request.name.trim();
      if ([...table.entries()].some(([id, group]) => id !== groupId && group.name.localeCompare(name, "zh-Hans-CN", { sensitivity: "accent" }) === 0)) {
        return { ok: false, error: fail("duplicate-group", `SSH group "${name}" already exists`) };
      }
      const now = (/* @__PURE__ */ new Date()).toISOString();
      const record = { name, createdAt: previous?.createdAt ?? now, updatedAt: now };
      await table.put(groupId, record);
      return { ok: true, value: { group: this.groupPublic(groupId, record) } };
    } catch (error) {
      return { ok: false, error: fail("group-save-failed", error.message) };
    }
  }
  async groupDelete(request) {
    try {
      const groups = this.requireGroupTable();
      if (groups.get(request.groupId) === void 0) return { ok: true, value: { deleted: false, movedProfiles: 0 } };
      const profiles = this.requireProfileTable();
      let movedProfiles = 0;
      for (const [profileId, profile] of profiles.entries()) {
        if (profile.groupId !== request.groupId) continue;
        movedProfiles += 1;
        await profiles.put(profileId, { ...profile, groupId: null, updatedAt: (/* @__PURE__ */ new Date()).toISOString() });
      }
      await groups.delete(request.groupId);
      return { ok: true, value: { deleted: true, movedProfiles } };
    } catch (error) {
      return { ok: false, error: fail("group-delete-failed", error.message) };
    }
  }
  // ── known-hosts management (operator only; NOT exposed as agent tools) ────
  async listKnownHosts() {
    try {
      const hosts = this.knownHosts ? this.knownHosts.list() : [];
      return { ok: true, value: { hosts } };
    } catch (error) {
      return { ok: false, error: fail("known-hosts-list-failed", error.message) };
    }
  }
  async forgetHostKey(request) {
    try {
      if (this.knownHosts === null) {
        return { ok: false, error: fail("known-hosts-not-ready", "known-host storage is not ready") };
      }
      const forgotten = await this.knownHosts.forget(request.host, request.port);
      return { ok: true, value: { forgotten } };
    } catch (error) {
      return { ok: false, error: fail("forget-host-key-failed", error.message) };
    }
  }
  async openSession(request) {
    const conn = this.connections.get(request.connectionId);
    if (conn === void 0) return { ok: false, error: fail("no-connection", noConnectionGuidance(request.connectionId, this.savedResourceNameList(), this.agentAutoConnect)) };
    if (this.sessions.size >= MAX_SESSIONS) return { ok: false, error: fail("session-limit", `too many live sessions (${MAX_SESSIONS})`) };
    if (!await this.ensureAlive(conn)) {
      return { ok: false, error: fail("connection-lost", `connection "${request.connectionId}" is down and could not be re-established`) };
    }
    const sessionId = randomUUID5();
    const cols = request.cols ?? 80;
    const rows = request.rows ?? 24;
    let loginCommand = null;
    if (conn.profileId) {
      try {
        loginCommand = this.requireProfileTable().get(conn.profileId)?.loginCommand ?? null;
      } catch {
      }
    }
    const session = {
      id: sessionId,
      connectionId: request.connectionId,
      openedAt: (/* @__PURE__ */ new Date()).toISOString(),
      openedBy: request.openedBy ?? "panel",
      cols,
      rows,
      buffer: "",
      // Browser reads drain `buffer`. Retain a separate bounded capture for
      // an explicit ssh_read without coupling it to UI polling.
      captureBuffer: "",
      captureHasDropped: false,
      // ssh_read "new" keeps a bounded raw baseline plus output received since
      // the last read. Redacting baseline + pending together preserves secrets
      // that span read boundaries, even while captureBuffer rolls over.
      lastReadRaw: void 0,
      lastReadRedacted: void 0,
      capturePendingBuffer: "",
      capturePendingTruncated: false,
      lastPrompt: null,
      waiters: [],
      streamListeners: /* @__PURE__ */ new Set(),
      // OSC 133 markers, when the shell emits them (enableShellIntegration).
      shellIntegration: new ShellIntegrationTracker(),
      exited: null,
      stream: null,
      // The PTY receives keystrokes one at a time. Track the current command
      // locally, then allow or cancel it only when Enter is pressed.
      inputLine: "",
      inputKnown: true
    };
    this.sessions.set(sessionId, session);
    this.exitedSessions.delete(sessionId);
    conn.sessions.add(sessionId);
    try {
      const stream = await new Promise((resolve2, reject) => {
        const opened = (error, s) => {
          if (error) reject(error);
          else resolve2(s);
        };
        if (loginCommand) conn.client.exec(loginCommand, { pty: { term: "xterm-256color", cols, rows } }, opened);
        else conn.client.shell({ term: "xterm-256color", cols, rows }, opened);
      });
      session.stream = stream;
      stream.on("data", (chunk) => {
        this.appendSessionOutput(session, chunk.toString("utf8"));
      });
      let remoteExit;
      stream.on("exit", (code, signal) => {
        if (Number.isInteger(code)) remoteExit = { code, reason: "remote-exit" };
        else if (signal) remoteExit = { code: 1, reason: "remote-signal" };
      });
      stream.on("close", () => {
        this.recordExit(session, remoteExit ?? { code: 1, reason: "channel-closed" });
      });
      stream.on("error", () => {
        this.recordExit(session, { code: 1, reason: "channel-error" });
      });
      this.activeConnectionId = request.connectionId;
      {
        const conn2 = this.connections.get(request.connectionId);
        session.logMeta = {
          sessionId,
          connectionId: request.connectionId,
          name: conn2?.name ?? null,
          host: conn2?.connectConfig?.host ?? conn2?.username ?? null,
          port: conn2?.connectConfig?.port ?? null,
          openedBy: session.openedBy,
          startedAt: session.openedAt
        };
      }
    } catch (error) {
      this.sessions.delete(sessionId);
      conn.sessions.delete(sessionId);
      return { ok: false, error: fail("shell-failed", `could not open shell on connection "${request.connectionId}"${loginCommand ? ` (login command: ${loginCommand})` : ""}: ${error.message}`) };
    }
    return {
      ok: true,
      value: {
        sessionId,
        connectionId: request.connectionId,
        cols,
        rows,
        alive: true
      }
    };
  }
  async write(request) {
    const session = this.sessions.get(request.sessionId);
    if (session === void 0) return { ok: false, error: fail("no-session", `session "${request.sessionId}" does not exist`) };
    if (session.exited !== null || session.stream === null) return { ok: false, error: fail("exited", `session "${request.sessionId}" has already exited`) };
    let text;
    try {
      text = decodeData(request.data);
    } catch {
      return { ok: false, error: fail("bad-data", "input is not valid base64") };
    }
    try {
      if (text) {
        noteTerminalInput(this.connections?.get(session.connectionId));
        session.stream.write(text);
        this.updateInputMirror(session, text);
      }
    } catch (error) {
      return { ok: false, error: fail("write-failed", error.message) };
    }
    return { ok: true, value: { written: text.length } };
  }
  /** Explicit UI action: refuse drafts, foreground jobs, and ambiguous PTYs. */
  async changeDirectory(request) {
    if (typeof request.path !== "string" || !request.path.startsWith("/") || /[\x00-\x1f\x7f]/.test(request.path)) {
      return { ok: false, error: fail("bad-path", t("\u76EE\u5F55\u5FC5\u987B\u662F\u7EDD\u5BF9\u8DEF\u5F84\uFF0C\u4E14\u4E0D\u80FD\u5305\u542B\u63A7\u5236\u5B57\u7B26")) };
    }
    const session = this.sessions.get(request.sessionId);
    const conn = session && this.connections.get(session.connectionId);
    const ready = () => session && conn && this.sessions.get(request.sessionId) === session && !conn.dead && !conn.closing && session.exited === null && session.stream && session.inputKnown === true && session.inputLine === "" && conn.sessions.size === 1;
    if (!ready()) return { ok: false, error: fail("terminal-not-ready", t("\u8BF7\u5148\u7ED3\u675F\u524D\u53F0\u7A0B\u5E8F\u3001\u6E05\u7A7A\u672A\u63D0\u4EA4\u8F93\u5165\uFF0C\u5E76\u4EC5\u4FDD\u7559\u4E00\u4E2A\u4EA4\u4E92\u7EC8\u7AEF")) };
    const revision = session.inputRevision ?? 0;
    const client = conn.client;
    try {
      if (!posixLoginShell(await this.resolveLoginShell(conn))) {
        return { ok: false, error: fail("unsupported-shell", t("\u65E0\u6CD5\u786E\u8BA4\u6B64 shell \u7684\u7A7A\u95F2\u72B6\u6001\uFF0C\u8BF7\u5728\u7EC8\u7AEF\u624B\u52A8\u5207\u6362\u76EE\u5F55")) };
      }
      const probe = await this.collectExecOutput(client, buildCwdAwareCommand(":"), 5e3);
      if (probe.exitCode !== 0 || extractExecCwd(probe.stdout).cwd === null) {
        return { ok: false, error: fail("terminal-busy", t("\u672A\u786E\u8BA4\u7A7A\u95F2\u4EA4\u4E92 shell\uFF0C\u8BF7\u7ED3\u675F\u524D\u53F0\u7A0B\u5E8F\u540E\u91CD\u8BD5\u6216\u624B\u52A8 cd")) };
      }
      if (!ready() || client !== conn.client || revision !== (session.inputRevision ?? 0)) {
        return { ok: false, error: fail("terminal-changed", t("\u7EC8\u7AEF\u8F93\u5165\u5DF2\u53D8\u5316\uFF0C\u8BF7\u68C0\u67E5\u540E\u91CD\u8BD5")) };
      }
      const quoted = "'" + request.path.replace(/'/g, "'\\''") + "'";
      return this.write({ sessionId: session.id, data: encodeData(`cd -- ${quoted}\r`) });
    } catch (error) {
      return { ok: false, error: fail("cd-failed", error.message) };
    }
  }
  /**
   * Install the OSC 133 markers in the session's shell (bash/zsh): the prompt
   * and each command's end are announced with an exit code and a cwd report,
   * which is what readTerminalContext surfaces as `shell`. Gated exactly like
   * changeDirectory — the shell must be an idle, known, single interactive
   * prompt, because the snippet edits PROMPT_COMMAND/PS1 for the login
   * session and nothing here can undo a partial write.
   */
  async enableShellIntegration(request) {
    const session = this.sessions.get(request.sessionId);
    if (session && this.pinnedTarget() !== void 0) {
      const selected = this.resolveConnection(session.connectionId);
      if (!selected.ok) return selected;
    }
    const conn = session && this.connections.get(session.connectionId);
    const ready = () => session && conn && this.sessions.get(request.sessionId) === session && !conn.dead && !conn.closing && session.exited === null && session.stream && session.inputKnown === true && session.inputLine === "" && conn.sessions.size === 1;
    if (!ready()) return { ok: false, error: fail("terminal-not-ready", t("\u8BF7\u5148\u7ED3\u675F\u524D\u53F0\u7A0B\u5E8F\u3001\u6E05\u7A7A\u672A\u63D0\u4EA4\u8F93\u5165\uFF0C\u5E76\u4EC5\u4FDD\u7559\u4E00\u4E2A\u4EA4\u4E92\u7EC8\u7AEF")) };
    try {
      if (!posixLoginShell(await this.resolveLoginShell(conn))) {
        return { ok: false, error: fail("unsupported-shell", t("\u65E0\u6CD5\u786E\u8BA4\u6B64 shell \u7684\u7A7A\u95F2\u72B6\u6001\uFF0C\u8BF7\u5728\u7EC8\u7AEF\u624B\u52A8\u542F\u7528")) };
      }
      const client = conn.client;
      const probe = await this.collectExecOutput(client, buildCwdAwareCommand(":"), 5e3);
      if (probe.exitCode !== 0) {
        return { ok: false, error: fail("terminal-busy", t("\u672A\u786E\u8BA4\u7A7A\u95F2\u4EA4\u4E92 shell\uFF0C\u8BF7\u7ED3\u675F\u524D\u53F0\u7A0B\u5E8F\u540E\u91CD\u8BD5")) };
      }
      if (!ready() || client !== conn.client) {
        return { ok: false, error: fail("terminal-changed", t("\u7EC8\u7AEF\u72B6\u6001\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u8BD5")) };
      }
      const family = await this.collectExecOutput(client, buildCwdAwareCommand(SHELL_FAMILY_PROBE), 5e3).then((result) => result.exitCode === 0 ? parseShellFamilyProbe(result.stdout) : "").catch(() => "");
      const written = await this.write({ sessionId: session.id, data: encodeData(`${shellIntegrationCommand(family)}\r`) });
      if (!written.ok) return written;
      return { ok: true, value: { sessionId: session.id, enabled: true } };
    } catch (error) {
      return { ok: false, error: fail("shell-integration-failed", error.message) };
    }
  }
  async read(request) {
    const session = this.sessions.get(request.sessionId);
    if (session === void 0) {
      const exit = this.exitedSessions.get(request.sessionId);
      if (exit !== void 0) return { ok: true, value: { data: "", exit } };
      return { ok: false, error: fail("no-session", `session "${request.sessionId}" does not exist`) };
    }
    if (request.after !== void 0) {
      const journal = this.terminalOutput(session);
      const available = journal.read(request.after);
      if (available.data !== "" || session.exited !== null) {
        return { ok: true, value: { ...available, data: encodeData(available.data), exit: session.exited } };
      }
      const timeoutMs2 = request.timeoutMs ?? this.config.defaultReadTimeoutMs;
      return new Promise((resolve2) => {
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          const index = session.waiters.indexOf(waiter);
          if (index >= 0) session.waiters.splice(index, 1);
          const item = journal.read(request.after);
          resolve2({ ok: true, value: { ...item, data: encodeData(item.data), exit: session.exited } });
        };
        const timer = setTimeout(finish, timeoutMs2);
        const waiter = { resolve: finish, timer, cursor: true };
        session.waiters.push(waiter);
      });
    }
    if (session.exited !== null) {
      return { ok: true, value: { data: this.drain(session), exit: session.exited } };
    }
    const pending = this.drain(session);
    if (pending !== "") {
      return { ok: true, value: { data: pending, exit: null } };
    }
    const timeoutMs = request.timeoutMs ?? this.config.defaultReadTimeoutMs;
    return new Promise((resolve2) => {
      let settled = false;
      const finish = (value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        const index = session.waiters.indexOf(waiter);
        if (index >= 0) session.waiters.splice(index, 1);
        resolve2(value);
      };
      const timer = setTimeout(() => {
        finish({ ok: true, value: { data: this.drain(session), exit: null } });
      }, timeoutMs);
      const waiter = { resolve: finish, timer };
      session.waiters.push(waiter);
    });
  }
  listTerminalContexts() {
    const pinned = this.pinnedTarget();
    const sessions = [];
    for (const session of this.sessions.values()) {
      if (pinned !== void 0 && session.connectionId !== pinned) continue;
      const connection = this.connections.get(session.connectionId);
      if (!connection) continue;
      const history = this.terminalContextHistory(session);
      const item = { sessionId: session.id, connectionId: session.connectionId, host: connection.host, port: connection.port, openedAt: session.openedAt, openedBy: session.openedBy ?? "panel", alive: session.exited === null && session.stream !== null, historyStart: history.start, historyEnd: history.end };
      if (connection.name !== void 0) item.name = connection.name;
      sessions.push(item);
    }
    return { ok: true, value: { sessions } };
  }
  readTerminalContext(request) {
    const session = this.sessions.get(request.sessionId);
    if (!session) return { ok: false, error: fail("no-session", `session "${request.sessionId}" does not exist`) };
    if (this.pinnedTarget() !== void 0) {
      const selected = this.resolveConnection(session.connectionId);
      if (!selected.ok) return selected;
    }
    const maxBytes = request.maxBytes ?? 24 * 1024;
    const history = this.terminalContextHistory(session);
    const relativeAfter = request.after === void 0 ? void 0 : request.after - history.start;
    const window = history.journal.readWindow(relativeAfter, maxBytes);
    return { ok: true, value: { sessionId: session.id, ...window, historyStart: history.start, historyEnd: history.end, offset: history.start + window.offset, nextOffset: history.start + window.nextOffset, alive: session.exited === null && session.stream !== null, exit: session.exited, redacted: history.redacted, shell: session.shellIntegration?.snapshot() ?? null } };
  }
  terminalContextHistory(session) {
    const raw = this.terminalOutput(session).read();
    const safe = redactForModel(raw.data);
    const journal = createTerminalOutput(safe.text, Number.MAX_SAFE_INTEGER);
    return { journal, start: raw.startOffset, end: raw.startOffset + safe.text.length, redacted: safe.redacted };
  }
  /**
   * Stream-push terminal output (typert mode:'stream', WebSocket mux carrier).
   * Each yielded item reuses the read() envelope so the client render path is
   * identical to polling; items are validated by the gateway against the
   * descriptor's strict result codec. Ends when the session exits or the
   * caller's AbortSignal fires — the client falls back to 300ms polling if the
   * stream can't be opened or breaks.
   *
   * A cold attach replays a bounded tail. A resume with an explicit cursor
   * keeps the existing journal semantics. Both send bounded UTF-8 chunks.
   */
  async *terminalStream(request, signal) {
    const session = this.sessions.get(request.sessionId);
    if (session === void 0) {
      const exit = this.exitedSessions?.get(request.sessionId);
      yield exit ? { ok: true, value: { data: "", exit } } : { ok: false, error: fail("no-session", `session "${request.sessionId}" does not exist`) };
      return;
    }
    const journal = this.terminalOutput(session);
    const listener = { wake: null, timer: null };
    session.streamListeners ??= /* @__PURE__ */ new Set();
    session.streamListeners.add(listener);
    let cursor = request.after;
    const abort = () => listener.wake?.();
    signal?.addEventListener("abort", abort);
    try {
      let heartbeatFired = false;
      while (!signal?.aborted) {
        const window = cursor === void 0 ? journal.readWindow(void 0, this.config.streamAttachTailBytes) : null;
        const item = window === null ? journal.read(cursor) : {
          data: window.data,
          startOffset: window.offset,
          offset: window.nextOffset
        };
        const exit = session.exited;
        cursor = item.offset;
        if (item.data !== "") {
          for (const part of streamChunks(item.data, item.startOffset, this.config.streamChunkBytes)) {
            if (signal?.aborted) return;
            yield {
              ok: true,
              value: {
                ...part,
                data: encodeData(part.data),
                exit: part.offset === item.offset ? exit : null
              }
            };
          }
        } else if (exit !== null || heartbeatFired) {
          yield { ok: true, value: { ...item, exit } };
        }
        if (exit !== null || signal?.aborted) return;
        if (journal.read(cursor).data !== "") continue;
        heartbeatFired = false;
        await new Promise((resolve2) => {
          listener.wake = resolve2;
          listener.timer = setTimeout(() => {
            heartbeatFired = true;
            resolve2();
          }, this.config.streamHeartbeatMs);
        });
        listener.wake = null;
        clearTimeout(listener.timer);
        listener.timer = null;
      }
    } finally {
      clearTimeout(listener.timer);
      session.streamListeners.delete(listener);
      signal?.removeEventListener("abort", abort);
    }
  }
  terminalOutput(session) {
    session.outputJournal ??= createTerminalOutput(session.buffer ?? "", this.config.maxBufferBytes);
    return session.outputJournal;
  }
  /**
   * Record a grant from the operator approval channel for one execution. The
   * tools/pre-execute gate calls this after the host's approval UI answered
   * "allow"; the tool body consumes it below. TTL-bounded (5 minutes) purely
   * as a leak valve — a live execution consumes its grant immediately.
   */
  recordOperatorApproval(callId, connectionId, command) {
    if (callId === void 0) return;
    if (this.operatorApprovals === void 0) this.operatorApprovals = /* @__PURE__ */ new Map();
    const previous = this.operatorApprovals.get(callId);
    if (previous?.timer !== void 0) clearTimeout(previous.timer);
    const ttl = this.operatorApprovalTtlMs ?? OPERATOR_APPROVAL_TTL_MS;
    const expiresAt = Date.now() + ttl;
    const timer = setTimeout(() => {
      const current = this.operatorApprovals?.get(callId);
      if (current?.expiresAt === expiresAt) this.operatorApprovals.delete(callId);
    }, ttl);
    timer.unref?.();
    this.operatorApprovals.set(callId, { connectionId, command, expiresAt, timer });
  }
  /**
   * Consume the approval voucher for one execution: exactly once, only for
   * the same connection and command the operator actually saw and allowed.
   * A mismatched or stale (TTL 5 min) voucher is silently not a grant — the
   * inner gate then denies as if no approval existed.
   */
  consumeOperatorApproval(callId, connectionId, command) {
    const approvals = this.operatorApprovals;
    if (callId === void 0 || approvals === void 0) return false;
    const voucher = approvals.get(callId);
    if (voucher === void 0) return false;
    approvals.delete(callId);
    if (voucher.timer !== void 0) clearTimeout(voucher.timer);
    if (Date.now() >= voucher.expiresAt) return false;
    return voucher.connectionId === connectionId && voucher.command === command;
  }
  batchPlan(request) {
    const decision = assessShellCommand(request.command);
    const timeoutMs = Math.min(12e4, Math.max(1e3, request.timeoutMs ?? 3e4));
    const task = {
      batchId: randomUUID5(),
      command: request.command.trim(),
      timeoutMs,
      dangerous: !decision.ok,
      reason: decision.ok ? null : decision.category ?? decision.reason,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.batchTasks.set(task.batchId, task);
    return { ok: true, value: { task } };
  }
  batchTaskList() {
    return { ok: true, value: { tasks: [...this.batchTasks.values()] } };
  }
  async batchRun(request) {
    const task = this.batchTasks.get(request.batchId);
    if (!task) return { ok: false, error: fail("batch-missing", t(`\u6279\u91CF\u4EFB\u52A1 "${request.batchId}" \u4E0D\u5B58\u5728\u6216\u5DF2\u6267\u884C`)) };
    if (request.profileIds.length === 0) return { ok: false, error: fail("batch-no-targets", t("\u672A\u9009\u62E9\u4EFB\u4F55\u670D\u52A1\u5668")) };
    this.batchTasks.delete(request.batchId);
    const targets = request.profileIds;
    const results = new Array(targets.length);
    let next = 0;
    const worker = async () => {
      while (next < targets.length) {
        const index = next++;
        const profileId = targets[index];
        try {
          const r = await this.runCommandOnProfile(profileId, task.command, task.timeoutMs);
          if (!r.ok) results[index] = { profileId, name: "", host: "", ok: false, exitCode: null, stdout: "", stderr: "", error: r.error.message };
          else results[index] = { profileId, name: r.value.name, host: r.value.host, ok: true, exitCode: r.value.exitCode, stdout: r.value.stdout, stderr: r.value.stderr, error: null };
        } catch (error) {
          results[index] = { profileId, name: "", host: "", ok: false, exitCode: null, stdout: "", stderr: "", error: error.message };
        }
      }
    };
    await Promise.all(Array.from({ length: Math.min(BATCH_MAX_CONCURRENCY, targets.length) }, () => worker()));
    return { ok: true, value: { results } };
  }
  batchCancel(request) {
    const cancelled = this.batchTasks.delete(request.batchId);
    return { ok: true, value: { cancelled } };
  }
  async resize(request) {
    const session = this.sessions.get(request.sessionId);
    if (session === void 0) return { ok: false, error: fail("no-session", `session "${request.sessionId}" does not exist`) };
    if (session.stream === null || session.exited !== null) return { ok: false, error: fail("exited", `session "${request.sessionId}" is not alive`) };
    try {
      session.stream.setWindow(request.rows, request.cols);
    } catch (error) {
      return { ok: false, error: fail("resize-failed", error.message) };
    }
    session.cols = request.cols;
    session.rows = request.rows;
    return { ok: true, value: { cols: request.cols, rows: request.rows } };
  }
  async closeSession(request) {
    const session = this.sessions.get(request.sessionId);
    if (session === void 0) return { ok: false, error: fail("no-session", `session "${request.sessionId}" does not exist`) };
    this.sessions.delete(request.sessionId);
    const conn = this.connections.get(session.connectionId);
    if (conn) conn.sessions.delete(request.sessionId);
    if (session.exited === null && session.stream !== null) {
      this.recordExit(session, { code: 0, reason: "operator-close" });
      try {
        session.stream.end();
      } catch {
      }
    }
    this.rememberExit(request.sessionId, session.exited ?? { code: 0 });
    return { ok: true, value: { closed: true } };
  }
  async disconnect(request) {
    const conn = this.connections.get(request.connectionId);
    if (conn === void 0) return { ok: false, error: fail("no-connection", noConnectionGuidance(request.connectionId, this.savedResourceNameList(), this.agentAutoConnect)) };
    conn.closing = true;
    if (conn.reconnectTimer !== null) {
      clearTimeout(conn.reconnectTimer);
      conn.reconnectTimer = null;
    }
    for (const sessionId of [...conn.sessions]) {
      const session = this.sessions.get(sessionId);
      if (session) {
        this.sessions.delete(sessionId);
        if (session.exited === null && session.stream !== null) {
          this.recordExit(session, { code: 0, reason: "operator-close" });
          try {
            session.stream.end();
          } catch {
          }
        }
        this.rememberExit(sessionId, session.exited ?? { code: 0 });
      }
    }
    conn.sessions.clear();
    this.closeConnectionTunnels(conn);
    this.connections.delete(request.connectionId);
    if (this.activeConnectionId === request.connectionId) {
      this.activeConnectionId = null;
    }
    try {
      conn.client.end();
    } catch {
    }
    for (const hop of conn.hops ?? []) {
      try {
        hop.end();
      } catch {
      }
    }
    conn.hops = [];
    return { ok: true, value: { disconnected: true } };
  }
  // ── Database ops (proxied to DbOpsManager) ─────────────────────────────────
  async dbConnect(request) {
    return this.dbOps.connect(request);
  }
  async dbListConnections(request) {
    return this.dbOps.list(request);
  }
  async dbQuery(request) {
    return this.dbOps.query(request);
  }
  async dbExecute(request) {
    return this.dbOps.execute(request);
  }
  async dbExport(request) {
    return this.dbOps.exportRows(request);
  }
  async dbListTables(request) {
    return this.dbOps.listTables(request);
  }
  async dbDescribeTable(request) {
    return this.dbOps.describeTable(request);
  }
  async dbRun(request) {
    return this.dbOps.run(request);
  }
  async dbDisconnect(request) {
    return this.dbOps.disconnect(request);
  }
  async dbPreview(request) {
    return this.dbOps.preview(request);
  }
  async dbExplain(request) {
    return this.dbOps.explain(request);
  }
  async dbTxBegin(request) {
    return this.dbOps.dbTxBegin(request);
  }
  async dbTxExecute(request) {
    return this.dbOps.dbTxExecute(request);
  }
  async dbTxCommit(request) {
    return this.dbOps.dbTxCommit(request);
  }
  async dbTxRollback(request) {
    return this.dbOps.dbTxRollback(request);
  }
  // ── Database profile CRUD (durable connections) ────────────────────────────
  requireDbProfileTable() {
    if (this.dbProfileTable === null) throw new Error("DB profile storage is not ready");
    return this.dbProfileTable;
  }
  async dbProfilePublic(dbProfileId, record) {
    const refs2 = dbProfileCredentialRefs(dbProfileId);
    const cred = await this.ctx.credentials.describe(credentialRef2(refs2.password));
    const connected = [...this.dbOps.dbConnections.values()].some((c) => c.config.name === record.name);
    return {
      dbProfileId,
      name: record.name,
      type: record.type,
      host: record.host,
      port: record.port,
      database: record.database,
      username: record.username,
      ssl: record.ssl,
      sshProfileId: record.sshProfileId,
      queryTimeoutMs: record.queryTimeoutMs ?? null,
      credentialConfigured: cred.configured,
      connected
    };
  }
  async dbProfileList() {
    try {
      const profiles = await Promise.all(
        [...this.requireDbProfileTable().entries()].map(async ([id, rec]) => await this.dbProfilePublic(id, rec))
      );
      profiles.sort((a, b) => a.name.localeCompare(b.name, "zh-Hans-CN"));
      return { ok: true, value: { profiles } };
    } catch (error) {
      return { ok: false, error: fail("db-profile-list-failed", error.message) };
    }
  }
  async dbProfileSave(request) {
    try {
      const table = this.requireDbProfileTable();
      const dbProfileId = request.dbProfileId ?? randomUUID5();
      const previous = table.get(dbProfileId);
      if (request.dbProfileId !== void 0 && previous === void 0) {
        return { ok: false, error: fail("no-db-profile", `DB profile "${dbProfileId}" does not exist`) };
      }
      const now = (/* @__PURE__ */ new Date()).toISOString();
      const record = {
        name: request.name.trim(),
        type: request.type,
        // SQLite stores the file path in `database`; host/port stay empty so
        // the record shape (and every boot-time schema check) is unchanged.
        host: (request.host ?? "").trim(),
        port: request.port ?? defaultDbPort(request.type),
        database: request.database?.trim() || null,
        username: request.username?.trim() || null,
        ssl: request.ssl ?? "disabled",
        sshProfileId: request.sshProfileId || null,
        // Connect-time statement deadline (0 = unlimited, null = default);
        // omitted preserves the stored value for backwards-compatible callers.
        queryTimeoutMs: Object.hasOwn(request, "queryTimeoutMs") ? request.queryTimeoutMs : previous?.queryTimeoutMs ?? null,
        createdAt: previous?.createdAt ?? now,
        updatedAt: now
      };
      await table.put(dbProfileId, record);
      if (request.password !== void 0 && request.password.length > 0) {
        const refs2 = dbProfileCredentialRefs(dbProfileId);
        await this.ctx.credentials.set(credentialRef2(refs2.password), request.password);
      }
      return {
        ok: true,
        value: {
          profile: await this.dbProfilePublic(dbProfileId, record),
          credentialRefs: dbProfileCredentialRefs(dbProfileId)
        }
      };
    } catch (error) {
      return { ok: false, error: fail("db-profile-save-failed", error.message) };
    }
  }
  async dbProfileDelete(request) {
    try {
      const table = this.requireDbProfileTable();
      const record = table.get(request.dbProfileId);
      if (record === void 0) return { ok: true, value: { deleted: false } };
      const refs2 = dbProfileCredentialRefs(request.dbProfileId);
      await Promise.all(Object.values(refs2).map(async (ref) => await this.ctx.credentials.unset(credentialRef2(ref))));
      await table.delete(request.dbProfileId);
      return { ok: true, value: { deleted: true } };
    } catch (error) {
      return { ok: false, error: fail("db-profile-delete-failed", error.message) };
    }
  }
  async dbProfileConnect(request) {
    try {
      const record = this.requireDbProfileTable().get(request.dbProfileId);
      if (record === void 0) return { ok: false, error: fail("no-db-profile", `DB profile "${request.dbProfileId}" does not exist`) };
      const refs2 = dbProfileCredentialRefs(request.dbProfileId);
      const cred = await this.ctx.credentials.resolve(credentialRef2(refs2.password));
      let sshConnectionId = void 0;
      if (record.sshProfileId) {
        const sshConn = [...this.connections.values()].find((c) => c.profileId === record.sshProfileId);
        if (sshConn) {
          sshConnectionId = sshConn.id;
        } else {
          const sshResult = await this.profileConnect({ profileId: record.sshProfileId });
          if (!sshResult.ok) return sshResult;
          sshConnectionId = sshResult.value.connectionId;
        }
      }
      const result = await this.dbOps.connect({
        type: record.type,
        host: record.host,
        port: record.port,
        database: record.database ?? void 0,
        username: record.username ?? void 0,
        password: cred?.value,
        ssl: record.ssl,
        sshConnectionId,
        name: record.name,
        ...record.queryTimeoutMs !== null && record.queryTimeoutMs !== void 0 ? { queryTimeoutMs: record.queryTimeoutMs } : {}
      });
      if (!result.ok) return result;
      const dbRecord = this.dbOps.dbConnections.get(result.value.dbConnectionId);
      if (dbRecord) dbRecord.config.name = record.name;
      return result;
    } catch (error) {
      return { ok: false, error: fail("db-profile-connect-failed", error.message) };
    }
  }
  // ── Agent-facing helpers (called directly by tools, not over the wire) ────
  /**
   * Run one command over a dedicated exec channel on a connection. The
   * command line and its output are ALSO appended to the connection's shell
   * session buffers (if any), so the panel shows what the agent did.
   */
  /**
   * Run one command over a dedicated exec channel. No policy gate and no
   * terminal mirror: used by the batch channel, where the operator already
   * confirmed the command against a chosen server list. Returns raw output.
   */
  /**
   * Open one non-interactive exec channel and collect stdout/stderr until the
   * channel closes or the timeout fires (then the channel is closed and the
   * timeout flag set). Shared by the batch channel (raw) and the agent
   * ssh_exec path (mirrored into the panel terminal).
   */
  async collectExecOutput(client, command, timeoutMs) {
    const stream = await new Promise((resolve2, reject) => {
      client.exec(command, { pty: false }, (error, s) => {
        if (error) reject(error);
        else resolve2(s);
      });
    });
    const state = { exitCode: null, stdout: "", stderr: "", truncated: false, timedOut: false };
    let settle = () => {
    };
    const timer = setTimeout(() => {
      state.timedOut = true;
      settle();
      try {
        stream.close();
      } catch {
      }
    }, timeoutMs);
    try {
      await new Promise((resolve2) => {
        settle = resolve2;
        stream.on("data", (chunk) => {
          const result = appendCapped(state.stdout, chunk.toString("utf8"), this.config.maxCommandOutputBytes);
          state.stdout = result.text;
          state.truncated ||= result.truncated;
        });
        stream.stderr.on("data", (chunk) => {
          const result = appendCapped(state.stderr, chunk.toString("utf8"), this.config.maxCommandOutputBytes);
          state.stderr = result.text;
          state.truncated ||= result.truncated;
        });
        stream.on("close", (code) => {
          state.exitCode = typeof code === "number" ? code : null;
          settle();
        });
        stream.on("error", () => {
          state.streamError = true;
          settle();
        });
      });
    } finally {
      clearTimeout(timer);
    }
    return state;
  }
  async execRawOnClient(client, command, timeoutMs = 3e4) {
    try {
      return { ok: true, value: await this.collectExecOutput(client, command, timeoutMs) };
    } catch (error) {
      return { ok: false, error: fail("exec-failed", error.message) };
    }
  }
  /**
   * One-time probe of the connection's login shell — the binary sshd runs for
   * exec channels — cached on the connection record. `echo $SHELL` is a bare
   * variable expansion valid in every shell family, so the probe itself never
   * breaks fish/csh; unknown or exotic families keep the plain-exec behavior.
   * A transient probe failure clears itself so a later exec can retry.
   */
  resolveLoginShell(conn) {
    if (conn.loginShell !== void 0) return Promise.resolve(conn.loginShell);
    if (conn.loginShellProbe === void 0) {
      conn.loginShellProbe = this.collectExecOutput(conn.client, "echo $SHELL", 1e4).then((state) => {
        const name = state.stdout.trim().split("/").pop() ?? "";
        if (state.timedOut && state.stdout === "" && state.exitCode === null) conn.execStalled = true;
        else if (name.length > 0) conn.execStalled = false;
        conn.loginShell = name.length > 0 ? name.toLowerCase() : null;
      }).catch(() => {
        conn.loginShellProbe = void 0;
      });
    }
    return conn.loginShellProbe.then(() => conn.loginShell);
  }
  async execOnConnection(connectionId, command, timeoutMs = 3e4, _retried = false, approvalToken) {
    const policy = this.resolveExecPolicy(connectionId);
    const decision = assessShellCommand(command, policy);
    let trashScript = null;
    if (!decision.ok) {
      if (decision.category === CATEGORY_DELETE_FILES) {
        const parsed = parseSimpleDeleteCommand(command);
        if (parsed) trashScript = buildTrashCommand(parsed.targets);
      }
      if (!(approvalToken !== void 0 && this.consumeOperatorApproval(approvalToken, connectionId, command))) {
        return this.blockedExecResult(connectionId, command, t(decision.category ?? decision.reason), policy);
      }
      if (trashScript) {
        return await this.runPreparedExec(connectionId, trashScript, command, true, timeoutMs);
      }
    }
    const conn = this.connections.get(connectionId);
    if (conn && !conn.dead && conn.loginShell === void 0) await this.resolveLoginShell(conn);
    if (conn !== void 0 && conn.execStalled && !posixLoginShell(conn.loginShell)) {
      return this.cliExecOnConnection(conn, command, timeoutMs);
    }
    const result = await this.runPreparedExec(connectionId, command, command, false, timeoutMs);
    if (conn && result.ok && !result.value.timedOut) conn.execStalled = false;
    return result;
  }
  /**
   * Route to the interactive-terminal path when the connection has a live
   * PTY session; otherwise surface the plain-language "no terminal" error
   * (#33 P1) instead of a silent empty timeout.
   */
  async cliExecOnConnection(conn, command, timeoutMs = 3e4) {
    const session = [...conn.sessions].map((id) => this.sessions.get(id)).find((candidate) => candidate && candidate.exited === null && candidate.stream !== null);
    if (!session) {
      return {
        ok: false,
        error: fail("cli-no-terminal", t("\u8BE5\u8BBE\u5907\u4E0D\u652F\u6301 exec \u901A\u9053\uFF08\u7F51\u7EDC CLI \u8BBE\u5907\uFF0C\u5982\u534E\u4E3A VRP / \u534E\u4E09 Comware\uFF09\uFF0C\u4E14\u5F53\u524D\u6CA1\u6709\u6253\u5F00\u7684\u4EA4\u4E92\u7EC8\u7AEF\u3002\u8BF7\u5148\u5728\u53F3\u4FA7 SSH \u9762\u677F\u6253\u5F00\u8BE5\u8BBE\u5907\u7684\u7EC8\u7AEF\uFF0C\u518D\u91CD\u8BD5 ssh_exec\uFF1B\u6216\u5728\u7EC8\u7AEF\u624B\u52A8\u6267\u884C\u547D\u4EE4\u3002"))
      };
    }
    return this.cliExecOnSession(conn, session, command, timeoutMs);
  }
  /**
   * Run one command on a network-CLI device by typing it into the interactive
   * terminal (#33). The device contract is "one line, one command, back to
   * the prompt", so completion is the prompt returning, not a channel close.
   * The command appears in the operator's terminal — intentional: the
   * operator sees what the agent typed. The destructive-command deny-list
   * has already run for this command in execOnConnection; this path adds the
   * format gate and its own serialization (one CLI query per connection).
   */
  async cliExecOnSession(conn, session, command, timeoutMs = 3e4) {
    if (conn.cliBusy) {
      return { ok: false, error: fail("cli-busy", t("\u8BE5\u7F51\u7EDC\u8BBE\u5907\u7684\u4E0A\u4E00\u6761\u67E5\u8BE2\u5C1A\u672A\u5B8C\u6210\uFF0C\u8BF7\u7A0D\u5019\u518D\u8BD5")) };
    }
    const screened = sanitizeCliCommand(command);
    if (!screened.ok) {
      return { ok: false, error: fail("cli-invalid-command", t(`\u65E0\u6CD5\u5728\u7EC8\u7AEF\u6267\u884C\u8BE5\u547D\u4EE4\uFF1A${screened.reason}`)) };
    }
    const cliCommand = screened.value;
    const promptLine = extractCliPrompt(session.buffer.slice(-1500));
    if (!promptLine) {
      return { ok: false, error: fail("cli-prompt-unrecognized", t("\u672A\u80FD\u5728\u7EC8\u7AEF\u5C3E\u90E8\u8BC6\u522B\u7F51\u7EDC CLI \u63D0\u793A\u7B26\uFF08\u652F\u6301 VRP/Comware \u7684 <\u4E3B\u673A\u540D> \u4E0E [\u89C6\u56FE\u540D]\uFF0CCisco \u7684 \u4E3B\u673A\u540D> \u4E0E \u4E3B\u673A\u540D#\uFF09\u3002\u8BF7\u786E\u8BA4\u7EC8\u7AEF\u7A7A\u95F2\u5E76\u505C\u5728\u63D0\u793A\u7B26\u4E0A\u540E\u91CD\u8BD5\u3002")) };
    }
    const startedAt = (/* @__PURE__ */ new Date()).toISOString();
    const startedAtMs = Date.now();
    conn.cliBusy = true;
    const maxBytes = this.config.maxCommandOutputBytes;
    let collected = "";
    let truncated = false;
    const onData = (chunk) => {
      const next = collected + chunk.toString("utf8");
      if (Buffer.byteLength(next, "utf8") > maxBytes) truncated = true;
      collected = tailCapped(next, maxBytes);
    };
    try {
      session.stream.on("data", onData);
      session.stream.write(`${cliCommand}\r`);
      session.inputLine = "";
      session.inputKnown = true;
      const deadline = startedAtMs + timeoutMs;
      let pages = 0;
      for (; ; ) {
        await new Promise((resolve2) => setTimeout(resolve2, 80));
        const text = collected;
        if (promptReturned(text, promptLine)) break;
        if (cliPageRequested(text)) {
          if (pages >= 200) {
            return { ok: false, error: fail("cli-paging-loop", t("\u7EC8\u7AEF\u5206\u9875\u8BF7\u6C42\u8D85\u8FC7 200 \u6B21\uFF0C\u67E5\u8BE2\u5DF2\u4E2D\u6B62")) };
          }
          pages += 1;
          session.stream.write(" ");
          continue;
        }
        if (Date.now() >= deadline) {
          const stdout2 = stripCliOutput(text, promptLine, cliCommand, { timedOut: true });
          return {
            ok: true,
            value: {
              exitCode: null,
              stdout: stdout2,
              stderr: "",
              cwd: null,
              commandId: `cli-${randomUUID5()}`,
              startedAt,
              finishedAt: (/* @__PURE__ */ new Date()).toISOString(),
              durationMs: Date.now() - startedAtMs,
              truncated,
              timedOut: true
            }
          };
        }
      }
      const stdout = stripCliOutput(collected, promptLine, cliCommand);
      return {
        ok: true,
        value: {
          exitCode: null,
          stdout,
          stderr: "",
          cwd: null,
          commandId: `cli-${randomUUID5()}`,
          startedAt,
          finishedAt: (/* @__PURE__ */ new Date()).toISOString(),
          durationMs: Date.now() - startedAtMs,
          truncated,
          timedOut: false
        }
      };
    } finally {
      session.stream.removeListener("data", onData);
      conn.cliBusy = false;
    }
  }
  async runPreparedExec(connectionId, prepared, displayCommand, trashRun, timeoutMs = 3e4) {
    const conn = this.connections.get(connectionId);
    if (conn === void 0) return { ok: false, error: fail("no-connection", `connection "${connectionId}" does not exist`) };
    if (!await this.ensureAlive(conn)) {
      return { ok: false, error: fail("connection-lost", `connection "${connectionId}" is down and could not be re-established`) };
    }
    const shell = await this.resolveLoginShell(conn);
    const sent = posixLoginShell(shell) ? buildCwdAwareCommand(prepared) : prepared;
    const commandId = randomUUID5();
    const startedAt = (/* @__PURE__ */ new Date()).toISOString();
    const startedAtMs = Date.now();
    const client = conn.client;
    let state;
    try {
      state = await this.collectExecOutput(client, sent, timeoutMs);
    } catch (error) {
      if (conn.dead || conn.client !== client) {
        return { ok: false, error: fail("exec-outcome-unknown", t("SSH \u5728\u6536\u5230\u547D\u4EE4\u7ED3\u679C\u524D\u65AD\u5F00\u3002\u6267\u884C\u7ED3\u679C\u672A\u77E5\uFF0C\u8BF7\u68C0\u67E5\u8FDC\u7AEF\u72B6\u6001\u540E\u518D\u51B3\u5B9A\u662F\u5426\u91CD\u8BD5\u3002")) };
      }
      return { ok: false, error: fail("exec-failed", error.message) };
    }
    if (!state.timedOut && state.exitCode === null && (conn.dead || conn.client !== client || state.streamError)) {
      return { ok: false, error: fail("exec-outcome-unknown", t("SSH \u5728\u6536\u5230\u547D\u4EE4\u7ED3\u679C\u524D\u65AD\u5F00\u3002\u6267\u884C\u7ED3\u679C\u672A\u77E5\uFF0C\u8BF7\u68C0\u67E5\u8FDC\u7AEF\u72B6\u6001\u540E\u518D\u51B3\u5B9A\u662F\u5426\u91CD\u8BD5\u3002")) };
    }
    const { cwd, stdout: execStdout } = extractExecCwd(state.stdout);
    let stdout = execStdout;
    let trashEvents = null;
    if (trashRun) {
      const parsed = parseTrashOutput(execStdout);
      stdout = parsed.stdout;
      trashEvents = parsed.events.filter((event) => event.event !== "purged");
    }
    const { stderr } = state;
    if (state.exitCode === 125 && cwd === null && stderr.startsWith(EXEC_CWD_ERROR_PREFIX)) {
      return { ok: false, error: fail("cwd-unavailable", stderr.trim()) };
    }
    const warning = execEchoWarning(cwd);
    const display = normalizeTerminalEol(`${warning ? `${warning}
` : ""}$ ${displayCommand}
${stdout}${stderr.length > 0 ? stderr : ""}`).replace(/(?:\r\n)+$/, "");
    for (const sessionId of conn.sessions) {
      const session = this.sessions.get(sessionId);
      if (session && session.exited === null) {
        const prompt = session.lastPrompt ?? this.fallbackPrompt(conn);
        this.appendSessionOutput(session, `${display}\r
${prompt}`, { capture: false, observePrompt: false });
      }
    }
    const value = {
      exitCode: state.exitCode,
      stdout,
      stderr,
      cwd,
      display,
      commandId,
      startedAt,
      finishedAt: (/* @__PURE__ */ new Date()).toISOString(),
      durationMs: Date.now() - startedAtMs,
      truncated: state.truncated,
      timedOut: state.timedOut
    };
    if (trashEvents !== null && trashEvents.length > 0) {
      value.trashed = trashEvents.map((event) => event.event === "moved" ? { original: event.original, trashPath: event.trashPath } : { original: event.original });
    }
    return { ok: true, value };
  }
  /**
   * Build the ssh_exec result for a blocked destructive command that carried
   * no valid operator approval voucher. Since the ask flow replaced the
   * confirmation cards this is a pure deny path — nothing is queued anywhere;
   * the agent is expected to stop retrying and let the operator act.
   */
  blockedExecResult(connectionId, command, reason, policy = null) {
    const now = (/* @__PURE__ */ new Date()).toISOString();
    return {
      blocked: true,
      value: {
        exitCode: null,
        stdout: "",
        stderr: "",
        cwd: null,
        commandId: "(blocked)",
        startedAt: now,
        finishedAt: now,
        durationMs: 0,
        truncated: false,
        timedOut: false,
        blocked: true,
        reason,
        command,
        // The tier that produced this rejection, so the agent can tell the
        // operator what to relax instead of retrying blindly.
        ...policy ? { policy: policy.mode, policySource: policy.source } : {}
      }
    };
  }
  /** Send raw input into every live shell session of a connection. */
  writeToConnection(connectionId, input) {
    const conn = this.connections.get(connectionId);
    if (conn === void 0) return { ok: false, error: fail("no-connection", `connection "${connectionId}" does not exist`) };
    const policy = this.resolveExecPolicy(connectionId);
    let written = 0;
    let blockedReason = null;
    for (const sessionId of conn.sessions) {
      const session = this.sessions.get(sessionId);
      if (session && session.exited === null && session.stream !== null) {
        try {
          const guarded = this.prepareTerminalInput(session, input, policy);
          if (guarded.forwarded) session.stream.write(guarded.forwarded);
          written += guarded.forwarded.length;
          blockedReason ??= guarded.blockedReason;
        } catch {
        }
      }
    }
    if (blockedReason) return { ok: false, error: fail("unsafe-command", blockedReason) };
    return { ok: true, value: { written } };
  }
  /** Add a local policy notice to the same buffer rendered by the terminal. */
  appendTerminalNotice(session, message) {
    this.appendSessionOutput(session, `\r
\x1B[33m${t(POLICY_NOTICE_PREFIX)} ${message}\x1B[0m\r
`);
  }
  /**
   * Preserve normal terminal editing, but submit a line only after host-side
   * policy approval. A denied line is cleared with Ctrl-U before the shell can
   * execute it. History navigation and tab completion fail closed as well.
   */
  prepareTerminalInput(session, text, policy = null) {
    session.inputRevision = (session.inputRevision ?? 0) + 1;
    const { forwarded, blockedReason } = processTerminalInput(session, text, (line) => assessShellCommand(line, policy ?? void 0));
    if (blockedReason !== null) this.appendTerminalNotice(session, blockedReason);
    return { forwarded, blockedReason };
  }
  /**
   * Keep the local input-line mirror in sync with raw operator input written
   * directly to the PTY (the interactive browser terminal path). The agent's
   * prepareTerminalInput() gate relies on this mirror; without syncing it
   * here, a human-typed destructive line would be invisible to the gate and a
   * later agent-driven Enter could submit it. Mirrors the per-char tracking of
   * prepareTerminalInput but never blocks or rewrites — the operator is trusted
   * on this path, only the mirror is kept honest.
   */
  updateInputMirror(session, text) {
    session.inputRevision = (session.inputRevision ?? 0) + 1;
    if (typeof text !== "string") return;
    if (session.inputLine === void 0) session.inputLine = "";
    if (session.inputKnown === void 0) session.inputKnown = true;
    processTerminalInput(session, text, null);
  }
  /** Current buffered text of a connection's first live shell session. */
  readConnectionOutput(connectionId, mode) {
    const conn = this.connections.get(connectionId);
    if (conn === void 0) return { ok: false, error: fail("no-connection", `connection "${connectionId}" does not exist`) };
    const first = [...conn.sessions].map((id) => this.sessions.get(id)).find((s) => s !== void 0 && s.exited === null);
    if (first === void 0) {
      return { ok: true, value: { data: "", hasSession: false, truncated: false, redacted: false } };
    }
    let data = first.captureBuffer;
    let truncated = first.captureHasDropped === true;
    if (mode !== "tail") {
      const previous = first.lastReadRedacted;
      const baseline = first.lastReadRaw;
      const pending = first.capturePendingBuffer ?? "";
      const canContinue = typeof baseline === "string" && !first.capturePendingTruncated;
      const raw = canContinue ? baseline + pending : first.captureBuffer;
      const complete = redactForModel(raw).text;
      data = canContinue && typeof previous === "string" && complete.startsWith(previous) ? complete.slice(previous.length) : complete;
      truncated = !canContinue && (first.capturePendingTruncated || first.captureHasDropped === true);
      first.lastReadRaw = tailCapped(raw, this.config.maxCaptureBytes);
      first.lastReadRedacted = redactForModel(first.lastReadRaw).text;
      first.capturePendingBuffer = "";
      first.capturePendingTruncated = false;
    }
    const redaction = redactForModel(data);
    return {
      ok: true,
      value: {
        data: redaction.text,
        hasSession: true,
        truncated,
        redacted: redaction.redacted
      }
    };
  }
  /**
   * Select the connection represented by the right-side terminal. For a
   * single connection, fall back to it so a normal conversational request
   * never has to expose an implementation-only UUID to the user.
   */
  resolveConnection(connectionId, conversationId = currentToolConversationId()) {
    const pinned = this.pinnedTarget(conversationId);
    if (pinned !== void 0) {
      if (connectionId !== void 0 && connectionId !== pinned) {
        return { ok: false, error: fail("conversation-target-mismatch", t("\u6B64\u5BF9\u8BDD\u5DF2\u56FA\u5B9A SSH \u76EE\u6807\u3002\u8BF7\u5728 SSH \u7EC8\u7AEF\u66F4\u6362\u6216\u53D6\u6D88\u56FA\u5B9A\u3002")) };
      }
      const connection = this.connections.get(pinned);
      if (connection === void 0 || connection.dead || connection.closing) {
        return { ok: false, error: fail("conversation-target-offline", t("\u6B64\u5BF9\u8BDD\u56FA\u5B9A\u7684 SSH \u76EE\u6807\u5DF2\u79BB\u7EBF\u3002\u8BF7\u5728 SSH \u7EC8\u7AEF\u91CD\u65B0\u9009\u62E9\u3002")) };
      }
      return { ok: true, connectionId: pinned, connection };
    }
    const resourceNames = this.savedResourceNameList();
    if (connectionId !== void 0) {
      const connection = this.connections.get(connectionId);
      if (connection !== void 0) return { ok: true, connectionId, connection };
      return { ok: false, error: fail("no-connection", noConnectionGuidance(connectionId, resourceNames, this.agentAutoConnect)) };
    }
    if (this.activeConnectionId !== null) {
      const connection = this.connections.get(this.activeConnectionId);
      if (connection !== void 0) {
        return { ok: true, connectionId: this.activeConnectionId, connection };
      }
      this.activeConnectionId = null;
    }
    if (this.connections.size === 1) {
      const [resolvedId, connection] = this.connections.entries().next().value;
      return { ok: true, connectionId: resolvedId, connection };
    }
    if (this.connections.size === 0) {
      return { ok: false, error: fail("no-connection", noConnectionGuidance(void 0, resourceNames, this.agentAutoConnect)) };
    }
    return { ok: false, error: fail("connection-selection-required", "multiple SSH connections are open; select a server in the SSH panel or provide connection_id") };
  }
  // ── SFTP (file management) ─────────────────────────────────────────────────
  /** Lazily open (or reuse) the sftp subsystem of a connection. */
  async requireSftp(connection, retried = false) {
    if (connection.sftp !== null) return { ok: true, sftp: connection.sftp };
    if (!await this.ensureAlive(connection)) {
      return { ok: false, error: fail("connection-lost", `connection "${connection.id}" is down and could not be re-established`) };
    }
    try {
      const sftp = await new Promise((resolve2, reject) => {
        connection.client.sftp((error, s) => {
          if (error) reject(error);
          else resolve2(s);
        });
      });
      connection.sftp = sftp;
      return { ok: true, sftp };
    } catch (error) {
      if (!retried && connection.dead && await this.ensureAlive(connection)) {
        return this.requireSftp(connection, true);
      }
      return { ok: false, error: fail("sftp-failed", `could not open SFTP subsystem: ${error.message}`) };
    }
  }
  /** List one remote directory: entries with type, size, mtime, and mode. */
  async sftpList(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    const sftp = await this.requireSftp(selected.connection);
    if (!sftp.ok) return sftp;
    const remotePath = request.path || ".";
    try {
      const entries = await new Promise((resolve2, reject) => {
        sftp.sftp.readdir(remotePath, (error, list) => {
          if (error) reject(error);
          else resolve2(list);
        });
      });
      const items = await Promise.all(entries.map(async (entry) => {
        const kind = entry.attrs.mode & 61440;
        let isDirectory = kind === 16384;
        if (kind === 40960) {
          const entryPath = remotePath === "/" ? `/${entry.filename}` : `${remotePath.replace(/\/+$/, "")}/${entry.filename}`;
          try {
            const attrs = await new Promise((resolve2, reject) => {
              sftp.sftp.stat(entryPath, (error, value) => error ? reject(error) : resolve2(value));
            });
            isDirectory = (attrs.mode & 61440) === 16384;
          } catch {
          }
        }
        return {
          name: entry.filename,
          isDirectory,
          size: entry.attrs.size,
          mtime: entry.attrs.mtime * 1e3,
          mode: entry.attrs.mode
        };
      }));
      return { ok: true, value: { path: remotePath, entries: items } };
    } catch (error) {
      return { ok: false, error: fail("sftp-list-failed", `${remotePath}: ${error.message}`) };
    }
  }
  /** Stat one remote path. */
  async sftpStat(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    const sftp = await this.requireSftp(selected.connection);
    if (!sftp.ok) return sftp;
    try {
      const attrs = await new Promise((resolve2, reject) => {
        sftp.sftp.stat(request.path, (error, a) => {
          if (error) reject(error);
          else resolve2(a);
        });
      });
      return {
        ok: true,
        value: {
          path: request.path,
          isDirectory: (attrs.mode & 61440) === 16384,
          size: attrs.size,
          mtime: attrs.mtime * 1e3,
          mode: attrs.mode
        }
      };
    } catch (error) {
      return { ok: false, error: fail("sftp-stat-failed", `${request.path}: ${error.message}`) };
    }
  }
  /** Read a remote file as base64 (bounded; large files spill a hint). */
  async sftpReadFile(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    const sftp = await this.requireSftp(selected.connection);
    if (!sftp.ok) return sftp;
    const maxBytes = request.maxBytes ?? MAX_FILE_READ_BYTES;
    const chunks = [];
    let total = 0;
    try {
      const stream = sftp.sftp.createReadStream(request.path);
      const done = new Promise((resolve2, reject) => {
        stream.on("data", (chunk) => {
          const remaining = maxBytes - total;
          if (remaining > 0) {
            chunks.push(chunk.length <= remaining ? chunk : chunk.subarray(0, remaining));
          }
          total += chunk.length;
        });
        stream.on("end", resolve2);
        stream.on("error", reject);
      });
      await done;
      const truncated = total > maxBytes;
      const data = Buffer.concat(chunks).toString("base64");
      return { ok: true, value: { path: request.path, data, truncated, bytes: total } };
    } catch (error) {
      return { ok: false, error: fail("sftp-read-failed", `${request.path}: ${error.message}`) };
    }
  }
  /** Write base64 content to a remote file. */
  async sftpWriteFile(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    const sftp = await this.requireSftp(selected.connection);
    if (!sftp.ok) return sftp;
    try {
      const buf = Buffer.from(request.data, "base64");
      await new Promise((resolve2, reject) => {
        const stream = sftp.sftp.createWriteStream(request.path);
        stream.on("close", resolve2);
        stream.on("error", reject);
        stream.end(buf);
      });
      return { ok: true, value: { path: request.path, bytes: buf.length } };
    } catch (error) {
      return { ok: false, error: fail("sftp-write-failed", `${request.path}: ${error.message}`) };
    }
  }
  async sftpEditorSave(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    const sftp = await this.requireSftp(selected.connection);
    if (!sftp.ok) return sftp;
    try {
      const value = await saveEditorFile(sftp.sftp, request.path, Buffer.from(request.expected, "base64"), Buffer.from(request.data, "base64"));
      return { ok: true, value };
    } catch (error) {
      return { ok: false, error: fail("editor-save-failed", error.message) };
    }
  }
  // ── Streaming file plane (workbench S6 patch) ──────────────────────────────
  // HTTP byte routes over this service's own connections: callers address an
  // existing connectionId, so profile/credential/connection/host-key lifecycle
  // is fully reused and the ssh2 Client never leaves this class. Errors mirror
  // the typert business envelope ({ok:false,error:{code,message}}) with an HTTP
  // status for the transport-level outcome; success replies are {ok:true,value}.
  /** Route entry: auth fence first, then path/method dispatch. */
  handleStreamRoute(req, res, connection, peer) {
    const rejection = typeof connection?.requestRejection === "function" ? connection.requestRejection(req) : peer?.signal?.aborted === false ? void 0 : 401;
    if (rejection !== void 0) {
      res.writeHead(rejection, { "content-type": "text/plain; charset=utf-8" });
      res.end(rejection === 401 ? "unauthorized" : "forbidden");
      return;
    }
    let url;
    try {
      url = new URL(req.url ?? "/", "http://localhost");
    } catch {
      this.streamJson(res, 400, "bad-request", "invalid request URL");
      return;
    }
    const connectionId = url.searchParams.get("connectionId");
    if (connectionId === null || connectionId === "") {
      this.streamJson(res, 400, "bad-request", "connectionId query parameter is required");
      return;
    }
    if (url.pathname === `${STREAM_ROUTE_PREFIX}/file`) {
      if (req.method === "GET") return this.streamGuard(res, this.streamDownloadFile(req, res, url, connectionId));
      if (req.method === "PUT") return this.streamGuard(res, this.streamUploadFile(req, res, url, connectionId));
    } else if (url.pathname === `${STREAM_ROUTE_PREFIX}/verification` && req.method === "GET") {
      const progress = this.downloadVerifications?.get(url.searchParams.get("id"));
      if (!progress || progress.connectionId !== connectionId) {
        this.streamJson(res, 404, "verification-unavailable", "Download verification is not active");
        return;
      }
      res.writeHead(200, { "content-type": "application/json", "cache-control": "no-store" });
      res.end(JSON.stringify({ bytes: progress.bytes, total: progress.total }));
      return;
    } else if (url.pathname === `${STREAM_ROUTE_PREFIX}/archive` && req.method === "GET") {
      this.streamJson(res, 501, "archive-unavailable", "archive streaming is disabled until SFTP namespace-safe archiving is available");
      return;
    }
    this.streamJson(res, 405, "method-not-allowed", `${req.method} ${url.pathname} is not served`, { allow: "GET, PUT" });
  }
  /** Last-resort guard: unexpected throw → 502 envelope (or truncated body). */
  streamGuard(res, promise) {
    promise.catch((error) => {
      this.streamJson(res, 502, "stream-failed", error instanceof Error ? error.message : String(error));
    });
  }
  /** Business-envelope JSON reply (only valid before any body byte is sent). */
  streamJson(res, status, code, message, headers = {}) {
    if (res.destroyed || res.headersSent || res.writableEnded) {
      if (!res.destroyed) res.destroy();
      return;
    }
    res.writeHead(status, { "content-type": "application/json", ...headers });
    res.end(JSON.stringify({ ok: false, error: { code, message } }));
  }
  /** resolveConnection/requireSftp failure → 404 (gone) or 502 (transport). */
  streamReplyFailure(res, failure) {
    const code = failure?.error?.code ?? "stream-failed";
    const message = failure?.error?.message ?? "streaming file operation failed";
    this.streamJson(res, code === "no-connection" || code === "connection-lost" ? 404 : 502, code, message);
  }
  /** Connection + live SFTP subsystem, or a mapped error reply and null. */
  async streamPrepareSftp(res, connectionId) {
    const selected = this.resolveConnection(connectionId);
    if (!selected.ok) {
      this.streamReplyFailure(res, selected);
      return null;
    }
    const sftp = await this.requireSftp(selected.connection);
    if (!sftp.ok) {
      this.streamReplyFailure(res, sftp);
      return null;
    }
    return { connection: selected.connection, sftp: sftp.sftp };
  }
  /** stat → attrs, or a 404/502 reply and null (not-found by message, sftpList convention). */
  async streamStat(res, sftp, remotePath) {
    try {
      return await new Promise((resolve2, reject) => {
        sftp.stat(remotePath, (error, attrs) => error ? reject(error) : resolve2(attrs));
      });
    } catch (error) {
      this.streamJson(res, /No such file/i.test(error.message) ? 404 : 502, "sftp-stat-failed", `${remotePath}: ${error.message}`);
      return null;
    }
  }
  /**
   * Await the ssh2 stream 'open' event (SFTP ReadStream and WriteStream both
   * emit it) so handle-open failures stay replyable as JSON envelopes.
   * @returns the open error, or null on success.
   */
  streamAwaitOpen(stream) {
    return new Promise((resolve2) => {
      let settled = false;
      stream.once("open", () => {
        if (!settled) {
          settled = true;
          resolve2(null);
        }
      });
      stream.once("error", (error) => {
        if (!settled) {
          settled = true;
          resolve2(error);
        }
      });
    });
  }
  /**
   * Active streaming-upload registry keyed by connectionId. A cancelled PUT can
   * go unobserved by request events (unread body masks the client FIN), so
   * connection teardown sweeps the registry to destroy SFTP write streams and
   * reply 502 — no handler outlives its SSH connection.
   */
  trackStreamUpload(connectionId, entry) {
    this.streamUploads ??= /* @__PURE__ */ new Map();
    let set = this.streamUploads.get(connectionId);
    if (set === void 0) {
      set = /* @__PURE__ */ new Set();
      this.streamUploads.set(connectionId, set);
    }
    set.add(entry);
  }
  untrackStreamUpload(connectionId, entry) {
    const set = this.streamUploads?.get(connectionId);
    if (set === void 0) return;
    set.delete(entry);
    if (set.size === 0) this.streamUploads.delete(connectionId);
  }
  sweepStreamUploads(connectionId, reason) {
    const set = this.streamUploads?.get(connectionId);
    if (set === void 0) return;
    this.streamUploads.delete(connectionId);
    for (const entry of [...set]) {
      try {
        entry.cancel(reason);
      } catch {
      }
    }
  }
  /** GET /ssh-ops/stream/file?connectionId&path — unbounded raw-byte download. */
  async streamDownloadFile(req, res, url, connectionId) {
    const remotePath = url.searchParams.get("path");
    if (remotePath === null || remotePath === "") {
      this.streamJson(res, 400, "bad-path", "path query parameter is required");
      return;
    }
    const prepared = await this.streamPrepareSftp(res, connectionId);
    if (prepared === null) return;
    const attrs = await this.streamStat(res, prepared.sftp, remotePath);
    if (attrs === null) return;
    if ((attrs.mode & 61440) === 16384) {
      this.streamJson(res, 400, "is-directory", `${remotePath}: directories download through ${STREAM_ROUTE_PREFIX}/archive`);
      return;
    }
    const offsetText = url.searchParams.get("offset") ?? "0";
    const offset = Number(offsetText);
    if (!/^\d+$/.test(offsetText) || !Number.isSafeInteger(offset) || offset < 0 || offset > attrs.size || offset > 0 && url.searchParams.get("verify") !== "sha256") {
      this.streamJson(res, 400, "bad-offset", "Invalid download offset");
      return;
    }
    let digest;
    if (url.searchParams.get("verify") === "sha256") {
      const controller = new AbortController();
      const verificationId = url.searchParams.get("verificationId") ?? "";
      const verifications = this.downloadVerifications ??= /* @__PURE__ */ new Map();
      const tracked = /^[a-f0-9-]{36}$/.test(verificationId) && verifications.size < 128 && !verifications.has(verificationId);
      const progress = { connectionId, bytes: 0, total: 0 };
      if (tracked) verifications.set(verificationId, progress);
      const onClose = () => controller.abort(new Error("Download cancelled"));
      res.once("close", onClose);
      try {
        const { connection, sftp } = prepared;
        const profile = connection?.profileId && this.profileTable?.get(connection.profileId);
        if (profile?.downloadRemoteHash && (attrs.mode & 61440) === 32768 && findReusableProfileConnection([connection], connection.profileId, { reuseExisting: true, target: profile })) {
          digest = await readRemoteDigest(connection.client, sftp, remotePath, {
            signal: controller.signal,
            timeoutMs: DOWNLOAD_REMOTE_HASH_TIMEOUT_MS,
            canonicalize: true
          });
        }
        if (digest == null) {
          controller.signal.throwIfAborted();
          progress.total = attrs.size;
          digest = await hashTransferStream(sftp.createReadStream(remotePath, { highWaterMark: STREAM_HIGH_WATER_MARK }), controller.signal, void 0, (bytes) => {
            progress.bytes = bytes;
          });
        }
      } catch (error) {
        if (!res.destroyed) this.streamJson(res, 502, "sftp-hash-failed", error.message);
        return;
      } finally {
        res.removeListener("close", onClose);
        if (tracked) verifications.delete(verificationId);
      }
      if (res.destroyed) return;
      const expected = url.searchParams.get("expectedSha256");
      if (offset > 0 && (!expected || expected !== digest)) {
        this.streamJson(res, 409, "source-changed", "Remote file changed; resume refused");
        return;
      }
    }
    const stream = prepared.sftp.createReadStream(remotePath, { highWaterMark: STREAM_HIGH_WATER_MARK, ...offset ? { start: offset } : {} });
    const openError = await this.streamAwaitOpen(stream);
    if (openError !== null) {
      stream.destroy();
      this.streamJson(res, /No such file/i.test(openError.message) ? 404 : 502, "sftp-read-failed", `${remotePath}: ${openError.message}`);
      return;
    }
    res.writeHead(200, {
      "content-type": "application/octet-stream",
      "content-length": String(attrs.size - offset),
      "x-file-size": String(attrs.size),
      "x-download-offset": String(offset),
      ...digest ? { "x-content-sha256": digest } : {},
      "cache-control": "no-store, no-transform"
    });
    let destroyed = false;
    const destroy = () => {
      if (destroyed) return;
      destroyed = true;
      stream.destroy();
    };
    res.on("close", destroy);
    stream.on("error", (error) => {
      destroy();
      this.ctx.logger.warn(new Error(`ssh-ops stream download failed: ${remotePath}: ${error.message}`));
      if (!res.writableEnded) res.destroy();
    });
    stream.pipe(res);
  }
  /**
   * PUT /ssh-ops/stream/file?connectionId&path[&overwrite=false][&onCancel=keep]
   * — unbounded raw-byte upload with OS-level backpressure. Cancel = request
   * socket closing before the body ends: destroy the temporary SFTP stream
   * and remove only that temporary file. The destination is replaced only
   * after the complete upload closes and its rename succeeds.
   */
  async streamUploadFile(req, res, url, connectionId) {
    const remotePath = url.searchParams.get("path");
    if (remotePath === null || remotePath === "") {
      this.streamJson(res, 400, "bad-path", "path query parameter is required");
      return;
    }
    const overwrite = url.searchParams.get("overwrite") !== "false";
    const keepPartial = url.searchParams.get("onCancel") === "keep";
    const partialPath = `${remotePath}.dsh-upload-${randomUUID5()}.tmp`;
    const prepared = await this.streamPrepareSftp(res, connectionId);
    if (prepared === null) return;
    const targetExists = async () => {
      try {
        await this.sftpDeadline(this.sftpCall(prepared, (cb) => prepared.sftp.lstat(remotePath, cb)));
        return true;
      } catch (error) {
        if (error.code === 2 || error.code === "ENOENT") return false;
        throw error;
      }
    };
    if (!overwrite) {
      if (await targetExists()) {
        this.streamJson(res, 409, "target-exists", `${remotePath}: already exists (overwrite=false)`);
        return;
      }
    }
    const out = prepared.sftp.createWriteStream(partialPath, { highWaterMark: STREAM_HIGH_WATER_MARK, autoClose: false });
    const openError = await this.streamAwaitOpen(out);
    if (openError !== null) {
      out.destroy();
      try {
        await this.removeSftpPartial(prepared, partialPath);
      } catch (cleanupError) {
        this.streamJson(res, 502, "sftp-cleanup-failed", `${partialPath}: ${cleanupError.message}`);
        return;
      }
      this.streamJson(res, 502, "sftp-write-failed", `${remotePath}: ${openError.message}`);
      return;
    }
    let bytes = 0;
    let ended = false;
    let settled = false;
    let discarded = false;
    let pendingWrite = false;
    const uploadAbort = new AbortController();
    const socket = req.socket;
    const onIdle = () => {
      discard("socket idle timeout");
      try {
        res.destroy();
      } catch {
      }
    };
    try {
      socket.setTimeout(STREAM_IDLE_TIMEOUT_MS, onIdle);
    } catch {
    }
    const finalizeIo = () => {
      try {
        socket.setTimeout(0);
        socket.removeListener("timeout", onIdle);
      } catch {
      }
      this.untrackStreamUpload(connectionId, registryEntry);
    };
    const discard = async (reason) => {
      if (settled || discarded) return;
      discarded = true;
      uploadAbort.abort();
      finalizeIo();
      try {
        req.pause();
      } catch {
      }
      out.destroy();
      if (!keepPartial) {
        try {
          await this.removeSftpPartial(prepared, partialPath);
        } catch (cleanupError) {
          this.streamJson(res, 502, "sftp-cleanup-failed", `${partialPath}: ${cleanupError.message}`);
          return;
        }
      }
      this.streamJson(res, 502, "upload-cancelled", `${remotePath}: ${reason}`);
    };
    const registryEntry = { path: remotePath, cancel: (reason) => {
      void discard(reason);
    } };
    this.trackStreamUpload(connectionId, registryEntry);
    if (prepared.connection.streamUploadSweepClient !== prepared.connection.client) {
      prepared.connection.streamUploadSweepClient = prepared.connection.client;
      prepared.connection.client.once("close", () => {
        this.sweepStreamUploads(connectionId, "ssh connection closed");
      });
    }
    req.on("aborted", () => discard("client aborted the request"));
    req.on("error", (error) => discard(`request error: ${error.message}`));
    req.on("close", () => {
      if (!ended && !settled) discard("client closed the request early");
    });
    res.on("close", () => {
      if (!settled && !res.writableEnded) discard("client disconnected before completion");
    });
    out.on("error", async (error) => {
      if (settled || discarded) return;
      settled = true;
      finalizeIo();
      try {
        req.destroy();
      } catch {
      }
      try {
        await this.removeSftpPartial(prepared, partialPath);
      } catch (cleanupError) {
        this.streamJson(res, 502, "sftp-cleanup-failed", `${partialPath}: ${cleanupError.message}`);
        return;
      }
      this.streamJson(res, 502, "sftp-write-failed", `${remotePath}: ${error.message}`);
    });
    out.on("finish", () => out.destroy());
    out.on("close", async () => {
      if (settled || discarded) return;
      try {
        if (!ended || !out.writableFinished) throw new Error("SFTP write stream closed before upload completed");
        if (!overwrite) {
          try {
            if (await targetExists()) throw Object.assign(new Error("Upload target already exists"), { code: "target-exists" });
            await this.sftpDeadline(this.sftpCall(prepared, (cb) => prepared.sftp.rename(partialPath, remotePath, cb)));
          } catch (error) {
            if (error.code === "target-exists" || !await targetExists()) throw error;
            throw Object.assign(new Error("Upload target already exists"), { code: "target-exists" });
          }
        } else if (typeof prepared.sftp.ext_openssh_rename === "function") {
          try {
            await this.sftpCall(prepared, (cb) => prepared.sftp.ext_openssh_rename(partialPath, remotePath, cb));
          } catch (error) {
            if (error.message !== "Server does not support this extended request") throw error;
            await this.sftpCall(prepared, (cb) => prepared.sftp.rename(partialPath, remotePath, cb));
          }
        } else {
          await this.sftpCall(prepared, (cb) => prepared.sftp.rename(partialPath, remotePath, cb));
        }
      } catch (error) {
        settled = true;
        finalizeIo();
        try {
          await this.removeSftpPartial(prepared, partialPath);
        } catch (cleanupError) {
          this.streamJson(res, 502, "sftp-cleanup-failed", `${partialPath}: ${cleanupError.message}`);
          return;
        }
        const conflict = error.code === "target-exists";
        this.streamJson(res, conflict ? 409 : 502, conflict ? "target-exists" : "sftp-rename-failed", `${remotePath}: ${error.message}`);
        return;
      }
      settled = true;
      finalizeIo();
      if (res.destroyed || res.headersSent || res.writableEnded) {
        if (!res.destroyed) res.destroy();
        return;
      }
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ ok: true, value: { path: remotePath, bytes } }));
    });
    req.on("data", (chunk) => {
      bytes += chunk.length;
      if (!hasInteractiveTerminal(prepared.connection)) {
        if (!out.write(chunk)) req.pause();
        return;
      }
      req.pause();
      pendingWrite = true;
      void (async () => {
        for (let offset = 0; offset < chunk.length; offset += INTERACTIVE_UPLOAD_CHUNK_BYTES) {
          const part = chunk.subarray(offset, offset + INTERACTIVE_UPLOAD_CHUNK_BYTES);
          await scheduleUploadWrite(prepared.connection, uploadAbort.signal, () => new Promise((resolve2, reject) => {
            out.write(part, (error) => error ? reject(error) : resolve2());
          }));
        }
      })().then(() => {
        pendingWrite = false;
        if (discarded || settled) return;
        if (ended) out.end();
        else req.resume();
      }).catch((error) => {
        if (!discarded && !settled) out.destroy(error);
      });
    });
    out.on("drain", () => {
      if (!discarded && !ended && !pendingWrite) req.resume();
    });
    req.on("end", () => {
      ended = true;
      if (!discarded && !settled && !pendingWrite) out.end();
    });
  }
  /**
   * GET /ssh-ops/stream/archive?connectionId&path[&format=tar|tar.gz] —
   * folder download as a remote `tar` pipe over an exec channel. tar stores
   * symlinks as link entries (never -h): no recursive following, no directory
   * escape; empty directories and hierarchy are preserved. Non-zero exit or
   * mid-stream failure truncates the chunked response (fail-closed); the
   * stderr tail goes to the host log. Client abort closes the exec channel,
   * and servers kill the tar child on channel close — remote production stops.
   *
   * Path namespace: the SFTP view and the exec shell's filesystem view can
   * differ (chrooted/jailed SFTP servers). A one-shot `[ -d <abs> ]` exec probe
   * decides deterministically: absolute path when it exists in the shell
   * namespace (plain OpenSSH: SFTP paths are real paths), shell-cwd-relative
   * otherwise (jailed servers whose exec cwd is the SFTP root). Note the
   * inherent ambiguity when BOTH views exist (chrooted SFTP + same-named real
   * path): the absolute view wins; exec channels are not jailed anyway.
   * A failed tar with zero stdout still resolves before headers (JSON 502);
   * mid-stream failure truncates the chunked body (fail-closed).
   */
  async streamDownloadArchive(req, res, url, connectionId) {
    const remotePath = url.searchParams.get("path");
    if (remotePath === null || remotePath === "") {
      this.streamJson(res, 400, "bad-path", "path query parameter is required");
      return;
    }
    const format = url.searchParams.get("format") === "tar" ? "tar" : "tar.gz";
    const prepared = await this.streamPrepareSftp(res, connectionId);
    if (prepared === null) return;
    const attrs = await this.streamStat(res, prepared.sftp, remotePath);
    if (attrs === null) return;
    if ((attrs.mode & 61440) !== 16384) {
      this.streamJson(res, 400, "not-directory", `${remotePath}: archive download requires a directory`);
      return;
    }
    const normalized = remotePath.replace(/\/+$/u, "");
    const name = normalized.slice(normalized.lastIndexOf("/") + 1);
    const parent = normalized.slice(0, normalized.length - name.length) || "/";
    if (name === "" || name === "." || name === "..") {
      this.streamJson(res, 400, "bad-path", `${remotePath}: cannot archive this path`);
      return;
    }
    const relative = normalized.replace(/^\/+/u, "");
    const relParent = relative.includes("/") ? relative.slice(0, relative.lastIndexOf("/")) : ".";
    const relName = relative.slice(relative.lastIndexOf("/") + 1);
    const build = (par, nm) => `COPYFILE_DISABLE=1 tar -c${format === "tar.gz" ? "z" : ""}f - -C ${shellQuote(par)} ${shellQuote(nm)}`;
    const contentType = format === "tar.gz" ? "application/gzip" : "application/x-tar";
    const absoluteExists = await new Promise((resolve2) => {
      prepared.connection.client.exec(`[ -d ${shellQuote(normalized)} ]`, { pty: false }, (error, probe) => {
        if (error) {
          resolve2(false);
          return;
        }
        let code = null;
        probe.on("exit", (exitCode) => {
          code = exitCode;
        });
        probe.on("error", () => {
        });
        probe.on("close", () => resolve2(code === 0));
        probe.resume();
      });
    });
    const attempt = absoluteExists ? { label: "absolute", command: build(parent, name) } : { label: "cwd-relative", command: build(relParent, relName) };
    const outcome = await this.streamArchiveExec(req, res, prepared.connection, attempt.command, remotePath, contentType);
    if (outcome.streamed) return;
    this.streamJson(res, 502, "archive-failed", `${remotePath}: remote tar failed (${attempt.label}: exit=${outcome.code === null ? "?" : String(outcome.code)}${outcome.stderr ? ` stderr=${String(outcome.stderr).trim().slice(-300)}` : ""})`);
  }
  /**
   * Run one archive exec attempt. Resolves {streamed:true} once the attempt
   * owned the response (first stdout byte → 200 + manual forwarding), or
   * {streamed:false, code, stderr} when it failed with zero output (headers
   * untouched — caller may try the next candidate or reply a JSON error).
   */
  streamArchiveExec(req, res, connection, command, remotePath, contentType) {
    return new Promise((resolve2) => {
      let settled = false;
      const settle = (result) => {
        if (!settled) {
          settled = true;
          resolve2(result);
        }
      };
      connection.client.exec(command, { pty: false }, (error, stream) => {
        if (error) {
          settle({ streamed: false, code: null, stderr: error.message });
          return;
        }
        let stderr = "";
        let exit = null;
        let started = false;
        let broken = false;
        const teardown = () => {
          if (broken) return;
          broken = true;
          try {
            stream.destroy();
          } catch {
          }
        };
        stream.stderr.on("data", (chunk) => {
          stderr = tailCapped(stderr + Buffer.from(chunk).toString("utf8"), MAX_COMMAND_OUTPUT_BYTES);
        });
        stream.on("exit", (code, signal) => {
          exit = { code, signal: signal ?? null };
        });
        res.on("close", () => {
          if (!res.writableEnded) teardown();
          settle({ streamed: true });
        });
        stream.on("error", (streamError) => {
          this.ctx.logger.warn(new Error(`ssh-ops archive stream failed: ${remotePath}: ${streamError.message}`));
          teardown();
          if (started && !res.writableEnded) res.destroy();
          settle(started ? { streamed: true } : { streamed: false, code: null, stderr: stderr || streamError.message });
        });
        stream.on("data", (chunk) => {
          if (broken) return;
          if (!started) {
            if (res.destroyed || res.writableEnded) {
              teardown();
              settle({ streamed: true });
              return;
            }
            started = true;
            res.writeHead(200, {
              "content-type": contentType,
              "cache-control": "no-store, no-transform"
            });
            settle({ streamed: true });
          }
          if (!res.write(chunk)) stream.pause();
        });
        res.on("drain", () => {
          if (!broken) stream.resume();
        });
        stream.on("close", () => {
          if (broken) {
            settle({ streamed: true });
            return;
          }
          const code = exit === null ? 0 : exit.code;
          if (!started) {
            settle({ streamed: false, code: exit === null ? null : code, stderr });
            return;
          }
          if (exit !== null && code !== 0) {
            this.ctx.logger.warn(new Error(`ssh-ops archive exited ${String(code)}${exit.signal ? ` (${exit.signal})` : ""}: ${remotePath}: ${stderr.trim() || "no stderr"}`));
            broken = true;
            if (!res.writableEnded) res.destroy();
          } else if (!res.writableEnded) {
            res.end();
          }
          settle({ streamed: true });
        });
      });
    });
  }
  /** Open one non-interactive SCP channel on a live SSH connection. */
  async openScpChannel(connection, command) {
    if (!await this.ensureAlive(connection)) {
      throw new Error(`connection "${connection.id}" is down and could not be re-established`);
    }
    return new Promise((resolve2, reject) => {
      connection.client.exec(command, { pty: false }, (error, stream) => {
        if (error) reject(error);
        else {
          stream.scpStderr = "";
          stream.stderr?.on("data", (chunk) => {
            stream.scpStderr = tailCapped(stream.scpStderr + Buffer.from(chunk).toString("utf8"), MAX_COMMAND_OUTPUT_BYTES);
          });
          resolve2(stream);
        }
      });
    });
  }
  /** Download one file through SCP when the SSH server has no SFTP subsystem. */
  async scpReadFile(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    const maxBytes = request.maxBytes ?? MAX_FILE_READ_BYTES;
    let stream;
    try {
      stream = await this.openScpChannel(selected.connection, scpCommand("f", request.path));
      const result = await scpDownload(stream, maxBytes);
      return {
        ok: true,
        value: { path: request.path, data: result.data.toString("base64"), truncated: result.truncated, bytes: result.bytes }
      };
    } catch (error) {
      return { ok: false, error: fail("scp-read-failed", `${request.path}: ${stream?.scpStderr?.trim() || error.message}`) };
    }
  }
  /** Upload one file through SCP when the SSH server has no SFTP subsystem. */
  async scpWriteFile(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    let stream;
    try {
      const data = Buffer.from(request.data, "base64");
      stream = await this.openScpChannel(selected.connection, scpCommand("t", request.path));
      const result = await scpUpload(stream, request.path, data);
      return { ok: true, value: { path: request.path, bytes: result.bytes } };
    } catch (error) {
      return { ok: false, error: fail("scp-write-failed", `${request.path}: ${stream?.scpStderr?.trim() || error.message}`) };
    }
  }
  /** Create a remote directory (mkdir -p semantics via mkdir + stat). */
  async sftpMkdir(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    const sftp = await this.requireSftp(selected.connection);
    if (!sftp.ok) return sftp;
    try {
      await new Promise((resolve2, reject) => {
        sftp.sftp.mkdir(request.path, (error) => {
          if (error) reject(error);
          else resolve2();
        });
      });
      return { ok: true, value: { path: request.path } };
    } catch (error) {
      return { ok: false, error: fail("sftp-mkdir-failed", `${request.path}: ${error.message}`) };
    }
  }
  /** Delete a remote file (or empty directory). */
  async sftpDelete(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    const sftp = await this.requireSftp(selected.connection);
    if (!sftp.ok) return sftp;
    try {
      const isDir = await new Promise((resolve2, reject) => {
        sftp.sftp.stat(request.path, (error, attrs) => {
          if (error) reject(error);
          else resolve2((attrs.mode & 61440) === 16384);
        });
      });
      await new Promise((resolve2, reject) => {
        const fn = isDir ? sftp.sftp.rmdir : sftp.sftp.unlink;
        fn.call(sftp.sftp, request.path, (error) => {
          if (error) reject(error);
          else resolve2();
        });
      });
      return { ok: true, value: { path: request.path, isDirectory: isDir } };
    } catch (error) {
      return { ok: false, error: fail("sftp-delete-failed", `${request.path}: ${error.message}`) };
    }
  }
  /** Bound a remote SFTP operation without assuming the server will reply. */
  async sftpDeadline(operation) {
    const timeoutMs = Math.max(1, this.config?.sftpOperationTimeoutMs ?? 3e4);
    let timer;
    try {
      return await Promise.race([
        operation,
        new Promise((_, reject) => {
          timer = setTimeout(() => reject(new Error(`SFTP operation timed out after ${timeoutMs} ms`)), timeoutMs);
        })
      ]);
    } finally {
      clearTimeout(timer);
    }
  }
  /** Move a single approved target to a unique trash path using SFTP, without a shell. */
  async moveSftpToTrash(connectionId, path) {
    const selected = this.resolveConnection(connectionId);
    if (!selected.ok) return selected;
    let trashPath;
    let renameStarted = false;
    try {
      const prepared = await this.sftpDeadline(this.requireSftp(selected.connection));
      if (!prepared.ok) return prepared;
      const home = await this.sftpDeadline(this.sftpCall(prepared, (cb) => prepared.sftp.realpath(".", cb)));
      if (typeof home !== "string" || !(home.startsWith("/") || /^[A-Za-z]:\//.test(home))) throw new Error("SFTP home directory is not an absolute path");
      if (typeof path !== "string" || !path || /[\\\x00-\x1f\x7f]/.test(path)) throw new Error("Use an SFTP path with forward slashes and no control characters");
      const trashDir = joinRemotePath(home, ".dsh-trash");
      const canonicalHome = posix2.resolve("/", home).toLowerCase();
      const source = (/^[A-Za-z]:\//.test(path) ? posix2.resolve("/", path) : posix2.resolve(canonicalHome, path)).toLowerCase();
      const trash = posix2.resolve("/", trashDir).toLowerCase();
      if (source === "/" || source === canonicalHome || trash === source || trash.startsWith(`${source}/`) || source.startsWith(`${trash}/`)) {
        throw new Error("Refusing to move the home directory, its parent, or the trash itself");
      }
      await this.sftpDeadline(this.ensureRemoteDir(prepared, trashDir));
      const label = encodeURIComponent(posix2.basename(path)).slice(0, 80) || "item";
      trashPath = joinRemotePath(trashDir, `${label}-${randomUUID5()}`);
      renameStarted = true;
      await this.sftpDeadline(this.sftpCall(prepared, (cb) => prepared.sftp.rename(path, trashPath, cb)));
      return { ok: true, value: { trashPath } };
    } catch (error) {
      const outcome = renameStarted ? `; outcome may be unknown, check both ${path} and ${trashPath} before retrying` : "";
      return { ok: false, error: fail("sftp-trash-failed", `Could not confirm remote trash move: ${error.message}${outcome}`) };
    }
  }
  /** Rename a remote file or directory. */
  async sftpRename(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    const sftp = await this.requireSftp(selected.connection);
    if (!sftp.ok) return sftp;
    try {
      await new Promise((resolve2, reject) => {
        sftp.sftp.rename(request.from, request.to, (error) => {
          if (error) reject(error);
          else resolve2();
        });
      });
      return { ok: true, value: { from: request.from, to: request.to } };
    } catch (error) {
      return { ok: false, error: fail("sftp-rename-failed", `${request.from} -> ${request.to}: ${error.message}`) };
    }
  }
  // ── Directory batch transfer (SFTP) ────────────────────────────────────────
  // Scheduling policy lives in sftp-dir.js: small files in a bounded pool of
  // 6, files over 512 KiB one at a time, monotone counters, per-file failures
  // collected instead of fatal. These methods only implement the I/O.
  /** Promisified one-shot sftp callback op. */
  sftpCall(sftp, fn) {
    return new Promise((resolve2, reject) => fn((error, value) => error ? reject(error) : resolve2(value)));
  }
  /** mkdir -p over SFTP: create each missing segment, verify with stat. */
  async ensureRemoteDir(sftp, dir) {
    if (dir === "/" || dir === "") return;
    try {
      await this.sftpCall(sftp, (cb) => sftp.sftp.mkdir(dir, cb));
      return;
    } catch {
    }
    try {
      const attrs = await this.sftpCall(sftp, (cb) => sftp.sftp.stat(dir, cb));
      if ((attrs.mode & 61440) === 16384) return;
      throw new Error(`${dir} exists and is not a directory`);
    } catch (error) {
      if (/not a directory/.test(error.message)) throw error;
      const { parent } = splitRemotePath(dir);
      await this.ensureRemoteDir(sftp, parent);
      await this.sftpCall(sftp, (cb) => sftp.sftp.mkdir(dir, cb));
    }
  }
  /** Pipe one directory-transfer file with cancellation, an idle deadline, and partial-file cleanup. */
  async pipeSftpFile(source, target, signal, cleanupPartial) {
    const controller = new AbortController();
    let timer;
    const abortFromCaller = () => controller.abort(signal.reason ?? new Error("SFTP directory transfer cancelled"));
    const resetIdleTimer = () => {
      if (controller.signal.aborted) return;
      clearTimeout(timer);
      timer = setTimeout(() => controller.abort(new Error(`SFTP file transfer made no progress for ${SFTP_DIR_FILE_IDLE_TIMEOUT_MS} ms`)), SFTP_DIR_FILE_IDLE_TIMEOUT_MS);
      timer.unref?.();
    };
    const onProgress = () => resetIdleTimer();
    source.on("data", onProgress);
    signal?.addEventListener("abort", abortFromCaller, { once: true });
    resetIdleTimer();
    if (signal?.aborted) abortFromCaller();
    try {
      await streamPipeline(source, target, { signal: controller.signal });
    } catch (error) {
      source.destroy();
      target.destroy();
      if (controller.signal.aborted) {
        const reason = controller.signal.reason instanceof Error ? controller.signal.reason : error;
        try {
          await cleanupPartial();
        } catch (cleanupError) {
          throw new AggregateError([reason, cleanupError], `SFTP transfer cancelled but partial-file cleanup failed: ${cleanupError.message}`);
        }
        throw reason;
      }
      throw error;
    } finally {
      clearTimeout(timer);
      source.removeListener("data", onProgress);
      signal?.removeEventListener("abort", abortFromCaller);
    }
  }
  /** Remove a temporary remote upload without waiting forever on a dead server. */
  removeSftpPartial(sftp, path) {
    return new Promise((resolve2, reject) => {
      const timer = setTimeout(() => reject(new Error(`cleanup timed out for ${path}`)), 2e3);
      timer.unref?.();
      try {
        sftp.sftp.unlink(path, (error) => {
          clearTimeout(timer);
          if (error && error.code !== 2 && error.code !== "ENOENT") reject(error);
          else resolve2();
        });
      } catch (error) {
        clearTimeout(timer);
        reject(error);
      }
    });
  }
  /** Upload through a unique sibling file, then commit only a completed transfer. */
  async sftpUploadFile(sftp, localFile, remoteFile, signal, connection) {
    const partial = `${remoteFile}.dsh-upload-${randomUUID5()}.tmp`;
    try {
      const { size } = await fsStat(localFile);
      if ((size >= 256 * 1024 || hasInteractiveTerminal(connection)) && ["open", "write", "close"].every((method) => typeof sftp.sftp[method] === "function")) {
        await uploadPipeline(sftp.sftp, localFile, partial, {
          signal,
          ...hasInteractiveTerminal(connection) ? { window: 4 } : {},
          scheduleWrite: (write2) => scheduleUploadWrite(connection, signal, () => this.sftpDeadline(write2()))
        });
      } else {
        const source = createReadStream2(localFile);
        const target = sftp.sftp.createWriteStream(partial);
        await this.pipeSftpFile(source, target, signal, () => {
        });
      }
      if (signal?.aborted) throw signal.reason ?? new Error("SFTP directory transfer cancelled");
      if (typeof sftp.sftp.ext_openssh_rename === "function") {
        try {
          await this.sftpCall(sftp, (cb) => sftp.sftp.ext_openssh_rename(partial, remoteFile, cb));
          return;
        } catch (error) {
          if (error.message !== "Server does not support this extended request") throw error;
        }
      }
      await this.sftpCall(sftp, (cb) => sftp.sftp.rename(partial, remoteFile, cb));
    } catch (error) {
      try {
        await this.removeSftpPartial(sftp, partial);
      } catch (cleanupError) {
        throw new AggregateError([error, cleanupError], `SFTP upload failed and partial-file cleanup failed: ${cleanupError.message}`);
      }
      throw error;
    }
  }
  /** Agent upload: a unique remote partial and a verified in-memory checkpoint. */
  async sftpUploadLocalFile(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    const conn = selected.connection;
    const tasks = this.transferTasks;
    try {
      await tasks.load();
    } catch (error) {
      return { ok: false, error: fail("sftp-transfer-journal", error.message) };
    }
    tasks.attach(selected.connectionId ?? conn.id, conn);
    const previous = request.resumeId ? tasks.entries.get(request.resumeId) : null;
    if (request.resumeId && (!previous || previous.connectionId !== conn.id || previous.source !== request.localPath || previous.target !== request.remotePath || previous.status === "running" || previous.status === "done")) {
      return { ok: false, error: fail("sftp-resume-invalid", "Resume task not found, already running, or does not match the source and destination") };
    }
    const task = previous ?? tasks.start({ connectionId: conn.id, identity: transferConnectionIdentity(conn), source: request.localPath, target: request.remotePath, partial: `${request.remotePath}.dsh-upload-${randomUUID5()}.tmp`, total: 0, digest: "", checkpoint: 0 });
    if (previous) {
      task.status = "running";
      task.error = "";
      task.controller = new AbortController();
      tasks.ownedIds.add(task.id);
    }
    const signal = task.controller.signal;
    const relay = () => task.controller.abort(request.signal?.reason);
    if (request.signal?.aborted) relay();
    else request.signal?.addEventListener("abort", relay, { once: true });
    const initialCheckpoint = task.checkpoint;
    try {
      const stat2 = await fsStat(task.source);
      if (!stat2.isFile()) throw new Error("Source is not a file");
      if (!Number.isSafeInteger(stat2.size) || stat2.size < 0) throw new Error("Source file size is unsupported");
      if (previous && stat2.size !== task.total) throw new Error("Source file size changed; resume refused");
      task.total = stat2.size;
      const digest = await hashTransferStream(createReadStream2(task.source), signal);
      if (previous && task.digest && digest !== task.digest) throw new Error("Source file changed; resume refused");
      task.digest = digest;
      if (tasks.journalPath && !task.identity) throw new Error("Cannot record the transfer safely without the server identity");
      await tasks.persist();
      if (request.remoteWorkspaceRoot !== void 0) {
        await this.assertRemoteWorkspaceTarget(conn, request.remoteWorkspaceRoot, task.target);
        await this.assertRemoteWorkspaceTarget(conn, request.remoteWorkspaceRoot, task.partial);
      }
      let attempts = 0;
      for (; ; ) {
        if (signal.aborted) throw signal.reason ?? new Error("Upload cancelled");
        const prepared = await this.requireSftp(conn);
        if (!prepared.ok) throw new Error(prepared.error.message);
        const sftp = prepared.sftp;
        if (task.checkpoint === 0 && typeof sftp.ext_openssh_statvfs === "function") {
          let stats;
          let timer;
          try {
            const parent = splitRemotePath(task.target).parent || "/";
            stats = await Promise.race([
              this.sftpCall(prepared, (cb) => sftp.ext_openssh_statvfs(parent, cb)),
              new Promise((resolve2) => {
                timer = setTimeout(resolve2, 2e3);
              })
            ]);
          } catch {
          } finally {
            clearTimeout(timer);
          }
          const available = Number(stats?.f_bavail) * Number(stats?.f_frsize);
          if (Number(stats?.f_frsize) > 0 && Number.isFinite(available) && available < task.total) throw new Error(`Remote disk has ${available} bytes available; ${task.total} required`);
        }
        if (task.checkpoint > 0) {
          const remoteStat = await this.sftpCall(prepared, (cb) => sftp.stat(task.partial, cb));
          if (remoteStat.size < task.checkpoint) throw new Error("Remote partial is shorter than the checkpoint; resume refused");
          const localPrefix = await hashTransferStream(createReadStream2(task.source, { start: 0, end: task.checkpoint - 1 }), signal);
          const remotePrefix = await hashTransferStream(sftp.createReadStream(task.partial, { start: 0, end: task.checkpoint - 1 }), signal);
          if (localPrefix !== remotePrefix) throw new Error("Remote partial does not match the source; resume refused");
        }
        try {
          await uploadPipeline(sftp, task.source, task.partial, {
            signal,
            start: task.checkpoint,
            ...hasInteractiveTerminal(conn) ? { window: 4 } : {},
            onProgress: (sent) => {
              task.checkpoint = sent;
              task.sent = sent;
            },
            scheduleWrite: (write2) => scheduleUploadWrite(conn, signal, () => this.sftpDeadline(write2()))
          });
          if (await hashTransferStream(createReadStream2(task.source), signal) !== task.digest) throw new Error("Source file changed during upload; commit refused");
          const remoteDigest = await readRemoteDigest(conn.client, sftp, task.partial, {
            signal,
            timeoutMs: Math.max(1, this.config?.sftpOperationTimeoutMs ?? 3e4)
          });
          const verifiedDigest = remoteDigest ?? await hashTransferStream(sftp.createReadStream(task.partial), signal);
          if (verifiedDigest !== task.digest) throw new Error("Remote file verification failed; commit refused");
          if (signal.aborted) throw signal.reason ?? new Error("Upload cancelled");
          if (typeof sftp.ext_openssh_rename === "function") {
            try {
              await this.sftpCall(prepared, (cb) => sftp.ext_openssh_rename(task.partial, task.target, cb));
            } catch (error) {
              if (error.message !== "Server does not support this extended request") throw error;
              await this.sftpCall(prepared, (cb) => sftp.rename(task.partial, task.target, cb));
            }
          } else await this.sftpCall(prepared, (cb) => sftp.rename(task.partial, task.target, cb));
          task.status = "done";
          task.sent = task.total;
          return { ok: true, value: { taskId: task.id, source: task.source, target: task.target, bytes: task.total, resumed: initialCheckpoint > 0 || attempts > 0, startOffset: initialCheckpoint } };
        } catch (error) {
          if (signal.aborted || !conn.dead || attempts >= 3) throw error;
          attempts += 1;
          if (!await this.ensureAlive(conn)) throw error;
        }
      }
    } catch (error) {
      task.status = signal.aborted ? "cancelled" : "failed";
      task.error = error.message;
      return { ok: false, error: fail(signal.aborted ? "sftp-upload-cancelled" : "sftp-upload-failed", `${error.message} (task ${task.id})`) };
    } finally {
      request.signal?.removeEventListener("abort", relay);
      tasks.prune();
      try {
        await tasks.persist();
      } catch (error) {
        try {
          console.warn("[dsh-ssh-ops] Could not save transfer journal:", error.message);
        } catch {
        }
      }
      tasks.releaseIfIdle();
    }
  }
  async sftpTransferList(request) {
    try {
      await this.transferTasks.load();
      if (request.connectionId !== void 0) {
        this.transferTasks.attach(request.connectionId, this.connections?.get(request.connectionId));
        return { ok: true, value: { transfers: this.transferTasks.list(request.connectionId) } };
      }
      for (const [id, connection] of this.connections) {
        if (!connection.dead && !connection.closing) this.transferTasks.attach(id, connection);
      }
      const transfers = this.transferTasks.list().map((task) => {
        const conn = this.connections.get(task.connectionId);
        let server = conn ? `${conn.name || conn.host} \xB7 ${conn.username}@${conn.host}:${conn.port}` : void 0;
        if (server === void 0) {
          try {
            const [host, port, username] = JSON.parse(this.transferTasks.entries.get(task.id)?.identity);
            server = `${username}@${host}:${port}`;
          } catch {
          }
        }
        return {
          ...task,
          connectionId: conn && !conn.dead && !conn.closing ? task.connectionId : null,
          source: task.source.split(/[\\/]/).pop(),
          ...server ? { server } : {}
        };
      });
      return { ok: true, value: { transfers } };
    } catch (error) {
      return { ok: false, error: fail("sftp-transfer-journal", error.message) };
    }
  }
  resumingUploads = /* @__PURE__ */ new Set();
  async sftpTransferResume({ connectionId, id }) {
    const selected = this.resolveConnection(connectionId);
    if (!selected.ok) return selected;
    const tasks = this.transferTasks;
    try {
      await tasks.load();
      tasks.attach(connectionId, selected.connection);
    } catch {
      return { ok: false, error: fail("sftp-transfer-journal", "Could not read the transfer journal") };
    }
    const task = tasks.entries.get(id);
    const identity2 = transferConnectionIdentity(selected.connection);
    if (!task || !identity2 || task.identity !== identity2 || task.connectionId !== connectionId || selected.connection.dead || selected.connection.closing || this.resumingUploads?.has(id) || task.status !== "failed" && task.status !== "cancelled") {
      return { ok: false, error: fail("sftp-resume-invalid", "Connect to the original server before resuming this upload") };
    }
    this.resumingUploads ??= /* @__PURE__ */ new Set();
    this.resumingUploads.add(id);
    void this.sftpUploadLocalFile({ connectionId, localPath: task.source, remotePath: task.target, resumeId: id }).then((result) => {
      if (!result.ok) task.error = result.error.message;
    }).catch(() => {
      task.error = "Could not resume upload";
    }).finally(() => this.resumingUploads.delete(id));
    return { ok: true, value: { taskId: id } };
  }
  async sftpTransferDiscard(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    let claimedTask;
    let candidate;
    try {
      await this.transferTasks.load();
      this.transferTasks.attach(selected.connectionId, selected.connection);
      const task = this.transferTasks.entries.get(request.id);
      if (!task || task.connectionId !== selected.connectionId || this.resumingUploads?.has(request.id) || task.status === "running" || task.status === "done") return { ok: false, error: fail("sftp-transfer-invalid", "Transfer not found, active, or on another server") };
      const suffix = task.partial.startsWith(`${task.target}.dsh-upload-`) ? task.partial.slice(`${task.target}.dsh-upload-`.length) : "";
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.tmp$/i.test(suffix)) return { ok: false, error: fail("sftp-transfer-invalid", "Refusing to remove an unrecognized partial path") };
      candidate = task;
      task.status = "running";
      this.transferTasks.ownedIds.add(task.id);
      await this.transferTasks.persist();
      claimedTask = task;
      const sftp = await this.sftpDeadline(this.requireSftp(selected.connection));
      if (!sftp.ok) throw new Error(sftp.error.message);
      await this.removeSftpPartial(sftp, task.partial);
      this.transferTasks.removedIds.add(task.id);
      this.transferTasks.ownedIds.delete(task.id);
      await this.transferTasks.persist();
      this.transferTasks.entries.delete(task.id);
      return { ok: true, value: { discarded: true } };
    } catch (error) {
      if (claimedTask) {
        claimedTask.status = "failed";
        this.transferTasks.removedIds.delete(claimedTask.id);
        this.transferTasks.ownedIds.add(claimedTask.id);
        try {
          await this.transferTasks.persist();
        } catch {
        }
      } else if (candidate) {
        candidate.status = "failed";
        this.transferTasks.ownedIds.delete(candidate.id);
      }
      return { ok: false, error: fail("sftp-transfer-discard-failed", error.message) };
    }
  }
  sftpTransferCancel(request) {
    return { ok: true, value: { cancelled: this.transferTasks.cancel(request.id, request.connectionId) } };
  }
  /** Download one remote SFTP file into a local write stream. */
  sftpDownloadFile(sftp, remoteFile, localFile, signal) {
    const source = sftp.sftp.createReadStream(remoteFile);
    const target = createWriteStream2(localFile);
    return this.pipeSftpFile(source, target, signal, async () => {
      try {
        await fsUnlink(localFile);
      } catch (error) {
        if (error.code !== "ENOENT") throw error;
      }
    });
  }
  /** Recursively list a remote directory; returns [{ rel, path, size, isDirectory }]. */
  async walkRemoteDir(sftp, root, base = root, out = []) {
    const entries = await this.sftpCall(sftp, (cb) => sftp.sftp.readdir(root, cb));
    for (const entry of entries) {
      const path = joinRemotePath(root, entry.filename);
      const rel = relativePath(base, path).split("\\").join("/");
      const isDirectory = (entry.attrs.mode & 61440) === 16384;
      if (isDirectory) {
        out.push({ rel, path, size: 0, isDirectory: true });
        await this.walkRemoteDir(sftp, path, base, out);
      } else {
        out.push({ rel, path, size: entry.attrs.size ?? 0, isDirectory: false });
      }
    }
    return out;
  }
  /**
   * Upload a local directory tree over SFTP. Small files transfer in a
   * bounded pool; large files one at a time; per-file failures are reported
   * in the result instead of aborting the batch.
   */
  async sftpUploadDir(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    const sftp = await this.requireSftp(selected.connection);
    if (!sftp.ok) return sftp;
    const { localPath, remotePath } = request;
    try {
      const rootStat = await fsStat(localPath);
      if (!rootStat.isDirectory()) {
        return { ok: false, error: fail("sftp-upload-dir-failed", `${localPath} is not a directory`) };
      }
      const entries = [];
      const walk = async (dir) => {
        for (const entry of await fsReaddir(dir, { withFileTypes: true })) {
          const full = joinPath(dir, entry.filename ?? entry.name);
          if (entry.isDirectory()) {
            await walk(full);
          } else if (entry.isFile()) {
            const { size } = await fsStat(full);
            entries.push({ full, size });
          }
        }
      };
      await walk(localPath);
      const tasks = entries.map(({ full, size }) => {
        const rel = relativePath(localPath, full).split("\\").join("/");
        const destination = joinRemotePath(remotePath, rel);
        return {
          path: rel,
          size,
          run: (signal) => this.sftpUploadFile(sftp, full, destination, signal, selected.connection)
        };
      });
      const remoteDirs = /* @__PURE__ */ new Set();
      for (const task of tasks) {
        let dir = dirnamePath(task.path).split("\\").join("/");
        while (dir !== "." && dir !== "/" && dir !== "") {
          remoteDirs.add(dir);
          dir = dirnamePath(dir);
        }
      }
      const sortedDirs = [...remoteDirs].sort((a, b) => a.length - b.length);
      if (request.remoteWorkspaceRoot !== void 0) {
        await this.assertRemoteWorkspaceTarget(selected.connection, request.remoteWorkspaceRoot, remotePath);
        for (const dir of sortedDirs) {
          await this.assertRemoteWorkspaceTarget(
            selected.connection,
            request.remoteWorkspaceRoot,
            joinRemotePath(remotePath, dir)
          );
        }
        for (const task of tasks) {
          await this.assertRemoteWorkspaceTarget(
            selected.connection,
            request.remoteWorkspaceRoot,
            joinRemotePath(remotePath, task.path)
          );
        }
      }
      if (request.remoteWorkspaceRoot !== void 0) {
        await this.assertRemoteWorkspaceTarget(selected.connection, request.remoteWorkspaceRoot, remotePath);
      }
      await this.ensureRemoteDir(sftp, remotePath);
      for (const dir of sortedDirs) {
        const destination = joinRemotePath(remotePath, dir);
        if (request.remoteWorkspaceRoot !== void 0) {
          await this.assertRemoteWorkspaceTarget(selected.connection, request.remoteWorkspaceRoot, destination);
        }
        await this.ensureRemoteDir(sftp, destination);
      }
      if (request.remoteWorkspaceRoot !== void 0) {
        for (const task of tasks) {
          const destination = joinRemotePath(remotePath, task.path);
          const originalRun = task.run;
          task.run = async (signal) => {
            await this.assertRemoteWorkspaceTarget(selected.connection, request.remoteWorkspaceRoot, destination);
            await originalRun(signal);
          };
        }
      }
      const { files, bytes, failures } = await runTransferTasks(tasks, { signal: request.signal });
      return {
        ok: true,
        value: { source: localPath, target: remotePath, directories: remoteDirs.size + 1, files, bytes, failed: failures }
      };
    } catch (error) {
      return { ok: false, error: fail("sftp-upload-dir-failed", `${localPath} -> ${remotePath}: ${error.message}`) };
    }
  }
  /**
   * Download a remote directory tree over SFTP with the same scheduling
   * policy as sftpUploadDir.
   */
  async sftpDownloadDir(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    const sftp = await this.requireSftp(selected.connection);
    if (!sftp.ok) return sftp;
    const { remotePath, localPath } = request;
    try {
      const rootAttrs = await this.sftpCall(sftp, (cb) => sftp.sftp.stat(remotePath, cb));
      if ((rootAttrs.mode & 61440) !== 16384) {
        return { ok: false, error: fail("sftp-download-dir-failed", `${remotePath} is not a directory`) };
      }
      await fsMkdir(localPath, { recursive: true });
      const entries = await this.walkRemoteDir(sftp, remotePath);
      const directories = entries.filter((e) => e.isDirectory).length;
      for (const dir of entries.filter((e) => e.isDirectory)) {
        await fsMkdir(joinPath(localPath, dir.rel), { recursive: true });
      }
      const tasks = entries.filter((e) => !e.isDirectory).map((entry) => ({
        path: entry.rel,
        size: entry.size,
        run: async (signal) => {
          const local = joinPath(localPath, entry.rel);
          await fsMkdir(dirnamePath(local), { recursive: true });
          await this.sftpDownloadFile(sftp, entry.path, local, signal);
        }
      }));
      const { files, bytes, failures } = await runTransferTasks(tasks, { signal: request.signal });
      return {
        ok: true,
        value: { source: remotePath, target: localPath, directories: directories + 1, files, bytes, failed: failures }
      };
    } catch (error) {
      return { ok: false, error: fail("sftp-download-dir-failed", `${remotePath} -> ${localPath}: ${error.message}`) };
    }
  }
  // ── Port forwarding (tunnels) ──────────────────────────────────────────────
  /**
   * Start a local port forward: the DSH host listens on bindAddr:bindPort and
   * forwards connections through the SSH connection to remoteHost:remotePort
   * (ssh2 Client.forwardOut semantics). Returns the assigned local endpoint.
   */
  async tunnelStartLocal(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    const conn = selected.connection;
    if (!await this.ensureAlive(conn)) {
      return { ok: false, error: fail("connection-lost", `connection "${conn.id}" is down and could not be re-established`) };
    }
    const tunnelId = `tun-${randomUUID5().slice(0, 8)}`;
    const bindAddr = request.bindAddr ?? "127.0.0.1";
    const bindPort = request.bindPort ?? 0;
    const net3 = await import("node:net");
    try {
      const server = net3.createServer((socket) => {
        if (conn.dead || conn.closing) {
          socket.destroy();
          return;
        }
        try {
          conn.client.forwardOut(bindAddr, bindPort, request.remoteHost, request.remotePort, (error, channel) => {
            if (error || socket.destroyed) {
              socket.destroy();
              channel?.destroy?.();
              return;
            }
            channel.on("error", () => socket.destroy());
            socket.on("error", () => channel.destroy());
            socket.pipe(channel).pipe(socket);
          });
        } catch {
          socket.destroy();
        }
      });
      await new Promise((resolve2, reject) => {
        server.once("error", reject);
        server.listen(bindPort, bindAddr, () => resolve2());
      });
      server.on("error", () => {
      });
      const address = server.address();
      const actualPort = typeof address === "object" && address !== null ? address.port : bindPort;
      conn.tunnels.set(tunnelId, {
        id: tunnelId,
        kind: "local",
        bindAddr,
        bindPort: actualPort,
        remoteHost: request.remoteHost,
        remotePort: request.remotePort,
        server,
        active: true
      });
      return {
        ok: true,
        value: {
          tunnelId,
          kind: "local",
          bindAddr,
          bindPort: actualPort,
          remoteHost: request.remoteHost,
          remotePort: request.remotePort
        }
      };
    } catch (error) {
      return { ok: false, error: fail("tunnel-start-failed", `local ${bindAddr}:${bindPort} -> ${request.remoteHost}:${request.remotePort}: ${error.message}`) };
    }
  }
  /**
   * Start a remote port forward: connections to remoteHost:remotePort on the
   * server are forwarded back through the SSH connection to bindAddr:bindPort
   * on the DSH host (ssh2 Client.forwardIn). Requires the server's sshd to
   * allow remote forwards (AllowTcpForwarding); typically needs root or a
   * GatewayPorts-capable sshd.
   */
  async tunnelStartRemote(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    const conn = selected.connection;
    if (!await this.ensureAlive(conn)) {
      return { ok: false, error: fail("connection-lost", `connection "${conn.id}" is down and could not be re-established`) };
    }
    const tunnelId = `tun-${randomUUID5().slice(0, 8)}`;
    const bindAddr = request.bindAddr ?? "127.0.0.1";
    const bindPort = request.bindPort ?? 0;
    try {
      await new Promise((resolve2, reject) => {
        conn.client.forwardIn(bindAddr, bindPort, (error, port) => {
          if (error) reject(error);
          else resolve2(port);
        });
      });
      const bridge = (info, accept) => {
        if (info.destIP !== bindAddr || info.destPort !== bindPort) return;
        const stream = accept();
        const socket = net2.connect(request.targetPort, request.targetHost);
        socket.on("error", () => stream.destroy());
        stream.on("error", () => socket.destroy());
        stream.pipe(socket).pipe(stream);
      };
      conn.client.prependListener("tcp connection", bridge);
      const bridgeInfo = { kind: "remote", bindAddr, bindPort, bridge };
      conn.tunnels.set(tunnelId, {
        id: tunnelId,
        kind: "remote",
        bindAddr,
        bindPort,
        remoteHost: request.remoteHost,
        remotePort: request.remotePort,
        targetHost: request.targetHost,
        targetPort: request.targetPort,
        active: true,
        bridgeInfo
      });
      return {
        ok: true,
        value: {
          tunnelId,
          kind: "remote",
          bindAddr,
          bindPort,
          remoteHost: request.remoteHost,
          remotePort: request.remotePort,
          targetHost: request.targetHost,
          targetPort: request.targetPort
        }
      };
    } catch (error) {
      return { ok: false, error: fail("tunnel-start-failed", `remote ${bindAddr}:${bindPort}: ${error.message}`) };
    }
  }
  /** Stop a tunnel by id. */
  /**
   * Dynamic SOCKS5 forwarding (the `ssh -D` equivalent): one local listener
   * whose clients choose the destination per connection; each chosen address
   * is opened as a fresh channel on the SSH connection, so the client reaches
   * whatever that server can reach.
   */
  async tunnelStartDynamic(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    const conn = selected.connection;
    if (!await this.ensureAlive(conn)) {
      return { ok: false, error: fail("connection-lost", `connection "${conn.id}" is down and could not be re-established`) };
    }
    const tunnelId = `tun-${randomUUID5().slice(0, 8)}`;
    const bindAddr = request.bindAddr ?? "127.0.0.1";
    const bindPort = request.bindPort ?? 0;
    const net3 = await import("node:net");
    const record = { id: tunnelId, kind: "dynamic", bindAddr, bindPort, active: true, connections: 0 };
    try {
      const server = net3.createServer((socket) => {
        record.connections += 1;
        attachSocks5(socket, {
          // forwardOut throws synchronously ('Not connected') once the
          // transport is gone (#32); routed through the callback it becomes
          // an ordinary SOCKS failure reply instead of a host crash.
          forwardOut: (host, port, callback) => {
            try {
              conn.client.forwardOut("127.0.0.1", 0, host, port, callback);
            } catch (error) {
              callback(error);
            }
          },
          onClose: () => {
            record.connections = Math.max(0, record.connections - 1);
          }
        });
      });
      await new Promise((resolve2, reject) => {
        server.once("error", reject);
        server.listen(bindPort, bindAddr, () => resolve2());
      });
      server.on("error", () => {
      });
      const address = server.address();
      record.bindPort = typeof address === "object" && address !== null ? address.port : bindPort;
      record.server = server;
      conn.tunnels.set(tunnelId, record);
      return { ok: true, value: { tunnelId, kind: "dynamic", bindAddr, bindPort: record.bindPort } };
    } catch (error) {
      return { ok: false, error: fail("tunnel-start-failed", error.message) };
    }
  }
  async tunnelStop(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    const conn = selected.connection;
    const tunnel = conn.tunnels.get(request.tunnelId);
    if (tunnel === void 0) return { ok: false, error: fail("no-tunnel", `tunnel "${request.tunnelId}" does not exist on this connection`) };
    try {
      if (tunnel.kind === "local" || tunnel.kind === "dynamic") {
        await new Promise((resolve2) => tunnel.server.close(() => resolve2()));
      } else {
        if (tunnel.bridgeInfo?.bridge) {
          conn.client.removeListener("tcp connection", tunnel.bridgeInfo.bridge);
        }
        await new Promise((resolve2) => conn.client.unforwardIn(tunnel.bindAddr, tunnel.bindPort, () => resolve2()));
      }
      conn.tunnels.delete(request.tunnelId);
      return { ok: true, value: { tunnelId: request.tunnelId, stopped: true } };
    } catch (error) {
      return { ok: false, error: fail("tunnel-stop-failed", error.message) };
    }
  }
  /** List tunnels on a connection. */
  async tunnelList(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    const tunnels = [...selected.connection.tunnels.values()].map((t2) => {
      const entry = {
        tunnelId: t2.id,
        kind: t2.kind,
        bindAddr: t2.bindAddr,
        bindPort: t2.bindPort,
        active: t2.active
      };
      if (t2.remoteHost !== void 0) entry.remoteHost = t2.remoteHost;
      if (t2.remotePort !== void 0) entry.remotePort = t2.remotePort;
      if (t2.targetHost !== void 0) entry.targetHost = t2.targetHost;
      if (t2.targetPort !== void 0) entry.targetPort = t2.targetPort;
      if (t2.connections !== void 0) entry.connections = t2.connections;
      return entry;
    });
    return { ok: true, value: { tunnels } };
  }
  // ── session logs ───────────────────────────────────────────────────────────
  async sessionLogList() {
    const store = this.sessionLogStore();
    if (store === null) return { ok: true, value: { enabled: false, logs: [] } };
    return { ok: true, value: { enabled: true, logs: await store.list() } };
  }
  /** Internal agent-only byte snapshot; the panel continues to use raw paging. */
  async sessionLogSnapshot(sessionId, maxBytes) {
    const store = this.sessionLogStore();
    if (store === null) return { ok: false, error: fail("session-log-disabled", "Session recording is disabled") };
    const result = await store.snapshot(sessionId, maxBytes);
    if (!result.ok) return { ok: false, error: fail("session-log-read-failed", `Cannot safely read session log: ${result.reason}`) };
    return { ok: true, value: result.data };
  }
  async sessionLogRead(request) {
    const store = this.sessionLogStore();
    if (store === null) {
      return { ok: false, error: fail("session-log-disabled", t("\u4F1A\u8BDD\u5F55\u5236\u5DF2\u5173\u95ED\uFF08config.sessionLogEnabled = false\uFF09")) };
    }
    const result = await store.read(request.sessionId, { offset: request.offset, maxBytes: request.maxBytes });
    if (result.ok !== true) {
      return { ok: false, error: fail("no-session-log", t(`\u4F1A\u8BDD\u65E5\u5FD7\u4E0D\u5B58\u5728\uFF1A${request.sessionId}`)) };
    }
    return {
      ok: true,
      value: {
        sessionId: request.sessionId,
        data: result.data,
        startOffset: result.startOffset,
        nextOffset: result.nextOffset,
        eof: result.eof,
        size: result.size
      }
    };
  }
  async sessionLogSearch(request) {
    const store = this.sessionLogStore();
    if (store === null) {
      return { ok: false, error: fail("session-log-disabled", t("\u4F1A\u8BDD\u5F55\u5236\u5DF2\u5173\u95ED\uFF08config.sessionLogEnabled = false\uFF09")) };
    }
    const result = await store.search(request.sessionId, { query: request.query, maxHits: request.maxHits });
    if (result.ok !== true) {
      return { ok: false, error: fail("no-session-log", t(`\u4F1A\u8BDD\u65E5\u5FD7\u4E0D\u5B58\u5728\uFF1A${request.sessionId}`)) };
    }
    return {
      ok: true,
      value: { sessionId: request.sessionId, hits: result.hits, scannedBytes: result.scannedBytes, stoppedEarly: result.stoppedEarly }
    };
  }
  async sessionLogDelete(request) {
    const store = this.sessionLogStore();
    if (store === null) return { ok: true, value: { deleted: 0, remaining: 0 } };
    const deleted = request.sessionId === void 0 ? (await store.removeAll()).deleted : (await store.remove(request.sessionId), 1);
    return { ok: true, value: { deleted, remaining: (await store.list()).length } };
  }
  /** Execute a command on the explicit or current SSH connection. */
  async executeCommand(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    const result = await this.execOnConnection(selected.connectionId, request.command, request.timeoutMs, false, request.approvalToken);
    if (result.blocked) {
      return {
        ok: true,
        value: {
          connectionId: selected.connectionId,
          host: selected.connection.host,
          ...result.value,
          redacted: false
        }
      };
    }
    if (!result.ok) return result;
    const { exitCode, stdout, stderr, cwd, commandId, startedAt, finishedAt, durationMs, truncated, timedOut } = result.value;
    const safeStdout = redactForModel(stdout);
    const safeStderr = redactForModel(stderr);
    return {
      ok: true,
      value: {
        connectionId: selected.connectionId,
        host: selected.connection.host,
        exitCode,
        stdout: safeStdout.text,
        stderr: safeStderr.text,
        cwd,
        commandId,
        startedAt,
        finishedAt,
        durationMs,
        truncated,
        timedOut,
        redacted: safeStdout.redacted || safeStderr.redacted
      }
    };
  }
  /** Read terminal output from the explicit or current SSH connection. */
  readCurrentConnection(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    const result = this.readConnectionOutput(selected.connectionId, request.mode);
    if (!result.ok) return result;
    return {
      ok: true,
      value: {
        connectionId: selected.connectionId,
        host: selected.connection.host,
        ...result.value
      }
    };
  }
  /**
   * Make sure the target connection has a live PTY session so agent input can
   * actually be submitted. With multiple open connections and no terminal open
   * on the target yet, a plain write would otherwise drop the input (0 bytes
   * written). Resolves the connection by id or the active one, then opens a
   * session lazily when none is live.
   */
  async ensureSessionForWrite(connectionId) {
    const selected = this.resolveConnection(connectionId);
    if (!selected.ok) return selected;
    const live = [...selected.connection.sessions].some((sessionId) => {
      const session = this.sessions.get(sessionId);
      return session !== void 0 && session.exited === null && session.stream !== null;
    });
    if (live) return { ok: true, connectionId: selected.connectionId };
    const opened = await this.openSession({ connectionId: selected.connectionId, cols: 100, rows: 30, openedBy: "agent" });
    if (!opened.ok) return opened;
    return { ok: true, connectionId: selected.connectionId };
  }
  /** Send tool input to the explicit or current SSH connection. */
  writeCurrentConnection(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    return this.writeToConnection(selected.connectionId, request.input);
  }
  /** Disconnect the explicit or current SSH connection. */
  async disconnectCurrentConnection(request) {
    const selected = this.resolveConnection(request.connectionId);
    if (!selected.ok) return selected;
    return this.disconnect({ connectionId: selected.connectionId });
  }
  /** Append transport data and retain a bounded, explicit-read capture. */
  /**
   * The session-log store, created on first use. Returns null when recording
   * is switched off in config; every call site treats null as "not recording".
   */
  sessionLogStore() {
    if (this.config.sessionLogEnabled === false) return null;
    if (this.sessionLogs === void 0 || this.sessionLogs === null) {
      const dir = this.config.sessionLogDir ?? joinPath(homedir2(), ".dsh", "ssh-ops-logs");
      this.sessionLogs = new SessionLogStore({ dir });
    }
    return this.sessionLogs;
  }
  appendSessionOutput(session, text, { capture = true, observePrompt = true } = {}) {
    this.terminalOutput(session).append(text);
    try {
      const store = this.sessionLogStore();
      if (store !== null && session.logMeta !== void 0) {
        if (!store.has(session.id)) void store.begin(session.logMeta).catch(() => {
        });
        store.append(session.id, text);
      }
    } catch {
    }
    try {
      session.shellIntegration?.feed(text);
    } catch {
    }
    session.buffer = tailCapped((session.buffer ?? "") + text, this.config.maxBufferBytes);
    if (capture) {
      const captured = session.captureBuffer ?? "";
      if (Buffer.byteLength(captured, "utf8") + Buffer.byteLength(text, "utf8") > this.config.maxCaptureBytes) {
        session.captureHasDropped = true;
      }
      session.captureBuffer = tailCapped(captured + text, this.config.maxCaptureBytes);
      const pending = session.capturePendingBuffer ?? "";
      if (Buffer.byteLength(pending, "utf8") + Buffer.byteLength(text, "utf8") > this.config.maxCaptureBytes) {
        session.capturePendingTruncated = true;
      }
      session.capturePendingBuffer = tailCapped(pending + text, this.config.maxCaptureBytes);
    }
    if (observePrompt) {
      const prompt = promptFromTerminalData(text);
      if (prompt !== null) session.lastPrompt = prompt;
    }
    this.wakeWaiters(session, null);
    this.notifyStreamListeners(session, text);
  }
  fallbackPrompt(connection) {
    return `${connection.username}@${connection.host}:~${connection.username === "root" ? "#" : "$"} `;
  }
  // ── Agent tools ────────────────────────────────────────────────────────────
  configuredToolGroups() {
    return {
      dbTools: this.config?.registerDbAgentTools !== false && this.featureSettings?.dbTools !== false,
      tunnelTools: this.featureSettings?.tunnelTools !== false,
      logTools: this.featureSettings?.logTools !== false
    };
  }
  registerTools(ctx) {
    registerSshSessionTools(ctx, this);
    registerSftpTools(ctx, this);
    const groups = this.configuredToolGroups();
    if (groups.tunnelTools) registerTunnelTools(ctx, this);
    registerBatchTools(ctx, this);
    if (groups.dbTools) registerDbTools(ctx, this, { onDemand: this.config?.dbToolsOnDemand });
    if (groups.logTools) registerSessionLogTools(ctx, this);
    this.registeredToolGroups = groups;
  }
  // ── internals ──────────────────────────────────────────────────────────────
  recordExit(session, exit) {
    if (session.exited !== null) return;
    session.exited = exit;
    if (exit?.reason) this.log(`SSH terminal ended: connection=${session.connectionId}, session=${session.id}, reason=${exit.reason}, code=${exit.code}`);
    try {
      void this.sessionLogStore()?.end(session.id, { exitCode: exit?.code ?? null, reason: exit?.reason }).catch(() => {
      });
    } catch {
    }
    if (session.connectionId !== void 0) {
      const conn = this.connections.get(session.connectionId);
      if (conn !== void 0) conn.sessions.delete(session.id);
    }
    this.wakeWaiters(session, exit);
    this.notifyStreamListeners(session, "");
  }
  rememberExit(id, exit) {
    if (this.exitedSessions.size >= MAX_EXIT_TOMBSTONES) {
      const oldest = this.exitedSessions.keys().next().value;
      if (oldest !== void 0) this.exitedSessions.delete(oldest);
    }
    this.exitedSessions.set(id, exit);
  }
  wakeWaiters(session, exit) {
    if (session.waiters.length === 0) return;
    const cursorWaiters = session.waiters.filter((waiter) => waiter.cursor);
    session.waiters = session.waiters.filter((waiter) => !waiter.cursor);
    for (const waiter of cursorWaiters) waiter.resolve();
    if (session.waiters.length === 0) return;
    session.waiters.shift().resolve({
      ok: true,
      value: { data: this.drain(session), exit }
    });
    if (exit !== null) {
      for (const rest of session.waiters.splice(0)) {
        rest.resolve({ ok: true, value: { data: "", exit } });
      }
    }
  }
  /** Feed appended output to stream-push consumers; every listener sees every item. */
  notifyStreamListeners(session, _text) {
    if (session.streamListeners === void 0) return;
    for (const listener of session.streamListeners) {
      listener.wake?.();
    }
  }
  drain(session) {
    const pending = session.buffer;
    session.buffer = "";
    return encodeData(pending);
  }
};
export {
  LEGACY_VRP_ALGORITHMS,
  credentialDomainSpec,
  dbProfileDomainSpec,
  SshOpsService as default,
  isKexMismatchError,
  knownHostDomainSpec,
  loadSettingsRecord,
  normalizeDefaultUsername,
  normalizeTerminalEol,
  profileDomainSpec,
  settingsDomainSpec
};
