#import "ReleaseDisplayEvents.h"
#import <XCTest/XCTest.h>

// Test-runner-only XCTest event routing for the Duo's secondary display.
// The event selectors follow XCTest's synthesizer as documented by the
// WebDriverAgent project: docs/multiple-displays.md and FBXCTestDaemonsProxy.m.
// These files are never linked into Snippeta or any shipping extension.
@interface NSObject (ReleaseEventRouting)
- (instancetype)initWithName:(NSString *)name displayID:(unsigned long long)displayID interfaceOrientation:(long long)orientation;
- (instancetype)initForTouchAtPoint:(CGPoint)point offset:(double)offset;
- (void)moveToPoint:(CGPoint)point atOffset:(double)offset;
- (void)liftUpAtOffset:(double)offset;
- (void)addPointerEventPath:(id)path;
- (id)eventSynthesizer;
- (void)synthesizeEvent:(id)event completion:(void (^)(BOOL, NSError *))completion;
@end

@implementation ReleaseDisplayEvents
+ (BOOL)touchFrom:(CGPoint)start to:(CGPoint)end duration:(double)duration displayID:(unsigned long long)displayID {
  return [self touchFrom:start to:end duration:duration displayID:displayID orientation:1];
}
+ (BOOL)touchFrom:(CGPoint)start to:(CGPoint)end duration:(double)duration displayID:(unsigned long long)displayID orientation:(long long)orientation {
  Class recordClass = NSClassFromString(@"XCSynthesizedEventRecord");
  Class pathClass = NSClassFromString(@"XCPointerEventPath");
  if (![recordClass instancesRespondToSelector:@selector(initWithName:displayID:interfaceOrientation:)]) return NO;
  id record = [[recordClass alloc] initWithName:@"Release Studio inner touch" displayID:displayID interfaceOrientation:orientation];
  id path = [[pathClass alloc] initForTouchAtPoint:start offset:0];
  if (duration > 0) [path moveToPoint:end atOffset:duration];
  [path liftUpAtOffset:MAX(duration, 0.05)];
  [record addPointerEventPath:path];
  __block BOOL finished = NO, succeeded = NO;
  [[[XCUIDevice sharedDevice] eventSynthesizer] synthesizeEvent:record completion:^(BOOL result, NSError *error) {
    succeeded = result && error == nil;
    finished = YES;
  }];
  NSDate *deadline = [NSDate dateWithTimeIntervalSinceNow:15];
  while (!finished && deadline.timeIntervalSinceNow > 0) {
    [[NSRunLoop currentRunLoop] runUntilDate:[NSDate dateWithTimeIntervalSinceNow:0.01]];
  }
  return finished && succeeded;
}
@end
