import SwiftUI

struct RecordDetailView: View {
    @ObservedObject var record: Record
    var monochrome: Bool = false

    var body: some View {
        Form {
            Section("Meta") {
                TextField("Ref Number", text: Binding(get: { record.refNumber ?? "" }, set: { record.refNumber = $0 }))
                Picker("Ref Type", selection: Binding(get: { record.refType ?? "WO" }, set: { record.refType = $0 })) {
                    Text("WO").tag("WO")
                    Text("WNSC").tag("WNSC")
                }
                Picker("Company", selection: Binding(get: { record.company ?? "OMAN_OIL" }, set: { record.company = $0 })) {
                    Text("OMAN_OIL").tag("OMAN_OIL")
                    Text("NAMA").tag("NAMA")
                }
            }
            if (record.refType == "WO") {
                Section("Status") {
                    Picker("Status", selection: Binding(get: { record.status ?? WOStatus.Open.rawValue }, set: { record.status = $0 })) {
                        ForEach(WOStatus.allCases, id: \.self) { s in Text(s.rawValue).tag(s.rawValue) }
                    }
                    if let s = record.woStatus {
                        StatusChip(status: s, monochrome: monochrome)
                    }
                }
            }
            Section("Timeline") {
                DatePicker("Start", selection: Binding(get: { record.startDate ?? Date() }, set: { record.startDate = $0 }), displayedComponents: .date)
                DatePicker("End", selection: Binding(get: { record.endDate ?? Date() }, set: { record.endDate = $0 }), displayedComponents: .date)
                if let start = record.startDate, let end = record.endDate {
                    Text("Duration: \(Calendar.current.dateComponents([.day], from: start, to: end).day ?? 0) days")
                        .font(.caption)
                }
            }
            Section("Notes") {
                TextField("Title", text: Binding(get: { record.title }, set: { record.title = $0 }))
                TextField("Description", text: Binding(get: { record.desc_ ?? "" }, set: { record.desc_ = $0 }))
            }
        }
        .navigationTitle(record.title.isEmpty ? "Record" : record.title)
        .toolbar {
            Button("Save") { try? record.managedObjectContext?.save() }
        }
    }
}
