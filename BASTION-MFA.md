# 堡垒机二次验证（keyboard-interactive OTP）补丁版

本仓库是 [caoyiwei850/dsh-ssh-ops](https://github.com/caoyiwei850/dsh-ssh-ops) **v0.4.16** 的补丁版（MIT）。
原版只支持静态密码/私钥：当堡垒机在密码通过后要求 `keyboard-interactive` 一次性验证码时，
原版会拿保存的静态密码去回答 OTP 提示，必然认证失败。本版把「当次动态码」做成了插件能力。

> 非官方修改版，与上游作者无关；问题请在本仓库提 issue。

## 改了什么

- **工具参数**：`ssh_connect`、`ssh_connect_profile` 新增 `mfa_code`（一次性验证码）。
  不传时行为与原版一致。工具描述里提示模型：只问一次，连接返回 `mfa-required` 时去要当次的码。
- **认证流程**：`password` 通过（partial success）后直接进入 `keyboard-interactive`（不再重发密码）；
  `keyboard-interactive` 的 OTP 提示用 `mfa_code` 回答（最多 2 轮）；失败且未答 MFA 时返回错误码 `mfa-required`。
- **资源设置**：服务器配置增加每台的 `requireMfa` 开关（`SshProfileInfo` / `ssh_ops_profiles.json`），
  设置界面有对应勾选框与验证码输入框、徽标。
- **请求 schema**：`SshConnectRequest` / `SshProfileConnectRequest` 增加可选的 `mfaCode: string`。
- **不重放**：一次性码不持久化；断线重连时清空 `record.mfaCode`，不会拿旧码重试。

## 用法

```js
// 先不带码连一次，会得到 mfa-required；向操作者要当次 6 位动态码后立刻重连
ssh_connect_profile({ resource: "my-bastion-resource", mfa_code: "123456" })
```

- 密码框只填静态密码，**不要把验证码拼进密码**（会被拒）。
- 动态码通常 30–60 秒过期，取到码后立刻连，一次只提交一次。
- 连上后若是堡垒机菜单（GateShell 之类），按菜单/命令模式选择目标机。

## 安装

把本目录覆盖到 DSH profile 的 `node_modules/dsh-ssh-ops`（或 `npm pack` 后安装），
然后**完整退出并重启 DSH / 刷新页面**。补丁改的是 `lib/` 下构建产物，升级/重装插件会覆盖它们。

## 主要文件

- `lib/index.js` — host 侧：`mfaCode` 处理、keyboard-interactive 回答、`mfa-required`、`requireMfa`
- `lib/client.js` — 客户端：登录框的验证码输入、`requireMfa` 勾选与徽标
- `lib/chunks/chunk-6FAKCXJV.js` — 请求 schema（`mfaCode` / `requireMfa`）
- `lib/typert.js` — 类型声明同步

原版文档与完整功能说明见 `README.md`、`docs/`。
