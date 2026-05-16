package com.nativehtml

import com.facebook.react.bridge.ReactApplicationContext

class NativeHtmlModule(reactContext: ReactApplicationContext) :
  NativeNativeHtmlSpec(reactContext) {

  override fun multiply(a: Double, b: Double): Double {
    return a * b
  }

  companion object {
    const val NAME = NativeNativeHtmlSpec.NAME
  }
}
