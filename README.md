# BRIEF prompt form

A small form that runs inside Claude chat and helps people write a complete prompt in five steps:

| Letter | Step | What it asks |
|---|---|---|
| **B** | Background | Who you are, who will read the result, and why you need it |
| **R** | Request | The one job, starting with a verb |
| **I** | Inputs | The facts, notes or files to work from |
| **E** | End result | Format, length and tone |
| **F** | Fine print | Limits, and what to do when unsure |

Each step shows a live pointer as you type. A review screen shows the finished prompt, and **Send to Claude** posts it into the chat once all five steps are done and the privacy box is ticked.

## How it loads

Claude shows the form with a two-line loader, pinned to one commit and checked with a Subresource Integrity hash, so browsers only run the exact file that was released:

```html
<div id="brief-form" data-request=""></div>
<script src="https://cdn.jsdelivr.net/gh/jaydevraux/brief-form@<commit>/brief-form.js" integrity="sha384-…" crossorigin="anonymous"></script>
```

`data-request` can carry a starting request to prefill step R.

## Privacy

The script has no network calls. What people type stays in the chat page and is only sent when they select **Send to Claude**. It flags emails, phone numbers, unit numbers, 9-digit numbers and long account numbers, and offers to swap them for placeholders before sending.

## Releasing a new version

1. Edit `brief-form.js` and test it.
2. Commit and push. Note the full commit hash (`git rev-parse HEAD`).
3. Get the new file hash: `openssl dgst -sha384 -binary brief-form.js | openssl base64 -A`
4. Update the commit and `integrity` value in the loader that shows the form.

Old commits keep working, so nothing changes for anyone until the loader points at the new commit.
