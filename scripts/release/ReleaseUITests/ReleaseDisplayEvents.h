#import <Foundation/Foundation.h>
#import <CoreGraphics/CoreGraphics.h>

@interface ReleaseDisplayEvents : NSObject
+ (BOOL)touchFrom:(CGPoint)start to:(CGPoint)end duration:(double)duration displayID:(unsigned long long)displayID;
+ (BOOL)touchFrom:(CGPoint)start to:(CGPoint)end duration:(double)duration displayID:(unsigned long long)displayID orientation:(long long)orientation;
@end
