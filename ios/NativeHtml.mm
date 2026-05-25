#import "NativeHtml.h"
#import <React/RCTUtils.h>
#import <UIKit/UIKit.h>

@implementation NativeHtml

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params
{
    return std::make_shared<facebook::react::NativeNativeHtmlSpecJSI>(params);
}

+ (NSString *)moduleName
{
  return @"NativeHtml";
}

- (NSString *)parseHtml:(NSString *)html
{
  if (!html || html.length == 0) {
    return @"[]";
  }

  NSData *data = [html dataUsingEncoding:NSUTF8StringEncoding];
  NSError *error = nil;
  NSDictionary *options = @{
    NSDocumentTypeDocumentAttribute: NSHTMLTextDocumentType,
    NSCharacterEncodingDocumentAttribute: @(NSUTF8StringEncoding)
  };

  NSAttributedString *attributedString = [[NSAttributedString alloc]
    initWithData:data
    options:options
    documentAttributes:nil
    error:&error];

  if (error || !attributedString) {
    return RCTJSONStringify(@[@{@"type": @"text", @"text": html}], nil);
  }

  NSMutableArray *parts = [NSMutableArray array];
  NSString *string = attributedString.string;
  NSUInteger length = string.length;

  NSUInteger i = 0;
  while (i < length) {
    NSRange effectiveRange;
    NSDictionary *attrs = [attributedString attributesAtIndex:i effectiveRange:&effectiveRange];

    NSString *substring = [string substringWithRange:effectiveRange];
    if (substring.length == 0) {
      i = NSMaxRange(effectiveRange);
      continue;
    }

    NSMutableDictionary *part = [NSMutableDictionary dictionary];
    part[@"type"] = @"text";
    part[@"text"] = substring;

    id url = attrs[NSLinkAttributeName];
    if (url) {
      part[@"type"] = @"link";
      if ([url isKindOfClass:[NSURL class]]) {
        part[@"href"] = ((NSURL *)url).absoluteString;
      } else if ([url isKindOfClass:[NSString class]]) {
        part[@"href"] = url;
      }
    }

    UIColor *color = attrs[NSForegroundColorAttributeName];
    if (color && [color isKindOfClass:[UIColor class]]) {
      NSString *hex = [self hexStringForColor:color];
      if (hex) {
        part[@"color"] = hex;
      }
    }

    UIFont *font = attrs[NSFontAttributeName];
    if (font && [font isKindOfClass:[UIFont class]]) {
      UIFontDescriptorSymbolicTraits traits = font.fontDescriptor.symbolicTraits;
      if ((traits & UIFontDescriptorTraitBold) != 0) {
        part[@"fontWeight"] = @"bold";
      }
      if ((traits & UIFontDescriptorTraitItalic) != 0) {
        part[@"fontStyle"] = @"italic";
      }
    }

    NSNumber *strike = attrs[NSStrikethroughStyleAttributeName];
    NSNumber *underline = attrs[NSUnderlineStyleAttributeName];
    if (strike && strike.integerValue != 0) {
      part[@"textDecorationLine"] = @"line-through";
    } else if (underline && underline.integerValue != 0) {
      part[@"textDecorationLine"] = @"underline";
    }

    [self appendPart:part toParts:parts];
    i = NSMaxRange(effectiveRange);
  }

  return RCTJSONStringify(parts, nil) ?: @"[]";
}

- (NSString *)hexStringForColor:(UIColor *)color
{
  CGFloat r, g, b, a;
  if ([color getRed:&r green:&g blue:&b alpha:&a]) {
    return [NSString stringWithFormat:@"#%02X%02X%02X",
      (int)round(r * 255), (int)round(g * 255), (int)round(b * 255)];
  }

  CGFloat white;
  if ([color getWhite:&white alpha:&a]) {
    int component = (int)round(white * 255);
    return [NSString stringWithFormat:@"#%02X%02X%02X", component, component, component];
  }

  return nil;
}

- (void)appendPart:(NSMutableDictionary *)part toParts:(NSMutableArray *)parts
{
  NSMutableDictionary *previous = parts.lastObject;
  if (previous && [self part:previous hasSameStyleAsPart:part]) {
    previous[@"text"] = [previous[@"text"] stringByAppendingString:part[@"text"]];
  } else {
    [parts addObject:part];
  }
}

- (BOOL)part:(NSDictionary *)a hasSameStyleAsPart:(NSDictionary *)b
{
  NSArray<NSString *> *keys = @[
    @"type",
    @"href",
    @"color",
    @"fontWeight",
    @"fontStyle",
    @"textDecorationLine"
  ];

  for (NSString *key in keys) {
    id av = a[key] ?: @"";
    id bv = b[key] ?: @"";
    if (![av isEqual:bv]) {
      return NO;
    }
  }

  return YES;
}

@end
