---
title: 'Blog for Vite 0.8: subscribe by feed or email'
blog:
  date: 2026-12-20T23:00:00-05:00
  summary: Readers can now follow a Blog for Vite site from one Subscribe link, in a feed reader or by email.
  image: /covers/vite-blog.png
  imageAlt: 'The BinaryNoir detective beside the words "Vite plugin: Blog for Vite"'
  tags: [vite-blog]
  category: Releases
---

# Blog for Vite 0.8: subscribe by feed or email

A row of RSS, Atom and JSON links asks readers to know what a feed is. [Blog for Vite](/plugins/vite-blog) now gives them one Subscribe link that explains itself. In 0.8.0 it can also send readers who'd rather have email to your own signup page.

## The subscribe dialog

- One **Subscribe** link at the end of each list, and in the browse bar, opens a small dialog in place of a page of raw XML.
- Readers pick RSS, Atom or JSON Feed, with a line on each, and the choice is remembered.
- They can copy the address, open it in their feed reader app, view the feed, or read "What is a feed?".
- Esc closes it and focus goes back to the link. With no script, the link opens the feed as before.
- It needs no change to a strict Content Security Policy.

## New in 0.8: an email link

Give `email` the page where readers sign up, and the dialog ends with "Rather have new posts by email? Get them by email". The plugin keeps no list of its own: the link goes to whatever signup page you already have.

```ts
enhanceFeedLinks({ feeds: blog.feeds, title: blog.feedTitle, email: '/newsletter/' });
```

On blog pages, `enhanceBlogPage()` takes the same link as `subscribeEmail`.

## Also new

- The announcement banner no longer shows on the announced post's own page, where it would link to the page you're reading.

## Update

```sh
npm install --save-dev @binarynoir/vite-plugin-blog@latest
```

[Subscribing](https://github.com/binarynoir/vite-plugin-blog#subscribing) in the README covers every option.
