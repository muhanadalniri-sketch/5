import XCTest
@testable import WorkManager

final class WorkManagerTests: XCTestCase {
    func testExample() throws {
        // durationDays is stored; check seed count
        let ctx = PersistenceController.shared.container.viewContext
        let request = Record.fetchRequest()
        let count = try! ctx.count(for: request)
        XCTAssertGreaterThan(count, 0)
    }
}
