# Open source contributions

Checked the author, merge status, code changes and tests for the four pull requests in [Rohit’s résumé](../resume.pdf) and the subsequent NATS CLI contribution on 15 December 2026. GitHub lists [kayden-vs](https://github.com/kayden-vs) as the author of each. Dates below use UTC.

| Merged | Pull request | What changed |
| --- | --- | --- |
| 13 Dec 2026 | [NilAway #577](https://github.com/uber-go/nilaway/pull/577) | NilAway could lose a pointer when a function returned both a pointer and an error. Restricting the error wrapper rule to single-result functions lets the analyzer track both values. The [regression test](https://github.com/uber-go/nilaway/pull/577/files) catches a nil dereference even after the caller checks the error. |
| 13 Dec 2026 | [NilAway #578](https://github.com/uber-go/nilaway/pull/578) | An interface method expression passes its receiver as the first argument. [Tracking that conversion](https://github.com/uber-go/nilaway/pull/578/files) lets NilAway trace a nil pointer from the concrete method to a dereference through the interface. |
| 15 Dec 2026 | [NATS CLI #1779](https://github.com/nats-io/natscli/pull/1779) | Both `nats backup restore stream` and `nats s restore` now accept stream configuration flags. Explicit flags override the backup or `--config` values while preserving other settings and the original backup. [CLI tests](https://github.com/nats-io/natscli/pull/1779/files) cover both commands, invalid input and override precedence. |
| 14 Dec 2026 | [Memos #6753](https://github.com/usememos/memos/pull/6753) | The REST gateway now returns HTTP 413 and the byte limit for oversized memo content. The previous 429 could send clients into unnecessary retries. The [gateway change and test](https://github.com/usememos/memos/pull/6753/files) preserve the RPC error code and structured quota details. |
| 14 Dec 2026 | [ORAS #2577](https://github.com/oras-project/oras/pull/2577) | When `--config` matched the manifest title, `oras pull` saved one file but listed it twice. [Both reporting paths now check digest and title together](https://github.com/oras-project/oras/pull/2577/files), so two distinct filenames still appear separately. |

The [PRAMAAN submission](https://github.com/vedanthk-engr/promptwaves-submissions/pull/70) documents a competition entry. It belongs with projects if featured separately.
