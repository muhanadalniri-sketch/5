import Foundation
import CoreData

@objc(Record)
public class Record: NSManagedObject {}

extension Record {
    @nonobjc public class func fetchRequest() -> NSFetchRequest<Record> {
        return NSFetchRequest<Record>(entityName: "Record")
    }

    @NSManaged public var id: UUID?
    @NSManaged public var company: String? // OMAN_OIL | NAMA
    @NSManaged public var refType: String? // WO | WNSC
    @NSManaged public var refNumber: String?
    @NSManaged public var title_: String?
    @NSManaged public var desc_: String?
    @NSManaged public var status: String? // WO status
    @NSManaged public var startDate: Date?
    @NSManaged public var endDate: Date?
    @NSManaged public var durationDays: Int16
    @NSManaged public var createdAt: Date?
    @NSManaged public var updatedAt: Date?

    public var title: String { get { title_ ?? "" } set { title_ = newValue } }
    public var summary: String { desc_ ?? "" }

    public var woStatus: WOStatus? { status.flatMap { WOStatus(rawValue: $0) } }
}

public enum WOStatus: String, CaseIterable {
    case Open, WaitForApproval, Approved, Completed

    var color: String {
        switch self {
            case .Open: return "#f59e0b"
            case .WaitForApproval: return "#2563eb"
            case .Approved: return "#16a34a"
            case .Completed: return "#64748b"
        }
    }
}
