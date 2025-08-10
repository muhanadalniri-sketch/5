import SwiftUI

struct StatusChip: View {
    let status: WOStatus
    var monochrome: Bool = false

    var body: some View {
        HStack(spacing: 6) {
            Circle().fill(monochrome ? DesignTokens.Colors.omanFrom : Color(hex: status.color)).frame(width: 8, height: 8)
            Text(status.rawValue).font(.caption).bold()
        }
        .padding(.vertical, 4).padding(.horizontal, 8)
        .background(.thinMaterial, in: Capsule())
    }
}
