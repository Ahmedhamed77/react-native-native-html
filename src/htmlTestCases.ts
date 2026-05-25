export interface HtmlTestCase {
  title: string;
  source: string;
  note: string;
}

export const htmlTestCases: HtmlTestCase[] = [
  {
    title: 'Plain service copy',
    source: 'Doors open at 19:00.\n\nSeat: 12, Row: 4',
    note: 'Plain text with preserved line breaks and appended metadata.',
  },
  {
    title: 'Paragraphs and breaks',
    source:
      'Primary description with a manual break.<br><br><a href="https://example.com/help">Open help center</a>',
    note: 'Common CMS output: text, <br>, and an inline link.',
  },
  {
    title: 'Paragraph import',
    source:
      '<p>First paragraph from an external feed.</p><p>Second paragraph with useful details.</p>',
    note: 'Paragraph-wrapped descriptions from external systems.',
  },
  {
    title: 'Font color',
    source:
      'Default copy with <font color="#2563EB">blue inline text</font> and <font color="#8B0000">warning text</font>.',
    note: 'Matches the custom <font> support in the old RenderHtmlText wrapper.',
  },
  {
    title: 'Nested colored link',
    source:
      'Read the <a href="mailto:support@example.com"><font color="#2563EB">support email</font></a> before buying.',
    note: 'Regression case for overlapping URL and color spans.',
  },
  {
    title: 'Text emphasis',
    source:
      'Use <strong>bold</strong>, <em>italic</em>, <u>underline</u>, and <s>struck</s> text.',
    note: 'Common WYSIWYG tags that the old renderer handled by default.',
  },
  {
    title: 'Entities and unsafe links',
    source:
      'Price &amp; terms&nbsp;apply. <a href="javascript:alert(1)">Unsafe JS link</a> remains visible but should not open.',
    note: 'Entity decoding plus JS-side link safety.',
  },
  {
    title: 'Lists',
    source: '<ul><li>Arrive early</li><li>Keep your ticket QR ready</li></ul>',
    note: 'Platform parsers flatten lists; this checks readable text output.',
  },
];
