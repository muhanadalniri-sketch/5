// Auto-generated from /packages/design-tokens/tokens.json
import SwiftUI

public enum DesignTokens {
    public struct Motion {
        public static let pressScale: CGFloat = 0.98
        public static let pressTiltDeg: Double = 3
        public static let pressDuration: Double = 120 / 1000.0
        public static let gradientAngleDelta: Double = 18
        public static let gradientBrightnessDeltaPct: Double = 8
    }
    public struct Concave {
        public static let innerShadowIdle = Color.black.opacity(0.18)
        public static let innerHighlightIdle = Color.white.opacity(0.55)
        public static let innerShadowPressed = Color.black.opacity(0.28)
        public static let innerHighlightPressed = Color.white.opacity(0.35)
        public static let depth: CGFloat = 6
        public static let radiusMD: CGFloat = 12
    }
    public struct Colors {
        public static let success = Color(hex: "#16a34a")
        public static let warning = Color(hex: "#f59e0b")
        public static let error   = Color(hex: "#dc2626")
        public static let info    = Color(hex: "#2563eb")
        public static let omanFrom = Color(hex: "#1E90FF")
        public static let omanTo   = Color(hex: "#004AAD")
        public static let namaFrom = Color(hex: "#FF4D4F")
        public static let namaTo   = Color(hex: "#B3001B")
    }
}

extension Color {
    init(hex: String) {
        let hex = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)
        var int = UInt64()
        Scanner(string: hex).scanHexInt64(&int)
        let a, r, g, b: UInt64
        switch hex.count {
        case 3: (a, r, g, b) = (255, (int >> 8) * 17, (int >> 4 & 0xF) * 17, (int & 0xF) * 17)
        case 6: (a, r, g, b) = (255, int >> 16, int >> 8 & 0xFF, int & 0xFF)
        case 8: (a, r, g, b) = (int >> 24, int >> 16 & 0xFF, int >> 8 & 0xFF, int & 0xFF)
        default: (a, r, g, b) = (255, 0,0,0)
        }
        self.init(.sRGB, red: Double(r)/255, green: Double(g)/255, blue: Double(b)/255, opacity: Double(a)/255)
    }
}
