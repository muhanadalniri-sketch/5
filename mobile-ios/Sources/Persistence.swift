import CoreData
import SwiftUI

final class PersistenceController: ObservableObject {
    static let shared = PersistenceController()
    let container: NSPersistentContainer

    init(inMemory: Bool = false) {
        container = NSPersistentContainer(name: "WorkManagerModel")
        if inMemory {
            let description = NSPersistentStoreDescription()
            description.type = NSInMemoryStoreType
            container.persistentStoreDescriptions = [description]
        }
        container.loadPersistentStores { _, error in
            if let error = error { fatalError("Unresolved error: \(error)") }
        }
        container.viewContext.mergePolicy = NSMergeByPropertyObjectTrumpMergePolicy
        seedIfNeeded()
    }

    private func seedIfNeeded() {
        let request: NSFetchRequest<Record> = Record.fetchRequest()
        request.fetchLimit = 1
        let count = (try? container.viewContext.count(for: request)) ?? 0
        guard count == 0 else { return }
        for i in 1...20 {
            let r = Record(context: container.viewContext)
            r.id = UUID()
            r.company = "OMAN_OIL"
            r.refType = "WO"
            r.refNumber = "WO-" + String(format: "%04d", i)
            r.title_ = "Oman Oil Work Order \(i)"
            r.status = "Open"
            r.createdAt = Date()
            r.updatedAt = Date()
        }
        for i in 1...20 {
            let r = Record(context: container.viewContext)
            r.id = UUID()
            r.company = "NAMA"
            r.refType = "WNSC"
            r.refNumber = "WNSC-" + String(format: "%04d", i)
            r.title_ = "NAMA Service Case \(i)"
            let start = Calendar.current.date(byAdding: .day, value: -i*2, to: Date())!
            r.startDate = start
            if Bool.random() {
                r.endDate = Calendar.current.date(byAdding: .day, value: Int.random(in: 1...5), to: start)!
                r.durationDays = Int16(max(0, Calendar.current.dateComponents([.day], from: start, to: r.endDate!).day ?? 0))
            }
            r.createdAt = Date()
            r.updatedAt = Date()
        }
        try? container.viewContext.save()
    }
}
