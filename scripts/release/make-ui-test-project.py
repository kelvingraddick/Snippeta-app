#!/usr/bin/env python3
"""Create a standalone Apple XCTest runner for the already installed release app."""
from pathlib import Path
root=Path(__file__).resolve().parents[2]
out=root/'build/release-2.10/ReleaseCapture'
project=out/'ReleaseCapture.xcodeproj'
(project/'xcshareddata/xcschemes').mkdir(parents=True,exist_ok=True)
source=root/'scripts/release/ReleaseUITests/ReleaseUITests.swift'
pbx='''// !$*UTF8*$!
{ archiveVersion = 1; classes = {}; objectVersion = 56; objects = {
A00000000000000000000001 = {isa=PBXProject; attributes={LastUpgradeCheck=2710;}; buildConfigurationList=A00000000000000000000002; compatibilityVersion="Xcode 14.0"; developmentRegion=en; hasScannedForEncodings=0; knownRegions=(en,Base); mainGroup=A00000000000000000000003; productRefGroup=A00000000000000000000004; projectDirPath=""; projectRoot=""; targets=(A00000000000000000000005);};
A00000000000000000000002 = {isa=XCConfigurationList; buildConfigurations=(A00000000000000000000006,A00000000000000000000007); defaultConfigurationIsVisible=0; defaultConfigurationName=Debug;};
A00000000000000000000003 = {isa=PBXGroup; children=(A00000000000000000000008,A00000000000000000000010,A00000000000000000000004); sourceTree="<group>";};
A00000000000000000000004 = {isa=PBXGroup; children=(A00000000000000000000009); name=Products; sourceTree="<group>";};
A00000000000000000000005 = {isa=PBXNativeTarget; buildConfigurationList=A0000000000000000000000A; buildPhases=(A0000000000000000000000B,A0000000000000000000000C); buildRules=(); dependencies=(); name=ReleaseUITests; productName=ReleaseUITests; productReference=A00000000000000000000009; productType="com.apple.product-type.bundle.ui-testing";};
A00000000000000000000006 = {isa=XCBuildConfiguration; buildSettings={SDKROOT=iphoneos; IPHONEOS_DEPLOYMENT_TARGET=18.0; CLANG_ENABLE_MODULES=YES; SWIFT_VERSION=5.0;}; name=Debug;};
A00000000000000000000007 = {isa=XCBuildConfiguration; buildSettings={SDKROOT=iphoneos; IPHONEOS_DEPLOYMENT_TARGET=18.0; CLANG_ENABLE_MODULES=YES; SWIFT_VERSION=5.0;}; name=Release;};
A00000000000000000000008 = {isa=PBXFileReference; lastKnownFileType=sourcecode.swift; path="SOURCE_PATH"; sourceTree="<absolute>";};
A00000000000000000000009 = {isa=PBXFileReference; explicitFileType=wrapper.cfbundle; includeInIndex=0; path=ReleaseUITests.xctest; sourceTree=BUILT_PRODUCTS_DIR;};
A0000000000000000000000A = {isa=XCConfigurationList; buildConfigurations=(A0000000000000000000000D,A0000000000000000000000E); defaultConfigurationIsVisible=0; defaultConfigurationName=Debug;};
A0000000000000000000000B = {isa=PBXSourcesBuildPhase; buildActionMask=2147483647; files=(A0000000000000000000000F,A00000000000000000000011); runOnlyForDeploymentPostprocessing=0;};
A0000000000000000000000C = {isa=PBXFrameworksBuildPhase; buildActionMask=2147483647; files=(); runOnlyForDeploymentPostprocessing=0;};
A0000000000000000000000D = {isa=XCBuildConfiguration; buildSettings={PRODUCT_BUNDLE_IDENTIFIER=codes.kg.snippeta.ReleaseUITests; PRODUCT_NAME="$(TARGET_NAME)"; GENERATE_INFOPLIST_FILE=YES; TARGETED_DEVICE_FAMILY="1,2"; CODE_SIGN_IDENTITY="-"; CODE_SIGNING_ALLOWED=YES; SWIFT_OBJC_BRIDGING_HEADER="HEADER_PATH"; SWIFT_OPTIMIZATION_LEVEL="-Onone";}; name=Debug;};
A0000000000000000000000E = {isa=XCBuildConfiguration; buildSettings={PRODUCT_BUNDLE_IDENTIFIER=codes.kg.snippeta.ReleaseUITests; PRODUCT_NAME="$(TARGET_NAME)"; GENERATE_INFOPLIST_FILE=YES; TARGETED_DEVICE_FAMILY="1,2"; CODE_SIGN_IDENTITY="-"; CODE_SIGNING_ALLOWED=YES; SWIFT_OBJC_BRIDGING_HEADER="HEADER_PATH"; SWIFT_OPTIMIZATION_LEVEL="-O";}; name=Release;};
A0000000000000000000000F = {isa=PBXBuildFile; fileRef=A00000000000000000000008;};
A00000000000000000000010 = {isa=PBXFileReference; lastKnownFileType=sourcecode.c.objc; path="EVENT_PATH"; sourceTree="<absolute>";};
A00000000000000000000011 = {isa=PBXBuildFile; fileRef=A00000000000000000000010;};
}; rootObject=A00000000000000000000001; }
'''.replace('SOURCE_PATH',str(source)).replace('EVENT_PATH',str(source.with_name('ReleaseDisplayEvents.m'))).replace('HEADER_PATH',str(source.with_name('ReleaseDisplayEvents.h')))
(project/'project.pbxproj').write_text(pbx)
scheme='''<?xml version="1.0" encoding="UTF-8"?>
<Scheme LastUpgradeVersion="2710" version="1.3"><BuildAction parallelizeBuildables="YES" buildImplicitDependencies="YES"><BuildActionEntries><BuildActionEntry buildForTesting="YES" buildForRunning="NO" buildForProfiling="NO" buildForArchiving="NO" buildForAnalyzing="YES"><BuildableReference BuildableIdentifier="primary" BlueprintIdentifier="A00000000000000000000005" BuildableName="ReleaseUITests.xctest" BlueprintName="ReleaseUITests" ReferencedContainer="container:ReleaseCapture.xcodeproj"/></BuildActionEntry></BuildActionEntries></BuildAction><TestAction buildConfiguration="Debug" selectedDebuggerIdentifier="Xcode.DebuggerFoundation.Debugger.LLDB" selectedLauncherIdentifier="Xcode.IDEFoundation.Launcher.LLDB" shouldUseLaunchSchemeArgsEnv="YES"><Testables><TestableReference skipped="NO"><BuildableReference BuildableIdentifier="primary" BlueprintIdentifier="A00000000000000000000005" BuildableName="ReleaseUITests.xctest" BlueprintName="ReleaseUITests" ReferencedContainer="container:ReleaseCapture.xcodeproj"/></TestableReference></Testables></TestAction></Scheme>'''
(project/'xcshareddata/xcschemes/ReleaseCapture.xcscheme').write_text(scheme)
print(project)
