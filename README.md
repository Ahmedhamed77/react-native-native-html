# react-native-native-html

Native HTML text rendering for React Native

This package is intentionally small: it parses simple HTML text with native
platform parsers and renders the result with nested React Native `<Text>` nodes.
It is aimed at short CMS descriptions and compact rich text returned by product
APIs, not full document rendering.

## Installation


```sh
npm install react-native-native-html
```


## Usage


```js
import { NativeHtmlText, parseHtml } from 'react-native-native-html';

// ...

<NativeHtmlText
  html={'Read <a href="https://example.com">docs</a> <font color="#2563EB">online</font>.'}
  style={{ fontSize: 16, lineHeight: 24, color: '#242824' }}
  linkStyle={{ color: '#2563EB', fontWeight: '600' }}
/>

const parts = parseHtml('<strong>Bold</strong> text');
```

## Supported Inline Features

- Text, paragraphs, line breaks, and decoded HTML entities
- Links from `<a href="...">`
- Font colors from `<font color="...">` and native color spans
- Bold, italic, underline, and strikethrough spans when the platform parser
  produces them
- Flattened list text from platform parsers

Links are only opened for `http:`, `https:`, `mailto:`, `tel:`, or safe relative
URLs.

## Coverage Harness

- React Native example: `example/src/App.tsx`

The cases cover common compact rich-text shapes: plain descriptions, `<p>`,
`<br>`, `<a>`, `<font color>`, nested colored links, common emphasis tags,
entities, and flattened lists.


## Contributing

- [Development workflow](CONTRIBUTING.md#development-workflow)
- [Sending a pull request](CONTRIBUTING.md#sending-a-pull-request)
- [Code of conduct](CODE_OF_CONDUCT.md)

## License

MIT

---

Made with [create-react-native-library](https://github.com/callstack/react-native-builder-bob)
