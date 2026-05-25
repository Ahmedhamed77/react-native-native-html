package com.nativehtml

import android.graphics.Typeface
import android.text.Spanned
import android.text.style.ForegroundColorSpan
import android.text.style.StrikethroughSpan
import android.text.style.StyleSpan
import android.text.style.UnderlineSpan
import android.text.style.URLSpan
import androidx.core.text.HtmlCompat
import com.facebook.react.bridge.ReactApplicationContext
import org.json.JSONArray
import org.json.JSONObject

class NativeHtmlModule(reactContext: ReactApplicationContext) :
  NativeNativeHtmlSpec(reactContext) {

  override fun getName(): String = NAME

  override fun parseHtml(html: String): String {
    if (html.isBlank()) {
      return "[]"
    }

    val spanned: Spanned = HtmlCompat.fromHtml(
      html,
      HtmlCompat.FROM_HTML_MODE_LEGACY
    )

    val parts = JSONArray()
    val text = spanned.toString()

    val urlSpans = spanned.getSpans(0, spanned.length, URLSpan::class.java)
    val colorSpans = spanned.getSpans(0, spanned.length, ForegroundColorSpan::class.java)
    val styleSpans = spanned.getSpans(0, spanned.length, StyleSpan::class.java)
    val underlineSpans = spanned.getSpans(0, spanned.length, UnderlineSpan::class.java)
    val strikeSpans = spanned.getSpans(0, spanned.length, StrikethroughSpan::class.java)

    val boundaries = sortedSetOf(0, text.length)

    for (span in urlSpans) {
      addSpanBoundaries(spanned, span, boundaries)
    }

    for (span in colorSpans) {
      addSpanBoundaries(spanned, span, boundaries)
    }

    for (span in styleSpans) {
      addSpanBoundaries(spanned, span, boundaries)
    }

    for (span in underlineSpans) {
      addSpanBoundaries(spanned, span, boundaries)
    }

    for (span in strikeSpans) {
      addSpanBoundaries(spanned, span, boundaries)
    }

    val sortedBoundaries = boundaries.toList()

    for (index in 0 until sortedBoundaries.lastIndex) {
      val start = sortedBoundaries[index]
      val end = sortedBoundaries[index + 1]
      if (start == end) {
        continue
      }

      val substring = text.substring(start, end)
      if (substring.isEmpty()) {
        continue
      }

      val urlSpan = urlSpans.firstOrNull { covers(spanned, it, start, end) }
      val colorSpan = colorSpans.lastOrNull { covers(spanned, it, start, end) }
      val matchingStyleSpans = styleSpans.filter { covers(spanned, it, start, end) }

      val part = JSONObject()
      part.put("type", if (urlSpan != null) "link" else "text")
      part.put("text", substring)

      if (urlSpan != null) {
        part.put("href", urlSpan.url)
      }

      if (colorSpan != null) {
        part.put("color", String.format("#%06X", 0xFFFFFF and colorSpan.foregroundColor))
      }

      if (matchingStyleSpans.any { it.style == Typeface.BOLD || it.style == Typeface.BOLD_ITALIC }) {
        part.put("fontWeight", "bold")
      }

      if (matchingStyleSpans.any { it.style == Typeface.ITALIC || it.style == Typeface.BOLD_ITALIC }) {
        part.put("fontStyle", "italic")
      }

      when {
        strikeSpans.any { covers(spanned, it, start, end) } ->
          part.put("textDecorationLine", "line-through")
        underlineSpans.any { covers(spanned, it, start, end) } ->
          part.put("textDecorationLine", "underline")
      }

      appendPart(parts, part)
    }

    return parts.toString()
  }

  private fun addSpanBoundaries(
    spanned: Spanned,
    span: Any,
    boundaries: MutableSet<Int>
  ) {
    val start = spanned.getSpanStart(span).coerceAtLeast(0)
    val end = spanned.getSpanEnd(span).coerceAtMost(spanned.length)
    if (start < end) {
      boundaries.add(start)
      boundaries.add(end)
    }
  }

  private fun covers(spanned: Spanned, span: Any, start: Int, end: Int): Boolean {
    return spanned.getSpanStart(span) <= start && spanned.getSpanEnd(span) >= end
  }

  private fun appendPart(parts: JSONArray, part: JSONObject) {
    if (parts.length() == 0) {
      parts.put(part)
      return
    }

    val previous = parts.getJSONObject(parts.length() - 1)
    if (sameStyle(previous, part)) {
      previous.put("text", previous.getString("text") + part.getString("text"))
    } else {
      parts.put(part)
    }
  }

  private fun sameStyle(a: JSONObject, b: JSONObject): Boolean {
    val keys = listOf("type", "href", "color", "fontWeight", "fontStyle", "textDecorationLine")
    return keys.all { a.optString(it, "") == b.optString(it, "") }
  }

  companion object {
    const val NAME = NativeNativeHtmlSpec.NAME
  }
}
