import SwiftUI
import Charts

struct ContentView: View {
    @Environment(\._managedObjectContext) private var context
    @FetchRequest(sortDescriptors: [NSSortDescriptor(keyPath: \Record.createdAt, ascending: false)])
    private var items: FetchedResults<Record>

    @State private var theme: ThemeKey = .omanOil
    @State private var monochrome = false
    @Environment(\.accessibilityReduceMotion) var reduceMotion

    var body: some View {
        NavigationStack {
            VStack(spacing: 12) {
                HStack(spacing: 8) {
                    ConcaveBevelButton(title: "Oman Oil") { theme = .omanOil }
                    ConcaveBevelButton(title: "NAMA", red: true) { theme = .nama }
                    ConcaveBevelButton(title: "Add") { addSample() }
                }
                .padding(.top, 8)

                Card {
                    Text("Dashboard").font(.title2).bold()
                    ChartSample()
                }

                Card {
                    Toggle("Monochrome statuses", isOn: $monochrome)
                    List {
                        ForEach(items) { r in
                            NavigationLink {
                                RecordDetailView(record: r, monochrome: monochrome)
                            } label: {
                                HStack {
                                    VStack(alignment: .leading) {
                                        Text("\(r.refType ?? "") • \(r.refNumber ?? "")").bold()
                                        Text(r.title).foregroundStyle(.secondary)
                                    }
                                    Spacer()
                                    if (r.refType == "WO"), let st = r.woStatus {
                                        StatusChip(status: st, monochrome: monochrome)
                                    } else if (r.refType == "WNSC") {
                                        if r.durationDays > 0 {
                                            Text("\(r.durationDays)d").font(.caption).padding(6).background(.thinMaterial).clipShape(Capsule())
                                        }
                                    }
                                }
                            }
                        }
                    }
                    .frame(maxHeight: 320)
                }
            }
            .padding()
            .background(LinearGradient(gradient: Gradient(colors: theme.gradient), startPoint: .topLeading, endPoint: .bottomTrailing).ignoresSafeArea())
            .navigationTitle("Work Manager")
        }
        .environment(\.themeKey, theme)
    }

    func addSample() {
        let r = Record(context: context)
        r.id = UUID()
        r.company = "OMAN_OIL"
        r.refType = "WO"
        r.refNumber = "WO-" + String(Int.random(in: 1000...9999))
        r.title_ = "New WO"
        r.status = WOStatus.Open.rawValue
        r.createdAt = Date(); r.updatedAt = Date()
        try? context.save()
    }
}

struct Card<Content: View>: View {
    @ViewBuilder var content: Content
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            content
        }
        .padding()
        .background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 24, style: .continuous))
        .shadow(color: .black.opacity(0.08), radius: 18, x: 0, y: 16)
    }
}

struct ChartSample: View {
    var body: some View {
        Chart {
            ForEach(0..<8, id: \.self) { i in
                LineMark(x: .value("x", i), y: .value("y", Int.random(in: 2...10)))
            }
        }.frame(height: 140)
    }
}
