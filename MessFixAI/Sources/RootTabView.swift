import SwiftUI

struct RootTabView: View {
    var body: some View {
        TabView {
            NavigationStack {
                HomeDashboardView()
            }
            .tabItem {
                Label("Home", systemImage: "house.fill")
            }

            NavigationStack {
                SnapPlaceholderView()
            }
            .tabItem {
                Label("Snap", systemImage: "camera.fill")
            }

            NavigationStack {
                ProtocolPlaceholderView()
            }
            .tabItem {
                Label("Protocol", systemImage: "list.bullet.clipboard.fill")
            }

            NavigationStack {
                ARPlaceholderView()
            }
            .tabItem {
                Label("Live AR", systemImage: "arkit")
            }

            NavigationStack {
                ChatView()
            }
            .tabItem {
                Label("AI Chat", systemImage: "message.fill")
            }

            NavigationStack {
                HistoryPlaceholderView()
            }
            .tabItem {
                Label("History", systemImage: "clock.arrow.circlepath")
            }

            NavigationStack {
                InventoryPlaceholderView()
            }
            .tabItem {
                Label("Inventory", systemImage: "shippingbox.fill")
            }

            NavigationStack {
                SettingsPlaceholderView()
            }
            .tabItem {
                Label("Settings", systemImage: "gearshape.fill")
            }
        }
        .tint(.teal)
    }
}

private struct SnapPlaceholderView: View {
    var body: some View {
        FeaturePlaceholderView(
            title: "Snap & Diagnose",
            subtitle: "Camera-first flow with AI analysis",
            icon: "camera.viewfinder"
        )
    }
}

private struct ProtocolPlaceholderView: View {
    var body: some View {
        FeaturePlaceholderView(
            title: "Diagnosis & Protocol",
            subtitle: "Confidence, safety, and step-by-step fixes",
            icon: "checklist.checked"
        )
    }
}

private struct ARPlaceholderView: View {
    var body: some View {
        FeaturePlaceholderView(
            title: "Live AR Guidance",
            subtitle: "Glowing overlays and adaptive coaching",
            icon: "viewfinder.rectangular"
        )
    }
}

private struct HistoryPlaceholderView: View {
    var body: some View {
        FeaturePlaceholderView(
            title: "History",
            subtitle: "Search and review before/after fix performance",
            icon: "clock.arrow.circlepath"
        )
    }
}

private struct InventoryPlaceholderView: View {
    var body: some View {
        FeaturePlaceholderView(
            title: "Inventory",
            subtitle: "Track household products and compatibility",
            icon: "shippingbox.fill"
        )
    }
}

private struct SettingsPlaceholderView: View {
    var body: some View {
        FeaturePlaceholderView(
            title: "Settings",
            subtitle: "Privacy, AI behavior, subscription, and support",
            icon: "gearshape.fill"
        )
    }
}

private struct FeaturePlaceholderView: View {
    let title: String
    let subtitle: String
    let icon: String

    var body: some View {
        ZStack {
            LinearGradient(
                colors: [Color.black.opacity(0.95), Color.blue.opacity(0.75), Color.teal.opacity(0.75)],
                startPoint: .topLeading,
                endPoint: .bottomTrailing
            )
            .ignoresSafeArea()

            VStack(spacing: 20) {
                Image(systemName: icon)
                    .font(.system(size: 42, weight: .bold))
                    .foregroundStyle(.white)
                    .padding(24)
                    .background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 22, style: .continuous))

                Text(title)
                    .font(.title2.weight(.bold))
                    .foregroundStyle(.white)
                    .multilineTextAlignment(.center)

                Text(subtitle)
                    .font(.body)
                    .foregroundStyle(.white.opacity(0.85))
                    .multilineTextAlignment(.center)
                    .padding(.horizontal, 40)
            }
            .padding(.horizontal, 24)
        }
        .navigationTitle(title)
        .navigationBarTitleDisplayMode(.inline)
    }
}

#Preview("iPhone 15") {
    RootTabView()
        .previewDevice("iPhone 15")
}
