.PHONY: gen open lint test

gen:
	xcodegen generate --spec project.yml --project WorkManager.xcodeproj

open: gen
	xed .

lint:
	swiftlint

test: gen
	xcodebuild -scheme WorkManager -destination 'platform=iOS Simulator,name=iPhone 15' test
