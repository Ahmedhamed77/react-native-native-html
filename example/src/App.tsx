import { Text, StyleSheet, ScrollView, View } from 'react-native';
import {
  NativeHtmlText,
  htmlTestCases,
  parseHtml,
} from 'react-native-native-html';

const SUPPORTED_TAGS = ['a', 'font', 'p', 'br', 'strong', 'em', 'u', 's'];

export default function App() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.hero}>
        <View style={styles.heroRail} />
        <View style={styles.heroContent}>
          <Text style={styles.eyebrow}>Native module demo</Text>
          <Text style={styles.screenTitle}>HTML text lab</Text>
          <Text style={styles.screenSubtitle}>
            Compact native rendering for links, colors, emphasis, entities, and
            short CMS fragments.
          </Text>
        </View>
      </View>

      <View style={styles.summaryRow}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>{htmlTestCases.length}</Text>
          <Text style={styles.summaryLabel}>Cases</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>{SUPPORTED_TAGS.length}</Text>
          <Text style={styles.summaryLabel}>Tags</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>0</Text>
          <Text style={styles.summaryLabel}>Webviews</Text>
        </View>
      </View>

      <View style={styles.tagStrip}>
        {SUPPORTED_TAGS.map((tag) => (
          <Text key={tag} style={styles.tag}>
            {`<${tag}>`}
          </Text>
        ))}
      </View>

      {htmlTestCases.map((testCase, index) => {
        const parsed = parseHtml(testCase.source);

        return (
          <View key={testCase.title} style={styles.case}>
            <View style={styles.caseHeader}>
              <Text style={styles.caseNumber}>
                {String(index + 1).padStart(2, '0')}
              </Text>
              <View style={styles.caseTitleBlock}>
                <Text style={styles.header}>{testCase.title}</Text>
                <Text style={styles.note}>{testCase.note}</Text>
              </View>
            </View>

            <View style={styles.previewBox}>
              <Text style={styles.sectionLabel}>Native text preview</Text>
              <NativeHtmlText
                html={testCase.source}
                style={styles.textStyle}
                linkStyle={styles.linkStyle}
              />
            </View>

            <View style={styles.sourceBox}>
              <Text style={styles.sectionLabel}>Source HTML</Text>
              <Text style={styles.sourceText}>{testCase.source}</Text>
            </View>

            <View style={styles.jsonBox}>
              <Text style={styles.sectionLabel}>Parsed parts</Text>
              <Text style={styles.code}>{JSON.stringify(parsed, null, 2)}</Text>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 18,
    paddingTop: 64,
    paddingBottom: 32,
    gap: 16,
    backgroundColor: '#F4F0E8',
  },
  hero: {
    minHeight: 178,
    borderRadius: 8,
    backgroundColor: '#1E2428',
    overflow: 'hidden',
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#111719',
  },
  heroRail: {
    width: 12,
    backgroundColor: '#F0B429',
  },
  heroContent: {
    flex: 1,
    padding: 22,
    justifyContent: 'flex-end',
  },
  eyebrow: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 4,
    overflow: 'hidden',
    backgroundColor: '#DFF3EA',
    color: '#11604C',
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  screenTitle: {
    marginTop: 18,
    fontSize: 40,
    lineHeight: 44,
    fontWeight: '900',
    color: '#FFFDF8',
  },
  screenSubtitle: {
    marginTop: 10,
    maxWidth: 320,
    fontSize: 15,
    lineHeight: 22,
    color: '#C8D0CB',
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 10,
  },
  summaryItem: {
    flex: 1,
    minHeight: 78,
    padding: 14,
    borderRadius: 8,
    backgroundColor: '#FFFDF8',
    borderWidth: 1,
    borderColor: '#DED8CB',
    justifyContent: 'space-between',
  },
  summaryValue: {
    color: '#1E2428',
    fontSize: 26,
    lineHeight: 28,
    fontWeight: '900',
  },
  summaryLabel: {
    color: '#74736E',
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  tagStrip: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 4,
    overflow: 'hidden',
    backgroundColor: '#E9EFFD',
    color: '#244FAA',
    fontSize: 12,
    lineHeight: 15,
    fontWeight: '800',
  },
  case: {
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#FFFDF8',
    borderWidth: 1,
    borderColor: '#DED8CB',
    gap: 12,
  },
  caseHeader: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  caseNumber: {
    width: 42,
    height: 42,
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: '#1E2428',
    color: '#F0B429',
    fontSize: 15,
    lineHeight: 42,
    textAlign: 'center',
    fontWeight: '900',
  },
  caseTitleBlock: {
    flex: 1,
    minWidth: 0,
  },
  header: {
    color: '#1E2428',
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '900',
  },
  note: {
    marginTop: 5,
    color: '#6E716B',
    fontSize: 13,
    lineHeight: 19,
  },
  previewBox: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5DED2',
  },
  sourceBox: {
    padding: 12,
    borderRadius: 6,
    backgroundColor: '#F7F2E8',
    borderWidth: 1,
    borderColor: '#E7DFD1',
  },
  jsonBox: {
    padding: 12,
    borderRadius: 6,
    backgroundColor: '#182024',
    borderWidth: 1,
    borderColor: '#101619',
  },
  sectionLabel: {
    marginBottom: 8,
    color: '#7A776F',
    fontSize: 10,
    lineHeight: 13,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  textStyle: {
    color: '#252A27',
    fontSize: 16,
    lineHeight: 24,
  },
  linkStyle: {
    color: '#2867D8',
    fontWeight: '800',
  },
  sourceText: {
    color: '#384039',
    fontSize: 12,
    lineHeight: 18,
    fontFamily: 'Courier',
  },
  code: {
    color: '#D7F6E7',
    fontSize: 11,
    lineHeight: 17,
    fontFamily: 'Courier',
  },
});
