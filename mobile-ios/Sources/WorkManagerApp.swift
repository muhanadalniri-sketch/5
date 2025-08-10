import SwiftUI

@main
struct WorkManagerApp: App {
    @StateObject private var store = PersistenceController.shared
    @AppStorage("useCloudKitSync") private var useCloudKitSync: Bool = false

    var body: some Scene {
        WindowGroup {
            ContentView()
                .environment(\.managedObjectContext, store.container.viewContext)
        }
    }
}
