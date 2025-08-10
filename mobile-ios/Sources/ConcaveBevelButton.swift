import SwiftUI

struct ConcaveBevelButton: View {
    var title: String
    var red: Bool = false
    var action: () -> Void

    @Environment(\.accessibilityReduceMotion) var reduceMotion

    var body: some View {
        Button(action: action) {
            Text(title).fontWeight(.semibold).padding(.horizontal, 16).padding(.vertical, 10)
        }
        .buttonStyle(ConcaveButtonStyle(red: red))
        .accessibilityLabel(Text(title))
    }
}

struct ConcaveButtonStyle: ButtonStyle {
    var red: Bool = false
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .foregroundColor(.white)
            .background(
                LinearGradient(colors: red ? [DesignTokens.Colors.namaFrom, DesignTokens.Colors.namaTo] : [DesignTokens.Colors.omanFrom, DesignTokens.Colors.omanTo],
                               startPoint: .topLeading, endPoint: .bottomTrailing)
            )
            .clipShape(Capsule())
            .shadow(color: .black.opacity(0.15), radius: 12, x: 0, y: 8)
            .overlay(
                Capsule().stroke(.white.opacity(0.25), lineWidth: 0.5)
            )
            .scaleEffect(configuration.isPressed ? DesignTokens.Motion.pressScale : 1.0)
            .rotationEffect(.degrees(configuration.isPressed ? DesignTokens.Motion.pressTiltDeg : 0), anchor: .center)
            .animation(.easeOut(duration: DesignTokens.Motion.pressDuration), value: configuration.isPressed)
    }
}

enum ThemeKey {
    case omanOil, nama
    var gradient: [Color] {
        switch self {
        case .omanOil: return [DesignTokens.Colors.omanFrom, DesignTokens.Colors.omanTo]
        case .nama: return [DesignTokens.Colors.namaFrom, DesignTokens.Colors.namaTo]
        }
    }
}

private struct ThemeKeyKey: EnvironmentKey {
    static let defaultValue: ThemeKey = .omanOil
}
extension EnvironmentValues {
    var themeKey: ThemeKey {
        get { self[ThemeKeyKey.self] }
        set { self[ThemeKeyKey.self] = newValue }
    }
}
