#import "AppDelegate.h"

#import <React/RCTBundleURLProvider.h>
#import <ReactAppDependencyProvider/RCTAppDependencyProvider.h>

#import <React/RCTLinkingManager.h>
#import <React/RCTConstants.h>
#import <React/RCTEventEmitter.h>

#import <Firebase.h>

// Display geometry is used only for safe-area presentation, never navigation.
@interface SnippetaLayoutViewController : UIViewController
@end
@implementation SnippetaLayoutViewController
- (void)viewDidLayoutSubviews
{
  [super viewDidLayoutSubviews];
  [[NSNotificationCenter defaultCenter] postNotificationName:RCTWindowFrameDidChangeNotification object:self];
}
@end

@interface SnippetaLayoutModule : RCTEventEmitter <RCTBridgeModule>
@property(nonatomic) BOOL observing;
@property(nonatomic, copy) NSDictionary *lastGeometry;
@end
@implementation SnippetaLayoutModule
RCT_EXPORT_MODULE(LayoutNative)
+ (BOOL)requiresMainQueueSetup { return YES; }
- (dispatch_queue_t)methodQueue { return dispatch_get_main_queue(); }
- (NSArray<NSString *> *)supportedEvents { return @[@"layoutGeometry"]; }
- (NSDictionary *)geometry
{
  UIWindow *window = UIApplication.sharedApplication.delegate.window;
  UIWindowScene *scene = window.windowScene;
  CGRect bounds = scene.screen.bounds;
  CGFloat toolbarLeft = 0;
  CGFloat toolbarRight = 0;
  if (@available(iOS 26.0, *)) {
    if (UIDevice.currentDevice.userInterfaceIdiom == UIUserInterfaceIdiomPad) {
      UIView *root = window.rootViewController.view;
      // Window controls do not contribute to ordinary safeAreaInsets. Reserve
      // their corner-adapted region only in screen headers.
      UIEdgeInsets region = [root edgeInsetsForLayoutRegion:[UIViewLayoutRegion safeAreaLayoutRegionWithCornerAdaptation:UIViewLayoutRegionAdaptivityAxisHorizontal]];
      toolbarLeft = MAX(0, region.left - root.safeAreaInsets.left);
      toolbarRight = MAX(0, region.right - root.safeAreaInsets.right);
    }
  }
  return @{@"screenWidth": @(bounds.size.width), @"screenHeight": @(bounds.size.height),
           @"toolbarLeft": @(toolbarLeft), @"toolbarRight": @(toolbarRight),
           @"isPad": @(UIDevice.currentDevice.userInterfaceIdiom == UIUserInterfaceIdiomPad),
           @"primary": @([scene.session.role isEqualToString:UIWindowSceneSessionRoleApplication])};
}
- (void)startObserving
{
  self.observing = YES;
  [[NSNotificationCenter defaultCenter] addObserver:self selector:@selector(geometryChanged:) name:RCTWindowFrameDidChangeNotification object:nil];
}
- (void)stopObserving
{
  self.observing = NO;
  [[NSNotificationCenter defaultCenter] removeObserver:self];
}
- (void)geometryChanged:(NSNotification *)notification
{
  NSDictionary *geometry = [self geometry];
  if (self.observing && ![geometry isEqualToDictionary:self.lastGeometry]) {
    self.lastGeometry = geometry;
    [self sendEventWithName:@"layoutGeometry" body:geometry];
  }
}
RCT_EXPORT_METHOD(getGeometry:(RCTPromiseResolveBlock)resolve rejecter:(RCTPromiseRejectBlock)reject)
{
  resolve([self geometry]);
}
@end


@interface AppDelegate ()
@property (nonatomic, copy) NSDictionary *reactLaunchOptions;
@end

@interface SnippetaSceneDelegate : UIResponder <UIWindowSceneDelegate>
@property (nonatomic, strong) UIWindow *window;
@end

@implementation AppDelegate

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
  self.moduleName = @"Snippeta";
  self.dependencyProvider = [RCTAppDependencyProvider new];
  // You can add your custom initial props in the dictionary below.
  // They will be passed down to the ViewController used by React Native.
  self.initialProps = @{};
  self.reactLaunchOptions = launchOptions;
  self.automaticallyLoadReactNativeWindow = NO;
  
  [FIRApp configure];

  return [super application:application didFinishLaunchingWithOptions:launchOptions];
}

- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge
{
  return [self bundleURL];
}

- (NSURL *)bundleURL
{
#if DEBUG
  return [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@"index"];
#else
  return [[NSBundle mainBundle] URLForResource:@"main" withExtension:@"jsbundle"];
#endif
}

- (BOOL)application:(UIApplication *)application openURL:(NSURL *)url options:(NSDictionary<UIApplicationOpenURLOptionsKey,id> *)options
{
  return [RCTLinkingManager application:application openURL:url options:options];
}

@end

@implementation SnippetaSceneDelegate

- (void)scene:(UIScene *)scene willConnectToSession:(UISceneSession *)session options:(UISceneConnectionOptions *)connectionOptions
{
  if (![scene isKindOfClass:[UIWindowScene class]]) {
    return;
  }

  // React Native 0.77 owns its root-view factory on the application delegate.
  // Only this dependency comes from the app; geometry belongs to this scene.
  AppDelegate *appDelegate = (AppDelegate *)UIApplication.sharedApplication.delegate;
  NSMutableDictionary *launchOptions = [appDelegate.reactLaunchOptions mutableCopy] ?: [NSMutableDictionary new];
  UIOpenURLContext *urlContext = connectionOptions.URLContexts.anyObject;
  if (urlContext) {
    launchOptions[UIApplicationLaunchOptionsURLKey] = urlContext.URL;
  }

  UIView *rootView = [appDelegate.rootViewFactory viewWithModuleName:appDelegate.moduleName
                                                initialProperties:appDelegate.initialProps
                                                    launchOptions:launchOptions];
  UIViewController *rootViewController = [SnippetaLayoutViewController new];
  [appDelegate setRootView:rootView toRootViewController:rootViewController];
  self.window = [[UIWindow alloc] initWithWindowScene:(UIWindowScene *)scene];
  self.window.rootViewController = rootViewController;
  // Retain RN 0.77's compatibility reference for modules that use its window.
  appDelegate.window = self.window;
  [self.window makeKeyAndVisible];
}

- (void)scene:(UIScene *)scene openURLContexts:(NSSet<UIOpenURLContext *> *)URLContexts
{
  for (UIOpenURLContext *context in URLContexts) {
    NSMutableDictionary *options = [NSMutableDictionary new];
    if (context.options.sourceApplication) {
      options[UIApplicationOpenURLOptionsSourceApplicationKey] = context.options.sourceApplication;
    }
    if (context.options.annotation) {
      options[UIApplicationOpenURLOptionsAnnotationKey] = context.options.annotation;
    }
    options[UIApplicationOpenURLOptionsOpenInPlaceKey] = @(context.options.openInPlace);
    [RCTLinkingManager application:UIApplication.sharedApplication openURL:context.URL options:options];
  }
}

- (void)windowScene:(UIWindowScene *)windowScene didUpdateEffectiveGeometry:(UIWindowSceneGeometry *)previousEffectiveGeometry API_AVAILABLE(ios(26.0))
{
  [[NSNotificationCenter defaultCenter] postNotificationName:RCTWindowFrameDidChangeNotification object:self];
}

- (void)windowScene:(UIWindowScene *)windowScene
    didUpdateCoordinateSpace:(id<UICoordinateSpace>)previousCoordinateSpace
        interfaceOrientation:(UIInterfaceOrientation)previousInterfaceOrientation
             traitCollection:(UITraitCollection *)previousTraitCollection
{
  if (@available(iOS 26.0, *)) {
    return;
  }
  [[NSNotificationCenter defaultCenter] postNotificationName:RCTWindowFrameDidChangeNotification object:self];
}

@end
