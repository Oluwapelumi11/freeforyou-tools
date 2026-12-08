---
layout: ../../layouts/GuideLayout.astro
title: "Digital signature vs electronic signature: what's the difference?"
description: "People use the terms interchangeably, but they mean different things. One is any mark of agreement; the other is cryptographically verifiable. Here's when each matters."
dek: "Every digital signature is electronic, but not every electronic signature is digital. The gap between them is tamper-evidence."
datePublished: 2026-12-08
readingTime: "6 min read"
category: Signing
---

"Digital signature" and "electronic signature" sound like the same thing said two ways. They're not. The difference is small in everyday use and important in exactly the situations where signatures matter most — contracts, compliance, and any document someone might later dispute. Here's the distinction, in plain terms, and when you should care.

## The short version

- An **electronic signature** (e-signature) is *any* electronic indication that a person agrees to a document: a typed name, a drawn squiggle on a touchscreen, a "click to accept" button, an image of your handwritten signature pasted onto a PDF.
- A **digital signature** is a specific, cryptographic technology that mathematically binds a signature to a document and to a verified identity, and detects if either is changed afterwards.

The relationship is nesting: **every digital signature is a kind of electronic signature, but most electronic signatures are not digital signatures.** One is a broad legal concept; the other is a particular technical method.

## What an electronic signature actually is

An e-signature is about *intent*. If you typed your name at the bottom of an agreement, or drew it with your finger, or clicked "I agree," you've expressed consent electronically, and in most countries that's legally valid for ordinary business. The law (eIDAS in the EU, the ESIGN Act and UETA in the US, and equivalents elsewhere) deliberately defines e-signatures broadly so that everyday agreements don't need special technology. We cover the legal side in detail in [are electronic signatures legal and safe?](/guides/are-electronic-signatures-legal/).

The weakness of a plain e-signature is that, on its own, it proves very little about *who* signed and *whether the document changed afterwards*. A typed name or a pasted signature image can be copied onto another document in seconds. For low-stakes agreements that's fine — the surrounding evidence (the email thread, the context, both parties' conduct) carries the weight. For high-stakes ones, it's thin.

## What a digital signature adds

A digital signature uses public-key cryptography to close those gaps. When you digitally sign a document:

1. The software creates a unique mathematical fingerprint (a "hash") of the document's exact contents.
2. That fingerprint is encrypted with your private key — a secret only you hold.
3. The result is embedded in the document, along with a certificate that ties your key to a verified identity.

Anyone opening the document can then check two things automatically: that it was signed by the holder of that key, and that **not a single byte has changed since**. Alter the document after signing — even one character — and the fingerprint no longer matches, and the signature shows as invalid. That's the superpower: **tamper-evidence**. It doesn't stop someone editing the file; it makes any edit *detectable*.

The identity part depends on where the certificate comes from. A self-signed certificate proves the document hasn't changed but not who you are. A certificate from a trusted Certificate Authority, or a government-backed scheme, adds verified identity — which is what regulated and cross-border agreements often require.

## When each is the right choice

**A plain electronic signature is enough for:**

- Internal approvals and sign-offs
- Routine client agreements, quotes, and engagement letters
- NDAs and everyday contracts between parties who trust each other
- Anything where convenience matters and the dispute risk is low

**A digital signature is worth the extra setup for:**

- High-value or legally sensitive contracts
- Documents that must satisfy a specific regulation or standard (many sectors and governments mandate it)
- Anything where you need to *prove*, later and to a third party, that the signed version is unaltered
- Cross-border agreements with formal identity requirements

In practice, most freelancers and small businesses live entirely in e-signature territory and never need a cryptographic digital signature. But knowing the difference means you won't be caught out when a client, a lawyer, or a regulator asks for "a digital signature" and means the strict kind.

## Tiers you might see named

In the EU's eIDAS framework (and echoed elsewhere) you'll sometimes see three levels:

- **Simple electronic signature (SES):** the basic e-signature — typed name, drawn mark, click-to-accept.
- **Advanced electronic signature (AES):** uniquely linked to the signer and able to detect tampering — effectively a digital signature.
- **Qualified electronic signature (QES):** an advanced signature backed by a qualified certificate and secure device, given the same legal standing as a handwritten signature.

Higher tiers mean more assurance and more friction. The right level is the lowest one that satisfies the people who'll rely on the document.

## The practical takeaway

For day-to-day work, add an e-signature and keep your evidence trail (the email, the dates, the context). When a document is high-stakes or someone specifies a *digital* signature, that's your cue that a cryptographic, identity-backed signature is being asked for — a different and stronger tool.

Either way, keep the signed file's integrity in mind: don't re-save or re-export a digitally signed document, or you'll break the very signature you added. And strip anything you don't want travelling with it; see [hidden metadata in your documents](/guides/hidden-metadata-in-your-documents/).

You can sign PDFs, add a drawn or typed signature, and lock the finished file — all in your browser, so the document never leaves your device — using the [free tools here](/) or the full [130+ tool toolkit at pdf.freeforyou.tools](https://pdf.freeforyou.tools/).
