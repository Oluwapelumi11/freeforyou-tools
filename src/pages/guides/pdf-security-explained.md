---
layout: ../../layouts/GuideLayout.astro
title: "PDF security explained: passwords, permissions, and redaction"
description: "The three things people mean by 'securing a PDF' — encryption passwords, permission restrictions, and redaction — and the mistakes that leave files exposed anyway."
dek: "Password, permissions, redaction — three different protections that people constantly confuse. Here's what each actually does."
datePublished: 2026-11-30
readingTime: "7 min read"
category: Security
---

"Can you make this PDF secure?" means at least three different things, and mixing them up is how confidential information ends up exposed in a document that looked locked. This guide separates the three main protections — passwords, permissions, and redaction — explains what each really does, and flags the classic mistakes.

## 1. Password encryption (controlling who can open it)

This is the strongest protection. When you add an **open password** (also called a user password), the PDF's contents are genuinely **encrypted**. Without the password, the file is unreadable — not hidden, but scrambled.

**Use it for:** anything truly confidential that you're sending or storing — financial statements, contracts, personal records.

**Do it right:**

- **Use a strong password** and share it through a *different channel* than the document itself. Emailing the file and the password in the same message defeats the purpose.
- **Remember the password is the key.** If it's lost, so is access — there's no backdoor for strong encryption.

A password-protect tool can add this in your browser so the sensitive file is never uploaded while you secure it.

## 2. Permissions (restricting what can be done)

A PDF can also carry an **owner password** that sets *permissions*: whether the document can be printed, copied, edited, or have text extracted. The file still opens normally — these rules just limit what a compliant reader lets the user do.

**Use it for:** discouraging casual copying, printing, or editing of a document you're sharing.

**Understand the limit:** permissions rely on the PDF reader choosing to honour them. They're a "please don't," not a vault. Many tools can remove permission restrictions from a file you're allowed to access, so **don't treat permissions as real protection for secret content.** If something must not be read, encrypt it with an open password instead.

## 3. Redaction (permanently removing content)

Redaction is the one people get catastrophically wrong. To redact is to **permanently remove** specific information — names, account numbers, salaries — from a document before sharing it.

**The classic mistake:** drawing a black rectangle over the text (or highlighting it black) and saving. The text is still there underneath — it's just covered by a shape. Anyone can select it, copy it, or delete the box and read it. The same goes for changing text colour to white or cropping a page visually: the data remains in the file.

**Real redaction removes the underlying content**, not just the view of it. A proper redaction tool deletes the text and image data in the redacted area so there's nothing left to recover. After redacting:

- **Check by trying to select text** in the redacted area — there should be nothing selectable.
- **Flatten the document** so no annotations or layers carry hidden data.
- **Strip metadata**, which can contain author names, software details, and edit history you didn't mean to share.

## Which protection do you actually need?

| Goal | Use |
|---|---|
| Stop unauthorised people opening the file | **Open password (encryption)** |
| Discourage printing/copying/editing | **Permissions** (weak — not for secrets) |
| Remove specific sensitive content before sharing | **Redaction** (must remove, not cover) |
| Prove the file hasn't been altered | **Digital signature** (see [e-signatures guide](/guides/are-electronic-signatures-legal/)) |

Often you'll combine them: redact the sensitive bits, then encrypt the result with a password before sending.

## Don't forget metadata

Every PDF carries metadata — author, creation software, timestamps, and sometimes remnants of previous edits. A document can look clean on the page while leaking information in its properties. Before sharing anything sensitive, clear the metadata as a final step.

## Do it privately

There's an irony in uploading a confidential file to a random website just to "secure" it — you've exposed it in the act of protecting it. Tools that run in your browser avoid that entirely: you can [protect, redact, and clean a PDF](https://pdf.freeforyou.tools/) with the file staying on your device the whole time. (Why that matters: [are online PDF tools safe?](/guides/are-online-pdf-tools-safe/))

## The takeaway

Three different jobs, three different tools: **encrypt** to control who opens a file, **restrict permissions** to gently limit actions (but never to hide secrets), and **redact** to permanently remove content — covering text with a black box is not redaction. Add a metadata cleanup at the end, and your "secure PDF" will actually be secure.
